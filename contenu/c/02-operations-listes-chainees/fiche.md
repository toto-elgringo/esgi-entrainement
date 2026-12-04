# Opérations sur les listes chaînées

## Définitions

- **`Cell **start`** : nécessaire si la fonction peut **changer le premier maillon** (appel `f(&liste)`). Lecture ou modification après le premier : `Cell *` suffit.
- **Autre écriture** : `Cell *f(Cell *start, …)` renvoie le nouveau début, appel `start = f(start);`.
- **`prev`** : pointeur sur le maillon **d'avant**, indispensable pour insérer ou supprimer au milieu.
- **Maillon bidon** : variable locale `Cell` placée devant un résultat pour ne pas traiter à part le premier maillon.

## Syntaxe

```c
void supprimerDebut(Cell **start) {
    if (*start == NULL) return;
    Cell *ancien = *start;
    *start = ancien->next;
    free(ancien);
}
```

```c
void insererApres(Cell *maillon, int valeur) {
    Cell *nouveau = creerCell(valeur);
    nouveau->next = maillon->next;
    maillon->next = nouveau;
}
```

```c
Cell *prev = *start;
while (prev->next != NULL && prev->next->value != valeur) {
    prev = prev->next;
}
Cell *cible = prev->next;
prev->next = cible->next;
free(cible);
```

```c
while (cur != NULL) {
    Cell *suivant = cur->next;
    free(cur);
    cur = suivant;
}
*start = NULL;
```

```c
Cell *prev = NULL;
while (cur != NULL) {
    Cell *suivant = cur->next;
    cur->next = prev;
    prev = cur;
    cur = suivant;
}
```

```c
Cell bidon;
bidon.next = NULL;
Cell *fin = &bidon;
fin->next = (a != NULL) ? a : b;
return bidon.next;
```

## Méthodes

| Opération | Principe | Complexité |
|---|---|---|
| Rechercher | `return cur;` dès qu'on trouve, `return NULL;` après la boucle | `O(N)` |
| Compter | compteur à 0, `+1` si la condition est vraie, pas de `return` dans la boucle | `O(N)` |
| Maximum / minimum | démarrer à `start->value`, comparer avec les suivants (liste non vide) | `O(N)` |
| Position i | `while (cur != NULL && i < position)` ; trop court → `NULL` | `O(i)` |
| Supprimer en début | garder l'adresse, avancer le début, `free` | `O(1)` |
| Insérer en fin | liste vide → `*start = nouveau` ; sinon s'arrêter **sur** le dernier (`cur->next != NULL`) | `O(N)`, `O(1)` avec pointeur de fin |
| Supprimer en fin | vide : rien ; un maillon : `free`, `*start = NULL` ; sinon `prev` jusqu'à `prev->next->next == NULL`, `free(prev->next)`, `prev->next = NULL` | `O(N)` même avec pointeur de fin |
| Insérer après un maillon | `nouveau->next = m->next;` puis `m->next = nouveau;` | `O(1)` |
| Insérer en position `pos` | `pos <= 0` ou liste vide → début ; sinon `prev` part du premier, `i = 1`, avance tant que `i < pos` et `prev->next != NULL`, insérer après | `O(pos)` |
| Insérer dans une liste triée | vide ou `valeur <= premier` → début ; sinon avancer `prev` tant que `prev->next != NULL && prev->next->value < valeur`, insérer après | `O(N)` |
| Supprimer une valeur | premier maillon → `supprimerDebut` ; sinon `prev` juste avant la cible, la sauter, `free` ; absente → rien | `O(N)` |
| Libérer la liste | `suivant`, `free`, avancer ; puis `*start = NULL` | `O(N)` |
| Inverser | `prev`, `cur`, `suivant` ; renvoyer `prev` ; appel `liste = inverser(liste);` | `O(N)`, mémoire `O(1)` |
| Fusionner deux triées | comparer les têtes (`<=`), accrocher la plus petite à `fin`, accrocher le reste, renvoyer `bidon.next` ; aucun `malloc` | `O(N + M)`, mémoire `O(1)` |
| Afficher à l'envers | récursif : cas `c == NULL`, appel sur `c->next`, **puis** `printf` | `O(N)` |

- Insérer N valeurs avec l'insertion triée = **tri par insertion**, `O(N²)`.
- Récursion : ce qui est **avant** l'appel se fait dans l'ordre, ce qui est **après** dans l'ordre inverse.

## Pièges

- Lire `ancien->next` ou `cur->next` **après** `free` : interdit, sauvegarder avant.
- Retirer un maillon sans `free` (`*start = (*start)->next;`, `return start->next;`, `prev->next = NULL;`) : fuite.
- `prev->next = NULL;` **puis** `free(prev->next);` : on libère `NULL`, maillon perdu. Libérer d'abord.
- Insertion : `m->next = nouveau` en premier → le nouveau pointe sur lui-même, la suite est perdue.
- Supprimer en fin sur un seul maillon : `prev->next->next` lit `NULL`, traiter ce cas à part.
- Ordre des tests : `prev->next != NULL && prev->next->value < valeur` (le `&&` s'arrête au premier faux).
- Position : s'arrêter sur le maillon `pos - 1` (avec `pos = 1`, `prev` ne bouge pas).
- `obtenirElement(start, i)` dans une boucle : `O(N²)`.
- Maximum démarré à 0 : faux pour des valeurs négatives ; liste vide : `start->value` plante.
- `inverser(liste);` sans `liste =` : il ne reste qu'un maillon visible.
- Après une fusion, libérer **le résultat** seulement (pas `a` ni `b` en plus : double `free`).
- `free(start)` seul ne libère que le premier maillon.
