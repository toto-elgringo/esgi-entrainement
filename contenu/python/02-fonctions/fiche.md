# Fonctions avancées

## Définitions

- **Passage par référence** : la fonction reçoit l'objet lui-même. **Modifier** (`l.append`, `l[i] = ...`, `d[k] = ...`) se voit dehors ; **réaffecter** (`n = ...`) reste local.
- **Annotation** : `-> str` ou `x: int`, pour le lecteur seulement (rien n'est vérifié).
- **Fonction interne** : définie dans une autre, elle lit ses variables ; pour les réaffecter : `nonlocal x`.
- **Closure** : fonction interne renvoyée, qui garde les variables de sa fabrique. Chaque appel de la fabrique crée une mémoire neuve.
- **Décorateur** : reçoit une fonction, renvoie une enveloppe (`wrapper`). `@d` sur `def f` = `f = d(f)`.
- **Générateur** : fonction avec `yield` ; l'appeler ne lance rien, chaque `next` avance jusqu'au `yield` suivant, puis `StopIteration`. Ne sert qu'**une fois**.
- **Récursive** : cas de base + appel sur un problème plus petit (au-delà d'environ 1000 niveaux : `RecursionError`).

## Paramètres

```python
def foo(a, b=4, *args, c="toto", **kwargs):
    ...

foo(1, c="fin")
foo(*[1, 2, 3], **{"c": "x"})
def chercher(texte, motif, *, ignorer_casse=False): ...
```

| Règle | Détail |
|---|---|
| Ordre à l'appel | position d'abord, mot-clé ensuite (`foo(a=1, 2)` → `SyntaxError`) |
| Défaut | écrit avec `=` (pas `:`), placé après les paramètres sans défaut |
| `*args` | tuple des arguments par position en trop |
| `**kwargs` | dict des mots-clés inconnus, dans l'ordre de l'appel |
| Après `*` ou `*args` | paramètre donné **seulement** par mot-clé |
| Dans un appel | `*liste` et `**dict` **déballent** |

- Défaut modifiable : `def f(x, l=None):` puis `if l is None: l = []` (pas `if not l`).
- `return a, b` renvoie un tuple ; `q, r = divmod(a, b)`. `-10 % 1440` vaut `1430`.
- Égalité dans une recherche du meilleur : `<` strict garde le **premier**, `<=` le dernier.

## Fonctions comme valeurs

```python
est_pair = lambda n: n % 2 == 0
sorted(mots, key=lambda m: len(m))
ACTIONS = {"double": doubler, "carre": lambda n: n * n}
ACTIONS["carre"](7)
x = func(x)
```

- `f` = la fonction, `f(x)` = son résultat : on passe `int`, pas `int()`.
- `lambda` : une seule expression. Ne pas appeler ses variables `sum`, `max`, `list`, `map`, `input`, `pow`.

## Décorateurs

```python
import functools

def decor(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        res = func(*args, **kwargs)
        return res
    return wrapper
```

```python
def repeter(n):
    def inner_decor(func):
        def wrapper(*args, **kwargs):
            return [func(*args, **kwargs) for _ in range(n)]
        return wrapper
    return inner_decor
```

- Avec paramètre : `@d(reglage)` = `f = d(reglage)(f)` (trois couches, chacune renvoie la suivante sans l'appeler).
- Attribut : `wrapper.appels = 0` après le `def wrapper`, puis `wrapper.appels += 1` dedans (pas de `nonlocal`).
- État dans `inner_decor` (`numero = 0`) + `nonlocal` dans le wrapper : un compteur par fonction décorée.
- Cache : `if args not in cache: cache[args] = func(*args)` puis `return cache[args]` (clé hachable : tuple oui, liste non).
- `from functools import lru_cache` puis `@lru_cache(maxsize=None)` ; `f.cache_info()`.
- Empilés : le plus **bas** agit en premier, le plus haut en dernier.
- Vérifier les arguments : parcourir `args` **et** `kwargs.values()`.

## Générateurs

```python
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b
```

- `next(g)`, `next(it, defaut)` (pas de `StopIteration`), `it = iter(x)`, `list(g)` (fini seulement).
- `yield from autre` = `for x in autre: yield x` (générateurs récursifs, enchaînement).
- Variables gardées entre deux `yield` : `set` pour « déjà vu », variable pour « le précédent », `deque(maxlen=n)` pour « les n derniers ».
- Vérifier dès l'appel : fonction normale qui vérifie puis `return _gen(n)`.

| `itertools` | Fournit |
|---|---|
| `count(d)`, `cycle(it)` | d, d+1… sans fin / en boucle |
| `islice(it, n)`, `chain(a, b)` | n premiers / a puis b |
| `accumulate(it)` | sommes cumulées |
| `product(it, repeat=k)`, `combinations(it, k)` | toutes les suites / groupes sans ordre |
| `groupby(it, key)` | paquets **consécutifs** : trier avant avec la même clé |

## Exceptions

```python
try:
    resultat = a / b
except ZeroDivisionError as e:
    print("Erreur :", e)
except (TypeError, ValueError):
    print("Il faut des nombres")
else:
    print(resultat)
finally:
    print("Fin")
```

| Famille | Contient |
|---|---|
| `LookupError` | `IndexError`, `KeyError` |
| `ArithmeticError` | `ZeroDivisionError` |
| `OSError` | `FileNotFoundError` |
| autres | `ValueError`, `TypeError`, `RuntimeError` |

- `else` : si aucune erreur ; `finally` : toujours, même après `return`. `except` testés dans l'ordre.
- Lever : `raise ValueError("message")`. Sa propre erreur : `class MonErreur(Exception): pass`.
- Transformer : `raise TypeError("…") from erreur` (cause dans `e.__cause__`). `repr(x)` / `%r` montre la valeur exacte.

## Pièges

- `for mot in mots: mot = ...` ne change pas la liste : `mots[i] = ...`.
- Liste ou dict comme valeur par défaut : partagé entre tous les appels.
- `total += v` dans une fonction interne sans `nonlocal` → `UnboundLocalError`.
- Wrapper sans `return res` → la fonction décorée renvoie `None` ; sans `wraps`, elle s'appelle `wrapper`.
- `return ValueError(...)` ne lève rien ; `throw` et `new` n'existent pas.
- `isinstance(True, int)` vaut `True` : refuser les `bool` à part.
- `while True: for x in elements: yield x` bloque si `elements` est vide.
- `range` inclus : `range(d, f + 1)` en montant, `range(d, f - 1, -pas)` en descendant ; pas `0` → `ValueError`.
- Puissance `**`, pas `^`.
