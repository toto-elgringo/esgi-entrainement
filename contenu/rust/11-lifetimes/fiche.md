# Les durées de vie

## Définitions

- **Référence pendante** : référence qui survit à la valeur empruntée (mémoire libérée) ; refusée par le **borrow checker**.
- **Durée de vie** : portion du code où une référence est valable. Une variable vit jusqu'à l'accolade `}` de son bloc.
- **`'a`** : nom d'une durée de vie. Décrit un **lien** entre références, ne prolonge rien à l'exécution.
- **Élision** : le compilateur devine les durées de vie tout seul.
- **`'static`** : valable pendant tout le programme (textes écrits dans le code, `&'static str`).
- **Valeur temporaire** : créée au milieu d'une ligne sans `let`, détruite à la fin de la ligne.

## Syntaxe

```rust
fn plus_long<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}
```

```rust
fn premier_qui_finit_par<'a>(mots: &[&'a str], fin: &str) -> Option<&'a str> {
    mots.iter().find(|mot| mot.ends_with(fin)).copied()
}
```

```rust
struct Citation<'a> {
    texte: &'a str,
}

impl<'a> Citation<'a> {
    fn dernier_mot(&self) -> &'a str {
        self.texte.split_whitespace().last().unwrap_or("")
    }
}
```

## Règles d'élision

1. Chaque paramètre référence reçoit sa propre durée de vie.
2. **Un seul** paramètre référence : sa durée de vie va au résultat.
3. Méthode avec `&self` / `&mut self` : la durée de vie de `self` va au résultat.

| Paramètres références | Résultat référence |
|---|---|
| 1 (les `u32`, `usize` ne comptent pas) | rien à écrire |
| `&self` + autres | rien à écrire, lié à `self` |
| 0 ou plusieurs (sans `&self`) | E0106 : écrire `'a` (ou `'static`) |

## Règles

- Le résultat peut venir de plusieurs paramètres : même `'a` sur **chacun** et sur le résultat ; `'a` = la plus courte des deux.
- Mettre `'a` **seulement** sur les paramètres d'où vient vraiment le résultat.
- Valeur fabriquée dans la fonction (`format!`, `repeat`, `to_uppercase`, `String::from`) : renvoyer `String`, jamais `&`.
- Struct qui garde une référence : `<'a>` sur la struct, sur l'`impl`, et `-> &'a str` pour un morceau du texte regardé (sinon lié à la struct par la règle 3).

## Erreurs

| Code | Message | Correction |
|---|---|---|
| E0106 | missing lifetime specifier | ajouter `<'a>` et relier le résultat aux bons paramètres |
| E0597 | does not live long enough | faire vivre la valeur plus longtemps (sortir du bloc) ou utiliser la référence plus tôt |
| E0515 | cannot return reference to local variable | renvoyer la valeur possédée (`String`) |
| E0716 | temporary value dropped while borrowed | ranger la temporaire dans un `let` avant de l'emprunter |

## Découper sans copier

| Outil | Effet |
|---|---|
| `split_whitespace()` / `split('.')` | morceaux en `&str` (le second garde les espaces) |
| `.next()` / `.last()` / `.nth(i)` | premier / dernier / numéro `i` (depuis 0), `Option<&str>` |
| `.count()` | nombre de morceaux |
| `trim()` | enlève les espaces autour |
| `unwrap_or("")` | la valeur ou `""` |
| `starts_with(x)` / `ends_with(x)` | teste le début / la fin |
| `"-".repeat(n)` | nouvelle `String` de `n` tirets |

## Pièges

- Le problème n'est pas `r = &x`, c'est **utiliser** `r` après la `}` qui tue `x`.
- `'static` ne sert pas à faire taire le compilateur : une `String` créée dans la fonction n'est pas `'static`.
- `find` après `iter()` donne `Option<&&str>` : `.copied()` pour `Option<&str>`.
- `fin: &'a str` en trop : le résultat dépend aussi de `fin` → E0597.
- `texte.replace(…).split_whitespace().last()` dans une seule ligne gardée : E0716.
- `len()` compte des octets ; `>=` garde `a` en cas d'égalité, `>` garde `b`.
