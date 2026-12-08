#include <stdio.h>

int premiereOccurrence(const int *t, int n, int valeur) {
    int debut = 0;
    int fin = n - 1;
    int reponse = -1;
    while (debut <= fin) {
        int milieu = debut + (fin - debut) / 2;
        if (t[milieu] == valeur) {
            reponse = milieu;
            fin = milieu - 1;
        } else if (t[milieu] < valeur) {
            debut = milieu + 1;
        } else {
            fin = milieu - 1;
        }
    }
    return reponse;
}

int derniereOccurrence(const int *t, int n, int valeur) {
    int debut = 0;
    int fin = n - 1;
    int reponse = -1;
    while (debut <= fin) {
        int milieu = debut + (fin - debut) / 2;
        if (t[milieu] == valeur) {
            reponse = milieu;
            debut = milieu + 1;
        } else if (t[milieu] < valeur) {
            debut = milieu + 1;
        } else {
            fin = milieu - 1;
        }
    }
    return reponse;
}

int compterOccurrences(const int *t, int n, int valeur) {
    int premiere = premiereOccurrence(t, n, valeur);
    if (premiere == -1) {
        return 0;
    }
    return derniereOccurrence(t, n, valeur) - premiere + 1;
}

int main(void) {
    int t[] = {1, 3, 3, 3, 3, 6, 8, 8, 9};
    printf("première : %d\n", premiereOccurrence(t, 9, 3));
    printf("dernière : %d\n", derniereOccurrence(t, 9, 3));
    printf("nombre de 3 : %d\n", compterOccurrences(t, 9, 3));
    printf("nombre de 5 : %d\n", compterOccurrences(t, 9, 5));
    return 0;
}
