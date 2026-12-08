# Partiel 1 : mises en situation

> [!info] Comment utiliser ce sujet
> 1. **Lance le chrono avant de commencer** : durée conseillée **1 h** pour les 15 cas.
> 2. Fais tous les cas **sans regarder ce cours** : pour chacun, dis si ça compile, ce qui s'affiche, et comment corriger.
> 3. Quand le temps est écoulé, lis les explications de chaque question, puis relis la cheat sheet ci-dessous.

Ce cours reprend la **cheat sheet** du prof (le PDF est dans « Supports originaux »), avec le corrigé des mises en situation.

## Méthode : lire un cas en 4 questions

Devant un bout de code, pose-toi ces questions **dans cet ordre** :

| Question | Ce qu'on cherche | Erreur typique |
|---|---|---|
| 1. Qui possède quoi ? | un `let b = a;`, un `f(a)`, un `move`, un `send(a)` avec une `String` ou un `Vec` | E0382 : valeur utilisée après un move |
| 2. Qui emprunte quoi, et jusqu'à quand ? | un `&` encore utilisé pendant un `&mut` (`push`, `insert`…) | E0502 |
| 3. Les types se tiennent-ils ? | un `Vec` qui mélange deux types, un `dyn` sans `Box`, un `collect()` sans type | E0308, E0277, E0283 |
| 4. Ça compile : que se passe-t-il **à l'exécution** ? | `unwrap` sur une erreur, indice trop grand, itérateur jamais consommé, `for` sur un channel jamais fermé | panique, rien ne s'affiche, programme bloqué |

> [!tip] À retenir
> « Ça compile » ne veut pas dire « ça marche ». Un `unwrap()` sur `Err`, `v[3]` sur 3 éléments ou un `for msg in rx` qui attend toujours compilent très bien.

## 0. Ownership, borrowing et move

Trois règles : **une valeur a un seul propriétaire** ; quand le propriétaire sort de portée, la valeur est libérée ; on peut **prêter** une valeur (référence) sans la donner.

```rust
fn consume(text: String) { println!("{text}"); }
fn read(text: &String) { println!("{text}"); }
fn shout(text: &mut String) { text.push('!'); }

fn main() {
    let mut message = String::from("hello");

    read(&message);
    shout(&mut message);
    consume(message);
    // read(&message);   ERREUR E0382 : borrow of moved value

    let original = String::from("hi");
    let duplicate = original.clone();
    println!("{original} {duplicate}");

    let a = 5;
    let b = a;
    println!("{a} {b}");
}
```

- `read(&message)` : prêt en lecture, `message` reste utilisable.
- `shout(&mut message)` : prêt modifiable, `message` vaut maintenant `"hello!"`.
- `consume(message)` : **déplacement** (move), `message` n'existe plus ensuite.
- `i32`, `bool`, `f64`, `char`… sont `Copy` : `let b = a;` les **copie**, `a` reste utilisable.

| J'écris | Ce qui se passe | Après, l'original… |
|---|---|---|
| `let b = a;` (`String`, `Vec`…) | **move** : la propriété passe à `b` | n'est plus utilisable |
| `let b = a;` (`i32`, `bool`…) | **copie** (type `Copy`) | reste utilisable |
| `let b = a.clone();` | copie explicite des données | reste utilisable |
| `f(&a)` | **emprunt** en lecture | reste utilisable |
| `f(&mut a)` | **emprunt** en écriture | reste utilisable, modifié |
| `f(a)` | **move** dans la fonction | n'est plus utilisable |

Règle des emprunts : **soit plusieurs `&`, soit un seul `&mut`**, jamais les deux en même temps (E0502).

> [!warning] Piège
> Tout est **immutable par défaut** : `let v = Vec::new(); v.push(1);` ne compile pas (E0596). Il faut `let mut v`.

### `move` dans une closure

```rust
fn main() {
    let names = vec!["alice", "bob"];

    let print_names = || println!("{:?}", names);
    print_names();
    println!("{:?}", names);

    let owned = move || println!("{:?}", names);
    owned();
    // println!("{:?}", names);   ERREUR E0382 : `names` a été déplacé

    let data = vec![1, 2, 3];
    let handle = std::thread::spawn(move || data.len());
    println!("{}", handle.join().unwrap());
}
```

