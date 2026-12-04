# Tri rapide

## Définitions

- **Tri rapide** (*quicksort*) : diviser pour régner ; partitionner autour d'un pivot, puis trier chaque côté. Rien à recoller à la fin.
- **Pivot** : valeur de référence choisie dans la portion.
- **Partition** : plus petites à gauche du pivot, plus grandes à droite ; le pivot est alors à sa **place définitive**.
- **Position finale du pivot** = nombre de valeurs **strictement** plus petites que lui (à partir de `debut`).
- **Médiane** : valeur du milieu une fois trié ; pivot idéal.
- **Sélection rapide** : trouver la valeur qui serait à l'indice `k` une fois trié (`k = 0` : minimum, `k = n / 2` : médiane pour `n` impair).

## Complexités

| | Tri rapide | Tri fusion |
|---|---|---|
| Meilleur / moyen | `O(n log n)` | `O(n log n)` |
| Pire | **`O(n²)`** (pivot toujours au bord) | `O(n log n)` |
| Mémoire en plus | en place, pile d'appels (`log n` en moyenne, `n` au pire) | `O(n)` |
| Stable | non | oui |

- Partition : `O(n)` ; `taille - 1` comparaisons, `2 + nombre de petites` échanges.
- Pire cas : `(n - 1) + (n - 2) + … + 1 = n(n - 1) / 2` comparaisons, `n` niveaux.
- Partition en trois zones : `fin - debut` tours, `O(n)` ; tableau d'une seule valeur trié en une partition.
- Sélection rapide : `O(n)` en moyenne (`n + n/2 + n/4 + … ≈ 2n`), `O(n²)` au pire.

## Méthodes

**Partition (Lomuto)** :
1. Échanger le pivot avec la dernière case `fin - 1`.
2. `position = debut`.
3. Pour `i` de `debut` à `fin - 2` : si `t[i] < pivot`, échanger `t[i]` et `t[position]`, `position++`.
4. Échanger `t[position]` et `t[fin - 1]`, renvoyer `position`.

**Tri rapide** : portion de 0 ou 1 case → fin ; pivot (milieu `debut + (fin - debut) / 2`) ; `p = partition(…)` ; trier `[debut, p)` puis `[p + 1, fin)` (sans la case `p`).

| Choix du pivot | Risque |
|---|---|
| première / dernière case | `O(n²)` sur un tableau déjà trié |
| case du milieu | bon sur un tableau trié |
| médiane de trois (`debut`, milieu, `fin - 1`) | évite les cas faciles ; renvoyer l'**indice** de la valeur du milieu |
| au hasard | aucun tableau mauvais à coup sûr |

**Trois zones** (`petits`, `i`, `grands = fin`), tant que `i < grands` :

| `t[i]` | Action |
|---|---|
| `< pivot` | échanger avec `t[petits]`, `petits++`, `i++` |
| `== pivot` | `i++` |
| `> pivot` | `grands--`, échanger avec `t[grands]`, **ne pas** avancer `i` |

Puis ne trier que `[debut, petits)` et `[grands, fin)`.

**Sélection rapide** (boucle) : partitionner `[debut, fin)` ; `p == k` → `t[p]` ; `k < p` → `fin = p` ; `k > p` → `debut = p + 1` ; une seule case → `t[k]`.

## Syntaxe

```c
int partition(int *t, int debut, int fin, int indicePivot) {
    int dernier = fin - 1;
    echanger(t, indicePivot, dernier);
    int position = debut;
    for (int i = debut; i < dernier; i++) {
        if (t[i] < t[dernier]) { echanger(t, i, position); position++; }
    }
    echanger(t, position, dernier);
    return position;
}
```

```c
void trierRapidePartie(int *t, int debut, int fin) {
    if (fin - debut <= 1) return;
    int p = partition(t, debut, fin, debut + (fin - debut) / 2);
    trierRapidePartie(t, debut, p);
    trierRapidePartie(t, p + 1, fin);
}
```

- Deux résultats : `int *finPetits, int *debutGrands`, puis `*finPetits = petits;` ; appel avec `&p, &g`.

## Pièges

- `position = 0` ou `i = 0` au lieu de `debut` : la partition sort de la portion.
- Comparer avec `t[indicePivot]` : le pivot est désormais en `fin - 1`.
- Oublier le dernier échange : le pivot reste au bout.
- Milieu `(fin - debut) / 2` sans `debut +` : pivot hors de la portion, tableau mal trié.
- Appel sur `[debut, p + 1)` : la portion ne rétrécit plus, débordement de pile.
- Beaucoup de valeurs égales avec deux zones : `O(n²)` ; utiliser trois zones.
- Trois zones : avancer `i` après un échange avec la droite saute une valeur non vue.
- Sélection : `k` est un **indice**, pas une valeur ; `debut = p` au lieu de `p + 1` peut bloquer.
- Pas stable : un échange à longue distance peut inverser deux valeurs égales.
