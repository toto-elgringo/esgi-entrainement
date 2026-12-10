# Fiche de rappel du partiel : tout le cours SIG

## Définitions

- **Raster** : image faite de **pixels** (cellules), chaque pixel porte une valeur (couleur, altitude, température). Ex. : photo aérienne, image satellite, modèle d'élévation.
- **Vecteur** : objets décrits par leur **géométrie** : **point** (arbre, pharmacie), **ligne** (route, cours d'eau), **polygone** (commune, bâtiment).
- **Entité** : **un** objet d'une couche vecteur.
- **Table attributaire** : **une ligne = une entité**, **une colonne = un champ**.
- **Type de champ** : **texte**, **nombre** ou **date** ; il décide de la symbologie.
- **WGS84** : système des **GPS**, monde entier, **degrés** (latitude, longitude).
- **Lambert 93** : projection **officielle** de la France métropolitaine, en **mètres**, pour **mesurer**.
- **Projection à la volée** : reprojection **à l'affichage seulement**, fichiers **non modifiés**.

## Formats

| Extension | À savoir |
|---|---|
| `.shp` | vecteur ancien, **plusieurs fichiers**, **une couche** |
| `.gpkg` | vecteur moderne, **plusieurs couches, un fichier** |
| `.geojson`, `.kml` | vecteur **texte**, web |
| `.tif` | **raster** géoréférencé (GeoTIFF) |
| `.csv` | tableau texte ; X / Y → **points** |
| `.qgz` | projet : couches, styles, mise en page, **sans les données** |

## QGIS

| Besoin | Outil |
|---|---|
| ordre d'affichage | **panneau Couches** (en haut = au-dessus) |
| modifier, ajouter, supprimer | **mode édition** (sinon lecture seule) |
| charger un CSV X / Y | Couche > Ajouter une couche > **texte délimité** |
| formule sur toutes les entités | **calculatrice de champs** |
| réutiliser des styles | **bibliothèque de styles** (gestionnaire de styles) |
| automatiser | **console Python** |
| installer un plugin | **Extensions > Installer/Gérer les extensions** |

| Plugin | Rôle |
|---|---|
| **QuickOSM** | objets OSM filtrés par **clé / valeur** (`amenity=pharmacy`) |
| **QuickMapServices** | **fonds de carte** (image), sans téléchargement |
| **qgis2web** | **carte web** interactive (Leaflet, OpenLayers) |

## Symbologie et mise en page

- **Catégorisée** : une couleur par catégorie, champ **texte**.
- **Graduée** : classes du clair au foncé, champ **nombre**.
- **Marqueur SVG** : icône personnalisée pour des points.
- **Étiquettes** : valeur d'un champ écrite sur la carte.
- **Composeur d'impression** : **titre**, **légende** (symboles), **échelle** (carte / réalité), **flèche du Nord** (orientation).
- Échelle 1:N : distance réelle = distance sur la carte × N.

## Sélections et analyses

| Demande | Outil |
|---|---|
| n'afficher que… | **filtre** (constructeur de requête) |
| condition sur une colonne | **sélection par attributs** |
| position (dans, touche) | **sélection par localisation** |
| à moins de X m | **tampon** (Vecteur > Outils de géotraitement > Tampon) |
| champ commun | **jointure attributaire** (code INSEE, pas le nom) |
| sans champ commun | **jointure spatiale** (position) |
| adresse → point | **géocodage** (BAN, Base Adresse Nationale) |
| trajet réel | **plus court chemin** sur le réseau ; **vol d'oiseau** = ligne droite |

## SQL

| Mot-clé | Rôle |
|---|---|
| `SELECT` | colonnes à afficher |
| `FROM` | table |
| `WHERE` | garde les lignes qui respectent une condition |
| `GROUP BY` | regroupe les lignes de même valeur |
| `COUNT()`, `SUM()`, `AVG()`, `MAX()` | nombre, somme, moyenne, maximum |
| `ORDER BY` | trie (`DESC` décroissant) |

```sql
SELECT departement, COUNT(*)
FROM installations
WHERE lib_regime = 'Autorisation'
GROUP BY departement;
```

## Flux et sources

| Nom | À savoir |
|---|---|
| **WMS** | **image** stylisée, affichage seulement |
| **WFS** | **géométries + attributs**, analyser et modifier |
| **OpenStreetMap** | **collaboratif** : bénévoles, GPS, terrain, imports publics |
| **BD TOPO** | **officielle**, détaillée, **IGN** |
| **Cadastre** | découpage en **parcelles** |
| **Géorisques** | risques naturels et technologiques à une adresse |
| **ICPE** | Installation Classée pour la Protection de l'Environnement |
| **SEVESO** | directive **européenne**, **seuil haut / bas** selon les quantités ; les ICPE les plus dangereuses |
| **QGIS / ArcGIS** | QGIS **libre et gratuit** ; ArcGIS (**Esri**) **propriétaire et payant** |

## Pièges

- `.qgz` envoyé seul = aucune donnée.
- Tampon en WGS84 = des **degrés** : enregistrer en Lambert 93 avant.
- « Dans la zone » n'est dans aucune colonne : sélection **par localisation**.
- Jointure sur le nom : plusieurs communes ont le même nom.
- Un groupe sans ligne après le `WHERE` **n'apparaît pas** (pas de 0).
- `GROUP BY` regroupe, `ORDER BY` trie.
