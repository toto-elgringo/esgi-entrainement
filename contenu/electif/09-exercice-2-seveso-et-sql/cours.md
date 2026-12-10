# Exercice 2 : zones à risque SEVESO et SQL

**Objectif du TP :** trouver les **bâtiments situés à moins de 1 km** d'une installation industrielle dangereuse (SEVESO), en mêlant des **requêtes SQL spatiales** et les outils de géotraitement de QGIS, puis compter ces bâtiments par commune.

## Le contexte : ICPE et SEVESO

Une **ICPE** (**I**nstallation **C**lassée pour la **P**rotection de l'**E**nvironnement) est un site industriel, agricole ou artisanal qui peut présenter des risques pour l'environnement, la santé ou la sécurité : usine chimique, raffinerie, entrepôt de produits dangereux, station-service, élevage intensif, carrière, parc éolien…

Les ICPE sont classées selon leur dangerosité. Les plus dangereuses sont dites **SEVESO**, du nom de la catastrophe industrielle de **Seveso, en Italie, en 1976**. La **directive SEVESO** (européenne) encadre les sites qui stockent ou utilisent des substances dangereuses ; selon les quantités, un site est classé :

| Niveau | Sens | Code dans la base du TP |
|---|---|---|
| **Seuil haut** | les risques les plus importants | `seveso = 1` |
| **Seuil bas** | dangereux, mais risque moindre | `seveso = 2` |
| non SEVESO | ICPE ordinaire | autre valeur |

Le champ `lib_regime` donne aussi le **régime** de l'installation : une installation soumise à **Autorisation** est plus surveillée qu'une installation soumise à une simple **Déclaration**.

Pour consulter les risques d'une adresse (inondation, séisme, ICPE, SEVESO…), le portail public est **Géorisques** (georisques.gouv.fr).

**Exemple résolu : classer trois sites.** Un dépôt pétrolier classé SEVESO seuil haut a `seveso = 1` ; un entrepôt d'engrais SEVESO seuil bas a `seveso = 2` ; une station-service est une ICPE mais pas SEVESO : elle n'a ni 1 ni 2. Toutes les SEVESO sont des ICPE, mais pas l'inverse.

**À retenir :** ICPE = site à risque surveillé ; SEVESO = les ICPE les plus dangereuses, seuil haut (1) ou seuil bas (2).

## Étape 1 : se connecter à la base avec DB Manager

Les installations sont fournies dans une **base de données SpatiaLite** : un seul fichier `.sqlite` qui contient des tables. **SpatiaLite**, c'est SQLite (une base de données dans un fichier) avec en plus des **fonctions spatiales** (tampons, distances…).

Le **DB Manager** est l'outil de QGIS pour ouvrir une base et y écrire du SQL :

```text
Base de données > DB Manager > SpatiaLite > Nouvelle connexion > choisir le fichier .sqlite
```

On y trouve la table `installationsclassees`.

**À retenir :** base `.sqlite` = SpatiaLite ; on l'ouvre par Base de données > DB Manager.

## Les bases du SQL

Une **requête SQL** pose une question à une table. On l'écrit dans **DB Manager > Fenêtre SQL**, puis **Exécuter**.

| Mot-clé | Rôle |
|---|---|
| `SELECT` | les colonnes à afficher (`*` = toutes) |
| `FROM` | la table interrogée |
| `WHERE` | garde seulement les lignes qui respectent une condition |
| `GROUP BY` | regroupe les lignes qui ont la même valeur |
| `COUNT(*)` | compte les lignes (par groupe avec `GROUP BY`) ; aussi `SUM()` (somme), `AVG()` (moyenne), `MAX()` (maximum) |
| `ORDER BY` | trie les résultats (`ASC` croissant, par défaut ; `DESC` décroissant) |
| `LIMIT n` | ne garde que les n premières lignes |
| `AS` | donne un nom à une colonne du résultat |
| `IN (…)` | la valeur est dans une liste |

Les textes s'écrivent entre **apostrophes** (`'75'`, `'Autorisation'`), les nombres sans rien (`1`, `1000`).

Exemple de la fiche de révision du prof : compter les installations de régime Autorisation, par département.

```sql
SELECT departement, COUNT(*)
FROM installations
WHERE lib_regime = 'Autorisation'
GROUP BY departement;
```

**Exemple résolu : que renvoie cette requête ?** La table `installations` a 5 lignes :

| departement | lib_regime |
|---|---|
| 75 | Autorisation |
| 75 | Déclaration |
| 13 | Autorisation |
| 13 | Autorisation |
| 69 | Déclaration |

SQL travaille dans cet ordre : `FROM` → `WHERE` → `GROUP BY` → `SELECT` → `ORDER BY`.

1. `FROM installations` : on part des 5 lignes.
2. `WHERE lib_regime = 'Autorisation'` : il reste (75), (13), (13). Les deux « Déclaration » sont jetées, donc le 69 disparaît.
3. `GROUP BY departement` : deux groupes, 75 (1 ligne) et 13 (2 lignes).
4. `SELECT departement, COUNT(*)` : une ligne par groupe.

| departement | COUNT(*) |
|---|---|
| 75 | 1 |
| 13 | 2 |

Piège : le 69 n'apparaît pas avec 0 ; il n'apparaît pas du tout, car `WHERE` l'a éliminé avant le regroupement.

**À retenir :** `WHERE` filtre les lignes **avant** de regrouper ; `GROUP BY` + `COUNT(*)` = un total par valeur.

## Étapes 2 et 3 : explorer la table

**Étape 2 :** voir les 10 premières lignes et les colonnes (`nom_ets`, `lib_regime`, `seveso`, `lib_seveso`, `num_dep`, `commune`…).

```sql
SELECT * FROM installationsclassees LIMIT 10;
```

**Étape 3 :** combien d'installations par catégorie SEVESO ?

```sql
SELECT seveso, lib_seveso, COUNT(*) AS nombre
FROM installationsclassees
GROUP BY seveso, lib_seveso
ORDER BY seveso;
```

`AS nombre` donne un nom lisible à la colonne du comptage. On groupe sur `seveso` **et** `lib_seveso` parce que les deux sont affichés : chaque code va avec son libellé (1 avec « Seuil haut »…). Le checkpoint demande d'additionner seuil haut et seuil bas pour avoir le total des SEVESO en France.

**Exemple résolu : lire le résultat.** Si on obtient 1 → 650, 2 → 550 et 0 → 480 000 (chiffres d'exemple), le nombre de SEVESO est 650 + 550 = **1 200** ; les 480 000 autres sont des ICPE non SEVESO.

**À retenir :** `LIMIT` pour jeter un œil, `GROUP BY` + `COUNT(*) AS …` pour compter par catégorie.

## Étapes 4 à 6 : filtrer un département

**Étape 4 :** les installations d'un département (ici Paris), puis leur nombre.

```sql
SELECT * FROM installationsclassees WHERE num_dep = '75';

SELECT COUNT(*) AS nombre_installations
FROM installationsclassees
WHERE num_dep = '75';
```

`num_dep` est un **texte** : `'75'` entre apostrophes. C'est logique, un numéro de département n'est pas un nombre qu'on additionne, et il y a `'2A'`, `'2B'` ou `'01'` (avec son zéro).

**Étape 5 :** seulement les SEVESO (codes 1 et 2), chargées comme une **nouvelle couche**.

```sql
SELECT * FROM installationsclassees
WHERE num_dep = '75'
AND seveso IN (1, 2);
```

`seveso IN (1, 2)` veut dire `seveso = 1 OR seveso = 2`. Le `AND` exige les **deux** conditions : être dans le 75 **et** être SEVESO.

Pour voir le résultat sur la carte : **Exécuter > cocher « Charger comme nouvelle couche » > Colonne de géométrie : `GEOMETRY` > Nom de la couche : `installations_seveso` > Charger**. QGIS a besoin de savoir quelle colonne contient les formes : ici `GEOMETRY`.

**Étape 6 :** la liste détaillée, seuil haut en premier.

```sql
SELECT nom_ets, commune, lib_seveso, lib_regime
FROM installationsclassees
WHERE num_dep = '75'
AND seveso IN (1, 2)
ORDER BY seveso ASC;
```

`ASC` trie du plus petit au plus grand : 1 (seuil haut) avant 2 (seuil bas). C'est pour ça que le plus dangereux sort en premier.

**Exemple résolu : la requête renvoie 0 ligne.** On a écrit `WHERE num_dep = 75 AND seveso IN ('1', '2')`. Les apostrophes sont inversées : `num_dep` est du texte (il faut `'75'`) et `seveso` un nombre (il faut `1, 2` sans apostrophes). On corrige en `num_dep = '75' AND seveso IN (1, 2)`.

**À retenir :** `IN (1, 2)` = l'un ou l'autre ; `AND` = les deux conditions ; `ORDER BY seveso ASC` = seuil haut d'abord ; « Charger comme nouvelle couche » + colonne de géométrie pour voir le résultat.

## Étape 7 : des tampons de 1 km en SQL

**`ST_Buffer(géométrie, distance)`** est la fonction spatiale de SpatiaLite qui crée un tampon. La distance est dans l'unité de la géométrie : en Lambert 93, des **mètres**, donc 1 km = 1000.

```sql
SELECT nom_ets, commune, lib_seveso,
       ST_Buffer(GEOMETRY, 1000) AS zone_risque
FROM installationsclassees
WHERE num_dep = '75'
AND seveso IN (1, 2);
```

On charge le résultat comme nouvelle couche avec **Colonne de géométrie : `zone_risque`** (le nom donné par `AS`), nom de couche `zones_risque_seveso`.

Si le département n'a **aucune** SEVESO (0 ligne), le TP propose de prendre toutes les installations soumises à **Autorisation** :

```sql
SELECT nom_ets, commune, lib_regime,
       ST_Buffer(GEOMETRY, 1000) AS zone_risque
FROM installationsclassees
WHERE num_dep = '75'
AND lib_regime = 'Autorisation';
```

**Exemple résolu : quelle colonne de géométrie donner à QGIS ?** La requête renvoie `nom_ets`, `commune`, `lib_seveso` et `zone_risque`. La colonne `GEOMETRY` d'origine n'est **pas** dans le `SELECT` ; seule `zone_risque` contient des formes (les disques de 1 km). On choisit donc `zone_risque`.

**À retenir :** `ST_Buffer(GEOMETRY, 1000) AS zone_risque` = tampon de 1 km en SQL ; à charger avec la colonne `zone_risque`.

## Étape 8 : des zones rouges transparentes

**Propriétés de `zones_risque_seveso` > Symbologie > Catégorisé > Champ : `lib_seveso`** (ou `lib_regime` avec la requête de secours), puis on ajuste les couleurs :

| Couche | Rendu demandé | Pourquoi |
|---|---|---|
| zones seuil haut | rouge foncé, transparent à 30 à 40 % | le danger le plus fort, en couleur la plus forte |
| zones seuil bas | orange, transparent | danger moindre |
| `installations_seveso` | rouge vif, **par-dessus** | on doit voir la source du danger |

`lib_seveso` est un **texte** (« Seuil haut », « Seuil bas ») : symbologie **catégorisée**. La **transparence** (opacité réduite) laisse voir les bâtiments et le fond sous les zones.

**À retenir :** une catégorie par niveau SEVESO, couleurs transparentes, installations au-dessus.

## Étapes 9 et 10 : bâtiments en zone à risque, par commune

**Étape 9 : sélection par localisation.** **Vecteur > Outils de recherche > Sélection par localisation > Sélectionner les entités de : bâtiments > qui intersectent : `zones_risque_seveso`**, puis **clic droit sur les bâtiments > Exporter > Sauvegarder les entités sélectionnées sous : `batiments_zone_risque`**.

**Étape 10 : compter par commune.** **Vecteur > Outils d'analyse > Compter les points dans un polygone > Polygones : communes > Points : `batiments_zone_risque` > Résultat : `communes_avec_compte`**. La nouvelle couche a une colonne avec le nombre de bâtiments à risque de chaque commune.

L'outil compte des **points**, mais les bâtiments sont des **polygones**. S'il les refuse, on crée d'abord leurs **centroïdes** : **Vecteur > Outils de géométrie > Centroïdes**. Le centroïde est le point « au milieu » d'une forme : chaque bâtiment devient un point, qu'on peut compter.

**Exemple résolu : un bâtiment à cheval sur deux communes.** Son polygone touche la commune A et la commune B. Avec son centroïde, il devient **un seul point**, situé dans une seule des deux communes : il est compté **une fois**, et pas deux.

**À retenir :** intersecte + export pour isoler les bâtiments ; centroïdes pour transformer des polygones en points ; « Compter les points dans un polygone » pour un total par commune.

## Étape 11 : la carte finale

Fond de plan (OSM ou IGN), communes en **symbologie graduée** selon le nombre de bâtiments à risque, zones tampons en rouge transparent, installations en rouge vif, bâtiments à risque en orange, puis légende, échelle, titre et source, et export PNG ou PDF (**Projet > Nouvelle mise en page**).

Le nombre de bâtiments est un **nombre** : graduée (et non catégorisée).

## Bonus : SQL avancé

**Compter les SEVESO par commune, en séparant seuil haut et seuil bas :**

```sql
SELECT commune, COUNT(*) AS nb_seveso,
       SUM(CASE WHEN seveso = 1 THEN 1 ELSE 0 END) AS nb_seuil_haut,
       SUM(CASE WHEN seveso = 2 THEN 1 ELSE 0 END) AS nb_seuil_bas
FROM installationsclassees
WHERE num_dep = '75' AND seveso IN (1, 2)
GROUP BY commune
ORDER BY nb_seveso DESC;
```

`CASE WHEN condition THEN 1 ELSE 0 END` vaut 1 quand la condition est vraie, 0 sinon. Faire la **somme** de ces 1 et 0 revient à **compter** les lignes qui respectent la condition.

**Exemple résolu :** une commune a 3 SEVESO de codes 1, 2, 1. Pour `nb_seuil_haut` : 1 + 0 + 1 = **2**. Pour `nb_seuil_bas` : 0 + 1 + 0 = **1**. Et `nb_seveso` = 3. `DESC` met en tête la commune qui en a le plus.

**Trouver les SEVESO à moins de 2 km l'une de l'autre :**

```sql
SELECT a.nom_ets AS installation_1,
       b.nom_ets AS installation_2,
       ST_Distance(a.GEOMETRY, b.GEOMETRY) AS distance_metres
FROM installationsclassees a, installationsclassees b
WHERE a.num_dep = '75' AND b.num_dep = '75'
AND a.seveso IN (1, 2) AND b.seveso IN (1, 2)
AND a.ogc_fid < b.ogc_fid
AND ST_Distance(a.GEOMETRY, b.GEOMETRY) < 2000
ORDER BY distance_metres ASC;
```

- La table est utilisée **deux fois**, sous deux surnoms `a` et `b` : chaque ligne du résultat est une **paire** d'installations.
- `ST_Distance` donne la distance entre deux géométries (en mètres en Lambert 93).
- `a.ogc_fid < b.ogc_fid` (`ogc_fid` = l'identifiant unique de chaque ligne) évite deux problèmes : comparer une installation **avec elle-même** (distance 0) et avoir chaque paire **deux fois** (A-B puis B-A).

**Exemple résolu : trois installations d'identifiants 1, 2, 3.** Sans condition sur les identifiants, on aurait 3 × 3 = 9 paires, dont (1,1), (2,2), (3,3) et chaque paire en double. Avec `a.ogc_fid < b.ogc_fid`, il ne reste que (1,2), (1,3) et (2,3) : **3** paires, chacune une fois.

**À retenir :** `SUM(CASE WHEN … THEN 1 ELSE 0 END)` compte sous condition ; table en double + `a.id < b.id` = chaque paire une seule fois.
