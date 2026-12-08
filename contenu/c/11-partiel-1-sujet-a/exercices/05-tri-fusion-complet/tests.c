#include <stdlib.h>
#include <string.h>

static int aide_ordre(const Eleve *t, int n, const char *const *noms) {
    for (int i = 0; i < n; i++) {
        if (strcmp(t[i].nom, noms[i]) != 0) {
            return 0;
        }
    }
    return 1;
}

int main(void) {
    Eleve a[] = {{"Ali", 12}, {"Bea", 15}, {"Cyril", 12}, {"Dina", 18}, {"Eva", 15}};
    classer(a, 5);
    VERIFIER_EGAL(a[0].nom, "Dina", "la meilleure note (Dina, 18) est en premier");
    VERIFIER(aide_ordre(a, 5, (const char *const[]){"Dina", "Bea", "Eva", "Ali", "Cyril"}), "ordre Dina, Bea, Eva, Ali, Cyril : les égalités gardent l'ordre de départ");

    Eleve b[] = {{"Zoe", 10}, {"Yann", 10}, {"Xavier", 10}, {"Wendy", 10}};
    classer(b, 4);
    VERIFIER(aide_ordre(b, 4, (const char *const[]){"Zoe", "Yann", "Xavier", "Wendy"}), "quatre notes égales : l'ordre ne change pas du tout (tri stable)");

    Eleve c[] = {{"Abel", 5}, {"Brune", 9}, {"Chloe", 14}, {"David", 20}};
    classer(c, 4);
    VERIFIER(aide_ordre(c, 4, (const char *const[]){"David", "Chloe", "Brune", "Abel"}), "notes croissantes 5, 9, 14, 20 : elles sont retournées");

    Eleve d[] = {{"Seul", 11}};
    classer(d, 1);
    VERIFIER(strcmp(d[0].nom, "Seul") == 0 && d[0].note == 11, "un seul élève : rien ne change");

    Eleve e[] = {{"Lea", 8}, {"Max", 16}, {"Noa", 8}, {"Oscar", 16}, {"Paul", 8}, {"Rose", 12}, {"Sam", 16}};
    classer(e, 7);
    VERIFIER(aide_ordre(e, 7, (const char *const[]){"Max", "Oscar", "Sam", "Rose", "Lea", "Noa", "Paul"}), "7 élèves avec trois 16 et trois 8 : stable et décroissant");

    int n = 100001;
    Eleve *g = malloc((size_t)n * sizeof(Eleve));
    if (g == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        g[i].note = (i * 8) % 21;
        g[i].nom[0] = 'e';
        g[i].nom[1] = '\0';
        memcpy(&g[i].nom[4], &i, sizeof(int));
    }
    classer(g, n);
    int decroissant = 1;
    int stable = 1;
    int compte[21] = {0};
    for (int i = 0; i < n; i++) {
        compte[g[i].note]++;
        if (i > 0) {
            int avant;
            int apres;
            memcpy(&avant, &g[i - 1].nom[4], sizeof(int));
            memcpy(&apres, &g[i].nom[4], sizeof(int));
            if (g[i - 1].note < g[i].note) {
                decroissant = 0;
            }
            if (g[i - 1].note == g[i].note && avant > apres) {
                stable = 0;
            }
        }
    }
    int comptes = 1;
    for (int note = 0; note < 21; note++) {
        if (compte[note] < 4761 || compte[note] > 4762) {
            comptes = 0;
        }
    }
    VERIFIER(decroissant, "100 001 élèves sont classés par note décroissante");
    VERIFIER(stable, "parmi ces 100 001 élèves, ceux de même note gardent leur ordre de départ");
    VERIFIER(comptes, "aucun élève n'a été perdu ni copié deux fois");
    free(g);
    VERIFIER_SANS_FUITE();
    return BILAN();
}
