# Partiel 1 : sujet A

> [!info] Comment utiliser ce sujet
> 1. **Lance le chrono avant de commencer** : durée conseillée **2 h** pour les 7 exercices, soit environ **15 minutes par exercice**.
> 2. Fais les exercices **dans l'ordre** : ils vont du plus simple (chaînes, dictionnaires) au plus long (classes, fichiers).
> 3. **Sans regarder ce cours ni les indices** pendant le chrono, comme le jour du partiel.
> 4. Bloqué plus de 5 minutes sur une fonction ? Passe à la suivante et reviens-y à la fin : chaque test réussi compte.
> 5. Quand le temps est écoulé, lis ce cours : il reprend chaque notion avec **d'autres exemples** que le sujet.

> [!tip] Conseils pour le jour J
> - Lis les exemples de l'énoncé **avant** d'écrire : ils disent exactement ce qu'il faut renvoyer (liste ? dictionnaire ? texte ?).
> - Une fonction doit **renvoyer** (`return`) son résultat, pas l'afficher avec `print`.
> - Pense aux cas limites : liste vide, texte vide, égalités, valeur `None`.
> - Essaie ton code avec le bloc `if __name__ == "__main__":` avant de lancer la vérification.

## 1. Chaînes, dictionnaires et ensembles

**Découper un texte en mots.** `texte.split()` **sans argument** coupe sur tous les espaces (un ou plusieurs, tabulations, retours à la ligne) et ne renvoie **jamais** de mot vide. Avec `split(" ")`, chaque espace en trop donne un mot vide `""`.

```python
phrase = "  il   pleut  "
print(phrase.split())     # ['il', 'pleut']
print(phrase.split(" "))  # ['', '', 'il', '', '', 'pleut', '', '']
```

**Compter avec un dictionnaire.** Le schéma à connaître par cœur : `compteur[cle] = compteur.get(cle, 0) + 1`. `get(cle, 0)` renvoie 0 si la clé n'existe pas encore, au lieu de lever une `KeyError`.

**Exemple résolu : compter les voyelles de « banane ».**

| Lettre | Avant | `get(lettre, 0) + 1` | Après |
|---|---|---|---|
| a | `{}` | 0 + 1 | `{'a': 1}` |
| a (2e) | `{'a': 1}` | 1 + 1 | `{'a': 2}` |
| e | `{'a': 2}` | 0 + 1 | `{'a': 2, 'e': 1}` |

```python
compteur = {}
for lettre in "banane":
    if lettre in "aeiouy":
        compteur[lettre] = compteur.get(lettre, 0) + 1
print(compteur)  # {'a': 2, 'e': 1}
```

**Départager des égalités.** « Le plus fréquent, et en cas d'égalité le premier dans l'ordre alphabétique » se fait en deux temps : trouver le maximum, puis garder le plus petit parmi ceux qui l'atteignent.

```python
ventes = {"pomme": 4, "kiwi": 7, "abricot": 7}
maximum = max(ventes.values())
print(min(fruit for fruit in ventes if ventes[fruit] == maximum))  # abricot
```

**Les ensembles** (`set`) enlèvent les doublons et savent comparer :

| Opération | Signe | `{1, 2, 3}` et `{2, 3, 4}` |
|---|---|---|
| dans les deux | `&` | `{2, 3}` |
| dans l'un ou l'autre | `\|` | `{1, 2, 3, 4}` |
| dans le premier seulement | `-` | `{1}` |
| dans **un seul** des deux | `^` | `{1, 4}` |

> [!warning] Piège
> Un ensemble n'a **pas d'ordre**. Si l'énoncé demande une liste triée, termine par `sorted(ensemble)`, qui renvoie une **liste**.

**À retenir :** `split()` sans argument, `get(cle, 0) + 1` pour compter, `&` `|` `-` `^` pour comparer, `sorted` pour obtenir une liste triée.

## 2. Compréhensions et fonctions utilitaires

**Liste en compréhension** : `[ce_que_je_mets for x in source if condition]`. **Dictionnaire** : `{cle: valeur for ... if ...}`. **Ensemble** : `{x for ...}`.

`zip(a, b)` avance dans deux listes **en même temps** et donne des couples ; `enumerate(liste, start=1)` donne des couples `(numéro, élément)` en commençant à 1.

**Exemple résolu : classer des joueurs par score décroissant, puis par nom.**

