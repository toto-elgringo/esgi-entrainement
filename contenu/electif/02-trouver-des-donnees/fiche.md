# Trouver et télécharger des données

## Définitions

- **Open data** : données **publiques**, **libres** et **réutilisables**, publiées par l'État, les collectivités, les organismes publics, en **formats ouverts** (GeoJSON, Shapefile, CSV), en général gratuites (parfois avec une licence). Exemples : IGN, INSEE, Paris Data, OSM, data.gouv.
- **data.gouv** (data.gouv.fr) : portail open data du gouvernement, tous types de données, recherche par mot-clé, thématique, organisme.
- **IGN / Géoportail** : référentiel géographique français (limites administratives, parcelles, bâti, topographie, orthophotos).
- **INSEE** : statistiques géolocalisées (population, emploi, revenus) par **commune**, **IRIS** (quartiers) ou **carreaux**.
- **Sources thématiques** : Cadastre.gouv.fr (parcelles), Géorisques (risques), **Corine Land Cover** (occupation des sols).
- **Géoportail** (geoportail.gouv.fr) : **consulter** en ligne cartes, photos aériennes, données de référence.
- **cartes.gouv.fr** : le **catalogue** de l'IGN pour chercher et **télécharger** (BD TOPO : jeu `IGNF_BD-TOPO`, fichiers hébergés sur `data.geopf.fr`).
- **Institut Paris Region** : études et données ouvertes sur l'aménagement et l'urbanisme en Île-de-France.
- **MOS** (Mode d'occupation du sol) : base d'occupation du sol de l'Île-de-France, **11 millésimes** → voir l'évolution.
- **Millésime** : édition datée d'une même base.
- **SCoT** (Schéma de cohérence territoriale) : grandes orientations d'aménagement d'un territoire intercommunal (logement, transports, espaces naturels). Exemple : Marne-et-Gondoire.
- **Intercommunalité** : regroupement de communes voisines qui décident ensemble.
- **OpenStreetMap (OSM)** : carte du monde libre, gratuite, faite par des contributeurs bénévoles (commerces, restaurants, gares…), avec des **traces GPS**, des **relevés terrain** et des **imports de données publiques**.
- **Cadastre** : découpage officiel du territoire en **parcelles**.
- **Géorisques** (georisques.gouv.fr) : risques naturels et technologiques à une adresse (inondation, séisme, ICPE, SEVESO).
- **Flux** : données envoyées à la demande par un serveur (URL). **WMS** (*Web Map Service*) : **image** déjà stylisée, on regarde sans modifier. **WFS** (*Web Feature Service*) : **données brutes** (géométries + attributs), on analyse et on modifie.

## Nom d'un fichier BD TOPO

`BDTOPO_3-5_TOUSTHEMES_SHP_LAMB93_D075_2026-06-15.7z` : découper aux `_`.

| Morceau | Sens |
|---|---|
| `BDTOPO_3-5` | produit et version (3.5) |
| `TOUSTHEMES` | tous les thèmes |
| `SHP` | format (`SHP` Shapefile, `GPKG` GeoPackage = un seul fichier, aussi `CSV`, `GeoJSON`) |
| `LAMB93` | projection (`LAMB93` = EPSG:2154, `WGS84` = degrés GPS) |
| `D075` | département sur 3 chiffres (`D013` = 13, `D971` = Guadeloupe) |
| `2026-06-15` | date d'édition **année-mois-jour** |
| `.7z` | archive compressée, à ouvrir avec **7-Zip** (ou équivalent) |

## Publications de l'Institut Paris Region

- Réseaux routiers en Île-de-France.
- **Réseau cyclable structurant (RCS)** : plus de **4 500 km** d'itinéraires continus (géométrie : **ligne**).
- Logements pour les étudiants (résidences Crous, etc.).
- Parc social francilien : près du quart des résidences principales, environ 1 370 000 logements au 1er janvier 2020.
- Locations saisonnières à la veille des JOP 2024.
- 30 ans de production de la ville (recyclage urbain).
- MOS.

## Projets perso du cours

| Projet | Données |
|---|---|
| restaurants de ta ville | OSM |
| démographie de ta région | INSEE |
| risques d'inondation | Géorisques |
| évolution urbaine | cadastre + photos aériennes historiques (IGN) |
| sorties vélo / running | export GPS (Strava…) |
| espaces verts accessibles | OSM + limites communales |

## Choisir la source

| Besoin | Source |
|---|---|
| données de référence (bâtiments, routes, limites, eau) | BD TOPO (cartes.gouv.fr) |
| regarder une carte ou une photo aérienne | Géoportail |
| évolution de l'occupation du sol en Île-de-France | MOS |
| études franciliennes (vélo, logement étudiant, social) | Institut Paris Region |
| commerces, restaurants, points d'intérêt | OpenStreetMap |
| orientations d'aménagement d'une intercommunalité | SCoT |
| limites des parcelles | Cadastre |
| risques à une adresse | Géorisques |
| statistiques par commune, IRIS, carreau | INSEE |
| jeu de données public, producteur inconnu | data.gouv |
| occupation des sols hors Île-de-France | Corine Land Cover |
| fond de plan à regarder / objets à analyser depuis un serveur | WMS / WFS |

## Méthodes

- **Choisir** : quelle sorte d'information ? (référence, évolution, commerce, projet) → la source qui la produit.
- **Vérifier OSM** : cause du doute (objet pas encore ajouté, fermé mais présent, mal étiqueté) ; recouper avec une autre source (Géoportail, annuaire, sur place) ; regarder la date de dernière modification ; citer source et date.
- **Avant de télécharger** : vérifier le **format**, le **système de coordonnées**, la **date**, la **licence** (données ouvertes : citer la source).

## Pièges

- Géoportail ne sert pas à télécharger ; le site de QGIS donne le logiciel, pas les données.
- Le jour est le **dernier** nombre de la date.
- `.7z` = l'emballage, pas le format des couches (ni navigateur, ni Excel, ni Bloc-notes).
- Shapefile (format), Lambert 93 (projection), QGIS (logiciel) ne sont pas des sources de données.
- Le SCoT ne fixe ni projection, ni prix, ni noms de communes : c'est un projet.
- La BD TOPO ne liste pas les commerces ; le MOS non plus.
- L'INSEE donne des **chiffres** par territoire, pas des routes ni des bâtiments : on les joint à une couche de communes ou d'IRIS.
