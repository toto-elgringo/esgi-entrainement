# Tri fusion

## Définitions

- **Fusion** : à partir de deux tableaux triés, un seul tableau trié ; `O(na + nb)`.
- **Diviser pour régner** : couper en deux, trier chaque moitié (appel récursif), fusionner.
- **Fonction récursive** : un **cas de base** qui répond sans s'appeler + un appel sur un problème **plus petit**.
- **Portion `[debut, fin)`** : `debut` compris, `fin` exclu ; taille `fin - debut`.
- **Niveaux de découpage** : `log₂ n` arrondi au-dessus (en suivant la plus grande moitié `n - n / 2`).
- **Inversion** : paire `i < j` avec `t[i] > t[j]` (strictement).

## Complexités

| Tri fusion | |
|---|---|
| Meilleur / moyen / pire | `O(n log n)` dans tous les cas |
| Mémoire en plus | `O(n)` (tableau `aux`) : **pas en place** |
| Stable | oui, avec `<=` (gauche d'abord en cas d'égalité) |
| Parallélisable | oui, les deux moitiés sont indépendantes ; seule la fusion attend |

- `log₂ n` niveaux × `n` valeurs écrites par niveau (8 cases : 3 × 8 = 24).
- Compter les inversions : `O(n log n)` au lieu de `O(n²)`.

## Méthodes

1. Portion de 0 ou 1 case : déjà triée, on s'arrête.
2. `milieu = debut + (fin - debut) / 2`.
3. Trier `[debut, milieu)` (la gauche d'abord), puis `[milieu, fin)`.
4. Fusionner les deux moitiés dans `aux`, puis recopier `aux[debut .. fin - 1]` dans `t`.

- **Fusion** : comparer les deux premières valeurs restantes, prendre la plus petite (`<=` : celle de gauche si égalité), puis recopier la fin du tableau non vide.
- **Version itérative** : `largeur` = 1, 2, 4… tant que `largeur < n` ; pour `debut` = 0, `2 × largeur`… tant que `debut + largeur < n` : `milieu = debut + largeur`, `fin = min(debut + 2 × largeur, n)`, fusionner. Bloc sans voisin : rien à faire.
- **Inversions** : trier une **copie** par fusion ; chaque fois qu'on prend à **droite**, ajouter `milieu - i` (valeurs restantes à gauche). Total = inversions de la gauche + de la droite + entre les deux.

## Syntaxe

```c
while (i < na && j < nb) {
    if (a[i] <= b[j]) resultat[k++] = a[i++];
    else resultat[k++] = b[j++];
}
while (i < na) resultat[k++] = a[i++];
while (j < nb) resultat[k++] = b[j++];
```

```c
void trierPartie(int *t, int *aux, int debut, int fin) {
    if (fin - debut <= 1) return;
    int milieu = debut + (fin - debut) / 2;
    trierPartie(t, aux, debut, milieu);
    trierPartie(t, aux, milieu, fin);
    fusionnerParties(t, aux, debut, milieu, fin);
}
```

```c
void triFusion(int *t, int n) {
    if (n < 2) return;
    int *aux = malloc(n * sizeof(int));
    if (aux == NULL) exit(EXIT_FAILURE);
    trierPartie(t, aux, 0, n);
    free(aux);
}
```

- `resultat[k++] = a[i++];` : copie, puis `k` et `i` augmentent.
- Fiches : comparer un champ (`a[i].note <= b[j].note`), copier la structure entière.

## Pièges

- Oublier les deux `while` de fin : les valeurs restantes sont perdues.
- `<` au lieu de `<=` : toujours trié, mais **plus stable** ; et les inversions comptent les égalités à tort.
- `milieu = fin / 2` : faux dès que `debut != 0`, la même portion revient sans fin (débordement de pile).
- Fusionner directement dans `t` : écrase des valeurs pas encore lues ; passer par `aux`.
- Réserver `aux` à chaque appel au lieu d'une seule fois ; oublier le `free(aux)`.
- Récursion sans cas de base ou sans réduire le problème : débordement de pile.
- Niveaux : suivre la **plus grande** moitié, pas la plus petite.
- Nombre d'inversions : `long long` (près de 20 milliards pour 200 000 valeurs à l'envers).
- Compter les inversions sans modifier le tableau reçu : trier une copie (`malloc` / `free`).
