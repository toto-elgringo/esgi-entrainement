# Collections : Vec, HashMap, HashSet

## Définitions

- **`Vec<T>`** : liste ordonnée qui grandit, éléments du même type, sur le tas.
- **`HashMap<K, V>`** : dictionnaire, une **clé** unique donne une **valeur**.
- **`HashSet<T>`** : ensemble **sans doublons** et sans ordre.
- **Tranche `&[T]`** : vue empruntée sur des éléments côte à côte (`&Vec`, tableau, `&v[1..3]`).
- **`BTreeMap`** : mêmes méthodes que `HashMap`, clés toujours triées.
- Choix : ordre → `Vec` ; chercher par clé → `HashMap` ; présent ou pas, sans doublons → `HashSet`.

## Syntaxe

```rust
use std::collections::{HashMap, HashSet};

let vide: Vec<i32> = Vec::new();
let premiers = vec![2, 3, 5];
let sept = vec![7; 4];
```

```rust
let mut compteur: HashMap<char, u32> = HashMap::new();
for lettre in "banane".chars() {
    *compteur.entry(lettre).or_insert(0) += 1;
}
```

```rust
let mut groupes: HashMap<i32, Vec<i32>> = HashMap::new();
for n in [4, 9, 7] {
    groupes.entry(n % 3).or_default().push(n);
}
```

```rust
let mut vus = HashSet::new();
for x in v {
    if !vus.insert(*x) {
        return Some(*x);
    }
}
```

## Vec

| Méthode | Effet |
|---|---|
| `push(x)` / `pop()` | ajoute / retire à la **fin** ; `pop` → `Option<T>` (`None` si vide) |
| `len()` | nombre d'éléments (`usize`) |
| `v[i]` | la valeur, **panique** si l'indice n'existe pas |
| `get(i)`, `first()`, `last()` | `Option<&T>` |
| `sort()` | ordre croissant (textes : majuscules avant minuscules) |
| `dedup()` | retire les doublons **qui se suivent** |
| `reverse()` | inverse l'ordre |
| `truncate(n)` | garde les `n` premiers |
| `contains(&x)` | `bool` |
| `to_vec()` | nouveau `Vec`, copie d'une tranche |

## Parcours et paramètres

| Boucle | `x` est | Effet |
|---|---|---|
| `for x in &v` | `&T` | lire |
| `for x in &mut v` | `&mut T` | modifier avec `*x = …` |
| `for x in v` | `T` | consomme `v` (plus utilisable après) |

| Paramètre | Lire | Modifier | Changer la taille |
|---|---|---|---|
| `&[T]` | oui | non | non |
| `&mut [T]` | oui | oui | non |
| `&mut Vec<T>` | oui | oui | oui |
| `mut v: Vec<T>` | oui | oui | oui (possède, renvoie si besoin) |

## HashMap

| Méthode | Renvoie |
|---|---|
| `insert(k, v)` | l'**ancienne** valeur : `None` si clé nouvelle, `Some(ancienne)` sinon |
| `get(&k)` | `Option<&V>` (un `&str` suffit pour des clés `String`) |
| `contains_key(&k)` | `bool` |
| `remove(&k)` | `Option<V>` |
| `len()` / `keys()` | nombre de clés / les clés |
| `entry(k).or_insert(0)` | `&mut V`, case créée à 0 si absente |
| `entry(k).or_default()` | case créée avec la valeur par défaut (`0`, `""`, `Vec` vide) |
| `map[k]` | la valeur, panique si absente |

- `for (cle, valeur) in &map` : couples en références.

## HashSet

| Méthode | Renvoie |
|---|---|
| `insert(x)` | `true` si nouveau, `false` si déjà là |
| `contains(&x)` | `bool` |
| `remove(&x)` | `true` s'il y était |
| `len()` | nombre de valeurs **différentes** |

## Option (suite)

| Méthode | Effet |
|---|---|
| `cloned()` | `Option<&T>` → `Option<T>` par copie (`String` aussi) |
| `copied()` | pareil pour les types copiables (`u32`, `char`…) |
| `map.get(&k).copied().unwrap_or(0)` | le compte, ou 0 |

- `texte.split_whitespace()` : mots en `&str`, sans mot vide. `mot.to_lowercase()` : nouvelle `String`.
- `mot.chars().next()` : initiale, `Option<char>`.
- `match (v.first(), v.last())` : deux `Option` à la fois.

## Pièges

- `vec![7; 4]` répète (`[7, 7, 7, 7]`), `vec![7, 4]` liste.
- `{:?}` obligatoire pour afficher `Vec`, `Option`, `HashMap`.
- Dédoublonner : `sort()` **puis** `dedup()`. Décroissant : `sort()` puis `reverse()`.
- Trier une tranche reçue en lecture : `to_vec()` d'abord.
- `*x *= 10` (pas `x *= 10`) ; `*compteur.entry(c).or_insert(0) += 1` (l'étoile est obligatoire, `or_insert(1)` compterait 2).
- Pas de `push` dans `v` pendant `for x in &v` (E0502). Pas de `push` sur un `&mut [T]`.
- `&Vec<T>` en paramètre : clippy demande `&[T]`.
- Ordre d'une `HashMap` / d'un `HashSet` jamais garanti : trier les clés ou `BTreeMap`.
- `or_default` : écrire le type complet `HashMap<K, Vec<T>>`.
