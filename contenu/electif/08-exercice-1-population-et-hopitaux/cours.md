# Exercice 1 : population et hôpitaux

**Objectif du TP :** faire une carte qui montre la **population de chaque commune**, placer les **hôpitaux**, puis regarder si les communes les plus âgées (fort **indice de vieillissement**) sont bien à moins de 2 km d'un hôpital.

Le TP compte 15 étapes. Ce chapitre les reprend dans l'ordre, avec le menu exact de QGIS à chaque fois et le « pourquoi » de chaque réglage.

| Étapes | Ce qu'on fait | Outil principal |
|---|---|---|
| 1 et 2 | préparer les communes et le fond de plan | étiquettes, WMS, groupes |
| 3 à 5 | colorer la population, placer les hôpitaux | symbologie graduée (Jenks), filtre, marqueur SVG |
| 6 à 11 | ajouter l'indice de vieillissement | CSV, filtre, jointure attributaire |
| 12 à 14 | garder les communes proches d'un hôpital | tampon, jointure par localisation, copier le style |
| 15 | rendre la carte | mise en page |

## Étape 1 : préparer les communes

Consigne : de la BD TOPO, ne garder que la couche `COMMUNE`, afficher le **contour** des communes et ajouter une **étiquette** avec leur nom.

- **Contour seulement** : Propriétés > Symbologie, on met le **remplissage transparent** (ou « Remplissage simple » sans couleur) et on garde une bordure. On voit alors les limites sans cacher le fond de plan.
- **Étiquette** : un texte affiché directement sur la carte, qui reprend la valeur d'un champ. Menu : **Propriétés > Étiquettes > Étiquettes simples > Champ : `NOM`**.

**Exemple résolu : afficher le nom de chaque commune.**

1. Quel champ contient le nom ? On ouvre la table d'attributs de `COMMUNE` : la colonne s'appelle `NOM`.
2. Double-clic sur la couche (Propriétés) > onglet **Étiquettes**.
3. En haut, on passe de « Pas d'étiquettes » à **Étiquettes simples**.
4. Dans « Valeur », on choisit le champ `NOM`, puis OK : chaque commune affiche son nom.

Piège : l'étiquette n'est pas la **légende** (qui explique les couleurs, dans la mise en page) ni la **symbologie** (qui choisit les couleurs). Elle écrit une valeur sur chaque objet.

**À retenir :** écrire une valeur sur la carte = Propriétés > Étiquettes > Étiquettes simples > le champ voulu.

## Étape 2 : un fond de plan et des groupes

Deux façons d'ajouter un fond de plan :

| Méthode | Menu | Ce que c'est |
|---|---|---|
| **Flux WMS** | Couche > Ajouter une couche WMS/WMTS > URL `https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0` | le serveur de l'IGN (Géoplateforme) envoie une **image** de carte |
| **QuickMapServices** | Web > QuickMapServices > OSM Standard | l'extension ajoute un fond OpenStreetMap en un clic |

Un **WMS** (*Web Map Service*) est un service en ligne qui renvoie une **image** déjà mise en couleurs : on la regarde, mais on ne peut ni sélectionner ni modifier ses objets (voir le chapitre « Trouver et télécharger des données »).

**Les groupes** rangent les couches dans des dossiers du panneau Couches : **clic droit dans le panneau Couches > Ajouter un groupe**, puis on fait glisser chaque couche dans son groupe. Le TP demande deux groupes : « Fonds de plan » et « BDTOPO ».

**Exemple résolu : ranger le projet.**

1. Clic droit dans le panneau > Ajouter un groupe, nommé « BDTOPO » ; idem pour « Fonds de plan ».
2. On glisse `COMMUNE` dans « BDTOPO » et le fond OSM (ou WMS) dans « Fonds de plan ».
3. On place le groupe « Fonds de plan » **en bas** : la couche du haut est dessinée par-dessus, et une image de fond placée en haut cacherait tout.

