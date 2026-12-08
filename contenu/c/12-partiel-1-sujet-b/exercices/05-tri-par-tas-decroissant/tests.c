#include <stdlib.h>

static int aide_egal(const int *t, const int *attendu, int n) {
    for (int i = 0; i < n; i++) {
        if (t[i] != attendu[i]) {
            return 0;
        }
    }
    return 1;
}

static int aide_est_tas_min(const int *t, int n) {
    for (int i = 1; i < n; i++) {
        if (t[(i - 1) / 2] > t[i]) {
            return 0;
        }
    }
    return 1;
}

int main(void) {
    int a[] = {9, 2, 4, 5, 3, 8, 6};
    descendreMin(a, 7, 0);
    VERIFIER(aide_egal(a, (int[]){2, 3, 4, 5, 9, 8, 6}, 7), "descendreMin(t, 7, 0) sur 9 2 4 5 3 8 6 donne 2 3 4 5 9 8 6");
    VERIFIER(aide_est_tas_min(a, 7), "après la descente, le tableau est un tas min");

    int b[] = {7, 1, 2, 0};
    descendreMin(b, 3, 0);
    VERIFIER(aide_egal(b, (int[]){1, 7, 2, 0}, 4), "avec taille = 3, la case 3 (valeur 0) est hors du tas : on ne la regarde pas");

    int c[] = {5, 4, 9};
    descendreMin(c, 2, 0);
    VERIFIER(aide_egal(c, (int[]){4, 5, 9}, 3), "un seul enfant (taille 2) : 5 descend sous 4, le 9 hors du tas ne bouge pas");

    int d[] = {1, 3, 2};
    descendreMin(d, 3, 0);
    VERIFIER(aide_egal(d, (int[]){1, 3, 2}, 3), "la racine 1 est déjà plus petite que ses enfants : rien ne bouge");

    int e[] = {9, 2, 4, 5, 3, 8, 6};
    triDecroissant(e, 7);
    VERIFIER(aide_egal(e, (int[]){9, 8, 6, 5, 4, 3, 2}, 7), "9 2 4 5 3 8 6 trié dans l'ordre décroissant donne 9 8 6 5 4 3 2");

    int f[] = {4, 4, 1, 7, 1, 4};
    triDecroissant(f, 6);
    VERIFIER(aide_egal(f, (int[]){7, 4, 4, 4, 1, 1}, 6), "avec des doublons : 7 4 4 4 1 1");

    int g[] = {1, 2, 3, 4, 5};
    triDecroissant(g, 5);
    VERIFIER(aide_egal(g, (int[]){5, 4, 3, 2, 1}, 5), "un tableau croissant est retourné : 5 4 3 2 1");

    int un[] = {42};
    triDecroissant(un, 1);
    VERIFIER_EGAL(un[0], 42, "un tableau d'une case ne change pas");

    int n = 200000;
    int *grand = malloc((size_t)n * sizeof(int));
    if (grand == NULL) {
        return 1;
    }
    long long somme = 0;
    for (int i = 0; i < n; i++) {
        grand[i] = (int)(((long long)i * 7919) % 100003);
        somme += grand[i];
    }
    triDecroissant(grand, n);
    int decroissant = 1;
    long long sommeApres = 0;
    for (int i = 0; i < n; i++) {
        sommeApres += grand[i];
        if (i > 0 && grand[i - 1] < grand[i]) {
            decroissant = 0;
        }
    }
    VERIFIER(decroissant, "200 000 valeurs mélangées sont triées dans l'ordre décroissant");
    VERIFIER_EGAL(sommeApres, somme, "aucune valeur n'est perdue ni copiée deux fois");
    free(grand);
    return BILAN();
}
