# Files

## Définitions

- **File** (*queue*) : structure abstraite **FIFO**, premier entré, premier sorti ; on ajoute à la **fin**, on retire à la **tête**.
- **Pile** : LIFO, ajout et retrait du même côté. Le plus ancien d'abord → file ; le plus récent d'abord → pile.
- **Tableau circulaire** : quand on arrive au bout du tableau, on repart au début grâce au **modulo** `%`.
- **Modulo** : `x % capacity` = reste de la division ; ramène tout indice positif entre `0` et `capacity - 1`.
- **Tourniquet** (*round robin*) : les tâches passent à tour de rôle, chacune au plus `quantum` unités de temps.
- Usages : imprimante, serveur et *workers*, tour de rôle (élimination, tourniquet), parcours en largeur.

## Complexités

| Opération | En anglais | Coût |
|---|---|---|
| `estVide` | *isEmpty* | `O(1)` |
| `enfiler` | *enqueue* | `O(1)` (`O(1)` amorti avec doublement) |
| `defiler` | *dequeue* | `O(1)` |
| `tete` | *front*, *peek* | `O(1)` |
| `estPleine` | *isFull* | `O(1)` (capacité fixe) |
| Chercher, afficher | | `O(N)` |

| | Tableau circulaire | Liste chaînée avec pointeur de fin |
|---|---|---|
| Opérations | `O(1)` | `O(1)` |
| Capacité | fixe (ou doublée en recopiant dans l'ordre) | illimitée |
| `estPleine` | nécessaire | inutile |
| Pièges | oublier le modulo ; écraser la tête si pleine | `dernier` pas remis à `NULL` ; `free` oublié |

- Tableau avec la tête toujours en `tab[0]` : défiler décale tout, `O(N)`.
- Liste sans pointeur de fin : enfiler `O(N)`. Retirer à la fin : `O(N)` (il faut l'avant-dernier).
- Liste circulaire : un seul pointeur vers le dernier suffit, la tête est `dernier->next`.

## Syntaxe

```c
typedef struct {
    int *tab;
    int start;
    int size;
    int capacity;
} Queue;
```

| Quoi | Case |
|---|---|
| tête | `tab[start]` |
| première case libre (fin) | `tab[(start + size) % capacity]` |
| i-ème depuis la tête | `tab[(start + i) % capacity]` |
| dernière valeur | `tab[(start + size - 1) % capacity]` |
| i-ème depuis la fin | `tab[(start + size - 1 - i) % capacity]` |

```c
void enfiler(Queue *q, int valeur) {
    q->tab[(q->start + q->size) % q->capacity] = valeur;
    q->size++;
}

int defiler(Queue *q) {
    int valeur = q->tab[q->start];
    q->start = (q->start + 1) % q->capacity;
    q->size--;
    return valeur;
}
```

- Vide : `size == 0` ; pleine : `size >= capacity` (quelle que soit `start`).

```c
typedef struct {
    Cell *premier;
    Cell *dernier;
    int taille;
} File;
```

```c
c->next = NULL;
if (f->dernier == NULL) f->premier = c;
else f->dernier->next = c;
f->dernier = c;
f->taille++;
```

```c
Cell *ancien = f->premier;
int valeur = ancien->value;
f->premier = ancien->next;
if (f->premier == NULL) f->dernier = NULL;
free(ancien);
f->taille--;
```

## Méthodes

- **Version sûre** : tester d'abord (`estPleine` / `estVide`) ; impossible → `return 0` sans toucher à `start`, `size`, au tableau ni à `*valeur`.
- **Afficher** : `i` de 0 à `size - 1`, case `(start + i) % capacity`, puis `\n` ; vide → tester avant la boucle si un message est voulu.
- **File qui grandit** : nouveau tableau de `2 × capacity` cases, `nouveau[i] = tab[(start + i) % capacity]`, `free` de l'ancien, `start = 0`, `capacity` doublée.
- **File chaînée** : enfiler derrière `dernier`, défiler `premier` ; vide : `premier == NULL`. Vider : défiler jusqu'au bout.
- **Élimination** (compte jusqu'à `k`) : `k - 1` fois défiler puis renfiler, puis défiler sans renfiler (éliminé) ; tant qu'il reste plus d'une personne. File de `n` cases (`malloc`, `free` avant le `return`).
- **Tourniquet** : défiler une tâche, `tranche` = plus petit de `quantum` et `reste[t]`, `temps += tranche`, `reste[t] -= tranche` ; pas finie → renfiler, sinon heure de fin = `temps`.

## Pièges

- `tab[start + size]` et `start++` sans `% capacity` : marche jusqu'à ce que la file fasse le tour, puis sort du tableau. Tester plus de `capacity` enfilements au total.
- Défiler : lire `tab[start]` **avant** d'avancer `start`.
- Enfiler dans une file pleine : la fin tombe sur la tête, la plus ancienne est écrasée.
- Défiler une file vide : valeur sans sens, `size` à -1.
- Parcours `for (i = start; i < start + size; i++)` sans modulo : hors du tableau.
- `realloc` seul sur une file qui a fait le tour : les valeurs du début ne sont plus lues.
- Défiler le dernier maillon sans `dernier = NULL` : pointeur vers une mémoire rendue.
- Vider en mettant juste `premier = dernier = NULL` : fuite mémoire.
- Enfiler et défiler du même côté : c'est une pile.