**À retenir :** fond de plan = WMS (URL d'un serveur) ou QuickMapServices ; groupes = clic droit > Ajouter un groupe ; le fond toujours en bas.

## Étape 3 : la population en symbologie graduée (Jenks)

Consigne : représenter la population par commune avec une **symbologie graduée**, mode **ruptures naturelles de Jenks**, **10 classes**, dégradé rouge ou bleu.

Menu : **Propriétés > Symbologie > Gradué > Colonne : `POPULATION` > Mode : Jenks > Classes : 10**.

Rappel de la fiche de révision du prof :

| Symbologie | Principe | Sur quel type de champ ? |
|---|---|---|
| **Catégorisée** | une couleur par catégorie (ex. par type de route) | un champ **texte** |
| **Graduée** | des **classes de valeurs**, du clair au foncé | un champ **numérique** |

La population est un nombre : on prend donc **Gradué**.

**Les ruptures naturelles de Jenks** : QGIS range les valeurs dans l'ordre et coupe les classes là où il y a les **plus grands sauts** entre valeurs. Chaque classe regroupe des communes qui se ressemblent, et deux classes voisines sont bien différentes.

**Exemple résolu : 6 communes, 3 classes de Jenks.** Populations : 1 200, 1 500, 1 800, 9 000, 9 500, 30 000.

1. On range dans l'ordre (c'est déjà fait) et on regarde les écarts entre voisines : 300, 300, **7 200**, 500, **20 500**.
2. Les deux plus grands sauts sont 7 200 (entre 1 800 et 9 000) et 20 500 (entre 9 500 et 30 000) : on coupe là.
3. Classes : {1 200 ; 1 500 ; 1 800}, {9 000 ; 9 500}, {30 000}.

Avec des classes de même largeur (par exemple 0-10 000, 10 000-20 000, 20 000-30 000), les 5 premières communes tomberaient dans la même classe et la carte ne montrerait presque aucune différence.

Le **dégradé** (la « rampe de couleurs ») va du clair (petites valeurs) au foncé (grandes valeurs), dans une seule teinte : le lecteur comprend tout de suite que plus c'est foncé, plus il y a d'habitants.

**À retenir :** nombre → **Gradué** ; Jenks coupe aux grands sauts entre valeurs ; texte → **Catégorisé**.

## Étapes 4 et 5 : les hôpitaux

**Étape 4 : filtrer.** Les hôpitaux sont dans la couche des noms de lieux de la BD TOPO (thème LIEUX_NOMMES, couche `TOPONYMIE` ; l'énoncé l'écrit « TOPONYME »). On n'en garde que les hôpitaux avec le **constructeur de requête** (le filtre) :

```text
Clic droit sur la couche > Filtrer > "NATURE" = 'Hôpital'
```

Rappel des règles d'écriture : `"NATURE"` est un **champ** (guillemets doubles), `'Hôpital'` un **texte** (apostrophes), écrit exactement comme dans la table (majuscule, accent circonflexe).

**Étape 5 : une icône SVG.** Un **marqueur SVG** remplace le rond par défaut par une icône (ici une croix ou un symbole médical). Menu : **Propriétés > Symbologie > Type de symbole : Marqueur SVG**, on cherche un symbole médical, puis on **ajuste la taille** pour qu'il se voie (quelques millimètres).

**Exemple résolu : le filtre donne 0 objet.** On a écrit `"NATURE" = 'hopital'`.

1. On ouvre la table d'attributs et on lit la valeur réelle : `Hôpital`.
2. `'hopital'` n'a ni la majuscule ni l'accent : pour QGIS, c'est un autre texte.
3. On corrige en `"NATURE" = 'Hôpital'` : les hôpitaux apparaissent.

**À retenir :** filtre = clic droit > Filtrer ; valeur recopiée exactement depuis la table ; icône = Marqueur SVG.

## Étapes 6 à 9 : l'indice de vieillissement

**L'indice de vieillissement** compare les personnes âgées aux jeunes : nombre de personnes de 65 ans et plus pour 100 personnes de moins de 20 ans. Un indice de 150 veut dire 150 « seniors » pour 100 jeunes : la commune est âgée.

**Étape 6 : récupérer les données.** Site de l'**Observatoire des territoires**, rubrique **Démographie > Structure de la population par âge**, puis télécharger **« Indice de vieillissement » par communes** (un fichier Excel).

**Étape 7 : préparer le fichier (hors QGIS).** On ouvre l'Excel dans un tableur, on regarde sa structure (les colonnes, les **années** disponibles, la colonne du **code INSEE**), puis **Fichier > Enregistrer sous > CSV**.

