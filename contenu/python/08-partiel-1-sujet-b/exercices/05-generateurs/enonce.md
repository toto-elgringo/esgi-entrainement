Écris trois **générateurs** (avec `yield`).

**1. `premiers()`** fournit les nombres premiers **sans fin** : 2, 3, 5, 7, 11… (un nombre premier a exactement deux diviseurs : 1 et lui-même).

```python
gen = premiers()
[next(gen) for _ in range(6)]   # [2, 3, 5, 7, 11, 13]
```

**2. `differences(iterable)`** fournit la différence entre chaque élément et le **précédent**. Il lit l'itérable **au fur et à mesure** (il doit marcher sur un générateur, même sans fin).

```python
list(differences([1, 4, 9, 16]))   # [3, 5, 7]
list(differences([5]))             # []
list(differences([]))              # []
```

**3. `sans_doublons_consecutifs(iterable)`** fournit les éléments en sautant ceux qui sont **égaux à l'élément juste avant** (les répétitions plus loin sont gardées).

```python
list(sans_doublons_consecutifs("aaabccdaa"))      # ['a', 'b', 'c', 'd', 'a']
list(sans_doublons_consecutifs([1, 1, 2, 2, 1]))  # [1, 2, 1]
list(sans_doublons_consecutifs([None, None, 0]))  # [None, 0]
```
