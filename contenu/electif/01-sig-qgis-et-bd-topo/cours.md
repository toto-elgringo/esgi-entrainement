# SIG, QGIS et BD TOPO

> [!info] À savoir
> Ce chapitre pose les bases : ce qu'est un SIG (ses 4 étapes, ses 3 composantes, ce qui le distingue de Google Maps), le raster et le vecteur, les couches, les formats de fichiers, la BD TOPO reçue en cours (données de Paris) et les systèmes de coordonnées. Il reprend le **cours d'introduction à la cartographie** (Sébastien Wamster) et les définitions de la **fiche de rappel du partiel**.

## Un SIG, c'est quoi ?

Un **SIG** (**S**ystème d'**I**nformation **G**éographique) est un logiciel qui **stocke, affiche et analyse des données liées à un lieu** sur la Terre : routes, bâtiments, rivières, limites de communes…

Chaque objet a deux parties :

- une **géométrie** : sa forme et sa position (un point, une ligne ou une surface) ;
- des **attributs** : les informations qui le décrivent (nom, hauteur, nombre d'étages…), rangées dans un tableau.

**Exemple résolu : décrire une gare dans un SIG.**

1. Géométrie : où est la gare et quelle forme a-t-elle ? Son bâtiment a un contour au sol, c'est une surface placée à un endroit précis.
2. Attributs : ce qu'on sait d'elle, écrit dans une ligne du tableau : nom = « Gare de Lyon », hauteur = 25, usage = « transport ».
3. Le SIG relie les deux : quand tu cliques sur la forme dans la carte, il affiche la ligne du tableau qui lui correspond.

**À retenir :** un objet de SIG = une forme sur la carte (géométrie) + une ligne dans un tableau (attributs).

Tu utilises déjà des SIG sans le savoir : Strava, Deliveroo, Uber, Waze, SeLoger, Airbnb, la SNCF, Pokémon GO, une appli météo ou Google Maps placent tous des données sur une carte. Le cours d'introduction s'ouvre sur ces exemples.

### Les 4 étapes d'un SIG

Le cours le définit ainsi : un SIG permet de **capturer, stocker, analyser et visualiser** des données géographiques. Quatre verbes, dans l'ordre du travail :

| Étape | Ce que dit le cours |
|---|---|
| 1. **Capturer** | collecter les données (satellites, GPS) |
| 2. **Stocker** | organiser et conserver les données |
| 3. **Analyser** | traiter, croiser, calculer |
| 4. **Visualiser** | créer des cartes, des graphiques, des tableaux de bord (*dashboards*) |

**Exemple résolu : une appli de course à pied (comme Strava).**

1. **Capturer** : le GPS du téléphone enregistre ta position toutes les secondes.
2. **Stocker** : la trace est rangée dans la base de l'appli, avec la date et ton nom.
3. **Analyser** : l'appli calcule la distance, la vitesse, le dénivelé.
4. **Visualiser** : elle dessine ton parcours sur une carte et affiche un graphique de vitesse.

**À retenir :** capturer → stocker → analyser → visualiser.

### Les 3 composantes d'un SIG

Un SIG, ce n'est pas qu'un logiciel. Le cours en donne **trois composantes** :

| Composante | Ce que c'est |
|---|---|
| 1. **Les données** | les données géographiques : des géométries + des attributs, en vecteur ou en raster |
| 2. **Les outils** | ce qui sert à manipuler et analyser : des logiciels (**QGIS**, **ArcGIS**, **PostGIS**, une extension qui ajoute la géographie à une base de données) et du code (**Python**, **PyQGIS**, le Python de QGIS, **JavaScript**…) |
| 3. **Les utilisateurs** | les personnes qui interrogent les données et interprètent les résultats, avec une expertise **métier** (urbaniste, pompier, commerçant…) **et technique** |

**Exemple résolu : une mairie veut savoir quelles écoles sont loin d'un arrêt de bus.**

1. Données : la couche des écoles (points), celle des arrêts (points), les rues.
2. Outils : QGIS pour faire un tampon autour des arrêts et sélectionner les écoles en dehors.
3. Utilisateur : un agent de la mairie qui connaît la ville ; il sait qu'une école « loin » sur la carte peut avoir une navette privée, et il interprète le résultat avant de décider.

Sans l'une des trois, pas de réponse : pas de données (rien à analyser), pas d'outil (rien pour calculer), pas d'utilisateur (personne pour poser la question et comprendre la carte).

**À retenir :** un SIG = données + outils + utilisateurs.

### Un SIG n'est pas Google Maps

| Google Maps | SIG |
|---|---|
| service commercial **propriétaire** | **croiser** plusieurs sources de données |
| données et algorithmes **fermés** | analyses **statistiques spatiales** complexes |
| fonctionnalités **imposées** par Google | **modélisations** et simulations |
| conditions d'utilisation **restrictives** | **créer ses propres cartes** thématiques |
| **aucune création d'information** | **automatiser** des traitements sur des milliers de données |

Google Maps **montre** une carte faite par Google : on peut chercher un lieu ou un trajet, mais on ne peut pas y mettre ses propres données, les croiser, ni calculer quoi que ce soit de nouveau. Un SIG **crée de l'information** : on apporte ses données, on les analyse et on produit sa propre carte.

**Exemple résolu : « combien d'habitants vivent à moins de 500 m d'une pharmacie dans ma ville ? »**

1. Il faut croiser deux sources : les pharmacies et la population par quartier.
2. Il faut un calcul : un tampon de 500 m, puis une somme des habitants dedans.
3. Google Maps affiche les pharmacies, mais n'a ni la population ni d'outil de tampon : impossible.
4. Dans un SIG (QGIS), on charge les deux couches, on fait le tampon, on additionne : la réponse est un nombre qu'aucune carte ne donnait.

**À retenir :** Google Maps = regarder la carte de Google ; SIG = croiser ses données et créer une information nouvelle.

### Pourquoi utiliser un SIG ?

Le cours résume : **un SIG transforme des données brutes en information exploitable et en aide à la décision**. Quatre avantages :

| Avantage | Ce que ça veut dire |
|---|---|
| 1. **Visualiser des tendances invisibles** (*patterns*) | des données dans un tableau Excel sont difficiles à interpréter ; sur une carte, les tendances spatiales apparaissent tout de suite. « Une image vaut mille mots (et mille lignes de tableau) » |
| 2. **Décider selon la localisation** | « Où ? » est souvent la question la plus importante : où ouvrir un commerce, où construire une infrastructure ? Le SIG donne des réponses **factuelles et mesurables** |
| 3. **Optimiser ressources et processus** | optimiser des tournées, des réseaux, des implantations ; réduire les coûts, le temps, l'impact sur l'environnement ; **modéliser avant d'agir** dans le réel |
| 4. **Communiquer efficacement** | une carte parle à tout le monde, pas besoin d'être expert : elle aide à convaincre et rend les données compréhensibles |

**Exemple résolu : quel avantage ?**

| Situation | Avantage |
|---|---|
| 3 000 lignes d'accidents de la route : sur la carte, ils se regroupent autour de 4 carrefours | visualiser des tendances invisibles |
| une enseigne choisit la commune où ouvrir son prochain magasin | décider selon la localisation |
| un livreur réduit de 20 % les kilomètres de sa tournée | optimiser |
| le maire montre aux habitants une carte des futures pistes cyclables | communiquer |

**À retenir :** voir, décider « où ? », optimiser, communiquer.

## Raster et vecteur

Un SIG range ses données de deux façons très différentes :

| Mode | Comment c'est fait | Exemples |
|---|---|---|
| **Raster** | une **image** faite de **pixels** (on dit aussi **cellules**) ; chaque pixel porte **une valeur** (une couleur, une altitude, une température…) | photo aérienne, image satellite, modèle d'élévation (l'altitude de chaque case du terrain) |
| **Vecteur** | des **objets** décrits par leur **géométrie** : **point**, **ligne** ou **polygone** | un arbre ou une pharmacie (point), une route ou un cours d'eau (ligne), une commune ou un bâtiment (polygone) |

![À gauche deux données vecteur (un réseau de rues en lignes, des points sur un fond de carte), à droite deux rasters (une carte d'altitude en couleurs, une image satellite)](images/vecteur-et-raster.webp "Vecteur (à gauche) contre raster (à droite) : des objets géométriques d'un côté, une grille de pixels de l'autre")

### Les trois géométries du vecteur

| Géométrie | Ce que c'est | Exemples du cours |
|---|---|---|
| **Point** | une localisation précise (X, Y) | villes, arbres, commerces, arrêts de bus, capteurs météo |
| **Ligne** | une suite de points connectés | routes, rivières, réseaux électriques, voies ferrées, sentiers |
| **Polygone** | une surface fermée | parcelles cadastrales, bâtiments, communes, lacs, zones protégées |

Une ville est un point **à petite échelle** (vue de loin, sur la carte de France) ; vue de près, c'est un polygone (ses limites). Voir « Choisir le type de géométrie » plus bas.

### Le raster en détail

Un raster est une **grille régulière** de pixels (on dit aussi **cellules**), organisée en **lignes et colonnes**. Chaque pixel :

- couvre une **surface** au sol : c'est la **résolution** (par exemple 10 m × 10 m) ;
- porte **une valeur numérique** qui représente une information : altitude, température, couleur…

![Un modèle numérique de terrain en niveaux de gris, avec deux zooms successifs jusqu'à une grille de cases contenant chacune une altitude](images/raster-grille-mnt.webp "Un raster vu de près : en zoomant, l'image devient une grille de cases, chacune avec sa valeur (ici une altitude)")

Exemples d'utilisation du raster vus en cours :

| Raster | Valeur portée par chaque pixel |
|---|---|
| **images satellite** (photos de la Terre depuis l'espace) | une couleur |
| **photos aériennes** (prises par avion ou drone) | une couleur |
| **MNT** (**M**odèle **N**umérique de **T**errain) | l'**altitude** de chaque point |
| cartes de température, de précipitations | une température, une quantité de pluie |
| occupation des sols | un type de sol (forêt, champ, ville…) |
| **NDVI** (indice de végétation) | un nombre qui dit si la végétation est dense et en bonne santé |

**Exemple résolu : la résolution.** Un raster a une résolution de 10 m × 10 m et couvre un terrain de 1 km × 1 km.

1. Sur 1 km = 1 000 m de large, il y a 1 000 / 10 = **100** pixels par ligne.
2. Sur 1 000 m de haut, **100** lignes.
3. En tout : 100 × 100 = **10 000** pixels, chacun avec une seule valeur.

Une maison de 8 m × 8 m est plus petite qu'un pixel : elle ne peut pas apparaître seule, elle se mélange avec ce qui l'entoure. Plus la résolution est **petite** (1 m au lieu de 10 m), plus l'image est **détaillée**… et plus le fichier est lourd.

**À retenir :** raster = grille de lignes et colonnes ; résolution = la surface couverte par un pixel ; une valeur par pixel.

### Les mots du vecteur

Trois mots vont avec le vecteur :

- une **entité** est **un** objet d'une couche vecteur : une commune dans la couche des communes ;
- la **table attributaire** (ou table d'attributs) est le tableau qui accompagne la couche : **une ligne = une entité**, **une colonne = un champ** (nom, population, code INSEE…) ;
- chaque champ a un **type** : **texte**, **nombre** ou **date**. Ce type compte pour les couleurs : un champ texte se colore en **catégorisé** (une couleur par valeur), un champ nombre en **gradué** (du clair au foncé).

**Exemple résolu : raster ou vecteur ?**

| Donnée | Des pixels avec une valeur, ou des objets avec une forme ? | Mode |
|---|---|---|
| une photo aérienne de Paris | une image : chaque pixel a une couleur | raster |
| l'altitude du terrain, case par case | chaque case (pixel) porte une altitude | raster |
| les communes d'Île-de-France | des objets avec un contour et un nom | vecteur (polygones) |
| les arrêts de bus | des objets placés à un endroit | vecteur (points) |

Piège : une photo aérienne **montre** des routes et des bâtiments, mais ce ne sont que des pixels colorés. On ne peut pas cliquer sur « une route » pour lire son nom : il faudrait une couche vecteur des routes.

**À retenir :** raster = pixels qui portent une valeur ; vecteur = entités (point, ligne, polygone) avec une ligne chacune dans la table attributaire.

## QGIS et les couches

**QGIS** est un SIG **gratuit et libre**. On y empile des **couches** : une couche contient un seul type d'objet (les bâtiments, les routes, les communes…). La carte finale, c'est toutes les couches superposées, comme des calques transparents.

| Type de géométrie | Exemples |
|---|---|
| Point | adresse, pylône, arrêt de bus |
| Ligne | tronçon de route, cours d'eau, voie ferrée |
| Surface (polygone) | bâtiment, commune, parc |

### QGIS ou ArcGIS ?

Les deux sont des SIG, mais pas aux mêmes conditions :

| Logiciel | Éditeur | Licence | Prix |
|---|---|---|---|
| **QGIS** | communauté (projet ouvert) | **libre** (*open source* : le code est public, chacun peut l'utiliser et l'améliorer) | **gratuit** |
| **ArcGIS** | la société **Esri** | **propriétaire** (le code appartient à l'entreprise) | **payant** |

**Exemple résolu : une petite mairie sans budget veut faire ses cartes.** Elle n'a pas d'argent pour des licences : elle prend **QGIS**, gratuit, qu'elle peut installer sur autant d'ordinateurs qu'elle veut. ArcGIS ferait le même travail, mais il faudrait payer Esri.

**À retenir :** QGIS = libre et gratuit ; ArcGIS = Esri, propriétaire et payant.

### Choisir le type de géométrie

On se pose trois questions, dans l'ordre :

1. L'objet a-t-il une **aire** (on pourrait mesurer combien de m² il couvre) ? Oui : **surface**.
2. Sinon, a-t-il surtout une **longueur** (on suit un tracé d'un bout à l'autre) ? Oui : **ligne**.
3. Sinon, c'est une simple **position** : **point**.

**Exemple résolu :**

| Objet | A une aire utile ? | A surtout une longueur ? | Géométrie |
|---|---|---|---|
| un stade | oui (le terrain couvre une zone) | | surface |
| une ligne de métro | non (on veut son tracé) | oui | ligne |
| une borne de vélos | non | non (c'est un emplacement) | point |
| un département | oui (un territoire délimité) | | surface |

Le choix dépend aussi de l'**échelle** : vu de très loin, une ville entière peut devenir un point ; vu de près, une large rivière peut être dessinée en surface. On garde le cas **le plus courant**.

**À retenir :** une aire → surface ; un tracé → ligne ; juste un emplacement → point.

### L'ordre des couches

Dans le panneau des couches de QGIS, la couche **du haut est dessinée en dernier**, donc **par-dessus** les autres.

> [!tip] Astuce
> Range les couches de la plus « fine » à la plus « large » : **points en haut, puis lignes, puis surfaces**. Sinon une grande surface cache tout ce qui est en dessous.

**Exemple résolu :** tu as, de haut en bas, `PARC` (surfaces), `ARRET_BUS` (points), `VOIE_FERREE` (lignes), et tu ne vois que les parcs.

1. `PARC` est en haut : ses surfaces pleines recouvrent ce qui est dessous. C'est la cause du problème.
2. On remonte les points (`ARRET_BUS`) tout en haut : ils sont petits et ne cachent presque rien.
3. Les lignes (`VOIE_FERREE`) au milieu.
4. Les surfaces (`PARC`) tout en bas.

Nouvel ordre, de haut en bas : `ARRET_BUS`, `VOIE_FERREE`, `PARC`. Tout est visible.

**À retenir :** haut = dessiné par-dessus ; donc points en haut, lignes au milieu, surfaces en bas.

### Ouvrir une couche et lire ses attributs

Pour ouvrir une couche : menu **Couche > Ajouter une couche > Ajouter une couche vecteur** (ou glisser-déposer le fichier). Pour voir les informations de chaque objet : clic droit sur la couche, **Ouvrir la table d'attributs** (une ligne par objet, une colonne par attribut).

```anim
couches
```

## Le format Shapefile

Le **Shapefile** (SHP) est un format très répandu. Une couche n'est pas un seul fichier mais **plusieurs fichiers de même nom** qui vont ensemble :

| Extension | Contenu | Obligatoire ? |
|---|---|---|
| `.shp` | les formes (géométries) | oui |
| `.shx` | l'index des formes (pour retrouver vite chaque forme dans le `.shp`) | oui |
| `.dbf` | la table des attributs | oui |
| `.prj` | le système de coordonnées | non, mais sans lui QGIS ne sait pas où placer la couche |
| `.cpg` | l'encodage des caractères (comment lire les accents) | non, mais sans lui les accents peuvent s'afficher mal |

Pour mémoriser : *shp* = *shape* (forme), *shx* = index des *shapes*, *dbf* = *database file* (fichier de base de données), *prj* = projection, *cpg* = *code page* (encodage).

Il y a donc deux nombres à ne pas confondre : **3 fichiers obligatoires** (`.shp`, `.shx`, `.dbf`) pour que la couche s'ouvre, et en général **5 fichiers livrés** pour qu'elle soit complète (position et accents compris).

> [!warning] Piège
> Ne sépare jamais les fichiers d'une même couche : un `.shp` seul est inutilisable sans son `.shx` et son `.dbf`.

**Exemple résolu : on te donne `ROUTES.shp`, `ROUTES.dbf` et `ROUTES.prj`. La couche s'ouvre-t-elle ?**

On vérifie les trois obligatoires un par un :

| Fichier obligatoire | Présent ? |
|---|---|
| `ROUTES.shp` | oui |
| `ROUTES.shx` | **non** |
| `ROUTES.dbf` | oui |

Il manque le `.shx` : la couche ne s'ouvre pas correctement. Le `.prj` présent ne remplace pas le fichier manquant. Pour la partager sans problème, on envoie les fichiers de même nom **tous ensemble** (souvent dans un `.zip`).

**À retenir :** une couche Shapefile = tous les fichiers de même nom ; `.shp` + `.shx` + `.dbf` au strict minimum, `.prj` et `.cpg` pour qu'elle soit complète.

```anim
shapefile
```

## Les autres formats de fichiers

Le Shapefile n'est pas le seul format. Ceux de la fiche de rappel du partiel :

| Extension | Nom | Raster ou vecteur ? | À retenir |
|---|---|---|---|
| `.shp` | Shapefile | vecteur | ancien et très répandu ; **plusieurs fichiers**, **une seule couche** |
| `.gpkg` | GeoPackage | vecteur | moderne ; **plusieurs couches dans un seul fichier** |
| `.geojson`, `.kml` | GeoJSON, KML | vecteur | formats **texte**, très utilisés **sur le web** |
| `.tif` | GeoTIFF | **raster** | le format raster le plus courant : une image **géoréférencée** (chaque pixel sait où il est sur la Terre) |
| `.csv` | CSV | ni l'un ni l'autre au départ | un simple **tableau texte** ; s'il a des colonnes **X / Y** (longitude / latitude), QGIS peut en faire des **points** |
| `.qgz` | projet QGIS | aucun | la liste des couches, leurs styles et la mise en page, **mais pas les données** |

Un CSV avec des colonnes X / Y s'ouvre par **Couche > Ajouter une couche > Ajouter une couche de texte délimité** : on indique quelle colonne est X et laquelle est Y, et chaque ligne devient un point.

**Exemple résolu : un dossier contient `relief.tif`, `ecoles.csv` (avec des colonnes longitude et latitude), `quartiers.gpkg` et `etude.qgz`. Que contient chaque fichier ?**

1. `relief.tif` : un **GeoTIFF**, donc un **raster** (des pixels qui portent une altitude).
2. `ecoles.csv` : un **tableau** ; grâce aux colonnes longitude / latitude, on l'ajoute comme couche de texte délimité et chaque école devient un **point**.
3. `quartiers.gpkg` : un **GeoPackage**, des couches **vecteur** rangées dans un seul fichier.
4. `etude.qgz` : le **projet** QGIS. Il ne contient aucune donnée : envoyé seul, il ne montrera rien. Il faut l'envoyer **avec** les trois autres fichiers.

**À retenir :** `.tif` = raster ; `.shp`, `.gpkg`, `.geojson`, `.kml` = vecteur ; `.csv` = tableau (points si X / Y) ; `.qgz` = le projet, sans les données.

### Les formats du cours d'introduction

Le cours d'introduction ajoute quelques précisions et trois formats :

| Format | Raster ou vecteur ? | Ce qu'en dit le cours |
|---|---|---|
| Shapefile (`.shp`) | vecteur | format **historique**, très répandu, plusieurs fichiers (`.shp`, `.shx`, `.dbf`, `.prj`…), des **limitations techniques** (par exemple des noms de champs de 10 caractères au plus) |
| GeoJSON (`.geojson`) | vecteur | format **texte lisible** (du JSON), **parfait pour le web** |
| GeoPackage (`.gpkg`) | vecteur | format moderne, **recommandé** : un seul fichier, pas de limitations, peut contenir plusieurs couches |
| KML / KMZ (`.kml`, `.kmz`) | vecteur | le format de **Google Earth**, pratique pour une visualisation simple (le KMZ est un KML compressé) |
| GeoTIFF (`.tif`, `.tiff`) | raster | image avec **géoréférencement intégré** : le **standard** du raster géographique |
| PNG / JPG géoréférencés | raster | une image classique **+ un petit fichier de géoréférencement à côté** (`.pgw` pour un PNG, `.jgw` pour un JPG) ; plus légers mais moins d'informations |
| ASCII Grid (`.asc`) | raster | format **texte** pour les MNT (altitudes) : lisible mais volumineux |

**Géoréférencé** veut dire que l'image sait **où elle est sur la Terre** : chaque pixel a une position. Un GeoTIFF garde cette information **dans** le fichier ; un PNG ou un JPG ne sait pas le faire, d'où le petit fichier `.pgw` / `.jgw` qui l'accompagne (comme le `.prj` accompagne un Shapefile).

**Exemple résolu : on te donne `plan.jpg` et `plan.jgw`.** C'est un **raster** (une image JPG). Le `.jgw` porte sa position : si tu l'envoies sans lui, QGIS ouvre l'image mais ne sait pas où la placer. Les deux fichiers vont ensemble.

**À retenir :** vecteur = `.shp`, `.geojson`, `.gpkg` (recommandé), `.kml` ; raster = `.tif` (standard), PNG / JPG + `.pgw` / `.jgw`, `.asc`.

## La BD TOPO de l'IGN

L'**IGN** (Institut national de l'information géographique et forestière) produit les données de référence en France. Sa **BD TOPO** décrit tout le territoire : bâti, routes, eau, végétation, limites administratives…

Ne pas confondre avec d'autres producteurs : l'**INSEE** fait des statistiques (population, revenus), **Météo-France** des données météo, et **OpenStreetMap** est une carte collaborative remplie par des bénévoles.

Les données reçues : BD TOPO **version 3.5**, département **75 (Paris)**, au format **Shapefile**, en **Lambert 93** (noté `LAMB93` dans le nom du dossier), édition du 15 juin 2026. Elles sont rangées en 9 thèmes :

| Thème | Ce qu'il décrit | Exemples de couches |
|---|---|---|
| ADMINISTRATIF | les limites officielles | COMMUNE, ARRONDISSEMENT, DEPARTEMENT, REGION |
| ADRESSES | les adresses et les noms de rues | ADRESSE_BAN, VOIE_NOMMEE |
| BATI | les constructions | BATIMENT, CIMETIERE, TERRAIN_DE_SPORT |
| HYDROGRAPHIE | l'eau | COURS_D_EAU, TRONCON_HYDROGRAPHIQUE, PLAN_D_EAU |
| LIEUX_NOMMES | les noms de lieux | TOPONYMIE, ZONE_D_HABITATION |
| OCCUPATION_DU_SOL | ce qui couvre le sol | ZONE_DE_VEGETATION, HAIE |
| SERVICES_ET_ACTIVITES | les réseaux et équipements | LIGNE_ELECTRIQUE, CANALISATION |
| TRANSPORT | les voies de circulation | TRONCON_DE_ROUTE, TRONCON_DE_VOIE_FERREE, AERODROME |
| ZONES_REGLEMENTEES | les zones protégées par la loi | FORET_PUBLIQUE, PARC_OU_RESERVE |

**Exemple résolu : où chercher `TRONCON_DE_VOIE_FERREE` ?**

1. On lit le nom : une voie ferrée, c'est le chemin des trains.
2. On cherche le thème qui décrit ce genre de chose : les voies de circulation, donc **TRANSPORT**.
3. Piège du mot « tronçon » : il existe aussi dans HYDROGRAPHIE (`TRONCON_HYDROGRAPHIQUE`, un morceau de cours d'eau). Ce n'est pas le mot « tronçon » qui décide, c'est **de quoi** c'est un tronçon.

Autre piège : `ZONE_DE_VEGETATION` décrit ce qui pousse sur le sol (OCCUPATION_DU_SOL), alors que `FORET_PUBLIQUE` décrit une zone protégée par la loi (ZONES_REGLEMENTEES).

**À retenir :** demande-toi « de quoi parle cette couche ? » (eau, construction, limite officielle, circulation…) puis prends le thème qui porte ce nom.

> [!tip] Astuce
> Le thème BATI contient de gros fichiers : ne charge que les couches utiles.

## Les systèmes de coordonnées

Pour placer un objet, il faut un **système de coordonnées**. Le cours d'introduction le résume : **la Terre est ronde, les cartes sont plates, impossible de projeter sans déformer**. Une **projection** est la façon d'aplatir la Terre sur une carte ; chacune déforme quelque chose (les distances, les surfaces ou les formes), d'où plusieurs systèmes selon l'usage. Deux familles :

- **coordonnées géographiques** : latitude et longitude, en **degrés** (ex. WGS 84, celui du GPS, code EPSG:4326). Une latitude va de -90 à 90 et une longitude de -180 à 180 ;
- **coordonnées projetées** : la Terre est « aplatie » sur un plan, les coordonnées sont en **mètres**.

Chaque système a un numéro unique, son **code EPSG** :

| Code | Nom | Unité | Usage |
|---|---|---|---|
| EPSG:2154 | RGF93 / Lambert-93 | mètres | projection officielle de la France métropolitaine |
| EPSG:4326 | WGS 84 | degrés | GPS, coordonnées partout dans le monde |
| EPSG:3857 | Web Mercator | mètres | fonds de carte du web (OpenStreetMap, Google Maps), distances déformées |

Le **Lambert 93** (RGF93 / Lambert-93, code **EPSG:2154**) est la projection officielle de la France métropolitaine. Comme ses coordonnées sont en mètres, on mesure directement des distances et des surfaces.

**Exemple résolu : reconnaître l'unité.** On lit le point (648 500 ; 6 859 000).

1. Des degrés ? Impossible : une latitude ne dépasse jamais 90 et une longitude 180, or on lit 648 500.
2. Ce sont donc des **mètres**, dans un système projeté. Pour la France, c'est typiquement le Lambert 93 : X autour de quelques centaines de milliers, Y autour de 6 à 7 millions.
3. À l'inverse, (48,85 ; 2,35) est un couple latitude / longitude en degrés (WGS 84).

**À retenir :** grands nombres (centaines de milliers, millions) = mètres ; petits nombres à virgule (moins de 180) = degrés.

### Mesurer une distance en Lambert 93

Comme les coordonnées sont en mètres sur un plan, la distance en ligne droite entre deux points se calcule avec **Pythagore** :

distance = √( (écart en X)² + (écart en Y)² )

**Exemple résolu :** C = (650 000 ; 6 860 000) et D = (656 000 ; 6 868 000).

1. Écart en X : 656 000 - 650 000 = 6 000 m.
2. Écart en Y : 6 868 000 - 6 860 000 = 8 000 m.
3. Carrés : 6 000² = 36 000 000 et 8 000² = 64 000 000.
4. Somme : 36 000 000 + 64 000 000 = 100 000 000.
5. Racine carrée : √100 000 000 = 10 000. La distance CD vaut **10 000 m**, soit 10 km.

Piège : additionner les écarts (6 000 + 8 000 = 14 000) donne le trajet « en escalier » (d'abord vers l'est, puis vers le nord), pas la ligne droite. Et ce calcul ne marche **pas** en degrés : un degré ne fait pas toujours la même longueur au sol.

**À retenir :** en Lambert 93, distance = √(écart X² + écart Y²), résultat directement en mètres.

> [!warning] Piège
> Vérifie le système du projet (en bas à droite dans QGIS) : il doit être **EPSG:2154** pour les données de la BD TOPO. Mélanger deux systèmes sans conversion décale les couches.

**Exemple résolu : un projet affiche EPSG:4326 et tu charges la BD TOPO.** Les données sont en Lambert 93 (EPSG:2154), le projet en degrés : les mesures ne sont pas en mètres et les couches peuvent mal se superposer. On clique sur le code en bas à droite et on choisit **EPSG:2154**, le même système que les données.

**À retenir :** le projet doit être dans le même système que les données ; pour la BD TOPO, EPSG:2154.

### La projection à la volée

Quand on charge des couches qui ont des systèmes **différents**, QGIS les affiche quand même ensemble : il les **reprojette à l'affichage seulement**, c'est la **projection à la volée** (fiche de rappel du partiel). Les **fichiers d'origine ne sont pas modifiés** : une couche en EPSG:4326 reste en degrés dans son fichier, même si elle s'affiche bien sur un projet en EPSG:2154.

**Exemple résolu : un fond OpenStreetMap (EPSG:3857) et la BD TOPO (EPSG:2154) dans un projet en EPSG:2154.**

1. Les deux se superposent bien à l'écran : QGIS convertit le fond OSM à la volée.
2. Le fichier ou le service d'origine n'a pas changé : il est toujours en EPSG:3857.
3. Pour **mesurer** (un tampon par exemple), c'est le système **de la couche** qui compte : il faut une couche réellement en mètres (EPSG:2154), au besoin en la **reprojetant** pour de vrai (Vecteur > Outils de gestion de données > Reprojeter une couche, vu dans l'exercice 3).

**À retenir :** projection à la volée = seulement l'affichage ; le fichier garde son système.

```anim
coordonnees
```
