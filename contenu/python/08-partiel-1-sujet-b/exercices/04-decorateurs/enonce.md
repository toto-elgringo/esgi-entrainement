Écris deux décorateurs. La fonction décorée doit garder son **nom** (`__name__`) et accepter **n'importe quels** paramètres.

**1. `journaliser(func)`** : chaque appel de la fonction décorée ajoute une ligne dans la liste `journal`, attribut de la fonction décorée (une liste **par** fonction décorée) :

- si l'appel réussit : `"nom(arguments) -> résultat"` ;
- si l'appel lève une exception : `"nom(arguments) a levé NomDeLException"`, puis l'exception est **relancée** (elle n'est pas avalée).

Les arguments positionnels sont écrits avec `repr` (les textes ont donc leurs guillemets), puis les arguments nommés sous la forme `cle=repr(valeur)`, le tout séparé par `", "`. Le résultat est aussi écrit avec `repr`.

```python
@journaliser
def addition(a, b=0):
    return a + b

addition(1, 2)
addition(3, b=4)

@journaliser
def saluer(nom):
    return "Salut " + nom

saluer("Ada")

@journaliser
def diviser(a, b):
    return a / b

diviser(1, 0)        # ZeroDivisionError, comme sans le décorateur

addition.journal     # ['addition(1, 2) -> 3', 'addition(3, b=4) -> 7']
saluer.journal       # ["saluer('Ada') -> 'Salut Ada'"]
diviser.journal      # ['diviser(1, 0) a levé ZeroDivisionError']
```

**2. `reessayer(fois)`** : un décorateur **avec paramètre** (`fois` vaut au moins 1). Si la fonction décorée lève une exception, elle est rappelée, jusqu'à `fois` essais **au total**. Dès qu'un essai réussit, son résultat est renvoyé. Si les `fois` essais échouent, la **dernière exception** est relancée (avec son vrai type).

```python
essais = []

@reessayer(3)
def connexion():
    essais.append(1)
    if len(essais) < 3:
        raise ConnectionError("serveur occupé")
    return "connecté"

connexion()     # 'connecté', au 3e essai
```
