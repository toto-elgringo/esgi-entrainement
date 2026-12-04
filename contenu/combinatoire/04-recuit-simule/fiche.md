# Le recuit simulé

## Définitions

- **Recuit simulé** (*simulated annealing*, Kirkpatrick, Gelatt et Vecchi, **1983**) : descente + acceptation **contrôlée** de dégradations, réglée par une **température** $T$ qui baisse.
- **Recuit** (métallurgie) : chauffer puis refroidir **lentement** → cristal régulier. **Trempe** : refroidir brutalement → défauts = rester bloqué dans un minimum local.
- **Énergie** = coût (erreur) ; **température** = tolérance aux dégradations.
- **Explorer** (chaud) : aller loin, accepter des solutions moins bonnes. **Exploiter** (froid) : descendre au fond de la vallée courante.
- $\Delta E$ = **nouveau − ancien** : $\text{erreur}(s') - \text{erreur}(s)$.
- **Palier** : étape à température fixe (une ou plusieurs itérations), puis on refroidit.
- **Coefficient de refroidissement** $\alpha$ : on multiplie $T$ par $\alpha$ à chaque palier.

## Formules

| Notion | Formule |
|---|---|
| Règle de Metropolis (minimisation) | accepter si $r < e^{-\Delta E / T}$, $r$ tiré dans $[0, 1[$ |
| Écriture du cours | $P = \exp\left(\dfrac{\text{erreur}(t-1) - \text{erreur}(t)}{T}\right)$ |
| Maximisation d'un score $F$ | $\Delta E = F(n') - F(n)$ ; dégradation ($\Delta E < 0$) acceptée avec $e^{\Delta E / T}$ |
| Repère | $\Delta E = T \Rightarrow P = e^{-1} \approx 0{,}368$ |
| Refroidissement géométrique | $T \leftarrow \alpha T$, $T(k) = T_0 \alpha^k$, $\alpha \in [0{,}95 ; 0{,}999]$ |
| Refroidissement linéaire | $T(k) = T_0\left(1 - \dfrac{k}{k_{\max}}\right)$ (atteint 0 à la fin) |
| Paliers pour aller de $T_0$ à $T_f$ | $k \ge \dfrac{\ln(T_f / T_0)}{\ln \alpha}$, arrondi **au-dessus** |
| Température initiale | $T_0 = \dfrac{-\Delta E}{\ln P_0}$ ($P_0$ visé, 80 à 100 %) |
| Hajek (1988) | $T(k) = \dfrac{c}{\log(k+1)}$, $c \ge$ profondeur de la plus profonde vallée → converge en probabilité vers l'optimum global |

| | Minimiser une erreur | Maximiser un score |
|---|---|---|
| $\Delta E < 0$ | amélioration, acceptée | dégradation, probabilité $e^{\Delta E/T}$ |
| $\Delta E > 0$ | dégradation, probabilité $e^{-\Delta E/T}$ | amélioration, acceptée |

## Méthodes

- **Probabilité** : (1) $\Delta E$ ; (2) diviser par $T$ ; (3) signe moins puis exponentielle. Ne dépend que de $\Delta E / T$.
- **Décision** : amélioration ($\Delta E \le 0$, $P \ge 1$) → toujours acceptée ; dégradation → acceptée si $r < P$ (strict).
- **Algorithme** : $s \leftarrow$ initiale, $T \leftarrow T_0$, meilleure $\leftarrow s$ ; répéter : voisin $s'$, tirage $r$, si $r < \exp((\text{erreur}(s) - \text{erreur}(s'))/T)$ alors $s \leftarrow s'$ ; mettre à jour la meilleure ; refroidir ; jusqu'à l'arrêt ; retourner la **meilleure**.
- **Dérouler des pas** : à chaque ligne noter courante, $T$ du pas, $\Delta E$ (par rapport à la courante **du moment**), $P$, $r$, décision, meilleure.
- **Réglages** : $T_0$ pour accepter 80 à 100 % des dégradations ; géométrique avec plusieurs itérations par palier ; arrêt quand tout est gelé.
- Seule différence avec la descente : la décision de garder le voisin (état, erreur, voisinage inchangés).

## Pièges

- $\Delta E$ à l'envers (courante − voisin), ou calculé par rapport au départ / à la meilleure.
- Donner $\Delta E / T$ au lieu de $P$ ; oublier de diviser par $T$ ; inverser en $T / \Delta E$.
- En maximisation, $\Delta E > 0$ est une **bonne** nouvelle.
- $P = e^{-1/T}$ (première idée) abandonnée : ignore la **taille** de la dégradation.
- Géométrique = **puissance** $T_0 \alpha^k$, pas $T_0 \times \alpha \times k$ ni un retrait fixe ; n'atteint jamais 0.
- $\alpha$ proche de 1 = **lent** (plus de paliers) ; $\alpha$ trop petit = trempe.
- Nombre de paliers : arrondir au-dessus, retourner l'inégalité ($\ln \alpha < 0$), $T_f / T_0$ et pas l'inverse.
- Hajek : diviser $T$ par $m$ = élever $k+1$ à la puissance $m$ → garantie inutilisable en pratique.
- Retourner la **meilleure** solution rencontrée, pas la dernière.
- $T$ presque nulle : plus d'échappatoire (retour aux défauts de la descente).
