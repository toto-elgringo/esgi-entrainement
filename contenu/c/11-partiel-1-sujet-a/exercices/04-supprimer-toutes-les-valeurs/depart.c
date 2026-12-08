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

int supprimerTout(Cell **start, int valeur) {
    return 0;
}

int main(void) {
    int valeurs[] = {7, 7, 1, 7, 7, 4};
    Cell *liste = NULL;
    for (int i = 5; i >= 0; i--) {
        Cell *c = creerCell(valeurs[i]);
        c->next = liste;
        liste = c;
    }
    int retires = supprimerTout(&liste, 7);
    printf("%d maillons retirés : ", retires);
    for (Cell *cur = liste; cur != NULL; cur = cur->next) {
        printf("%d -> ", cur->value);
    }
    printf("NULL\n");
    libererListe(liste);
    return 0;
}
