# Strings et mémoire

## Définitions

- **Emprunter** (`&`, **référence**) : accéder à une valeur sans la posséder ; le propriétaire la garde.
- **`&str`** : texte emprunté, non modifiable. **`String`** : texte possédé, modifiable, rangé sur le tas.
- **`&'static str`** : texte entre guillemets, rangé dans le programme, existe toute l'exécution.
- **Tranche** (*slice*) : morceau `&s[debut..fin]`, positions en **octets**, `fin` exclue.
- **UTF-8** : 1 caractère = 1 à 4 octets. **`char`** : `'a'`, toujours 4 octets en mémoire.
- **Pile** (*stack*) : rapide, petite (1 Mo Windows, 8 Mo Linux), taille connue à la compilation, libérée en fin de bloc.
- **Tas** (*heap*) : grand, plus lent, taille décidée à l'exécution (`Box`, `Vec`, `String`).
- **`Box<T>`** : adresse sur la pile vers une valeur sur le tas ; `*boite` lit la valeur.
- **Capacité** : place réservée d'une `String` / d'un `Vec` pour grandir sans redemander de mémoire.

## Familles emprunté / possédé

| Emprunté | Possédé |
|---|---|
| `&str` | `String` (ou `Box<str>`, figé) |
| `&[T]` (`&[u8]`) | `Vec<T>` (`Vec<u8>`) |
| `&Path` | `PathBuf` |

- Règle des signatures : **prendre l'emprunt, rendre le possédé** : `fn f(t: &str) -> String`.
- Un paramètre `&str` accepte `"texte"`, `&ma_string` et `&s[0..4]`.

## Syntaxe

```rust
let mut s = String::from("Salut");
let s2 = "Salut".to_string();
s.push(' ');
s.push_str("à tous");
s.insert(0, 'é');
let phrase = format!("{s} {}", s2.len());
```

| Outil | Rôle |
|---|---|
| `String::new()` | `String` vide |
| `s.push('x')` | ajoute **un** `char` à la fin |
| `s.push_str("xyz")` | ajoute un texte à la fin (`&i.to_string()` pour un nombre) |
| `s.insert(0, 'x')` | ajoute un `char` au début |
| `format!(...)` | renvoie une **nouvelle** `String` (comme `println!`) |
| `s.len()` | nombre d'**octets** (instantané) |
| `s.chars()` / `.chars().count()` | parcourt / compte les **caractères** |
| `s.char_indices()` | paires (position en octets, `char`) |
| `c.len_utf8()` | taille d'un `char` en UTF-8 |
| `s.is_char_boundary(i)` | `true` si on peut couper en `i` |
| `s.get(..i)` | `Some(morceau)` ou `None` au lieu de paniquer |
| `&s[..i]`, `&s[i..]` | du début à `i` exclu / de `i` à la fin |

```rust
fn avant_deux_points(s: &str) -> &str {
    for (position, c) in s.char_indices() {
        if c == ':' {
            return &s[..position];
        }
    }
    s
}
```

## Tailles en UTF-8

| Caractères | Octets |
|---|---|
| ASCII (lettres sans accent, chiffres, espace) | 1 |
| accentués (`é`, `à`, `ç`) | 2 |
| `€` et autres symboles | 3 |
| émojis (`🦀`) | 4 |

## Tailles sur la pile (64 bits)

| Type | Pile | Tas |
|---|---|---|
| `u8` / `u64` | 1 / 8 | rien |
| `Box<T>` | 8 (adresse) | la valeur |
| `&str`, `&[T]` | 16 (adresse + longueur) | rien, il emprunte |
| `String`, `Vec<T>` | 24 (adresse + longueur + capacité) | le contenu |

```rust
let n: Box<u64> = Box::new(42);
let total = 42 + *n;
let taille = std::mem::size_of::<String>();
let gros = vec![0u8; 9_000_000];
```

- `[v; n]` = tableau sur la **pile** ; `vec![v; n]` = mêmes cases sur le **tas**.
- `for x in &v` parcourt sans consommer ; `*x` lit la valeur.

## Mesurer la vitesse

- Toujours en `--release`, plusieurs fois (**hyperfine**).
- L'optimiseur peut supprimer une boucle : `std::hint::black_box(x)` force le calcul.

## Pièges

- `len()` ≠ `chars().count()` dès qu'il y a un accent ou un émoji.
- Couper au milieu d'un caractère → panique `byte index 8 is not a char boundary`. Couper au-delà de `len()` → panique aussi.
- Transformer un texte : toujours par `.chars()`, jamais octet par octet.
- `Box<u64> + u64` ne compile pas (E0308) : écrire `*boite`.
- Gros tableau `[0u8; 9_000_000]` → *stack overflow* : programme tué, pas une panique.
- Séparateurs (`"1+2+3"`) : ajouter le `+` seulement à partir du deuxième élément.
