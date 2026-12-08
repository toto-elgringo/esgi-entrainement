Écris trois **générateurs** (avec `yield`, sans construire de liste du résultat).

**1. `compte_a_rebours(depart, pas=1)`** fournit `depart`, puis `depart - pas`, et ainsi de suite tant que la valeur est **positive ou nulle** (`pas` vaut au moins 1).

```python
list(compte_a_rebours(3))       # [3, 2, 1, 0]
list(compte_a_rebours(10, 3))   # [10, 7, 4, 1]
list(compte_a_rebours(-1))      # []
```

**2. `par_paquets(iterable, taille)`** fournit les éléments regroupés en **listes** de `taille` éléments. Le dernier paquet peut être plus petit ; il n'y a jamais de paquet vide. Le générateur ne lit l'itérable **qu'au fur et à mesure** : pour fournir le premier paquet, il ne lit que les `taille` premiers éléments.

```python
list(par_paquets(range(7), 3))   # [[0, 1, 2], [3, 4, 5], [6]]
list(par_paquets("abcd", 2))     # [['a', 'b'], ['c', 'd']]
list(par_paquets([], 2))         # []
```

**3. `alterner(premier, second)`** fournit un élément de `premier`, puis un de `second`, puis un de `premier`, etc. Quand l'un des deux est épuisé, il continue avec **le reste de l'autre**. Les deux paramètres peuvent être n'importe quels itérables (listes, chaînes, générateurs…).

```python
list(alterner([1, 2, 3], "ab"))   # [1, 'a', 2, 'b', 3]
list(alterner([], [1, 2]))        # [1, 2]
list(alterner("x", "yz"))         # ['x', 'y', 'z']
```
