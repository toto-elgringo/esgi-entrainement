# Ajouter du contenu

Le site a deux sortes de domaines :

| Domaine | Dossier | Matière | Exercices |
|---|---|---|---|
| `rust` | `contenu/rust/` | Rust | code Rust compilé par cargo |
| `rust-avance` | `contenu/rust-avance/` | Rust avancé | questions de cours sur du code Rust (`exercices.json`, voir « Questions de cours dans un domaine de code ») |
| `python` | `contenu/python/` | Scripting Python | code Python lancé par Python 3 |
| `c` | `contenu/c/` | Algorithmique avancée | code C compilé par gcc |
| `maths` | `contenu/maths/` | Maths pour l'informatique, Maths pour le big data | réponses (nombres, expressions…) |
| `combinatoire` | `contenu/combinatoire/` | Combinatoire et complexité | réponses |
| `anglais` | `contenu/anglais/` | Anglais professionnel | réponses (choix, mots à compléter…) |
| `electif` | `contenu/electif/` | Cours électif | réponses |

## Style des explications (cours, quiz, exercices)

Les élèves apprennent : une explication doit être **bête mais complète**, sans jamais supposer qu'une étape est évidente. Cela vaut pour le `cours.md`, l'`explication` de chaque question de quiz et l'`explication` de chaque question d'exercice.

1. **Rappeler** la définition, la règle ou la propriété utilisée (en une ou deux phrases, avec la formule si besoin).
2. **Appliquer pas à pas** sur l'exemple concret : chaque élément, chaque couple, chaque étape de calcul vérifiée une par une (un tableau aide souvent : « couple / couple inverse / présent ? »).
3. **Dire pourquoi les autres réponses sont fausses** (piège, erreur fréquente). Dans un quiz ou une question `choix`, les options sont mélangées : les désigner par leur contenu.
4. **Finir par « À retenir : … »** : la méthode réutilisable en une ligne.

Les explications sont en Markdown (listes, tableaux, blocs de code) : dans un JSON, les retours à la ligne s'écrivent `\n`. Dans un cours, chaque notion a sa définition puis un **exemple résolu pas à pas** et un « À retenir », et le cours couvre tout ce que demandent le quiz et les exercices du chapitre.

Exemple d'explication (relation $R = \{(1,1), (2,2), (3,3), (1,3), (3,1)\}$ sur $E = \{1, 2, 3\}$, combien de classes ?) : rappeler qu'une classe regroupe les éléments en relation entre eux ; calculer la classe de 1 ($(1,1)$ et $(1,3)$ donc $[1] = \{1, 3\}$), de 2 (seulement $(2,2)$ donc $[2] = \{2\}$), de 3 ($[3] = \{1, 3\}$, la même que $[1]$, on ne la compte pas deux fois) ; conclure : 2 classes ; « À retenir : calcule la classe de chaque élément, puis enlève les doublons ».

La liste des domaines est dans `js/domaines.js`. `npm run verifier-contenu` sans argument vérifie tout (compte quelques minutes : chaque solution est compilée ou lancée).

## Animations dans les cours (tous les domaines)

Dans n'importe quel `cours.md`, un bloc ` ```anim ` est remplacé par une animation interactive (graphique, schéma, pas à pas). Première ligne : le nom ; lignes suivantes : options `clé: valeur` (nombres, `oui` / `non`, texte). `titre:` et `consigne:` remplacent ceux par défaut.

````markdown
```anim
croissance
n: 15
```
````

Pas de `$` dans un bloc `anim`. Le code est dans `js/animations/` (`maths.js`, `combinatoire.js`, `code.js` pour C / Rust / Python, `tris.js` pour les recherches et les tris, `anglais.js`, `sig.js` pour la cartographie, aides communes dans `outils.js` et `lecteur.js`), les styles dans `css/animations*.css`. Une nouvelle animation s'ajoute aussi à la liste `noms` de sa famille dans `js/animations/index.js`. Un nom inconnu affiche un avertissement dans la page et fait échouer les tests.

| Domaine | Animations |
|---|---|
| maths | `venn`, `quantificateurs`, `somme-gauss`, `exp-ln`, `tangente`, `integrale`, `vecteurs` |
| combinatoire | `croissance`, `recuit`, `voyageur`, `roulette`, `tournoi`, `croisement`, `plne`, `classes` |
| c | `memoire-pointeurs`, `liste-chainee`, `recherche` (`mode: lineaire` ou `dichotomique`), `tri` (`algo: selection`, `bulles`, `insertion`, `fusion` ou `rapide`), `partition` ; `valeurs: 6, 3, 8` change le tableau de `tri` et `partition` |
| rust | `ownership`, `durees-de-vie`, `iterateurs` |
| python | `decoupage`, `references`, `classes-objets` |
| anglais | `frise-des-temps`, `cartes-vocabulaire` (option `mots: anglais = français ; …`), `chrono-toeic` |
| electif | `couches`, `shapefile`, `coordonnees` |