**Étape 8 : importer le CSV.** **Couche > Ajouter une couche > Ajouter une couche de texte délimité**. Deux réglages à surveiller :

| Réglage | Pourquoi |
|---|---|
| **Séparateur** (virgule ou point-virgule) | un Excel français enregistre souvent avec des `;` ; avec le mauvais séparateur, toute la ligne tient dans une seule colonne |
| **Nombre de lignes à ignorer** | le fichier commence parfois par plusieurs lignes de titre (en-têtes multiples) avant le vrai tableau |

Le CSV n'a pas de coordonnées : on choisit **« Aucune géométrie »**, c'est un simple tableau.

**Étape 9 : garder la dernière année.** Le fichier donne l'indice pour plusieurs années : une même commune apparaît sur plusieurs lignes. On filtre le CSV :

```text
Clic droit sur la couche CSV > Filtrer > "an" = '2021'
```

(ou la dernière année disponible, en adaptant le nom du champ). `'2021'` est entre apostrophes parce que le champ `an` a été lu comme du **texte** ; s'il était numérique, on écrirait `"an" = 2021`.

**Exemple résolu : la table du CSV n'a qu'une colonne.** Chaque ligne ressemble à `code;libelle;an;indice`.

1. Les `;` sont restés dans le texte : QGIS a coupé sur la virgule, pas sur le point-virgule.
2. On rouvre la fenêtre de texte délimité et on coche le séparateur **point-virgule**.
3. Les quatre colonnes apparaissent. Si la première ligne lue est un titre (« Indice de vieillissement – source… »), on augmente le nombre de lignes à ignorer.

**À retenir :** CSV = texte délimité ; vérifier le séparateur et les lignes à ignorer ; filtrer sur une seule année avant la jointure.

> [!warning] Piège
> Sans le filtre de l'étape 9, chaque commune a plusieurs lignes dans le CSV (une par année) : la jointure n'en prendrait qu'une, sans qu'on sache laquelle.

## Étapes 10 et 11 : jointure et carte de l'indice

**Étape 10 : la jointure attributaire** (méthode complète dans le chapitre « Jointures et rendu final ») : **Propriétés de COMMUNE > Jointures > + > Couche à joindre : le CSV > Champ de jointure : code INSEE (côté CSV) > Champ cible : code INSEE (côté COMMUNE)**. On vérifie dans la table d'attributs des communes que la colonne de l'indice est là et remplie.

**Étape 11 : la carte de l'indice.** **Propriétés > Symbologie > Gradué > Colonne : l'indice (issu de la jointure) > Jenks > 10 classes > Rampe : Blue to Red** (bleu = indice faible, rouge = indice fort). On observe la répartition : où sont les communes les plus âgées ?

**Exemple résolu : choisir la rampe.** On veut que les communes **âgées** sautent aux yeux. Avec « Blue to Red », les petites valeurs sont bleues (« froid », peu de seniors) et les grandes rouges (« chaud », beaucoup de seniors) : le lecteur repère tout de suite les communes rouges. L'inverse (rouge pour les jeunes) tromperait le lecteur.

**À retenir :** jointure sur le code INSEE, puis graduation Jenks sur la nouvelle colonne, bleu (faible) → rouge (fort).

## Étape 12 : un tampon de 2 km autour des hôpitaux

**Vecteur > Géotraitement > Tampon > Distance : 2000 mètres.**

La distance est dans l'unité de la couche : la BD TOPO est en Lambert 93 (EPSG:2154), en **mètres**, donc 2 km = 2 × 1 000 = **2000**. On regarde ensuite si les tampons couvrent bien les communes en rouge.

**À retenir :** tampon de N km en Lambert 93 = on saisit N × 1 000.

## Étape 13 : la jointure par localisation

Une **jointure spatiale** (ou « par localisation ») relie deux couches **selon leur position**, sans champ commun : chaque commune reçoit les attributs du tampon qu'elle touche (par exemple le nom de l'hôpital).

Menu : **Vecteur > Gestion de données > Joindre les attributs par localisation**.

