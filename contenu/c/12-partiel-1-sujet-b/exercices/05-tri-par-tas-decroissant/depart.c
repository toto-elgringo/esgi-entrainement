#include <stdio.h>

void echanger(int *t, int i, int j) {
    int temporaire = t[i];
    t[i] = t[j];
    t[j] = temporaire;
}

void descendreMin(int *t, int taille, int i) {
}

void triDecroissant(int *t, int n) {
}

int main(void) {
    int t[] = {9, 2, 4, 5, 3, 8, 6};
    triDecroissant(t, 7);
    for (int i = 0; i < 7; i++) {
        printf("%d ", t[i]);
    }
    printf("\n");
    return 0;
}
