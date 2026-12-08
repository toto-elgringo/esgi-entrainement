Une promo est une liste de dictionnaires :

```python
promo = [
    {"nom": "Lina", "groupe": "A", "notes": [14, 16, 12]},
    {"nom": "Tom", "groupe": "B", "notes": [9, 11]},
    {"nom": "Ada", "groupe": "A", "notes": [15, 13, 14]},
    {"nom": "Hugo", "groupe": "B", "notes": []},
    {"nom": "Zoé", "groupe": "C", "notes": [4, 18]},
]
```

Écris ces fonctions **sans modifier la liste reçue**. Utilise les compréhensions et `sorted`, `enumerate`, `any`, `all`.

- `moyennes(promo)` : le dictionnaire nom → moyenne arrondie à 2 décimales (`0.0` pour un étudiant sans note) ;
- `par_groupe(promo)` : le dictionnaire groupe → liste des noms du groupe, **triée** par ordre alphabétique ;
- `classement(promo)` : la liste des lignes `"1. Ada (14.00)"`, de la meilleure moyenne à la moins bonne. À moyenne égale, ordre alphabétique des noms ;
- `valides(promo, seuil=10)` : la liste des noms (dans l'ordre de la promo) des étudiants qui ont **au moins une note** et dont **toutes** les notes sont supérieures ou égales à `seuil` ;
- `en_alerte(promo, seuil=5)` : l'**ensemble** des noms des étudiants qui ont **au moins une** note strictement inférieure à `seuil`.

```python
moyennes(promo)     # {'Lina': 14.0, 'Tom': 10.0, 'Ada': 14.0, 'Hugo': 0.0, 'Zoé': 11.0}
par_groupe(promo)   # {'A': ['Ada', 'Lina'], 'B': ['Hugo', 'Tom'], 'C': ['Zoé']}
classement(promo)
# ['1. Ada (14.00)', '2. Lina (14.00)', '3. Zoé (11.00)', '4. Tom (10.00)', '5. Hugo (0.00)']
valides(promo)              # ['Lina', 'Ada']
valides(promo, seuil=9)     # ['Lina', 'Tom', 'Ada']
en_alerte(promo)            # {'Zoé'}
en_alerte(promo, seuil=10)  # {'Tom', 'Zoé'}
```
