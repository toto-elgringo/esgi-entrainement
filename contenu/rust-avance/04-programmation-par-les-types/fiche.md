# Programmation par les types

## Définitions

- **Type-Driven Development** : choisir des types qui empêchent les erreurs à la compilation. Slogan : « rendre les états illégaux impossibles à représenter ».
- **Newtype** : `struct Metres(f64);`, type distinct, aucun coût ; champ lu par `.0` (tuple struct).
- **Alias** : `type Litres = f64;`, simple deuxième nom, ne protège pas.
- **« Parser, pas vérifier »** : renvoyer une valeur d'un type plus précis plutôt qu'un booléen ; on valide une fois, aux frontières.
- **Builder** : constructeur pas à pas, méthodes enchaînées, vérification finale dans `construire()`.
- **Typestate** : l'état est dans le type (`Porte<Verrouillee>`) ; une opération interdite n'existe pas pour ce type.
- **`PhantomData<Etat>`** : champ fantôme, aucune place en mémoire, permet d'utiliser un paramètre de type sans champ.
- **Monade** : boîte (`Option`, `Result`) avec « mettre dedans » (`Some`, `Ok`) et « enchaîner » (`and_then`).
- **Signature = contrat** : plus le type d'entrée est précis, moins la fonction a de cas à vérifier (`NonZeroU32`, `Connexion<Ouverte>`).
- **DDD** : les types portent le vocabulaire du métier ; logique pure au centre, entrées-sorties aux bords.

## Syntaxe

```rust
pub struct Note(u8);
impl Note {
    pub fn new(valeur: u8) -> Result<Note, String> {
        if valeur <= 20 { Ok(Note(valeur)) } else { Err(format!("{valeur} n'est pas une note sur 20")) }
    }
    pub fn valeur(&self) -> u8 { self.0 }
}
```

```rust
let (nom, numero) = texte.split_once('#').ok_or(ErreurPseudo::SansDiese)?;
if nom.is_empty() || numero.is_empty() {
    return Err(ErreurPseudo::PartieVide);
}
```

```rust
fn priorite(mut self, niveau: u8) -> MessageBuilder {
    self.priorite = niveau;
    self
}
fn construire(self) -> Result<Message, String> {
    let destinataire = self.destinataire.ok_or("il faut un destinataire")?;
    Ok(Message { destinataire, sujet: self.sujet, priorite: self.priorite, copies: self.copies })
}
```

```rust
struct Porte<Etat> { piece: String, passages: u32, etat: PhantomData<Etat> }
impl Porte<Verrouillee> {
    fn deverrouiller(self) -> Porte<Deverrouillee> {
        Porte { piece: self.piece, passages: self.passages, etat: PhantomData }
    }
}
impl<Etat> Porte<Etat> { fn piece(&self) -> &str { &self.piece } }
```

```rust
impl Article<Brouillon> {
    fn publier(self) -> Result<Article<Publie>, String> { /* … */ }
}
```

```rust
fn lire_note(texte: &str) -> Result<Note, String> {
    texte.trim().parse::<u8>()
        .map_err(|_| format!("« {texte} » n'est pas une note"))
        .and_then(Note::new)
}
```

## Comparatifs

| | Alias `type X = T;` | Newtype `struct X(T);` |
|---|---|---|
| Nouveau type ? | non | oui |
| Empêche les mélanges ? | non | oui |
| Hérite des opérations de `T` ? | oui | **non** (`derive`, `impl Add`, `impl Display`, `impl From`) |

| Retour d'un constructeur | Défaut |
|---|---|
| `panic!` | plante pour une simple saisie ratée |
| `bool` | pas de valeur, vérification oubliée |
| `Option<T>` | ne dit pas **pourquoi** |
| `Result<T, E>` | la valeur **et** la raison du refus |

| Méthode | Rôle |
|---|---|
| `map(f)` | transforme la valeur, `f` ne peut pas échouer |
| `and_then(f)` | `f` renvoie un `Result` / `Option` : évite la double boîte |
| `map_err(f)` | transforme l'erreur |
| `ok_or(e)` | `Option` → `Result` |
| `ok()` / `err()` | `Result` → `Option` (succès / erreur) |
| `?` | sort à la première erreur (convertit avec `From`) |
| `.map(…).sum::<Result<u32, String>>()` | somme, ou la **première** erreur |
| `find_map(\|t\| f(t).ok())` | premier succès, sinon `None` |

## Méthodes

- **Constructeur validé** : champ **privé**, `new` → `Result<Self, E>` ; vérifications dans l'ordre de l'énoncé, la première qui échoue gagne.
- **Erreur précise** : `enum` d'erreurs plutôt que `String`.
- **Enum plutôt que `bool`** : une variante par état réel, avec ses champs ; transition = prendre la valeur, `match`, renvoyer le nouvel état ou `Err`.
- **Builder** : valeurs par défaut dans `nouveau`, champ obligatoire en `Option` à `None`, `fn x(mut self, …) -> Self`.
- **Typestate** : un `impl Type<Etat>` par état ; transitions en `self` (l'ancien état est consommé) qui recopient les champs ; modifier sans changer d'état en `&mut self` ; méthodes communes dans `impl<Etat>`.
- **État avec données** : `struct Publie { lien: String }` à la place de `PhantomData` ; transition qui peut rater → `Result<NouvelEtat, E>`.
- **Somme de newtypes** : `fold(Secondes(0.0), |t, m| t + *m)`.
- Outils texte : `split_once`, `is_empty`, `contains('.')`, `chars().all(|c| c.is_ascii_digit())`, `trim`, `to_lowercase`, `replace(' ', "-")`, `map_or`.

## Pièges

- Champ `pub` : n'importe qui écrit `Pourcentage(250)`, la garantie tombe.
- `iter().sum()` sur un newtype : pas de `Sum` → `fold` avec ton `+`.
- Entiers : passer en `u32` avant de multiplier un `u8` ; **multiplier avant de diviser** (`13 * 100 / 20`, pas `13 / 20 * 100`).
- `return Err("…")` ne convertit pas : `.to_string()` (seul `?` convertit).
- `map(f)` avec `f` qui renvoie un `Result` donne `Ok(Ok(…))` → `and_then`.
- `parse::<u8>()` refuse aussi > 255 et les négatifs.
- Transition en `&self` : l'ancien état resterait utilisable. Paramètre de type sans champ : « parameter is never used » → `PhantomData`.
- Typestate pour un simple drapeau : trop lourd, une `enum` suffit.
