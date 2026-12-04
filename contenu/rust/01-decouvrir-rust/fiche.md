# Découvrir Rust

## Définitions

- **Rust** : sûreté mémoire + vitesse du C, **sans ramasse-miettes**.
- **Ramasse-miettes** (garbage collector) : programme en fond qui libère la mémoire inutilisée (Java, Python, JavaScript). Rust n'en a pas.
- **Ownership** : chaque valeur a **un seul propriétaire** ; elle est libérée quand il sort de son bloc `{ }`. Vérifié à la compilation.
- **Panique** : arrêt propre du programme avec un message (ex. indice hors du tableau).
- **`Option<T>`** : valeur qui peut manquer : `Some(valeur)` ou `None`. Pas de `null` en Rust.
- **Crate** : paquet Rust (programme ou bibliothèque), publié sur **crates.io**, documenté sur **docs.rs** (sélection : blessed.rs).
- **Module** : morceau d'une crate (fichier ou bloc `mod`).
- **Abstraction à coût nul** : `.iter().filter().map().sum()` est aussi rapide qu'une boucle écrite à la main.

## Outils

| Outil | Rôle |
|---|---|
| `rustup` | installe et met à jour les outils (toolchains) |
| `rustc` | le compilateur (rarement appelé directement) |
| `cargo` | crée, compile, lance, teste, gère les dépendances |
| `rustfmt` | met en forme le code (`cargo fmt`), ne change pas le sens |
| `clippy` | conseils (lints) pour améliorer le code (`cargo clippy`) |
| `rust-docs` | documentation hors ligne (`rustup doc`) |

```bash
rustup update
cargo new hello
cargo run
rustc --explain E0425
```

## Versions, canaux, éditions

| Mot | Sens |
|---|---|
| **version** | le compilateur (1.80, 1.81…), une stable toutes les **6 semaines** |
| **canal** | stable (au quotidien), beta (future stable), nightly (expérimental) |
| **édition** | règles de syntaxe du projet (2015, 2018, 2021, 2024), dans `Cargo.toml`, environ tous les 3 ans |

- Des crates d'éditions différentes fonctionnent ensemble.
- Promesse de stabilité (1.0) : un code qui compile en 1.0 compile avec toutes les versions suivantes.

## Histoire

| Date | Événement |
|---|---|
| 2006 | projet perso de Graydon Hoare (Mozilla) |
| 2009 | adopté par Mozilla pour **Servo** |
| 15 mai 2015 | **Rust 1.0** |
| 2021 | Rust Foundation |
| 2022 | 2e langage du noyau Linux |

## Règles

- Priorités : **Safety > Performance > Productivity**. En cas de conflit, la sûreté gagne.
- Bugs empêchés : mémoire utilisée après libération, double libération, débordement de tableau (panique), `NULL` (remplacé par `Option`), deux threads qui modifient la même donnée.
- Environ 70 % des failles de Microsoft et Chrome viennent d'erreurs mémoire.
- Défauts : apprentissage difficile (ownership, n°1), compilation longue (n°2), async difficile. On écrit le **nouveau** code en Rust plutôt que de tout réécrire.

## Syntaxe

```rust
fn main() {
    println!("Hello, world!");
    let v = [10, 20, 30];
    println!("{:?}", v.get(10));
}
```

- `fn main()` : point de départ du programme. `println!` affiche puis passe à la ligne.
- `v[10]` hors limites → panique ; `v.get(i)` → `Some(valeur)` ou `None`.

## Lire une erreur

| Partie | Sens |
|---|---|
| `error[E0425]` | code de l'erreur + résumé |
| `--> src/main.rs:4:5` | fichier, ligne, colonne (`^^^^` sous le morceau fautif) |
| `help:` | correction proposée, souvent exacte |

- **E0425** : nom introuvable (faute de frappe). **E0308** : types différents. **E0384** : variable non modifiable modifiée.

## Pièges

- Le texte affiché est comparé **caractère par caractère** (majuscule, virgule, espace, `!`).
- Version ≠ édition ≠ canal.
