#include <stdio.h>
#include <stdlib.h>

typedef struct {
    char nom[16];
    int note;
} Eleve;

void classer(Eleve *t, int n) {
}

int main(void) {
    Eleve classe[] = {{"Ali", 12}, {"Bea", 15}, {"Cyril", 12}, {"Dina", 18}, {"Eva", 15}};
    classer(classe, 5);
    for (int i = 0; i < 5; i++) {
        printf("%s %d\n", classe[i].nom, classe[i].note);
    }
    return 0;
}
