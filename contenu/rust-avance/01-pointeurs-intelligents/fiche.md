# Pointeurs intelligents

## Définitions

- **Référence `&T`** : emprunte une valeur, ne possède rien, ne libère rien.
- **Pointeur intelligent** : structure (sur la pile) qui **possède** une valeur (souvent sur le tas) et la libère. `String` et `Vec<T>` en sont.
- **Pile** : variables de taille connue à la compilation. **Tas** : données de taille variable ou gardées plus longtemps.
- **`Deref`** : fait marcher `*` sur un type. **`Drop`** : code lancé quand la valeur disparaît.
- **Coercion deref** : `&MonType` devient tout seul `&Contenu` (autant de fois que besoin) au passage d'un argument ou à l'appel d'une méthode.
- **Fuite mémoire** : cycle de `Rc` dont les compteurs ne tombent jamais à 0 (permis par Rust).

## Quel pointeur choisir

| Besoin | Choix |
|---|---|
| Un propriétaire, valeur sur le tas, type récursif | `Box<T>` |
| Types différents derrière un même trait | `Box<dyn Trait>` |
| Fermetures différentes dans un même type | `Box<dyn Fn(i32) -> i32>` |
| Plusieurs propriétaires, un seul thread | `Rc<T>` |
| Plusieurs propriétaires, plusieurs threads | `Arc<T>` (un peu plus lent) |
| Modifier à travers un `Rc` | `Rc<RefCell<T>>` |
| Lien qui ne garde pas en vie (parent) | `Weak<T>` |

## Syntaxe

```rust
let mut boite = Box::new(4);
*boite += 1;
tripler(&mut boite);
let r: &i32 = &*boite;
```

```rust
enum Liste {
    Cons(i32, Box<Liste>),
    Vide,
}
struct Noeud { valeur: i32, gauche: Option<Box<Noeud>>, droite: Option<Box<Noeud>> }
```

```rust
use std::ops::Deref;
struct MaBoite<T>(T);
impl<T> Deref for MaBoite<T> {
    type Target = T;
    fn deref(&self) -> &T { &self.0 }
}
```

```rust
impl Drop for Connexion {
    fn drop(&mut self) {
        self.ouvertes.set(self.ouvertes.get() - 1);
    }
}
```

| `Rc` / `Weak` | Rôle |
|---|---|
| `Rc::new(v)` | premier propriétaire (compteur 1) |
| `Rc::clone(&rc)` | +1 propriétaire, ne copie pas la donnée |
| `Rc::strong_count(&rc)` / `Rc::weak_count(&rc)` | liens forts / faibles |
| `Rc::ptr_eq(&a, &b)` | même case mémoire ? |
| `Rc::downgrade(&rc)` / `Weak::new()` | lien faible / lien vers rien |
| `weak.upgrade()` | `Option<Rc<T>>`, `None` si la valeur est libérée |
| `rc.borrow()` / `rc.borrow_mut()` (avec `RefCell`) | lire / écrire |

```rust
*noeud.parent.borrow_mut() = Rc::downgrade(&parent);
parent.enfants.borrow_mut().push(Rc::clone(&enfant));
let nom = noeud.parent.borrow().upgrade().map(|p| p.nom.clone());
```

## Méthodes

- **Fonction sur une liste** : `match` à deux bras : `Vide` → réponse directe (somme 0, produit 1, recherche `false`), `Cons(v, suite)` → `v` combiné avec l'appel sur `suite`. Sur `&Liste`, `v` est un `&i32` (`*v`).
- **Construire une liste depuis une tranche** : récursion avec `[premier, reste @ ..]`, ou boucle sur `.iter().rev()` en ajoutant devant.
- **Arbre** : `None` → réponse directe, `Some(noeud)` → appels sur `noeud.gauche` et `noeud.droite`. Hauteur = `1 + max(gauche, droite)`.
- **Arbre de recherche** : plus petit à gauche, plus grand à droite, égal → rien. Insérer / chercher : comparer puis descendre dans **une** branche.
- **Modifier un arbre** : prendre l'arbre (sans `&`), `noeud.gauche.take()`, le transformer, le remettre, renvoyer `Some(noeud)`.
- **Parcours** : préfixe (nœud, G, D), en ordre (G, nœud, D : valeurs triées), suffixe (G, D, nœud).
- **Remonter à la racine** : `upgrade()` du parent jusqu'à `None`.
- **Compteur commun dans `drop`** : garder un `Rc<Cell<_>>`, faire `set(get() ± 1)`.

## Règles de `Drop`

- Libération à la `}` du bloc (ou à la fin de **chaque** tour de boucle).
- Variables libérées dans l'**ordre inverse** de création ; champs dans l'ordre de déclaration.
- `drop(valeur)` libère tout de suite (la valeur est déplacée) ; `valeur.drop()` est interdit.
- Libérer une `Box` libère son contenu.

## Pièges

- `Cons(i32, Liste)` : « recursive type has infinite size » → `Box` (ou `Rc`) à l'endroit de la récursion.
- `valeur *= 3` sur un `&mut i32` ne compile pas : `*valeur *= 3`.
- La coercion transforme une référence en référence : `saluer(&boite)`, pas `saluer(boite)`.
- `len()` compte les **octets** (UTF-8 : `é` = 2), `chars().count()` les caractères.
- `let _ = Jeton(2);` libère tout de suite ; `let _j = Jeton(2);` garde jusqu'à la `}`.
- Ajouter devant en parcourant la tranche dans l'ordre donne la liste **à l'envers**.
- `Rc` : lecture seule (ajouter `RefCell`) et refusé entre threads (`Arc`).
- Parent ↔ enfant en `Rc` des deux côtés = fuite : l'enfant garde un `Weak`.
