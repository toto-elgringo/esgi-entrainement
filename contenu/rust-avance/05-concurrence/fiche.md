# Concurrence

## Définitions

- **Thread** : fil d'exécution qui tourne en même temps que d'autres (vrai thread du système).
- **Concurrence** : tâches qui avancent chacune leur tour. **Parallélisme** : tâches qui avancent vraiment en même temps (plusieurs cœurs).
- **Course de données** : `x = x + 1` = lire, ajouter, écrire ; deux threads sans protection perdent des ajouts. Rust la refuse à la compilation.
- **`JoinHandle`** : ticket rendu par `spawn` ; `join()` attend la fin et rend `Result` (`Err` si le thread a paniqué).
- **Canal `mpsc`** : plusieurs producteurs (`Sender`), un seul consommateur (`Receiver`), file dans l'ordre d'arrivée.
- **`Mutex`** : un seul thread à la fois ; `lock()` rend un garde qui relâche le verrou en étant détruit.
- **`Arc`** : `Rc` à compteur atomique, partageable entre threads.
- **Empoisonnement** : un thread panique en tenant un verrou → les `lock()` suivants rendent `Err`.
- **Atomique** (`AtomicUsize`, `AtomicBool`) : opérations indivisibles, sans verrou.
- **Interblocage** (deadlock) : cycle d'attente entre threads (A tient 1 et veut 2, B tient 2 et veut 1).

## Syntaxe

```rust
let handle = thread::spawn(move || (1..=n).sum::<u64>());
let resultat = handle.join().unwrap();
```

```rust
let handles: Vec<_> = valeurs.into_iter()
    .map(|v| thread::spawn(move || v * 2))
    .collect();
let resultats: Vec<i32> = handles.into_iter().map(|h| h.join().unwrap()).collect();
```

```rust
let sommes: Vec<u32> = thread::scope(|s| {
    let handles: Vec<_> = nombres.chunks(4)
        .map(|morceau| s.spawn(move || morceau.iter().sum::<u32>()))
        .collect();
    handles.into_iter().map(|h| h.join().unwrap()).collect()
});
```

```rust
let (tx, rx) = mpsc::channel();
for id in 0..3 {
    let tx = tx.clone();
    thread::spawn(move || tx.send(id * 10).unwrap());
}
drop(tx);
let mut recus: Vec<i32> = rx.iter().collect();
recus.sort();
```

```rust
let compteur = Arc::new(Mutex::new(0));
let c = Arc::clone(&compteur);
thread::spawn(move || *c.lock().unwrap() += 1).join().unwrap();
let total = Arc::try_unwrap(compteur).unwrap().into_inner().unwrap();
```

```rust
self.noms.write().unwrap().push(nom.to_string());
let n = self.noms.read().unwrap().len();
```

```rust
let total = AtomicUsize::new(0);
let total_ref = &total;
thread::scope(|s| {
    for i in 1..=3 {
        s.spawn(move || total_ref.fetch_add(i * i, Ordering::Relaxed));
    }
});
```

## Comparatifs

| Outil | Rôle |
|---|---|
| `send(v)` | envoie (`v` est déplacé) |
| `recv()` | attend un message ; `Err` si tous les émetteurs sont détruits et la file vide |
| `rx.iter()` / `for m in rx` | lit jusqu'à la fermeture |
| `mpsc::sync_channel(n)` | au plus `n` messages en attente ; `send` attend si plein ; `0` = rendez-vous |

| Déjà pris | `read()` | `write()` |
|---|---|---|
| rien | accepté | accepté |
| un ou plusieurs `read` | accepté | attend |
| un `write` | attend | attend |

| Atomique | Rôle |
|---|---|
| `load(o)` / `store(v, o)` | lire / écrire |
| `fetch_add(n, o)` | ajouter en une opération (rend l'ancienne valeur) |
| `into_inner()` | rend le nombre quand plus personne n'emprunte |
| `Ordering::Relaxed` / `SeqCst` | suffit pour un compteur / le plus strict |

| Trait marqueur | Sens |
|---|---|
| `Send` | la valeur peut être **donnée** à un autre thread |
| `Sync` | une **référence** `&T` peut être partagée entre threads |

`Rc` : ni `Send` ni `Sync`. `Cell`, `RefCell` : pas `Sync`. `Mutex<T>` est `Sync` si `T: Send`. Un type est `Send` / `Sync` si tous ses champs le sont.

| Besoin | Outil |
|---|---|
| Calcul à part, récupérer le résultat | `spawn` + `join` |
| Emprunter des variables locales | `thread::scope` |
| Remonter des résultats | `mpsc::channel` |
| Freiner un producteur | `mpsc::sync_channel(n)` |
| Donnée modifiée par tous | `Arc<Mutex<T>>` |
| Beaucoup de lectures, peu d'écritures | `Arc<RwLock<T>>` |
| Compteur, drapeau | `AtomicUsize`, `AtomicBool` |
| Même calcul sur beaucoup d'éléments | rayon : `par_iter()` (même résultat, même ordre, calcul CPU seulement) |

## Règles

- `thread::spawn` : `move` obligatoire (le thread **possède** ce qu'il utilise ; les types `Copy` sont copiés).
- `thread::scope` : `s.spawn`, threads attendus à la fin du bloc, peuvent emprunter ; le bloc renvoie sa dernière valeur.
- `move` dans un `scope` : préparer `let r = &donnee;` avant la boucle (la référence est copiée).
- `chunks(n)` : morceaux `&[T]` sans copie, dernier plus court, `chunks(0)` panique.
- Deux passes : lancer **tous** les threads, puis **tous** les `join` dans l'ordre du `Vec`.
- Plusieurs producteurs : un `tx.clone()` par thread, `drop(tx)` de l'original, lire, puis trier.
- Chaîne de canaux : chaque étape fait `for x in rx { tx_suivant.send(…) }` ; la fermeture se propage.
- `Arc::clone` avant chaque `move` ; `join` de tous les threads avant de lire le résultat.
- Plusieurs verrous : toujours dans le **même ordre** (plus petit numéro d'abord : `de.min(vers)`, `de.max(vers)`), tenus ensemble.
- Code testable : jamais de `sleep`, trier ou agréger, afficher depuis le thread principal.
- Compter avec une condition : `morceau.iter().filter(|&&x| x % 2 == 0).count()`.

## Pièges

- Oublier `join` : les threads sont coupés à la fin de `main`.
- `join` juste après chaque `spawn` : les threads tournent l'un après l'autre.
- Oublier `drop(tx)` : `rx.iter()` attend pour toujours.
- `sync_channel(0)` : envoyer et recevoir dans le **même** thread bloque.
- Verrou tenu pendant un long calcul : les autres threads attendent → petit bloc `{ … }`.
- Reprendre le même `Mutex` sans relâcher le premier garde : le thread se bloque lui-même (`drop(garde)`).
- `load` puis `store` n'est pas atomique : `fetch_add`.
- « cannot be sent between threads safely » : `Rc` → `Arc`, `RefCell` → `Mutex`.
- `Arc::try_unwrap` échoue s'il reste un autre propriétaire.
