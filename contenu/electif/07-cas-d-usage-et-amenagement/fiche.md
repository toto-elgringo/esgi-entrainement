# Cas d'usage et aménagement du territoire

## Définitions

- **Croiser des données** : superposer plusieurs couches pour répondre à une question qu'aucune ne règle seule.
- **Aménagement du territoire** : décider où construire, où garder la nature, où faire passer routes et transports.
- **Institut Paris Region** : l'agence d'urbanisme de l'Île-de-France.
- **MOS** (Mode d'occupation du sol) : Île-de-France découpée en **surfaces** avec leur usage (forêt, terre agricole, habitat individuel / collectif, activités, routes…), refait depuis les années 1980.
- **Millésime** : une édition datée du MOS.
- **Recyclage urbain** : reconstruire sur des terrains **déjà urbanisés** ; limite la consommation d'espaces agricoles et naturels (enjeu d'un SCoT).
- **Étalement urbain** : construire sur des champs ou des forêts en périphérie.
- **SCoT** : grandes règles d'aménagement d'un groupe de communes.
- **Zone de chalandise** : zone d'où viennent les clients d'un magasin ; foncé = forte part d'habitants clients.
- **Isochrone** : zone atteignable en un temps donné (ex. 30 min en transport en commun), en suivant le réseau.
- **Géomarketing** : marketing qui tient compte du lieu (implantation de magasins, zones de chalandise).

## Thématiques du cours d'introduction

| Thématique | Exemple |
|---|---|
| Urbanisme et aménagement | documents d'urbanisme, logements étudiants, Géoportail de l'urbanisme |
| Environnement | occupation du sol francilien, fonctionnement écologique |
| Transports | lignes de transport (Kardinal) |
| Commerces | isochrone des salariés, zone de chalandise |
| Accessibilité, running | applis N-vibe, My Jungly |

Autres : archéologie, marketing, santé publique (déserts médicaux, épidémies), criminalité (*hotspots*, patrouilles), agriculture de précision, immobilier, assurance (risques géolocalisés), télécommunications (antennes), sport, énergie (éoliennes, solaire), tourisme.

## Usages d'un SIG

| Métier | Usage | Données croisées |
|---|---|---|
| Pompiers | gérer les véhicules, chemin le plus rapide vers l'intervention | casernes et camions, routes, adresse de l'appel |
| Police nationale | optimiser les patrouilles | secteurs, incidents passés, rues |
| Transport et livraison | optimiser les tournées | adresses, routes, horaires |

Point commun : des **déplacements** entre des **lieux**.

## Sujets d'aménagement (Institut Paris Region)

| Sujet | Données utiles | Question possible |
|---|---|---|
| Réseau routier | tronçons de route (lignes) | communes éloignées d'une autoroute ? |
| Réseau cyclable structurant | itinéraires (lignes) | combien de km près d'une gare ? |
| Logements étudiants | résidences (points) | résidences à moins de 500 m d'une station ? |
| Parc social | logements par commune | part des résidences principales ? |
| Locations saisonnières | annonces localisées | où se concentrent-elles avant les JOP 2024 ? |
| Occupation du sol (MOS) | surfaces par type d'usage | espaces naturels remplacés par du bâti ? |

## Méthodes

- **Évolution du bâti face aux espaces naturels** : comparer **deux millésimes** du MOS (surface agricole devenue habitat = construite entre les deux) ; évolution = récent − ancien par usage.
- **Géométrie** : couvre une zone (aire en m² ou ha) → surface ; tracé avec une longueur → ligne ; simple emplacement → point.
- **Projet type** :
  1. **Poser la question** (en une phrase, avant d'ouvrir QGIS).
  2. **Trouver les données** (IGN, Institut Paris Region, OSM).
  3. **Préparer** : EPSG:2154, nettoyage, requête attributaire pour garder les bons objets.
  4. **Analyser** : requêtes attributaires, tampons, sélections spatiales, jointures.
  5. **Présenter** : carte exportée avec titre, légende, échelle, source et date.
- Question avec une distance → tampon + sélection par localisation ; question sur une colonne → jointure + requête attributaire.

## Pièges

- Suivre l'évolution de l'occupation du sol demande des **surfaces datées** (MOS), pas des lignes ni des points.
- Logements à la place d'une usine ou bureaux dans un parking = recyclage ; lotissement sur un champ = étalement.
- Couleurs, extensions et export viennent **après** la question.
- Prérequis « web » = télécharger, ouvrir des archives, utiliser des services en ligne, pas programmer.
