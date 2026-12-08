#include <stdio.h>

typedef struct {
    int *tab;
    int start;
    int size;
    int capacity;
} Queue;

typedef struct {
    int *tab;
    int size;
    int capacity;
} Stack;

int empiler(Stack *s, int valeur) {
    if (s->size == s->capacity) {
        return 0;
    }
    s->tab[s->size] = valeur;
    s->size++;
    return 1;
}

int depiler(Stack *s, int *valeur) {
    if (s->size == 0) {
        return 0;
    }
    s->size--;
    *valeur = s->tab[s->size];
    return 1;
}

int enfiler(Queue *q, int valeur) {
    if (q->size == q->capacity) {
        return 0;
    }
    q->tab[(q->start + q->size) % q->capacity] = valeur;
    q->size++;
    return 1;
}

int defiler(Queue *q, int *valeur) {
    if (q->size == 0) {
        return 0;
    }
    *valeur = q->tab[q->start];
    q->start = (q->start + 1) % q->capacity;
    q->size--;
    return 1;
}

void inverserFile(Queue *q, Stack *s) {
    int valeur;
    while (defiler(q, &valeur)) {
        empiler(s, valeur);
    }
    while (depiler(s, &valeur)) {
        enfiler(q, valeur);
    }
}

int main(void) {
    int casesFile[4];
    int casesPile[4];
    Queue file = {casesFile, 0, 0, 4};
    Stack pile = {casesPile, 0, 4};
    for (int i = 1; i <= 4; i++) {
        enfiler(&file, i);
    }
    inverserFile(&file, &pile);
    int v;
    while (defiler(&file, &v)) {
        printf("%d ", v);
    }
    printf("\n");
    return 0;
}
