Écris quatre fonctions sur les chaînes de caractères.

**1. `normaliser_nom(texte)`** : enlève les espaces en trop (au début, à la fin, et les espaces multiples entre les mots), et écrit chaque mot avec une **majuscule au début** et le reste en minuscules.

```python
normaliser_nom("  aDA   lovelace ")   # 'Ada Lovelace'
normaliser_nom("émile ZOLA")          # 'Émile Zola'
```

**2. `ligne_facture(article, quantite, prix)`** : une ligne de facture alignée, avec une f-string :

- le nom de l'article **coupé à 12 caractères** et calé à gauche sur 12 caractères ;
- la quantité calée à droite sur 4 caractères ;
- ` x `, puis le prix unitaire calé à droite sur 7 caractères avec 2 décimales, puis ` € = ` ;
- le total (`quantite × prix`) calé à droite sur 8 caractères avec 2 décimales, puis ` €`.

```python
ligne_facture("Stylo", 3, 1.2)
# 'Stylo          3 x    1.20 € =     3.60 €'
ligne_facture("Cahier grand format", 12, 3.75)
# 'Cahier grand  12 x    3.75 € =    45.00 €'
```

**3. `masquer_carte(numero)`** : un numéro de carte bancaire a 16 chiffres, avec ou sans espaces. La fonction renvoie le numéro avec les 12 premiers chiffres remplacés par `*`, en **4 groupes de 4** séparés par une espace. Si, une fois les espaces enlevés, ce n'est pas exactement 16 chiffres : `ValueError`.

```python
masquer_carte("1234 5678 9012 3456")   # '**** **** **** 3456'
masquer_carte("1234567890123456")      # '**** **** **** 3456'
masquer_carte("1234 5678")             # ValueError
```

**4. `compter_categories(texte)`** : le dictionnaire du nombre de `"lettres"`, `"chiffres"`, `"espaces"` et `"autres"` caractères (les quatre clés sont toujours présentes). Les lettres accentuées sont des lettres.

```python
compter_categories("Né en 2004 !")
# {'lettres': 4, 'chiffres': 4, 'espaces': 3, 'autres': 1}
```
