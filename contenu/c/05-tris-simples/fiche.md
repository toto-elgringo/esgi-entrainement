# Tris simples

## Définitions

- **Tri en place** : pas de deuxième tableau, mémoire en plus `O(1)`. Les six tris du chapitre sont en place.
- **Tri stable** : deux valeurs **égales** gardent leur ordre de départ.
- **Meilleur / pire cas** : souvent tableau déjà trié / trié à l'envers.
- **Inversion** : paire `i < j` avec `tab[i] > tab[j]` (strictement). Trié : 0 ; à l'envers : `n(n - 1) / 2`.
- **Lièvre** : grande valeur au début (remonte en un passage). **Tortue** : petite valeur à la fin (recule d'une case par passage dans le tri à bulles).
- **Arrêt anticipé** : un passage sans échange prouve que le tableau est trié.

## Complexités

| Tri | Meilleur | Pire | Échanges (pire) | Mémoire | Stable |
|---|---|---|---|---|---|
| Sélection | `O(n²)` | `O(n²)` | `n - 1` | `O(1)` | non |
| Bulles (avec arrêt) | `O(n)` | `O(n²)` | `n(n - 1) / 2` | `O(1)` | oui |
| Insertion | `O(n)` | `O(n²)` | `n(n - 1) / 2` décalages | `O(1)` | oui |
| Pair-impair | `O(n)` | `O(n²)` | `n(n - 1) / 2` | `O(1)` | oui |
| Cocktail | `O(n)` | `O(n²)` | `n(n - 1) / 2` | `O(1)` | oui |
| Peigne | `O(n log n)` | `O(n²)` | variable | `O(1)` | non |

- Sélection : toujours `n(n - 1) / 2` comparaisons.
- Bulles, pair-impair, cocktail : exactement **un échange par inversion** (insertion : un décalage par inversion).
- Petits tableaux : tri par insertion. Gros tableaux : tri en `O(n log n)`.

## Méthodes

- **Sélection** : pour `i` de 0 à `n - 2`, trouver la **position** du minimum de `[i, n[`, l'échanger avec `tab[i]` si `pos_min != i`.
- **Bulles** : comparer chaque case à sa voisine de droite, échanger si `>` ; la zone raccourcit d'une case par passage (le maximum arrive au bout) ; s'arrêter après un passage sans échange.
- **Insertion** : mettre `tab[i]` de côté, décaler vers la droite les valeurs **strictement** plus grandes en partant de la droite, écrire la valeur dans le trou.
- **Pair-impair** : phase paire `(0,1) (2,3)…` puis phase impaire `(1,2) (3,4)…` ; s'arrêter après un **tour complet** sans échange. Paires indépendantes : parallélisable.
- **Cocktail** : aller (maximum placé en `fin`, `fin--`), retour (minimum placé en `debut`, `debut++`) ; arrêt dès qu'un passage ne fait aucun échange.
- **Peigne** : `ecart` part de `n`, devient `ecart * 10 / 13` (au moins 1) à chaque passage ; comparer `tab[i]` et `tab[i + ecart]` ; continuer tant que `ecart > 1 || echange`.
- **Compter les inversions** : deux boucles, `j` part de `i + 1`, compter `tab[i] > tab[j]`.
- **Ordre décroissant stable** : décaler tant que la valeur de gauche est **strictement plus petite**.

## Syntaxe

```c
void echanger(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
```

```c
for (size_t fin = n; fin > 1; fin--) {
    int echange = 0;
    for (size_t j = 0; j + 1 < fin; j++) {
        if (tab[j] > tab[j + 1]) { echanger(&tab[j], &tab[j + 1]); echange = 1; }
    }
    if (!echange) return;
}
```

```c
for (size_t i = 1; i < n; i++) {
    int valeur = tab[i];
    size_t j = i;
    while (j > 0 && tab[j - 1] > valeur) { tab[j] = tab[j - 1]; j--; }
    tab[j] = valeur;
}
```

- Structures : `Colis c = colis[i];` copie toute la fiche ; comparer le champ `colis[j - 1].poids > c.poids`.
- Plusieurs compteurs : paramètres `size_t *comparaisons`, mettre `*p = 0` au début, puis `(*p)++`.

## Pièges

- `echanger` sans `temp` : la même valeur partout. Passer des valeurs au lieu d'adresses : rien ne change.
- `i < n - 1` avec `size_t` et `n == 0` : énorme. Écrire `i + 1 < n`.
- Bulles avec `j < fin` : compare une case hors zone. Borne `j + 1 < fin`.
- `echange = 0` à remettre au **début de chaque passage**.
- Insertion : tester `j > 0` **avant** `tab[j - 1]` ; `>=` au lieu de `>` casse la stabilité.
- Pair-impair avec `i < n` : lit `tab[n]` et peut faire entrer une valeur étrangère. S'arrêter après une seule phase : faux.
- Cocktail : `if (n < 2) return;` avant `fin = n - 1`.
- Peigne : sans `if (ecart < 1) ecart = 1;` l'écart tombe à 0 ; `while (ecart > 1)` seul s'arrête trop tôt.
- `return tab;` dans une fonction `void` : erreur de compilation.
- `*compteur++` fait avancer le pointeur : écrire `(*compteur)++`.
