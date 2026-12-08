Écris trois classes pour une petite boutique en ligne.

**1. `Produit(nom, prix)`**

| Élément | Rôle |
|---|---|
| attribut `nom` | le nom du produit |
| propriété `prix` | lecture et écriture ; un prix **négatif** lève une `ValueError` (à la création comme lors d'une modification, et l'ancien prix est alors gardé) |
| `prix_final()` | le prix à payer : ici, simplement `prix` |
| `__str__` | `"Clavier : 49.90 €"` (prix final avec **2 décimales**) |
| `__repr__` | `"Produit('Clavier', 49.9)"` |
| `__eq__` | deux produits sont égaux s'ils ont le même nom **et** le même prix final ; comparé à autre chose qu'un produit : `False` |

**2. `ProduitSolde(nom, prix, remise)`** hérite de `Produit`. `remise` est un pourcentage entre 0 et 100 (sinon `ValueError`).

- `prix_final()` renvoie le prix remisé, **arrondi à 2 décimales** : `ProduitSolde("Souris", 25, 20).prix_final()` vaut `20.0` ;
- `str(...)` ajoute la remise : `"Souris : 20.00 € (-20 %)"` ;
- le prix de base reste lisible : `.prix` vaut toujours `25`.

**3. `Panier()`**

- `ajouter(produit)` ajoute un produit et renvoie **le panier lui-même**, pour pouvoir enchaîner : `Panier().ajouter(a).ajouter(b)` ;
- `len(panier)` : le nombre de produits ; `for produit in panier:` parcourt les produits dans l'ordre d'ajout ;
- `total()` : la somme des prix finaux, arrondie à 2 décimales ;
- `panier1 + panier2` : un **nouveau** panier avec les produits des deux (les deux paniers de départ ne changent pas).

```python
clavier = Produit("Clavier", 49.9)
souris = ProduitSolde("Souris", 25, 20)
panier = Panier().ajouter(clavier).ajouter(souris)
print(souris)          # Souris : 20.00 € (-20 %)
print(len(panier))     # 2
print(panier.total())  # 69.9
```
