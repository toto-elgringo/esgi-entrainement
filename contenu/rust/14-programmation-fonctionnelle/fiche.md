# Programmation fonctionnelle

## Définitions

- **Fonction pure** : même entrée → même sortie, **et** aucun effet de bord.
- **Effet de bord** : tout ce qui s'ajoute au résultat (afficher, lire l'heure ou un fichier, modifier une valeur reçue en `&mut`, hasard).
- **Cœur pur, bords impurs** : calculs dans des fonctions pures, lecture et affichage dans `main`.
- **Tout est expression** : `let x = if … { … } else { … };`, `let x = match … { … };`.
- **Fonction d'ordre supérieur** : reçoit ou renvoie une fonction.
- **Composer** : brancher la sortie de `f` sur l'entrée de `g` : `g(f(x))`.
- **Récursion** : un **cas de base** (s'arrête) + un **cas récursif** (problème plus petit).
- **Paresse** : un itérateur ne calcule un élément que lorsqu'un consommateur le demande.
- **Masquage** (*shadowing*) : un nouveau `let` du même nom cache l'ancien, le type peut changer.

## Fonctions comme valeurs

| Écriture | Accepte |
|---|---|
| `f: impl Fn(i32) -> i32` | fonctions et closures |
| `<F>` + `where F: Fn(i32) -> i32` | pareil, avec un générique nommé |
| `fn(i32) -> i32` (type, minuscule) | fonctions et closures **sans capture** |
| `-> impl Fn(i32) -> bool` | renvoie **une** closure (`move`) |
| `Box<dyn Fn(f64) -> f64>` | mélanger plusieurs closures (`if`, `match`, `Vec`) |

- Paramètre : demander le trait le moins exigeant (`FnOnce` si appelé une fois, sinon `FnMut`, sinon `Fn`).
- Passer une fonction : son nom **sans parenthèses** (`appliquer(triple)`).
- `type Regle = Box<dyn Fn(&str) -> bool>;` : alias de type.

```rust
fn composer<A, B, C>(f: impl Fn(A) -> B, g: impl Fn(B) -> C) -> impl Fn(A) -> C {
    move |x| g(f(x))
}

fn convertisseur(unite: &str) -> Box<dyn Fn(f64) -> f64> {
    match unite {
        "km" => Box::new(|m| m / 1000.0),
        _ => Box::new(|m| m),
    }
}
```

## fold, reduce, scan

```rust
let (min, max) = v.iter().fold((i32::MAX, i32::MIN), |(mn, mx), &t| (mn.min(t), mx.max(t)));
let cri = (0..3).fold(String::from("Go"), |t, _| t + "!");
let total = etapes.iter().fold(depart, |texte, etape| etape(texte));
let cumuls: Vec<u32> = v.iter().scan(0, |total, &x| {
    *total += x;
    Some(*total)
}).collect();
```

- Valeur de départ de `fold` = résultat pour une liste vide (`0`, `1`, `String::new()`, `Vec::new()`, `None`).
- `reduce(|a, b| …)` : départ = 1er élément, renvoie `Option` (`None` si vide).
- `scan` : produit l'état après **chaque** élément (le départ n'est pas produit) ; `None` arrête.
- Dictionnaire en accumulateur : `fold(BTreeMap::new(), |mut m, x| { *m.entry(cle).or_insert(0) += x; m })`.

## Adaptateurs et consommateurs

| Méthode | Effet |
|---|---|
| `filter_map(\|x\| option)` | garde le contenu des `Some` (0 ou 1 élément) |
| `flat_map(\|x\| iterateur)` | 0, 1 ou plusieurs éléments, mis bout à bout |
| `flatten()` | aplatit une suite de suites |
| `take_while(c)` | garde **jusqu'au** premier qui échoue (exclu), puis s'arrête |
| `skip_while(c)` | saute tant que vrai, puis garde **tout** le reste |
| `chain(autre)` | bout à bout |
| `step_by(n)` | le 1er, puis un tous les `n` |
| `windows(k)` | fenêtres glissantes (tranche ; `n - 1` fenêtres de 2) |
| `chunks(k)` | paquets séparés, le dernier peut être plus court |
| `partition(c)` | `(Vec ok, Vec autres)` |
| `min_by_key` / `max_by_key` | selon une clé `Ord` |
| `min_by` / `max_by` | selon une comparaison (`total_cmp` pour `f64`) |

- Égalités : `max_by*` renvoie le **dernier**, `min_by*` le **premier** ; `min_by_key(|x| Reverse(cle))` = le plus grand, premier à égalité.
- Deux boucles imbriquées : `a.iter().flat_map(|x| b.iter().map(move |y| (x, y)))`.
- Paires sans doublon : `enumerate()` puis `liste[i + 1..]`.
- `c.to_digit(10)` : `Option<u32>` ; `std::iter::repeat_n(x, n)` : `x` répété `n` fois.

## collect

