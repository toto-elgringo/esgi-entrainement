# Fiche de rappel du partiel : tout le cours SIG

Le prof a donné une **fiche de rappel** qui liste tout ce qu'il faut savoir pour le partiel, en 9 parties. Ce cours la reprend **dans l'ordre**, notion par notion : une définition simple, un exemple résolu pas à pas, les pièges, puis « À retenir ». La fiche du prof est recopiée en entier à la fin du cours.

> [!info] Comment réviser
> 1. Lis une partie, puis ferme le cours et redis les définitions à voix haute.
> 2. Fais le quiz et les exercices de ce chapitre.
> 3. Termine par le sujet **« Partiel 1 : cours SIG »** des examens blancs, chrono lancé.

Un **SIG** (Système d'Information Géographique) est un logiciel qui affiche, range et analyse des données placées sur une carte. Le SIG du cours est **QGIS**.

## 1. Les bases : raster, vecteur et table attributaire

Une donnée géographique se présente sous deux grandes formes : le **raster** et le **vecteur**.

### Le raster

Un **raster** est une **image composée de pixels** (on dit aussi **cellules**). C'est une grille, comme un tableau de petits carrés. **Chaque pixel porte une valeur** : une couleur, une altitude, une température…

Exemples de la fiche : une **photo aérienne**, une **image satellite**, un **modèle d'élévation** (l'altitude du terrain, pixel par pixel).

**Exemple résolu : une carte des précipitations de l'année en France est-elle un raster ?**

1. Est-ce une image ? Oui : le territoire est découpé en petits carrés.
2. Chaque carré a-t-il une valeur ? Oui : la quantité de pluie tombée à cet endroit.
3. Donc c'est un **raster**.

**À retenir :** une grille de pixels qui portent chacun une valeur = un raster.

### Le vecteur

Un **vecteur** décrit des **objets** par leur **géométrie** (leur forme). Il existe **trois types** :

| Type | Ce que c'est | Exemples de la fiche |
|---|---|---|
| **Point** | un lieu, sans taille | un arbre, une pharmacie |
| **Ligne** | un tracé, sans surface | une route, un cours d'eau |
| **Polygone** | une surface fermée | une commune, un bâtiment |

**Exemple résolu : quelle géométrie pour une piste cyclable, un lac, une borne de recharge ?**

1. Une piste cyclable est un tracé long et fin : **ligne**.
2. Un lac occupe une surface fermée : **polygone**.
3. Une borne de recharge est un lieu précis : **point**.

> [!warning] Piège
> La géométrie dépend de l'échelle. Sur une carte de France, une ville est un **point** ; sur un plan de la ville, ses bâtiments sont des **polygones**. À l'examen, suis l'exemple de la fiche : commune = polygone.

**À retenir :** point = lieu, ligne = tracé, polygone = surface.

### Entité et table attributaire

Une **entité** est **un objet** d'une couche vecteur. Par exemple, une commune dans la couche des communes.

La **table attributaire** est le **tableau qui accompagne une couche vecteur**. Dans ce tableau :

- **une ligne = une entité** ;
- **une colonne = un champ** (nom, population, code INSEE…).

Exemple de table pour une couche de 3 communes :

| NOM | CODE_INSEE | POPULATION |
|---|---|---|
| Annecy | 74010 | 130 000 |
| Chambéry | 73065 | 60 000 |
| Albertville | 73011 | 19 000 |

**Exemple résolu : la couche des communes de Savoie a 273 entités et 5 champs. Combien de lignes et de colonnes a sa table ?**

1. Une ligne par entité : **273 lignes**.
2. Une colonne par champ : **5 colonnes**.

**À retenir :** ligne = entité ; colonne = champ. Le raster n'a pas de table attributaire de ce genre : c'est une image.

### Le type de champ

Chaque champ a un **type** : **texte**, **nombre** ou **date**. Ce type compte pour la **symbologie** (la façon de colorer la couche, partie 5) : on ne colore pas de la même façon un nom et une population.

| Champ | Type |
|---|---|
| `NOM` (Annecy) | texte |
| `POPULATION` (130 000) | nombre |
| `DATE_CREATION` (01/01/2017) | date |

