# SIG, QGIS et BD TOPO

## Définitions

- **SIG** (Système d'Information Géographique) : logiciel qui stocke, affiche et analyse des données liées à un lieu.
- **4 étapes** : **capturer** (satellites, GPS) → **stocker** (organiser, conserver) → **analyser** (traiter, croiser, calculer) → **visualiser** (cartes, graphiques, tableaux de bord).
- **3 composantes** : **données** (géométries + attributs, vecteur / raster), **outils** (QGIS, ArcGIS, PostGIS, Python, PyQGIS, JavaScript), **utilisateurs** (interrogent, interprètent, expertise métier + technique).
- **SIG ≠ Google Maps** : Google Maps = propriétaire, fermé, fonctions imposées, aucune création d'information ; SIG = croiser des sources, analyses statistiques spatiales, modélisations, cartes thématiques à soi, automatisation.
- **4 avantages** : visualiser des tendances invisibles ; décider selon la localisation (« où ? ») ; optimiser ressources et processus ; communiquer. Un SIG transforme des données brutes en aide à la décision.
- **Objet** : une **géométrie** (forme et position) + des **attributs** (une ligne dans un tableau : nom, hauteur…).
- **Raster** : grille régulière de **pixels** (cellules) en lignes et colonnes, chaque pixel porte une valeur (couleur, altitude, température) : image satellite, photo aérienne, **MNT** (altitude), température, occupation des sols, **NDVI** (végétation).
- **Résolution** : surface couverte par un pixel (ex. 10 m × 10 m). Pixels par ligne = largeur / taille d'un pixel.
- **Vecteur** : objets décrits par leur géométrie : **point**, **ligne**, **polygone**.
- **Entité** : un objet d'une couche vecteur (une commune de la couche des communes).
- **Type de champ** : texte, nombre ou date ; texte → symbologie catégorisée, nombre → graduée.
- **QGIS** : SIG **libre** (open source) et **gratuit**. **ArcGIS** (Esri) : **propriétaire** et **payant**.
- **Couche** : un seul type d'objet (bâtiments, routes, communes…) ; la carte = les couches superposées.
- **Table d'attributs** (table attributaire) : une ligne par entité, une colonne par champ.
- **IGN** (Institut national de l'information géographique et forestière) : produit la **BD TOPO**, données de référence sur tout le territoire. Ne pas confondre avec INSEE (statistiques), Météo-France (météo), OpenStreetMap (carte collaborative).
- **Code EPSG** : numéro unique d'un système de coordonnées.
- **Coordonnées géographiques** : latitude / longitude en **degrés** (latitude -90 à 90, longitude -180 à 180). **Coordonnées projetées** : Terre aplatie sur un plan, en **mètres**.

## Géométries

| Type | Question | Exemples |
|---|---|---|
| Surface (polygone) | a une **aire** ? | bâtiment, commune, parc, arrondissement |
| Ligne | a surtout une **longueur** (un tracé) ? | route, cours d'eau (vu de loin), voie ferrée |
| Point | simple **position** | adresse, pylône, arrêt de bus |

Le choix dépend de l'échelle : on garde le cas le plus courant.

## QGIS

- Ouvrir une couche : **Couche > Ajouter une couche > Ajouter une couche vecteur** (ou glisser-déposer).
- Voir les attributs : clic droit sur la couche > **Ouvrir la table d'attributs**.
- Ordre des couches : celle du **haut** est dessinée **par-dessus**. Ranger : **points en haut, lignes au milieu, surfaces en bas**.
- Système du projet : affiché **en bas à droite** ; cliquer dessus pour le changer.

## Format Shapefile

| Extension | Contenu | Obligatoire ? |
|---|---|---|
| `.shp` | formes (géométries) | oui |
| `.shx` | index des formes | oui |
| `.dbf` | table des attributs | oui |
| `.prj` | système de coordonnées | non (sinon QGIS ne sait pas où placer la couche) |
| `.cpg` | encodage des caractères (accents) | non (sinon accents mal affichés) |

**3** obligatoires, **5** livrés en général. Une couche = tous les fichiers de même nom, à envoyer ensemble (souvent en `.zip`).

## Autres formats

| Extension | Mode | Particularité |
|---|---|---|
| `.shp` | vecteur | ancien, plusieurs fichiers, **une seule couche** |
| `.gpkg` (GeoPackage) | vecteur | moderne, **plusieurs couches dans un fichier** |
| `.geojson`, `.kml` | vecteur | texte, web |
| `.tif` (GeoTIFF) | **raster** | image géoréférencée, le raster le plus courant |
| `.csv` | tableau | points si colonnes X / Y : Couche > Ajouter une couche > Ajouter une couche de texte délimité |
| `.qgz` | projet | couches, styles, mise en page, **pas les données** |
| `.kml`, `.kmz` | vecteur | Google Earth, visualisation simple |
| PNG / JPG + `.pgw` / `.jgw` | raster | image + fichier de géoréférencement ; légers, moins d'infos |
| `.asc` (ASCII Grid) | raster | texte pour les MNT, lisible mais volumineux |

Cours d'introduction : Shapefile = historique, limitations techniques ; **GeoPackage = recommandé** ; GeoTIFF = standard du raster (géoréférencement intégré).

## BD TOPO reçue

Version 3.5, département 75 (Paris), Shapefile, Lambert 93 (`LAMB93`), édition du 15 juin 2026.

| Thème | Contenu | Exemples |
|---|---|---|
| ADMINISTRATIF | limites officielles | COMMUNE, ARRONDISSEMENT, DEPARTEMENT, REGION |
| ADRESSES | adresses, noms de rues | ADRESSE_BAN, VOIE_NOMMEE |
| BATI | constructions | BATIMENT, CIMETIERE, TERRAIN_DE_SPORT |
| HYDROGRAPHIE | eau | COURS_D_EAU, TRONCON_HYDROGRAPHIQUE, PLAN_D_EAU |
| LIEUX_NOMMES | noms de lieux | TOPONYMIE, ZONE_D_HABITATION |
| OCCUPATION_DU_SOL | ce qui couvre le sol | ZONE_DE_VEGETATION, HAIE |
| SERVICES_ET_ACTIVITES | réseaux, équipements | LIGNE_ELECTRIQUE, CANALISATION |
| TRANSPORT | voies de circulation | TRONCON_DE_ROUTE, TRONCON_DE_VOIE_FERREE, AERODROME |
| ZONES_REGLEMENTEES | zones protégées par la loi | FORET_PUBLIQUE, PARC_OU_RESERVE |

## Systèmes de coordonnées

| Code | Nom | Unité | Usage |
|---|---|---|---|
| EPSG:2154 | RGF93 / Lambert-93 | mètres | projection officielle de la France métropolitaine (BD TOPO) |
| EPSG:4326 | WGS 84 | degrés | GPS, monde entier |
| EPSG:3857 | Web Mercator | mètres | fonds de carte du web, distances déformées |

- Reconnaître l'unité : grands nombres (centaines de milliers, millions) = mètres ; petits nombres à virgule (moins de 180) = degrés. Lambert 93 : X de quelques centaines de milliers, Y de 6 à 7 millions.
- Distance en Lambert 93 (Pythagore) : `distance = √(écart X² + écart Y²)`, en mètres.
- La Terre est ronde, les cartes sont plates : toute projection déforme.
- **Projection à la volée** : QGIS reprojette **à l'affichage seulement** des couches de systèmes différents ; les fichiers d'origine ne changent pas.

## Pièges

- Une photo aérienne **montre** des routes mais reste un raster : pas de route cliquable.
- Un PNG / JPG sans son `.pgw` / `.jgw` s'ouvre mais ne sait pas où se placer.
- Google Maps affiche, mais ne croise pas tes données : pas un SIG.
- Un `.qgz` envoyé seul n'affiche rien : il faut aussi les fichiers de données.
- Un `.shp` seul est inutilisable ; un `.prj` ne remplace pas un `.shx` manquant.
- Une grande surface en haut cache les autres couches.
- « Tronçon » ne décide pas du thème : c'est **de quoi** c'est un tronçon (route → TRANSPORT, cours d'eau → HYDROGRAPHIE).
- ZONE_DE_VEGETATION → OCCUPATION_DU_SOL ; FORET_PUBLIQUE → ZONES_REGLEMENTEES.
- Additionner les écarts donne le trajet en escalier, pas la ligne droite ; Pythagore ne marche pas en degrés.
- Projet et données dans des systèmes différents → couches décalées : mettre le projet en EPSG:2154.
- Thème BATI = gros fichiers : ne charger que les couches utiles.
