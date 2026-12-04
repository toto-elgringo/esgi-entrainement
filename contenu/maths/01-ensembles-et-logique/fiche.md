# Ensembles et logique

## Définitions

- **Ensemble** : collection d'éléments **sans ordre ni répétition** : $\{1, 1, 2\} = \{2, 1\}$.
- **Cardinal** $|A|$ : nombre d'éléments **différents**. **Vide** $\emptyset$ : aucun élément.
- **Inclusion** $A \subset B$ : chaque élément de $A$ est dans $B$ (un seul manquant suffit à la rendre fausse).
- **Égalité** : $A = B \iff A \subset B$ et $B \subset A$ (double inclusion).
- **Produit cartésien** : $A \times B = \{(a, b) \mid a \in A,\ b \in B\}$, couples **ordonnés**.
- **Relation** sur $E$ : sous-ensemble de $E \times E$ ; $x \, R \, y$ si $(x, y) \in R$.
- **Classe** $[x] = \{y \in E \mid x \, R \, y\}$ ; les classes ne se chevauchent pas et couvrent $E$.
- **Division euclidienne** : $a = q \times n + r$ avec $0 \le r < n$.
- **$x$ divise $y$** : $y = k \times x$ avec $k$ entier.
- **Fonction** $f : A \to B$ : chaque élément de $A$ a **exactement une** image.
- **Injective** : $f(x_1) = f(x_2) \Rightarrow x_1 = x_2$ (aucune image atteinte deux fois). **Surjective** : tout élément de $B$ est atteint.
- **Proposition** : énoncé soit vrai, soit faux. **Équivalentes** ($\equiv$) : même valeur sur toutes les lignes de la table.

## Formules

| Opération | $x$ appartient si… | SQL |
|---|---|---|
| $A \cup B$ | $x \in A$ **ou** $x \in B$ | `UNION` |
| $A \cap B$ | $x \in A$ **et** $x \in B$ | `INTERSECT` |
| $A \setminus B$ | $x \in A$ **et** $x \notin B$ | `EXCEPT` |
| $\overline{A}$ | $x \in E$ et $x \notin A$ | |
| $A \times B$ | couples $(a, b)$ | `CROSS JOIN` |

- **De Morgan** : $\overline{A \cup B} = \overline{A} \cap \overline{B}$ et $\overline{A \cap B} = \overline{A} \cup \overline{B}$.
- $|A \times B| = |A| \times |B|$. `INNER JOIN ... ON` = produit cartésien **filtré** (= `CROSS JOIN` + `WHERE`).

| Propriété | Définition |
|---|---|
| Réflexive | $\forall x,\ x R x$ |
| Symétrique | $x R y \Rightarrow y R x$ |
| Antisymétrique | $(x R y \text{ et } y R x) \Rightarrow x = y$ |
| Transitive | $(x R y \text{ et } y R z) \Rightarrow x R z$ |

- **Équivalence** = réflexive + symétrique + transitive → classes, `GROUP BY`.
- **Ordre** = réflexive + antisymétrique + transitive → `ORDER BY`. **Total** : toutes les paires comparables ; sinon **partiel** (divisibilité).
- « Même reste dans la division par $n$ » : équivalence à $n$ classes (restes $0$ à $n - 1$).

| $P$ | $Q$ | $\neg P$ | $P \wedge Q$ | $P \vee Q$ | $P \Rightarrow Q$ |
|---|---|---|---|---|---|
| V | V | F | V | V | V |
| V | F | F | F | V | **F** |
| F | V | V | F | V | V |
| F | F | V | F | F | V |

- Table de $n$ propositions : $2^n$ lignes.
- $P \Rightarrow Q \equiv \neg P \vee Q$. **Négation** : $\neg(P \Rightarrow Q) \equiv P \wedge \neg Q$.
- **Contraposée** $\neg Q \Rightarrow \neg P$ : même valeur. **Réciproque** $Q \Rightarrow P$ : valeur libre.
- **De Morgan** : $\neg(P \wedge Q) \equiv \neg P \vee \neg Q$ et $\neg(P \vee Q) \equiv \neg P \wedge \neg Q$.
- Contraires : $<$ ↔ $\ge$, $\le$ ↔ $>$, $=$ ↔ $\neq$.
- $\neg(\forall x,\ P(x)) \equiv \exists x,\ \neg P(x)$ et $\neg(\exists x,\ P(x)) \equiv \forall x,\ \neg P(x)$.
- « n'existe aucun » = `NOT EXISTS` (sous-requête reliée à la ligne courante).

## Méthodes

- **Prouver $A \subset B$** : soit $x \in A$ quelconque ; traduire avec $\in$ / $\notin$ ; garder l'utile ; « comme $x$ était quelconque, $A \subset B$ ».
- **Tester une relation** : réflexive = tous les $(x, x)$ ; symétrique = l'inverse de chaque couple ; antisymétrique = aucun couple $(x, y)$ et $(y, x)$ avec $x \neq y$ ; transitive = pour chaque $(x, y)$, $(y, z)$, le couple $(x, z)$.
- **Classes** : classe de chaque élément, puis enlever les doublons.
- **Directe** : pair $= 2k$, impair $= 2k + 1$ (une lettre par nombre), calculer, remettre sous la forme voulue.
- **Contraposée** : montrer $\neg Q \Rightarrow \neg P$ ; un cas par reste non nul ($d - 1$ cas pour la division par $d$), écrire $d \times (\dots) + r$ avec $0 \le r < d$.
- **Absurde** (« il n'existe pas », irrationnel) : supposer le contraire, trouver une contradiction, conclure.
- **Contre-exemple** (réfuter un « pour tout ») : tester les valeurs dans l'ordre, s'arrêter au premier échec.
- SQL : « ou » = `UNION`, « et » = `INTERSECT`, « mais pas » = `EXCEPT` (requête gardée en premier).

## Pièges

- $A \setminus B \neq B \setminus A$ ; $A \times B \neq B \times A$ ($(x, 1) \neq (1, x)$).
- $|A \times B|$ : on **multiplie**, on n'additionne pas.
- Antisymétrique ≠ « pas symétrique » : $\{(1,1), (2,2)\}$ est les deux.
- $<$ n'est pas un ordre au sens du cours (pas réflexive) : ordre **strict**.
- $P \Rightarrow Q$ est vraie quand $P$ est fausse.
- « Aucun client n'a payé » n'est **pas** la négation de « tous ont payé ».
- Un exemple ne prouve pas un « pour tout » ; un seul contre-exemple le réfute.
- `DISTINCT` n'est pas une contrainte (seulement le résultat) ; `UNIQUE` en est une.