> [!warning] Piège
> Un code INSEE comme `01004` ressemble à un nombre, mais on le range en **texte** : on ne fait pas de calcul avec, et en nombre on perdrait le `0` du début.

**À retenir :** un champ est texte, nombre ou date ; le type décide de la symbologie possible.

## 2. Les formats de fichiers

Chaque donnée est rangée dans un fichier, et l'**extension** (la fin du nom) dit de quel format il s'agit.

| Extension | Nom | Ce qu'il faut savoir |
|---|---|---|
| `.shp` | Shapefile | vecteur **ancien et très répandu** ; composé de **plusieurs fichiers** ; ne contient **qu'une seule couche** |
| `.gpkg` | GeoPackage | vecteur **moderne** ; peut stocker **plusieurs couches dans un seul fichier** |
| `.geojson`, `.kml` | | formats vecteur **au format texte**, très utilisés **sur le web** |
| `.tif` | GeoTIFF | le format **raster** le plus courant, une image **géoréférencée** |
| `.csv` | | un simple **tableau texte** ; s'il a des colonnes **X / Y** (longitude / latitude), QGIS l'affiche en **points** |
| `.qgz` | projet QGIS | enregistre la **liste des couches**, leurs **styles** et la **mise en page**, mais **pas les données** |

Mots à comprendre :

- **Géoréférencée** : chaque pixel de l'image est placé au bon endroit sur Terre. Une photo de vacances n'est pas géoréférencée ; un GeoTIFF l'est.
- **Format texte** : on peut ouvrir le fichier dans un bloc-notes et lire son contenu (des coordonnées écrites en clair).

**Exemple résolu : un Shapefile « routes » se compose de `routes.shp`, `routes.shx`, `routes.dbf`, `routes.prj`. Tu ne copies que `routes.shp` sur une clé USB. Que se passe-t-il ?**

1. Un Shapefile, c'est **plusieurs fichiers** qui vont ensemble (la géométrie, l'index, la table attributaire, la projection).
2. Il en manque trois : la couche ne s'ouvre pas correctement (plus de table, plus de projection).
3. Solution : copier **tous** les fichiers `routes.*`, ou passer au GeoPackage (un seul fichier).

**Exemple résolu : tu envoies ton projet `etude.qgz` à un camarade. Il l'ouvre et voit « couche introuvable » partout. Pourquoi ?**

1. Le `.qgz` garde la **liste** des couches et leurs styles, comme une recette.
2. Il ne contient **pas les données** (les ingrédients) : les `.gpkg`, `.tif`… sont restés sur ton ordinateur.
3. Solution : envoyer aussi les fichiers de données.

> [!tip] À retenir
> `.shp` = plusieurs fichiers, une couche. `.gpkg` = un fichier, plusieurs couches. `.geojson` / `.kml` = texte, web. `.tif` = raster. `.csv` + X / Y = points. `.qgz` = projet **sans les données**.

## 3. Projections et systèmes de coordonnées

La Terre est ronde, une carte est plate. Un **système de coordonnées** dit comment on repère un endroit ; une **projection** dit comment on « aplatit » la Terre pour la dessiner.

### WGS84

Le **WGS84** est le système utilisé par les **GPS** dans le **monde entier**. Les coordonnées sont une **latitude** et une **longitude**, en **degrés**.

Exemple : la tour Eiffel est vers 48,858° de latitude et 2,294° de longitude.

### Lambert 93

Le **Lambert 93** est la projection **officielle de référence** pour la **France métropolitaine**, en **mètres**. On l'utilise pour **mesurer des distances et des surfaces**.

Exemple : la même tour Eiffel est vers X = 648 000 m, Y = 6 862 000 m.

### La projection à la volée

QGIS peut afficher ensemble des couches qui ont des systèmes de coordonnées différents : il les **reprojette à l'affichage seulement**. C'est la **projection à la volée**. Les **fichiers d'origine ne sont pas modifiés**.

**Exemple résolu : tu fais un tampon de 200 autour d'écoles enregistrées en WGS84. Que se passe-t-il ?**

