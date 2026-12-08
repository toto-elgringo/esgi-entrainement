# Partiel 1 : sujet B

> [!info] Comment utiliser ce sujet
> 1. **Lance le chrono avant de commencer** : durée conseillée **2 h** pour les 7 exercices, soit environ **15 minutes par exercice**.
> 2. Fais les exercices **dans l'ordre** : ils vont du plus simple (chaînes) au plus long (classes, fichiers).
> 3. **Sans regarder ce cours ni les indices** pendant le chrono, comme le jour du partiel.
> 4. Bloqué plus de 5 minutes sur une fonction ? Passe à la suivante et reviens-y à la fin : chaque test réussi compte.
> 5. Quand le temps est écoulé, lis ce cours : il reprend chaque notion avec **d'autres exemples** que le sujet.

> [!tip] Conseils pour le jour J
> - Lis les exemples de l'énoncé **avant** d'écrire : ils disent exactement ce qu'il faut renvoyer, au caractère près pour les textes.
> - Une fonction doit **renvoyer** (`return`) son résultat, pas l'afficher avec `print`.
> - Pense aux cas limites : vide, une seule valeur, égalités, `None`, dernière ligne d'un fichier.
> - Essaie ton code avec le bloc `if __name__ == "__main__":` avant de lancer la vérification.

## 1. Chaînes et f-strings

**Les méthodes utiles** (elles renvoient toujours une **nouvelle** chaîne, la chaîne de départ ne change jamais) :

