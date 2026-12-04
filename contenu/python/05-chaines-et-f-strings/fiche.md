# Chaînes et f-strings

## Définitions

- **`str`** : suite de caractères **non modifiable** ; chaque méthode renvoie une **nouvelle** chaîne (`s = s.upper()`).
- **Indice** : position à partir de 0 ; `-1` = dernier caractère.
- **Tranche** `s[debut:fin]` : `debut` inclus, `fin` **exclue** ; ne plante jamais, même trop longue.
- **f-string** : `f"..."`, chaque `{...}` est calculé (variable, calcul, méthode) et inséré.
- **Chaîne brute** `r"..."` : chaque `\` est un caractère ordinaire.
- **Code d'un caractère** (Unicode) : `ord("a")` = 97, `chr(97)` = `"a"` ; `a` à `z` = 97 à 122, `A` à `Z` = 65 à 90.

## Syntaxe

| Écriture | Résultat sur `s = "Python"` |
|---|---|
| `s[0]`, `s[-1]` | `P`, `n` |
| `s[1:4]` | `yth` |
| `s[-2:]` / `s[:-2]` | les 2 derniers `on` / tout sauf eux `Pyth` |
| `s[::-1]` | à l'envers `nohtyP` |
| `"th" in s`, `"x" not in s` | `True`, `True` (respecte la casse) |

- Texte sur plusieurs lignes : `"""..."""` (chaque passage à la ligne = un `\n`).
- Conversions : `int("42")`, `float("4.2")`, `str(42)` ; `int("4.2")` → `ValueError`.
- `\n` retour à la ligne, `\t` tabulation, `\\` une barre, `\"` `\'` ; `len("\n")` = 1, `len(r"\n")` = 2.

## f-strings : mise en forme après `:`

| Format | Exemple | Résultat |
|---|---|---|
| `.2f` (arrondi) | `f"{3.14159:.2f}"` | `3.14` |
| `<10`, `>10`, `^10` | `f"{'ab':>5}"` | `   ab` |
| `05d` (minimum, rien n'est coupé) | `f"{42:05d}"` | `00042` |
| `,` milliers | `f"{1234567:,}"` | `1,234,567` |
| `.1%` (× 100) | `f"{0.125:.1%}"` | `12.5%` |
| `!r` | `f"{'a'!r}"` | `'a'` |

- Combiner : `:>8.2f`, `:,.2f`. Colonne vide : `{'':>5}`. Texte à gauche, nombres à droite.
- Autres séparateurs : `f"{n:,.2f}"` puis `replace` avec un caractère provisoire (`,` → `_`, `.` → `,`, `_` → `.`).

## Méthodes utiles

| Méthode | Rôle |
|---|---|
| `strip()`, `lstrip()`, `rstrip()` | enlève espaces (ou chaque caractère donné : `strip(" ;")`) aux bouts |
| `lower()`, `upper()`, `capitalize()`, `title()` | casse ; `title()` coupe aussi après l'apostrophe |
| `replace(a, b)` | remplace toutes les occurrences de `a` |
| `count(sous)` | nombre d'occurrences sans chevauchement (`"aaaa".count("aa")` = 2) |
| `find(sous)`, `rfind(sous)` | première / dernière position, `-1` si absent |
| `index(sous)` | comme `find`, mais `ValueError` si absent |
| `startswith(x)`, `endswith(x)` | `x` peut être un tuple de possibilités |
| `isdigit()`, `isalpha()`, `isalnum()`, `isspace()` | que des chiffres / lettres / les deux / espaces |
| `isupper()`, `islower()` | au moins une lettre, toutes en majuscules / minuscules |
| `split()` | coupe sur toutes les suites d'espaces, aucun morceau vide |
| `split(sep, n)`, `rsplit(sep, n)` | au plus `n` découpes, depuis le début / la fin |
| `splitlines()` | coupe en lignes |
| `sep.join(liste)` | recolle (liste de chaînes seulement) |
| `zfill(n)`, `center(n)` | complète avec des 0, centre |

## Méthodes

- Nettoyer les espaces : `" ".join(texte.split())`.
- Ignorer la casse : `.lower()` **des deux côtés**.
- Plusieurs remplacements : `for c in ",;!": texte = texte.replace(c, "")`.
- Ce qui suit un repère : `p = texte.find(rep)`, tester `-1`, puis `texte[p + len(rep):]`.
- Mot propre : `mot[0].upper() + mot[1:].lower()`.
- Valider un format : une règle = un test, `return False` dès qu'une échoue ; vérifier `count`, `len`, `isdigit` avant `split` ou `int`.
- Construire un texte : liste de morceaux puis un seul `"\n".join(morceaux)`.
- Filtrer : `"".join(c for c in t if c.isalpha())` ; remplacer : `"".join(c if c in "aeiou" else "." for c in t)`.
- Palindrome : `t == t[::-1]` ; anagrammes : `sorted(a) == sorted(b)` (après nettoyage).
- Ensemble : `vues = set()`, `vues.add(x)`, `x in vues` ; `all(c in autorisees for c in mot)`.

```python
def decaler(c, decalage):
    if "a" <= c <= "z":
        return chr((ord(c) - ord("a") + decalage) % 26 + ord("a"))
    if "A" <= c <= "Z":
        return chr((ord(c) - ord("A") + decalage) % 26 + ord("A"))
    return c
```

- `% 26` gère les décalages négatifs et trop grands (`-2 % 26` = 24) ; déchiffrer = décaler de `-d`.

## Pièges

- `texte.upper()` seul ne change rien : ranger le résultat.
- `s[10]` → `IndexError` (même `s[0]` sur une chaîne vide), alors qu'une tranche ne plante pas.
- `"4" + "2"` = `"42"` ; `"de " + 4` → `TypeError`.
- `"a  b".split(" ")` donne `["a", "", "b"]` ; `replace("  ", " ")` ne réduit qu'une paire à la fois.
- Sans le séparateur, `split` renvoie un seul morceau : `[1]` → `IndexError`.
- `isdigit()` refuse `-` et `.` ; chaîne vide = `False` pour tous les `is...()` ; tester du plus précis au plus large.
- Comparaison caractère par caractère par code : majuscules avant minuscules (`"Z" < "a"`) ; `sorted(mots, key=str.lower)` pour ignorer la casse.
- Avant Python 3.12 : pas le même guillemet dedans et dehors, `f"{d['cle']}"`.
- Pas de `contains`, `parseInt` ni `(int)` en Python.
