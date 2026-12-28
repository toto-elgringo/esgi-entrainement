# Fichiers, CSV et JSON

## Définitions

- **Fichier texte** : des caractères lisibles (`.txt`, `.py`, `.html`, `.csv`, `.json`) → lus et écrits en `str`.
- **Fichier binaire** : des octets (`.png`, `.mp3`, `.exe`) → lus et écrits en `bytes`.
- **Objet fichier** : renvoyé par `open(nom, mode)`, garde un **curseur** qui avance à chaque lecture.
- **Encodage** : passage caractère ↔ octets. UTF-8 = standard (`é` = 2 octets) ; Latin-1 / cp1252 sur de vieux Windows.
- **CSV** : tableau plat, une ligne par enregistrement, colonnes séparées par un délimiteur (`,` ou `;`).
- **JSON** : dictionnaires et listes imbriqués, en texte. **XML** : balises imbriquées, plus gros.

## Ouvrir

| Mode | Rôle | Fichier existant | Fichier absent |
|---|---|---|---|
| `"r"` (défaut) | lecture | lu depuis le début | `FileNotFoundError` |
| `"w"` | écriture | **vidé** tout de suite | créé |
| `"a"` | ajout | écrit à la fin | créé |
| `"x"` | création | `FileExistsError` | créé |

- `"b"` = binaire (`"rb"`, `"wb"`, **sans** `encoding`), `"+"` = lecture et écriture.
- `f.name`, `f.mode`, `f.closed` ; après `f.close()`, lire ou écrire → `ValueError`.

```python
with open("notes.txt", encoding="utf-8") as f:
    for numero, ligne in enumerate(f, start=1):
        if not ligne.strip():
            continue
        print(numero, ligne.rstrip("\n"))
```

- `with` ferme le fichier en sortant du bloc (fin, `return`, exception). Plusieurs : `with open(a) as s, open(b, "w") as c:`.
- `texte.encode("utf-8")` → `bytes`, `octets.decode("utf-8")` → `str` ; `bytes([137, 80])`.

## Lire et écrire

| Méthode | Renvoie / fait |
|---|---|
| `f.read()` / `f.read(n)` | tout le reste / au plus `n` caractères ; `""` à la fin |
| `f.readline()` | la ligne suivante **avec** son `"\n"` ; `""` à la fin du fichier |
| `f.readlines()` | liste des lignes restantes (avec `"\n"`) |
| `for ligne in f:` | ligne par ligne, sans tout charger |
| `f.seek(0)`, `f.tell()` | revenir au début, position actuelle |
| `f.write(texte)` | écrit tel quel, **sans** `"\n"` ; renvoie le nombre de **caractères** |
| `f.writelines(liste)` | écrit chaque chaîne, sans `"\n"` |
| `print(..., file=f)` | écrit comme `print`, avec le retour à la ligne |

