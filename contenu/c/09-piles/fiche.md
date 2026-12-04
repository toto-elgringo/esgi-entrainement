# Piles

## Définitions

- **Structure de données abstraite** : définie par ses opérations et leur comportement, pas par sa construction.
- **Pile** (*stack*) : **LIFO**, dernier entré, premier sorti ; on ajoute et on retire du **même côté** (le sommet).
- **File** (*queue*) : FIFO, premier entré, premier sorti.
- **Pile d'exécution** : un appel de fonction = un cadre empilé, une fin de fonction = un cadre dépilé ; récursion sans fin → **débordement** (*stack overflow*).
- **Notation polonaise inverse (NPI)** : l'opérateur après ses deux nombres (`3 4 +` = `3 + 4`), sans parenthèses.
- **O(1) amorti** : coût moyen sur une longue suite d'opérations.
- Usages : pile d'exécution, bouton Retour, Annuler, récursif → boucle, inverser, parenthèses, calculette NPI.

## Complexités

| Opération | En anglais | Coût |
|---|---|---|
| `estVide` | *isEmpty* | `O(1)` |
| `empiler` | *push* | `O(1)` (`O(1)` amorti avec doublement) |
| `depiler` | *pop* | `O(1)` |
| `sommet` | *top*, *peek* | `O(1)` |
| `estPleine` | *isFull* | `O(1)` (capacité fixe seulement) |
| Chercher une valeur | hors pile | `O(N)` |

| | Tableau | Liste chaînée |
|---|---|---|
| Opérations de pile | `O(1)` | `O(1)` |
| Capacité | fixe (ou doublée avec `realloc`) | illimitée |
| `estPleine` | nécessaire | inutile |
| i-ème valeur depuis le fond | `O(1)` | `O(N)` |
| Piège | débordement si pleine | fuite si pas de `free` en dépilant |

## Syntaxe

```c
typedef struct {
    int *tab;
    int size;
    int capacity;
} Stack;
```

| Opération (tableau) | Code |
|---|---|
| vide | `return s->size == 0;` |
| pleine | `return s->size >= s->capacity;` |
| empiler | `s->tab[s->size] = valeur; s->size++;` |
| dépiler | `s->size--; return s->tab[s->size];` |
| sommet | `return s->tab[s->size - 1];` |

```c
int depilerSur(Stack *s, int *valeur) {
    if (estVide(s)) return 0;
    s->size--;
    *valeur = s->tab[s->size];
    return 1;
}
```

```c
int *plusGrand = realloc(s->tab, 2 * s->capacity * sizeof(int));
if (plusGrand == NULL) exit(EXIT_FAILURE);
s->tab = plusGrand;
s->capacity = 2 * s->capacity;
```

- Créer : `malloc` de la structure puis du tableau. Libérer : `free(s->tab);` **puis** `free(s);`.

```c
void empilerListe(Cell **sommet, int valeur) {
    Cell *c = malloc(sizeof(Cell));
    if (c == NULL) exit(EXIT_FAILURE);
    c->value = valeur;
    c->next = *sommet;
    *sommet = c;
}
```

- Dépiler (liste) : `ancien = *sommet`, lire `ancien->value`, `*sommet = ancien->next`, `free(ancien)`.
- Pile chaînée vide : `sommet == NULL` ; vider : `while (*sommet != NULL) depilerListe(sommet);`.
- `enum { DIVISION_OK, DIVISION_PAR_ZERO };` : constantes 0, 1… pour nommer des codes de retour.

## Méthodes

- **Tableau** : `size` = nombre de valeurs = première case libre ; sommet en `tab[size - 1]`, fond en `tab[0]`.
- **Liste** : le sommet est le **premier maillon** (insertion et suppression en tête, `O(1)`).
- **Version sûre** : tester d'abord ; impossible → `return 0` sans rien modifier (ni `size` ni `*valeur`).
- **Pile qui grandit** : si `size == capacity`, `realloc` vers le **double** dans une variable à part, tester `NULL`, mettre à jour pointeur et capacité, **puis** écrire.
- **Afficher** : du fond, `i` de 0 à `size - 1` ; du dessus, `i` de `size - 1` à 0 ; puis `\n`.
- **Inverser un texte** : empiler chaque caractère jusqu'à `'\0'`, dépiler tout en écrivant, finir par `'\0'`.
- **Parenthèses** : ouvrante → empiler ; fermante → échec si pile vide ou sommet d'un autre type, sinon dépiler ; à la fin, équilibré **seulement si** la pile est vide.
- **NPI** : chiffre → empiler (`c - '0'`) ; opérateur → dépiler **droite** puis **gauche**, empiler `gauche op droite` ; fin : 0 nombre → pas assez, 1 → résultat, plus → trop (`if / else if / else`) ; symbole inconnu testé avant la pile.
- **Nombre à plusieurs chiffres** : `nombre = nombre * 10 + (c - '0')`, avancer `i` soi-même.
- **Fonction à code** : renvoyer le code d'erreur dès qu'un problème apparaît ; écrire `*resultat` seulement si tout a réussi.

## Pièges

- Empiler dans une pile pleine : écriture hors du tableau, sans erreur signalée.
- Dépiler / lire le sommet d'une pile vide : `tab[-1]`.
- `tab[size]` n'est pas le sommet (case libre).
- `estPleine` avec `==` : ne protège pas si `size` a dépassé.
- Afficher jusqu'à `capacity` : valeurs hors pile ; oublier le `\n`.
- `notes = realloc(notes, …)` : si `NULL`, l'ancien tableau est perdu (fuite) ; taille en **octets**.
- `free(s)` avant `free(s->tab)` : lecture d'une mémoire rendue.
- Pile chaînée : `free` avant de lire `value` et `next` ; dépiler sans `free` (fuite).
- NPI : `8 3 -` = `8 - 3` (le premier dépilé est à droite) ; dernier `else` qui traite tout symbole comme `x`.
- Plusieurs `if` successifs sur `size` après un `depiler` : plusieurs messages ; utiliser `else if`.
