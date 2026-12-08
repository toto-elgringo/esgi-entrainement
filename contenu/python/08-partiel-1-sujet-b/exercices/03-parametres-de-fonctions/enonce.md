Complète les trois fonctions. C'est à toi de choisir les **bons paramètres** (`*args`, `**kwargs`, valeurs par défaut).

**1. `composer`** reçoit **autant de fonctions que l'on veut** et renvoie une **nouvelle fonction** à un paramètre, qui applique les fonctions l'une après l'autre, **de gauche à droite**. Sans aucune fonction, la fonction renvoyée rend la valeur telle quelle.

```python
nettoyer = composer(str.strip, str.upper)
nettoyer("  ok ")                                   # 'OK'
composer(lambda x: x + 1, lambda x: x * 2)(3)       # 8, car (3 + 1) × 2
composer()(5)                                       # 5
```

**2. `construire_url`** reçoit une adresse de base, puis **autant de morceaux de chemin que l'on veut**, puis des **paramètres nommés**. Elle colle les morceaux avec des `/` (en enlevant les `/` en trop au début et à la fin de chaque morceau et à la fin de la base), puis ajoute `?cle=valeur&cle=valeur` **dans l'ordre où les paramètres ont été donnés**, seulement s'il y en a.

```python
construire_url("https://site.fr", "api", "users", page=2, tri="nom")
# 'https://site.fr/api/users?page=2&tri=nom'
construire_url("https://site.fr/", "/docs/", "/v2")   # 'https://site.fr/docs/v2'
construire_url("https://site.fr", q="python")         # 'https://site.fr?q=python'
construire_url("https://site.fr/")                    # 'https://site.fr'
```

**3. `statistiques`** reçoit **autant de nombres que l'on veut** et un paramètre nommé `arrondi` (par défaut `2`). Elle renvoie le tuple `(minimum, maximum, moyenne)`, la moyenne arrondie à `arrondi` décimales. Sans aucun nombre : `ValueError`.

```python
statistiques(12, 8, 15)              # (8, 15, 11.67)
statistiques(1, 2, 2, arrondi=0)     # (1, 2, 2.0)
notes = [3, 4]
statistiques(*notes)                 # (3, 4, 3.5)
statistiques()                       # ValueError
```