- Gros fichier : boucle `for`, `itertools.islice(f, n)` (n premières), `collections.deque(f, maxlen=n)` (n dernières, dans l'ordre).
- Par morceaux : `while True:` / `bloc = f.read(n)` / `if bloc == "": break` / `yield bloc`.
- Compter : lignes `len(contenu.splitlines())`, mots `contenu.split()`, caractères `len(contenu)`, un type `sum(1 for c in contenu if c.isdigit())`.
- Générateur : `yield numero, ligne` dans le `with`, le fichier reste ouvert jusqu'à la fin.

## Erreurs

| Exception | Quand |
|---|---|
| `FileNotFoundError` | lecture d'un fichier absent |
| `FileExistsError` | mode `"x"` sur un fichier existant |
| `PermissionError` | pas le droit |
| `IsADirectoryError` | le chemin est un dossier |
| `UnicodeDecodeError` | octets incompatibles avec l'encodage |

- Les quatre premières sont des `OSError`. Plusieurs à la fois : `except (FileNotFoundError, PermissionError):`.
- `os.path.exists(chemin)`, `os.remove(chemin)`, `Path("a.txt").read_text(encoding="utf-8")`.

## CSV

```python
import csv

with open("gens.csv", encoding="utf-8", newline="") as f:
    lecteur = csv.reader(f, delimiter=";")
    entete = next(lecteur)
    for ligne in lecteur:
        if not ligne:
            continue
        print(dict(zip(entete, ligne)))
```

- `csv.writer(f, delimiter=";")` puis `.writerow([...])` / `.writerows([...])` : ajoute les guillemets si besoin.
- `csv.DictReader(f)` : clés = première ligne (ou `fieldnames=[...]`). `csv.DictWriter(f, fieldnames=[...])`, `.writeheader()`, `.writerow({...})`.
- Toutes les valeurs lues sont des **textes** : `int(...)`, `float(v.replace(",", "."))`.
- À la main : `if not ligne.strip(): continue`, puis `nom, *notes = ligne.strip().split(";")` (nombre de colonnes libre).
- Colonnes à partir des lignes : `zip(*lignes)`. Tri décroissant puis alphabétique : `key=lambda x: (-x[1], x[0])`.
- Dialecte : `delimiter`, `quotechar` ; `csv.register_dialect(nom, Classe)` ; `csv.Sniffer().sniff(f.read(1024))` puis `f.seek(0)`.

## JSON

| Fonction | De → vers |
|---|---|
| `json.dump(donnees, f)` | Python → **fichier** |
| `json.load(f)` | fichier → Python |
| `json.dumps(donnees)` | Python → **chaîne** (`s` = *string*) |
| `json.loads(texte)` | chaîne → Python |

| JSON | Python |
|---|---|
| `{...}`, `[...]`, `"..."` | `dict`, `list`, `str` |
| nombre | `int`, `float` |
| `true` / `false` / `null` | `True` / `False` / `None` |

- Fichier lisible avec accents : `json.dump(donnees, f, indent=2, ensure_ascii=False)`.
- Fichier absent ou abîmé : `except (FileNotFoundError, json.JSONDecodeError): return defaut`.
- Compteur peut-être absent : `d.get(cle, 0) + 1`. Moyenne d'un dict : `sum(d.values()) / len(d) if d else None`.
- `max(liste, key=lambda j: j["score"], default=None)` pour une liste peut-être vide.
- Meilleur par catégorie : `>` garde le premier à égalité, `>=` le dernier.
- Date `"j-m-a"` : comparer le tuple `(int(a), int(m), int(j))`, ou `datetime.strptime(texte, "%d-%m-%Y")`, pas le texte.
- Forme inconnue : fonction récursive, 3 cas : `isinstance(x, dict)`, `isinstance(x, list)`, valeur simple. Chemin en paramètre : `f"{chemin}.{cle}" if chemin else str(cle)`.
- Suivre un chemin : `position[int(morceau)]` dans une liste, `position[morceau]` dans un dictionnaire.

## HTML

```python
from html.parser import HTMLParser

class Liens(HTMLParser):
    def __init__(self):
        super().__init__()
        self.liens = []

    def handle_starttag(self, balise, attributs):
        if balise == "a":
            self.liens.append(dict(attributs).get("href"))
```

- `lecteur.feed(page)` ; `handle_starttag(balise, attributs)`, `handle_endtag(balise)`, `handle_data(texte)`.
- Noms de balises et d'attributs mis en minuscules. Classes : `(dict(attributs).get("class") or "").split()`.
- Texte d'une balise : drapeau levé à l'ouverture, morceaux rangés dans `handle_data`, recollés à la fermeture (`" ".join("".join(morceaux).split())`).

## Dossiers

| Fonction | Donne |
|---|---|
| `os.listdir(d)` | noms du contenu **direct**, sans ordre |
| `os.path.join(d, nom)` | chemin complet |
| `os.path.isdir(c)`, `os.path.isfile(c)` | dossier ? fichier ? |
| `os.path.splitext(nom)[1].lower()` | extension (`".jpg"`, `""` si aucune) |
| `os.path.getsize(c)` | taille en octets |
| `os.makedirs(c, exist_ok=True)` | crée le dossier et ses parents |

```python
def plan(chemin, profondeur=0):
    for nom in sorted(os.listdir(chemin)):
        print(". " * profondeur + nom)
        complet = os.path.join(chemin, nom)
        if os.path.isdir(complet):
            plan(complet, profondeur + 1)
```

- Raccourcis : `os.walk(d)` → `(dossier, sous_dossiers, fichiers)` ; `Path(d).rglob("*.txt")`.

## Pièges

- Oublier `encoding="utf-8"` : accents cassés (`Ã©tÃ©`) ou `UnicodeDecodeError` selon l'ordinateur.
- `"w"` efface tout immédiatement ; pour compléter c'est `"a"`, pour ne jamais écraser `"x"`.
- `print(ligne)` double le `"\n"` ; enlever avec `rstrip("\n")`, jamais `ligne[:-1]` (dernière ligne parfois sans `\n`).
- `""` = fin du fichier, `"\n"` = ligne vide ; un deuxième `read()` renvoie `""`.
- `split(";")` coupe aussi dans une valeur entre guillemets : utiliser `csv`. Paramètre `delimiter`, pas `sep`.
- Sans `newline=""`, lignes vides en trop sous Windows avec `csv`.
- `islice(f, -1)` et `deque(f, maxlen=-1)` → `ValueError` : tester `n <= 0` avant.
- JSON : clés toujours en texte (`{1: ...}` → `{"1": ...}`), tuple → liste, `set` → `TypeError`, apostrophes → `JSONDecodeError`.
- Pas de `fopen`, `file.open` ni `json.parse` en Python ; `loads` prend une chaîne, `load` un fichier.
- `lignes[-n:]` avec `n = 0` donne **toute** la liste (`-0` vaut `0`).
- `"".split(";")` donne `[""]` : `colonnes[1]` → `IndexError` sur une ligne vide.
- Moyenne d'une liste vide → `ZeroDivisionError` : tester `if not liste` avant.
- `os.path.isdir(nom)` sans `join` répond `False` sans erreur : il cherche dans le dossier de lancement.
- JSON dont la racine est une liste : ne pas mettre de point devant le premier indice (`"0"`, pas `".0"`).
- Décalage d'une arborescence : le calculer avec la profondeur, pas avec des `if` étage par étage.
