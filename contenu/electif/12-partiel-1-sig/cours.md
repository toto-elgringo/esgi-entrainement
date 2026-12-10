# Partiel 1 : cours SIG

> [!info] Comment utiliser ce sujet
> Ce sujet reprend **toute la fiche de rappel du partiel** du prof, partie par partie (1 à 9), puis un cas complet qui mélange tout.
> 1. **Lance le chrono** avant de commencer : durée conseillée **1 h**.
> 2. Fais **tous les exercices** sans regarder ce cours.
> 3. Ensuite seulement, relis ce cours et les corrections détaillées pour comprendre tes erreurs.
>
> Les exemples ci-dessous utilisent **d'autres situations** que celles du sujet : ils montrent les méthodes sans donner les réponses.
>
> Le cours complet, notion par notion, est dans le chapitre **« Fiche de rappel du partiel : tout le cours SIG »** du Cours électif.

## 1. Raster, vecteur et table attributaire

| Notion | En une phrase |
|---|---|
| **Raster** | une image faite de **pixels** ; chaque pixel porte une valeur (couleur, altitude, température) |
| **Vecteur** | des objets décrits par leur **géométrie** : point, ligne, polygone |
| **Entité** | **un** objet d'une couche vecteur |
| **Table attributaire** | **une ligne = une entité**, **une colonne = un champ** |
| **Type de champ** | texte, nombre ou date |

**Méthode :** pour reconnaître un raster, demande-toi « est-ce une image ? ». Pour la géométrie d'un vecteur, demande-toi « est-ce un lieu (point), un tracé (ligne) ou une surface (polygone) ? ».

**Exemple :** une carte des températures en France est un **raster** (une valeur par pixel). Les arbres d'un parc sont des **points**, une rivière une **ligne**, un lac un **polygone**. Une couche de 35 lacs a une table de **35 lignes**.

> [!tip] À retenir
> Image = raster. Objets = vecteur. Ligne de la table = entité, colonne = champ.

## 2. Les formats de fichiers

| Extension | À savoir |
|---|---|
| `.shp` | vecteur ancien, **plusieurs fichiers**, **une seule couche** |
| `.gpkg` | vecteur moderne, **plusieurs couches dans un seul fichier** |
| `.geojson`, `.kml` | vecteur au format **texte**, pour le web |
| `.tif` | le format **raster** le plus courant (GeoTIFF) |
| `.csv` | tableau texte ; avec des colonnes X / Y, il s'affiche en **points** |
| `.qgz` | le **projet** QGIS : couches, styles, mise en page, **sans les données** |

> [!warning] Piège
> Le `.qgz` ne contient **aucune donnée**. Pour partager un projet, envoie aussi les fichiers de données (par exemple un `.gpkg`).

## 3. Projections et systèmes de coordonnées

- **WGS84** : le système des **GPS**, dans le monde entier, en **degrés** (latitude, longitude).
- **Lambert 93** : la projection **officielle** de la France métropolitaine, en **mètres** : on l'utilise pour **mesurer**.
- **Projection à la volée** : QGIS reprojette **à l'affichage seulement** ; les fichiers ne changent pas.

**Exemple :** tu veux la surface des parcs d'une ville. Si la couche est en WGS84, QGIS calcule en « degrés carrés », un nombre sans sens. On l'enregistre d'abord en Lambert 93 : la surface sort en **m²**.

> [!tip] À retenir
> Avant un tampon, une distance ou une surface : couche en **Lambert 93**.

## 4. Prise en main de QGIS

| Besoin | Outil |
|---|---|
| Choisir ce qui s'affiche au-dessus | l'ordre du **panneau Couches** (en haut = au-dessus) |
| Modifier une valeur à la main | le **mode édition** (sinon, lecture seule) |
| Charger un CSV avec X / Y | Couche > Ajouter une couche > Ajouter une couche de **texte délimité** |
| Calculer une colonne pour toutes les entités | la **calculatrice de champs** |
| Réutiliser des symboles dans un autre projet | la **bibliothèque de styles** |
| Automatiser un traitement | la **console Python** |
| Installer un plugin | Extensions > Installer/Gérer les extensions |

| Plugin | Rôle |
|---|---|
| **QuickOSM** | télécharge des objets OpenStreetMap filtrés par **clé / valeur** |
| **QuickMapServices** | ajoute un **fond de carte** (image) |
| **qgis2web** | exporte une **carte web** (Leaflet ou OpenLayers) |

