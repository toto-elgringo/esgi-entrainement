#include <stdio.h>
#include <stdlib.h>

typedef struct {
    char nom[16];
    int note;
} Eleve;

void fusionner(Eleve *t, Eleve *aux, int debut, int milieu, int fin) {
    int i = debut;
    int j = milieu;
    int k = debut;
    while (i < milieu && j < fin) {
        if (t[i].note >= t[j].note) {
            aux[k] = t[i];
            i++;
        } else {
            aux[k] = t[j];
            j++;
        }
        k++;
    }
    while (i < milieu) {
        aux[k] = t[i];
        i++;
        k++;
    }
    while (j < fin) {
        aux[k] = t[j];
        j++;
        k++;
    }
    for (k = debut; k < fin; k++) {
        t[k] = aux[k];
    }
}

void trierPartie(Eleve *t, Eleve *aux, int debut, int fin) {
    if (fin - debut < 2) {
        return;
    }
    int milieu = debut + (fin - debut) / 2;
    trierPartie(t, aux, debut, milieu);
    trierPartie(t, aux, milieu, fin);
    fusionner(t, aux, debut, milieu, fin);
}

void classer(Eleve *t, int n) {
    if (n < 2) {
        return;
    }
    Eleve *aux = malloc((size_t)n * sizeof(Eleve));
    if (aux == NULL) {
        exit(EXIT_FAILURE);
    }
    trierPartie(t, aux, 0, n);
    free(aux);
}

int main(void) {
    Eleve classe[] = {{"Ali", 12}, {"Bea", 15}, {"Cyril", 12}, {"Dina", 18}, {"Eva", 15}};
    classer(classe, 5);
    for (int i = 0; i < 5; i++) {
        printf("%s %d\n", classe[i].nom, classe[i].note);
    }
    return 0;
}
