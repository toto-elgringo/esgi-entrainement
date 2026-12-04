# Quantificateurs, prédicats et sommes

## Définitions

- **Prédicat** : phrase avec une variable, vraie ou fausse une fois la variable fixée ($P(x) : x^2 \geq 4$).
- **$\forall x,\ P(x)$** : vrai pour **toutes** les valeurs ; faux dès **un** contre-exemple.
- **$\exists x,\ P(x)$** : vrai pour **au moins une** valeur ; vrai dès **un** exemple.
- **Ordre** : lecture de gauche à droite, le quantificateur de droite peut dépendre de celui de gauche.
- **Indice** $k$ de $\sum_{k=p}^{q}$ : variable **muette** ; **bornes** $p$ et $q$.
- **Factorielle** : $n! = 1 \times 2 \times \dots \times n$.
- **Sous-requête corrélée** : sous-requête qui utilise une colonne de la ligne en cours, relancée pour chaque ligne.

## Formules

| Quantificateurs | Règle |
|---|---|
| Négation | $\neg\big(\forall x\ \exists y\ R(x,y)\big) \iff \exists x\ \forall y\ \neg R(x,y)$ |
| « Aucun » | $\neg\big(\exists x,\ P(x)\big) \iff \forall x,\ \neg P(x)$ |
| De Morgan | $\neg(A \text{ et } B) \iff \neg A \text{ ou } \neg B$ ; $\neg(A \text{ ou } B) \iff \neg A \text{ et } \neg B$ |
| Comparaisons | $>$ ↔ $\leq$, $\geq$ ↔ $<$, $=$ ↔ $\neq$ |
| Clé étrangère | $\forall c \in \text{Commandes},\ \exists u \in \text{Clients},\ c.\mathrm{id\_client} = u.\mathrm{id\_client}$ |
| Unicité | $\forall u_1, u_2,\ u_1 \neq u_2 \Rightarrow u_1.\mathrm{email} \neq u_2.\mathrm{email}$ |

- $\exists y\ \forall x$ (une colonne entière de « oui ») entraîne $\forall x\ \exists y$ (chaque ligne a un « oui »), jamais l'inverse.

| Sommes et produits | Résultat |
|---|---|
| Nombre de termes de $k = p$ à $k = q$ | $q - p + 1$ |
| Linéarité | $\sum (a_k + b_k) = \sum a_k + \sum b_k$ et $\sum c\, a_k = c \sum a_k$ |
| Constante | $\sum_{k=1}^{n} c = n\,c$ |
| $\sum_{k=1}^{n} k$ | $\dfrac{n(n+1)}{2}$ |
| $\sum_{k=1}^{n} k^2$ | $\dfrac{n(n+1)(2n+1)}{6}$ |
| Télescopage | $\sum_{k=1}^{n} (u_{k+1} - u_k) = u_{n+1} - u_1$ |
| Télescopage, écart de 2 | $\sum_{k=1}^{n} (u_{k+2} - u_k) = u_{n+1} + u_{n+2} - u_1 - u_2$ |
| Décomposition | $\dfrac{1}{k(k+1)} = \dfrac{1}{k} - \dfrac{1}{k+1}$, donc $\sum_{k=1}^{n} \dfrac{1}{k(k+1)} = \dfrac{n}{n+1}$ |
| Produits | $\prod_{k=1}^{n} k = n!$ et $\prod_{k=1}^{n} c = c^n$ |
| Cascade | $\prod_{k=2}^{n} \dfrac{k}{k-1} = n$ (dernier numérateur sur premier dénominateur) |

| Maths | SQL |
|---|---|
| $\sum 1$ | `COUNT(*)` |
| $\sum a_k$ | `SUM(col)` |
| $\frac{1}{n} \sum a_k$ | `AVG(col)` |
| somme double (externe = un groupe) | `GROUP BY` |
| prédicat sur chaque ligne, **avant** la somme | `WHERE` |
| prédicat sur le **résultat** d'une somme | `HAVING` |
| « toutes $\leq s$ » / « toutes $\geq s$ » | `HAVING MAX(col) <= s` / `HAVING MIN(col) >= s` |
| « il n'existe pas » | `NOT EXISTS` |

- Ordre SQL : `WHERE` → `GROUP BY` (sommes) → `HAVING`.
- Sous-requête corrélée qui refait un `SUM` : $n \times n = n^2$ lignes lues ; un `GROUP BY` : $n$. Table $c$ fois plus grande → $c^2$ fois plus contre $c$.

## Méthodes

- **Nier** : de l'extérieur vers l'intérieur, $\forall$ ↔ $\exists$, l'ordre des variables ne bouge pas, puis nier le prédicat (De Morgan, comparaison contraire).
- **Clé étrangère** : $\forall$ ligne qui **contient** la référence, $\exists$ ligne référencée.
- **Changement d'indice** ($j = k - 2$) : nouvelle borne du bas, nouvelle borne du haut, terme réécrit en $j$ ; même nombre de termes.
- **Somme double** : fixer $i$, sommer sur $j$, puis sommer sur $i$ ; ordre inversable si les bornes sont indépendantes ; $\sum \sum 1$ = nombre de cases.
- **Vérifier une décomposition** : même dénominateur, soustraire les numérateurs entre parenthèses ; le numérateur vaut l'écart des dénominateurs ($\frac{1}{k} - \frac{1}{k+3} = \frac{3}{k(k+3)}$) ; tester avec $k = 1$.
- **Retrouver $\sum k^2$** : sommer $(k+1)^3 - k^3 = 3k^2 + 3k + 1$ de 1 à $n$ ; à gauche $(n+1)^3 - 1$, à droite $3 \sum k^2 + 3 \frac{n(n+1)}{2} + n$ ; isoler $\sum k^2$.

## Pièges

- On n'échange pas $\forall$ et $\exists$ : $\forall x\ \exists y$ et $\exists y\ \forall x$ n'ont pas le même sens.
- Nier « tous » donne « au moins un ne… pas », pas « aucun ».
- Négation de $>$ : $\leq$ (pas $<$) ; « stock non négatif » = $\geq 0$, pas $> 0$.
- Unicité sans $u_1 \neq u_2$ : fausse (un client comparé à lui-même).
- $\sum a_k b_k \neq \big(\sum a_k\big)\big(\sum b_k\big)$ ; $\sum k^2 \neq \big(\sum k\big)^2$.
- Une constante s'ajoute **une fois par terme** ; un moins porte sur toute la somme : $-\sum 2 = -2n$.
- $\prod c = c^n$, pas $n^c$ ; $\sum c = n\,c$.
- Télescopage : ne pas oublier $-u_1$, garder $u_{n+1}$ (pas $u_n$).
- `WHERE SUM(...) > s` est interdit : la somme n'existe pas encore.
- `DISTINCT` devant une sous-requête corrélée ne réduit pas le travail.
