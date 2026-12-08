#include <stdlib.h>
#include <time.h>

int main(void) {
    int t[] = {1, 3, 3, 3, 3, 6, 8, 8, 9};
    VERIFIER_EGAL(premiereOccurrence(t, 9, 3), 1, "le premier 3 de 1 3 3 3 3 6 8 8 9 est à l'indice 1");
    VERIFIER_EGAL(derniereOccurrence(t, 9, 3), 4, "le dernier 3 est à l'indice 4");
    VERIFIER_EGAL(compterOccurrences(t, 9, 3), 4, "il y a quatre 3");
    VERIFIER_EGAL(premiereOccurrence(t, 9, 8), 6, "le premier 8 est à l'indice 6");
    VERIFIER_EGAL(derniereOccurrence(t, 9, 8), 7, "le dernier 8 est à l'indice 7");
    VERIFIER_EGAL(premiereOccurrence(t, 9, 1), 0, "1, la toute première case, est à l'indice 0");
    VERIFIER_EGAL(derniereOccurrence(t, 9, 9), 8, "9, la toute dernière case, est à l'indice 8");
    VERIFIER_EGAL(compterOccurrences(t, 9, 6), 1, "il y a un seul 6");
    VERIFIER_EGAL(premiereOccurrence(t, 9, 5), -1, "5 est absent : premiereOccurrence renvoie -1");
    VERIFIER_EGAL(derniereOccurrence(t, 9, 0), -1, "0 (plus petit que tout) est absent : derniereOccurrence renvoie -1");
    VERIFIER_EGAL(compterOccurrences(t, 9, 10), 0, "10 (plus grand que tout) est absent : 0 occurrence");

    int pareil[] = {7, 7, 7, 7, 7};
    VERIFIER(premiereOccurrence(pareil, 5, 7) == 0 && derniereOccurrence(pareil, 5, 7) == 4, "dans 7 7 7 7 7, le premier 7 est en 0 et le dernier en 4");
    VERIFIER_EGAL(compterOccurrences(pareil, 5, 7), 5, "il y a cinq 7");

    int vide[1] = {0};
    VERIFIER_EGAL(compterOccurrences(vide, 0, 0), 0, "un tableau vide (n = 0) ne contient rien");

    int n = 5000000;
    int *grand = malloc((size_t)n * sizeof(int));
    if (grand == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        grand[i] = i < 10 ? 0 : (i < n - 10 ? 1 : 2);
    }
    clock_t avant = clock();
    int total = 0;
    for (int essai = 0; essai < 400; essai++) {
        total += compterOccurrences(grand, n, 1);
    }
    double secondes = (double)(clock() - avant) / CLOCKS_PER_SEC;
    VERIFIER_EGAL(total / 400, n - 20, "5 000 000 cases dont 4 999 980 valent 1 : on en compte 4 999 980");
    VERIFIER(secondes < 0.5, "400 comptages sur 5 000 000 cases prennent moins d'une demi-seconde (O(log n), pas O(n))");
    VERIFIER_EGAL(premiereOccurrence(grand, n, 2), n - 10, "le premier 2 est à l'indice 4 999 990");
    free(grand);
    return BILAN();
}