Certaines acceptent un `mode:` ou `scenario:` pour choisir l'exemple montré : voir la fonction `creer…` correspondante.

## Captures des supports dans les cours (tous les domaines)

Les bonnes illustrations des supports (schémas, figures, courbes, exemples dessinés) sont reprises telles quelles dans le cours : on les découpe en `.webp` (largeur 1 200 px au plus) dans `contenu/<domaine>/<chapitre>/images/` et on les place à l'endroit où la notion est expliquée, **seules dans leur paragraphe** :

```markdown
![Les 27 cubes rangés : une couleur par ligne](images/cubes-etat-resolu.webp "L'état résolu : chaque ligne est d'une seule couleur")
```

Le texte entre crochets décrit l'image (lecteur d'écran) ; le titre entre guillemets devient la légende, précédée du badge « Extrait du cours ». Un clic agrandit l'image. Pas de `"` ni de `$` dans la légende (utiliser « »). On ne capture pas les pages de titre, les diapos de texte pur ni le code seul. `npm run verifier-contenu` signale une image introuvable.

Outil de découpe (Python + PyMuPDF + Pillow ; Chrome pour les diapos `.svg`) : `python -W ignore scripts/captures.py texte <pdf>` (repérer les pages), `planche <pdf | dossier de .svg> <dossier>` (vignettes numérotées), `page <pdf> <N> <sortie.jpg>` (page avec une grille au dixième), `capture <pdf> <N> <x0> <y0> <x1> <y1> <sortie.webp>` (zone en fractions de la page, marges rognées).

## Vidéos complémentaires (`videos` dans `chapitre.json`, facultatif)

