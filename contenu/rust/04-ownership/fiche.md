# Ownership

## Définitions

- **Binding** : lien nom → valeur ; il peut être **transféré** (*move*), **prêté** (*borrow*) ou **rompu** (*drop*).
- **Portée** (*scope*) : du `let` jusqu'à l'accolade `}` du bloc (fonction, bloc, boucle, bras de `match`).
- **Drop** : destruction automatique en fin de portée, dans l'**ordre inverse** de création.
- **RAII** : la vie d'une ressource (mémoire, fichier…) = la vie de la valeur ; libération à un moment prévisible.
- **Masquage** (*shadowing*) : un nouveau `let x` crée une **nouvelle** variable qui cache l'ancienne, type possiblement différent.
- **Move** : passer une valeur (non `Copy`) la donne ; l'ancienne variable n'est plus utilisable.
- **`Copy`** : copiée automatiquement (entiers, flottants, `bool`, `char`, tuples / tableaux de ces types). Rien à libérer.
- **`.clone()`** : vraie copie, tas compris ; explicite et coûteuse.
- **Référence** : `&x` en lecture, `&mut x` en écriture ; `*r` lit ou modifie la valeur derrière.
- **Tranche `&[T]`** : emprunt en lecture d'une suite ; accepte `&v`, `&[4, 8, 15]`, `&v[1..3]`.

## Règles de l'ownership

1. Une valeur a **un seul propriétaire** à la fois.
2. Autant d'emprunts `&` qu'on veut…
3. … **ou** un seul `&mut`, jamais en même temps qu'un `&`.

- Vérifié à la compilation, sans coût à l'exécution.
- Un emprunt meurt à sa **dernière utilisation** (*non-lexical lifetimes*, depuis 2018), pas à la fin du bloc.
- Lire → `&T` (`&str`, `&[T]`) ; modifier sans prendre → `&mut T` ; consommer → par valeur.

## Syntaxe

```rust
let frais = if poids > 5 { 8 } else { 3 };
let saisie = " 42 ";
let saisie: u32 = saisie.trim().parse().unwrap();
let gros = vec![0u8; 10_000_000];
drop(gros);
let _ = String::from("jeté tout de suite");
```

```rust
fn changer(s: &mut String) {
    s.pop();
    s.push('a');
}
let mut s = String::from("Coco");
changer(&mut s);
```

```rust
fn changer(mut s: String) -> String {
    s.push('!');
    s
}
let s = changer(s);
```

```rust
#[derive(Debug, Clone, Copy)]
struct Taille {
    largeur: u32,
    hauteur: u32,
}
```

```rust
impl Drop for Bavard {
    fn drop(&mut self) {
        println!("drop {}", self.nom);
    }
}
```

| Outil | Rôle |
|---|---|
| `drop(x)` | détruit `x` tout de suite |
| `let _x = v;` | garde `v` jusqu'à la fin du bloc |
| `let _ = v;` | détruit `v` **immédiatement** |
| `.trim()` | enlève les espaces du début et de la fin |
| `.parse()` | texte → nombre (type donné par l'annotation : `let n: u32`) |
| `.unwrap()` | récupère la valeur, ou plante |
| `s.pop()` | retire le dernier caractère : `Some(c)` ou `None` ; `.is_some()` |
| `v.len() as f64`, `f64::from(n)` | conversions pour une moyenne |

- `&mut` : `mut` à **trois** endroits : `let mut s`, `f(&mut s)`, paramètre `s: &mut String`.
- `Copy` exige `Clone` : `#[derive(Clone, Copy)]`. `Debug` permet `{:?}`.
- `for n in tranche` donne des `&i32` : `*n` pour la valeur.

## Erreurs

| Code | Sens |
|---|---|
| E0382 | valeur déplacée (move) puis réutilisée |
| E0499 | deux `&mut` vivants en même temps |
| E0502 | écriture pendant qu'un lecteur est vivant |
| E0384 | `mut` oublié |
| E0425 | variable hors de sa portée |
| E0106 | durée de vie manquante sur une référence renvoyée |

## String ou Vec<char>

| | `String` | `Vec<char>` |
|---|---|---|
| un `a` | 1 octet | 4 octets |
| n-ième caractère | lent | immédiat (`lettres[i]`) |
| usage | stocker, transmettre | manipuler par position |

```rust
let lettres: Vec<char> = mot.chars().collect();
```

## Pièges

- Variable créée dans un `if { }` : elle meurt à la `}`. La créer avant, ou `let x = if … { a } else { b };`.
- Changer le type d'une variable : nouveau `let`, pas une affectation.
- `let s = f(s);` : sans le `let s =`, la valeur renvoyée est jetée.
- E0499 / E0502 : réordonner pour que les emprunts se suivent au lieu de se chevaucher.
- Écrire dans une liste qu'on lit : copier la valeur (`let x = v[i];`) et parcourir `for i in 0..n` avec `n` noté **avant** la boucle.
- `.clone()` réflexe pour faire taire le compilateur : se demander d'abord qui doit posséder quoi.
