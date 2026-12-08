# Partiel 1 : sujet A

> [!info] Comment utiliser ce sujet
> 1. **Lance le chrono avant de commencer** : durée conseillée **2 h**, comme au partiel.
> 2. Fais tout le sujet **sans regarder ce cours** ni les indices : QCM et textes à trous sur une feuille, code dans l'éditeur.
> 3. Quand le temps est écoulé, entre tes réponses, lance les tests du code, puis lis les explications et les rappels ci-dessous.

Le sujet couvre tout le programme : pointeurs et mémoire, listes chaînées, complexité, tableaux triés et dichotomie, tris simples, tri fusion, tri rapide, tri par tas, piles et files.

## Déroulé du partiel

| Partie | Contenu | Temps conseillé |
|---|---|---|
| 1. QCM | 10 questions, une seule bonne réponse | 20 min |
| 2. Textes à trous | 5 phrases de cours, 3 fonctions C à compléter | 25 min |
| 3. Code | 3 fonctions à écrire : liste chaînée, tri fusion stable, file et pile | 75 min |

> [!tip] Ordre conseillé
> Commence par le QCM et les trous (des points rapides), puis le code. Dans la partie code, écris d'abord les cas simples (liste vide, file vide) : ce sont souvent eux qui font tomber les tests.

Les exemples ci-dessous sont **différents** de ceux du sujet : ils montrent la méthode sans donner les réponses.

## 1. Trouver une complexité sans calcul

**Méthode :** compte combien de cases il faut **toucher** quand N grandit.

| On touche… | Complexité | Exemple |
|---|---|---|
| une seule case | O(1) | lire `t[5]`, empiler, insérer au début d'une liste |
| la moitié de ce qui reste, à chaque tour | O(log N) | dichotomie, descendre dans un tas |
| chaque case une fois | O(N) | chercher dans un tableau non trié, aller à la fin d'une liste |
| chaque case, et pour chacune un « log » | O(N log N) | tri fusion, tri par tas |
| chaque case, et pour chacune toutes les autres | O(N²) | tris simples |

