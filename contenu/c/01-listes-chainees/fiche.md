# Listes chaînées

## Définitions

- **Liste chaînée** : conteneur séquentiel dont les éléments sont éparpillés en mémoire, reliés par des pointeurs.
- **Maillon** (*node*, *cell*) : une **valeur** + un pointeur **`next`** vers le maillon suivant.
- **`start`** : pointe sur le premier maillon. Le dernier a `next == NULL`.
- **Liste vide** : `start == NULL`. Un seul maillon : `start->next == NULL`.
- **Accès aléatoire** : accès à n'importe quelle position i.
- La liste ne stocke pas sa taille : la compter coûte `O(N)`.

## Syntaxe

```c
typedef struct cell {
    int value;
    struct cell *next;
} Cell;
```

```c
Cell *creerCell(int valeur) {
    Cell *c = malloc(sizeof(Cell));
    if (c == NULL) {
        exit(EXIT_FAILURE);
    }
    c->value = valeur;
    c->next = NULL;
    return c;
}
```

- Relier à la main : `a->next = b;` accroche `b` derrière `a`.

```c
Cell *cur = start;
while (cur != NULL) {
    resultat = resultat + cur->value;
    cur = cur->next;
}
```

```c
Cell *insererDebut(Cell *start, int valeur) {
    Cell *nouveau = creerCell(valeur);
    nouveau->next = start;
    return nouveau;
}
```

- Appel : `start = insererDebut(start, 3);`
- Version `Cell **` : `insererDebut(&liste, 3);`, et `*start` partout dans la fonction.

```c
int sommeRec(Cell *c) {
    if (c == NULL) {
        return 0;
    }
    return c->value + sommeRec(c->next);
}
```

## Méthodes

| But | Départ | À chaque maillon | Liste vide |
|---|---|---|---|
| somme | `0` | `+ cur->value` | 0 |
| produit | `1` | `* cur->value` | 1 |
| taille | `0` | `+ 1` | 0 |
| afficher | rien | `printf` de `cur->value` | seulement la fin |

| Condition | `cur` s'arrête | Sert à |
|---|---|---|
| `while (cur != NULL)` | après le dernier | traiter tous les maillons |
| `while (cur->next != NULL)` | **sur** le dernier | trouver le dernier (écarter la liste vide avant) |

- Affichage : ce qui se répète dans la boucle, ce qui apparaît une fois avant ou après.
- Avant `p->next->next` : tester `p == NULL || p->next == NULL` (dans cet ordre).
- Avant-dernier : écarter les listes de moins de 2 maillons, puis avancer tant que `cur->next->next != NULL`.
- Récursif : cas d'arrêt `c == NULL` d'abord, puis premier maillon combiné avec l'appel sur `c->next`.
- Changer `start` dans une fonction : **renvoyer** le nouveau début ou recevoir un **`Cell **`**.
- L'insertion en début inverse l'ordre : pour garder l'ordre, insérer de la dernière valeur à la première (tableau parcouru de `n - 1` à `0`).

## Complexités

| Opération | Tableau | Liste chaînée |
|---|---|---|
| Accès au premier | `O(1)` | `O(1)` |
| Accès au dernier | `O(1)` | `O(N)` (`O(1)` avec pointeur de fin) |
| Accès à la position i | `O(1)` | `O(N)` |
| Insertion en début | `O(N)` (décalage) | `O(1)` |
| Insertion en fin | `O(1)`, `O(N)` s'il faut agrandir | `O(N)` (`O(1)` avec pointeur de fin) |
| Suppression en début | `O(N)` | `O(1)` |
| Suppression en fin | `O(1)` | `O(N)` |
| Parcours | `O(N)` | `O(N)` |
| Recherche | `O(log N)` si trié, sinon `O(N)` | `O(N)` (pas de dichotomie) |

- Construire N valeurs : en début `O(N)`, en fin `O(N²)`.
- Récursif : temps `O(N)`, mais mémoire `O(N)` (un appel en attente par maillon) ; boucle : presque rien.
- Tableau qui grandit : **doubler la capacité** rend les recopies rares.
- Min / max d'une liste triée croissante : min `O(1)` (premier), max `O(N)` (dernier).

| Variante | En plus | Gain |
|---|---|---|
| Pointeur de fin | adresse du dernier | insertion en fin `O(1)` (suppression en fin reste `O(N)`) |
| Avec taille | compteur | taille en `O(1)` |
| Doublement chaînée | `prev` dans chaque maillon | suppression en fin `O(1)` |
| Circulaire | dernier → premier | s'arrêter quand `cur` revient au premier |

## Pièges

- Avancer `start` au lieu de `cur` : on perd le début (et fuite mémoire).
- `cur->value` avec `cur == NULL` : erreur de segmentation. Penser à la liste vide.
- `next` non initialisé après `malloc`.
- `start = nouveau` **avant** `nouveau->next = start` : le maillon pointe sur lui-même, liste perdue.
- `insererDebut(start, 3);` sans `start =` : maillon perdu.
- `(*cur)->next` : parenthèses obligatoires avec `Cell **`.
- Récursion sans cas d'arrêt : compile, puis plante ; très longue liste : débordement de pile.
- Libérer : garder `suivant = start->next` **avant** `free(start)`.
