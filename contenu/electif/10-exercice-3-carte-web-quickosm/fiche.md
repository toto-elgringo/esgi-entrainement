# Exercice 3 : carte web interactive avec QuickOSM

## Définitions

- **QuickOSM** : extension qui télécharge des données OpenStreetMap filtrées par **clé / valeur** sur une zone (Vecteur > QuickOSM > QuickOSM).
- **Onglets de QuickOSM** : **Requête rapide** (clé + valeur + zone, celui du TP), Requête (requête écrite à la main), Fichier OSM (fichier déjà téléchargé).
- **Emprise d'une couche** : le **rectangle** qui englobe toute la couche.
- **Clé OSM** : la famille de l'objet ; `amenity` = service ou équipement, `shop` = commerce, `leisure` = loisir. Valeurs en anglais, en minuscules.
- **qgis2web** : extension qui exporte le projet en **carte web interactive** (Leaflet, plus simple, ou OpenLayers) ; résultat : un dossier avec `index.html`.
- **Popup** : bulle qui s'ouvre au clic sur un point de la carte web et affiche ses attributs (le nom du lieu).

## Requêtes

| Lieu | Clé | Valeur | Géométrie à garder |
|---|---|---|---|
| pharmacies | `amenity` | `pharmacy` | points |
| supermarchés | `shop` | `supermarket` | points |
| cinémas | `amenity` | `cinema` | points + polygones |
| bibliothèques | `amenity` | `library` | points + polygones |
| parcs | `leisure` | `park` | polygones |

## Méthodes

| Étape | Menu ou réglage |
|---|---|
| 1. Installer | Extensions > Installer/Gérer les extensions > « QuickOSM » > Installer |
| 3. Zone | une commune : son nom dans « Dans » ; un département : **Emprise d'une couche** (communes de la BD TOPO) |
| 4 à 8. Requêtes | Requête rapide > Clé > Valeur > Dans > Exécuter la requête |
| 9. Groupes | clic droit panneau Couches > Ajouter un groupe : « Services essentiels » (pharmacies, supermarchés), « Loisirs » (cinémas, bibliothèques, parcs) ; supprimer les lignes inutiles |
| 10. Couleurs | pharmacies vert foncé, supermarchés orange, cinémas rouge, bibliothèques bleu, parcs vert clair transparent |
| 10. Icône | Symbologie > Marqueur SVG > … > Ajouter une image depuis un fichier (SVG ou PNG de remixicon.com), 5 à 8 mm |
| 11. Fond | Web > QuickMapServices > OSM Standard, tout en bas |
| 12. Compter | Vecteur > Outils d'analyse > Compter les points dans un polygone |
| 12. Tampon | Vecteur > Outils de gestion de données > Reprojeter une couche > EPSG:2154, puis Vecteur > Géotraitement > Tampon > 500 |
| 13. Carte web | Web > qgis2web > Create web map > Leaflet > titre, popups (nom), zoom initial > Export ; ouvrir `index.html` |

## Pièges

- Mauvaise famille (`shop=pharmacy`, `amenity=supermarket`), valeur en français ou avec majuscule : presque rien ne sort.
- L'emprise est un rectangle : quelques lieux des départements voisins arrivent.
- Une requête crée points + lignes + polygones : garder les polygones des parcs, cinémas et bibliothèques.
- QuickOSM livre en **EPSG:4326** (degrés) : tampon de 500 sans reprojection = 500 degrés.
- Fond de carte en haut du panneau = il cache tout.
- La carte web se consulte sans QGIS, avec un navigateur (envoyer tout le dossier).
