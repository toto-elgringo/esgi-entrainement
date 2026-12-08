#include <stdio.h>
#include <stdlib.h>

typedef struct cell {
    int value;
    struct cell *next;
} Cell;

Cell *creerCell(int valeur) {
    Cell *c = malloc(sizeof(Cell));
    if (c == NULL) {
        exit(EXIT_FAILURE);
    }
    c->value = valeur;
    c->next = NULL;
    return c;
}

void libererListe(Cell *start) {
    while (start != NULL) {
        Cell *suivant = start->next;
        free(start);
        start = suivant;
    }
}

int retirerDoublons(Cell *start) {
    int retires = 0;
    Cell *cur = start;
    while (cur != NULL && cur->next != NULL) {
        if (cur->next->value == cur->value) {
            Cell *doublon = cur->next;
            cur->next = doublon->next;
            free(doublon);
            retires++;
        } else {
            cur = cur->next;
        }
    }
    return retires;
}

int insererTrieSansDoublon(Cell **start, int valeur) {
    Cell **lien = start;
    while (*lien != NULL && (*lien)->value < valeur) {
        lien = &(*lien)->next;
    }
    if (*lien != NULL && (*lien)->value == valeur) {
        return 0;
    }
    Cell *nouveau = creerCell(valeur);
    nouveau->next = *lien;
    *lien = nouveau;
    return 1;
}

int main(void) {
    Cell *liste = NULL;
    int valeurs[] = {5, 1, 8, 5, 3, 1};
    for (int i = 0; i < 6; i++) {
        printf("insérer %d : %d\n", valeurs[i], insererTrieSansDoublon(&liste, valeurs[i]));
    }
    for (Cell *cur = liste; cur != NULL; cur = cur->next) {
        printf("%d -> ", cur->value);
    }
    printf("NULL\n");
    libererListe(liste);
    return 0;
}
