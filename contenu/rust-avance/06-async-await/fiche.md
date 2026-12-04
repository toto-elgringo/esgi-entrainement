# Async / await

## Définitions

- **Async** : une tâche se met en pause à un `.await` et laisse la place à une autre, dans le même fil.
- **Future** (futur) : résultat à venir, rendu par une `async fn` ou un bloc `async { }`. **Paresseux** : rien ne tourne tant qu'on ne l'attend pas.
- **`.await`** : attendre la fin d'un futur, seulement dans une `async fn` ou un bloc `async`.
- **`poll`** : « avance d'un pas » ; renvoie `Poll::Ready(v)` (fini) ou `Poll::Pending` (rappelle-moi).
- **Exécuteur** (runtime) : appelle `poll` en boucle. La std **n'en fournit pas** (tokio, smol…).
- **`Pin<&mut Self>`** : promet que le futur ne sera plus déplacé en mémoire. **`Unpin`** : type sans référence vers lui-même (nombres, `String`, `Box`, `Rc`), `Pin` laisse tout faire.
- **`Context`** : porte le **waker** (sonnette) ; `cx.waker().wake_by_ref()` = « rappelle-moi ».
- **Machine à états** : une `async fn` devient un `enum` caché, un état par `.await`.
- **`join`** : fait avancer plusieurs futures ensemble, rend tous les résultats. **`select`** : rend le premier fini.

## Threads ou async

| | Threads | Async |
|---|---|---|
| Qui change de tâche ? | le système | le programme, à chaque `.await` |
| Coût d'une tâche | élevé (pile dédiée) | très faible (petit objet) |
| Idéal pour | calculs lourds en parallèle | des milliers d'attentes (réseau) |

## Syntaxe

```rust
trait Future {
    type Output;
    fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>;
}
```

```rust
async fn triple_somme(a: u32, b: u32) -> u32 {
    addition(a, b).await * 3
}
```

```rust
fn block_on<F: Future>(futur: F) -> F::Output {
    let mut futur = pin!(futur);
    let mut contexte = Context::from_waker(Waker::noop());
    loop {
        if let Poll::Ready(valeur) = futur.as_mut().poll(&mut contexte) {
            return valeur;
        }
    }
}
```

```rust
impl Future for PretApres {
    type Output = &'static str;
    fn poll(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<&'static str> {
        if self.restant == 0 { return Poll::Ready("prêt"); }
        self.restant -= 1;
        cx.waker().wake_by_ref();
        Poll::Pending
    }
}
```

```rust
match self.casier.borrow_mut().take() {
    Some(v) => Poll::Ready(v),
    None => { cx.waker().wake_by_ref(); Poll::Pending }
}
```

```rust
let this = self.get_mut();
if this.ra.is_none() && let Poll::Ready(v) = this.a.as_mut().poll(cx) {
    this.ra = Some(v);
}
```

```rust
let mut taches: Vec<Pin<Box<dyn Future<Output = ()>>>> = vec![Box::pin(a), Box::pin(b)];
while !taches.is_empty() {
    taches.retain_mut(|t| t.as_mut().poll(&mut contexte).is_pending());
}
```

| Outil | Rôle |
|---|---|
| `pin!(futur)` | fixe le futur sur la pile |
| `Box::pin(futur)` | le place sur le tas et le pinne |
| `futur.as_mut()` | nouveau `Pin<&mut F>` à chaque `poll` (`poll` le consomme) |
| `Waker::noop()` | waker qui ne fait rien (Rust 1.85+) |
| `self.get_mut()` | `Pin<&mut Self>` → `&mut Self` (si `Unpin`) |
| `std::future::ready(v)` | futur déjà prêt |
| `Pin<Box<dyn Future<Output = T>>>` | futur quelconque, types mélangés |
| `retain_mut` + `is_pending()` | garde les tâches pas finies |

## Méthodes

- **Séquence** : `.await` l'un après l'autre (même dans une boucle `for`) ; variable mise à jour à chaque tour (total, max avec `0` au départ si liste vide).
- **`join` à la main** : deux futures + deux `Option` de résultats ; à chaque `poll`, interroger seulement ceux encore à `None`, `Ready((a, b))` quand les deux sont `Some`, sinon `Pending`. Dure autant que le plus lent.
- **Exécuteur tour à tour** : `while` il reste des tâches, un `poll` par tâche, retirer celles qui sont `Ready`.
- **Futur qui attend une valeur partagée** : `Rc<RefCell<Option<T>>>` + `take()`.

## tokio (décrit seulement)

```toml
[dependencies]
tokio = { version = "1", features = ["full"] }
```

```rust
#[tokio::main]
async fn main() {
    let (a, b) = tokio::join!(telecharger("a"), telecharger("b"));
    tokio::time::sleep(std::time::Duration::from_millis(100)).await;
}
```

| Situation | Outil |
|---|---|
| Lancer une tâche (pas un thread) | `tokio::spawn(futur)` → `JoinHandle`, `.await` donne un `Result` |
| Attendre plusieurs futurs ensemble | `tokio::join!` |
| Résultats au fur et à mesure | `tokio::task::JoinSet` |
| Attendre sans bloquer | `tokio::time::sleep(…).await` |
| Calcul lourd dans du code async | `spawn_blocking(\|\| …).await.unwrap()` (pool bloquant à part) |

Runtime : un worker par cœur, chacun avec sa file ; un worker sans travail **vole** des tâches (work stealing).

## Pièges

- Appeler une `async fn` sans `.await` ni exécuteur : rien ne s'exécute.
- `.await` hors `async` : erreur. `async fn main` sans `#[tokio::main]` : refusé.
- `poll` après `Ready` : interdit (peut paniquer).
- `a().await; b().await;` = séquence, pas concurrence : il faut un `join`.
- `std::thread::sleep` ou calcul long dans une tâche async : fige le worker.
- `Pending` sans `wake_by_ref` : un vrai exécuteur ne rappellera jamais.
- Async n'est pas parallèle : un seul fil sans runtime multi-thread.
