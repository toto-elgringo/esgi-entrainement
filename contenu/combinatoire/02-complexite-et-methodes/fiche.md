# Complexité et méthodes de résolution

## Définitions

- **Polynomial** : se comporte comme une puissance de $n$ ($n^2$, $n^3$). **Exponentiel** : $2^n$. **Factoriel** : $n!$.
- **P** : problèmes qu'on **résout** en temps polynomial (trier, plus court chemin).
- **NP** (« **non déterministe** polynomial », pas « non polynomial ») : une solution proposée se **vérifie** en temps polynomial.
- **Certificat** : solution montrée pour prouver un « oui », vérifiable vite (TSP : $n$ additions, retour compris).
- **NP-difficile** : au moins aussi dur que tout problème de NP ; aucun algorithme polynomial **connu** (TSP, sac à dos, coloration). Peut contenir des problèmes d'optimisation.
- **NP-complet** : dans NP **et** NP-difficile.
- $P \subseteq NP$ : certain. $P = NP$ : **question ouverte**.
- Ces classes portent sur des **problèmes de décision** : TSP « tournée de coût au plus $K$ ? », sac à dos « valeur au moins $K$ ? », coloration « $k$ couleurs suffisent ? ».

## Formules

| Outil | Règle |
|---|---|
| Ordre de croissance | $n^2 \ll n^3 \ll 2^n \ll n!$ |
| $n \to n+1$ | $2^n$ est $\times 2$ ; $n!$ est $\times (n+1)$ |
| Puissances de 2 | $2^{10} = 1\,024 \approx 10^3$ ; $2^{20} \approx 10^6$ ; $2^{30} \approx 10^9$ ; $2^{a+b} = 2^a \times 2^b$ |
| Temps | $\text{temps (s)} = \dfrac{\text{nombre d'opérations}}{\text{opérations par seconde}}$ |
| Puissances de 10 | $\dfrac{10^a}{10^b} = 10^{a-b}$ ; $\sqrt{10^{2k}} = 10^k$ |
| Quotient de factorielles | $\dfrac{b!}{a!} = (a+1) \times \dots \times b$ (pour $a < b$) |
| Budget | opérations disponibles = temps × vitesse |

Conversions : 1 min = 60 s, 1 h = 3 600 s, 1 jour = 86 400 s, 1 an $\approx 3{,}15 \times 10^7$ s.

Plus grand $n$ en une minute à $10^9$ op/s : $n!$ → 13 ; $2^n$ → 35 ; $n^2$ → 244 948.

## Méthodes

- **Plus grand $n$ dans un budget** : tester $n$, puis $n+1$ ; garder le dernier qui reste sous le budget. Pour $n^2$ : partie entière de $\sqrt{\text{budget}}$.
- **Exact ou approché** (dans l'ordre) : preuve d'optimalité nécessaire → exacte ; petite instance simple → exacte ; gros problème + contraintes + délai court → approchée.
- **Écart à l'optimum** : $\dfrac{\text{trouvé} - \text{optimum}}{\text{optimum}}$ (il faut l'optimum exact).

| | Méthodes exactes | Méthodes approchées |
|---|---|---|
| Garantie | optimum garanti | aucune |
| Exemples | programmation linéaire, simplexe, branch & bound, programmation dynamique | recherche locale, recuit simulé, algorithmes génétiques |
| Défaut | temps de calcul peut exploser | pas de preuve d'optimalité |

- **Branch & bound** (séparer et évaluer) : exact ; découpe les solutions et élimine les morceaux qui ne peuvent pas battre la meilleure trouvée.
- **Métaheuristique** : approchée, générique ; améliore une solution pas à pas jusqu'à la fin du temps.

## Pièges

- $30^3 = 27\,000$, pas $3 \times 30$.
- Convertir dans l'unité demandée (÷ 3 600 pour des heures, pas ÷ 60).
- Ne pas arrondir au-dessus le plus grand $n$.
- Oublier le trajet retour en vérifiant une tournée.
- Un ordinateur 1 000 fois plus rapide ne fait gagner que ~2 villes en énumération.
- « Aucun algorithme connu » ≠ « prouvé impossible ».
- Ce sont les **contraintes** et le **budget de temps** qui décident exact / approché, pas seulement la taille (TSP pur : des milliers de villes en exact).
