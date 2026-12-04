# Les bases

## Définitions

- **Interprété** : le fichier `.py` est lu et exécuté directement, sans compilation.
- **Typage dynamique fort** : le type appartient à la valeur (`type(x)`), et Python ne mélange jamais `str` et nombre (`"3" + 4` → `TypeError`).
- **Bloc** : ligne terminée par `:`, puis lignes décalées de 4 espaces. Pas d'accolades, pas de `;`. Commentaire : `#`.
- **Nommage (PEP 8)** : `snake_case` (variables, fonctions), `CamelCase` (classes), `MAJUSCULES` (constantes).
- **Faux** : `0`, `0.0`, `None`, `False`, `""`, `[]`, `()`, `{}`, `set()`. Tout le reste est vrai (`[0]` est vrai).
- **Module** : un fichier `.py`. **Package** : un dossier de modules avec `__init__.py`.

## Types et conversions

| Type | Exemple | Note |
|---|---|---|
| `int` | `2 ** 100` | taille illimitée |
| `float` | `1.4` | approximatif (`0.1 + 0.2 != 0.3`) |
| `bool` | `True`, `False` | majuscule |
| `str` | `"Hello"` | non modifiable |

- `int("42")`, `float("2.5")`, `str(20)` ; `int(3.9)` → `3` (coupe), `round(3.14159, 2)` → `3.14`, `round(2.5)` → `2` (vers le pair).
- `int("douze")` → `ValueError`. `input()` renvoie **toujours** une `str` : `n = int(input())`.

## Opérateurs

| Opérateur | Exemple | Résultat |
|---|---|---|
| `/` | `10 / 2` | `5.0` (toujours `float`) |
| `//` quotient | `-7 // 2` | `-4` (vers le bas) |
| `%` reste | `-7 % 2` | `1` |
| `**` puissance | `2 ** 10` | `1024` (`^` = ou exclusif bit à bit) |
| comparaison | `==`, `!=`, `<`, `<=`, `in`, `not in` | `0 <= note <= 20` enchaîné |
| logique | `and`, `or`, `not` | court-circuit : `l and l[0] == 5` |

- Priorité : `**`, puis `* / // %`, puis `+ -`. Moyenne : `(a + b) / 2`.
- `a == b * (a // b) + a % b`. Découper : `j = t // 1440`, `reste = t % 1440`, etc.
- `x += 1` (de même `-=`, `*=`). Échange : `a, b = b, a`. Tester « rien » : `x is None`.

## Syntaxe

```python
if a == 0:
    print("nul")
elif a > 0:
    print("positif")
else:
    print("négatif")
```

```python
for i in range(5, 0, -1):
    if i == 3:
        continue
    print(i, end="")
while True:
    valeur = valeur // 3
    if valeur < 5:
        break
```

| `range` | Valeurs |
|---|---|
| `range(5)` | 0 à 4 (fin exclue) |
| `range(2, 6)` | 2, 3, 4, 5 |
| `range(0, 10, 3)` | 0, 3, 6, 9 |

- `continue` saute le tour, `break` sort de la boucle. Pas de `do ... while` : `while True:` + `break`.
- Fonction : `def f(x, seuil=10):` (défauts à la fin), docstring `"""..."""`. Sans `return` → `None`. `return a, b` renvoie un tuple.
- Récursivité : cas de base obligatoire (sinon `RecursionError`).
- `print(a, b, sep=" - ", end="")`.

```python
def main():
    print(saluer("Ada"))


if __name__ == "__main__":
    main()
```

- Imports : `import math` → `math.sqrt(16)`, `math.pi` ; `from random import randint` → `randint(1, 6)` (bornes comprises).

## Listes

| Méthode | Effet |
|---|---|
| `append(x)` / `extend(it)` | ajoute **une** case / **chaque** élément |
| `insert(i, x)` | insère à l'indice `i` |
| `pop()`, `pop(i)` | retire et **renvoie** |
| `remove(x)` | retire la 1re occurrence (`ValueError` si absent) |
| `index(x, debut)` | position de la 1re occurrence depuis `debut` (`ValueError`) |
| `count(x)`, `sort()`, `clear()`, `copy()` | compte, trie sur place, vide, copie |

