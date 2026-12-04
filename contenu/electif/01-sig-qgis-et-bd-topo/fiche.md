# SIG, QGIS et BD TOPO

## Définitions

- **SIG** (Système d'Information Géographique) : logiciel qui stocke, affiche et analyse des données liées à un lieu.
- **Objet** : une **géométrie** (forme et position) + des **attributs** (une ligne dans un tableau : nom, hauteur…).
- **QGIS** : SIG gratuit et libre.
- **Couche** : un seul type d'objet (bâtiments, routes, communes…) ; la carte = les couches superposées.
- **Table d'attributs** : une ligne par objet, une colonne par attribut.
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

## Pièges

- Un `.shp` seul est inutilisable ; un `.prj` ne remplace pas un `.shx` manquant.
- Une grande surface en haut cache les autres couches.
- « Tronçon » ne décide pas du thème : c'est **de quoi** c'est un tronçon (route → TRANSPORT, cours d'eau → HYDROGRAPHIE).
- ZONE_DE_VEGETATION → OCCUPATION_DU_SOL ; FORET_PUBLIQUE → ZONES_REGLEMENTEES.
- Additionner les écarts donne le trajet en escalier, pas la ligne droite ; Pythagore ne marche pas en degrés.
- Projet et données dans des systèmes différents → couches décalées : mettre le projet en EPSG:2154.
- Thème BATI = gros fichiers : ne charger que les couches utiles.
