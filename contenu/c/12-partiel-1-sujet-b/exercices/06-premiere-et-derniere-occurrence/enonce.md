`t` est un tableau de `n` entiers **triés par ordre croissant**, qui peut contenir plusieurs fois la même valeur. Écris :

| Fonction | Renvoie |
|---|---|
| `premiereOccurrence(t, n, valeur)` | l'indice de la **première** case qui contient `valeur`, ou `-1` si elle est absente |
| `derniereOccurrence(t, n, valeur)` | l'indice de la **dernière** case qui contient `valeur`, ou `-1` |
| `compterOccurrences(t, n, valeur)` | le nombre de cases qui contiennent `valeur` (0 si absente) |

```text
indice :  0  1  2  3  4  5  6  7  8
t      :  1  3  3  3  3  6  8  8  9

premiereOccurrence(t, 9, 3) = 1
derniereOccurrence(t, 9, 3) = 4
compterOccurrences(t, 9, 3) = 4 - 1 + 1 = 4
compterOccurrences(t, 9, 5) = 0
```

**Contrainte : O(log n).** Chaque fonction est une **recherche dichotomique** (on coupe la zone en deux à chaque tour). Interdit de trouver une occurrence puis de reculer ou d'avancer case par case : si la valeur est présente 1 000 000 de fois, ce serait du O(n).

> [!tip] L'idée
> Quand `t[milieu] == valeur`, ne t'arrête pas : note `milieu` comme meilleure réponse trouvée, puis continue la recherche dans la moitié de gauche (première occurrence) ou de droite (dernière occurrence).