1. On forme les couples : `zip(["Eva", "Bob", "Ali"], [30, 45, 30])` donne `("Eva", 30)`, `("Bob", 45)`, `("Ali", 30)`.
2. La clé de tri est un **tuple** : Python compare d'abord le premier élément, puis le second en cas d'égalité. Pour un ordre **décroissant** sur un nombre, on trie sur son opposé : `(-score, nom)`.
3. Clés : Eva → `(-30, "Eva")`, Bob → `(-45, "Bob")`, Ali → `(-30, "Ali")`. Ordre croissant des clés : Bob, puis Ali (car `"Ali" < "Eva"`), puis Eva.

```python
noms = ["Eva", "Bob", "Ali"]
scores = [30, 45, 30]
tries = sorted(zip(noms, scores), key=lambda couple: (-couple[1], couple[0]))
for rang, (nom, score) in enumerate(tries, start=1):
    print(f"{rang}. {nom} : {score} pts")
print(noms)  # inchangée : sorted fabrique une nouvelle liste
```

> [!warning] Pièges
> - `liste.sort()` **modifie** la liste et renvoie `None` ; `sorted(liste)` renvoie une **nouvelle** liste. Si l'énoncé dit « sans modifier », c'est `sorted`.
> - `all([])` vaut `True` et `any([])` vaut `False` : une liste vide « vérifie » toujours `all`.
> - `min([])` et `max([])` lèvent une `ValueError` : teste la liste vide avant.
> - Arrondir : `round(x, 2)` pour un **nombre** ; `f"{x:.2f}"` pour un **texte** avec exactement 2 décimales (`f"{3.5:.2f}"` donne `"3.50"`).

**À retenir :** `sorted(..., key=lambda e: (critère1, critère2))`, le signe `-` pour décroissant, `zip` pour marcher dans deux listes, `enumerate(..., start=1)` pour numéroter.

## 3. Paramètres de fonctions

L'ordre des paramètres dans un `def` est toujours le même :

```text
def f(positionnels, valeurs_par_defaut=..., *args, nommes_seulement=..., **kwargs)
```

