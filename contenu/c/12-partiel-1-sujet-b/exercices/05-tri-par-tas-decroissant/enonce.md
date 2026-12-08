Le tri par tas du cours utilise un **tas max** et range dans l'ordre **croissant**. Ici, on veut l'ordre **décroissant** : on utilise un **tas min**, où chaque case est **plus petite ou égale** à ses enfants (la racine `t[0]` est donc le minimum).

Écris :

| Fonction | Rôle |
|---|---|
| `descendreMin(t, taille, i)` | seules les `taille` premières cases forment le tas ; les sous-arbres de la case `i` sont déjà des tas min ; fait descendre `t[i]` en l'échangeant avec le **plus petit** de ses enfants tant qu'il est plus grand que lui |
| `triDecroissant(t, n)` | trie les `n` cases dans l'ordre **décroissant**, en place |

```text
descendreMin(t, 7, 0) avec  9 2 4 5 3 8 6

9 2 4 5 3 8 6     enfants de la case 0 : 2 et 4, le plus petit 2 < 9, échange
2 9 4 5 3 8 6     enfants de la case 1 : 5 et 3, le plus petit 3 < 9, échange
2 3 4 5 9 8 6     la case 4 n'a pas d'enfant : fini
```

Le tri se fait en deux temps, comme dans le cours :

1. **construire** le tas min : `descendreMin` sur chaque case qui a un enfant, de `n / 2 - 1` jusqu'à `0` ;
2. **vider** le tas : échanger la racine (le minimum) avec la dernière case du tas, réduire le tas d'une case, refaire descendre la nouvelle racine.

La fonction `echanger(t, i, j)` est fournie. Pas de deuxième tableau : O(1) de mémoire en plus, O(n log n) de temps (les tests trient 200 000 valeurs).
