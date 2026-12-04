# Concepts fonctionnels

## Définitions

- **Programmation fonctionnelle** (PF) : ensemble de pratiques applicable dans tout langage. Apporte **robustesse** (erreurs à la compilation) et **vélocité** (code court, lisible).
- **Pourquoi pas la norme** : abstraction élevée, courbe d'apprentissage, héritage impératif / objet, peu de formations.
- **Impératif** : le **comment** (boucles, `mut`, `push`). **Déclaratif** : le **quoi** (`filter`, `map`, `collect`, `sum`).
- **Pipeline** : chaîne d'étapes, la sortie de l'une entre dans la suivante.
- **Typage statique** : types vérifiés à la compilation (Rust, Java, C++, TypeScript) ; **dynamique** : à l'exécution (Python, JavaScript, Ruby, PHP).
- **Fonction d'ordre supérieur** : prend ou renvoie une fonction (`map`, `filter`, `fold`).
- **Closure** : fonction anonyme qui **capture** des variables ; `move` les lui donne.
- **Curryfication** : un argument à la fois, `f(a)(b)`. **Application partielle** : fixer un argument pour obtenir une fonction plus simple.
- **Point-free** : passer `double` au lieu de `|x| double(x)`.
- **Composition** : `f` puis `g` = `g(f(x))`.
- **Pipe** : `valeur.pipe(f)` = `f(valeur)`, lu dans l'ordre d'application.
- **Foncteur** : sait faire `map`. **Monade** : sait faire `and_then` (toute monade est un foncteur). `Option` = monade **Maybe**.
- **Fantasy Land** : spécification JavaScript qui nomme ces interfaces (en Rust, on pense « trait »).

## Histoire

| Date | Étape |
|---|---|
| années 1930 | calcul lambda (**Alonzo Church**) ; machine de Turing (Turing, 1936) = autre modèle, même puissance |
| 1958 | LISP |
| 1973 | ML (typage fort) |
| 1990 | Haskell (purement fonctionnel) |

Purs : Haskell, Elm, Idris, PureScript. Multi-paradigmes : Scala, F#, OCaml, Clojure, Elixir, Rust.

## Syntaxe

| Dans la boucle | Dans le pipeline |
|---|---|
| `for mot in texte.split_whitespace()` | `texte.split_whitespace()` |
| `if condition { … }` | `.filter(\|x\| condition)` |
| transformer `x` | `.map(\|x\| …)` ou `.map(fonction)` |
| `v.push(…)` | `.collect()` (type indiqué) |
| `total += …` | `.sum()` / `.count()` |

```rust
fn suite_doubles(depart: u64) -> impl FnMut() -> u64 {
    let mut valeur = depart;
    move || {
        let actuelle = valeur;
        valeur *= 2;
        actuelle
    }
}
```

```rust
fn multiplier(x: i32) -> impl Fn(i32) -> i32 {
    move |y| x * y
}
fn fixer_second<A, B: Clone, C>(f: impl Fn(A, B) -> C, b: B) -> impl Fn(A) -> C {
    move |a| f(a, b.clone())
}
```

```rust
fn composer<A, B, C>(f: impl Fn(A) -> B, g: impl Fn(B) -> C) -> impl Fn(A) -> C {
    move |x| g(f(x))
}
let abs_double = composer(i32::abs, double);
```

```rust
trait Pipe: Sized {
    fn pipe<R>(self, f: impl FnOnce(Self) -> R) -> R { f(self) }
}
impl<T> Pipe for T {}
let taille = "  cargo build  ".pipe(str::trim).pipe(str::len);
```

```rust
fn produit(liste: &[i32]) -> i32 {
    match liste {
        [] => 1,
        [premier, reste @ ..] => premier * produit(reste),
    }
}
fn decrire(liste: &[i32]) -> String {
    match liste {
        [] => "vide".to_string(),
        [seul] => format!("un seul : {seul}"),
        [premier, .., dernier] => format!("de {premier} à {dernier}"),
    }
}
```

| Closure | Ce qu'elle fait de ce qu'elle capture |
|---|---|
| `Fn` | lit seulement |
| `FnMut` | modifie (variable qui la contient en `mut`) |
| `FnOnce` | consomme (un seul appel) |

| Méthode d'itérateur | Renvoie |
|---|---|
| `map(f)`, `filter(p)` | un itérateur (paresseux) |
| `fold(init, f)` | une seule valeur |
| `for_each(f)` | `()` (effet de bord) |
| `find(p)` | `Option<&élément>` (`\|n\| **n % 2 == 0`) |
| `position(p)` | `Option<usize>` : l'**index** (`\|n\| *n % 2 == 0`) |
| `any(p)` / `all(p)` | `bool` |

`find`, `position`, `any`, `all` s'arrêtent au premier élément qui tranche.

| `Option` | Sur `Some(v)` | Sur `None` |
|---|---|---|
| `map(f)` (f rend une valeur) | `Some(f(v))` | `None` |
| `and_then(f)` (f rend une `Option`) | `f(v)` | `None` |
| `unwrap_or(d)` | `v` | `d` |
| `unwrap_or_else(f)` | `v` | `f()` (calculé seulement si besoin) |

```rust
fichiers.get(i)
    .and_then(|nom| nom.chars().next())
    .map(|c| c.to_uppercase().to_string())
    .unwrap_or_else(|| "?".to_string())
```

## Méthodes

- **Traduire une boucle** : remplacer chaque morceau par sa méthode, sans `mut`.
- **État privé** : fonction fabrique qui renvoie `impl FnMut` + variable emportée par `move` ; chaque appel de la fabrique crée un état indépendant. « Rendre puis avancer » : garder la valeur actuelle avant de la modifier.
- **Application partielle** : `move |autre| f(…)` avec la valeur fixée à la bonne place, `clone()` si elle sert plusieurs fois (borne `Clone`).
- **Point-free** : le type des éléments doit être **exactement** celui attendu (`.copied().map(double)`) ; méthodes par chemin : `str::to_uppercase`, `str::len`, `str::trim`, `i32::abs`, `String::from`.
- **Récursion sur slice** : `[]` (cas de base : 0 pour une somme, 1 pour un produit, `None` si pas de réponse), éventuellement `[x]`, puis `[premier, reste @ ..]` qui combine `premier` avec l'appel sur `reste`. `..` ignore, `reste @ ..` garde ; garde `if` possible.
- **Sans panique** : `get(i)` au lieu de `[i]`, `chars().next()` / `last()`, `and_then` pour une étape qui peut échouer, `map` sinon, `unwrap_or_else` pour finir.

## Pièges

- `collect()` sans type connu (annotation ou type de retour) : ne compile pas.
- `str::len` compte les **octets** ; `chars().count()` les caractères.
- Oublier `move` (variable capturée détruite) ou `mut` (appel d'une `FnMut`).
- Avancer **avant** de mettre de côté : la suite démarre trop loin.
- L'ordre compte : `fixer_second(soustraire, 1)` = `a - 1` ; `g(f(x))` ≠ `f(g(x))`.
- `[seul]` doit venir **avant** `[premier, reste @ ..]` ; obligatoire si la combinaison passe par `map` (sinon le dernier élément est perdu).
- `map` avec une fonction qui rend une `Option` : `Option<Option<T>>` → `and_then`.
- `to_lowercase()` / `to_uppercase()` d'un `char` rendent un itérateur : `.to_string()`.
- Signature avec `panic!` caché : elle « ment » ; `Option` met l'absence dans le type.
