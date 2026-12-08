# Partiel 1 : sujet B

> [!info] Comment utiliser ce sujet
> 1. **Lance le chrono avant de commencer** : durée conseillée **2 h**, comme au partiel.
> 2. Fais tout le sujet **sans regarder ce cours** ni les indices : QCM et textes à trous sur une feuille, code dans l'éditeur.
> 3. Quand le temps est écoulé, entre tes réponses, lance les tests du code, puis lis les explications et les rappels ci-dessous.

Le sujet couvre tout le programme : pointeurs et mémoire, listes chaînées, complexité, tableaux triés et dichotomie, tris simples, tri fusion, tri rapide, tri par tas, piles et files.

## Déroulé du partiel

| Partie | Contenu | Temps conseillé |
|---|---|---|
| 1. QCM | 11 questions, une seule bonne réponse | 20 min |
| 2. Textes à trous | 6 phrases de cours, 3 fonctions C à compléter | 25 min |
| 3. Code | 3 exercices à écrire : liste chaînée triée, tri par tas décroissant, dichotomie | 75 min |

> [!tip] Ordre conseillé
> Commence par le QCM et les trous (des points rapides), puis le code. Pour chaque fonction à écrire, déroule d'abord l'exemple de l'énoncé à la main : tu sauras quoi tester.

Les exemples ci-dessous sont **différents** de ceux du sujet : ils montrent la méthode sans donner les réponses.

## 1. Tableau ou liste chaînée ?

| Opération | Tableau | Liste chaînée simple |
|---|---|---|
| Accès à la case i | O(1) | O(N) |
| Insertion ou suppression au début | O(N) (décaler) | O(1) |
| Ajout à la fin | O(1) s'il reste de la place | O(N) (aller au bout) |
| Recherche dans des données triées | O(log N) (dichotomie) | O(N) |
| Parcours complet | O(N) | O(N) |
| Première valeur | O(1) | O(1) |

**Exemple résolu :** supprimer la première valeur de `6 1 9 4`. Dans un tableau, il faut décaler 1, 9 et 4 d'une case vers la gauche : 3 copies pour 4 valeurs, O(N). Dans une liste chaînée, il suffit de faire pointer le début sur le deuxième maillon et de libérer le premier : O(1).

> [!tip] À retenir
> Le tableau gagne sur l'**accès** et la **recherche triée**, la liste chaînée sur le **début**. Ils sont à égalité pour le parcours et la première valeur.

## 2. Les tris : ce qu'il faut savoir par cœur

| Tri | Idée | Meilleur | Pire | Stable | En place |
|---|---|---|---|---|---|
| Sélection | choisir le minimum, l'échanger | O(N²) | O(N²) | non | oui |
| Insertion | glisser chaque valeur à sa place | O(N) | O(N²) | oui | oui |
| Bulles | échanger les voisines | O(N) avec arrêt | O(N²) | oui | oui |
| Fusion | couper, trier les moitiés, fusionner | O(N log N) | O(N log N) | oui | non (O(N)) |
| Rapide | partitionner autour d'un pivot | O(N log N) | O(N²) | non | oui |
| Par tas | construire un tas, retirer la racine | O(N log N) | O(N log N) | non | oui |

- **Parallélisable :** le tri fusion (deux moitiés indépendantes).
- **Toujours O(N²), même trié :** la sélection.

**Exemple résolu (niveaux du tri fusion) :** pour N = 32 : 32 → 16 → 8 → 4 → 2 → 1, soit 5 niveaux = log₂(32). Chaque niveau touche les 32 valeurs : 5 × 32 = 160 opérations, de l'ordre de N log N.

## 3. Le tas, à l'endroit et à l'envers

- **Tas max** : parent ≥ enfants, maximum en case 0. Le tri par tas avec un tas max range dans l'ordre **croissant** (le maximum part au fond à chaque tour).
- **Tas min** : parent ≤ enfants, minimum en case 0. Le même algorithme avec un tas min range dans l'ordre **décroissant**.

