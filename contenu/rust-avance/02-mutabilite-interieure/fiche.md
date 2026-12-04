# Mutabilité intérieure

## Définitions

- **Règle d'emprunt** : plusieurs `&` (lecture) **ou** un seul `&mut` (écriture), jamais les deux.
- **Mutabilité intérieure** : modifier à travers un `&` ; mêmes règles, mais vérifiées **à l'exécution**.
- **Garde** (`Ref<T>`, `RefMut<T>`) : renvoyé par `borrow()` / `borrow_mut()`, l'emprunt dure tant qu'il existe.
- **Cache** : retient les résultats déjà calculés pour ne pas refaire le travail.
- **Fuite mémoire** : cycle de `Rc`, le compteur fort ne tombe jamais à 0.

## Quel outil choisir

| Besoin | Outil |
|---|---|
| Petite valeur `Copy` modifiée via `&self` | `Cell<T>` |
| Valeur plus grosse (`String`, `Vec`, `HashMap`) via `&self` | `RefCell<T>` |
| Plusieurs propriétaires qui modifient (un thread) | `Rc<RefCell<T>>` |
| Objets partagés de types différents | `Vec<Rc<dyn Trait>>` |
| Lien retour (parent), éviter un cycle | `Weak<T>` |
| Valeur remplie une seule fois | `OnceCell<T>` |
| Plusieurs threads | `Arc<Mutex<T>>` |

## Syntaxe

| `Cell<T>` (jamais de panique, aucun coût) | Effet |
|---|---|
| `c.get()` | copie de la valeur (`T: Copy`) |
| `c.set(v)` | remplace |
| `c.replace(v)` | remplace, renvoie l'ancienne |
| `c.take()` | renvoie la valeur, laisse la valeur par défaut (0, `false`, `""`) |

```rust
self.total.set(self.total.get() + 1);
```

| `RefCell<T>` | Renvoie |
|---|---|
| `borrow()` / `borrow_mut()` | `Ref<T>` / `RefMut<T>`, panique si refusé |
| `try_borrow()` / `try_borrow_mut()` | `Result` : `Ok(garde)` ou `Err(_)` |

```rust
self.lignes.borrow_mut().push(texte.to_string());
let n = self.lignes.borrow().len();
let premier = self.lignes.borrow().first().cloned();
*compte.borrow_mut() += 50;
```

```rust
match case.try_borrow_mut() {
    Ok(mut v) => { *v *= 2; true }
    Err(_) => false,
}
let lecture = liste.try_borrow().ok()?;
```

| Déjà actif | `borrow()` | `borrow_mut()` |
|---|---|---|
| rien | OK | OK |
| une ou plusieurs lectures | OK | panique |
| une écriture | panique | panique |

| Écriture | Le garde vit… |
|---|---|
| `let n = case.borrow().len();` | jusqu'à la fin de la ligne |
| `let g = case.borrow();` | jusqu'à la fin du bloc ou `drop(g)` |
| `if *case.borrow() > 0 { … }` | pendant la condition seulement |
| `if let Some(x) = case.borrow().first() { … }` | pendant **tout** le bloc |
| `match *case.borrow() { … }` | pendant **tout** le `match` |

| `Rc` / `Weak` | Effet |
|---|---|
| `Rc::clone(&rc)` ou `rc.clone()` | +1 fort |
| `Rc::downgrade(&rc)` | +1 faible (fort inchangé) |
| `drop(x)` | −1 au bon compteur |
| `weak.upgrade()` | `Some(Rc)` ou `None` si les forts sont tombés à 0 |

```rust
let mut courant = noeud.parent.borrow().upgrade();
while let Some(parent) = courant {
    noms.push(parent.nom.clone());
    courant = parent.parent.borrow().upgrade();
}
```

```rust
let config: OnceCell<String> = OnceCell::new();
config.get();
config.get_or_init(|| String::from("calculée une fois"));
config.set(String::from("autre"));
```

`OnceCell` : `get()` donne `None` tant que vide ; `get_or_init` n'appelle la fermeture que la 1re fois ; `set` sur une case pleine rend `Err(valeur)`.

## Méthodes

- **Sortir une valeur d'un `RefCell`** : `.copied()` (types `Copy`) ou `.cloned()` (`String`) sur l'`Option<&T>`.
- **Lire puis écrire** : copier dans une variable (`let d = *r.borrow();`), relâcher, puis `borrow_mut()`.
- **Cache derrière `&self`** : chercher (`borrow().get(k).copied()`), sinon calculer, compter (`Cell`), ranger (`borrow_mut().insert`).
- **Tout ou rien** : faire d'abord l'étape qui peut échouer (retrait), puis celle qui ne peut pas (dépôt) ; enchaîner avec `?`.
- **Arbre** : parent `RefCell<Vec<Rc<Noeud>>>`, enfant `RefCell<Weak<Noeud>>` ; relier = **deux** écritures (`push` chez le parent + `downgrade` dans l'enfant).
- **Descendre** : récursion sur `enfants.borrow()`. **Remonter** : `while let` sur `upgrade()`, puis `reverse()` et `join("/")`.
- **Observateurs** : `Rc<MonType>` se convertit en `Rc<dyn Trait>` ; boucle `for` qui appelle la méthode `&self` de chacun.

## Pièges

- Le compilateur ne prévient pas : un conflit de `RefCell` panique seulement quand ce chemin s'exécute (`RefCell already borrowed`).
- Pas de `+=` sur un `Cell` : `set(get() + 1)`.
- Renvoyer `self.v.borrow().first()` ne compile pas : référence vers un garde qui disparaît.
- `if let … = x.borrow()…` puis `borrow_mut()` dans le bloc ou le `else` : risque de panique.
- `Rc` et `RefCell` : un seul thread.
- Ne pas mettre des `Rc<RefCell<…>>` partout : commencer par `&` / `&mut`.