1. Sans `move` : la closure **emprunte** ce qu'elle utilise (elle doit mourir avant la variable).
2. Avec `move` : la closure **possède** ce qu'elle utilise ; à utiliser pour un thread, un `tokio::spawn`, ou une closure renvoyée par une fonction. Sans `move`, `thread::spawn` refuse (E0373).
3. Pour garder la variable ailleurs : cloner **avant** le `move` (`let data2 = data.clone();` ou `Arc::clone(&a)`).

## 1. Pureté et immutabilité

Une fonction **pure** ne dépend que de ses paramètres et ne modifie rien autour d'elle : même entrée, même sortie.

```rust
fn apply_discount(price: f64, rate: f64) -> f64 {
    price * (1.0 - rate)
}

fn main() {
    let prices = vec![10.0, 20.0, 30.0];
    let discounted: Vec<f64> = prices.iter().map(|p| apply_discount(*p, 0.1)).collect();
    println!("{:?}", discounted);
}
```

On crée une **nouvelle valeur** au lieu de modifier l'ancienne ; `mut` seulement quand c'est vraiment nécessaire.

## 2. Closures

```rust
fn apply_twice<F: Fn(i32) -> i32>(f: F, x: i32) -> i32 {
    f(f(x))
}

fn multiplier(factor: i32) -> impl Fn(i32) -> i32 {
    move |n| n * factor
}

fn main() {
    let rate = 0.2;
    let with_tax = |price: f64| price * (1.0 + rate);
    println!("{}", with_tax(100.0));

    println!("{}", apply_twice(|n| n * 3, 2));

    let triple = multiplier(3);
    println!("{}", triple(5));
}
```