**Descendre une case** (tas max) : tant qu'elle a un enfant, on choisit le **plus grand** des enfants qui existent (`2i + 1 < taille`, `2i + 2 < taille`) ; s'il est plus grand que la case, on échange et on continue depuis lui, sinon on s'arrête.

**Exemple résolu (tas min) :** descendre la case 0 de `8 3 5 4 6` : enfants 3 et 5, le plus petit est 3 < 8, échange : `3 8 5 4 6` ; enfants de la case 1 : 4 et 6, le plus petit est 4 < 8, échange : `3 4 5 8 6` ; la case 3 n'a pas d'enfant, fini.

**Le tri par tas en deux temps :**

1. Construire : descendre chaque case de `n / 2 - 1` jusqu'à `0`.
2. Vider : pour `fin` de `n - 1` à `1`, échanger `t[0]` et `t[fin]`, puis descendre la case 0 dans un tas de taille `fin`.

> [!warning] Piège
> Lors du vidage, les cases à partir de `fin` sont déjà rangées : la descente ne doit **jamais** les regarder. C'est pour ça qu'on passe la taille du tas en paramètre.

## 4. Dichotomie : trouver la première occurrence

La dichotomie classique s'arrête dès qu'elle trouve la valeur, n'importe laquelle des copies. Pour la **première** (ou la dernière), on ne s'arrête pas : on note la position et on continue d'un côté.

**Exemple résolu :** première occurrence de 4 dans `1 4 4 4 9` (indices 0 à 4).

| `debut` | `fin` | `milieu` | `t[milieu]` | Action | Réponse retenue |
|---|---|---|---|---|---|
| 0 | 4 | 2 | 4 | égal : on retient 2, on cherche à gauche, `fin = 1` | 2 |
| 0 | 1 | 0 | 1 | 1 < 4 : `debut = 1` | 2 |
| 1 | 1 | 1 | 4 | égal : on retient 1, `fin = 0` | 1 |

La boucle s'arrête (`debut > fin`) : la première occurrence est en 1. Chaque tour coupe la zone en deux : O(log N), même si la valeur est présente un million de fois.

## 5. Pile, file et notation polonaise inverse

- **Pile** (LIFO) : on ajoute et on retire au **sommet**. **File** (FIFO) : on ajoute à la **fin**, on retire en **tête**.
- File circulaire : fin = `(start + size) % capacity`, et la tête avance avec `start = (start + 1) % capacity`.

**Exemple résolu (notation polonaise inverse) :** `5 1 2 + 4 * +`. On empile 5, 1, 2 ; `+` dépile 2 et 1, empile 3 ; on empile 4 ; `*` dépile 4 et 3, empile 12 ; `+` dépile 12 et 5, empile **17**.

## 6. Pointeurs et mémoire : les pièges

1. `&x` = adresse de `x` ; `*p` = valeur pointée ; `p + 1`, `p++` et `p[1]` avancent d'**une case** (pas d'un octet).
2. **Exemple résolu :** `int t[] = {4, 8, 15}; int *p = t; p[2] = 1; p++;` → `t` vaut `4 8 1` et `*p` vaut 8.
3. Pour changer le début d'une liste dans une fonction : paramètre `Cell **start`, et on écrit `*start = …`.
4. **Insérer dans une liste triée** avec un `Cell **lien` : on avance `lien = &(*lien)->next` tant que la valeur pointée est plus petite. À la fin, `nouveau->next = *lien; *lien = nouveau;` marche aussi bien au début, au milieu et à la fin.
5. Un `malloc` = un `free`. Pour libérer : `suivant = cur->next;` **puis** `free(cur);`.

> [!tip] À retenir
> Pour chaque fonction de liste, teste à la main : liste vide, un seul maillon, valeur au début, valeur à la fin, valeurs en double.
