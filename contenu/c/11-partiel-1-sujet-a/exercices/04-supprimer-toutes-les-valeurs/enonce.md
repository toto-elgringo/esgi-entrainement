Écris la fonction `supprimerTout(start, valeur)` qui retire de la liste **tous** les maillons dont la valeur vaut `valeur`, libère leur mémoire avec `free`, et renvoie le **nombre** de maillons retirés.

| Liste avant | Appel | Renvoie | Liste après |
|---|---|---|---|
| `3 -> 5 -> 3 -> 8 -> 3` | `supprimerTout(&l, 3)` | `3` | `5 -> 8` |
| `5 -> 8` | `supprimerTout(&l, 4)` | `0` | `5 -> 8` |
| `2 -> 2 -> 2` | `supprimerTout(&l, 2)` | `3` | vide (`NULL`) |
| vide | `supprimerTout(&l, 1)` | `0` | vide |

```text
Retirer les 7 dans  7 -> 7 -> 1 -> 7 -> 7 -> 4

1. tant que le premier maillon vaut 7, on le retire : start pointe sur 1
2. prev = 1 : prev->next vaut 7, on le saute     1 -> 7 -> 4
             prev->next vaut encore 7, on le saute 1 -> 4   (prev n'a pas bougé)
             prev->next vaut 4 : on avance prev
3. résultat : 1 -> 4, la fonction renvoie 4
```

- La fonction reçoit un `Cell **start` : c'est l'adresse de la variable qui contient le début de la liste, pour pouvoir la modifier quand le premier maillon disparaît.
- Aucune fuite : chaque maillon retiré doit être libéré (les tests le vérifient).
- Parcours unique : O(n).
