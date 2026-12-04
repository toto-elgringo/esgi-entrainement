# Premiers pas

## Cargo

| Commande | Rôle |
|---|---|
| `cargo new p` | nouveau projet (`Cargo.toml` + `src/main.rs`) |
| `cargo check` | vérifie sans fabriquer le programme (le plus rapide) |
| `cargo build` | fabrique sans lancer |
| `cargo run` | compile (debug) puis lance |
| `cargo run --release` | compile optimisé puis lance |
| `cargo test` | lance les tests |
| `cargo add rand` | ajoute une dépendance |

| | debug (défaut) | release |
|---|---|---|
| Optimisations | aucune | maximales |
| Débordement d'entier | **panique** | repart à zéro sans prévenir |

## Définitions

- **Macro** : nom finissant par `!` (`println!`, `print!`, `todo!`), écrit du code à la compilation.
- **Binding** : liaison nom → valeur (`let`). **Immuable** par défaut, `mut` pour modifier.
- **Expression** : produit une valeur (`x + 1`, `if`, `match`, bloc `{ }`). **Instruction** : finit par `;`, vaut `()` (*unit*).
- **Récursive** : fonction qui s'appelle elle-même ; **cas de base** (réponse directe) + **cas général** (plus petit).
- `todo!()` : compile, mais panique avec `not yet implemented` si on passe dessus.

## Syntaxe

```rust
let a = 42;
let mut b = 0;
b += 1;
println!("{a} {}", b + 1);
print!("sans retour à la ligne");
```

```rust
fn tarif(age: u32) -> u32 {
    if age < 12 { 5 } else if age <= 25 { 8 } else { 12 }
}
```

- Types des paramètres et du retour obligatoires. Dernière expression **sans `;`** = valeur renvoyée ; `return` seulement pour sortir plus tôt.
- `{nom}` seulement avec un nom de variable ; pour un calcul : `{}` puis la valeur après la virgule. `{x:?}` = affichage debug (`Some`, `None`, `Ok`, `Err`).
- Raccourcis : `+=`, `-=`, `*=`, `/=`, `%=`. `%` = reste. `!` = non. `n.is_multiple_of(d)` = `n % d == 0`.

## Types de nombres

| Type | Valeurs |
|---|---|
| `u8` / `i8` | 0 à 255 / -128 à 127 |
| `u16` / `i16` | 0 à 65 535 / -32 768 à 32 767 |
| `u32` / `i32` | `i32` = entier par défaut |
| `u64` / `i64` | jusqu'à environ 1,8 × 10¹⁹ |
| `usize` | indices et longueurs (`v[i]`) |
| `f32` / `f64` | virgule, `f64` par défaut |

- `u` = positif seulement, `i` = signé ; le nombre = bits. `100_000` = 100000.

## Conversions et débordement

| Écriture | Comportement |
|---|---|
| `u32::from(x)` / `x.into()` | seulement sans perte possible |
| `x as u8` | toujours, **coupe en silence** (reste de la division par 256 : `300 as u8` = 44) |
| `u8::try_from(x)` | `Ok(v)` ou `Err` ; `.ok()` → `Some(v)` ou `None` |
| `a.checked_add(b)` | `None` si ça déborde, sinon `Some(somme)` |
| `a.saturating_add(b)` | bloque au maximum (255 pour `u8`) |
| `a.wrapping_add(b)` | repart de zéro (250 + 10 → 4) |

- Aucune conversion automatique : `u8 + u32` ne compile pas.

## Boucles

```rust
for i in 1..=5 {}
for _ in 0..4 {}
while !n.is_multiple_of(d) { d += 1; }
let r = loop {
    n += 1;
    if n == 10 { break n * 2; }
};
```

| Écriture | Valeurs |
|---|---|
| `0..n` | 0 à n − 1 (fin **exclue**), n tours |
| `1..=n` | 1 à n (fin **incluse**) |

- `for` = nombre de tours connu, `while` = condition, `loop` + `break valeur` = sortie à la main.
- Somme : partir de 0. Produit : partir de 1.

## match

```rust
let m = match note {
    0 => "nul",
    1..=9 => "insuffisant",
    10 | 11 => "passable",
    n if n <= 20 => "bien",
    _ => "note invalide",
};
```

- **Exhaustif** (sinon E0004), tous les bras du **même type**, testés **dans l'ordre** : le premier qui correspond gagne.
- `"texte"` a le type `&'static str` ; `.to_string()` donne une `String` (`7.to_string()` → `"7"`).

## Récursion et boucle

```rust
fn factorielle(n: u64) -> u64 {
    match n {
        0 => 1,
        _ => n * factorielle(n - 1),
    }
}
```

- Deux appels par appel (`f(n - 1) + f(n - 2)`) : très lent.
- Version boucle : deux variables `mut` décalées à chaque tour, avec une variable temporaire pour garder l'ancienne valeur.

## Pièges

- **E0384** : variable modifiée sans `mut`.
- `;` de trop en fin de fonction → « expected `u32`, found `()` ».
- Bornes : « jusqu'à 3 inclus » = `<= 3`, pas `< 3`.
- `match` / `else if` : le cas le plus précis d'abord (multiple de 15 avant 3 et 5), `_` / `else` en dernier.
