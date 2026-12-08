int main(void) {
    int zone[6] = {-1, -1, -1, -1, -1, -1};
    Queue q = {zone + 1, 0, 0, 4};
    VERIFIER_EGAL(enfiler(&q, 10), 1, "enfiler 10 dans une file vide réussit (renvoie 1)");
    enfiler(&q, 20);
    enfiler(&q, 30);
    VERIFIER_EGAL(enfiler(&q, 40), 1, "enfiler une quatrième valeur dans une file de capacité 4 réussit");
    VERIFIER_EGAL(enfiler(&q, 50), 0, "enfiler dans une file pleine renvoie 0");
    VERIFIER(q.size == 4 && zone[5] == -1, "la file pleine n'a pas changé et rien n'est écrit après le tableau");

    int v = -7;
    VERIFIER_EGAL(defiler(&q, &v), 1, "défiler une file non vide renvoie 1");
    VERIFIER_EGAL(v, 10, "la première valeur défilée est 10 (premier entré, premier sorti)");
    VERIFIER_EGAL(q.start, 1, "après un défilement, la tête est en case 1");
    VERIFIER_EGAL(enfiler(&q, 50), 1, "après un défilement, il y a de nouveau de la place");
    VERIFIER_EGAL(zone[1], 50, "50 est écrit dans la case 0, libérée par le défilement (la file tourne)");

    defiler(&q, &v);
    defiler(&q, &v);
    defiler(&q, &v);
    VERIFIER_EGAL(q.start, 0, "après avoir défilé la case 3, la tête revient en case 0");
    defiler(&q, &v);
    VERIFIER_EGAL(v, 50, "la dernière valeur défilée est 50");
    v = -7;
    VERIFIER_EGAL(defiler(&q, &v), 0, "défiler une file vide renvoie 0");
    VERIFIER(v == -7 && q.size == 0, "défiler une file vide ne touche ni à la valeur ni à la file");

    int casesF[5];
    int casesP[5];
    Queue f = {casesF, 3, 0, 5};
    Stack p = {casesP, 0, 5};
    for (int i = 1; i <= 4; i++) {
        enfiler(&f, i);
    }
    inverserFile(&f, &p);
    int ordre[4] = {0, 0, 0, 0};
    int n = 0;
    while (n < 4 && defiler(&f, &ordre[n])) {
        n++;
    }
    VERIFIER(n == 4 && ordre[0] == 4 && ordre[1] == 3 && ordre[2] == 2 && ordre[3] == 1, "la file 1 2 3 4 (qui commence en case 3) devient 4 3 2 1");
    VERIFIER_EGAL(p.size, 0, "après inverserFile, la pile est de nouveau vide");

    int casesG[3];
    int casesH[3];
    Queue g = {casesG, 0, 0, 3};
    Stack h = {casesH, 0, 3};
    inverserFile(&g, &h);
    VERIFIER_EGAL(g.size, 0, "retourner une file vide la laisse vide");
    enfiler(&g, 8);
    inverserFile(&g, &h);
    VERIFIER(g.size == 1 && defiler(&g, &v) && v == 8, "retourner une file d'une seule valeur ne la change pas");
    return BILAN();
}
