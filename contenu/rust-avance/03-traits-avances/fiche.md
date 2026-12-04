# Traits avancés

## Définitions

- **Type associé** : type choisi par chaque `impl` (`type Item;` dans le trait, `type Item = u32;` dans l'`impl`), lu avec `Self::Item`. Un seul choix par type.
- **Trait générique** (`Convertir<T>`) : un type peut l'implémenter plusieurs fois ; on choisit à l'appel par une annotation.
- **Supertrait** : `trait A: B` = tout type `A` doit aussi être `B` (condition, pas héritage de champs).
- **Monomorphisation** : une copie de la fonction par type utilisé (générique, `impl Trait`) : appel direct, programme plus gros.
- **Objet-trait `dyn Trait`** : type choisi à l'exécution via une **vtable** (table des méthodes) : appel indirect.
- **Blanket impl** : `impl<T: Condition> MonTrait for T`, le trait pour tous les types qui remplissent la condition.
- **Règle des orphelins** : implémenter un trait seulement si le trait **ou** le type vient de ta crate.
- **Newtype** : `struct Nom(Type);`, enveloppe sans coût, rend le type « à toi » ; contenu par `self.0`.

## Syntaxe

```rust
impl Iterator for Saut {
    type Item = u32;
    fn next(&mut self) -> Option<u32> {
        if self.actuel > self.fin { return None; }
        let valeur = self.actuel;
        self.actuel += self.pas;
        Some(valeur)
    }
}
```

| Opérateur | Trait (`std::ops`) | Méthode |
|---|---|---|
| `a + b`, `a - b`, `a * b`, `a / b` | `Add`, `Sub`, `Mul`, `Div` | `a.add(b)`… |
| `-a` | `Neg` | `a.neg()` |
| `a[i]` lecture / écriture | `Index` / `IndexMut` | `index(i)` / `index_mut(i)` |
| `a += b` | `AddAssign` | `a.add_assign(b)` |

```rust
impl Mul<f64> for Vitesse {
    type Output = Vitesse;
    fn mul(self, k: f64) -> Vitesse {
        Vitesse { kmh: self.kmh * k }
    }
}
```

```rust
impl Index<(usize, usize)> for Plateau {
    type Output = char;
    fn index(&self, (ligne, colonne): (usize, usize)) -> &char {
        assert!(ligne < self.hauteur && colonne < self.largeur, "hors du plateau");
        &self.cases[ligne * self.largeur + colonne]
    }
}
```

```rust
trait Article: fmt::Display {
    fn prix(&self) -> f64;
    fn etiquette(&self) -> String {
        format!("{} : {:.2} €", self, self.prix())
    }
}
```

```rust
impl fmt::Display for Chemin {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "/{}", self.0.join("/"))
    }
}
```

```rust
fn annoncer(x: impl Display) -> String { format!("Annonce : {x}") }
fn pairs(limite: u32) -> impl Iterator<Item = u32> {
    (0..limite).filter(|n| n % 2 == 0)
}
let formes: Vec<Box<dyn Forme>> = vec![Box::new(Carre(2.0)), Box::new(Rectangle(2.0, 3.0))];
```

```rust
impl TryFrom<i32> for Pourcentage {
    type Error = String;
    fn try_from(n: i32) -> Result<Pourcentage, String> {
        if (0..=100).contains(&n) { Ok(Pourcentage(n as u8)) } else { Err(format!("{n} n'est pas un pourcentage")) }
    }
}
```

```rust
impl Ord for Coureur {
    fn cmp(&self, autre: &Coureur) -> Ordering {
        self.temps.cmp(&autre.temps).then_with(|| autre.dossard.cmp(&self.dossard))
    }
}
impl PartialOrd for Coureur {
    fn partial_cmp(&self, autre: &Coureur) -> Option<Ordering> { Some(self.cmp(autre)) }
}
```

## Comparatifs

| | `impl Trait` / générique | `dyn Trait` |
|---|---|---|
| Choix du type | compilation | exécution |
| Types mélangés dans un `Vec` | non | oui (`Box<dyn T>`, `&dyn T`) |
| Vitesse | appel direct | appel indirect |
| Taille du programme | une copie par type | une seule |

| `impl Trait` | Qui choisit le type |
|---|---|
| en argument | l'appelant (= `fn f<T: Trait>(x: T)`) |
| en retour | la fonction, **un seul** type, caché |

| Conversion | Trait | Gratuit |
|---|---|---|
| réussit toujours | `From<A> for B` | `a.into()` |
| peut échouer | `TryFrom<A> for B` + `type Error` | `a.try_into()` |

| Trait | Type | Permis ? |
|---|---|---|
| à toi | étranger | oui |
| étranger | à toi | oui |
| étranger | étranger | **non** → newtype |

## Règles

- `next` : garder la valeur, avancer l'état, renvoyer `Some(valeur)` ; `None` = fini. Itérateur infini → couper avec `take(n)`. `map`, `filter`, `sum`, `count`, `collect` viennent gratuitement.
- Opérateurs : `self` = opérande de gauche ; `impl Mul<D> for G` permet `g * d` seulement dans cet ordre. `Add<Rhs = Self>` par défaut.
- `index` renvoie une **référence** ; `IndexMut` exige `Index` (pas de `type Output` dans l'`impl IndexMut`). Case 2D : `ligne * largeur + colonne`, vérifier **les deux** coordonnées.
- `dyn` possible si chaque méthode a un `self`, sans paramètre générique ni `Self` en retour (sinon « cannot be made into an object »).
- Fabriquer : `match` qui renvoie `Option<Box<dyn Trait>>` ; enchaîner : `fold(depart, |v, op| op.calculer(v))` (l'ordre compte).
- Implémenter `From`, jamais `Into` ; `From<MonErreur> for ErreurGlobale` fait convertir `?`.
- `impl<T: Display> ToString for T` : tout `Display` a `.to_string()`.
- `cmp` : `Less` / `Equal` / `Greater` ; `self` avant `autre` = croissant, inversé = décroissant ; critère suivant avec `.then_with(|| …)`. `min()` = premier après tri.
- `#[derive(PartialOrd, Ord)]` : ordre des champs, croissant.
- Prix en centimes : `format!("{:.2} €", centimes as f64 / 100.0)`.
- Texte : `"ab".repeat(3)`, `format!("{c}{texte}{c}")`, `join(", ")` (chaîne vide pour un `Vec` vide).

## Pièges

- `1.5 * v` ne compile pas avec seulement `impl Mul<f64> for Vitesse`.
- `a + b` **déplace** `a` et `b` : `#[derive(Clone, Copy)]` ou `impl Add for &Point`.
- `-> impl Trait` avec un `if` qui renvoie deux types différents : erreur → `Box<dyn Trait>`.
- `.into()` sans type d'arrivée connu : « type annotations needed ».
- `0..=100` inclut 100, `0..100` s'arrête à 99.
- `centimes / 100` sur des entiers perd les centimes : convertir en `f64` avant.
- `f64` n'a pas `Ord` (`NaN`) : `v.sort_by(|a, b| a.total_cmp(b))`.