Des vidéos YouTube choisies pour revoir les notions **après** le cours. Elles s'affichent tout en bas du cours (« Pour aller plus loin : vidéos »), en cartes avec miniature : le lecteur YouTube (`youtube-nocookie.com`) ne se charge qu'au clic. Ajoutées pour les chapitres tirés de MyGES (pas l'anglais, pas Schooding qui a déjà les vidéos du prof).

```json
"videos": [
  {"id": "g_Y_ZfBQRQc", "titre": "Matrice diagonalisable : méthode du polynôme caractéristique", "chaine": "jaicompris Maths", "duree": "10:55", "debut": "0:25", "fin": "9:40", "explique": "La méthode pas à pas pour savoir si une matrice est diagonalisable."}
]
```

- `id` : identifiant YouTube (11 caractères) ; `duree` : durée totale, `m:ss` ou `h:mm:ss` ; `titre`, `chaine`, `explique` (phrase simple qui nomme les notions du cours couvertes) obligatoires. Pas deux fois la même vidéo.
- `debut` / `fin` (facultatifs, `m:ss`) : ne lire que la partie utile d'une vidéo qui déborde du cours (le lecteur démarre et s'arrête là, la carte affiche « extrait de … à … »).
- **Méthode (exigence de l'élève)** : chaque notion du cours (sections, définitions, formules, méthodes, paramètres, ex. « refroidissement géométrique `T ← α·T` ») doit être expliquée par une vidéo ou un passage, et rien ne doit sortir du cours.
  1. Lister toutes les notions du `cours.md`.
  2. Pour chacune, chercher (`chercher`, plusieurs requêtes), puis **vérifier dans la transcription** (`transcription <id>`) que le passage l'explique clairement et correctement ; un titre ou une description ne suffisent pas.
  3. Refuser une vidéo hors sujet ou trop avancée ; couper avec `debut` / `fin` une vidéo en partie utile ; séries permises (plusieurs épisodes d'une même chaîne, `playlist <id>`) ; pas de doublon entre vidéos ou entre chapitres.
  4. Français d'abord ; anglais (« (en anglais) » dans `explique`) plutôt qu'une notion sans vidéo. En général 3 à 8 vidéos, dans l'ordre du cours.
- Outil `node scripts/videos.js` (il faut `yt-dlp`) : `chercher "<requête>" [nombre]`, `details <id>` (description, chapitres, durée, vues), `transcription <id>` (texte par tranches de 30 s), `playlist <id>`, `miniatures [domaine[/chapitre]]` (miniatures dans `images/videos/<id>.jpg`, signalées par `verifier-contenu` si absentes), `attendre`, `route hermes|local`.
- YouTube bloque vite les transcriptions (erreur 429) : l'outil garde chaque transcription en cache (`<tmp>/esgi-entrainement-videos/`), espace les demandes (20 s, tous programmes confondus) et, après un refus, ne redemande plus rien pendant 20 min, puis 40, 80… (2 h au plus). Ne jamais écrire de boucle qui réessaie. Si ce PC est bloqué, `route hermes` fait passer les transcriptions par hermes (`~/.local/bin/yt-dlp`, installé avec `uv tool install yt-dlp`) ; `route local` revient au PC.

## Fiches de révision (`fiche.md`, tous les domaines, facultatif)

Un chapitre peut avoir un fichier `fiche.md` à côté de son `cours.md`. Le sommaire de l'API ajoute alors `fiche: true` au chapitre, et la fiche apparaît dans la matière « Fiches de révision » (une section par matière, sans les examens blancs) et dans le panneau de droite (bouton « Fiches », Ctrl+Maj+B).

Une fiche est **l'essentiel du cours, sans les explications** : ce qu'on relit la veille de l'examen ou qu'on garde à côté d'un exercice.

- Commence par `# <titre du chapitre>`, puis des sections `##`. Sections conseillées, selon le cours : `## Définitions`, `## Formules` (maths, combinatoire), `## Syntaxe` (code), `## Règles` (anglais), `## Méthodes`, `## Pièges`. Pas de section vide.
- Très court : une ligne par notion (gras sur le mot défini, puis la définition), des tableaux pour comparer ou lister des formules, de petits blocs de code (3 à 8 lignes) pour la syntaxe. Pas d'exemple résolu, pas de « pourquoi », pas d'animation, pas d'image, pas de vidéo.
- Tout ce qui sert dans les exercices et le quiz du chapitre doit y être (formule, règle, méthode), et rien qui ne soit pas dans le cours.
- Formules en KaTeX (`$…$`, `$$…$$`) pour maths et combinatoire seulement ; ailleurs, code entre backticks (l'anglais contient des prix en `$`).
- Code : blocs ```` ```rust ````, ```` ```python ````, ```` ```c ```` (colorés automatiquement).
- Pas de fiche pour un chapitre qui n'apporte aucune notion nouvelle (entraînement type examen, examen blanc, révision générale).
- Modèle : `contenu/maths/06-matrices/fiche.md`.

## Domaines de code (Rust, Python, C)

Les trois langages ont **le même format**, seule l'extension des fichiers change : `.rs` (Rust), `.py` (Python), `.c` (C). Les exemples ci-dessous sont en Rust. Le site calcule lui-même la liste des chapitres et des exercices. **Après chaque ajout ou modification, lance quand même `npm run sommaire`** : `contenu/<langage>/sommaire.json` ne sert plus qu’à `verifier-contenu`, qui signale une version périmée.

### Arborescence

```
contenu/rust/
└── 02-premiers-pas/                 un chapitre (le numéro donne l'ordre)
    ├── chapitre.json                titre, description, source
    ├── cours.md                     résumé du cours
    ├── quiz.json                    questions à choix multiples
    └── exercices/
        └── 04-tarif/                un exercice (le numéro donne l'ordre)
            ├── exercice.json        titre, difficulté, type, indices
            ├── enonce.md            consigne
            ├── depart.rs            code donné à l'élève
            ├── solution.rs          correction
            ├── tests.rs             tests (type « tests »)
            ├── sortie.txt           sortie attendue (type « sortie »)
            └── entree.txt           facultatif : texte envoyé au programme (input(), scanf…)
```

Les noms de dossiers : minuscules, chiffres et tirets uniquement (`04-tarif`, pas `04_Tarif`).

### `chapitre.json`

```json
{
  "titre": "Premiers pas",
  "description": "Cargo, fonctions, types numériques, match, mutabilité.",
  "source": "cours"
}
```

`source` vaut `"cours"` (vu en cours à l'ESGI) ou `"fondamentaux"` (pas encore vu en cours).

Sujet d'examen blanc dans un domaine de code (ex. `contenu/python/07-partiel-1-sujet-a/`) : ajouter `"matieres": ["examens-blancs"]` (sans ce champ, le chapitre va dans la matière du domaine), `"duree"` (minutes) et `"examen": "Partiel 1"` (voir « Examens blancs » plus bas). Pas de `matieres` = la matière du domaine (`python`, `algo-avancee`…).

### Supports originaux (`supports`, facultatif)

Les PDF et pages HTML entiers des profs restent hors du dépôt (seules des captures d'illustrations y sont, voir plus haut) : le serveur les lit dans le dossier des cours (`DOSSIER_SUPPORTS`, par défaut `~/Obsidian/Second Cerveau/Cours - ESGI`) et les sert sous `/supports/…`. Chaque chapitre liste les siens, avec un chemin relatif à ce dossier (des `/`, uniquement `.pdf` ou `.html`) :

```json
"supports": [
  {"titre": "Slides", "fichier": "Rust/Sources/Slides - Ownership.pdf"},
  {"titre": "Correction", "fichier": "Maths pour le big data/Sources/Séance 1 - Correction.pdf", "matieres": ["big-data"]}
]
```

Un support peut aussi être un site web : `{"titre": "Le livre", "url": "https://doc.rust-lang.org/book/"}` (https obligatoire, ouvert dans un nouvel onglet). Avec `"integrer": true` (diapos Google en `/embed`), la page s'affiche dans le site.

`matieres` (facultatif) réserve un support à certaines matières. Le cours affiche un bandeau « Supports originaux », le menu et l'accueil un lien vers la page `#/supports/<domaine>/<chapitre>` (onglets + aperçu).

### `cours.md`

Du Markdown classique. Les encarts façon Obsidian sont reconnus :

```markdown
> [!tip] Astuce
> Texte de l'astuce.

> [!warning] Piège
> Texte du piège.

> [!info] À savoir
> Texte.
```

Chaque bloc de code du langage du chapitre a un bouton « Essayer » qui l'ouvre dans un éditeur et le lance :

- ` ```rust ` : s'il n'a pas de `fn main`, il est placé dans un `fn main() { … }`.
- ` ```python ` : lancé tel quel.
- ` ```c ` : bouton seulement si le bloc contient un `int main(` (programme complet).

Les autres blocs (` ```text `, ` ```bash `) restent de simples textes. Pas de formules `$…$` dans les cours de code.

### `quiz.json`

```json
[
  {
    "question": "Que renvoie `x + 1;` (avec le point-virgule) ?",
    "choix": ["x + 1", "()", "Une erreur", "Rien du tout"],
    "reponse": 1,
    "explication": "Le `;` transforme l'expression en instruction, qui vaut `()`."
  }
]
```

`reponse` est la position de la bonne réponse dans `choix` (on compte à partir de 0). Le Markdown en ligne (`code`, **gras**) marche dans les questions et les choix.

### `exercice.json`

```json
{
  "titre": "Le tarif du cinéma",
  "difficulte": 1,
  "type": "tests",
  "indices": ["Premier indice", "Deuxième indice, plus précis"]
}
```

- `difficulte` : 1 (facile), 2 (moyen), 3 (difficile).
- `type` :
  - `"tests"` : la plateforme ajoute `tests.<ext>` au code de l'élève et lance les tests.
  - `"sortie"` : la plateforme lance le programme (avec `entree.txt` comme entrée s'il existe) et compare ce qui est affiché avec `sortie.txt`.
- `indices` : affichés un par un, du plus vague au plus précis.

### Les fichiers de code (tous les langages)

- `depart.<ext>` est le code donné à l'élève : les fonctions à écrire sont vides (`todo!()` en Rust, `pass` ou `raise NotImplementedError` en Python, valeur bidon en C), ou le code contient l'erreur à corriger.
- `solution.<ext>` doit réussir **sans aucun avertissement**.
- Uniquement la bibliothèque standard.
- Le programme est arrêté au bout de 10 secondes.
- Le vérificateur contrôle que la solution réussit et que le départ **ne** réussit **pas**.

### Rust

- `depart.rs` et `solution.rs` contiennent **toujours** une fonction `main` (le bouton « Exécuter » la lance).
- Compilation : un projet cargo (édition 2024, `dead_code` autorisé), vérifié par `cargo clippy` (aucun conseil de clippy dans la solution) puis construit en mode debug (un débordement d'entier provoque une panique).
- `tests.rs` :

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn enfant() {
        assert_eq!(tarif(8), 5, "un enfant de 8 ans paie 5 €");
    }
}
```

Mettre un message en français dans chaque `assert` : c'est ce que l'élève verra quand le test échoue.

Quand un test rate, la page affiche une carte « Appel (valeur lue) / Sortie obtenue / Attendu » avant la sortie complète de cargo. Pour que ce soit juste : écrire la valeur calculée **en premier** (`assert_eq!(tarif(8), 5, …)`) ; une valeur littérale seule à gauche est remise à droite automatiquement.

#### Énigmes Advent of Code (`contenu/rust/15-advent-of-code/`)

Modèle : `exercices/01-sonar/`. Chaque exercice reprend une vraie énigme, partie 1 et partie 2 dans le même exercice :

- **Réécrite, jamais recopiée** : histoire et données d'exemple à nous (l'auteur d'AoC interdit de redistribuer ses textes et ses entrées), mais règles exactement identiques pour que la vraie entrée donne la bonne réponse.
- `enonce.md` : encart `> [!info] Advent of Code AAAA, jour N` avec le lien, `## Partie 1`, `## Partie 2` (exemple expliqué et réponses), éventuellement `## L'idée` (algorithme), puis l'encart `> [!tip] Ta vraie énigme`.
- `depart.rs` / `solution.rs` : constante `EXEMPLE`, fonctions `partie1(entree: &str)` et `partie2(entree: &str)`, et le même `main` qui lit l'entrée standard (l'élève colle son entrée dans « Entrée du programme ») ou utilise `EXEMPLE` si elle est vide.
- La solution doit répondre en moins de 2 secondes **en debug** sur une entrée de taille réelle.

### Python

- Lancé avec Python 3 (3.8 minimum), en UTF-8. Écrire du code compatible 3.8 (pas de `match`, pas de `list[int]` dans les annotations).
- Le code qui affiche ou lit quelque chose se met sous `if __name__ == "__main__":` : pour les tests, le code de l'élève est **importé** (`from exercice import *`), et ce bloc n'est alors pas exécuté.
- Une erreur de syntaxe est signalée avant de lancer le programme.
- `tests.py` : des fonctions `test_…` sans argument, avec un message en français dans chaque `assert`. Elles sont lancées une par une ; une exception est comptée comme un échec. Les noms qui commencent par `_` ne sont pas importés depuis le code de l'élève.
- Pour la carte « Appel (valeur lue) / Sortie obtenue / Attendu », le lanceur relit chaque `assert a == b` et garde les deux valeurs : écrire la valeur calculée en premier (`assert tarif(8) == 5`). Les autres `assert` (`<`, `in`, …) affichent leur condition.

```python
def test_enfant():
    assert tarif(8) == 5, "un enfant de 8 ans paie 5 €"


def test_adulte():
    assert tarif(30) == 10, "un adulte paie 10 €"
```

### C

- Compilé par `gcc -std=c17 -Wall -Wextra -O0 … -lm` : la solution ne doit produire **aucun avertissement**.
- `depart.c` et `solution.c` contiennent **toujours** `int main(void)` (le bouton « Exécuter » le lance) et leurs propres `#include`.
- Pour les tests, le `main` de l'élève est renommé, puis `tests.c` est ajouté à la fin du même fichier : il a donc accès à toutes les fonctions et structures de l'élève. Il contient son propre `int main(void)` qui utilise deux macros fournies :
  - `VERIFIER_EGAL(obtenu, attendu, "message")` : comme `VERIFIER`, mais pour comparer deux valeurs (entiers, réels, caractères, textes comparés comme avec `strcmp`, pointeurs). Quand elle rate, la page affiche l'appel, la valeur obtenue et la valeur attendue. À préférer dès qu'on écrit `a == b` : mettre la valeur calculée en premier.
  - `VERIFIER(condition, "message")` : compte une vérification réussie ou ratée (le message est affiché dans les deux cas). Quand elle rate, la page affiche la condition telle qu'elle est écrite. Pour les conditions composées (`&&`) ou les comparaisons de tableaux (`aide_egale`).
  - `VERIFIER_SANS_FUITE()` : vérifie que chaque `malloc` / `calloc` a eu son `free` depuis le début du programme (les appels sont comptés, dans le code de l'élève comme dans les tests). À placer après avoir libéré toutes les listes.
  - `return BILAN();` à la fin du `main`.
- `-Wno-unused-parameter` : un paramètre pas encore utilisé dans le code de départ ne produit pas d'avertissement.
- Une erreur de segmentation, un débordement de pile ou une division par zéro sont expliqués à l'élève.

```c
int main(void) {
    Cell *liste = NULL;
    VERIFIER_EGAL(somme(liste), 0, "la somme d'une liste vide vaut 0");
    ajouter_debut(&liste, 4);
    VERIFIER_EGAL(somme(liste), 4, "après avoir ajouté 4, la somme vaut 4");
    liberer(liste);
    return BILAN();
}
```

### Questions de cours dans un domaine de code (`exercices.json`)

Un chapitre de code peut remplacer ses exercices de programmation par des **questions de cours** : lire un bout de code et expliquer ce qui se passe derrière. Il suffit d'un fichier `exercices.json` dans le dossier du chapitre (à côté de `cours.md`) : il a **exactement le format des domaines à réponses** (voir plus bas). C'est le cas de tout `rust-avance` (pas de code à écrire à l'examen).

**Sujet mixte** (ex. partiels d'Algo : QCM, textes à trous et code) : un chapitre peut avoir à la fois `exercices.json` et un dossier `exercices/`. Les exercices à réponses s'affichent d'abord, puis les exercices de code du dossier ; leurs `id` doivent être différents (contrôlé par `verifier-contenu`).

- Le code à lire va dans l'`enonce` (bloc ```` ```rust ````), coloré comme le cours ; `intitule` et `choix` restent en Markdown en ligne.
- Types conseillés : `choix` (sortie d'un programme, compile ou pas, quel outil choisir), `nombre` (valeur d'un compteur), `texte` (nom d'un trait ou d'une méthode), `trous` (code à compléter), `auto` (« explique avec tes mots »).
- Les boutons « Essayer » du cours et l'état des outils restent ceux du langage.
- `npm run sommaire` puis `npm run verifier-contenu -- rust-avance` contrôlent le format et que chaque réponse de référence est acceptée.

### `sortie.txt`

Le texte exact attendu. Les espaces en fin de ligne et les lignes vides au début ou à la fin sont ignorés.

### Vérifier son contenu

```bash
npm run sommaire                          # met à jour la liste des exercices (les trois langages)
npm run verifier-contenu -- python        # tout le contenu Python
npm run verifier-contenu -- c/01          # seulement les chapitres C qui commencent par 01
npm run verifier-contenu -- rust/15/03    # seulement l'exercice 03 du chapitre Rust 15
```

Pour chaque exercice, le script vérifie que les fichiers sont bien formés, que la solution réussit (sans avertissement) et que le code de départ **ne** réussit **pas**.

## Domaines à réponses (maths, combinatoire, anglais, électif)

Ils ont tous **le même format**. Les exemples sont pris dans les maths (`contenu/maths/`). Après une modification, lance `npm run verifier-contenu -- maths` (ou `-- maths/02` pour un seul chapitre, `-- anglais`, `-- combinatoire`…).

Les formules (`$…$`, KaTeX) sont actives pour `maths` et `combinatoire`, **désactivées** pour `anglais` et `electif` (un `$` y reste un simple dollar : « $500 »).

| Domaine | Identifiant de la matière |
|---|---|
| `maths` | `informatique`, `big-data`, `examens-blancs` |
| `combinatoire` | `combinatoire` |
| `anglais` | `anglais` |
| `electif` | `electif` |

### Arborescence

```
contenu/<domaine>/
├── programme.json                   matières et ordre des chapitres
└── 01-ensembles-et-logique/
    ├── chapitre.json                titre, description, matières
    ├── cours.md                     résumé du cours (Markdown + formules)
    ├── quiz.json                    questions à choix multiples
    └── exercices.json               liste des exercices
```

Un nouveau chapitre doit être ajouté dans la liste `chapitres` de `programme.json`. Les identifiants contiennent uniquement des minuscules, des chiffres et des tirets.

### `programme.json`

```json
{
  "matieres": [
    { "id": "informatique", "titre": "Maths pour l'informatique" },
    { "id": "big-data", "titre": "Maths pour le big data" }
  ],
  "chapitres": ["01-ensembles-et-logique", "02-quantificateurs-et-sommes"]
}
```

### `chapitre.json`

```json
{
  "titre": "Ensembles et logique",
  "description": "Opérations sur les ensembles, relations, logique et méthodes de preuve.",
  "source": "Séance 1",
  "matieres": ["informatique"]
}
```

`source` est le nom de la séance ou du cours d'origine. `matieres` liste les matières concernées (un chapitre peut être dans plusieurs). `duree` (facultatif, minutes entières) : durée conseillée d'un sujet d'examen blanc, affichée par le chrono.

**Examens blancs** : un sujet d'entraînement aux examens est un chapitre avec la matière `examens-blancs` (à déclarer aussi dans le `programme.json` du domaine si ce n'est pas `maths` ; les sujets sont rangés par grande matière : Maths, Combinatoire, Anglais…) (en plus de sa matière d'origine si besoin) et une `duree`. `examen` (facultatif, ex. `"Partiel 1"`) range le sujet dans une sous-section de sa grande matière (menu et accueil) ; les sujets sans `examen` passent avant, puis les examens dans l'ordre (« Partiel 2 » avant « Partiel 10 »). Les domaines de code ajoutent ces champs dans leur `chapitre.json` (voir plus haut), sans `programme.json`. Dans cette matière, la page du cours affiche le panneau du chrono (lancer, pause, terminer, historique des essais) et l'entête garde le chrono visible sur toutes les pages du sujet. Le `cours.md` explique les méthodes du sujet avec d'autres exemples que ceux des exercices, et chaque exercice du PDF devient un exercice (énoncé recopié, une ou plusieurs questions par sous-question, `auto` pour les démonstrations). `supports` : voir « Supports originaux » plus haut. `videos` : voir « Vidéos complémentaires » plus haut.

### Les formules (maths et combinatoire)

- En ligne : `$x^2 + 1$`. En bloc : `$$\int_a^b f(x)\,dx$$`.
- Écriture LaTeX, affichée avec KaTeX.
- **Dans les fichiers JSON, chaque `\` doit être doublé** : `"$\\frac{1}{2}$"`, `"$\\neq$"`, `"$\\times$"`. Un `\n`, `\t` ou `\f` oublié casse la formule (le vérificateur le détecte).
- Ne pas utiliser `$` pour autre chose qu'une formule. Pour écrire le symbole dollar : `\$`.

### `cours.md`

Markdown classique + formules. Encarts façon Obsidian : `> [!tip] Titre`, `> [!warning] Titre`, `> [!info] Titre`.

### `quiz.json`

```json
[
  {
    "question": "Que vaut $\\ln(e^3)$ ?",
    "choix": ["$3$", "$e^3$", "$\\ln 3$", "$1$"],
    "reponse": 0,
    "explication": "$\\ln$ et $\\exp$ sont réciproques : $\\ln(e^x) = x$."
  }
]
```

`reponse` est la position de la bonne réponse dans `choix` (on compte à partir de 0). Les choix sont mélangés à l'affichage.

### `exercices.json`

Une liste d'exercices. Chaque exercice a un énoncé commun et une ou plusieurs questions.

```json
[
  {
    "id": "operations-ensembles",
    "titre": "Opérations sur des ensembles",
    "difficulte": 1,
    "enonce": "Soit $A = \\{1, 2, 3, 4\\}$ et $B = \\{3, 4, 5, 6\\}$.",
    "questions": [
      {
        "intitule": "$A \\cup B$",
        "type": "ensemble",
        "reponse": [1, 2, 3, 4, 5, 6],
        "explication": "L'union garde tout ce qui est dans $A$ **ou** dans $B$, sans répéter $3$ et $4$."
      },
      {
        "intitule": "$A \\cap B$",
        "type": "ensemble",
        "reponse": [3, 4],
        "explication": "L'intersection ne garde que les éléments communs : seuls $3$ et $4$ sont dans les deux."
      }
    ],
    "indices": ["L'union prend les éléments qui sont dans A **ou** dans B."],
    "correction": "$A \\cup B = \\{1, \\dots, 6\\}$ et $A \\cap B = \\{3, 4\\}$."
  }
]
```

- `difficulte` : 1 (facile), 2 (moyen), 3 (difficile).
- `indices` : affichés un par un, du plus vague au plus précis.
- `correction` : la correction détaillée (Markdown + formules), visible en dernier recours.
- `explication` (**obligatoire** dans chaque question) : pourquoi la bonne réponse est la bonne et où est le piège. Affichée sous la question dès qu'elle est vérifiée, juste ou fausse. Pour un `choix`, désigner les options par leur contenu (elles sont mélangées).
- L'exercice est réussi quand **toutes** ses questions sont justes.
- Les questions sont repérées a), b), c)… Si **chaque** `intitule` d'un exercice commence déjà par la lettre du sujet (`"a) …"`, cas des examens blancs), elles sont numérotées 1., 2., 3.… pour éviter « b) a) ».

### Les types de question

| Type | L'élève écrit | `reponse` | Options |
|---|---|---|---|
| `nombre` | `12`, `2.5`, `1/3`, `ln(2)`, `e^2` | un nombre ou une expression sans variable : `10`, `"ln(2)"`, `"(1+ln(7))/2"` | `tolerance` : écart accepté (par défaut 0.000001). Mettre `0.01` si on demande un arrondi au centième |
| `expression` | `15x^2 - 4x + 1`, `6x e^(3x^2)` | une expression : `"15x^2-4x+1"` | `variable` (par défaut `x`), `points` (valeurs de test), `aUneConstantePres: true` pour une primitive |
| `ensemble` | `{1, 2, 3}` (ordre libre) | une liste : `[1, 2, 3]` ou `["a", "b"]`, `[]` pour l'ensemble vide | |
| `vecteur` | `(2, 3, -5)` (ordre important) | une liste : `[2, 3, -5]` | |
| `choix` | clique sur une option | l'indice de la bonne option | `choix` : la liste des options |
| `texte` | un mot court | la liste des réponses acceptées : `["INTERSECT"]` | majuscules, accents et espaces ignorés |
| `trous` | remplit chaque case du texte | une liste par case, dans l'ordre : `[["!="], ["next", "suivant"]]` | `trous` : le texte Markdown (phrase ou bloc de code) avec `___` (3 tirets bas) à chaque case ; majuscules, accents et espaces ignorés dans chaque case |
| `auto` | texte libre (preuve, requête SQL, rédaction) | la réponse modèle (Markdown) | l'élève compare et dit s'il avait bon |

Une expression est comparée en calculant les deux versions en plusieurs points : toutes les écritures équivalentes sont acceptées (`x(15x-4)+1` = `15x^2-4x+1`). Avec `aUneConstantePres`, `2x^3 + 5` est accepté pour une primitive `2x^3`.

Par défaut, les points de test sont positifs (`0.37` à `3.61`), donc `ln(x)` marche. Avec `"variable": "n"` ou `"k"`, ce sont des entiers (1 à 10).

Écriture des expressions : `*` facultatif (`3x`, `2(x+1)`), puissance `^`, fonctions `sqrt`, `ln`, `log` (base 10), `log2`, `exp`, `sin`, `cos`, `tan`, `abs`, constantes `e` et `pi`, factorielle `5!`. Pour une liste, on sépare par des virgules (point pour les décimales) ou par des points-virgules.

Exemple de texte à trous (le bloc de code est coloré et les cases sont dans le code) :

```json
{
  "intitule": "Complète la fonction qui compte les maillons.",
  "type": "trous",
  "trous": "```c
while (tete ___ NULL) {
    n++;
    tete = tete->___;
}
```",
  "reponse": [["!="], ["next"]],
  "explication": "On avance tant qu'il reste un maillon : `!= NULL`, puis on passe au suivant avec `next`."
}
```

Pour `acceptes` / `refuses` d'un texte à trous, chaque exemple est une liste (une valeur par case) : `"refuses": [["==", "next"]]`.

#### Tester ses questions

Chaque question peut avoir `acceptes` et `refuses` : des réponses d'élève qui doivent être acceptées ou refusées. Le vérificateur les contrôle.

```json
{
  "intitule": "$f'(x)$",
  "type": "expression",
  "reponse": "15x^2-4x+1",
  "acceptes": ["1 - 4x + 15x^2", "x(15x-4)+1"],
  "refuses": ["15x^2-4x", "5x^3-2x^2+x"]
}
```

## Quiz du jour

Les quiz du jour (Hermes, 8 h et 20 h) ne sont pas dans `contenu/` : un fichier `<id>.json` par quiz dans `ESGI_QUIZ_DU_JOUR` (sur hermes `~/.local/share/esgi-entrainement/quiz-du-jour/`, hors git). On ne les écrit pas à la main : on prépare un fichier, puis le script le vérifie et le range.

```json
{
  "groupe": "Rust + Rust avancé",
  "chapitres": [{ "cle": "rust/04-ownership", "titre": "Ownership", "parties": ["6. Copy et Clone"] }],
  "questions": [
    {
      "chapitre": "rust/04-ownership",
      "bonus": false,
      "question": "…",
      "choix": ["…", "…", "…", "…"],
      "reponse": 2,
      "explication": "…"
    }
  ]
}
```

- `chapitre` : clé `domaine/chapitre` d'un dossier existant de `contenu/` (sert aux formules, à la coloration du code et au lien « Revoir le cours »). `bonus` : `true` pour la question bonus d'anglais (facultatif).
- Le script ajoute `format`, `version`, `id` (`AAAA-MM-JJ-matin` ou `-soir`, heure de Paris, matin avant 14 h, `-2`, `-3`… si l'id existe), `creeLe`, `moment` et `importe`. Ne pas les écrire.
- Code dans une question : la phrase, une ligne vide, puis un bloc ```` ```rust ```` (ou `python`, `c`, `sql`…) sur ses propres lignes ; le site l'affiche dans un encadré de code coloré. Une question sur plusieurs lignes est rendue en Markdown complet (blocs, tableaux), une question d'une ligne reste en ligne. Petits bouts de code, valeurs et sorties de programme entre backticks, aussi dans les choix (`` `Some(3)` ``).
- Explications : même style « bête mais complet » que les quiz, sans limite de 400 caractères, en Markdown complet. LaTeX (`\` doublés) seulement pour `maths` et `combinatoire`.

Vérification (rien n'est écrit en cas d'erreur, les messages donnent le numéro de la question) :

- JSON lisible, `groupe` non vide, `chapitres` non vide (`cle` et `titre`) ;
- de 1 à 10 questions ; `question` et `explication` non vides ;
- exactement 4 choix non vides et différents ; `reponse` entier de 0 à 3 ;
- `chapitre` existant dans `contenu/` ;
- l’explication cite le texte du bon choix (sans tenir compte de la casse, des accents, des espaces, de la ponctuation, des apostrophes droites ou courbes ni des symboles `$`, `\`, `{`, `}`, `*`, `_`) ;
- aucune balise HTML dangereuse (`<script`, `<iframe`, `<meta`, `<form`, `<style`, `<link`, `<object`, `<embed`, `<base`) dans la question, les choix ou l’explication ; les génériques comme `Vec<char>` restent permis.

```bash
node scripts/quiz-du-jour.js ajouter quiz.json    # affiche « OK : 🧠 Quiz du matin prêt : … → <lien> » ou « ERREUR : … » (code 1)
node scripts/quiz-du-jour.js importer ancien.json # anciens quiz : creeLe (date ISO) et moment (matin|soir) donnés dans le fichier
```

`importer` accepte `chapitre: null` et l'explication courte d'origine (pas de contrôle du bon choix), et marque le quiz `importe: true`. Le lien du message utilise `ESGI_ADRESSE_SITE` (par défaut `adresse` dans `scripts/deployer.json`).