**Exemple résolu :** chercher le minimum dans une liste chaînée **non triée** de N maillons. Il faut regarder chaque maillon une fois (le minimum peut être n'importe où) : O(N). Si la liste est **triée** par ordre croissant, le minimum est le premier maillon : O(1).

> [!tip] À retenir
> log₂(1 000) ≈ 10, log₂(1 000 000) ≈ 20 : une dichotomie sur un million de valeurs fait une vingtaine de tours.

## 2. Le tableau des tris

| Tri | Meilleur cas | Pire cas | Mémoire en plus | Stable | En place |
|---|---|---|---|---|---|
| Sélection | O(N²) | O(N²) | O(1) | non | oui |
| Insertion | O(N) (déjà trié) | O(N²) | O(1) | oui | oui |
| Bulles (avec arrêt) | O(N) (déjà trié) | O(N²) | O(1) | oui | oui |
| Fusion | O(N log N) | O(N log N) | O(N) | oui | non |
| Rapide | O(N log N) | **O(N²)** | O(log N) (la pile d'appels) | non | oui |
| Par tas | O(N log N) | O(N log N) | O(1) | non | oui |

- **Stable** : deux valeurs égales gardent leur ordre de départ. **Exemple :** des élèves rangés par nom, `Lou 14, Max 12, Noa 14`, triés par note décroissante de façon stable donnent `Lou 14, Noa 14, Max 12` (Lou reste devant Noa).
- **En place** : pas de deuxième tableau.

> [!warning] Pièges classiques
> - Le tri rapide est le plus rapide **en moyenne**, mais pas garanti : pivot toujours extrême = O(N²).
> - Le tri fusion est garanti mais **pas** en place.
> - Le tri par tas est garanti **et** en place, mais pas stable.

### Rendre une fusion stable

Dans la fusion de deux moitiés, quand les deux valeurs comparées sont **égales**, on prend celle de **gauche** (elle était avant dans le tableau de départ).

**Exemple résolu :** fusionner (ordre croissant) `[2a, 5a]` et `[2b, 7]` :

| Gauche | Droite | Comparaison | On prend |
|---|---|---|---|
| 2a | 2b | égalité | **2a** (gauche) |
| 5a | 2b | 2b plus petit | 2b |
| 5a | 7 | 5a plus petit | 5a |
| fini | 7 | reste à droite | 7 |

Résultat : `2a 2b 5a 7`, le 2a reste devant le 2b. En C : `if (gauche[i] <= droite[j])` pour l'ordre croissant (`>=` pour l'ordre décroissant).

## 3. Dichotomie et partition

**Dichotomie** (tableau trié) avec `fin = n - 1` : on boucle `while (debut <= fin)`, on regarde `milieu = (debut + fin) / 2`, puis `fin = milieu - 1` ou `debut = milieu + 1`.

**Exemple résolu :** chercher 40 dans `3 11 17 25 40 52` (n = 6). `milieu = 2` (17 < 40, `debut = 3`), `milieu = 4` (40, trouvé).

**Partition** (tri rapide) : le pivot finit à l'indice égal au **nombre de valeurs plus petites** que lui. **Exemple :** dans `8 3 10 5 6`, pivot 6 : les plus petits sont 3 et 5, le pivot finit en case 2.

## 4. Le tas dans un tableau

- Enfants de la case `i` : `2i + 1` et `2i + 2`. Parent : `(i - 1) / 2`.
- Tas **max** : chaque parent est plus grand ou égal à ses enfants, le maximum est en case 0.

**Exemple résolu :** parent de la case 12 : `(12 - 1) / 2 = 5` (division entière). Vérification : enfants de 5 = 11 et 12.

## 5. Pile et file dans un tableau

| | Pile (LIFO) | File (FIFO) circulaire |
|---|---|---|
| Champs | `tab`, `size`, `capacity` | `tab`, `start`, `size`, `capacity` |
| Vide | `size == 0` | `size == 0` |
| Pleine | `size == capacity` | `size == capacity` |
| Ajouter | `tab[size] = v; size++;` | `tab[(start + size) % capacity] = v; size++;` |
| Retirer | `size--; v = tab[size];` | `v = tab[start]; start = (start + 1) % capacity; size--;` |

**Exemple résolu :** file avec `capacity = 6`, `start = 4`, `size = 3`. Les valeurs sont en cases 4, 5, 0. On enfile en `(4 + 3) % 6 = 1`. On défile la case 4, puis `start = 5`.

> [!warning] Les garde-fous
> Une fonction qui renvoie 0 ou 1 doit tester **avant** d'agir : `if (q->size == 0) return 0;` en premier, pour ne **rien** modifier quand l'opération est impossible.

## 6. Pointeurs et listes chaînées : les pièges

1. **Passage par valeur :** une fonction reçoit une **copie** de ses paramètres. Pour modifier une variable de l'appelant, on passe son adresse. Pour modifier le début d'une liste (`Cell *liste`), on passe `&liste` et la fonction reçoit un `Cell **start`.
2. **Sauvegarder avant de libérer :** `Cell *suivant = cur->next; free(cur); cur = suivant;`. Lire `cur->next` après `free(cur)` est une erreur.
3. **Retirer un maillon au milieu :** il faut le maillon **d'avant** (`prev`) : `prev->next = cible->next; free(cible);`.
4. **Retirer plusieurs maillons à la suite :** après une suppression, on **n'avance pas** `prev` : son nouveau suivant n'a pas encore été regardé.

**Exemple résolu :** retirer tous les nombres pairs de `5 -> 2 -> 4 -> 7`. `prev = 5` : son suivant 2 est pair, on le retire (`5 -> 4 -> 7`), `prev` reste sur 5 ; son suivant 4 est pair, on le retire (`5 -> 7`) ; son suivant 7 est impair, `prev` avance ; fini. Si on avait avancé `prev` après avoir retiré 2, on aurait sauté le 4.

> [!tip] À retenir
> Liste chaînée : pense toujours aux trois cas **liste vide**, **premier maillon concerné** (le début change), **maillon au milieu ou à la fin**.