1. Un outil de calcul utilise **l'unité du fichier**.
2. En WGS84, l'unité est le **degré** : 200 = 200 degrés, plus d'un demi-tour de la Terre. Le tampon recouvre tout.
3. La projection à la volée n'y change rien : elle modifie l'affichage, pas le fichier.
4. Solution : **enregistrer la couche en Lambert 93** (clic droit > Exporter > Enregistrer sous, en choisissant le système), puis refaire le tampon : 200 = 200 **mètres**.

> [!warning] Pièges
> - Croire que la projection à la volée transforme le fichier : elle ne change que l'affichage.
> - Mesurer en WGS84 : on obtient des degrés, pas des mètres.

> [!tip] À retenir
> WGS84 = GPS, monde, **degrés**. Lambert 93 = France, officiel, **mètres**, pour mesurer. À la volée = affichage seulement.

## 4. Prise en main de QGIS

### Le panneau Couches

L'ordre des couches dans le **panneau Couches** est l'**ordre d'affichage** : une couche placée **plus haut** s'affiche **au-dessus** des autres.

**Exemple résolu : la photo aérienne est en haut, les routes en dessous. Tu ne vois plus les routes. Que faire ?**

1. La photo couvre toute la carte et elle est au-dessus : elle cache tout.
2. On glisse la photo **en bas** du panneau.
3. Les routes, maintenant plus haut, s'affichent par-dessus la photo.

**À retenir :** les fonds (photos, rasters) en bas ; les points et les lignes en haut.

### Le mode édition

