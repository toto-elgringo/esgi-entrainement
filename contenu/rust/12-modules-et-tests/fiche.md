# Modules et tests

## Définitions

- **Module** : boîte qui regroupe fonctions, structs, enums sous un nom (`mod nom { … }`, ou `mod nom;` → `src/nom.rs`).
- **Chemin** : `a::b::c`, se lit comme `a/b/c`.
- **Privé par défaut** : tout ce qui est dans un module est invisible de l'extérieur, champs d'une `pub struct` compris.
- **Encapsulation** : champs privés + méthodes publiques qui vérifient les règles avant de modifier.
- **Test** : fonction `#[test]` ; réussit si elle finit sans paniquer.
- **Test unitaire** : `#[cfg(test)] mod tests` dans le fichier. **Test d'intégration** : dossier `tests/`, API publique seulement.

## Syntaxe

```rust
mod ecole {
    fn aide() -> u32 { 28 }
    pub mod classe {
        pub fn effectif() -> u32 {
            super::aide()
        }
    }
}
```

```rust
use magasin::{fruits, legumes};
pub use outils::texte::crier;
use std::collections::HashMap;
```

```rust
mod banque {
    pub struct Compte {
        solde: u64,
    }

    impl Compte {
        pub fn ouvrir() -> Compte {
            Compte { solde: 0 }
        }
        pub fn solde(&self) -> u64 {
            self.solde
        }
    }
}
```

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn division_simple() {
        assert_eq!(diviser(10, 2), 5, "10 / 2 doit faire 5");
    }

    #[test]
    #[should_panic(expected = "division par zéro")]
    fn division_par_zero() {
        diviser(1, 0);
    }
}
```

## Visibilité

| Qui appelle | Ce qui doit être `pub` |
|---|---|
| l'extérieur du module | chaque étape du chemin (`pub mod`, `pub fn`) |
| le même module | rien |
| un module enfant | rien : un enfant voit les éléments privés de ses parents |
| le parent | seulement les éléments `pub` de l'enfant |

- `pub struct` rend le type public, **pas** ses champs : il faut un constructeur public (`ouvrir`, `nouvelle`).
- Méthodes : lire → `&self` ; modifier → `&mut self` ; créer → pas de `self`. Renvoyer un champ `String` sans copie : `-> &str { &self.titulaire }`.

## Chemins

| Mot | Désigne |
|---|---|
| `crate::` | la racine du programme |
| `super::` | le module parent (un `super::` par niveau) |
| `self::` | le module actuel |
| `super::voisin::f` | un module voisin (même parent) |

- `use chemin::nom;` : raccourci privé. `use a::{b, c};` : plusieurs. `pub use` : réexporte (nom accessible comme s'il était défini ici).
- Deux fonctions de même nom : importer les **modules**, pas les fonctions.

## Tests

| Macro | Vérifie |
|---|---|
| `assert!(cond)` | `cond` vraie |
| `assert_eq!(a, b)` | `a == b` (affiche `left` / `right` sinon) |
| `assert_ne!(a, b)` | `a != b` |

- `#[should_panic(expected = "…")]` : réussit seulement si le code panique avec un message qui **contient** le texte.
- `cargo test` : tous les tests ; `cargo test division` : ceux dont le nom contient « division ».
- Sur le site, « Vérifier » ajoute son propre `mod tests` : nommer les siens autrement (`mod mes_tests`).

## Erreurs

| Code | Cause |
|---|---|
| E0603 | fonction privée appelée de l'extérieur |
| E0616 | champ privé |
| E0433 | module introuvable : chemin depuis la racine ou `use` |
| E0425 | fonction introuvable dans un module : `super::` ou `crate::` |
| E0308 | types différents (`assert_eq!(u32, 3.5)`) |
| E0277 | `f64 * entier` : écrire `9.0`, pas `9` |

## Pièges

- Pourcentage en entiers : `valeur * pourcentage / 100` (multiplier **avant** de diviser).
- `u32` : tester `quantite > niveau` **avant** de soustraire (sinon panique). `(a + b).min(10)` plafonne.
- `7 / 2` vaut `3` entre entiers.
- Seuils : `if / else if` du plus petit au plus grand avec `<` ; une valeur pile sur le seuil passe à la catégorie suivante.
