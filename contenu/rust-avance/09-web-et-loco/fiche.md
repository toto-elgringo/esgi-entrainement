# Web et Loco

## Définitions

- **Requête / réponse** : `GET /users/42` → un code (200, 400, 401, 403, 404…) + un corps.
- **Axum** : bibliothèque HTTP (routes, extracteurs, réponses) sur **Tokio** (exécuteur) et **Hyper** (HTTP). Tout le reste est à brancher soi-même.
- **Loco** : « le Rails de Rust » = Axum + SeaORM + config, auth, workers, tests, générateurs, avec des **conventions**. Même vitesse qu'Axum.
- **SeaORM** : ORM, lien entre structures Rust et tables SQL ; requêtes typées (faute de colonne = erreur de compilation).
- **Scaffold** : générateur qui écrit migration + modèle + contrôleur CRUD + test.
- **Extracteur** : transforme une partie de la requête en valeur typée (`Path`, `Json`, `State`, `auth::JWT`) ; s'il échoue, le gestionnaire n'est pas appelé. En std : `TryFrom`.
- **Middleware** : code qui passe sur **chaque** requête avant / après le gestionnaire ; fonction qui reçoit un gestionnaire et en rend un autre.
- **JWT** : jeton signé par le serveur, envoyé dans `Authorization: Bearer <jeton>` ; lisible mais pas modifiable.
- **Repository** : trait d'accès aux données (SQLite en production, `BTreeMap` en test). **Service** : logique générique sur ce trait, ni HTTP ni SQL.

## Axum ou Loco

| Projet | Choix |
|---|---|
| Petit service, quelques routes, sans base ni comptes (`/sante`, `/predict`) | Axum seul |
| Vraie appli : base, utilisateurs, plusieurs ressources, équipe | Loco |

| Tu écris (Loco) | En réalité (Axum) |
|---|---|
| `get(list)`, `post(create)` | `axum::routing::get`, `post` |
| `State(ctx)`, `Path(id)`, `Json(corps)` | extracteurs Axum |
| `cors:` dans le YAML | `CorsLayer` de tower-http |
| `cargo loco start` | `axum::serve(listener, router)` |
| route Axum en plus | `after_routes` dans `src/app.rs` |

## Projet Loco

| Dossier | Contenu |
|---|---|
| `config/` | `development.yaml`, `test.yaml`, `production.yaml` |
| `migration/src/` | migrations SeaORM en Rust |
| `src/app.rs` | routes, workers, tâches |
| `src/controllers/` | HTTP : extraire, appeler, traduire |
| `src/models/` | logique métier |
| `src/models/_entities/` | généré, **ne pas éditer** |
| `src/views/` | forme du JSON |
| `src/workers/`, `src/tasks/`, `src/mailers/` | jobs de fond, commandes, e-mails |

| Commande | Rôle |
|---|---|
| `loco new --name app --db sqlite --bg async --assets none` | nouveau projet (port 5150) |
| `cargo loco start` | lancer |
| `cargo loco generate scaffold capteur nom:string! unite:string!` | table + modèle + contrôleur CRUD + test |
| `cargo loco generate model mesure capteur:references valeur:double!` | table + modèle seulement |
| `cargo loco db migrate` / `cargo loco routes` / `cargo test` | migrer / lister les routes / tester |

`!` = obligatoire, `double` = `f64`, `references` = clé étrangère (`capteur_id`), table au pluriel, `id` toujours ajouté.

```yaml
server:
  port: 5150
  middlewares:
    cors: { enable: true, allow_origins: [http://localhost:3000] }
database:
  uri: {{ get_env(name="DATABASE_URL", default="sqlite://app.sqlite?mode=rwc") }}
```

```rust
pub fn routes() -> Routes {
    Routes::new().prefix("/api").add("/capteurs/{id}/stats", get(stats_capteur))
}
async fn current(auth: auth::JWT, State(ctx): State<AppContext>) -> Result<Response> { todo!() }
```

| Besoin | Choix |
|---|---|
| Travail long lancé par l'appli (e-mail) | worker |
| Commande lancée à la main (`cargo loco task purger`) | tâche |
| Réponse rapide attendue par le client | route + contrôleur |

## Syntaxe (std)

```rust
let mut mots = ligne.split_whitespace();
let methode = mots.next()?;
let chemin = mots.next()?;
if mots.next().is_some() || !chemin.starts_with('/') {
    return None;
}
```