| Méthode | Exemple | Résultat |
|---|---|---|
| `strip()` | `"  bon  ".strip()` | `"bon"` (espaces des deux côtés) |
| `rstrip("\n")` | `"fin  \n".rstrip("\n")` | `"fin  "` (seulement les `\n` de droite) |
| `capitalize()` | `"pARIS".capitalize()` | `"Paris"` |
| `title()` | `"l'été".title()` | `"L'Été"` (attention : majuscule après l'apostrophe) |
| `replace(a, b)` | `"1 000".replace(" ", "")` | `"1000"` |
| `isdigit()` | `"2026".isdigit()` | `True` (et `"".isdigit()` vaut `False`) |
| `isalpha()` | `"été".isalpha()` | `True` (les accents sont des lettres) |
| `isspace()` | `"\t\n".isspace()` | `True` |

**Le format dans une f-string** : `{valeur:remplissage alignement largeur .décimales type}`.

| Écriture | Résultat | Sens |
|---|---|---|
| `f"[{'ok':<6}]"` | `[ok    ]` | calé à gauche sur 6 |
| `f"[{'ok':>6}]"` | `[    ok]` | calé à droite sur 6 |
| `f"[{'ok':^6}]"` | `[  ok  ]` | centré sur 6 |
| `f"[{3.14159:>8.2f}]"` | `[    3.14]` | 2 décimales, à droite sur 8 |
| `f"[{7:03d}]"` | `[007]` | entier sur 3 chiffres, complété par des 0 |

**Exemple résolu : un ticket de caisse aligné.**

```python
def ligne_ticket(produit, prix):
    return f"{produit[:10]:.<10}{prix:>7.2f} €"


print(ligne_ticket("Pain", 1.3))
print(ligne_ticket("Confiture extra", 4.75))
```

1. `produit[:10]` coupe le nom à 10 caractères (une largeur ne coupe **jamais** : elle ne fait que compléter).
2. `:.<10` cale à gauche sur 10 en remplissant avec des points.
3. `:>7.2f` écrit le prix avec 2 décimales, calé à droite sur 7.

> [!warning] Pièges
> - `f"{x:.2f}"` donne un **texte** ; `round(x, 2)` donne un **nombre** (`round(3.5, 2)` affiche `3.5`, pas `3.50`).
> - Avant Python 3.12, une f-string ne peut pas contenir de `\` dans les accolades : calcule la valeur dans une variable avant.
> - Découper en morceaux de 4 : `[texte[i:i + 4] for i in range(0, len(texte), 4)]`.

**À retenir :** `<` `>` `^` pour aligner, `.2f` pour les décimales, `[:n]` pour couper, les méthodes renvoient une nouvelle chaîne.

## 2. Dictionnaires, ensembles, compréhensions

**Regrouper** des éléments par une clé est un grand classique. Deux écritures possibles :

```python
livres = [("Dune", "SF"), ("Emma", "Roman"), ("Fondation", "SF")]

par_genre = {}
for titre, genre in livres:
    par_genre.setdefault(genre, []).append(titre)
print(par_genre)

genres = {genre for _, genre in livres}
print({genre: sorted(t for t, g in livres if g == genre) for genre in genres})
```

`setdefault(cle, [])` renvoie la liste de la clé, en la créant vide si elle n'existe pas encore.

**Trier sur plusieurs critères** avec un tuple comme clé : `sorted(eleves, key=lambda e: (-e["points"], e["nom"]))` range par points **décroissants** (grâce au `-`), puis par nom croissant en cas d'égalité.

**`any` et `all`** prennent un itérable de vrais / faux :

| Écriture | Vrai si… | Sur une liste vide |
|---|---|---|
| `all(n >= 10 for n in notes)` | **toutes** les notes sont >= 10 | `True` |
| `any(n < 5 for n in notes)` | **au moins une** note est < 5 | `False` |

**Exemple résolu : « a réussi toutes ses épreuves » avec des épreuves vides.**

1. Lou a `[12, 15]` : `all` teste 12 >= 10 (vrai), 15 >= 10 (vrai) : `True`.
2. Sam a `[]` : `all` n'a rien à tester, donc rien de faux : `True`. Sam « réussirait » sans avoir passé d'épreuve !
3. On ajoute la condition « au moins une note » : `notes and all(...)`. Une liste vide est fausse, donc Sam est écarté.

```python
eleves = {"Lou": [12, 15], "Sam": [], "Noé": [8, 14]}
print([nom for nom, notes in eleves.items() if notes and all(n >= 10 for n in notes)])  # ['Lou']
print({nom for nom, notes in eleves.items() if any(n < 10 for n in notes)})             # {'Noé'}
```

> [!warning] Pièges
> - Une moyenne sur une liste vide divise par zéro : `sum(n) / len(n) if n else 0.0`.
> - `liste.sort()` modifie la liste reçue ; `sorted(liste)` en fait une nouvelle.
> - Un ensemble s'écrit `{x for ...}`, un dictionnaire `{cle: valeur for ...}`. Et `{}` tout seul est un dictionnaire vide : l'ensemble vide s'écrit `set()`.

**À retenir :** `setdefault` ou une compréhension pour regrouper, `(-critère, nom)` pour trier, `all([])` vaut `True` : ajoute « et pas vide ».

## 3. Paramètres de fonctions et fonctions renvoyées

**Ordre des paramètres** : positionnels, valeurs par défaut, `*args` (tuple), paramètres **nommés seulement**, `**kwargs` (dictionnaire, dans l'ordre où les arguments ont été donnés).

```python
def badge(nom, *roles, majuscules=False, **infos):
    texte = nom.upper() if majuscules else nom
    details = " ".join(f"{cle}:{valeur}" for cle, valeur in infos.items())
    return f"{texte} {list(roles)} {details}".strip()


print(badge("Ana", "admin", "dev", equipe="web", etage=3))
print(badge("Ana", majuscules=True))
notes = ["lecture", "écriture"]
print(badge("Kai", *notes))
```

**Une fonction peut renvoyer une fonction.** La fonction intérieure « se souvient » des variables de la fonction extérieure (on parle de **fermeture**).

**Exemple résolu : appliquer des remises en chaîne.**

```python
def enchainer(*operations):
    def appliquer(valeur):
        for operation in operations:
            valeur = operation(valeur)
        return valeur
    return appliquer


prix_final = enchainer(lambda p: p * 0.9, lambda p: p - 5, round)
print(prix_final(100))  # 85
```

1. `enchainer(...)` ne calcule rien : il renvoie la fonction `appliquer`, qui garde le tuple `operations`.
2. `prix_final(100)` : 100 × 0.9 = 90.0, puis 90.0 − 5 = 85.0, puis `round` donne 85.
3. Dans l'autre ordre (− 5 puis × 0.9), on obtiendrait 85.5 puis 86 (`round` arrondit au pair le plus proche quand on est pile au milieu) : **l'ordre compte**.

> [!warning] Pièges
> - `return appliquer` renvoie la fonction ; `return appliquer()` l'appellerait (et planterait, faute d'argument).
> - Sans `*` devant, `badge("Kai", notes)` enverrait **une seule** liste comme rôle ; `*notes` envoie chaque élément.
> - Un dictionnaire `**kwargs` n'est **pas** trié : il garde l'ordre d'appel. Ne trie que si l'énoncé le demande.

**À retenir :** `*args` et `**kwargs` ramassent, `*` et `**` à l'appel déballent ; une fonction intérieure renvoyée garde ses variables.

## 4. Décorateurs (avec gestion d'erreurs)

Un décorateur reçoit `func` et renvoie un `wrapper(*args, **kwargs)` qui appelle `func`. Avec paramètres, il y a un niveau de plus. `@functools.wraps(func)` garde le nom de la fonction.

**Laisser passer une exception après l'avoir notée** : dans un `except`, l'instruction `raise` **seule** relance l'exception en cours, avec son vrai type.

```python
import functools


def signaler_erreurs(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        try:
            return func(*args, **kwargs)
        except Exception as erreur:
            wrapper.erreurs.append(type(erreur).__name__)
            raise
    wrapper.erreurs = []
    return wrapper


@signaler_erreurs
def convertir(texte):
    return int(texte)


for essai in ("12", "douze"):
    try:
        print(convertir(essai))
    except ValueError:
        print("conversion impossible")
print(convertir.erreurs)  # ['ValueError']
```

**Écrire un appel comme dans le code** : `repr` ajoute les guillemets aux textes. `repr("Ada")` vaut `"'Ada'"`, `repr(3)` vaut `"3"`. Dans une f-string, `{valeur!r}` fait pareil.

```python
args = ("Ada", 3)
kwargs = {"ville": "Lyon"}
morceaux = [repr(a) for a in args] + [f"{cle}={valeur!r}" for cle, valeur in kwargs.items()]
print(f"inscrire({', '.join(morceaux)})")  # inscrire('Ada', 3, ville='Lyon')
```

**Exemple résolu : « au plus N essais ».** Avec `for essai in range(n):` et un `try` qui fait `return` en cas de réussite :

1. Essai 0 échoue : on est dans `except`, ce n'est pas le dernier essai, la boucle continue.
2. Essai 1 réussit : `return` sort tout de suite de la fonction, avec le résultat.
3. Si tous échouent, au dernier tour (`essai == n - 1`), on fait `raise` : l'appelant reçoit la vraie exception.

> [!warning] Pièges
> - `except: pass` sans relancer **avale** l'erreur : la fonction renvoie `None` sans prévenir.
> - Le compteur ou la liste attachés au wrapper (`wrapper.erreurs = []`) se créent **une fois par fonction décorée**, après le `def wrapper`, pas dedans.
> - `raise erreur` marche aussi, mais `raise` seul est plus simple et garde toute la trace.

**À retenir :** `try` / `except Exception as e` / `raise` pour noter puis relancer, `repr` pour écrire des arguments, `range(n)` + `return` pour retenter.

## 5. Générateurs

`yield` met la fonction en pause et donne une valeur. Un générateur peut être **sans fin** (`while True:`) : c'est celui qui le parcourt qui décide quand s'arrêter, par exemple avec `itertools.islice(gen, 5)` (les 5 premiers) ou `next(gen)`.

```python
import itertools


def puissances_de_deux():
    valeur = 1
    while True:
        yield valeur
        valeur *= 2


print(list(itertools.islice(puissances_de_deux(), 6)))  # [1, 2, 4, 8, 16, 32]
```

**Lire le premier élément à part** : `iter(iterable)` donne un itérateur ; `next(iterateur)` lit l'élément suivant et lève `StopIteration` s'il n'y en a plus. Une boucle `for` sur le **même** itérateur continue là où `next` s'est arrêté.

**Exemple résolu : les rapports entre éléments voisins.**

```python
def rapports(iterable):
    iterateur = iter(iterable)
    try:
        precedent = next(iterateur)
    except StopIteration:
        return
    for valeur in iterateur:
        yield valeur / precedent
        precedent = valeur


print(list(rapports([2, 6, 3])))  # [3.0, 0.5]
print(list(rapports([])))         # []
```

1. `next` lit 2 : `precedent = 2`.
2. La boucle lit 6 : donne 6 / 2 = 3.0, puis `precedent = 6`.
3. La boucle lit 3 : donne 3 / 6 = 0.5. Plus rien : le générateur s'arrête.
4. Avec une liste vide, `next` lève `StopIteration` : `return` arrête proprement le générateur.

> [!warning] Pièges
> - Ne mets pas `precedent = None` comme valeur de départ « rien vu encore » : si le premier élément vaut `None`, il serait pris pour un doublon. Utilise `rien = object()` et compare avec `is`.
> - Ne transforme pas l'itérable en liste : un générateur doit pouvoir lire une source sans fin.

**À retenir :** `while True` + `yield` pour une suite sans fin, `iter` + `next` dans un `try` pour lire le premier élément à part, `object()` comme marqueur.

## 6. Classes, propriétés et héritage

**Propriété en lecture seule** : un `@property` **sans** setter se lit comme un attribut, mais l'écrire lève une `AttributeError`. Parfait pour une valeur **calculée**.

```python
class Trajet:
    def __init__(self, minutes):
        self.minutes = minutes

    @property
    def minutes(self):
        return self._minutes

    @minutes.setter
    def minutes(self, valeur):
        if not isinstance(valeur, int) or valeur <= 0:
            raise ValueError("un nombre entier de minutes positif")
        self._minutes = valeur

    @property
    def horaire(self):
        return f"{self.minutes // 60}h{self.minutes % 60:02d}"


t = Trajet(95)
print(t.horaire)  # 1h35
try:
    t.horaire = "2h00"
except AttributeError:
    print("horaire est calculé : on ne peut pas l'écrire")
```

**Faire de sa classe un « conteneur »** : `__len__` (pour `len`), `__getitem__` (pour `obj[0]`, `obj[-1]`), `__contains__` (pour `in`), `__iter__` (pour `for`). Le plus simple : s'appuyer sur une liste interne.

**Héritage avec `super()`** : la fille ajoute une règle, puis laisse la mère faire le reste.

**Exemple résolu : un sac à dos avec un poids maximum.**

```python
class Sac:
    def __init__(self):
        self.objets = []

    def ajouter(self, objet, poids):
        self.objets.append((objet, poids))

    @property
    def poids(self):
        return sum(p for _, p in self.objets)


class SacLimite(Sac):
    def __init__(self, maximum):
        super().__init__()
        self.maximum = maximum

    def ajouter(self, objet, poids):
        if self.poids + poids > self.maximum:
            raise ValueError("trop lourd")
        super().ajouter(objet, poids)


sac = SacLimite(10)
sac.ajouter("gourde", 2)
sac.ajouter("tente", 8)
try:
    sac.ajouter("livre", 1)
except ValueError:
    print("refusé, poids actuel :", sac.poids)  # 10
```

1. `SacLimite(10)` : `super().__init__()` crée la liste `objets`, puis on garde le maximum.
2. Gourde : 0 + 2 <= 10, la mère l'ajoute. Tente : 2 + 8 = 10 <= 10, ajoutée (pile la limite).
3. Livre : 10 + 1 > 10 : `ValueError`, et `super().ajouter` n'est jamais appelé, donc rien n'est ajouté.

> [!warning] Pièges
> - Oublier `super().__init__(...)` dans la fille : les attributs de la mère n'existent pas.
> - Définir `__eq__` sert aussi à `in` et à `list.index` : deux objets « égaux » au sens de ton `__eq__` sont considérés comme le même.
> - `__lt__` suffit pour que `sorted` sache ranger tes objets.

**À retenir :** propriété sans setter = lecture seule, méthodes spéciales pour `len` / `[]` / `in` / `for`, la fille vérifie puis appelle `super()`.

## 7. Fichiers texte, CSV et JSON

**Lire un fichier ligne par ligne et numéroter.** `for ligne in f:` lit une ligne à la fois ; chaque ligne garde son `\n` final, **sauf peut-être la dernière**. `enumerate(f, start=1)` donne le numéro de chaque ligne en commençant à 1, sans `readlines()` ni `range(len(...))`.

**Exemple résolu : copier les lignes non vides d'une recette en gardant leur numéro.**

```python
with open("recette.txt", "w", encoding="utf-8") as f:
    f.write("Œufs\n\nFarine  \nLait")

with open("recette.txt", encoding="utf-8") as entree, open("copie.txt", "w", encoding="utf-8") as sortie:
    for numero, ligne in enumerate(entree, start=1):
        texte = ligne.rstrip("\n")
        if texte.strip():
            sortie.write(f"{numero} > {texte}\n")

with open("copie.txt", encoding="utf-8") as f:
    print(repr(f.read()))  # '1 > Œufs\n3 > Farine  \n4 > Lait\n'
```

| Ligne lue | `rstrip("\n")` | Écrit |
|---|---|---|
| `"Œufs\n"` (ligne 1) | `"Œufs"` | `"1 > Œufs\n"` |
| `"\n"` (ligne 2) | `""` | rien (ligne vide), mais le numéro 2 est consommé |
| `"Farine  \n"` (ligne 3) | `"Farine  "` (espaces gardés) | `"3 > Farine  \n"` |
| `"Lait"` (ligne 4, **sans** `\n`) | `"Lait"` | `"4 > Lait\n"` (on ajoute le `\n` nous-mêmes) |

Pourquoi ça marche à tous les coups : on **enlève** le `\n` s'il y en a un, puis on en **remet** un. La dernière ligne, qui n'en avait pas, est traitée comme les autres.

> [!warning] Pièges sur les fins de ligne
> - `print(ligne)` ajoute un `\n` à une ligne qui en a déjà un : on obtient des lignes vides en trop. Enlève-le avant, ou utilise `print(ligne, end="")`.
> - `strip()` enlève **aussi** les espaces de début et de fin ; si l'énoncé dit « telle quelle », utilise `rstrip("\n")`.
> - `ligne[:-1]` pour enlever le `\n` coupe la dernière lettre de la dernière ligne quand elle n'a pas de `\n`.
> - Toujours `encoding="utf-8"` à l'ouverture, en lecture comme en écriture, sinon les accents sont abîmés sous Windows.

**Découper une ligne en champs** : `ligne.strip().split(maxsplit=2)` coupe au plus 2 fois ; le dernier morceau garde ses espaces intérieurs (`"a b c d e".split(maxsplit=2)` donne `['a', 'b', 'c d e']`).

**Écrire un CSV** : `open(chemin, "w", encoding="utf-8", newline="")`, puis `csv.writer(f, delimiter=";")`, `writerow([...])` pour une ligne et `writerows(liste_de_lignes)` pour plusieurs. Le module met tout seul des guillemets autour d'un champ qui contient le séparateur.

```python
import csv

with open("contacts.csv", "w", encoding="utf-8", newline="") as f:
    ecrivain = csv.writer(f, delimiter=";")
    ecrivain.writerow(["nom", "note"])
    ecrivain.writerows([["Léa", "très bien; motivée"], ["Max", "absent"]])

with open("contacts.csv", encoding="utf-8") as f:
    print(f.read())
```

**Écrire un JSON** : `json.dump(donnees, f, indent=2, ensure_ascii=False)` ; `None` devient `null`.

**À retenir :** `enumerate(f, start=1)` pour numéroter, `rstrip("\n")` puis `"\n"` ajouté à chaque ligne écrite, `encoding="utf-8"` partout, `newline=""` pour le CSV.