Le **mode édition** permet de **modifier**, d'**ajouter** ou de **supprimer** des entités et leurs attributs. **Sans ce mode, on peut seulement consulter les données.** On l'active par clic droit sur la couche > Basculer en mode édition (l'icône du crayon), puis on enregistre ses modifications.

**Exemple :** une commune a fusionné et son nom a changé : on passe en mode édition, on corrige la case `NOM`, on enregistre.

### Importer un CSV avec X / Y

Menu **Couche > Ajouter une couche > Ajouter une couche de texte délimité**. On choisit le fichier, puis on indique quelle colonne est le **X** (longitude) et quelle colonne est le **Y** (latitude). QGIS crée **un point par ligne** du tableau.

« Délimité » veut dire que les valeurs sont séparées par un caractère (virgule ou point-virgule).

### La calculatrice de champs

La **calculatrice de champs** **crée ou met à jour une colonne** de la table attributaire avec une **formule**, appliquée **automatiquement à toutes les entités**.

**Exemple résolu : créer la densité de population de chaque commune.**

1. La densité, c'est la population divisée par la surface.
2. On ouvre la calculatrice de champs, on crée un nouveau champ `densite` de type nombre décimal.
3. Formule : `"POPULATION" / ("SURFACE_M2" / 1000000)` (surface passée en km²).
4. QGIS remplit la colonne pour **toutes** les communes d'un coup.

> [!warning] Piège
> Ne confonds pas avec le mode édition : le mode édition sert à corriger **une** valeur à la main, la calculatrice applique **une formule à toutes** les entités.

### La bibliothèque de styles

La **bibliothèque de styles** (**gestionnaire de styles**) sert à **enregistrer des symboles, des couleurs ou des étiquettes** pour les **réutiliser dans d'autres projets**.

**Exemple :** ta mairie veut que toutes ses cartes aient la même couleur pour les écoles : on enregistre le symbole une fois dans la bibliothèque, puis on le réutilise partout.

### La console Python

La **console Python** permet d'**écrire des scripts** pour **automatiser** des traitements et manipuler les couches.

**Exemple :** faire le même tampon sur 40 couches : au lieu de 40 fois le même clic, une petite boucle en Python.

### Les plugins (extensions)

Les **plugins** (ou **extensions**) sont des modules qui **ajoutent des fonctionnalités** à QGIS. On les installe depuis le **dépôt officiel de plugins**, par le menu **Extensions > Installer/Gérer les extensions**.

Les **trois plugins à connaître** :

| Plugin | Rôle | On obtient |
|---|---|---|
| **QuickOSM** | télécharge des données **OpenStreetMap** sur une zone, filtrées par **clé / valeur** (par exemple `amenity=pharmacy`) | une vraie **couche** d'objets avec leur table |
| **QuickMapServices** | ajoute des **fonds de carte** (OSM, satellite…) **sans avoir à les télécharger** | une **image** de fond |
| **qgis2web** | exporte un projet QGIS en **carte interactive pour le web** (**Leaflet** ou **OpenLayers**) | une page web |

Une **clé / valeur** est la façon dont OpenStreetMap décrit un objet : la **clé** dit la famille (`amenity` = équipement, `shop` = commerce, `highway` = route), la **valeur** dit le type exact (`pharmacy`, `school`, `bakery`…).

**Exemple résolu : tu veux compter les boulangeries de Rennes. Quel plugin ?**

1. Compter demande des **objets** qu'on peut sélectionner.
2. QuickMapServices donne une image : on voit les boulangeries dessinées, mais on ne peut pas les compter.
3. QuickOSM avec `shop=bakery` sur la zone « Rennes » donne une couche de points : on lit le nombre d'entités.

Réponse : **QuickOSM**.

> [!tip] À retenir
> Quick**OSM** = des **objets** OSM. Quick**MapServices** = une **image** de fond. qgis**2web** = vers le **web**.

## 5. Symbologie, étiquettes et mise en page

La **symbologie**, c'est la façon de dessiner une couche : couleurs, tailles, icônes.

### Symbologie catégorisée

Une **couleur par catégorie**, par exemple par **type de route**. On l'utilise sur un **champ texte**.

**Exemple :** champ `TYPE` = autoroute, nationale, départementale → trois couleurs.

### Symbologie graduée

Des **classes de valeurs**, par exemple **du clair au foncé selon la population**. On l'utilise sur un **champ numérique**.

**Exemple résolu : colorer les communes selon leur population en 4 classes.**

1. Le champ `POPULATION` est un **nombre** : symbologie graduée.
2. On choisit 4 classes : moins de 1 000, de 1 000 à 5 000, de 5 000 à 20 000, plus de 20 000.
3. Chaque classe reçoit une teinte, du plus clair (petites communes) au plus foncé (grandes).

> [!warning] Piège
> Une symbologie catégorisée sur la population donnerait **une couleur par valeur exacte** : autant de couleurs que de communes, illisible.

### Marqueur SVG

Un **marqueur SVG** est un type de symbole qui affiche des **points** avec une **icône personnalisée**, par exemple une icône de pharmacie. (SVG est un format d'image qui reste net quand on l'agrandit.)

### Étiquettes

Les **étiquettes** affichent **directement sur la carte la valeur d'un champ**, par exemple le **nom de chaque commune**.

### Le composeur d'impression (mise en page)

Le **composeur d'impression** prépare la **carte finie** à imprimer ou à exporter. On y ajoute :

| Élément | Rôle |
|---|---|
| **Titre** | dit de quoi parle la carte |
| **Légende** | l'**explication des symboles** |
| **Échelle** | le **rapport entre la distance sur la carte et la distance réelle** |
| **Flèche du Nord** | l'**orientation** |

**Exemple résolu : sur une carte au 1:10 000, deux écoles sont à 7 cm. Quelle distance réelle ?**

1. 1:10 000 veut dire : 1 cm sur la carte = 10 000 cm en vrai.
2. 7 cm × 10 000 = 70 000 cm.
3. 70 000 cm ÷ 100 = 700 m.

Réponse : **700 m**.

> [!tip] À retenir
> Texte → **catégorisée** ; nombre → **graduée** ; icône → **marqueur SVG** ; texte sur la carte → **étiquettes**. Carte finie : **titre, légende, échelle, flèche du Nord**.

## 6. Sélections, filtres et analyses spatiales

### Filtre (constructeur de requête)

Le **filtre** permet de **n'afficher que les entités qui respectent une condition**, par exemple `population > 5000`. Les autres disparaissent de la carte et de la table (sans être supprimées du fichier). On l'ouvre par clic droit sur la couche > Filtrer.

### Sélection par attributs

La **sélection par attributs** sélectionne les entités **selon les valeurs de la table attributaire**. Les entités sélectionnées sont surlignées (en jaune), les autres restent visibles.

**Exemple :** sélectionner les communes dont `POPULATION > 10000`.

### Sélection par localisation

La **sélection par localisation** sélectionne **selon la position**, par exemple **les bâtiments situés à l'intérieur d'une zone à risque**. On compare deux couches : « les entités de A qui sont dans / touchent / croisent B ».

**Exemple résolu : attributs ou localisation ?**

| Demande | Où est l'information ? | Outil |
|---|---|---|
| « les communes de plus de 10 000 habitants » | dans la colonne `POPULATION` | sélection par **attributs** |
| « les écoles dans une zone inondable » | nulle part dans une colonne : il faut comparer les positions | sélection par **localisation** |
| « les routes de type autoroute » | dans la colonne `TYPE` | sélection par **attributs** |

**À retenir :** une colonne → attributs ; une position → localisation.

### Zone tampon

Une **zone tampon** est une **zone créée à une distance donnée autour des entités**, par exemple **500 m autour d'une usine**. Menu **Vecteur > Outils de géotraitement > Tampon**. La distance est dans l'unité de la couche : travaille en **Lambert 93** (mètres).

**Exemple résolu : quels logements sont à moins de 300 m d'une voie ferrée ?**

1. Couches en Lambert 93.
2. **Tampon** de 300 m autour de la voie ferrée.
3. **Sélection par localisation** : les logements à l'intérieur du tampon.

### Jointure attributaire

La **jointure attributaire** **relie deux tables grâce à un champ commun**, par exemple le **code INSEE**.

**Exemple résolu : ajouter le revenu médian (tableau INSEE) à la couche des communes.**

1. Les deux tables ont une colonne `CODE_INSEE`.
2. Pour chaque commune, QGIS cherche dans le tableau INSEE la ligne au même code et recopie le revenu.
3. La couche des communes a maintenant une colonne de plus : on peut la colorer en graduée.

> [!warning] Piège
> On préfère un **identifiant unique** (le code INSEE) au **nom de la commune**, car **plusieurs communes peuvent porter le même nom** (il y a de nombreuses communes appelées Saint-Martin, Sainte-Marie…). Une jointure sur le nom mélangerait leurs valeurs.

### Jointure spatiale

La **jointure spatiale** **relie deux couches selon leur position**, **sans champ commun**. Par exemple, **pour savoir dans quelle commune se trouve chaque magasin**.

**Exemple résolu : attributaire ou spatiale ?**

| Situation | Champ commun ? | Jointure |
|---|---|---|
| communes + tableau INSEE (tous deux ont `CODE_INSEE`) | oui | **attributaire** |
| magasins (points) + communes (polygones), aucune colonne commune | non, on compare les positions | **spatiale** |

### Géocodage

Le **géocodage** **transforme une adresse postale en coordonnées géographiques** (un point sur la carte). En France, on s'appuie sur la **BAN** (**Base Adresse Nationale**), la base officielle des adresses.

**Exemple :** « 10 rue de la Paix, Paris » → un point placé à cette adresse.

### Plus court chemin et vol d'oiseau

- Le **plus court chemin** est calculé **sur le réseau existant** (routes, chemins).
- La distance **à vol d'oiseau** trace une **ligne droite** et **ignore les obstacles**.

**Exemple résolu : un village est à 2 km à vol d'oiseau de l'hôpital, mais une montagne est au milieu et la route en fait le tour sur 9 km. Quelle distance pour l'ambulance ?**

1. L'ambulance roule sur les routes : elle suit le réseau.
2. La ligne droite traverse la montagne : impossible en voiture.
3. Distance utile : le **plus court chemin**, **9 km**.

> [!tip] À retenir
> « N'afficher que » = filtre. Colonne = sélection par attributs. Position = sélection par localisation. « À moins de » = tampon. Champ commun = jointure attributaire (code INSEE). Sans champ commun = jointure spatiale. Adresse → point = géocodage (BAN). Trajet réel = plus court chemin.

## 7. Les bases du SQL

Le **SQL** est un langage pour **interroger des données** rangées dans des tables, par exemple dans une base **SpatiaLite** (une base de données dans un seul fichier, qui sait aussi gérer des géométries). Dans QGIS, on l'utilise avec le **DB Manager**.

Les mots-clés à connaître :

| Mot-clé | Rôle |
|---|---|
| `SELECT` | les **colonnes à afficher** |
| `FROM` | la **table interrogée** |
| `WHERE` | garde **seulement les lignes qui respectent une condition** |
| `GROUP BY` | **regroupe** les lignes qui ont la **même valeur** |
| `COUNT()` | **compte** le nombre de lignes (par groupe avec `GROUP BY`) |
| `SUM()`, `AVG()`, `MAX()` | la **somme**, la **moyenne**, le **maximum** |
| `ORDER BY` | **trie** les résultats (`ASC` croissant, `DESC` décroissant) |

On écrit dans l'ordre `SELECT` → `FROM` → `WHERE` → `GROUP BY` → `ORDER BY`, mais la base **lit** dans l'ordre `FROM` → `WHERE` → `GROUP BY` → `SELECT` → `ORDER BY`.

### L'exemple de la fiche

Compter le nombre d'installations par département, pour celles de régime **Autorisation** :

```sql
SELECT departement, COUNT(*)
FROM installations
WHERE lib_regime = 'Autorisation'
GROUP BY departement;
```

**Exemple résolu : on applique cette requête à la table suivante.**

| departement | lib_regime |
|---|---|
| 33 | Autorisation |
| 33 | Déclaration |
| 33 | Autorisation |
| 44 | Autorisation |
| 67 | Enregistrement |

1. `FROM installations` : on part des 5 lignes.
2. `WHERE lib_regime = 'Autorisation'` : on garde 33, 33, 44 (3 lignes). La Déclaration du 33 et l'Enregistrement du 67 sont jetés.
3. `GROUP BY departement` : deux tas, « 33 » (2 lignes) et « 44 » (1 ligne).
4. `SELECT departement, COUNT(*)` : une ligne par tas.

| departement | COUNT(*) |
|---|---|
| 33 | 2 |
| 44 | 1 |

> [!warning] Pièges
> - Le **67 n'apparaît pas** : il n'a aucune Autorisation, le `WHERE` a jeté sa seule ligne. Il n'est pas affiché avec 0.
> - `GROUP BY` **regroupe**, il ne trie pas : pour trier, c'est `ORDER BY`.
> - Les textes s'écrivent entre **apostrophes** : `'Autorisation'`.

### Écrire une requête

**Exemple résolu : la plus grande population par département, du plus grand au plus petit (table `communes(nom, departement, population)`).**

1. On veut le département et le maximum : `SELECT departement, MAX(population)`.
2. Depuis la table : `FROM communes`.
3. Un résultat par département : `GROUP BY departement`.
4. Trié du plus grand au plus petit : `ORDER BY MAX(population) DESC`.

```sql
SELECT departement, MAX(population)
FROM communes
GROUP BY departement
ORDER BY MAX(population) DESC;
```

> [!tip] À retenir
> SELECT quoi, FROM où, WHERE condition, GROUP BY par quoi, ORDER BY dans quel ordre. COUNT compte, SUM additionne, AVG fait la moyenne, MAX prend le plus grand.

## 8. Les flux de données en ligne

Un **flux** permet d'utiliser dans QGIS des données qui restent sur un **serveur** sur internet, sans télécharger de fichier.

| Flux | Le serveur renvoie | On peut |
|---|---|---|
| **WMS** (*Web Map Service*) | une **image de la carte**, **déjà stylisée** | l'**afficher**, mais **pas modifier les objets** |
| **WFS** (*Web Feature Service*) | les **données brutes** (**géométries** et **attributs**) | les **analyser** et les **modifier** |

**Exemple résolu : tu veux calculer la surface totale des forêts d'un département à partir d'un flux de l'IGN. WMS ou WFS ?**

1. Calculer une surface demande des **géométries** de polygones.
2. Le WMS ne donne qu'une image : on voit le vert des forêts mais on ne peut rien mesurer.
3. Le WFS donne les polygones avec leurs attributs : on peut calculer.

Réponse : **WFS**.

> [!tip] À retenir
> W**M**S = **M**ap = une image. W**F**S = **F**eature = des objets.

## 9. Les sources de données

| Source | Ce que c'est |
|---|---|
| **OpenStreetMap** (OSM) | une base de données **collaborative**, alimentée par des **bénévoles** avec des **traces GPS**, des **relevés terrain** et des **imports de données publiques** |
| **BD TOPO** | la base de données topographique **officielle et détaillée** produite par l'**IGN** (bâtiments, routes, hydrographie…) |
| **Cadastre** | le **découpage officiel du territoire en parcelles** |
| **Géorisques** (georisques.gouv.fr) | un portail public pour consulter les **risques naturels et technologiques** à une adresse (inondation, séisme, ICPE, SEVESO…) |
| **ICPE** | **I**nstallation **C**lassée pour la **P**rotection de l'**E**nvironnement : les sites industriels ou agricoles qui peuvent présenter des **risques** ou des **nuisances** |
| **SEVESO** | une **directive européenne** qui encadre les établissements présentant un **risque d'accident industriel majeur**, à cause des substances dangereuses qu'ils stockent ou utilisent |
| **QGIS** et **ArcGIS** | QGIS est un logiciel **libre** (open source) et **gratuit** ; ArcGIS, de la société **Esri**, est **propriétaire** et **payant** |

Mots à comprendre :

- **Topographique** : qui décrit le terrain et ce qui est dessus (bâtiments, routes, rivières, relief).
- **Hydrographie** : les cours d'eau, lacs et plans d'eau.
- **Parcelle** : un morceau de terrain qui a un propriétaire.
- **Libre (open source)** : le code du logiciel est public, tout le monde peut l'utiliser et le modifier.

### ICPE et SEVESO

Selon les **quantités** de substances dangereuses, un site SEVESO est classé **seuil haut** (le plus dangereux) ou **seuil bas**. En France, les sites SEVESO sont **les ICPE les plus dangereuses**.

**Exemple résolu : une station-service, une raffinerie de pétrole. ICPE ? SEVESO ?**

1. La station-service présente des risques (incendie, pollution) : c'est une **ICPE**. Elle stocke peu de produits : elle n'est **pas SEVESO**.
2. La raffinerie stocke d'énormes quantités de produits dangereux : c'est une ICPE **et** un site **SEVESO** (seuil haut).
3. Toute SEVESO est une ICPE, mais toute ICPE n'est pas SEVESO.

**Exemple résolu : OSM ou BD TOPO ?**

| Besoin | Source |
|---|---|
| une donnée **officielle** de l'État sur les bâtiments | **BD TOPO** (IGN) |
| les commerces d'une ville, ajoutés par des contributeurs | **OpenStreetMap** |
| savoir à qui est un terrain, sa parcelle | **cadastre** |
| les risques d'inondation à une adresse | **Géorisques** |

> [!tip] À retenir
> OSM = collaboratif (bénévoles). BD TOPO = officiel (IGN). Cadastre = parcelles. Géorisques = risques à une adresse. SEVESO ⊂ ICPE (seuil haut / seuil bas). QGIS libre et gratuit ; ArcGIS (Esri) propriétaire et payant.

## Tout relier : une étude complète

**Exemple résolu : la mairie veut la carte des crèches situées à moins de 500 m d'un site SEVESO, avec le nom de leur commune.**

1. **Données** : les crèches avec **QuickOSM** (`amenity=kindergarten`), les sites SEVESO sur **Géorisques**, les communes dans la **BD TOPO**.
2. **Projection** : tout enregistrer en **Lambert 93**, pour que 500 = 500 m.
3. **Tampon** de 500 m autour des sites SEVESO (Vecteur > Outils de géotraitement > Tampon).
4. **Sélection par localisation** : les crèches à l'intérieur du tampon.
5. **Jointure spatiale** crèches + communes : le nom de la commune de chaque crèche.
6. **Symbologie** : marqueur SVG pour les crèches, **étiquettes** avec leur nom.
7. **Composeur d'impression** : titre, légende, échelle, flèche du Nord.

## La fiche du prof en entier

![Page 1 de la fiche de rappel : raster, vecteur, formats, projections, prise en main de QGIS](images/fiche-page-1.webp "Fiche de rappel, parties 1 à 4")

![Page 2 de la fiche de rappel : console Python, plugins, symbologie, sélections et analyses spatiales, début du SQL](images/fiche-page-2.webp "Fiche de rappel, fin de la partie 4 à la partie 7")

![Page 3 de la fiche de rappel : fin du SQL, flux WMS et WFS, sources de données](images/fiche-page-3.webp "Fiche de rappel, fin de la partie 7 à la partie 9")
