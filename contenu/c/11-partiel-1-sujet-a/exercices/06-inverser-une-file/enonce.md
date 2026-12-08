On travaille avec une **file** dans un tableau circulaire et une **pile** dans un tableau :

```c
typedef struct { int *tab; int start; int size; int capacity; } Queue;
typedef struct { int *tab; int size; int capacity; } Stack;
```

La pile est **fournie** : `empiler(s, v)` et `depiler(s, &v)` renvoient `1` si l'opération a eu lieu, `0` sinon (pile pleine ou vide).

Écris :

| Fonction | Rôle | Renvoie |
|---|---|---|
| `enfiler(q, v)` | ajoute `v` à la **fin** de la file | `0` si la file est pleine (rien ne change), `1` sinon |
| `defiler(q, &v)` | retire la valeur de **tête** et la range dans `v` | `0` si la file est vide (rien ne change), `1` sinon |
| `inverserFile(q, s)` | retourne la file : la dernière valeur devient la tête | rien |

```text
file (tête à gauche) : 1 2 3 4
on défile tout et on empile :  pile 1 2 3 4   (4 au sommet)
on dépile tout et on enfile :  file 4 3 2 1
```

- La file doit **tourner** : `start` et la fin restent toujours entre `0` et `capacity - 1` (pense au `%`).
- Dans `inverserFile`, la pile `s` est vide au départ et assez grande pour toute la file. Chaque valeur est déplacée deux fois : O(n).
