# Trouver et télécharger des données

Un SIG n'est utile que si on a des **données**. Ce chapitre fait le tour des sources vues en cours, puis donne une méthode pour choisir la bonne.

## L'open data

Où trouver des données géographiques ? Le cours d'introduction répond d'abord : dans l'**open data** (les **données ouvertes**).

- des **données publiques**, **librement accessibles et réutilisables** ;
- mises à disposition par l'**État**, les **collectivités** (régions, villes…) et les **organismes publics** ;
- dans des **formats ouverts et standardisés** (GeoJSON, Shapefile, CSV…) ;
- **généralement gratuites** (certaines avec des **licences spécifiques**, d'où l'habitude de vérifier la licence et de citer la source).

Exemples d'open data montrés en cours : l'**IGN**, l'**INSEE**, **Paris Data** (le portail de la Ville de Paris), **OpenStreetMap** et **data.gouv**.

### Les grandes sources

| Source | Ce que c'est | Ce qu'on y trouve |
|---|---|---|
| **data.gouv** (data.gouv.fr) | le **portail open data du gouvernement français** | **tous types** de données ; recherche par **mot-clé**, **thématique** ou **organisme** |
| **IGN / Géoportail** | l'Institut national de l'information géographique et forestière : le **référentiel géographique français de référence** | limites administratives, parcelles cadastrales, bâti, topographie, **orthophotos** (photos aériennes redressées pour se superposer exactement à la carte)… |
| **INSEE** | l'Institut national de la statistique et des études économiques | des **données statistiques géolocalisées** : population, emploi, revenus… par **commune**, par **IRIS** (des quartiers découpés par l'INSEE) ou par **carreaux** (une grille de carrés réguliers) |
| **OSM** (OpenStreetMap) | la carte **collaborative** mondiale, « le Wikipédia de la cartographie » : tout le monde peut contribuer | routes, bâtiments, points d'intérêt, limites… ; données **libres et très détaillées** |
| **Sources thématiques** | des portails spécialisés sur un sujet | **Cadastre.gouv.fr** (parcelles cadastrales), **Géorisques** (risques naturels et technologiques), **Corine Land Cover** (occupation des sols, à l'échelle européenne) |

**Exemple résolu : trois besoins, trois sources.**

| Besoin | Raisonnement | Source |
|---|---|---|
| le revenu moyen de chaque quartier de Lyon | une **statistique** (revenu), découpée par **quartier** | **INSEE**, à l'échelle des **IRIS** |
| un jeu de données sur les bornes de recharge électrique, sans savoir qui le publie | on ne connaît pas l'organisme : on **cherche par mot-clé** sur le portail national | **data.gouv** |
| les limites officielles des communes et une photo aérienne précise | le **référentiel** de l'État | **IGN / Géoportail** |

Piège : l'INSEE ne fait pas de cartes de routes ou de bâtiments ; ce sont des **chiffres** rattachés à un territoire (commune, IRIS, carreau). Pour les dessiner, on les **joint** à une couche de communes ou d'IRIS (voir « Jointures et rendu final »).

**À retenir :** open data = données publiques, libres, réutilisables, en formats ouverts ; tout chercher → data.gouv ; référentiel → IGN ; statistiques → INSEE ; collaboratif → OSM ; un sujet précis → source thématique.

### Des idées de projet perso

Le cours d'introduction propose six cas pratiques à faire seul, chacun avec sa source :

| Projet | Données |
|---|---|
| carte des restaurants de ta ville | **OpenStreetMap** |
| analyse démographique de ta région | **INSEE** |
| carte des risques d'inondation | **Géorisques** |
| évolution urbaine d'une ville | **cadastre + photos aériennes historiques** (IGN) |
| analyse de tes sorties vélo ou running | **export GPS** de Strava ou d'une autre appli |
| espaces verts accessibles | **OSM + limites communales** |

**Exemple résolu : les espaces verts accessibles.** Il faut deux choses : les parcs et jardins (dans OSM) et le contour de la commune (les limites communales, par exemple la couche `COMMUNE` de la BD TOPO). On sélectionne les parcs situés dans la commune : c'est le principe d'un SIG, **croiser** deux sources pour répondre à une question.

**À retenir :** chaque projet commence par la question « quelle donnée, quelle source ? » ; souvent, on croise des objets (OSM) et un territoire (limites).

## Les portails de l'IGN

| Site | À quoi il sert |
|---|---|
| **Géoportail** (geoportail.gouv.fr) | **consulter** en ligne cartes, photographies aériennes et données géographiques de référence |
| **cartes.gouv.fr** | le **catalogue** : on cherche un jeu de données et on le **télécharge** |

Pour la BD TOPO, il faut aller dans le catalogue de cartes.gouv.fr, jeu de données `IGNF_BD-TOPO`. Les fichiers eux-mêmes sont hébergés sur `data.geopf.fr`.

**Exemple résolu : tu veux les fichiers de la BD TOPO de Paris pour les ouvrir dans QGIS. Où vas-tu ?**

1. Tu veux **télécharger** des fichiers, pas seulement regarder une carte.
2. Géoportail sert à consulter : ce n'est pas le bon endroit.
3. cartes.gouv.fr est le catalogue de téléchargement : tu y cherches `IGNF_BD-TOPO`, puis le département 75.

Ni le site de QGIS (il donne le logiciel, pas les données), ni OpenStreetMap (une autre carte, faite par des bénévoles) ne fournissent la BD TOPO.

**À retenir :** Géoportail = regarder ; cartes.gouv.fr = télécharger les données de l'IGN.

> [!tip] Astuce
> Le téléchargement est long (plusieurs centaines de Mo). Le jour du cours, le lien direct du département de Paris a été partagé dans le chat : il pointe vers `data.geopf.fr/telechargement/download/BDTOPO/…`.

## Lire le nom d'un fichier BD TOPO

```text
BDTOPO_3-5_TOUSTHEMES_SHP_LAMB93_D075_2026-06-15.7z
```

Le nom est découpé en morceaux séparés par `_`. Chaque morceau donne une information :

| Morceau | Sens |
|---|---|
| `BDTOPO_3-5` | produit et version (3.5) |
| `TOUSTHEMES` | tous les thèmes d'un coup |
| `SHP` | format Shapefile |
| `LAMB93` | projection Lambert 93 |
| `D075` | département 75 (Paris) |
| `2026-06-15` | date de l'édition |
| `.7z` | archive compressée : il faut un outil comme 7-Zip pour l'ouvrir |

Quelques repères pour les autres valeurs possibles :

- **format** : `SHP` = Shapefile, `GPKG` = GeoPackage (un seul fichier qui contient toutes les couches), aussi `CSV` (un tableau texte) ou `GeoJSON` (du texte au format JSON, courant sur le web) ;
- **projection** : `LAMB93` = Lambert 93 (EPSG:2154), `WGS84` = coordonnées GPS en degrés ;
- **département** : `D` + le numéro écrit sur **3 chiffres** (`D075` pour 75, `D013` pour 13, `D971` pour la Guadeloupe) ;
- **date** : écrite **année-mois-jour** (format international).

**Exemple résolu : on lit `BDTOPO_3-5_TOUSTHEMES_GPKG_LAMB93_D069_2025-03-21.7z`.**

1. `GPKG` : format GeoPackage (et non Shapefile).
2. `LAMB93` : projection Lambert 93.
3. `D069` : on enlève le `D` et le zéro qui sert seulement à faire 3 chiffres, il reste le département **69** (Rhône).
4. `2025-03-21` : année 2025, mois 03 (mars), jour **21**. Piège : le jour est le **dernier** nombre, pas celui du milieu.
5. `.7z` : c'est l'archive qui contient les couches, pas le format des couches. On l'ouvre avec 7-Zip (ou un outil équivalent), ni avec un navigateur, ni avec Excel, ni avec le Bloc-notes.

**À retenir :** découpe le nom aux `_` et lis chaque morceau ; date = année-mois-jour ; `.7z` = l'emballage, pas le format des couches.

## L'Institut Paris Region

L'**Institut Paris Region** étudie l'aménagement et l'urbanisme en Île-de-France et publie des études avec des données ouvertes. Publications citées en cours :

- **Réseaux routiers en Île-de-France** ;
- **Le réseau cyclable structurant** (RCS) : schéma de plus de 4 500 km d'itinéraires continus couvrant la région ;
- **Les logements pour les étudiants** : recensement des résidences étudiantes (Crous, etc.) ;
- **Le parc social francilien** : près du quart des résidences principales, environ 1 370 000 logements au 1er janvier 2020 ;
- **L'offre de locations saisonnières** à la veille des JOP 2024 ;
- **30 ans de production de la ville** : le recyclage urbain limite la consommation d'espaces agricoles et naturels ;
- **Le MOS** (Mode d'occupation du sol) : une des plus anciennes et complètes bases d'occupation du sol à l'échelle régionale, avec 11 millésimes.

Un **millésime**, c'est une **édition datée** de la même base (comme l'année d'un vin). Avec 11 millésimes, le MOS décrit l'occupation du sol à 11 dates différentes : on peut donc **comparer** et voir l'évolution (champs devenus logements, par exemple). La BD TOPO, elle, décrit le territoire à la date de son édition.

**Exemple résolu : un itinéraire du réseau cyclable, c'est quelle géométrie ?** Un itinéraire se parcourt d'un bout à l'autre : il n'a pas d'aire utile, mais une longueur. C'est donc une **ligne** (comme une route). Les 4 500 km sont d'ailleurs la longueur totale de ces lignes.

**À retenir :** Institut Paris Region = études et données sur l'Île-de-France ; MOS = occupation du sol en plusieurs dates, pour voir l'évolution.

## Un document d'urbanisme : le SCoT

Le **SCoT** (Schéma de cohérence territoriale) fixe les grandes orientations d'aménagement d'un territoire intercommunal (logement, transports, espaces naturels). Une **intercommunalité** est un regroupement de plusieurs communes voisines qui décident ensemble. L'exemple cité : le résumé du projet de SCoT de **Marne-et-Gondoire** (document PDF).

Le SCoT ne fixe ni une projection, ni le prix des logements, ni le nom des communes : c'est un **projet** qui dit où construire, où protéger la nature, comment organiser les transports.

**À retenir :** SCoT = le plan d'aménagement d'un groupe de communes.

## OpenStreetMap

**OpenStreetMap** (OSM) est une carte du monde **libre, gratuite, construite par des contributeurs** bénévoles (comme Wikipédia). Elle contient des commerces, restaurants (avec le type de cuisine), gares, etc. Elle sert de fond de carte et de source de données quand la BD TOPO ne suffit pas.

D'où viennent ses données ? Les bénévoles l'alimentent de trois façons : des **traces GPS** (on enregistre son parcours, puis on dessine la route suivie), des **relevés sur le terrain** (on note le nom d'un commerce, ses horaires…) et des **imports de données publiques** (des données ouvertes d'un pays ou d'une ville ajoutées en bloc).

> [!warning] Piège
> Les données OSM sont ajoutées par des bénévoles : elles peuvent être incomplètes ou mal étiquetées. Vérifie toujours le résultat.

**Exemple résolu : tu comptes les boulangeries d'une rue avec OSM et tu en trouves 2. Peux-tu l'affirmer ?**

1. **Cause possible d'erreur :** personne n'a peut-être encore ajouté la 3e boulangerie ; une boulangerie fermée l'an dernier est peut-être encore présente ; une autre est peut-être notée « commerce » sans préciser « boulangerie ».
2. **Vérification :** comparer avec une autre source (photo aérienne de Géoportail, annuaire, site d'avis, ou aller voir sur place) et regarder la **date de dernière modification** des objets.
3. **Conclusion :** tu annonces le résultat en citant la source et la date (« 2 boulangeries selon OSM, données de mars 2026 »).

**À retenir :** OSM = utile et gratuit mais collaboratif ; donne la cause du doute, recoupe avec une autre source, note la date.

## Deux autres sources : le cadastre et Géorisques

| Source | Ce qu'elle donne |
|---|---|
| **Cadastre** | le **découpage officiel du territoire en parcelles** (les morceaux de terrain, chacun avec son numéro) |
| **Géorisques** (georisques.gouv.fr) | un portail public pour consulter les **risques naturels et technologiques** à une adresse : inondation, séisme, installations industrielles (ICPE, SEVESO, voir l'exercice 2) |

**Exemple résolu : avant d'acheter un terrain, deux questions.** « Où s'arrête exactement mon terrain ? » : c'est une limite de **parcelle**, donc le **cadastre**. « Ce terrain est-il inondable, ou près d'une usine dangereuse ? » : ce sont des risques à une adresse, donc **Géorisques**. La BD TOPO décrit les bâtiments et les routes, mais ni les limites de propriété ni les risques.

**À retenir :** parcelles → cadastre ; risques à une adresse → Géorisques.

## Les flux en ligne : WMS et WFS

Au lieu de télécharger un fichier, on peut se brancher sur un **serveur** qui envoie les données à la demande : c'est un **flux**. On donne à QGIS l'adresse (URL) du serveur. Deux sortes de flux :

| Flux | Ce que le serveur renvoie | Ce qu'on peut faire |
|---|---|---|
| **WMS** (*Web Map Service*) | une **image** de la carte, **déjà stylisée** (couleurs choisies par le serveur) | l'**afficher**, mais ni sélectionner ni modifier ses objets |
| **WFS** (*Web Feature Service*) | les **données brutes** : les géométries **et** les attributs | les **analyser** (sélection, tampon…) et les **modifier**, comme une couche vecteur |

Pour retenir : **M** comme **M**ap (une carte, donc une image), **F** comme **F**eature (une entité, donc un vrai objet).

**Exemple résolu : deux besoins, deux flux.**

1. Tu veux un joli fond de plan de l'IGN sous tes communes : tu n'as besoin que de le **voir** → **WMS** (c'est le fond de l'exercice 1).
2. Tu veux compter les bâtiments d'un quartier à partir d'un serveur : il faut des **objets** qu'on peut sélectionner et compter → **WFS**. Avec un WMS, tu verrais les bâtiments dessinés, mais tu ne pourrais pas en sélectionner un seul.

**À retenir :** WMS = image déjà stylisée, juste pour voir ; WFS = données brutes, pour analyser et modifier.

## Choisir la bonne source

| Besoin | Source |
|---|---|
| données de référence (bâtiments, routes, limites, eau) | **BD TOPO** (catalogue cartes.gouv.fr) |
| regarder une carte ou une photo aérienne | **Géoportail** |
| évolution de l'occupation du sol en Île-de-France | **MOS** (Institut Paris Region) |
| études franciliennes (vélo, logement étudiant, logement social) | **Institut Paris Region** |
| commerces, restaurants, points d'intérêt | **OpenStreetMap** |
| orientations d'aménagement d'une intercommunalité | **SCoT** |
| limites des parcelles | **Cadastre** |
| risques à une adresse (inondation, séisme, SEVESO) | **Géorisques** |
| statistiques (population, emploi, revenus) par commune, IRIS ou carreau | **INSEE** |
| un jeu de données public dont on ne connaît pas le producteur | **data.gouv** (recherche par mot-clé, thématique, organisme) |
| occupation des sols hors Île-de-France | **Corine Land Cover** |

**Exemple résolu : tu cherches les pharmacies de ton quartier.** Une pharmacie est un commerce, pas une donnée de référence décrivant le territoire : la BD TOPO n'est pas faite pour lister les commerces. Le MOS décrit des types d'occupation (habitat, bois…), pas des commerces un par un. Le SCoT est un projet, pas un inventaire. Il reste **OpenStreetMap**, à vérifier.

Attention aux faux choix : Shapefile est un **format**, Lambert 93 une **projection**, QGIS un **logiciel** : aucun n'est une source de données.

**À retenir :** demande-toi « quelle sorte d'information ? » (référence, évolution, commerce, projet) puis prends la source qui la produit.

## Avant de télécharger

- Vérifie le **format** (SHP, GPKG, CSV…) et le **système de coordonnées**.
- Vérifie la **date** de l'édition.
- Vérifie la **licence** : les données ouvertes sont réutilisables, mais il faut citer la source.
