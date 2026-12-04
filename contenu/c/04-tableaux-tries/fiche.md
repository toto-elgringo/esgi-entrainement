# Tableaux triés et recherche

## Définitions

- **Tableau trié** (croissant) : `tab[0] <= tab[1] <= … <= tab[n - 1]`.
- **Recherche séquentielle** : lire les cases une par une ; renvoie la position ou `-1`.
- **Recherche dichotomique** : comparer au milieu, garder la bonne moitié ; tableau **trié** obligatoire.
- **Égalité** (ici) : même taille, mêmes valeurs **le même nombre de fois**, ordre quelconque.
- **Fusion** : construire un tableau trié à partir de deux tableaux triés.
- **Stable** : les valeurs égales gardent leur ordre d'origine (fusion avec `<=`).

## Complexités

| Problème | Non trié | Trié |
|---|---|---|
| Minimum / maximum | `O(n)` | `O(1)` : `tab[0]` / `tab[n - 1]` |
| Chercher une valeur | `O(n)` | `O(log n)` |
| Égalité de deux tableaux | `O(n²)` (marquage), `O(n log n)` (trier des copies) | `O(n)` |
| Fusionner | trier le tout | `O(na + nb)` |
| Ajouter une valeur | `O(1)` à la fin | `O(n)` (trouver la place + décaler) |

- Dichotomie : environ `log₂(n)` tours (1 000 → 10, un million → 20, un milliard → 30).

## Syntaxe

```c
int min = tab[0];
for (size_t i = 1; i < n; i++) {
    if (tab[i] < min) {
        min = tab[i];
    }
}
```

```c
for (size_t i = 0; i < n; i++) {
    if (tab[i] == valeur) {
        return (int)i;
    }
}
return -1;
```

```c
size_t debut = 0;
size_t fin = n;
while (debut < fin) {
    size_t milieu = debut + (fin - debut) / 2;
    if (tab[milieu] == valeur) return (int)milieu;
    if (valeur < tab[milieu]) fin = milieu;
    else debut = milieu + 1;
}
return -1;
```

| Dichotomie | Zone | Condition | Gauche | Droite |
|---|---|---|---|---|
| fermée (`int`) | `[debut, fin]`, `fin = n - 1` | `debut <= fin` | `fin = milieu - 1` | `debut = milieu + 1` |
| semi-ouverte (`size_t`) | `[debut, fin[`, `fin = n` | `debut < fin` | `fin = milieu` | `debut = milieu + 1` |

```c
static int comparer(const void *x, const void *y) {
    int a = *(const int *)x;
    int b = *(const int *)y;
    return (a > b) - (a < b);
}
```

```c
int *copie = malloc(n * sizeof *copie);
if (copie == NULL) return 0;
memcpy(copie, tab, n * sizeof *copie);
qsort(copie, n, sizeof *copie, comparer);
free(copie);
```

| Outil | En-tête | Rôle |
|---|---|---|
| `malloc(octets)` | `<stdlib.h>` | réserve, `NULL` si échec |
| `memcpy(dest, src, octets)` | `<string.h>` | recopie des octets |
| `qsort(tab, n, taille_case, comparer)` | `<stdlib.h>` | trie, `O(n log n)` en moyenne |
| `free(adresse)` | `<stdlib.h>` | rend la mémoire |

- `comparer` : négatif si le premier va avant, 0 si égaux, positif sinon.
- `res[k++] = a[i++];` : copie, puis avance `k` et `i`.

## Méthodes

- **Égalité triée** : `na != nb` → 0 ; puis case par case avec `i < n`, `return 0` à la première différence, `return 1` après la boucle.
- **Égalité non triée** : trier des **copies** puis comparer case par case ; ou tableau `utilise` pour marquer chaque case de `b` déjà associée.
- **Fusion** : indices `i`, `j`, `k` ; tant que `i < na && j < nb`, copier la plus petite tête (`a[i] <= b[j]`) ; puis recopier le reste de `a`, puis de `b`.
- **Fusion allouée** : `malloc((na + nb) * sizeof(int))`, tester `NULL` ; l'appelant fait le `free`.
- **Fonction qui renvoie un tableau alloué** : `n == 0` → `NULL` ; `malloc` testé ; remplir ; `return` ; l'appelant libère.
- **Ajouter dans un trié** : trouver la première valeur plus grande, décaler depuis la fin, écrire.
- **Médiane** : trier une copie, prendre `copie[n / 2]`.

## Pièges

- Minimum démarré à `0` : faux résultat ; tableau vide : `tab[0]` n'existe pas.
- Position : `-1` pour absent (`0` est une vraie position) ; oui / non : `1` ou `0`.
- `if (…) return 1; else return 0;` dans la boucle : seule la première case est regardée.
- Dichotomie sur un tableau non trié : réponse fausse.
- `debut = milieu` au lieu de `milieu + 1` : boucle infinie.
- `fin = milieu - 1` avec `size_t` et `milieu == 0` : énorme valeur, lecture hors tableau.
- `(debut + fin) / 2` peut dépasser le plus grand entier : écrire `debut + (fin - debut) / 2`.
- `i < n - 1` : oublie la dernière case, et boucle hors tableau si `n == 0`.
- Comparer les sommes ne prouve pas l'égalité (`1 6` et `3 4`).
- `a - b` dans `comparer` : dépassement possible.
- Trier directement les tableaux reçus (`const`) : interdit, travailler sur des copies.
- `malloc(0)` peut renvoyer `NULL` : traiter `n == 0` avant d'allouer.
- Chaque `malloc` réussi a son `free`, même sur un `return` anticipé.