**Exemple :** pour avoir les écoles de Nantes en vraie couche, on utilise QuickOSM avec `amenity=school`. Pour juste voir une photo satellite derrière, QuickMapServices.

## 5. Symbologie, étiquettes et mise en page

- **Catégorisée** : une couleur par catégorie, sur un champ **texte** (type de sol, nom de la région).
- **Graduée** : des classes du clair au foncé, sur un champ **nombre** (revenu, densité).
- **Marqueur SVG** : une icône personnalisée pour des points.
- **Étiquettes** : la valeur d'un champ écrite sur la carte.
- **Composeur d'impression** : **titre**, **légende**, **échelle**, **flèche du Nord**.

**Exemple d'échelle :** 1:50 000 et 3 cm sur la carte. 3 × 50 000 = 150 000 cm = 1 500 m = **1,5 km**.

> [!tip] À retenir
> Texte → catégorisée ; nombre → graduée. Échelle : multiplie, puis convertis les centimètres (÷ 100 pour des mètres, ÷ 100 000 pour des kilomètres).

## 6. Sélections, filtres et analyses spatiales

| La demande dit… | Outil |
|---|---|
| « n'afficher que… » | **filtre** (constructeur de requête) |
| une condition sur une **colonne** | **sélection par attributs** |
| « dans », « qui touche », une **position** | **sélection par localisation** |
| « à moins de X m de » | **zone tampon** (Vecteur > Outils de géotraitement > Tampon) |
| deux tables avec un **champ commun** | **jointure attributaire** (code INSEE, pas le nom) |
| deux couches **sans champ commun** | **jointure spatiale** (par la position) |
| une **adresse** à placer | **géocodage** (BAN) |
| un trajet réel | **plus court chemin** sur le réseau (le **vol d'oiseau** ignore les obstacles) |

**Exemple :** « les écoles à moins de 200 m d'une autoroute » : couches en Lambert 93 → **tampon** de 200 m autour des autoroutes → **sélection par localisation** des écoles dans le tampon.

> [!warning] Piège
> « Dans la zone » n'est écrit dans aucune colonne : ce n'est **jamais** une sélection par attributs.

## 7. Les bases du SQL

| Mot-clé | Rôle |
|---|---|
| `SELECT` | les colonnes à afficher |
| `FROM` | la table |
| `WHERE` | garde les lignes qui respectent une condition |
| `GROUP BY` | regroupe les lignes de même valeur |
| `COUNT()`, `SUM()`, `AVG()`, `MAX()` | nombre, somme, moyenne, maximum (par groupe) |
| `ORDER BY` | trie (`DESC` : du plus grand au plus petit) |

**Méthode pour lire une requête :** `FROM` → `WHERE` (barre les lignes qui ne passent pas) → `GROUP BY` (fais les tas) → `SELECT` (une ligne par tas) → `ORDER BY`.

**Exemple :** table `ecoles(ville, type)` avec Lyon / public, Lyon / privé, Lyon / public, Brest / privé.

```sql
SELECT ville, COUNT(*)
FROM ecoles
WHERE type = 'public'
GROUP BY ville;
```

1. `WHERE` garde Lyon / public deux fois.
2. Un seul groupe : Lyon.
3. Résultat : une ligne, Lyon → 2. Brest **n'apparaît pas** (aucune école publique).

## 8. Les flux de données en ligne

| Flux | Renvoie | On peut |
|---|---|---|
| **WMS** (*Web Map Service*) | une **image** stylisée | l'afficher |
| **WFS** (*Web Feature Service*) | les **objets** (géométries + attributs) | les analyser, les modifier |

Mémo : **M** = **M**ap (image), **F** = **F**eature (objet).

## 9. Les sources de données

| Source | À savoir |
|---|---|
| **OpenStreetMap** | collaboratif : bénévoles, traces GPS, relevés terrain, imports publics |
| **BD TOPO** | officielle et détaillée, produite par l'**IGN** |
| **Cadastre** | le découpage officiel en **parcelles** |
| **Géorisques** | les risques naturels et technologiques à une adresse |
| **ICPE** | Installation Classée pour la Protection de l'Environnement |
| **SEVESO** | directive européenne, seuil haut / seuil bas ; les ICPE les plus dangereuses |
| **QGIS / ArcGIS** | QGIS libre et gratuit ; ArcGIS (Esri) propriétaire et payant |

> [!tip] À retenir
> Officiel = IGN (BD TOPO) ; collaboratif = OSM ; risques = Géorisques ; SEVESO ⊂ ICPE.
