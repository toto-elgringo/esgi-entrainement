# Analyse spatiale et OpenStreetMap

## Définitions

- **Analyse spatiale** : utilise la **position** des objets (près de, dans, touche). Outils : **Tampon**, **Sélectionner par localisation**.
- **Requête attributaire** : lit seulement la table d'attributs. Outils : Sélectionner par expression, Filtre.
- **Zone tampon** (*buffer*) : surface à une distance donnée autour d'un objet ; crée une **nouvelle couche** de surfaces, l'originale n'est pas modifiée.
- **Étiquette OSM** (*tag*) : `clé=valeur` en **anglais** et en **minuscules** (clé = de quoi on parle, valeur = précision).
- **QuickOSM** : charge des objets OSM comme une couche. **QuickMapServices** : seulement des fonds de carte (images).
- **Géocodage** : transforme une **adresse postale** en **point** (coordonnées) ; en France avec la **BAN** (Base Adresse Nationale, couche `ADRESSE_BAN` de la BD TOPO).
- **Distance à vol d'oiseau** : ligne droite, ignore les obstacles. **Plus court chemin** : suit le réseau (routes, chemins), toujours au moins aussi long.

## Menus et outils

| Action | Où |
|---|---|
| Tampon | **Vecteur > Géotraitement > Tampon** (couche, distance) |
| Sélection par localisation | **Vecteur > Outils de recherche > Sélectionner par localisation** |
| Reprojeter | clic droit > **Exporter > Sauvegarder les objets sous…** + choisir le système |
| Exporter le résultat | clic droit > **Exporter > Sauvegarder les objets sélectionnés sous…** + cocher **« Sauvegarder seulement les objets sélectionnés »** |
| Système d'une couche | propriétés de la couche > Information |
| Distance directe (variante) | **Matrice de distance** ou `distance(...)` dans une expression |

## Tampons

| Objet de départ | Tampon |
|---|---|
| point | disque de rayon = distance |
| ligne | bande de chaque côté, arrondie aux bouts |
| surface | surface agrandie tout autour |

- Distance dans l'**unité de la couche** : EPSG:2154 → mètres ; EPSG:4326 → degrés (reprojeter d'abord).
- Convertir en mètres : 1 km = 1 000 m (2,5 km → `2500`).

## Sélection par localisation

« Sélectionner les objets de **[A]** qui **[relation]** les objets de **[B]** » : A = couche à garder, B = couche de comparaison (zone).

| Relation | Sens |
|---|---|
| intersecte | se touchent ou se recouvrent (la plus large, pour « dans une zone ») |
| contient | A contient entièrement B |
| est à l'intérieur | A est dans B |
| touche | les bords se touchent |
| est disjoint | aucun point commun (inverse de « intersecte ») |
| égale | formes identiques |

Une sélection n'a pas de doublon (tampons qui se chevauchent).

## Méthode : « les X à moins de N m des Y »

1. Charger les couches (gares : BD TOPO ou OSM ; restaurants : OSM avec QuickOSM).
2. Reprojeter en **EPSG:2154**.
3. **Tampon** de N m autour des Y.
4. **Sélectionner par localisation** les X qui **intersectent** le tampon.
5. Exporter la sélection.

## Requêtes QuickOSM

| Recherche | Clé | Valeur |
|---|---|---|
| restaurants | `amenity` | `restaurant` |
| cuisine italienne / japonaise | `cuisine` | `italian` / `japanese` |
| boulangeries | `shop` | `bakery` |

Deux conditions = l'objet doit avoir **les deux** étiquettes. Zone : « Dans » + nom de la commune, puis **Exécuter la requête**. Résultat en EPSG:4326.

## Formats d'export

| Format | Usage |
|---|---|
| **GeoPackage** (`.gpkg`) | **à préférer** : un seul fichier, noms longs et accents |
| Shapefile (`.shp`) | anciens outils ; plusieurs fichiers, noms de champs limités à 10 caractères |
| CSV | tableau sans géométrie (ou avec X/Y) |

PDF, PNG, JPEG = **images** de carte, pas des données.

## Pièges

- Tampon de « 200 » en EPSG:4326 = 200 degrés ; saisir 2,5 pour 2,5 km en mètres = 2,5 m.
- « Dans le tampon » n'est écrit dans aucune colonne : sélection par localisation, pas par expression.
- Jointure, filtre, fusion de couches, symbologie ne tracent pas de zone.
- OSM : valeur en français (`japonais`), majuscule, ou boulangerie avec `amenity` → rien ne sort.
- Un restaurant sans clé `cuisine` n'est pas trouvé comme « italien ».
- Sans la case « objets sélectionnés », on exporte toute la couche.
- Un tableau d'adresses sans X / Y ne se place pas : il faut d'abord le géocoder.
- Temps de trajet réel = plus court chemin, pas vol d'oiseau (qui traverse fleuves et bâtiments).
