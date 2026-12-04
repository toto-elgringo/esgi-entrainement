# Structures (struct)

## Définitions

- **Struct** : nouveau type qui regroupe des **champs** sous un nom ; sur la pile, sans allocation, taille connue à la compilation.
- **Struct tuple** : `struct Metres(f64);`, champs numérotés `.0`, `.1`… **Newtype** : deux enveloppes du même `f64` = deux types différents, sans coût.
- **Struct unité** : `struct Marqueur;`, aucun champ, 0 octet.
- **Méthode** : fonction d'un bloc `impl` avec `self` ; `a.m(x)` = `Type::m(&a, x)`.
- **Fonction associée** : sans `self`, appelée `Type::f()` (ex. `new`, simple convention).
- **`Self`** = le type du bloc `impl` ; **`self`** = la valeur.
- **Trait** : capacité d'un type ; `#[derive(...)]` l'écrit automatiquement.
- **Const générique** : `const N: usize`, une valeur connue à la compilation.
- **Monomorphisation** : une version du code par combinaison `(T, N)` utilisée ; rapide à l'exécution, compilation plus longue.
- **Alignement** : une valeur commence à une adresse multiple de son alignement. **Remplissage** (*padding*) : octets vides ajoutés pour ça.

## Syntaxe

```rust
struct Eleve {
    nom: String,
    age: u32,
}
let mut a = Eleve { nom: "Alice".to_string(), age: 20 };
a.age += 1;
let b = Eleve { nom: String::from("Bob"), ..a };
```

- Tous les champs à la création. `{ nom, age }` = `{ nom: nom, age: age }`. `..a` complète avec les champs de `a` (déplacés).
- Champ `String` : `String::from("…")` ou `t.to_string()` depuis un `&str`.

```rust
impl Rectangle {
    fn carre(cote: u32) -> Self {
        Self { largeur: cote, hauteur: cote }
    }
    fn aire(&self) -> u32 { self.largeur * self.hauteur }
    fn agrandir(&mut self, f: u32) { self.largeur *= f; self.hauteur *= f; }
    fn garnir(mut self, p: u32) -> Self { self.prix += p; self }
}
```

| Premier paramètre | Rôle | Après l'appel |
|---|---|---|
| `&self` | lit (par défaut) | utilisable |
| `&mut self` | modifie | utilisable, variable `mut` |
| `self` / `mut self` | consomme (transforme) ; `-> Self` pour enchaîner | déplacée |
| aucun | fonction associée | `Type::f()` |

- Dans `impl`, les champs se lisent **par `self.champ`**. `r.litres` = champ, `r.litres()` = méthode.
- `#[must_use]` : avertit si on ignore le résultat ; `let _ = …;` pour le jeter exprès.
- `&&` = et, `||` = ou.

## derive

```rust
#[derive(Debug, Clone, PartialEq)]
struct Point {
    x: i32,
    y: i32,
}
```

| Trait | Permet |
|---|---|
| `Debug` | `{:?}` (une ligne) et `{:#?}` (un champ par ligne, 4 espaces, virgule finale) |
| `Clone` | `.clone()` |
| `PartialEq` | `==`, `!=` |
| `Copy` | copie automatique (tous les champs `Copy`, avec `Clone`) |

- `assert_eq!` demande `Debug` + `PartialEq`. `{}` demande `Display` (pas encore) : utiliser `format!` qui **renvoie** une `String`.
- Un champ `String` s'affiche entre guillemets avec `{:?}`.

## Génériques

```rust
struct PileFixe<T, const N: usize> {
    cases: [T; N],
    taille: usize,
}
impl<T, const N: usize> PileFixe<T, N> {
    fn depuis_tableau(cases: [T; N]) -> Self { Self { cases, taille: 0 } }
}
```

- `T` et `N` se **déduisent** du tableau donné ; `N` s'utilise comme un nombre (`self.taille == N`).
- `PileFixe<u8, 3>` et `PileFixe<u8, 8>` = deux types différents.

| Sortir une valeur d'un `[T; N]` | Renvoie | Condition |
|---|---|---|
| référence | `Option<&T>` | aucune |
| copie | `Option<T>` | `T: Copy` |
| `[Option<T>; N]` + `.take()` | `Option<T>` | aucune |

| Outil | Rôle |
|---|---|
| `std::array::from_fn(\|_\| None)` | tableau de `N` cases à `None` |
| `case.take()` | sort la valeur, laisse `None` |
| `case.as_ref()` | `&Option<T>` → `Option<&T>` (regarder) |
| `case.is_some()` | `true` si la case est remplie |

## Pile bornée

- Tableau + `taille` : empiler = écrire en `cases[taille]` puis `taille += 1` ; dépiler = `taille -= 1` puis lire. Haut = `taille - 1`.
- Index : `usize` obligatoire (`self.taille as usize` si `u8`).

## Mémoire et fichiers

- Gros contenu (struct sans `Box` ni `Vec`) → débordement de pile : arrêt net (`abort`), pas une panique. Taille = cases × taille d'une case.
- `include_str!("../f.txt")` → `&'static str`, `include_bytes!` → `&'static [u8]` : fichier copié dans le binaire **à la compilation**, chemin relatif au `.rs`.
- Mesurer : `--release`, `black_box`, se méfier d'un chiffre trop beau (boucle supprimée, inlining).

## Disposition mémoire

| Type | Taille = alignement |
|---|---|
| `u8`, `bool` | 1 |
| `u16` | 2 |
| `u32` | 4 |
| `u64` | 8 |

- `#[repr(C)]` : ordre écrit ; chaque champ à un multiple de son alignement ; taille finale arrondie au multiple du **plus grand** alignement.
- Ranger du plus grand alignement au plus petit supprime les trous intérieurs.
- `size_of::<T>()`, `align_of::<T>()`, `offset_of!(T, champ)` (dans `std::mem`).

| Attribut | Effet |
|---|---|
| aucun | Rust choisit l'ordre (non garanti) |
| `#[repr(C)]` | ordre et règles du C (FFI, format binaire) |
| `#[repr(C, packed)]` | aucun remplissage ; `&p.b` refusé (E0793), copier `let b = p.b;` |
| `#[repr(C, align(64))]` | une valeur par ligne de cache |

## Pièges

- Pas de `mut` sur un champ : `let mut x` ou paramètre `&mut Type` (sinon E0594).
- Soustraction de non signés (`u32`, `usize`) : tester **avant** (`if q > self.litres { return false; }`), sinon panique en debug.
- `f64` : écrire `100.0`, pas `100`.
- Bornes : « plus de 300 » = `> 300`, « inférieur ou égal » = `<=`.
- `{:?}` sans `#[derive(Debug)]` → E0277 ; `.clone()` sans `Clone` → E0599 ; `==` sans `PartialEq` → E0369.
- `Some(self.cases[i])` pour un `T` quelconque → E0507. `[None; N]` avec `T = String` → E0277.
- Dans une struct, `String` plutôt que `&str` (les références demandent des durées de vie).
