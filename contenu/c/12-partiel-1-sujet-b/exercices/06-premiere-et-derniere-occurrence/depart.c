#include <stdio.h>

int premiereOccurrence(const int *t, int n, int valeur) {
    return -1;
}

int derniereOccurrence(const int *t, int n, int valeur) {
    return -1;
}

int compterOccurrences(const int *t, int n, int valeur) {
    return 0;
}

int main(void) {
    int t[] = {1, 3, 3, 3, 3, 6, 8, 8, 9};
    printf("première : %d\n", premiereOccurrence(t, 9, 3));
    printf("dernière : %d\n", derniereOccurrence(t, 9, 3));
    printf("nombre de 3 : %d\n", compterOccurrences(t, 9, 3));
    printf("nombre de 5 : %d\n", compterOccurrences(t, 9, 5));
    return 0;
}
