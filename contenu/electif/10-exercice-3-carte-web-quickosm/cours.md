# Exercice 3 : carte web interactive avec QuickOSM

**Objectif du TP :** une **carte web interactive**, ouverte dans un navigateur, qui montre les **services essentiels** (pharmacies, supermarchés) et les **loisirs** (cinémas, bibliothèques, parcs) d'une zone, avec des points **cliquables** qui affichent le nom de chaque lieu.

Les données viennent d'**OpenStreetMap** (récupérées avec QuickOSM), la carte web est fabriquée par l'extension **qgis2web**.

## Étapes 1 et 2 : installer et découvrir QuickOSM

**Installer :** **Extensions > Installer/Gérer les extensions > rechercher « QuickOSM » > Installer**.

**Ouvrir :** **Vecteur > QuickOSM > QuickOSM**. La fenêtre a trois onglets :

| Onglet | Rôle |
|---|---|
| **Requête rapide** | on donne une clé, une valeur et une zone : c'est celui du TP |
| Requête | on écrit soi-même la requête complète (pour les cas avancés) |
| Fichier OSM | on ouvre un fichier OSM déjà téléchargé |

**À retenir :** QuickOSM = Vecteur > QuickOSM ; on travaille dans l'onglet **Requête rapide**.

## Étape 3 : choisir la zone d'étude

Le champ **« Dans »** de QuickOSM dit où chercher. Deux options :