| Case | Ce qu'on met | Pourquoi |
|---|---|---|
| Couche de base | les communes | c'est elle qui reçoit les colonnes |
| Joindre la couche | les tampons de 2 km | ils apportent le nom de l'hôpital |
| Prédicat | intersecte | la commune touche le tampon = elle est à moins de 2 km d'un hôpital |
| Option | **Ne garder que les entités correspondantes** | on jette les communes qui ne touchent aucun tampon |

Le résultat est une **nouvelle couche** : seulement les communes à moins de 2 km d'un hôpital, avec le nom d'un hôpital proche.

| | Jointure attributaire (étape 10) | Jointure par localisation (étape 13) |
|---|---|---|
| Relie par | un **champ commun** (code INSEE) | la **position** (les formes se touchent) |
| Menu | Propriétés > Jointures | Vecteur > Gestion de données |
| Résultat | des colonnes ajoutées à la couche (temporaires) | une **nouvelle couche** |

**Exemple résolu : trois communes.** A est traversée par le tampon d'un hôpital, B est entièrement dedans, C est à 5 km de tout hôpital.

1. A intersecte un tampon : gardée, elle reçoit le nom de l'hôpital.
2. B intersecte aussi (être dedans, c'est se recouvrir) : gardée.
3. C ne touche aucun tampon : avec « Ne garder que les entités correspondantes », elle disparaît du résultat. Sans cette option, elle serait gardée avec des colonnes vides (`NULL`).

**À retenir :** pas de champ commun mais une position commune → Joindre les attributs par localisation.

## Étape 14 : copier le style

La nouvelle couche n'a pas les couleurs de l'indice. Plutôt que de tout refaire : **clic droit sur la couche de l'indice > Styles > Copier le style**, puis **clic droit sur la nouvelle couche > Styles > Coller le style**. On obtient la carte attendue : seulement les communes à moins de 2 km d'un hôpital, colorées selon l'indice de vieillissement.

Le style copié contient la symbologie (colonne, mode Jenks, classes, couleurs) : il marche ici parce que la nouvelle couche a gardé la même colonne de l'indice.

**À retenir :** même mise en couleurs sur une autre couche = Styles > Copier le style / Coller le style.

## Étape 15 : mise en page et export

**Projet > Nouvelle mise en page > Ajouter une carte**, puis le **titre** (« Accessibilité aux hôpitaux selon l'indice de vieillissement »), la **légende**, l'**échelle**, la **flèche du Nord** et la **source des données**, puis **Mise en page > Exporter** en PNG ou en PDF.

**À retenir :** une carte rendue a toujours titre, légende, échelle, flèche du Nord et source.

## Bonus 1 : des colonnes X et Y

But : une couche **permanente** d'hôpitaux avec leurs coordonnées dans deux colonnes.

1. La couche filtrée n'est qu'un affichage : **Exporter > Sauvegarder les entités sous** crée un vrai fichier.
2. Dans la table, **Calculatrice de champs > Nouveau champ** `X` avec l'expression `$x`, puis `Y` avec `$y`.

`$x` et `$y` donnent la coordonnée X et Y de chaque point, dans le système de la couche (en Lambert 93 : des mètres). La **calculatrice de champs** remplit une colonne avec une formule, calculée automatiquement pour toutes les entités.

**Exemple résolu :** un hôpital placé en (652 300 ; 6 862 100) en Lambert 93 reçoit `X = 652300` et `Y = 6862100`.

## Bonus 2 : la densité de population

Dans `COMMUNE`, nouveau champ `dens_pop` (**entier 32 bits**) avec la formule :

```text
"POPULATION" / ("SURFACE_HA" / 100)
```

Pourquoi diviser par 100 ? `SURFACE_HA` est en **hectares**, et 1 km² = 100 ha. `"SURFACE_HA" / 100` donne donc la surface en km², et la formule donne des **habitants par km²**.

**Exemple résolu :** une commune de 12 000 habitants et 400 ha.

1. Surface en km² : 400 / 100 = 4 km².
2. Densité : 12 000 / 4 = **3 000 habitants par km²**.

Piège : oublier les parenthèses. `"POPULATION" / "SURFACE_HA" / 100` donne 12 000 / 400 / 100 = 0,3 : cent fois trop petit… et même 0 une fois rangé dans un entier.

**À retenir :** densité = population / (surface en ha / 100), en habitants par km² ; `$x` et `$y` = coordonnées d'un point.
