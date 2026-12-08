Un professeur range ses élèves par ordre alphabétique dans un tableau de `Eleve` :

```c
typedef struct {
    char nom[16];
    int note;
} Eleve;
```

Écris `classer(t, n)` qui trie les `n` élèves par **note décroissante** (la meilleure note en premier), avec un **tri fusion** :

- le tri doit être **stable** : deux élèves qui ont la même note gardent leur ordre de départ (donc restent dans l'ordre alphabétique) ;
- tu peux écrire autant de fonctions que tu veux (par exemple une fusion et un tri récursif) ;
- un seul tableau brouillon de `n` cases, réservé avec `malloc` et libéré avec `free` (rien à réserver si `n < 2`) ;
- les tests classent jusqu'à 100 001 élèves : un tri en O(n²) serait beaucoup trop lent, il faut du O(n log n).

```text
avant : Ali 12, Bea 15, Cyril 12, Dina 18, Eva 15
après : Dina 18, Bea 15, Eva 15, Ali 12, Cyril 12
                 Bea avant Eva   Ali avant Cyril  (ordre de départ gardé)
```
