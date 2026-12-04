# Matrices et produit matriciel

## Définitions

- **Matrice $m \times n$** : tableau de $m$ lignes et $n$ colonnes. $a_{ij}$ = ligne $i$, colonne $j$ (toujours la ligne d'abord).
- **Matrice carrée** : $m = n$. **Diagonale** : les cases $a_{11}, a_{22}, \dots$
- **Identité $I_n$** : $1$ sur la diagonale, $0$ ailleurs. $A I_n = I_n A = A$.
- **Inverse** : $B = A^{-1}$ si $AB = BA = I_n$.
- **Transposée $A^T$** : lignes ↔ colonnes, $(A^T)_{ij} = a_{ji}$. Taille $m \times n \to n \times m$.
- **Symétrique** : $A^T = A$ (miroir par rapport à la diagonale).
- **Application linéaire** : $f(\vec u + \vec v) = f(\vec u) + f(\vec v)$ et $f(\lambda \vec u) = \lambda f(\vec u)$.

## Formules

| Opération | Règle | Condition |
|---|---|---|
| Somme | $(A + B)_{ij} = a_{ij} + b_{ij}$ | même taille |
| Par un nombre | $(\lambda A)_{ij} = \lambda\, a_{ij}$ | toujours |
| Produit | $(AB)_{ij} = \sum_k a_{ik}\, b_{kj}$ (ligne $i$ × colonne $j$) | colonnes de $A$ = lignes de $B$ |
| Taille du produit | $(m \times n)(n \times p) = m \times p$ | |
| Transposée d'un produit | $(AB)^T = B^T A^T$ | |
| Matrice × vecteur | $A\vec x = x_1 C_1 + x_2 C_2 + \dots$ (colonnes $C_j$ de $A$) | $\vec x$ a une coordonnée par colonne |
| Composition | « $f$ puis $g$ » $= g \circ f \to BA$ | la 1re étape est **à droite** |

- $AA^T$ ($m \times m$) et $A^TA$ ($n \times n$) existent toujours et sont **symétriques**.
- **Matrice d'une application linéaire** : colonnes $= f(e_1), f(e_2), \dots$
- **Couche de neurones** : $\vec y = W\vec x + \vec b$ (colonnes de $W$ = entrées, lignes = sorties).
- **Adjacence** : $(A^2)_{ij}$ = nombre de chemins de longueur 2 de $i$ à $j$.
- **Confusion** : ligne = classe réelle, colonne = classe prédite, diagonale = bien classés.

## Pièges

- $AB \neq BA$ en général (et l'un peut exister sans l'autre).
- Linéaire ⇒ $f(\vec 0) = \vec 0$, mais la réciproque est fausse ($x^2$). Constante, produit $xy$, carré : **pas** linéaire.
- Les images $f(e_j)$ se rangent en **colonnes**, pas en lignes.