| Type demandé | À partir de |
|---|---|
| `String` | `char` ou `&str` |
| `HashMap` / `BTreeMap` | paires `(clé, valeur)` |
| `HashSet` / `BTreeSet` | valeurs (sans doublons ; `BTree*` = triés) |
| `Result<Vec<T>, E>` | `Result` : `Ok(liste)` ou la **première** erreur |
| `Option<Vec<T>>` | `Option` : `Some(liste)` ou `None` |

## Option et Result en chaîne

| Méthode | Sur `Some(x)` / `Ok(x)` | Sur `None` / `Err(e)` |
|---|---|---|
| `map(f)` | `Some(f(x))` | inchangé |
| `and_then(f)` (`f` renvoie `Option` / `Result`) | `f(x)` | inchangé |
| `filter(c)` (Option) | `Some(x)` si `c` vraie, sinon `None` | `None` |
| `ok_or(e)` / `ok_or_else(\|\| e)` | `Ok(x)` | `Err(e)` |
| `unwrap_or_else(\|\| v)` | `x` | `v` |
| `map_or(v, f)` | `f(x)` | `v` |

- `map` avec une `f` qui renvoie `Option` → `Option<Option<_>>` : prendre `and_then`.
- `_or_else` / `then(|| …)` ne calculent qu'en cas de besoin (préférer pour un `format!`) ; `cond.then_some(v)` → `Some(v)` ou `None`.
- `Some(t).filter(|t| !t.is_empty()).ok_or(Erreur::Vide)?` : condition en milieu de chaîne.

## Récursion et motifs de tranche

| Motif | Accepte |
|---|---|
| `[]` | liste vide |
| `[x]` / `[a, b]` | exactement 1 / 2 éléments |
| `[premier, reste @ ..]` | au moins 1 |
| `[debut @ .., dernier]` | au moins 1 |
| `[premier, .., dernier]` | au moins 2 |
| `[a, b, ..]` | au moins 2 (puis rappeler sur `&liste[1..]`) |

```rust
fn somme(liste: &[i32]) -> i32 {
    match liste {
        [] => 0,
        [premier, reste @ ..] => premier + somme(reste),
    }
}
```

- Nouvelle liste : `[vec![x * 2], doubler(reste)].concat()`.
- Garde sur un nombre : `n if n % 2 == 0 => …`. Un seul appel récursif par étape (`let moitie = …;`).
- Type récursif : `enum Arbre { Feuille(i32), Noeud(Box<Arbre>, Box<Arbre>) }` (`Box` obligatoire).

## Itérateurs maison

| Besoin | Outil |
|---|---|
| chaque élément vient du précédent | `std::iter::successors(Some(x), \|&x\| …)` |
| un état caché, usage unique | `std::iter::from_fn(move \|\| …)` |
| suite infinie simple | `(1..)`, `std::iter::repeat`, `cycle()` |
| renvoyer une suite | `-> impl Iterator<Item = T>` |
| itérateur réutilisable | `struct` + `impl Iterator` |

```rust
impl Iterator for CompteARebours {
    type Item = u32;
    fn next(&mut self) -> Option<u32> {
        if self.reste == 0 { return None; }
        self.reste -= 1;
        Some(self.reste + 1)
    }
}
```

- `next` : garder la valeur, avancer l'état, renvoyer `Some(valeur)` ; `None` pour finir. `(a, b) = (na, nb)` calcule tout avant d'affecter.
- `checked_mul` / `checked_add` : `None` au lieu de paniquer ; `wrapping_mul` / `wrapping_add` : font le tour.

## Données immuables

- `Joueur { points: 0, ..ancien }` : reprend les autres champs (les **déplace** ; `..ancien.clone()` pour garder l'ancien).
- Prendre, transformer, rendre : `fn trier(mut v: Vec<i32>) -> Vec<i32> { v.sort(); v }`.
- `sort_by_key(|x| cle)`, `sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(&b.0)))` : tris **stables**.

## Traduire une boucle

| Dans la boucle | En fonctionnel |
|---|---|
| `if` qui écarte | `filter` |
| `push(transformation(x))` | `map` + `collect` |
| `total += x` / `compteur += 1` | `sum` ou `fold` / `count` |
| `break` au premier trouvé | `find`, `position`, `any` |
| `break` quand la condition devient fausse | `take_while` |
| variable « précédent » | `windows(2)` |
| liste des valeurs successives | `scan` |
| deux boucles imbriquées | `flat_map` |

## Pièges

- `println!` dans une fonction : plus pure, même si le résultat ne change pas.
- `composer(f, g)` fait `f` **puis** `g`.
- Deux closures n'ont jamais le même type : `if` / `else` avec `impl Fn` → E0308, il faut `Box<dyn Fn>`.
- Closure renvoyée ou closure intérieure de `flat_map` : `move` (sinon E0373).
- Suite infinie : toujours `take`, `take_while` ou `find` ; `filter(…).take(3)` ≠ `take(3).filter(…)`.
- `max_by_key` refusé sur `f64` : `max_by(|a, b| a.total_cmp(b))`.
- `windows(2)` sur 0 ou 1 élément : aucune fenêtre, `max()` donne `None`.
- Récursion profonde sur une très longue liste : débordement de pile, préférer un itérateur.
- Prix en centimes : multiplier **avant** de diviser.
