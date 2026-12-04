# Rappels : pointeurs et mémoire

## Définitions

- **Adresse** : numéro de la case mémoire d'une variable.
- **Pointeur** : variable qui contient une adresse (`int *p`).
- **Passage par valeur** : une fonction reçoit toujours une **copie** de ses paramètres.
- **Passage par adresse** : on donne `&x` pour que la fonction puisse modifier `x`.
- **`NULL`** : adresse spéciale « aucune case » (pas de valeur, pas trouvé, fin de liste).
- **Structure** : plusieurs champs regroupés sous un nom (`typedef struct { … } Nom;`).
- **Pile** : variables locales, détruites à la fin de la fonction.
- **Tas** : mémoire réservée par `malloc`, gardée jusqu'au `free`.
- Suivre un pointeur coûte `O(1)`.

## Syntaxe

| Écriture | Sens |
|---|---|
| `int *p` | déclaration : `p` est un pointeur vers un `int` |
| `&n` | adresse de `n` |
| `*p = 50` | écrit dans la variable pointée |
| `p = &b` | change **où** montre `p` |
| `s.champ` | champ d'une structure |
| `p->champ` | champ d'une structure pointée, = `(*p).champ` |
| `sizeof(type)` | taille en octets (`%zu` dans `printf`) |

| Paramètre | Appel avec `int x;` |
|---|---|
| `int a` | `f(x)` |
| `int *a` | `f(&x)` |

```c
void echanger(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}
```

```c
typedef struct cell {
    int value;
    struct cell *next;
} Cell;
```

```c
Rectangle *r = malloc(sizeof(Rectangle));
if (r == NULL) {
    exit(EXIT_FAILURE);
}
r->largeur = 1;
free(r);
r = NULL;
```

- Tableau sur le tas : `int *t = malloc(n * sizeof(int));` puis `t[i]` ; l'appelant fait le `free`.
- `const int *t` : la fonction promet de ne pas modifier le tableau.
- Plusieurs résultats : paramètres pointeurs à remplir (`int *quotient, int *reste`).
- Tailles courantes (64 bits) : `char` 1, `int` 4, `double` 8, pointeur 8 octets.

## Méthodes

- Allocation : `malloc` → tester `NULL` → remplir **tous** les champs → utiliser → `free` → pointeur à `NULL`.
- Un `malloc` = exactement un `free`.
- Variable déjà pointeur (`Rectangle *salle`) : on la passe **sans** `&`.

## Pièges

- `*p` ou `p->…` avec `p == NULL` : erreur de segmentation. Tester `p != NULL` avant.
- `return &locale;` : adresse d'une variable de la pile, invalide après la fonction.
- `malloc(6)` réserve 6 octets, pas 6 `int` : toujours `n * sizeof(type)`.
- `free(r)` ne change pas `r` et ne met pas la zone à zéro.
- `*r.champ` = `*(r.champ)` : ne compile pas, écrire `r->champ`.
- Dans la struct, écrire `struct cell *next` (le nom court `Cell` n'existe pas encore).
- **Fuite mémoire** (oubli de `free`), **utilisation après `free`**, **double `free`**, **mémoire non initialisée** (`malloc` ne met pas à zéro).
- Une fuite fait rater l'exercice : la plateforme compte les `malloc` / `free`.
