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
    Cell *a = aide_liste((int[]){3, 5, 3, 8, 3}, 5);
    VERIFIER_EGAL(supprimerTout(&a, 3), 3, "dans 3 -> 5 -> 3 -> 8 -> 3, on retire trois fois 3");
    VERIFIER(aide_egale(a, (int[]){5, 8}, 2), "il reste 5 -> 8");
    VERIFIER_EGAL(supprimerTout(&a, 4), 0, "4 est absent de 5 -> 8 : rien n'est retiré");
    VERIFIER(aide_egale(a, (int[]){5, 8}, 2), "la liste 5 -> 8 n'a pas changé");
    aide_liberer(a);

    Cell *b = aide_liste((int[]){7, 7, 1, 7, 7, 4}, 6);
    VERIFIER_EGAL(supprimerTout(&b, 7), 4, "dans 7 -> 7 -> 1 -> 7 -> 7 -> 4, on retire quatre fois 7");
    VERIFIER(aide_egale(b, (int[]){1, 4}, 2), "il reste 1 -> 4 (deux 7 à la suite au début et au milieu)");
    aide_liberer(b);

    Cell *c = aide_liste((int[]){2, 2, 2}, 3);
    VERIFIER_EGAL(supprimerTout(&c, 2), 3, "dans 2 -> 2 -> 2, on retire les trois maillons");
    VERIFIER_EGAL(c, NULL, "la liste devient vide : le début vaut NULL");

    Cell *vide = NULL;
    VERIFIER_EGAL(supprimerTout(&vide, 1), 0, "une liste vide : rien à retirer, pas de plantage");
    VERIFIER_EGAL(vide, NULL, "la liste vide reste vide");

    Cell *d = aide_liste((int[]){1, 9, 9}, 3);
    VERIFIER_EGAL(supprimerTout(&d, 9), 2, "dans 1 -> 9 -> 9, on retire les deux 9 de la fin");
    VERIFIER(aide_egale(d, (int[]){1}, 1), "il reste le seul maillon 1");
    aide_liberer(d);

    int grand[1000];
    for (int i = 0; i < 1000; i++) {
        grand[i] = i % 3;
    }
    Cell *e = aide_liste(grand, 1000);
    VERIFIER_EGAL(supprimerTout(&e, 0), 334, "sur 1 000 maillons 0, 1, 2, 0, 1, 2…, on retire 334 fois 0");
    int bon = 1;
    int compte = 0;
    for (Cell *cur = e; cur != NULL; cur = cur->next) {
        if (cur->value == 0) {
            bon = 0;
        }
        compte++;
    }
    VERIFIER(bon && compte == 666, "il reste 666 maillons, aucun ne vaut 0");
    aide_liberer(e);
    VERIFIER_SANS_FUITE();
    return BILAN();
}