- `*args` ramasse **tous les arguments positionnels en trop** dans un **tuple** ;
- un paramètre placé **après** `*args` ne peut être donné **que par son nom** ;
- `**kwargs` ramasse les arguments nommés en trop dans un **dictionnaire** (dans l'ordre où ils ont été donnés).

```python
def commande(client, *plats, livraison=False, **options):
    print(client, plats, livraison, options)


commande("Lou", "pizza", "salade", livraison=True, sauce="piquante")
# Lou ('pizza', 'salade') True {'sauce': 'piquante'}
commande("Max")
# Max () False {}
```

**Déballer** : `f(*liste)` envoie chaque élément comme un argument positionnel, `f(**dico)` envoie chaque paire comme un argument nommé.

> [!warning] Le piège de la liste par défaut
> Une valeur par défaut est créée **une seule fois**, quand Python lit le `def`. Avec `def f(x, panier=[])`, tous les appels sans `panier` **partagent la même liste**, qui grossit d'appel en appel. La bonne écriture : `panier=None`, puis `if panier is None: panier = []` dans la fonction.

```python
def ajouter_mal(x, panier=[]):
    panier.append(x)
    return panier


def ajouter_bien(x, panier=None):
    if panier is None:
        panier = []
    panier.append(x)
    return panier


print(ajouter_mal(1), ajouter_mal(2))    # [1, 2] [1, 2] : la même liste !
print(ajouter_bien(1), ajouter_bien(2))  # [1] [2]
```

**À retenir :** positionnels, puis `*args`, puis nommés seulement, puis `**kwargs` ; jamais de liste ou de dictionnaire comme valeur par défaut, `None` à la place.

## 4. Décorateurs

Un décorateur est une fonction qui **reçoit une fonction** et **renvoie une nouvelle fonction** (le « wrapper ») qui l'entoure. `@deco` au-dessus d'un `def f` revient à écrire `f = deco(f)`.

```python
import functools


def double_resultat(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        return 2 * func(*args, **kwargs)
    return wrapper


@double_resultat
def aire(longueur, largeur=1):
    """Aire d'un rectangle."""
    return longueur * largeur


print(aire(3, largeur=4))  # 24
print(aire.__name__)       # aire (grâce à functools.wraps)
```

- `*args, **kwargs` dans le wrapper : le décorateur marche avec **n'importe quels** paramètres.
- `@functools.wraps(func)` recopie le nom et la documentation de `func` sur le wrapper.
- Pour garder une **mémoire** propre à chaque fonction décorée, accroche-la au wrapper : `wrapper.compteur = 0` avant `return wrapper`.

**Décorateur avec paramètres** : `@seuil(10)` appelle d'abord `seuil(10)`, qui doit **renvoyer un décorateur**. Il y a donc **trois** niveaux de `def`. Ce qui est vérifié au premier niveau (avant le `def decorateur`) l'est **dès la décoration**, avant tout appel.

```python
import functools


def multiplier_par(facteur):
    if facteur == 0:
        raise ValueError("facteur nul")

    def decorateur(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            return facteur * func(*args, **kwargs)
        return wrapper
    return decorateur


@multiplier_par(3)
def un():
    return 1


print(un())  # 3
```

> [!warning] Pièges
> - Oublier `return wrapper` (ou `return decorateur`) : la fonction décorée devient `None`.
> - Écrire `return wrapper()` : on renvoie un **résultat** au lieu de la fonction.
> - Une clé de dictionnaire doit être **hachable** : un tuple oui, une liste ou un dictionnaire non. `(args, tuple(sorted(kwargs.items())))` est hachable.

**À retenir :** deux niveaux (`deco` → `wrapper`), trois avec paramètres (`fabrique` → `deco` → `wrapper`), toujours `*args, **kwargs` et `functools.wraps`.

## 5. Générateurs

Une fonction qui contient `yield` est un **générateur** : l'appeler ne lance rien, elle renvoie un objet qu'on parcourt avec `for` ou `next`. À chaque `yield`, la fonction **se met en pause** et donne une valeur ; elle reprend juste après au `next` suivant.

**Exemple résolu : les multiples de 3 inférieurs à 10.**

```python
def multiples_de_trois(limite):
    n = 0
    while n < limite:
        yield n
        n += 3


gen = multiples_de_trois(10)
print(next(gen))  # 0 : la fonction s'arrête au premier yield
print(next(gen))  # 3 : elle reprend après le yield, n vaut 3
print(list(gen))  # [6, 9] : le reste
```

Un générateur est **paresseux** : il ne calcule que ce qu'on lui demande. C'est ce qui permet de lire un énorme fichier ligne par ligne, ou de parcourir une suite sans fin.

> [!warning] Pièges
> - `list(iterable)` au début d'un générateur lit **tout** d'un coup : c'est interdit quand l'énoncé demande de lire « au fur et à mesure » (et impossible sur une source sans fin).
> - Quand on remet une liste à zéro après un `yield paquet`, il faut une **nouvelle** liste (`paquet = []`), pas `paquet.clear()` : sinon la liste déjà donnée est vidée aussi.
> - Pour marquer « plus rien », n'utilise pas `None` (ça peut être une vraie valeur) : crée un objet unique `fin = object()` et compare avec `is`.

```python
import itertools

fin = object()
for a, b in itertools.zip_longest("ab", [None, 2, 3], fillvalue=fin):
    print(a is fin, b is fin)
```

**À retenir :** `yield` met en pause ; ne transforme jamais l'entrée en liste si on te demande de la lire au fur et à mesure ; `object()` comme marqueur de fin.

## 6. Classes, propriétés et héritage

**Propriété avec vérification.** `@property` fait d'une méthode un attribut en lecture ; `@nom.setter` contrôle l'écriture. Dans `__init__`, écrire `self.nom = valeur` (sans `_`) **passe par le setter** : la vérification marche aussi à la création.

```python
class Thermostat:
    def __init__(self, consigne):
        self.consigne = consigne

    @property
    def consigne(self):
        return self._consigne

    @consigne.setter
    def consigne(self, valeur):
        if not 5 <= valeur <= 30:
            raise ValueError("consigne entre 5 et 30 °C")
        self._consigne = valeur


t = Thermostat(19)
try:
    t.consigne = 45
except ValueError as e:
    print("refusé :", e)
print(t.consigne)  # 19 : l'ancienne valeur est gardée
```

**Héritage.** `class Fille(Mere):` récupère toutes les méthodes de `Mere`. On **redéfinit** une méthode pour changer son comportement, et `super().methode(...)` appelle la version de la mère.

**Exemple résolu : pourquoi `__str__` doit appeler une méthode et pas lire l'attribut.**

```python
class Billet:
    def __init__(self, prix):
        self.prix = prix

    def a_payer(self):
        return self.prix

    def __str__(self):
        return f"{self.a_payer():.2f} €"


class BilletEtudiant(Billet):
    def a_payer(self):
        return self.prix / 2

    def __str__(self):
        return super().__str__() + " (tarif étudiant)"


print(Billet(12))          # 12.00 €
print(BilletEtudiant(12))  # 6.00 € (tarif étudiant)
```

1. `str(BilletEtudiant(12))` appelle le `__str__` de la fille.
2. Celui-ci appelle `super().__str__()`, la version de `Billet`.
3. Dans cette version, `self.a_payer()` appelle la méthode de **l'objet réel**, donc celle de `BilletEtudiant` : 6.0.
4. Si `Billet.__str__` avait lu `self.prix`, il aurait affiché 12.00 : le tarif étudiant aurait été oublié.

**Surcharge d'opérateurs** : `__eq__` (`==`), `__lt__` (`<`, utilisé par `sorted`), `__add__` (`+`), `__len__` (`len`), `__iter__` (`for`), `__str__` (`print`), `__repr__` (affichage dans une liste ou la console).

> [!warning] Pièges
> - `__add__` doit renvoyer un **nouvel** objet, sans modifier `self` ni l'autre.
> - Dans `__eq__`, vérifie d'abord `isinstance(autre, MaClasse)` : comparer à un texte doit renvoyer `False`, pas planter.
> - Une méthode qui permet d'enchaîner (`panier.ajouter(a).ajouter(b)`) finit par `return self`.
> - `f"{nom!r}"` ajoute les guillemets d'un texte : pratique pour `__repr__`.

**À retenir :** setter appelé depuis `__init__`, `super()` pour réutiliser la mère, les méthodes spéciales pour que tes objets marchent avec `==`, `+`, `len`, `for`, `print`.

## 7. Fichiers CSV et JSON

- Toujours `with open(chemin, ..., encoding="utf-8") as f:` : le fichier est fermé tout seul et les accents sont bien lus.
- Pour le module `csv`, ajoute `newline=""` à l'ouverture (lecture **et** écriture).
- `csv.DictReader(f)` lit la première ligne comme titres et donne un dictionnaire par ligne. **Toutes les valeurs sont des textes** : convertis avec `int(...)` et `float(...)`. Les lignes vides sont sautées, les champs entre guillemets peuvent contenir le séparateur.
- `json.dump(donnees, f, indent=2, ensure_ascii=False)` écrit un JSON lisible, accents compris ; `json.load(f)` le relit. `None` devient `null`, `True` devient `true`.

**Exemple résolu : total des dépenses par catégorie.**

```python
import csv
import json

with open("depenses.csv", "w", encoding="utf-8", newline="") as f:
    f.write("categorie,montant\nloisirs,12.5\ncourses,30.1\nloisirs,7.45\n")

totaux = {}
with open("depenses.csv", encoding="utf-8", newline="") as f:
    for ligne in csv.DictReader(f):
        montant = float(ligne["montant"])
        totaux[ligne["categorie"]] = totaux.get(ligne["categorie"], 0) + montant

totaux = {categorie: round(total, 2) for categorie, total in totaux.items()}
with open("depenses.json", "w", encoding="utf-8") as f:
    json.dump(totaux, f, indent=2, ensure_ascii=False)

print(totaux)  # {'loisirs': 19.95, 'courses': 30.1}
```

1. `ligne["montant"]` vaut le **texte** `"12.5"` : sans `float`, `0 + "12.5"` planterait.
2. On additionne **sans arrondir**, puis on arrondit chaque total **à la fin** : arrondir à chaque étape cumule les erreurs.
3. `round(..., 2)` règle les restes du calcul en virgule flottante (`12.5 + 7.45` vaut `19.95` à un poil près).

> [!warning] Pièges
> - Oublier `encoding="utf-8"` : sous Windows, « café » peut devenir « cafÃ© ».
> - `max(dico, key=dico.get)` sur un dictionnaire vide lève une `ValueError` : teste d'abord `if dico`.
> - En cas d'égalité, `max` garde le **premier** maximum rencontré.

**À retenir :** `with open(..., encoding="utf-8", newline="")` pour le CSV, convertir les textes lus, arrondir à la fin, `json.dump(..., indent=2, ensure_ascii=False)`.
