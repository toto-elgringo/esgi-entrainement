# Traits et génériques

## Définitions

- **Trait** : liste de méthodes qu'un type promet de fournir (une interface). Le trait dit **quoi**, chaque `impl` dit **comment**.
- **Méthode par défaut** : méthode avec corps dans le trait ; chaque type l'obtient, et peut la remplacer en l'écrivant dans son `impl`.
- **Générique** : paramètre de type `T`, remplacé par un vrai type à chaque appel.
- **Contrainte** (*trait bound*) : `T: PartialOrd` = « n'importe quel type, à condition qu'il implémente ce trait ».
- **Monomorphisation** : une copie du code par type utilisé ; aucun coût à l'exécution.
- **`dyn Trait`** : une valeur d'un type quelconque qui implémente le trait ; méthode choisie **à l'exécution**.
- **`Self`** : le type en train d'être décrit.

## Syntaxe

```rust
trait Instrument {
    fn nom(&self) -> String;
    fn decrire(&self) -> String {
        format!("le {} joue", self.nom())
    }
}

impl Instrument for Piano {
    fn nom(&self) -> String {
        "piano".to_string()
    }
}
```

```rust
use std::fmt;

impl fmt::Display for Duree {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{} h {:02}", self.minutes / 60, self.minutes % 60)
    }
}
```

```rust
fn plus_petit<T: PartialOrd>(a: T, b: T) -> T {
    if a < b { a } else { b }
}

fn etiquette<T, U>(titre: T, detail: U) -> String
where
    T: Display,
    U: Debug,
{
    format!("[{titre}] {detail:?}")
}
```

```rust
struct Boite<T> {
    contenu: T,
}

impl<T> Boite<T> {
    fn new(contenu: T) -> Self {
        Boite { contenu }
    }
}

impl<T: Display> Boite<T> {
    fn etiquette(&self) -> String {
        format!("boîte contenant {}", self.contenu)
    }
}
```

```rust
fn presenter(i: &impl Instrument) -> String {
    format!("Sur scène : {}", i.nom())
}

let orchestre: Vec<Box<dyn Instrument>> = vec![Box::new(Piano), Box::new(Harpe)];
fn concert(o: &[Box<dyn Instrument>]) -> Vec<String> {
    o.iter().map(|i| i.nom()).collect()
}
```

## derive

| Trait | Permet |
|---|---|
| `Debug`, `Clone`, `Copy`, `PartialEq` | `{:?}`, `.clone()`, copie automatique (petits types sans tas), `==` |
| `Eq` | comme `PartialEq` (`==`), demandé par `Hash` |
| `PartialOrd` / `Ord` | `<`, `>`, trier |
| `Hash` | clé de `HashMap` (avec `Eq`) |
| `Default` | `Type::default()` : `0`, `false`, `""`, `Vec` vide |

- Tous les traits voulus dans **un seul** `#[derive(...)]` ; l'erreur (`help:`) nomme le trait manquant.
- `Display` (`{}`) ne se dérive **pas** : à écrire à la main ; il offre `.to_string()`.

## Contraintes utiles

| Le corps utilise… | Contrainte |
|---|---|
| `<`, `>` | `PartialOrd` |
| `*x` ou `for &x in liste` | `Copy` |
| `{}` / `{:?}` | `Display` / `Debug` |
| plusieurs | `T: PartialOrd + Copy` |

## Génériques ou dyn

| | `<T: Trait>` / `impl Trait` | `Box<dyn Trait>` |
|---|---|---|
| Choix de la méthode | compilation | exécution |
| Types mélangés dans une liste | non | oui |
| Coût | aucun | petite indirection |

- `impl Trait` en paramètre = `<T: Trait>` ; en retour = un type caché, **un seul** type concret.
- Par défaut les génériques ; `dyn` pour mélanger des types dans une collection.

## Outils

- Formats : `{:02}` (2 chiffres, zéros devant), `{:.1}` (1 décimale arrondie).
- `liste.first()?` : `?` sur `Option` renvoie `None` tout de suite (fonction qui renvoie `Option`).
- `v.iter().map(|n| n.to_string()).collect::<Vec<String>>().join(" - ")` : texte avec séparateur.
- Maximum de `f64` : `max_by(|a, b| a.total_cmp(b))` (`max()` refusé : `f64` n'est pas `Ord`).
- Somme de `f64` : `iter().map(…).sum()` avec le type `f64` indiqué.

## Pièges

- `impl` qui oublie une méthode du trait : E0046.
- `write!(f, …)` en dernière ligne **sans `;`**, dans chaque branche d'un `if`.
- Générique sans contrainte qui utilise `<` : E0369, ajouter `PartialOrd`.
- `plus_petit(3, 2.5)` refusé : `a` et `b` ont le même `T`.
- `&Instrument`, `Vec<Instrument>`, `Vec<impl Instrument>` refusés : écrire `&impl`, `&dyn`, `Vec<Box<dyn …>>`.
- `-> impl Trait` avec deux types différents dans `if` / `else` : refusé, il faut `Box<dyn Trait>`.
- Méthode de `impl<T: Display>` absente pour un `T` qui n'est pas `Display` (`Vec`).
