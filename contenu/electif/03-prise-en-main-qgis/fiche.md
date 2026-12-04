# Prise en main de QGIS

## Définitions

- **Extension** (plugin) : **ajoute** une fonction qui manque à QGIS (pas pour changer de format, sauvegarder ou supprimer une couche).
- **Fond de carte** : **image** (carte ou photo) placée **sous** les couches pour se repérer ; on ne peut pas interroger ses objets.
- **Clé d'API** : mot de passe demandé par certains services de cartes (souvent après inscription, parfois payant).
- **Zone tampon** (*buffer*) : zone autour d'un objet jusqu'à une distance donnée, dans **l'unité de la couche**.
- **Projet `.qgz`** : garde les couches, leur ordre, leurs styles et le **chemin** des données, **pas les données**.

## Menus et outils

| Action | Où |
|---|---|
| Installer QGIS | qgis.org/download |
| Installer une extension | **Extensions > Installer/Gérer les extensions** (onglet « Toutes ») |
| Table d'attributs | clic droit sur la couche > **Ouvrir la table d'attributs** (trier, sélectionner, filtrer, calculer) |
| Couleurs | clic droit sur la couche > **Propriétés > Symbologie** (même couleur ou par catégorie d'un champ) |
| Système du projet | en bas à droite |

| Extension | Usage | Résultat |
|---|---|---|
| **QuickMapServices** | ajouter un fond de carte (dont OpenStreetMap) | une **image** pour se repérer |
| **QuickOSM** | télécharger des données OSM (restaurants, gares…) | une vraie **couche** d'objets avec attributs |

## Systèmes de coordonnées

- Fond de carte web : **EPSG:3857** ; BD TOPO : **EPSG:2154**. QGIS les superpose en convertissant « à la volée ».
- Pour **mesurer** (distances, tampons) : couches en **EPSG:2154** (mètres). Jamais de tampon en EPSG:4326 (degrés : 300 = 300 degrés).

## Conventions de couleur

| Élément | Couleur |
|---|---|
| eau | bleu |
| végétation | vert |
| bâti | gris |
| grands axes routiers | rouge ou orange |
| relief | marron |

Variable qui augmente : **dégradé d'une seule teinte**.

## Dépannage

| Symptôme | Cause | Action |
|---|---|---|
| « API key required » sur la carte | le fond demande une clé | prendre un fond libre (**OpenStreetMap standard**) |
| couche qui ne répond plus (BATIMENT) | trop de données | fermer les couches inutiles, attendre, filtrer |
| carte vide | couche décochée ou mauvais système | cocher la couche, vérifier l'EPSG du projet |
| couches décalées | systèmes de coordonnées différents | vérifier l'EPSG du projet et de chaque couche |
| projet qui ne trouve plus ses données | fichiers déplacés ou renommés | garder les données au même endroit |

## Pièges

- QuickOSM ne donne pas le fond OSM (c'est QuickMapServices) ; un fond de carte ne se compte pas.
- « API key required » : ni réinstaller QGIS, ni changer de projection.
- Le problème du WGS 84 pour mesurer, c'est son **unité** (degrés).
- Ne jamais supprimer le `.prj`.
- Renommer ou recolorer n'allège pas une couche ; redémarrer ne corrige pas un mauvais système.
- Couleur inattendue (bleu pour un cimetière, rose pour l'eau) = lecteur trompé.