| Option | Comment | Quand |
|---|---|---|
| **1. Par commune** | dans « Dans », taper le nom de la commune (Lyon, Marseille, Bordeaux…) | une seule commune |
| **2. Par l'emprise d'une couche** | charger une couche de la zone (ex. les communes d'un département depuis la BD TOPO), zoomer dessus, puis choisir **« Emprise d'une couche »** et cette couche | **recommandé pour un département** |

L'**emprise** d'une couche est le **rectangle** qui l'englobe entièrement (du point le plus à l'ouest au plus à l'est, du plus au sud au plus au nord).

**Exemple résolu : tu étudies tout le Rhône (69).** Taper « Rhône » dans « Dans » est ambigu (c'est aussi un fleuve) et on ne peut pas taper les 200 communes une par une. On charge donc les communes du 69 depuis la BD TOPO, on zoome dessus, et on choisit **Emprise d'une couche** > cette couche. Attention : le rectangle déborde un peu du département, quelques lieux des départements voisins peuvent arriver.

**À retenir :** une commune → son nom dans « Dans » ; un département → Emprise d'une couche.

## Étapes 4 à 8 : les cinq requêtes

Rappel : un objet OSM porte des étiquettes `clé=valeur`, en **anglais** et en **minuscules**. Dans QuickOSM, la **clé** se tape sans guillemets et sans espace.

| Lieu | Clé | Valeur |
|---|---|---|
| pharmacies | `amenity` | `pharmacy` |
| supermarchés | `shop` | `supermarket` |
| cinémas | `amenity` | `cinema` |
| bibliothèques | `amenity` | `library` |
| parcs | `leisure` | `park` |

Pour chaque ligne : Requête rapide > Clé > Valeur > Dans : la zone > **Exécuter la requête**. Le checkpoint de l'étape 4 demande de lire combien de pharmacies sont chargées (nombre d'entités de la couche, ou table d'attributs).

Comment retrouver la clé ? Elle dit la **famille** de l'objet :

- `amenity` = un **équipement ou service** utile à la population (pharmacie, cinéma, bibliothèque, restaurant, école…) ;
- `shop` = un **commerce** où l'on achète (supermarché, boulangerie…) ;
- `leisure` = un **lieu de loisirs** en plein air ou sportif (parc, terrain de sport…).

**Exemple résolu : trouver les clés des cinq lieux.**

1. Une pharmacie : un service de santé → `amenity=pharmacy`. (Même si on y achète des médicaments, OSM la range dans `amenity`.)
2. Un supermarché : on y fait ses courses → commerce → `shop=supermarket`.
3. Un cinéma et une bibliothèque : des équipements culturels → `amenity=cinema`, `amenity=library`.
4. Un parc : un lieu de loisirs → `leisure=park`.

Erreurs fréquentes : `shop=pharmacy` ou `amenity=supermarket` (mauvaise famille, presque rien ne sort), `amenity=pharmacie` (en français), `Pharmacy` (majuscule).

**À retenir :** amenity = service, shop = commerce, leisure = loisir ; valeurs en anglais, en minuscules.

### Points, lignes et polygones

QuickOSM crée **une couche par type de géométrie** trouvé : des points, des lignes, des polygones. Pourquoi ? Dans OSM, un lieu peut être dessiné comme un simple **point** (un pin) ou comme le **contour** de son bâtiment ou de son terrain (un polygone).

- Les **parcs** sont des **polygones** (une surface), pas des points : le TP le signale.
- Certains **cinémas** et **bibliothèques** sont dessinés comme des bâtiments : il faut aussi regarder leur couche de polygones, sinon on en oublie.

**Exemple résolu : la requête des cinémas crée 3 couches.** `cinema` points : 12 entités ; `cinema` lignes : 0 utile ; `cinema` polygones : 4 entités. Le nombre de cinémas est 12 + 4 = **16** (si aucun n'est en double). On supprime la couche de lignes, qui ne sert pas, et on garde les deux autres.

**À retenir :** une requête QuickOSM peut donner points + lignes + polygones ; garder points et polygones utiles, supprimer les lignes inutiles.

## Étape 9 : organiser les couches

Deux **groupes** dans le panneau Couches (**clic droit > Ajouter un groupe**, puis glisser-déposer les couches) :

| Groupe | Couches |
|---|---|
| « Services essentiels » | pharmacies, supermarchés |
| « Loisirs » | cinémas, bibliothèques, parcs |

On supprime au passage les couches de lignes qui ne servent pas.

**À retenir :** un groupe par thème de la carte ; on range chaque couche dans le sien.

## Étape 10 : une symbologie adaptée

Une couleur distincte par type de lieu :

| Lieu | Couleur demandée |
|---|---|
| pharmacies | vert foncé |
| supermarchés | orange |
| cinémas | rouge |
| bibliothèques | bleu |
| parcs | vert clair **transparent** |

Les parcs sont des surfaces : en vert clair transparent, ils ne cachent ni le fond ni les points posés dessus.

**Des icônes personnalisées.** On peut prendre les symboles SVG fournis avec QGIS, ou télécharger des icônes gratuites (site recommandé par le TP : **remixicon.com**, gratuit et open source ; chercher « medicine », « shopping », « film », « book », « tree » ; télécharger en SVG, ou en PNG si le SVG n'existe pas). Puis :

1. Propriétés de la couche > Symbologie.
2. Type de symbole : **Marqueur SVG**.
3. En bas de la fenêtre des symboles : cliquer sur **…** (trois points).
4. Choisir **« Ajouter une image depuis un fichier »**.
5. Sélectionner le fichier SVG ou PNG téléchargé.
6. Ajuster la taille (par exemple 5 à 8 mm), puis OK.

**Exemple résolu : une icône de livre pour les bibliothèques.** Sur remixicon.com, on cherche « book » et on télécharge le SVG. Dans QGIS : Propriétés de la couche des bibliothèques > Symbologie > Marqueur SVG > … > Ajouter une image depuis un fichier > le fichier du livre, taille 6 mm, couleur bleue. Chaque bibliothèque devient un petit livre bleu.

**À retenir :** une couleur (et une icône) par type de lieu ; icône à soi = Marqueur SVG > … > Ajouter une image depuis un fichier.

## Étape 11 : le fond de carte

**Web > QuickMapServices > OSM Standard**, puis on place ce fond **en dessous de toutes les autres couches** (la couche du haut est dessinée par-dessus).

## Étape 12 (optionnelle) : deux analyses simples

**Compter les services par zone.** On charge des limites administratives (arrondissements, quartiers ou communes), puis **Vecteur > Outils d'analyse > Compter les points dans un polygone** : chaque zone reçoit le nombre de pharmacies (par exemple) qu'elle contient.

**Un tampon de 500 m autour des pharmacies.** Les couches de QuickOSM arrivent en **WGS 84 (EPSG:4326)**, en **degrés**. Il faut d'abord les **reprojeter** en Lambert 93 (EPSG:2154), en mètres :

```text
Vecteur > Outils de gestion de données > Reprojeter une couche > EPSG:2154
Vecteur > Géotraitement > Tampon > Distance : 500 mètres
```

On voit alors les zones bien couvertes (à moins de 500 m d'une pharmacie) et les « trous ».

**Exemple résolu : on oublie la reprojection.** Sur la couche en EPSG:4326, une distance de 500 veut dire 500 **degrés** : plus que le tour de la Terre (360 degrés). Le tampon couvre tout, l'analyse ne veut rien dire. Après reprojection en EPSG:2154, 500 = 500 m.

**À retenir :** QuickOSM livre en EPSG:4326 (degrés) ; reprojeter en EPSG:2154 avant tout tampon.

## Étape 13 : la carte web avec qgis2web

**qgis2web** est une extension qui **exporte un projet QGIS en carte interactive pour le web**, avec la bibliothèque **Leaflet** (plus simple) ou **OpenLayers**.

1. Installer qgis2web si besoin (Extensions > Installer/Gérer les extensions).
2. Ouvrir **Web > qgis2web > Create web map**.
3. Choisir **Leaflet** (ou OpenLayers).
4. Régler : le **titre** de la carte, les **popups** (afficher le nom des lieux quand on clique), le **zoom initial**.
5. **Export**.

Le résultat est un dossier avec un fichier **`index.html`** : on l'ouvre dans un **navigateur** (checkpoint du TP). Pas besoin de QGIS pour la consulter. Pour la partager, on envoie **tout le dossier** : `index.html` a besoin des fichiers posés à côté (données, icônes).

Une **popup** est la petite bulle qui s'ouvre quand on clique sur un point de la carte web ; elle affiche les attributs choisis (ici le nom du lieu).

**Exemple résolu : à quoi ressemble le rendu ?** On ouvre `index.html` : la carte OSM s'affiche avec les icônes des cinq couches. On peut zoomer et se déplacer ; un clic sur une icône de livre ouvre une popup « Bibliothèque municipale de… ». C'est la même carte que dans QGIS, mais lisible par n'importe qui avec un navigateur.

**À retenir :** qgis2web = Web > qgis2web > Create web map > Leaflet > Export → un `index.html` à ouvrir dans un navigateur.
