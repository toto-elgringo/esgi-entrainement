# Enums et Option

## Définitions

- **Enum** : type dont la valeur est **une seule** de ses variantes. Valeur : `Type::Variante`.
- **Type somme** (enum) : les valeurs des variantes **s'additionnent**. **Type produit** (struct, tuple) : les valeurs des champs **se multiplient**.
- **Variante** : sans donnée (compte 1), avec champs numérotés `V(f64, f64)` ou nommés `V { x: f64 }` (compte autant que ses données).
- **Exhaustif** : un `match` doit couvrir toutes les variantes, sinon erreur E0004 (`not covered`).
- **Garde** : `x if condition =>`, le bras ne gagne que si le motif correspond **et** la condition est vraie.
- **`Option<T>`** : `Some(valeur)` ou `None`, remplace `null`. Un `Option<i32>` n'est **pas** un `i32`.
- **`Result<T, E>`** : `Ok(valeur)` ou `Err(erreur)`, l'échec est écrit dans la signature.
- **Discriminant** (étiquette) : dit quelle variante est présente. **Niche** : valeur jamais utilisée par un type, qui sert d'étiquette gratuite.

## Syntaxe

```rust
#[derive(Debug, Clone, Copy, PartialEq)]
enum Forme {
    Cercle { rayon: f64 },
    Rectangle(f64, f64),
    Point,
}
```

```rust
let aire = match f {
    Forme::Cercle { rayon } => std::f64::consts::PI * rayon * rayon,
    Forme::Rectangle(l, h) => l * h,
    Forme::Point => 0.0,
};
```

```rust
match n {
    0 => "zéro",
    x if x % 4 == 0 => "multiple de 4",
    x if x % 2 == 0 => "pair",
    _ => "impair",
}
```

```rust
if let Some(p) = prix(article) {
    println!("{article} : {p} €");
} else {
    println!("{article} : pas en rayon");
}
```

```rust
fn compter_lignes(chemin: &str) -> std::io::Result<usize> {
    let texte = std::fs::read_to_string(chemin)?;
    Ok(texte.lines().count())
}
```

## Motifs

| Écriture | Effet |
|---|---|
| `Forme::Cercle { rayon }` / `{ rayon: r }` | sort le champ (sous son nom / renommé) |
| `Forme::Rectangle(l, h)` | sort les champs dans l'ordre |
| `Objet::Arme(Arme::Arc { degats, portee })` | ouvre plusieurs niveaux d'un coup |
| `A \| B` | l'un **ou** l'autre ; chaque côté sort les **mêmes** variables |
| `..` / `_` | ignore les champs non cités / une valeur |
| `autre => autre` | attrape tout et renvoie la valeur sans y toucher |
| `*degats` | valeur d'une référence (sur `&self`, les données sorties sont des `&`) |

## Méthodes

- `#[derive(Debug, Clone, Copy, PartialEq)]` marche sur une enum comme sur une struct.
- `&self` lit, `&mut self` modifie sur place (variable `let mut`), `self` consomme.
- **Machine à états** : enum + méthodes `fn transition(self) -> Self` ; on réécrit `let x = x.transition();`.

## Méthodes d'Option

| Méthode | Résultat |
|---|---|
| `is_some()` / `is_none()` | `true` / `false` |
| `unwrap_or(d)` | la valeur, ou `d` (même type que le contenu) |
| `map(\|v\| …)` | transforme la valeur si elle existe, `None` reste `None` |
| `take()` | sort la valeur, laisse `None` (variable `mut`) |
| `unwrap()` | la valeur, ou **panique** sur `None` |

- `x.map(…).unwrap_or(d)` : transforme puis ouvre, sans `match`.
- `texte.chars().next()` / `.last()` : premier / dernier caractère, `Option<char>`.
- `a.saturating_sub(b)` : soustraction bloquée à 0 (un `u32` qui passe sous 0 panique en debug).

## Opérateur `?` et sorties

- `expr?` : `Ok(v)` donne `v`, `Err(e)` renvoie tout de suite `Err(e)` à l'appelant (convertit l'erreur si possible).
- `?` seulement dans une fonction qui renvoie `Result` (ou `Option`) ; `fn main() -> std::io::Result<()>` est permis.
- `std::fs::read_to_string(chemin)?` : lit tout un fichier. `texte.lines().count()`, `texte.split_whitespace().count()`.
- Erreur : `eprintln!` (sortie d'erreur) puis `std::process::exit(1)`.
- Textes : `"fixe".to_string()`, `format!("… {x} …")`, `n.to_string()` ; `{:+}` affiche le signe, `{:.2}` deux décimales.

## Taille en mémoire

- Taille d'une enum = plus grosse variante (étiquette comprise), arrondie au multiple de l'alignement du plus gros champ.
- Alignement : un champ de `n` octets (`u8` 1, `u16` 2, `u32` / `char` 4, `u64` / référence 8) se place sur un multiple de `n`.
- `Option<T>` : si `T` a des niches (référence, `NonZeroU32`, `bool`, `char`, petite enum), même taille que `T` ; sinon étiquette + arrondi.

| Type | Taille | `Option<…>` |
|---|---|---|
| `u8` | 1 | 2 |
| `u16` | 2 | 4 |
| `u32` | 4 | 8 |
| `NonZeroU32`, `char` | 4 | 4 |
| `bool` | 1 | 1 |
| `&T` | 8 | 8 |

- `std::mem::size_of::<T>()` mesure ; `#[repr(C)]` donne la disposition du C ; `union` = sans étiquette, lecture dans `unsafe`.

## Pièges

- `Saison::Ete`, jamais `Ete` seul ni `Saison.Ete`.
- `_ =>` sur ses propres enums : le compilateur ne signale plus les variantes ajoutées. Le garder pour les nombres et textes.
- Bras testés de haut en bas : mettre le cas **le plus précis** en premier.
- Tous les bras d'un `match` donnent le **même type** (`String` partout : `.to_string()` ou `format!`).
- Fonction qui renvoie `Option` : `Some(5)`, jamais `5` ; qui renvoie `Result` : finir par `Ok(…)`.
- `"Léa".len()` compte les **octets** (4), pas les lettres.
- Écrire `PI`, jamais `3.14` (refusé par clippy).
