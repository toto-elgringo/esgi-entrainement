# Itérateurs et closures

## Définitions

- **Closure** : fonction sans nom, `|paramètres| expression` ; types des paramètres facultatifs ; bloc `{ }` si plusieurs lignes (dernière expression sans `;` = résultat).
- **Capture** : une closure peut utiliser les variables autour d'elle (une `fn` ne voit que ses paramètres).
- **Itérateur** : donne les éléments un par un (la boucle `for` en utilise un).
- **Adaptateur** : transforme un itérateur en un autre (`map`, `filter`…) ; **paresseux**, ne fait rien seul.
- **Consommateur** : lance le calcul et donne un résultat (`collect`, `sum`, `for`…).
- **Zero cost abstraction** : une chaîne d'itérateurs est aussi rapide que la boucle écrite à la main.

## Syntaxe

```rust
let double = |x| x * 2;
let addition = |a: i32, b: i32| a + b;
let mut total = 0;
let mut ajouter = |n: i32| total += n;
ajouter(5);
```

```rust
fn appliquer_deux_fois(f: impl Fn(i32) -> i32, x: i32) -> i32 {
    f(f(x))
}

fn creer_multiplicateur(facteur: i32) -> impl Fn(i32) -> i32 {
    move |x| x * facteur
}
```

```rust
let somme: i32 = v.iter().filter(|x| **x % 2 == 0).map(|x| x * x).sum();
let lignes: Vec<String> = etapes
    .iter()
    .enumerate()
    .map(|(i, e)| format!("étape {} : {}", i + 1, e))
    .collect();
```

## Capture

| La closure… | Capture | Trait | À écrire |
|---|---|---|---|
| lit la variable | `&` | `Fn` | rien |
| modifie la variable | `&mut` | `FnMut` | `mut` sur la variable **et** la closure |
| prend la variable | par valeur | `FnOnce` (ou `Fn` si elle la garde) | `move` |

- `move` : obligatoire pour une closure renvoyée par une fonction ou donnée à un thread (sinon E0373). Change seulement qui possède les variables.

## Obtenir un itérateur

| Méthode | Donne | La liste après |
|---|---|---|
| `iter()` | `&T` | intacte |
| `iter_mut()` | `&mut T` (modifier avec `*x`) | modifiée |
| `into_iter()` | `T` | consommée |

## Adaptateurs

| Adaptateur | Effet |
|---|---|
| `map(\|x\| …)` | transforme chaque élément |
| `filter(\|x\| …)` | garde ceux qui vérifient la condition |
| `enumerate()` | couples `(indice, élément)`, indice à partir de **0** |
| `zip(autre)` | couples, s'arrête à la plus courte |
| `rev()` | à l'envers |
| `skip(n)` / `take(n)` | saute / garde les `n` premiers |
| `copied()` | `&i32` → `i32` |

## Consommateurs

| Méthode | Résultat | Liste vide |
|---|---|---|
| `sum()` / `count()` | somme / nombre (`usize`) | `0` |
| `collect()` | `Vec`, `String`, `HashMap`… | vide |
| `min()` / `max()` | `Option<&T>` après `iter()` | `None` |
| `any(\|x\| …)` | au moins un vérifie | `false` |
| `all(\|x\| …)` | tous vérifient | `true` |
| `find(\|x\| …)` | `Option` du premier élément trouvé | `None` |
| `position(\|x\| …)` | `Option` de son **indice** | `None` |
| `fold(depart, \|acc, x\| …)` | dernier `acc` | `depart` |

## Références dans les closures

| Écriture | Type de `x` | Test |
|---|---|---|
| `iter().filter(\|x\| …)` | `&&i32` | `**x > 2` |
| `iter().filter(\|&&x\| …)` | `i32` | `x > 2` |
| `iter().copied().filter(\|x\| …)` | `&i32` | `*x > 2` |
| `iter().map(\|x\| …)` | `&i32` | `x * 10` |

- `for &x in v` (tranche) : `x` est directement la valeur.
- `|(a, b)|` découpe un couple, `|(_, b)|` ignore une partie.

## Types et calculs

- Type de `collect` / `sum` : sur la variable (`let t: i32`), turbofish (`sum::<i32>()`, `collect::<Vec<i32>>()`) ou type de retour.
- Moyenne : `somme as f64 / v.len() as f64`, cas `v.is_empty()` à part (`None`).
- `fold(0, |acc, x| acc * 10 + x)` assemble des chiffres ; `fold(0, |acc, x| acc + x)` = `sum()`.

## Pièges

- `v.iter().map(…);` seul ne calcule rien (« iterators are lazy »).
- `for x in v.iter() { *x += 1; }` refusé : il faut `iter_mut()`.
- Après `into_iter()`, la liste n'existe plus ; avec `iter()`, il faut `.clone()` pour renvoyer des `String`.
- `7 / 2` vaut `3` entre entiers.
- « type annotations needed » sur `sum` / `collect` : préciser le type.
- `enumerate` commence à 0 : `i + 1` pour numéroter.
- `mot.len()` compte les octets (`"été".len()` = 5).
