On garde un ensemble d'entiers dans une liste chaînée **triée par ordre croissant**. Écris deux fonctions.

**1. `retirerDoublons(start)`** : la liste est triée mais peut contenir des doublons. Retire tous les exemplaires en trop (on garde le premier de chaque valeur), libère leur mémoire et renvoie le nombre de maillons retirés.

| Liste avant | Renvoie | Liste après |
|---|---|---|
| `1 -> 1 -> 3 -> 5 -> 5 -> 5 -> 8` | `3` | `1 -> 3 -> 5 -> 8` |
| `2 -> 4 -> 6` | `0` | `2 -> 4 -> 6` |
| vide | `0` | vide |

Le premier maillon n'est jamais retiré, donc le début de la liste ne change pas : un simple `Cell *` suffit.

**2. `insererTrieSansDoublon(start, valeur)`** : insère `valeur` à sa place pour que la liste reste triée, **sauf** si elle y est déjà. Renvoie `1` si un maillon a été ajouté, `0` sinon (rien n'est réservé dans ce cas).

| Liste avant | Appel | Renvoie | Liste après |
|---|---|---|---|
| `3 -> 7` | `insererTrieSansDoublon(&l, 5)` | `1` | `3 -> 5 -> 7` |
| `3 -> 5 -> 7` | `insererTrieSansDoublon(&l, 1)` | `1` | `1 -> 3 -> 5 -> 7` |
| `1 -> 3 -> 5 -> 7` | `insererTrieSansDoublon(&l, 5)` | `0` | inchangée |
| vide | `insererTrieSansDoublon(&l, 4)` | `1` | `4` |

La fonction `creerCell` est fournie. Aucune fuite de mémoire : les tests comptent les `malloc` et les `free`.
