# Macros

## Définitions

- **Macro** : code qui écrit du code, reconnue au `!` (`println!`, `vec!`). **Dépliée** à la compilation, **avant** la vérification des types.
- **Macro déclarative** (`macro_rules!`) : un `match` sur du code, motif `=>` code produit, premier bras qui correspond gagne.
- **Variable de macro** : `$nom`, avec un **fragment** (`$x:expr`) qui dit le genre de code accepté.
- **Jeton** (`tt`) : plus petit morceau de code (nom, nombre, texte, symbole comme `>=`) ; un groupe `( )`, `[ ]`, `{ }` compte pour **un**.
- **Hygiène** : un `let` écrit dans la macro ne se mélange pas avec les variables de l'appelant. Les items générés (fonctions, structures, champs) restent visibles.
- **`#[derive(Trait)]`** : macro qui lit la structure et écrit l'`impl` champ par champ (`cargo expand` pour voir le code).
- **Macro procédurale** : fonction Rust lancée par le compilateur (`TokenStream` → `TokenStream`), dans une crate `proc-macro` à part (aidée par `syn` et `quote`).

## Macros de la std

| Macro | Rôle |
|---|---|
| `println!`, `print!` | affiche |
| `format!` | construit une `String` |
| `vec!` | construit un `Vec` |
| `assert!`, `assert_eq!` | panique si faux |
| `panic!`, `todo!`, `unreachable!` | arrêtent le programme |
| `stringify!(1 + 2)` | le **texte** `"1 + 2"`, sans calcul |
| `matches!(v, 'A' \| 'B')`, `matches!(v, Some(n) if n >= 18)` | `true` si la valeur a cette forme |

## Fragments

| Fragment | Capture | Exemple |
|---|---|---|
| `expr` | une expression entière (reste groupée) | `1 + 2`, `f(x)` |
| `ident` | un nom | `ma_fonction` |
| `ty` | un type | `Vec<i32>` |
| `tt` | un seul jeton | `+`, `x`, `(a, b)` |
| `literal` (pas `lit`) | une valeur littérale | `42`, `"texte"` |
| `pat` | un motif | `Some(x)` |
| `block` | un bloc | `{ a + b }` |

| Répétition | Sens |
|---|---|
| `$( … ),*` | zéro ou plus, séparés par `,` |
| `$( … ),+` | au moins un |
| `$( … )?` | zéro ou un ; `$(,)?` = virgule finale permise |

## Syntaxe

```rust
macro_rules! cube {
    ($x:expr) => {
        $x * $x * $x
    };
}
```

```rust
macro_rules! lecteur {
    ($nom:ident: $type:ty) => {
        fn $nom(&self) -> &$type { &self.$nom }
    };
}
```

```rust
macro_rules! en_metres {
    ($n:tt km) => { $n as f64 * 1000.0 };
    ($n:tt cm) => { $n as f64 / 100.0 };
}
```

```rust
macro_rules! somme {
    ($($x:expr),* $(,)?) => { 0 $(+ $x)* };
}
macro_rules! ensemble {
    ($($x:expr),* $(,)?) => { HashSet::from([$($x),*]) };
}
```

```rust
macro_rules! afficher_notes {
    ($($nom:expr => $note:expr),* $(,)?) => {
        $( println!("{} : {}/20", $nom, $note); )*
    };
}
```

```rust
macro_rules! produit {
    ($x:expr) => { $x };
    ($x:expr, $($reste:expr),+) => { $x * produit!($($reste),+) };
}
macro_rules! nb {
    () => { 0usize };
    ($premier:tt $($reste:tt)*) => { 1usize + nb!($($reste)*) };
}
```

```rust
macro_rules! double_bon {
    ($x:expr) => {{
        let valeur = $x;
        valeur + valeur
    }};
}
```

| Procédurale | Attribut de définition | Utilisation |
|---|---|---|
| derive | `#[proc_macro_derive(Nom)]` | `#[derive(Serialize)]` : ajoute un `impl` |
| attribut | `#[proc_macro_attribute]` | `#[tokio::main]`, `#[test]` : réécrit l'item |
| fonction | `#[proc_macro]` | `sqlx::query!("…")` |

## Règles

- Bras testés **de haut en bas** ; un bras doit consommer **tout** l'appel ; sinon `no rules expected the token`.
- Tout ce qui n'est pas `$…` dans le motif doit être écrit tel quel dans l'appel (mots-clés inventés : `plus`, `sur`, `km`).
- Après `$x:expr`, seulement `=>`, `,` ou `;` → sinon prendre `tt`.
- Une variable répétée ne s'utilise que dans une répétition `$( … )` du code produit (« still repeating at this depth »).
- Récursion : cas de base **en premier**, puis « un élément + le reste » (`+` pour exiger au moins un reste). Limite : 128 niveaux.
- Plusieurs instructions ou un `let` dans le corps : doubles accolades `{{ … }}`.
- Appel avec `( )`, `[ ]` ou `{ }` ; hors d'une fonction avec `( )` ou `[ ]` → `;` après l'appel.
- Champ non `Copy` dans un getter : renvoyer `&$type` / `&self.$nom`.
- `HashMap::from([(cle, valeur), …])` : produire `$( ($k, $v) ),*`. Collection vide : préciser le type.
- `0usize` / `1usize` pour un compte de type `usize`.
- Macro **définie avant** son utilisation dans le fichier.
- Fonction d'abord (générique si besoin) ; macro seulement pour : nombre variable d'arguments, générer des noms, syntaxe sur mesure, texte du code (`stringify!`).

## Pièges

- Oublier le `;` entre deux bras.
- `$x` utilisé deux fois = expression **calculée deux fois** → `let valeur = $x;`.
- `somme` sans le `0` devant : `somme!()` vide, `+ 1 + 2` invalide.
- `cube!(1 + 1)` vaut 8 en Rust (expression groupée), 4 avec un `#define` du C.
- Une division entière par 0 panique : tester `$total == 0` et renvoyer `None`.