```rust
let m: Vec<&str> = modele.trim_matches('/').split('/').collect();
let c: Vec<&str> = chemin.trim_matches('/').split('/').collect();
for (a, b) in m.iter().zip(c.iter()) {
    if let Some(nom) = a.strip_prefix(':') { params.push((nom.to_string(), b.to_string())); }
    else if a != b { return None; }
}
```

```rust
type Gestionnaire = Box<dyn Fn(&Requete) -> Reponse>;
fn ajouter<F>(&mut self, nom: &str, action: F)
where
    F: Fn(&Requete) -> Reponse + 'static,
{
    self.routes.push((nom.to_string(), Box::new(action)));
}
```

```rust
fn exiger_prefixe(suivant: Gestionnaire, prefixe: &str) -> Gestionnaire {
    let prefixe = prefixe.to_string();
    Box::new(move |r: &Requete| {
        if r.chemin.starts_with(&prefixe) { suivant(r) } else { Reponse { statut: 403 } }
    })
}
```

```rust
impl TryFrom<&str> for Identifiant {
    type Error = ErreurWeb;
    fn try_from(texte: &str) -> Result<Self, ErreurWeb> {
        Ok(Identifiant(texte.parse()?))
    }
}
fn conclure(r: Result<Message, ErreurPanier>) -> Message { r.unwrap_or_else(Message::from) }
```

```rust
fn moyenne_capteur<R: Mesures>(repo: &R, capteur: u32) -> Option<f64> {
    if !repo.existe(capteur) { return None; }
    let v = repo.valeurs_de(capteur);
    Some(v.iter().sum::<f64>() / v.len() as f64)
}
```

## Méthodes

- **Couches** : route (choisit) → contrôleur (extrait, appelle, traduit en code HTTP) → service (calcule) → repository (lit). Le code HTTP se décide **seulement** dans le contrôleur.
- **Lire une ligne** : `next()?` par mot attendu, refuser les mots en trop, vérifier la forme (`starts_with('/')`, `chars().all(…)`).
- **Routeur** : segments, même longueur, `:nom` capture, sinon égalité ; `/` contre `/` donne `Some([])`.
- **Recherche** : parcourir la table, `return` sur la **première** correspondance, réponse par défaut (404) après la boucle.
- **Middleware** : `Box::new(move |r| { avant; let rep = suivant(r); après; rep })` ; pour refuser, rendre sa réponse sans appeler `suivant`. Le **dernier** ajouté (extérieur) voit la requête en premier.
- **Paramètre `&str`** d'un middleware : `to_string()` avant la closure `move`. **État partagé** : `Rc<RefCell<…>>` + `Rc::clone`, `borrow_mut()`.
- **Erreurs** : `enum ErreurWeb` ; `?` sort à la première erreur et convertit avec `From` ; `map_err`, `ok_or` ; `impl From<ErreurWeb> for Reponse` = un seul endroit pour les codes HTTP.
- **Repository** : lire en `&self` + `get(…).copied()` / `cloned().unwrap_or_default()` ; modifier en `&mut self` + `get_mut` (ne crée pas la clé) ; `extend_from_slice` pour ajouter à un `Vec`. Moyenne d'une liste vide → `None`.
- **Générer du code** : `Vec<String>` de lignes (`format!`), `match` sur le type avec `_`, `join("\n")` (pas de `\n` final) ; majuscule : `premiere.to_uppercase().collect::<String>() + lettres.as_str()`.
- Comparer une `Option<String>` : `r.langue.as_deref() == Some("fr")`.

## Pièges

- Éditer `_entities/` : écrasé à la régénération.
- Closure sans `move` dans un middleware : elle emprunterait `suivant`, refusé.
- Garder un `&str` dans la closure : « borrowed data escapes ».
- Donner `compteur` au lieu de `Rc::clone(&compteur)` : `main` ne peut plus le relire.
- `?` sur un `ParseIntError` sans `impl From<ParseIntError> for ErreurWeb` : ne compile pas.
- `to_uppercase()` renvoie un itérateur : `collect`. Chaque ligne finie par `\n` : un `\n` de trop.
- `sum()` sans type, `len()` sans `as f64` : ne compile pas.
- Trait repository dans Loco : `Clone + Send + Sync + 'static` (tâches tokio sur plusieurs threads).
