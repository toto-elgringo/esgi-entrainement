Une course de 100 m donne deux listes de même longueur : les noms des coureurs et leurs temps (en secondes), dans le même ordre. Écris ces fonctions, **sans modifier les listes reçues**. Les compréhensions et les fonctions `map`, `sorted`, `zip`, `enumerate`, `any` et `all` sont tes amies.

- `convertir_temps(textes)` : transforme une liste de textes comme `"12,5"` ou `" 11.8 "` en liste de nombres décimaux (la virgule française vaut un point) ;
- `ordre_arrivee(noms, temps)` : la liste des noms du plus rapide au plus lent. À temps égal, ordre alphabétique ;
- `podium(noms, temps)` : les (au plus) 3 premiers, sous la forme `"1. Tom : 11.80 s"` (temps avec **2 décimales**) ;
- `sous_la_limite(noms, temps, limite)` : le dictionnaire nom → temps des coureurs dont le temps est **inférieur ou égal** à `limite` ;
- `tous_qualifies(temps, limite)` : `True` si **tous** les temps sont inférieurs ou égaux à `limite` ;
- `record_battu(temps, record)` : `True` si **au moins un** temps est strictement inférieur au record (égaler le record ne suffit pas) ;
- `ecarts(temps)` : la liste des écarts avec le meilleur temps, dans l'ordre des coureurs, arrondis à 2 décimales.

```python
noms = ["Lina", "Tom", "Ada", "Hugo"]
temps = [12.4, 11.8, 12.4, 13.05]

convertir_temps(["12,5", " 11.8 ", "9"])   # [12.5, 11.8, 9.0]
ordre_arrivee(noms, temps)                 # ['Tom', 'Ada', 'Lina', 'Hugo']
podium(noms, temps)                        # ['1. Tom : 11.80 s', '2. Ada : 12.40 s', '3. Lina : 12.40 s']
sous_la_limite(noms, temps, 12.4)          # {'Lina': 12.4, 'Tom': 11.8, 'Ada': 12.4}
tous_qualifies(temps, 13)                  # False (Hugo : 13.05)
record_battu(temps, 11.8)                  # False (Tom égale le record sans le battre)
ecarts(temps)                              # [0.6, 0.0, 0.6, 1.25]
```

Avec des listes vides : `ecarts([])` vaut `[]`, `tous_qualifies([], 10)` vaut `True` et `record_battu([], 10)` vaut `False`.
