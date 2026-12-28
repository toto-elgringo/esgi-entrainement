# Complexité et tableaux

## Définitions

- **Algorithme** : problème + entrées + suite d'actions + résultat.
- **Complexité** : évolution du nombre d'opérations élémentaires en fonction de la taille `n`, notée en **grand O**.
- **Grand O** : on garde le terme qui grandit le plus vite, sans constante (`2n² + 7n + 3` → `O(n²)`).
- **Pire cas** : complexité donnée par défaut (souvent valeur absente ou tout au bout).
- **Complexité temporelle** : nombre d'opérations. **Spatiale** : mémoire en plus des données.
- **En place** : `O(1)` mémoire en plus.
- **Amorti** : coût moyen sur une longue suite d'opérations (ajout en fin avec doublement de capacité : `O(1)` amorti).
- **`log₂(n)`** : nombre de divisions par 2 pour passer de `n` à 1 (`2¹⁰ ≈ 1 000`, `2²⁰ ≈ 1 000 000`).
- **Tableau** : cases collées, même type, indices de `0` à `n - 1`. Adresse de `tab[i]` = adresse de `tab[0]` + `i` × taille d'une case → accès `O(1)`.
- **Capacité** : cases réservées. **Taille** `n` : cases utilisées, au début.
- **Portion `[debut, fin[`** : `debut` compris, `fin` non compris, `fin - debut` cases.

## Complexités

| Notation | Nom | Exemple |
|---|---|---|
| `O(1)` | constante | lire `t[i]` |
| `O(log n)` | logarithmique | dichotomie (couper en deux) |
| `O(n)` | linéaire | parcourir un tableau |
| `O(n log n)` | quasi linéaire | bons tris |
| `O(n²)` | quadratique | deux boucles imbriquées, tris simples |
| `O(2ⁿ)` | exponentielle | toutes les combinaisons |

- Sans boucle : `O(1)` ; boucle de `n` tours : `O(n)` ; deux boucles imbriquées : `O(n²)` (même `n(n - 1)/2`) ; boucle qui divise par 2 : `O(log n)` ; deux morceaux à la suite : le plus gros.

| Opération sur tableau | Début | Milieu | Fin |
|---|---|---|---|
| Accès | `O(1)` | `O(1)` | `O(1)` |
| Insertion | `O(n)` | `O(n)` | `O(1)` s'il reste de la place, sinon `O(n)` |
| Suppression | `O(n)` | `O(n)` | `O(1)` |

- Recherche, maximum, minimum dans un tableau non trié : `O(n)`.
- **Avec capacité** : cases libres à la fin. **Sans capacité** : bloc plein, ajouter = tout recopier ailleurs, `O(n)`. La capacité ne change que l'ajout **à la fin**.
- Réflexe : combien de cases touchées ? Une → `O(1)` ; la moitié à chaque tour → `O(log n)` ; toutes → `O(n)` ; toutes pour chacune → `O(n²)`.
- Tris : sélection, insertion, bulles `O(n²)` ; fusion, rapide (en moyenne), tas `O(n log n)`.

## Syntaxe

```c
void afficher(const int *tab, size_t n) {
    for (size_t i = 0; i < n; i++) {
        printf("%d ", tab[i]);
    }
}
```

- Taille d'un tableau déclaré **dans la même fonction** : `sizeof notes / sizeof notes[0]`.
- Moyenne : somme en `long long`, `(double)somme / n`, cas `n == 0` à part.
- Fonction qui change la taille : `size_t *n`, puis `(*n)++` / `(*n)--` ; renvoie `1` (fait) ou `0` (impossible).

```c
for (size_t i = *n; i > p; i--) {
    tab[i] = tab[i - 1];
}
tab[p] = v;
(*n)++;
```

```c
for (size_t i = p; i + 1 < *n; i++) {
    tab[i] = tab[i + 1];
}
(*n)--;
```

```c
size_t ecriture = 0;
for (size_t lecture = 0; lecture < n; lecture++) {
    if (tab[lecture] != valeur) {
        tab[ecriture++] = tab[lecture];
    }
}
```

## Méthodes

- **Insérer en `p`** : vérifier `*n < capacite` et `p <= *n`, décaler **depuis la fin** jusqu'à `p`, écrire, `(*n)++`. `n - p` copies.
- **Supprimer en `p`** : vérifier `p < *n`, décaler **depuis `p`** vers la gauche, `(*n)--`.
- **Filtrer** (retirer toutes les cases d'une sorte) : indices `lecture` et `ecriture`, une passe, `O(n)` ; `ecriture` = nouvelle taille.
- **Séparateur** : l'écrire **avant** chaque valeur sauf la première (`if (i > 0)`) ; crochets et retour à la ligne hors de la boucle.
- **Inverser** : échanger `tab[i]` et `tab[n - 1 - i]` pour `i < n / 2`. `O(n)`, en place.
- **Inverser `[debut, fin[`** : `gauche = debut`, `droite = fin - 1`, échanger et rapprocher tant que `debut + 1 < fin` (au moins deux cases).
- **Rotation à gauche de `k`** : `n == 0` → rien ; `k %= n` ; inverser `[0, k[`, inverser `[k, n[`, inverser `[0, n[`. `O(n)`, `O(1)` mémoire.

## Pièges

- `i <= n` : lit une case après la fin, sans erreur signalée.
- `sizeof tab` dans une fonction : taille d'un pointeur (8), pas du tableau. Toujours passer `n`.
- `size_t` non signé : `0 - 1` = plus grand `size_t`. `for (size_t i = n - 1; i >= 0; i--)` ne s'arrête jamais → `for (size_t i = n; i > 0; i--)` avec `tab[i - 1]`.
- Réécrire sans soustraction : `i < n - 1` → `i + 1 < n` ; `i > p - 1` → `i >= p`.
- Insérer en décalant de gauche à droite : la même valeur est recopiée partout.
- `*n--` recule l'adresse : écrire `(*n)--`.
- `int / int` = division entière ; `(double)(a / b)` trop tard, écrire `(double)a / b`.
- Somme de grands `int` : dépasse `INT_MAX` (≈ 2,1 milliards) → `long long`.
- Supprimer chaque occurrence une par une : `O(n²)`, et risque de sauter la case qui a glissé.
- Inverser jusqu'à `i < n` : le tableau revient à l'état de départ ; symétrique `n - i` : hors du tableau.
- `k % 0` : division par zéro.
