# Les classes de complexité

## Définitions

- **Problème de décision** : à chaque **instance** (exemplaire concret) on associe oui ou non. Version décision d'une optimisation : seuil $K$ (« au plus $K$ » si on minimise, « au moins $K$ » si on maximise).
- **Taille d'une instance** : nombre de **bits** pour l'écrire (chaque nombre compte pour ses bits, pas sa valeur).
- **Polynomial** : borné par $n^k$ ($n$ en bas de la puissance) ; **exponentiel** : $2^n$ ($n$ en haut).
- **P** : décision **résolue** en temps polynomial.
- **NP** (« **non déterministe** polynomial ») : les instances *oui* ont un **certificat** (preuve courte) **vérifiable** en temps polynomial. Rien n'est demandé pour les *non*.
- **Réduction polynomiale** $A \le_p B$ : $f$ calculable en temps polynomial, $x$ et $f(x)$ ont **la même réponse**. B est au moins aussi difficile que A.
- **NP-difficile** : tout problème de NP s'y réduit (pas forcément dans NP).
- **NP-complet** : dans NP **et** NP-difficile.
- **NP-intermédiaire** : dans NP, ni dans P ni NP-complet.
- **Non trivial** : au moins une instance *oui* et au moins une *non*.
- **Décider** : algorithme qui s'arrête toujours avec la bonne réponse. **Indécidable** : impossible (problème de l'arrêt, Turing 1936).
- **Pseudo-polynomial** : polynomial en la **valeur** des nombres, exponentiel en leur nombre de **bits** (sac à dos en $O(n \times C)$ : **faiblement** NP-complet).
- **Stable** : sommets sans arête entre eux. **Clique** : sommets tous reliés. **Graphe complémentaire** : on relie exactement les paires non reliées.

## Formules

| Notion | Formule |
|---|---|
| Bits pour écrire $N$ | $\approx \log_2 N$ ; $b$ bits écrivent $0$ à $2^b - 1$ |
| Tournées distinctes | $\dfrac{(n-1)!}{2}$ |
| Arêtes entre $n$ villes / paires | $\dfrac{n(n-1)}{2}$ |
| Enchaîner $f$ en $O(n^a)$ et B en $O(m^b)$ | $O(n^{a \times b})$ (exposants **multipliés**) |
| Dichotomie sur un coût entier dans $[0, M]$ | $q = \lceil \log_2(M + 1) \rceil$ questions |
| Retrouver la tournée | une question par arête : $\dfrac{n(n-1)}{2}$ |
| Logarithmes | $\log_{10}(a^b) = b \log_{10} a$ ; $\log_{10}(ab) = \log_{10} a + \log_{10} b$ |

## Où tombent les problèmes

| # | Problème | Si $P \neq NP$ | Si $P = NP$ |
|---|---|---|---|
| 1 | Chemin eulérien (chaque **arête**) | P | NP-complet |
| 2 | Plus court chemin (décision) | P | NP-complet |
| 3 | Programmation linéaire continue (décision) | P | NP-complet |
| 4 | Toujours oui / toujours non | P | P, **pas** NP-complet |
| 5 | Factorisation (décision) | NP-intermédiaire candidat | NP-complet |
| 6 | Isomorphisme de graphes | NP-intermédiaire candidat | NP-complet |
| 7 à 11 | SAT, TSP décision, sac à dos décision, $k$-coloration ($k \ge 3$), circuit hamiltonien (chaque **sommet**) | NP-complet | NP-complet |
| 12 | TSP optimisation | NP-difficile, hors NP | NP-difficile, hors NP |
| 13 | Problème de l'arrêt | NP-difficile, hors NP | NP-difficile, hors NP |

Certificats : SAT → une valeur vrai / faux par variable ; TSP → la tournée ; sac à dos → les objets ; coloration → la couleur de chaque sommet ; hamiltonien → l'ordre des sommets ; factorisation → le diviseur $d$ ; isomorphisme → le renommage.

Dans P grâce à : Euler (connexe + 0 ou 2 sommets de degré impair), Dijkstra, Khachiyan 1979 / Karmarkar 1984 (PL continue ; la PLNE est NP-complète), réponse fixe.

## Méthodes

- **Montrer qu'un problème est dans NP** : dire quel est le certificat et comment le vérifier en temps polynomial (TSP : chaque ville une fois, somme **avec le retour**, comparaison à $K$).
- **Vérifier une réduction** : (1) $f$ polynomiale (on **écrit** l'instance, on ne la résout pas) ; (2) oui ⇒ oui ; (3) oui de $f(x)$ ⇒ oui de $x$.
- **Prouver X NP-difficile** : réduire un problème connu **vers** X ($SAT \le_p X$).
- **Seuil d'une réduction vers le TSP** : distance 1 pour les paires reliées, plus grande sinon ; $n$ trajets, donc $K = n$ (tout à 1).
- **Classer** : dans NP ? NP-difficile ? Deux oui → NP-complet ; seulement difficile → NP-difficile.
- **2-coloration** (P) : couleurs **forcées** par parcours en largeur ; impossible ssi **cycle impair**. 3-coloration : choix à faire → NP-complet.
- Si $A \le_p B$ et $B \in P$ alors $A \in P$ ; un seul NP-complet polynomial ⇒ $P = NP$.

## Théorèmes et faits

- $P \subseteq NP$ (le résolveur sert de vérificateur). $P = NP$ : ouvert depuis 1971, problème du millénaire.
- **Cook-Levin** (1971, 1973) : SAT est NP-complet. **Karp** (1972) : 21 problèmes NP-complets.
- **Ladner** (1975) : si $P \neq NP$, il existe des NP-intermédiaires. Si $P \neq NP$, P et NP-difficile sont disjoints.
- Si $P = NP$ : tout problème **non trivial** de NP est NP-complet (la réduction résout puis renvoie $G_{oui}$ ou $G_{non}$) ; sauf toujours oui / toujours non.
- Optimisation et indécidables : jamais dans NP, dans les deux figures. Tout problème de NP se décide.
- SAT $\le_p$ arrêt : écrire un programme qui essaie toutes les affectations, s'arrête s'il en trouve une bonne, sinon boucle.

## Pièges

- NP ≠ « non polynomial », NP ≠ « difficile ».
- Un mauvais candidat ne prouve jamais « non ».
- $X \le_p SAT$ ne prouve **pas** que X est difficile.
- Exposants : ni $a + b$, ni $b^a$ : c'est $a \times b$.
- Eulérien (arêtes, facile) ≠ hamiltonien (sommets, NP-complet).
- Polynomial ≠ rapide : $30^{100} \approx 10^{147{,}7} \gg 30! \approx 10^{32{,}4}$.
- $O(n \times C)$ ne prouve pas $P = NP$ (pseudo-polynomial : un bit de plus double $C$).
- Arêtes : $\frac{n(n-1)}{2}$, pas $n(n-1)$.
