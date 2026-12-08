#include <stdlib.h>

static Cell *aide_liste(const int *valeurs, int n) {
    Cell *start = NULL;
    for (int i = n - 1; i >= 0; i--) {
        Cell *c = malloc(sizeof(Cell));
        if (c == NULL) {
            exit(EXIT_FAILURE);
        }
        c->value = valeurs[i];
        c->next = start;
        start = c;
    }
    return start;
}

static int aide_egale(Cell *start, const int *valeurs, int n) {
    for (int i = 0; i < n; i++) {
        if (start == NULL || start->value != valeurs[i]) {
            return 0;
        }
        start = start->next;
    }
    return start == NULL;
}

static void aide_liberer(Cell *start) {
    while (start != NULL) {
        Cell *suivant = start->next;
        free(start);
        start = suivant;
    }
}

int main(void) {
    Cell *a = aide_liste((int[]){1, 1, 3, 5, 5, 5, 8}, 7);
    Cell *debut = a;
    VERIFIER_EGAL(retirerDoublons(a), 3, "dans 1 -> 1 -> 3 -> 5 -> 5 -> 5 -> 8, trois maillons sont en trop");
    VERIFIER(aide_egale(a, (int[]){1, 3, 5, 8}, 4), "il reste 1 -> 3 -> 5 -> 8");
    VERIFIER_EGAL(a, debut, "le premier maillon est gardé : le début de la liste ne change pas");
    aide_liberer(a);

    Cell *b = aide_liste((int[]){2, 4, 6}, 3);
    VERIFIER_EGAL(retirerDoublons(b), 0, "2 -> 4 -> 6 n'a pas de doublon");
    VERIFIER(aide_egale(b, (int[]){2, 4, 6}, 3), "2 -> 4 -> 6 ne change pas");
    aide_liberer(b);

    VERIFIER_EGAL(retirerDoublons(NULL), 0, "une liste vide n'a pas de doublon (et ne plante pas)");

    Cell *c = aide_liste((int[]){9, 9, 9, 9}, 4);
    VERIFIER_EGAL(retirerDoublons(c), 3, "9 -> 9 -> 9 -> 9 : trois exemplaires en trop");
    VERIFIER(aide_egale(c, (int[]){9}, 1), "il reste un seul 9");
    aide_liberer(c);

    Cell *l = aide_liste((int[]){3, 7}, 2);
    VERIFIER_EGAL(insererTrieSansDoublon(&l, 5), 1, "insérer 5 dans 3 -> 7 ajoute un maillon");
    VERIFIER(aide_egale(l, (int[]){3, 5, 7}, 3), "on obtient 3 -> 5 -> 7");
    VERIFIER_EGAL(insererTrieSansDoublon(&l, 1), 1, "insérer 1 (plus petit que tout) ajoute un maillon");
    VERIFIER(aide_egale(l, (int[]){1, 3, 5, 7}, 4), "1 devient le premier maillon : 1 -> 3 -> 5 -> 7");
    VERIFIER_EGAL(insererTrieSansDoublon(&l, 9), 1, "insérer 9 (plus grand que tout) ajoute un maillon");
    VERIFIER(aide_egale(l, (int[]){1, 3, 5, 7, 9}, 5), "9 va à la fin : 1 -> 3 -> 5 -> 7 -> 9");
    VERIFIER_EGAL(insererTrieSansDoublon(&l, 5), 0, "insérer 5, déjà présent, renvoie 0");
    VERIFIER_EGAL(insererTrieSansDoublon(&l, 1), 0, "insérer 1, déjà présent au début, renvoie 0");
    VERIFIER_EGAL(insererTrieSansDoublon(&l, 9), 0, "insérer 9, déjà présent à la fin, renvoie 0");
    VERIFIER(aide_egale(l, (int[]){1, 3, 5, 7, 9}, 5), "les doublons refusés ne changent pas la liste");
    aide_liberer(l);

    Cell *v = NULL;
    VERIFIER_EGAL(insererTrieSansDoublon(&v, 4), 1, "insérer 4 dans une liste vide ajoute un maillon");
    VERIFIER(aide_egale(v, (int[]){4}, 1), "la liste vide devient la liste 4");
    aide_liberer(v);

    Cell *g = NULL;
    int ajouts = 0;
    for (int i = 0; i < 300; i++) {
        ajouts += insererTrieSansDoublon(&g, (i * 37) % 100);
    }
    int trie = 1;
    int compte = 0;
    for (Cell *cur = g; cur != NULL; cur = cur->next) {
        if (cur->next != NULL && cur->value >= cur->next->value) {
            trie = 0;
        }
        compte++;
    }
    VERIFIER(ajouts == 100 && compte == 100 && trie, "300 insertions de valeurs entre 0 et 99 : 100 maillons, triés, sans doublon");
    aide_liberer(g);
    VERIFIER_SANS_FUITE();
    return BILAN();
}
