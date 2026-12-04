# Tri par tas

## Définitions

- **Arbre binaire** : chaque nœud a au plus deux enfants.
- **Tas** : arbre binaire **complet** (niveaux remplis, le dernier de gauche à droite, sans trou) et **ordonné**.
- **Tas max** : chaque nœud `>=` ses enfants ; maximum à la racine. **Tas min** : chaque nœud `<=` ses enfants ; minimum à la racine.
- Aucun ordre entre deux **frères**.
- **File de priorité** : retirer le maximum encore et encore (le tas).
- **Feuille** : case sans enfant, à partir de l'indice `n / 2`.
- **Hauteur** : environ `log₂ n` niveaux (un million de cases : 20 niveaux).

## Syntaxe

| Qui ? | Indice (tableau à partir de 0) |
|---|---|
| enfant gauche | `2 * i + 1` (existe si `< taille`) |
| enfant droit | `2 * i + 2` (existe si `< taille`) |
| parent | `(i - 1) / 2` (division entière) |

```c
for (int i = 1; i < n; i++) {
    if (t[i] > t[(i - 1) / 2]) return 0;
}
return 1;
```

```c
void remonter(int *t, int i) {
    while (i > 0 && t[i] > t[(i - 1) / 2]) {
        echanger(t, i, (i - 1) / 2);
        i = (i - 1) / 2;
    }
}
```

```c
void descendre(int *t, int taille, int i) {
    while (2 * i + 1 < taille) {
        int enfant = 2 * i + 1;
        if (enfant + 1 < taille && t[enfant + 1] > t[enfant]) enfant++;
        if (t[enfant] <= t[i]) return;
        echanger(t, i, enfant);
        i = enfant;
    }
}
```

```c
void triParTas(int *t, int n) {
    for (int i = n / 2 - 1; i >= 0; i--) descendre(t, n, i);
    for (int fin = n - 1; fin > 0; fin--) {
        echanger(t, 0, fin);
        descendre(t, fin, 0);
    }
}
```

## Méthodes

- **Insérer** : valeur dans la première case libre (fin), `taille + 1`, puis **remonter** tant qu'elle est plus grande que son parent.
- **Retirer la racine** : échanger la racine avec la dernière case, `taille - 1`, puis **descendre** la nouvelle racine avec la **nouvelle** taille vers le **plus grand** enfant tant qu'il est plus grand.
- **Construire en partant du bas** : `descendre(t, n, i)` pour `i` de `n / 2 - 1` **jusqu'à 0 compris**, dans cet ordre.
- **Construire par insertions** : `remonter(t, i)` pour `i` de 1 à `n - 1` (donne un autre tas).
- **Tri par tas** : construire un tas max ; puis `n - 1` fois : racine échangée avec la fin du tas, tas d'une case de moins, descente. Tas max → ordre croissant ; tas min → décroissant.
- **Avec des tailles** : insertions pour `taille` de 2 à `n`, retraits pour `taille` de `n` à 2.
- **k plus petites** : construire un tas **min** (descente vers le **plus petit** enfant), retirer la racine `k` fois.

## Complexités

| Opération | Coût |
|---|---|
| Lire le maximum `t[0]` | `O(1)` |
| Insérer (remontée) | `O(log n)` |
| Retirer la racine (descente) | `O(log n)` |
| Construire par insertions | `O(n log n)` |
| Construire en partant du bas | `O(n)` |
| k plus petites (tas min) | `O(n + k log n)` |

| Tri | Meilleur / moyen / pire | Mémoire | Stable |
|---|---|---|---|
| Fusion | `O(n log n)` | `O(n)` | oui |
| Rapide | `O(n log n)`, pire `O(n²)` | pile d'appels | non |
| **Tas** | `O(n log n)` dans tous les cas | `O(1)`, en place, sans récursivité | non |

## Pièges

- Formules d'un tableau qui commence à 1 (`2i`, `2i + 1`, `i / 2`) : fausses en C.
- Lire un enfant sans tester `2 * i + 1 < taille` / `enfant + 1 < taille`.
- Insérer à la racine au lieu de la fin ; oublier d'augmenter la taille.
- Descente avec l'ancienne taille : l'ancien maximum remonte dans le tas.
- Toujours échanger avec l'enfant gauche : faux si le droit est plus grand.
- Continuer la descente depuis `i` au lieu de `i = enfant`.
- Construction de la racine vers le bas, ou sans la case 0 : ce n'est pas un tas.
- Boucle de retraits arrêtée trop tôt (`taille` jusqu'à 3) : deux dernières cases mal rangées.
- Un tas peut avoir le maximum à la racine sans être un tas : vérifier **chaque** case.
