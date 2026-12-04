# Espaces vectoriels

## Définitions

- **Vecteur** de $\mathbb{R}^n$ : liste **ordonnée** de $n$ réels $u = (u_1, \dots, u_n)$ (ses **coordonnées**). **Vecteur nul** : $0 = (0, \dots, 0)$.
- **Espace vectoriel** : ensemble où l'on additionne et multiplie par un nombre ($\mathbb{R}^n$, polynômes, fonctions continues).
- **Combinaison linéaire** : somme pondérée $\lambda_1 v_1 + \dots + \lambda_k v_k$, coefficients $\lambda_i$ **fixes** (négatifs, nuls ou à virgule permis).
- **Libre** : $\lambda_1 v_1 + \dots + \lambda_k v_k = 0 \Longrightarrow \lambda_1 = \dots = \lambda_k = 0$ (aucun vecteur redondant).
- **Liée** : il existe une combinaison nulle **non triviale** (un vecteur s'écrit avec les autres).
- **Génératrice** de $E$ : tout vecteur de $E$ est une combinaison linéaire de la famille.
- **Base** : libre **et** génératrice ; tout vecteur s'y écrit de façon **unique** (ses coordonnées dans la base).
- **Dimension** : nombre de vecteurs d'une base. $\dim \mathbb{R}^n = n$.
- **Base canonique** : $e_1 = (1, 0, \dots, 0)$, …, $e_n = (0, \dots, 0, 1)$ ; les coordonnées s'y lisent directement.
- **Sous-espace vectoriel** $F$ : contient $0$ et stable par combinaison linéaire ($u, v \in F \Rightarrow \lambda u + \mu v \in F$). Dans $\mathbb{R}^2$, $\mathbb{R}^3$ : droites et plans **passant par l'origine**.
- **Hyperplan** $a_1 x_1 + \dots + a_n x_n = 0$ de $\mathbb{R}^n$ : sous-espace de dimension $n - 1$.
- **Multicolinéarité** : une colonne est combinaison linéaire des autres → poids de régression instables ; on la retire.

## Formules

| Opération | Règle |
|---|---|
| Somme | $u + v = (u_1 + v_1, \dots, u_n + v_n)$ (même nombre de coordonnées) |
| Par un scalaire | $\lambda u = (\lambda u_1, \dots, \lambda u_n)$ |
| Prédiction linéaire | $\hat{y} = w_1 x_1 + \dots + w_n x_n$ (combinaison linéaire, un **nombre**) |

| Nombre de vecteurs dans $\mathbb{R}^n$ | Conséquence |
|---|---|
| plus de $n$ | forcément **liée** (pas forcément génératrice) |
| moins de $n$ | jamais **génératrice** (libre ou liée) |
| exactement $n$ | libre $\Leftrightarrow$ base |

- Deux vecteurs sont liés $\iff$ l'un est un multiple de l'autre.
- Famille contenant le vecteur nul : toujours **liée**.

## Méthodes

- **Combinaison linéaire ?** Écrire $\lambda u + \mu v = w$ coordonnée par coordonnée ; trouver les coefficients avec les équations simples, **vérifier toutes** les autres (sinon : pas de solution).
- **Système à 2 inconnues** : substitution (isoler, remplacer) ou addition (coefficients opposés) ; vérifier dans l'énoncé.
- **Deux vecteurs** : diviser coordonnée par coordonnée ; même nombre partout = liée. Un 0 d'un seul côté = libre.
- **Libre ?** Poser $\lambda_1 v_1 + \dots = 0$, résoudre ; tout nul = libre ; une inconnue libre de valoir $\neq 0$ = liée.
- **Combinaison nulle depuis $w = 2u - v$** : tout passer du même côté, $2u - v - w = 0$, lire $(2, -1, -1)$.
- **Coordonnées dans une base** : résoudre $a\,u + b\,v + \dots = X$ en commençant par l'équation à **une seule** inconnue, puis vérifier.
- **Sous-espace ?** 1) $0$ dedans (sinon non) ; 2) stable : preuve sur éléments quelconques, ou **un** contre-exemple (somme ou multiple qui sort).
- **Appartenir au plan** $ax + by + cz = 0$ : remplacer les coordonnées et trouver 0.
- **Base d'un plan** : isoler une coordonnée ($z = 2x + y$), prendre $(x, y) = (1, 0)$ puis $(0, 1)$.
- **Vraie dimension des données** : nombre de colonnes restantes après retrait de celles qui se calculent avec les autres.

## Pièges

- $2u$ = **multiplier** chaque coordonnée, pas ajouter 2 ; surveiller les signes ($5 - (-3) = 8$).
- Non nuls et différents ne suffit pas pour être libres : $(1, 2)$ et $(2, 4)$ sont liés ; un coefficient négatif compte.
- La combinaison triviale (tous nuls) ne prouve rien.
- $\dim \mathbb{R}^n = n$, pas $n^2$.
- Terme constant ($y = 2x + 1$) : ne passe pas par 0, pas un sous-espace. Produit ou carré de coordonnées ($xy = 0$), inégalité ($x \geq 0$) : en général pas un sous-espace.
- Produit de deux colonnes (`ht × taux` avec taux variable) : **pas** linéaire. Taux fixe 5,5 % : `ttc` $= 1{,}055 \times$ `ht` (pas $0{,}055$ ni $5{,}5$).
- Coordonnées dans une autre base ≠ coordonnées canoniques.
