# Exercice 1 : population et hôpitaux

## Définitions

- **Étiquette** : texte écrit sur la carte avec la valeur d'un champ (ex. le nom de chaque commune).
- **WMS** (*Web Map Service*) : service en ligne qui renvoie une **image** de carte déjà stylisée (on la regarde, on ne modifie pas ses objets).
- **Groupe** : dossier du panneau Couches pour ranger les couches (« Fonds de plan », « BDTOPO »).
- **Symbologie graduée** : classes de valeurs du clair au foncé, sur un champ **numérique**. **Catégorisée** : une couleur par catégorie, sur un champ **texte**.
- **Ruptures naturelles de Jenks** : classes coupées aux **plus grands sauts** entre valeurs voisines.
- **Marqueur SVG** : icône personnalisée à la place du rond d'un point.
- **Indice de vieillissement** : personnes de 65 ans et plus pour 100 personnes de moins de 20 ans.
- **Jointure par localisation** (spatiale) : relie deux couches par leur **position**, sans champ commun ; crée une nouvelle couche.
- **Calculatrice de champs** : remplit une colonne avec une formule, pour toutes les entités.

## Méthodes

| Étape | Menu ou réglage |
|---|---|
| 1. Nom des communes | Propriétés > Étiquettes > Étiquettes simples > Champ : `NOM` |
| 2. Fond WMS | Couche > Ajouter une couche WMS/WMTS > URL `https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0` |
| 2. Fond OSM | Web > QuickMapServices > OSM Standard |
| 2. Groupes | clic droit dans le panneau Couches > Ajouter un groupe ; fond tout en bas |
| 3. Population | Propriétés > Symbologie > Gradué > `POPULATION` > Jenks > 10 classes |
| 4. Hôpitaux | clic droit > Filtrer > `"NATURE" = 'Hôpital'` |
| 5. Icône | Symbologie > Marqueur SVG > symbole médical, taille ajustée |
| 6. Données | Observatoire des territoires > Démographie > Structure de la population par âge > indice de vieillissement par communes (Excel) |
| 7. Préparer | tableur > Fichier > Enregistrer sous > CSV |
| 8. Importer | Couche > Ajouter une couche > Ajouter une couche de texte délimité (séparateur, lignes à ignorer, aucune géométrie) |
| 9. Une année | clic droit sur le CSV > Filtrer > `"an" = '2021'` |
| 10. Jointure | Propriétés de COMMUNE > Jointures > + > CSV > code INSEE / code INSEE |
| 11. Indice | Gradué > colonne jointe > Jenks > 10 classes > rampe Blue to Red |
| 12. Tampon | Vecteur > Géotraitement > Tampon > 2000 (mètres) |
| 13. Jointure spatiale | Vecteur > Gestion de données > Joindre les attributs par localisation > Ne garder que les entités correspondantes |
| 14. Même style | Styles > Copier le style, puis Styles > Coller le style |
| 15. Carte | Projet > Nouvelle mise en page : titre, légende, échelle, flèche du Nord, source ; export PNG ou PDF |

- Couche permanente : Exporter > Sauvegarder les entités sous.
- Coordonnées : nouveaux champs `X` = `$x`, `Y` = `$y`.
- Densité (hab/km²) : `"POPULATION" / ("SURFACE_HA" / 100)` (1 km² = 100 ha), champ entier 32 bits.

## Pièges

- Fond de plan en haut du panneau = il cache tout.
- Valeur du filtre recopiée exactement (`'Hôpital'`, pas `'hopital'`).
- CSV en une seule colonne = mauvais séparateur ; titres en tête = lignes à ignorer.
- Plusieurs années dans le CSV = plusieurs lignes par commune : filtrer avant de joindre.
- Tampon de 2 km en Lambert 93 = 2000, pas 2.
- Jointure attributaire = champ commun ; jointure par localisation = position commune.
- Densité sans parenthèses = cent fois trop petite.
