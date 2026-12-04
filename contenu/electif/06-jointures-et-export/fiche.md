# Jointures et rendu final

## Définitions

- **Jointure attributaire** : rattache à une couche les colonnes d'un **tableau** (souvent un CSV) grâce à un **champ commun**. N'ajoute que des **colonnes** (géométries et projection inchangées).
- **Champ commun** : colonne présente des deux côtés avec **les mêmes valeurs** pour le même objet (noms de colonnes différents permis). Prendre un **code** (ex. code INSEE), pas un nom.
- **Champ de jointure** : côté **tableau** (CSV). **Champ cible** : côté **couche**.
- **NULL** : pas de valeur (objet qui n'a pas trouvé sa ligne).
- **Mise en page** : page à part (feuille à imprimer) où l'on pose la carte et ses éléments.

## Menus et outils

| Action | Où |
|---|---|
| Ajouter un CSV | **Couche > Ajouter une couche > Ajouter une couche de texte délimité**, « Aucune géométrie » |
| Créer la jointure | double-clic sur la couche > onglet **Jointures** > **+** (couche à joindre, champ de jointure, champ cible) |
| Vérifier | ouvrir la **table d'attributs** : colonnes préfixées par le nom du CSV (`hopitaux_nb_hopitaux`) ; trier sur une colonne jointe pour repérer les `NULL` |
| Rendre la jointure permanente | clic droit > **Exporter > Sauvegarder les objets sous…** (GeoPackage) |
| Forcer un code en texte | décocher « Détecter les types de champs » ou ajouter un fichier `.csvt` |
| Nouvelle mise en page | **Projet > Nouvelle mise en page** |
| Exporter la carte | **Mise en page > Exporter comme image** |

| Onglet des propriétés | Rôle |
|---|---|
| **Jointures** | relier un tableau à la couche |
| Symbologie | couleurs et symboles |
| Étiquettes | textes sur la carte |
| Diagrammes | petits graphiques sur les objets |
| Source | fichier, système de coordonnées, filtre |
| Variables | réglages pour les expressions |

## Dépannage des jointures

| Problème | Cause | Solution |
|---|---|---|
| colonnes vides | valeurs pas identiques des deux côtés | comparer les deux colonnes côte à côte |
| zéro perdu (`01001` → `1001`) | code lu comme un nombre | importer le champ en **texte** |
| une seule ligne remplie | espaces ou majuscules différents (`"75 "`, `2A` / `2a`) | nettoyer le champ |
| rien n'apparaît | jointure pas enregistrée dans le projet | vérifier l'onglet Jointures |

Valeurs égales seulement si identiques **caractère par caractère** et du **même type**.

## Mise en page

1. Projet > Nouvelle mise en page.
2. Ajouter une **carte**, placer le cadre.
3. Ajouter titre, légende, échelle, flèche du nord (Ajouter un élément > Légende, > Barre d'échelle, zone de texte pour source et date).
4. Mise en page > Exporter comme image.

| Élément | Répond à |
|---|---|
| Titre | de quoi parle la carte ? |
| Légende | que veulent dire couleurs et symboles ? |
| Échelle | combien font 1 cm en vrai ? |
| Source | d'où viennent les données ? |
| Date | de quand datent les données ? |
| Flèche du nord | quelle orientation ? |

Une bonne carte : **titre, légende, échelle, source, date**.

## Rendre son travail

- Nom de fichier exactement celui demandé.
- Exporter **les objets sélectionnés**, pas toute la couche.
- Après une jointure, rendre la couche **exportée**, pas seulement le projet.

## Pièges

- La jointure **n'est pas permanente** : elle vit dans le projet `.qgz` ; le `.shp` ne change pas ; supprimer le CSV fait disparaître les colonnes.
- L'ordre des lignes du CSV n'a pas d'importance (recherche par code).
- Seuls les codes commençant par 0 sont vides → zéro perdu.
- Les menus Couche, Vecteur, Extensions n'ouvrent pas la mise en page (c'est **Projet**).
