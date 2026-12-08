Écris deux décorateurs. La fonction décorée doit garder son **nom** (`__name__`) et sa **documentation** (`__doc__`), et accepter **n'importe quels** paramètres.

**1. `memoriser(func)`** : la fonction décorée garde ses résultats en mémoire. Si on la rappelle avec **exactement les mêmes arguments** (positionnels et nommés), elle renvoie le résultat gardé **sans rappeler** `func`. Les résultats sont rangés dans un dictionnaire, attribut `cache` de la fonction décorée (le format des clés est libre).

```python
@memoriser
def carre(x):
    print("calcul de", x)
    return x * x

carre(3)          # affiche « calcul de 3 », renvoie 9
carre(3)          # n'affiche rien, renvoie 9
carre(4)          # affiche « calcul de 4 », renvoie 16
len(carre.cache)  # 2
```

Un appel récursif passe lui aussi par la mémoire : avec `@memoriser`, `fib(25)` (Fibonacci récursif) ne calcule chaque `fib(k)` **qu'une seule fois**.

**2. `bornes(minimum, maximum)`** : un décorateur **avec paramètres**. Le résultat de la fonction décorée est ramené dans l'intervalle `[minimum, maximum]` : plus petit que `minimum`, il devient `minimum` ; plus grand que `maximum`, il devient `maximum`. Si `minimum > maximum`, `bornes` lève une `ValueError` **dès la décoration** (avant le moindre appel).

```python
@bornes(0, 20)
def note_finale(note, bonus=0):
    return note + bonus

note_finale(15)            # 15
note_finale(18, bonus=4)   # 20
note_finale(-2)            # 0

bornes(5, 1)               # ValueError
```