- `with_tax` **capture** `rate` : 100 × 1,2 = 120.
- `apply_twice` reçoit une fonction (fonction d'ordre supérieur) : (2 × 3) × 3 = 18.
- `multiplier` **renvoie** une fonction : `move` est obligatoire, sinon la closure emprunterait `factor`, qui meurt à la fin de `multiplier`.

| Trait | La closure… | Appelable |
|---|---|---|
| `Fn` | lit ce qu'elle capture | plusieurs fois |
| `FnMut` | modifie ce qu'elle capture | plusieurs fois |
| `FnOnce` | consomme ce qu'elle capture | une seule fois |

## 3. Itérateurs

Un itérateur est **paresseux** : rien ne se passe tant qu'un consommateur (`collect`, `sum`, `for`…) ne le parcourt pas.

```rust
fn main() {
    let scores = vec![12, 7, 19, 4, 15];

    let passed: Vec<i32> = scores
        .iter()
        .filter(|s| **s >= 10)
        .map(|s| s * 2)
        .collect();
    println!("{:?}", passed);

    let total: i32 = scores.iter().sum();
    let count = scores.iter().filter(|s| **s >= 10).count();
    let best = scores.iter().max();
    let first_low = scores.iter().find(|s| **s < 5);
    let all_positive = scores.iter().all(|s| *s > 0);
    let any_perfect = scores.iter().any(|s| *s == 20);
    println!("{total} {count} {:?} {:?} {all_positive} {any_perfect}", best, first_low);

    let sum_of_squares = scores.iter().fold(0, |acc, s| acc + s * s);
    println!("{sum_of_squares}");

    let numbered: Vec<(usize, &i32)> = scores.iter().enumerate().collect();
    let pairs: Vec<(&i32, char)> = scores.iter().zip(['a', 'b', 'c']).collect();
    let top_three: Vec<&i32> = scores.iter().take(3).collect();
    let words: Vec<&str> = vec!["a b", "c"].into_iter().flat_map(|l| l.split(' ')).collect();
    println!("{:?} {:?} {:?} {:?}", numbered, pairs, top_three, words);
}
```

- `filter` (garder), `map` (transformer) : **adaptateurs**, paresseux. `collect` : **consommateur** → `[24, 38, 30]`.
- `max` → `Some(19)`, `find` → `Some(4)` : ils rendent une `Option` (la liste peut être vide).
- `fold` réduit tout à une seule valeur, avec un accumulateur.

| Je pars de… | J'obtiens | Usage |
|---|---|---|
| `.iter()` | `&T` | lire sans consommer la collection |
| `.iter_mut()` | `&mut T` | modifier sur place |
| `.into_iter()` | `T` | consommer la collection |

> [!warning] Deux pièges d'examen
> - `v.iter().map(|x| println!("{x}"));` n'affiche **rien** (le compilateur avertit « unused `Map` that must be used ») : pour un effet, `for_each` ou une boucle `for`.
> - `collect()` sait construire beaucoup de types (`Vec`, `HashSet`, `String`…) : il faut lui dire lequel, `let v: Vec<i32> = …collect();` ou `collect::<Vec<i32>>()` (le « turbofish »). Sinon : E0283, *type annotations needed*.

## 4. Option, Result et combinators

```rust
fn find_user(id: u32) -> Option<String> {
    if id == 1 { Some("alice".to_string()) } else { None }
}

fn parse_age(input: &str) -> Result<u8, String> {
    input.trim().parse::<u8>().map_err(|e| e.to_string())
}

fn check_adult(input: &str) -> Result<u8, String> {
    let age = parse_age(input)?;
    if age >= 18 { Ok(age) } else { Err(format!("{age} is too young")) }
}

fn main() {
    let name_len = find_user(1).map(|n| n.len());
    let name = find_user(2).unwrap_or("guest".to_string());
    let user = find_user(2).ok_or("unknown user");
    println!("{:?} {name} {:?}", name_len, user);

    let doubled = parse_age("21").and_then(|a| a.checked_mul(2).ok_or("overflow".to_string()));
    println!("{:?} {:?}", doubled, check_adult("15"));
}
```

| Combinator | Rôle |
|---|---|
| `map` | transformer la valeur si elle est là |
| `and_then` | enchaîner une étape qui renvoie elle-même `Option` / `Result` |
| `unwrap_or`, `unwrap_or_else` | valeur par défaut |
| `ok_or` | `Option` → `Result` |
| `map_err` | transformer l'erreur |
| `?` | propager l'erreur à l'appelant |

`unwrap()` et `expect()` font **paniquer** le programme : à garder pour les tests. Pour lire une case qui peut manquer, `v.get(i)` rend une `Option` (`None` au lieu d'un crash), alors que `v[i]` panique (« index out of bounds »).

## 5. Enum (types somme) et pattern matching

Une `enum` = **une valeur parmi plusieurs variantes**, et chaque variante peut porter **ses propres données**.

```rust
enum Payment {
    Cash,
    Card(String),
    Transfer { iban: String, amount: f64 },
    Voucher(u32, f64),
}

fn describe(payment: &Payment) -> String {
    match payment {
        Payment::Cash => "cash".to_string(),
        Payment::Card(number) => format!("card {number}"),
        Payment::Transfer { iban, amount } => format!("transfer of {amount} from {iban}"),
        Payment::Voucher(id, value) => format!("voucher #{id} worth {value}"),
    }
}

fn is_big_transfer(payment: &Payment) -> bool {
    match payment {
        Payment::Transfer { amount, .. } => *amount > 1000.0,
        _ => false,
    }
}

fn grade(score: u32) -> &'static str {
    match score {
        0 => "absent",
        1..=9 => "failed",
        10 | 11 => "just passed",
        s if s >= 16 => "excellent",
        _ => "passed",
    }
}

fn main() {
    let payments = vec![
        Payment::Cash,
        Payment::Card(String::from("4970 **** 1234")),
        Payment::Transfer { iban: String::from("FR76…"), amount: 250.0 },
        Payment::Voucher(42, 15.0),
    ];
    payments.iter().for_each(|p| println!("{} {}", describe(p), is_big_transfer(p)));
    println!("{} {} {}", grade(0), grade(10), grade(17));

    if let Payment::Card(number) = &payments[1] {
        println!("paid by card {number}");
    }
}
```

- Variante sans donnée (`Cash`), avec une donnée (`Card(String)`, style tuple), avec des champs nommés (`Transfer { … }`, style struct), avec plusieurs données (`Voucher(u32, f64)`).
- Dans le `match`, on **déstructure** la variante pour récupérer ses données : `Payment::Card(number)`. Écrire `Payment::Card` sans `(…)` ne compile pas (E0532 ; E0533 pour une variante à champs nommés).
- Garde (`if`), plusieurs valeurs (`|`), intervalle (`..=`), joker (`_`), `..` pour ignorer le reste des champs.
- `if let` : un seul cas intéressant. `let Some(x) = … else { return; };` (`let…else`) : sortir tôt.

1. `match` doit couvrir **toutes** les variantes : en ajouter une nouvelle fait échouer la compilation partout où elle n'est pas traitée (E0004). C'est voulu : aucun cas oublié.
2. Les bras sont testés dans l'ordre : le joker `_` se met en dernier.
3. Enum ou trait ? Enum : liste de cas **fermée**, connue d'avance. Trait : liste **ouverte**, d'autres types peuvent s'ajouter.

`Option` et `Result` sont des enums : `enum Option<T> { Some(T), None }`.

## 6. Newtypes : rendre les états illégaux impossibles

```rust
struct Email(String);

impl TryFrom<String> for Email {
    type Error = String;
    fn try_from(value: String) -> Result<Self, Self::Error> {
        if value.contains('@') {
            Ok(Email(value))
        } else {
            Err(format!("invalid email: {value}"))
        }
    }
}

fn send_welcome(to: &Email) {
    println!("welcome sent to {}", to.0);
}

fn main() {
    match Email::try_from(String::from("alice@example.com")) {
        Ok(email) => send_welcome(&email),
        Err(e) => println!("{e}"),
    }
}
```

Une fois construit, un `Email` est **forcément valide** : « parse, don't validate ». `send_welcome` n'a plus besoin de vérifier.

## 7. Génériques et traits

```rust
use std::fmt;

fn largest<T: PartialOrd>(a: T, b: T) -> T {
    if a > b { a } else { b }
}

trait Describe {
    fn name(&self) -> String;
    fn describe(&self) -> String {
        format!("I am {}", self.name())
    }
}

#[derive(Clone)]
struct Dog;
impl Describe for Dog {
    fn name(&self) -> String { "a dog".to_string() }
}

fn show(item: &impl Describe) { println!("{}", item.describe()); }
fn show_generic<T: Describe>(item: &T) { println!("{}", item.describe()); }
fn show_where<T>(item: &T) where T: Describe + Clone { println!("{}", item.describe()); }

#[derive(Debug, Clone, PartialEq)]
struct Meters(f64);

impl fmt::Display for Meters {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} m", self.0)
    }
}

impl From<f64> for Meters {
    fn from(value: f64) -> Self { Meters(value) }
}

fn main() {
    println!("{}", largest(3, 8));
    show(&Dog);
    show_generic(&Dog);
    show_where(&Dog);

    let animals: Vec<Box<dyn Describe>> = vec![Box::new(Dog)];
    animals.iter().for_each(|a| println!("{}", a.describe()));

    let height: Meters = 1.82.into();
    println!("{height}");
}
```

- Générique + **bound** (`T: PartialOrd`) : ce que `T` doit savoir faire.
- Un trait = un **contrat** ; il peut avoir une méthode **par défaut** (`describe`).
- `&impl Describe`, `<T: Describe>` et `where T: Describe` : trois écritures équivalentes.
- `#[derive(Debug, Clone, PartialEq)]` : traits écrits pour vous. `Display` : pour `{}`. `From` donne `Into` gratuitement.

> [!warning] Mélanger des types : `dyn` derrière un pointeur
> Un `Vec` ne contient **qu'un seul type** : `vec![Circle {…}, Square {…}]` ne compile pas (E0308). Pour mélanger des types qui partagent un trait : `Vec<Box<dyn Shape>>`. Et `dyn Shape` **seul** n'a pas de taille connue (E0277) : toujours derrière `Box` ou `&`.

**Générique** : type connu à la compilation, code copié pour chaque type, le plus rapide. **`dyn`** : types mélangés à l'exécution, appel indirect, toujours derrière `&` ou `Box`.

## 8. Concurrence

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let data = vec![1, 2, 3];
    let handle = thread::spawn(move || data.iter().sum::<i32>());
    let sum = handle.join().unwrap();
    println!("{sum}");

    let counter = Arc::new(Mutex::new(0));
    let handles: Vec<_> = (0..4)
        .map(|_| {
            let counter = Arc::clone(&counter);
            thread::spawn(move || *counter.lock().unwrap() += 1)
        })
        .collect();
    handles.into_iter().for_each(|h| h.join().unwrap());
    println!("{}", *counter.lock().unwrap());
}
```

Paralléliser un calcul avec la crate `rayon` (hors bibliothèque standard, non lançable ici) :

```text
use rayon::prelude::*;
let total: i64 = (1..=1_000_000i64).into_par_iter().map(|n| n * n).sum();
```

| Outil | Rôle |
|---|---|
| `Arc<T>` | plusieurs threads possèdent la même valeur, en lecture seule |
| `Mutex<T>` | un seul accès à la fois pour modifier |
| `Send` / `Sync` | peut changer de thread / peut être partagé par référence |

Deadlock : deux threads prennent deux verrous dans un ordre différent → toujours le même ordre, verrou tenu le moins longtemps possible.

## 9. Asynchrone (Tokio)

Tokio est une crate : ce code se lit, il ne se lance pas ici.

```text
use std::time::Duration;

async fn fetch(url: &str) -> String {
    tokio::time::sleep(Duration::from_millis(100)).await;   // attendre sans bloquer
    format!("content of {url}")
}

#[tokio::main]
async fn main() {
    let page = fetch("a.com").await;                              // une à la fois
    let (a, b) = tokio::join!(fetch("a.com"), fetch("b.com"));    // en même temps

    let task = tokio::spawn(async { fetch("c.com").await });      // tâche de fond
    let c = task.await.unwrap();

    let heavy = tokio::task::spawn_blocking(|| (1..=1_000_000u64).sum::<u64>())
        .await
        .unwrap();                                                // calcul lourd hors du runtime
}
```

1. Calcul (CPU) → threads ou rayon. Attente (réseau, disque) → async.
2. Une future ne fait rien tant qu'on ne l'a pas `.await` ou `spawn`.
3. Piège : `std::thread::sleep` ou un gros calcul dans un `async fn` bloque tout le runtime.

## 10. Channels : communiquer plutôt que partager

Un channel est un tuyau à sens unique : `tx` (*transmitter*) envoie, `rx` (*receiver*) reçoit. Pas de verrou à gérer.

```rust
use std::sync::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        for i in 1..=3 {
            tx.send(i).unwrap();
            thread::sleep(Duration::from_millis(10));
        }
    });
    let first = rx.recv().unwrap();
    println!("first: {first}");
    for value in rx {
        println!("received {value}");
    }

    let (tx, rx) = mpsc::channel();
    for worker_id in 0..3 {
        let tx = tx.clone();
        thread::spawn(move || tx.send(format!("worker {worker_id} done")).unwrap());
    }
    drop(tx);
    let results: Vec<String> = rx.iter().collect();
    println!("{} results", results.len());

    let (tx, rx) = mpsc::sync_channel(2);
    thread::spawn(move || {
        for i in 0..5 {
            tx.send(i).unwrap();
        }
    });
    let total: i32 = rx.iter().sum();
    println!("total: {total}");

    let (tx, rx) = mpsc::channel::<i32>();
    match rx.try_recv() {
        Ok(value) => println!("got {value}"),
        Err(_) => println!("nothing yet"),
    }
    drop(tx);
}
```

1. **Un producteur** : quand le thread se termine, son `tx` est détruit et le channel se ferme. `recv` attend et lit **un** message ; `for` lit tout jusqu'à la fermeture.
2. `send` **donne** la valeur : après `tx.send(report)`, utiliser `report` → E0382.
3. **Plusieurs producteurs** : un `tx.clone()` par thread, puis `drop(tx)` sur l'émetteur d'origine, sinon `for` attend toujours. L'ordre d'arrivée est quelconque.
4. **Canal borné** `sync_channel(2)` : l'envoyeur attend quand 2 messages sont déjà en attente.
5. `try_recv` ne bloque jamais : message ou `Err` tout de suite.

| Méthode | Comportement |
|---|---|
| `tx.send(v)` | envoie `v` (déplacé) ; erreur si le récepteur n'existe plus |
| `tx.clone()` | un émetteur de plus (plusieurs producteurs) |
| `rx.recv()` | attend un message ; `Err` quand tous les `tx` sont détruits |
| `rx.try_recv()` | ne bloque jamais : message ou `Err` tout de suite |
| `for v in rx` / `rx.iter()` | lit tout, s'arrête quand tous les `tx` sont détruits |
| `mpsc::sync_channel(n)` | file limitée à `n` : l'envoyeur ralentit au rythme du consommateur |

1. `mpsc` = *multiple producers, single consumer* : plusieurs `tx`, un seul `rx`.
2. Programme bloqué sur un `for v in rx` ? Un `tx` vit encore quelque part → `drop(tx)`.
3. Channel ou `Arc<Mutex>` ? Channel pour faire passer des résultats d'un thread à l'autre ; `Arc<Mutex>` pour modifier ensemble une même donnée.

> [!tip] À retenir pour le partiel
> Les 15 cas tombent presque tous dans 5 familles : **move** (E0382), **emprunt** (`&` + `&mut`, E0502), **mut oublié** (E0596), **types** (`dyn` sans `Box`, `Vec` mélangé, `collect` sans type, `match` incomplet) et **exécution** (panique, itérateur paresseux, channel jamais fermé).
