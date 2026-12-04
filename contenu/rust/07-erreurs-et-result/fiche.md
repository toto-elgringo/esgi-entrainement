# Erreurs et Result

## Définitions

- **Erreur irrécupérable** : un bug, un état impossible → `panic!`.
- **Erreur récupérable** : échec prévisible avec un programme correct (saisie, fichier, réseau) → `Result<T, E>`.
- **`panic!("… {x}")`** : arrête tout le programme avec le message. Paniquent aussi : `v[10]` hors du tableau, débordement d'entier en debug, `unwrap()` sur `None` / `Err`.
- **Pas d'exceptions** : l'échec est écrit dans le type de retour.
- **`Option`** dit « il n'y a rien » ; **`Result`** dit « ça a échoué, et voici pourquoi ».
- **Turbofish** : `::<Type>` précise le type voulu (`parse::<i32>()`).

## Syntaxe

```rust
fn retirer(solde: u32, montant: u32) -> Result<u32, String> {
    if montant > solde {
        return Err(format!("il manque {} €", montant - solde));
    }
    Ok(solde - montant)
}
```

```rust
fn additionner(a: &str, b: &str) -> Result<i32, ParseIntError> {
    let x = a.trim().parse::<i32>()?;
    let y = b.trim().parse::<i32>()?;
    Ok(x + y)
}
```

```rust
#[derive(Debug, PartialEq)]
enum ErreurAge {
    Vide,
    PasUnNombre,
    TropGrand(u32),
}
```

```rust
let places = capacite(salle).ok_or(Erreur::SalleInconnue)?;
let n = texte
    .parse::<u32>()
    .map_err(|_| Erreur::NombreIllisible(texte.to_string()))?;
```

```rust
let mut morceaux = texte.split_whitespace();
let a = morceaux.next().ok_or(Erreur::FormatInvalide)?;
let b = morceaux.next().ok_or(Erreur::FormatInvalide)?;
if morceaux.next().is_some() {
    return Err(Erreur::FormatInvalide);
}
```

```rust
#[test]
#[should_panic(expected = "morceau du message")]
fn panique_bien() {
    lire_obligatoire("jamais");
}
```

## parse

- `texte.trim().parse::<T>()` renvoie `Ok(n)` ou `Err(ParseIntError)` (`use std::num::ParseIntError;`). Ne panique jamais.
- Sans turbofish, le type est deviné par la destination (`-> u8`, `let n: i32`).
- Le **type demandé** fixe ce qui est valide : un `u8` refuse `"300"` et `"-1"`, un `u32` refuse tout négatif.

| Saisie | Message (`{}`) |
|---|---|
| `"x"`, `"-1"` en non signé | `invalid digit found in string` |
| `""` | `cannot parse integer from empty string` |
| trop grand | `number too large to fit in target type` |

## Convertir

| Méthode | Effet |
|---|---|
| `option.ok_or(e)` | `Option` → `Result` : `None` devient `Err(e)` |
| `res.ok()` | `Result` → `Option`, l'erreur est jetée |
| `res.map_err(\|e\| autre)` | remplace l'erreur (`\|_\|` ignore l'ancienne) |
| `res.unwrap_or(d)` | la valeur, ou `d` |
| `res.is_ok()` / `is_err()` | `true` / `false` |
| `unwrap()` | la valeur, ou panique (message peu clair) |
| `expect("pourquoi")` | la valeur, ou panique avec `pourquoi: <erreur>` |

## Méthode

- Choix : peut arriver avec un programme correct ? → `Result`, sinon panique.
- Fonction qui valide : nettoyer d'abord (`let t = texte.trim();`), puis un `return Err(…)` par cas **dans l'ordre demandé**, finir par `Ok(…)`.
- `?` sur un `Option` dans une fonction `Result` : passer par `ok_or`. Erreur d'un autre type : passer par `map_err`.
- `unwrap_or(defaut)` si on peut continuer ; `expect("…")` si continuer n'a aucun sens ; `unwrap()` seul dans les tests et prototypes.
- `fn main() -> Result<(), E>` permet `?` dans `main`, qui finit par `Ok(())`.

## Pièges

- `Ok(solde - montant)`, jamais `solde - montant` seul.
- Erreur `String` : `"…".to_string()`, `String::from` ou `format!` ; `"…"` seul est un `&str`.
- `{:?}` affiche l'enveloppe et les guillemets (`Err("…")`) ; `{}` sur la valeur sortie par `match`.
- Oublier `.trim()` : `" 8 "` ne se lit pas.
- `chars().count()` compte les caractères, `len()` les octets.
- `let mut morceaux` : chaque `next()` avance.
- `expected` de `should_panic` = un **morceau** du message de panique.