- Indices : `l[0]` premier, `l[-1]` dernier, `l[len(l)]` → `IndexError`. `del l[0]`, `del l[1::2]`.
- Tranche `l[début:fin:pas]` : début inclus, fin exclue, jamais d'erreur. `l[::-1]` inverse, `l[-3:]` 3 derniers, `l[1:-1]` sans les bouts.
- `[1, 2] + [3]`, `[0] * 3`, `sum`, `min`, `max`, `len`. Milieu : `l[len(l) // 2]`.
- `sorted(l)` → nouvelle liste ; `l.sort()` → modifie et renvoie `None`. Majuscules triées avant minuscules.

## Chaînes

| Méthode | Rôle |
|---|---|
| `split()` / `split(";")` | coupe sur les espaces (groupés) / sur `;` |
| `"-".join(liste)` | recolle (éléments `str` seulement) |
| `upper()`, `lower()`, `capitalize()`, `title()` | casse |
| `startswith`, `endswith`, `find` (`-1` si absent), `replace(a, b)` | chercher, remplacer |
| `isdigit`, `isalpha`, `isalnum`, `isupper`, `islower` | tests |
| `strip()` | enlève les espaces aux deux bouts |

- Indices, tranches, `in`, `len`, `+`, `*` comme les listes ; `s[0] = "J"` → `TypeError` : `s = "J" + s[1:]`.
- Formatage : `"%s a %d ans" % ("Ben", 20)`, `"%.2f" % x`, `f"{prix:.2f} euros"`.

## Tuples, ensembles, dictionnaires

- **Tuple** : liste non modifiable. `("one",)` (la virgule fait le tuple). `a, b, *reste = t` (`reste` est une **liste**).
- **Set** : éléments uniques, sans ordre. Vide : `set()` (`{}` est un dict). `a & b`, `a | b`, `a - b`, `a ^ b`.
- Set : `add`, `update`, `remove` (`KeyError`), `discard` (sans erreur), `pop` (au hasard), `difference_update`, `isdisjoint`, `issubset`, `issuperset`.
- **Dict** : clé → valeur (clés non modifiables, ordre d'insertion gardé). `in` teste les **clés**.

| Dict | Effet |
|---|---|
| `d[k] = v` | ajoute ou remplace |
| `d[k]` / `d.get(k, defaut)` | `KeyError` si absente / défaut (ou `None`) |
| `d.pop(k, defaut)`, `del d[k]` | retire |
| `d.update(d2)` | fusionne (modifie `d`) |
| `d.items()`, `d.keys()`, `d.values()` | parcours |
| `d.setdefault(k, []).append(x)` | regrouper |

```python
compte = {}
for mot in texte.split():
    compte[mot] = compte.get(mot, 0) + 1
```

## Erreurs

| Erreur | Quand |
|---|---|
| `TypeError` | mauvais type (`"3" + 4`, `None + 1`) |
| `ValueError` | mauvaise valeur (`int("abc")`, `remove`/`index` absent) |
| `IndexError` / `KeyError` | indice / clé absente |
| `ZeroDivisionError`, `NameError`, `IndentationError` | division par 0, nom inconnu, mauvais décalage |

```python
try:
    valeur = int(texte)
except ValueError:
    valeur = 0
```

## Pièges

- `return` renvoie, `print` affiche : les tests comparent ce qui est **renvoyé**.
- `l2 = l` ne copie pas : `l[:]`, `list(l)`, `l.copy()`, `dict(d)`. Une liste reçue en paramètre est la même que celle de l'appelant.
- `l.append([4, 5])` ajoute une seule case ; `l = l.sort()` perd la liste.
- `l[-n:]` avec `n = 0` donne **toute** la liste : `l[len(l) - n:]`.
- `split(" ")` crée des morceaux vides ; `split()` non.
- Ne pas supprimer de clés d'un dict pendant qu'on le parcourt (`RuntimeError`).
- Dans les exercices : `input()` sans message, et `print` / `input` sous `if __name__ == "__main__":`.
- `except:` sans nom cache les fautes de frappe : toujours nommer l'erreur.
