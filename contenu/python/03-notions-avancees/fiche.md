# Notions avancées

## Définitions

- **Itérable** : tout ce qu'on parcourt avec `for` (liste, tuple, chaîne, set, dict, `range`, fichier, générateur).
- **Compréhension** : `[traitement(e) for e in source if test(e)]`. Lire le `for`, puis le `if`, puis le début.
- **Expression génératrice** : `(x for ...)`, calcule à la demande, sans stocker, une seule fois.
- **Lambda** : `lambda args: expression`, petite fonction sans nom, une seule expression.
- **`with`** : ferme le fichier à la sortie du bloc (fin, `return` ou exception).

## Compréhensions

| Écriture | Type |
|---|---|
| `[x for ...]` | `list` |
| `{k: v for ...}` | `dict` |
| `{x for ...}` | `set` |
| `(x for ...)` | générateur (pas un tuple) |

```python
[w.upper() for w in line.split() if w.isalpha()]
[(i, j) for i in E for j in E if i < j]
{k: v for k, v in prix.items() if v > 3}
{v: k for k, v in prix.items()}
[m if len(m) > 3 else "?" for m in mots]
```

- Deux `for` : le premier = boucle du dehors (change lentement) ; la variable du premier peut servir dans le second.
- `if` **après** le `for` = filtre ; `a if cond else b` **avant** le `for` = choix (le `else` est obligatoire).
- Tableau 2D : `[[0] * c for _ in range(l)]`. Aplatir : `[x for ligne in mat for x in ligne]`. Transposer : `[list(c) for c in zip(*mat)]`.
- Lire des entiers : `[int(m) for m in input().split() if m.lstrip("-").isdigit()]`.

## Générateurs et fonctions utiles

```python
sum(x * x for x in range(1, 4))
sum(1 for c in texte if c in "aeiou")
next((n for n in nombres if n > 6), None)
any(c.isdigit() for c in code)
not any(t < -5 for t in temperatures)
```

| Fonction | Rôle |
|---|---|
| `zip(a, b)` | couples rang par rang, s'arrête au plus court ; `dict(zip(cles, valeurs))` |
| `map(f, l)`, `map(f, a, b)` | `f(x)` pour chaque élément (une liste par paramètre) |
| `filter(f, l)` | garde les `x` où `f(x)` est vrai |
| `enumerate(l, start=1)` | couples `(compteur, élément)` |
| `sorted(l, key=, reverse=)` | nouvelle liste triée (stable) |
| `reversed(l)` | à l'envers |
| `any` / `all` | au moins un / tous (`any([])` faux, `all([])` vrai) |
| `min` / `max(l, key=, default=)` | premier trouvé en cas d'égalité ; vide sans `default` → `ValueError` |
| `sum(l, depart)` | somme ; `ord("a")` = 97, `chr(98)` = `"b"` |

- `zip`, `map`, `filter`, `enumerate`, `reversed` sont paresseux : `list(...)` ou `tuple(...)`, une seule fois.

## Trier

```python
sorted(mots, key=len)
sorted(mots, key=str.lower)
sorted(equipes, key=lambda e: (-e[1], e[0]))
sorted(d)
sorted(d.items(), key=lambda kv: kv[1], reverse=True)[:2]
min(l, key=lambda n: abs(n - 16))
```

- Clé tuple : comparée case par case ; `-x` pour un critère décroissant (sans inverser l'autre).
- Majuscules avant minuscules sans `key=str.lower`. `key=len`, pas `key=len()`.
- Médiane : `t = sorted(l)`, `t[n // 2]` si `n` impair, sinon moyenne de `t[n // 2 - 1]` et `t[n // 2]`.
- Doublons : `len(set(l)) != len(l)`.

## Fichiers

| Mode | Rôle | Fichier absent |
|---|---|---|
| `"r"` (défaut) | lecture | `FileNotFoundError` |
| `"w"` | écriture, **efface** | créé |
| `"a"` | ajout à la fin | créé |
| `"rb"`, `"wb"` | binaire | |

```python
with open(chemin, "w", encoding="utf-8") as f:
    for ligne in lignes:
        f.write(ligne + "\n")
with open(chemin, encoding="utf-8") as f:
    lignes = [ligne.rstrip("\n") for ligne in f]
```

- `write` n'ajoute pas `"\n"` et renvoie le nombre de caractères ; `read()`, `read(n)`, `readline()` (garde le `"\n"`) ; fin de fichier → `""`.
- `f.read().splitlines()` : lignes sans `"\n"`. `f.name`, `f.mode`, `f.closed`.
- Ligne CSV : `strip()`, ignorer si vide, `split(";")`, vérifier `len(...)`, convertir dans un `try` (`ValueError` → `continue`).
- Nettoyer un mot : `mot.strip(".,;:!?")`, ignorer s'il devient vide. Compter : `d[m] = d.get(m, 0) + 1`.
- Format : `f"{x:.1f}"` ou `"%.2f" % x`. Deux fichiers : `with open(a) as f, open(b, "w") as g:`.

## Pièges

- `[len(m) > 3 for m in mots]` ne filtre pas : liste de booléens.
- `[[0] * c] * l` : `l` fois **la même** ligne. `[0] * 3 * 2` : liste plate.
- `m[0]` sur un mot vide → `IndexError` : filtrer avec `if m`.
- Deux fois la même clé dans une compréhension de dict : la dernière gagne. `{keys: values}` → `TypeError`.
- Un générateur parcouru est vide : pour total **et** nombre, deux parcours.
- `l = l.sort()` met `None` dans `l`.
- `islower()` ne regarde que les lettres (`"a1".islower()` vrai) : `isalpha() and islower()`.
- `split(" ")` garde les morceaux vides ; `isdigit()` refuse `"-3"`.
- « au plus » = `<=`, « moins de » = `<` : tester la valeur limite.
- `lambda x: y = x + 1` : erreur de syntaxe (pas d'affectation, pas de boucle).
