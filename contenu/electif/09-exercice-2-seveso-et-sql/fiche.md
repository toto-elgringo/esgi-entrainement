# Exercice 2 : zones à risque SEVESO et SQL

## Définitions

- **ICPE** (Installation Classée pour la Protection de l'Environnement) : site industriel, agricole ou artisanal à risque (usine chimique, raffinerie, station-service, élevage intensif, carrière, parc éolien…).
- **SEVESO** : les ICPE les plus dangereuses (directive européenne, nom de l'accident de Seveso, Italie, 1976). **Seuil haut** (`seveso = 1`) et **seuil bas** (`seveso = 2`). Toute SEVESO est une ICPE.
- **Régime** (`lib_regime`) : **Autorisation** (plus strict) ou **Déclaration**.
- **Géorisques** (georisques.gouv.fr) : portail public des risques à une adresse (inondation, séisme, ICPE, SEVESO).
- **SpatiaLite** : base SQLite dans un fichier `.sqlite`, avec des fonctions spatiales.
- **DB Manager** : outil de QGIS pour ouvrir une base et écrire du SQL.
- **Centroïde** : point au milieu d'une forme.

## Syntaxe

| SQL | Rôle |
|---|---|
| `SELECT` | colonnes affichées (`*` = toutes) |
| `FROM` | table interrogée |
| `WHERE` | garde les lignes qui respectent la condition |
| `GROUP BY` | un groupe par valeur |
| `COUNT(*)`, `SUM()`, `AVG()`, `MAX()` | nombre de lignes, somme, moyenne, maximum |
| `ORDER BY … ASC / DESC` | tri croissant / décroissant |
| `LIMIT n` | n premières lignes |
| `AS nom` | nom d'une colonne du résultat |
| `IN (1, 2)` | la valeur est dans la liste |
| `ST_Buffer(GEOMETRY, 1000)` | tampon de 1 000 (unité du système) |
| `ST_Distance(a.GEOMETRY, b.GEOMETRY)` | distance entre deux géométries |

Ordre de calcul : `FROM` → `WHERE` → `GROUP BY` → `SELECT` → `ORDER BY`. Texte entre apostrophes (`num_dep = '75'`), nombre sans (`seveso IN (1, 2)`).

```sql
SELECT seveso, lib_seveso, COUNT(*) AS nombre
FROM installationsclassees
GROUP BY seveso, lib_seveso
ORDER BY seveso;
```

```sql
SELECT nom_ets, commune, lib_seveso,
       ST_Buffer(GEOMETRY, 1000) AS zone_risque
FROM installationsclassees
WHERE num_dep = '75' AND seveso IN (1, 2);
```

- Compter sous condition : `SUM(CASE WHEN seveso = 1 THEN 1 ELSE 0 END)`.
- Paires proches : table deux fois (`installationsclassees a, installationsclassees b`), `a.ogc_fid < b.ogc_fid` (pas de paire avec soi-même, chaque paire une fois), `ST_Distance(...) < 2000`.

## Méthodes

| Étape | Menu ou requête |
|---|---|
| 1. Connexion | Base de données > DB Manager > SpatiaLite > Nouvelle connexion > fichier `.sqlite` |
| 2. Aperçu | `SELECT * FROM installationsclassees LIMIT 10;` |
| 3. Par catégorie | `GROUP BY seveso, lib_seveso` + `COUNT(*) AS nombre` |
| 4. Un département | `WHERE num_dep = '75'` |
| 5. SEVESO seulement | `AND seveso IN (1, 2)` ; Charger comme nouvelle couche, géométrie `GEOMETRY`, nom `installations_seveso` |
| 6. Liste triée | `ORDER BY seveso ASC` (seuil haut d'abord) |
| 7. Tampons | `ST_Buffer(GEOMETRY, 1000) AS zone_risque`, géométrie `zone_risque`, nom `zones_risque_seveso` ; sans SEVESO : `lib_regime = 'Autorisation'` |
| 8. Couleurs | Symbologie catégorisée sur `lib_seveso` : seuil haut rouge foncé, seuil bas orange, 30 à 40 % de transparence ; installations rouge vif au-dessus |
| 9. Bâtiments | Vecteur > Outils de recherche > Sélection par localisation > bâtiments qui intersectent les zones ; Exporter > Sauvegarder les entités sélectionnées sous `batiments_zone_risque` |
| 10. Par commune | Vecteur > Outils de géométrie > Centroïdes, puis Vecteur > Outils d'analyse > Compter les points dans un polygone → `communes_avec_compte` |
| 11. Carte | fond, communes graduées, zones, installations, bâtiments ; légende, échelle, titre, source |

## Pièges

- `WHERE` élimine avant le regroupement : un groupe sans ligne restante n'apparaît pas (pas de 0).
- `OR` au lieu de `AND` : on mélange deux ensembles.
- Colonne de géométrie après `ST_Buffer` = le nom du `AS` (`zone_risque`), pas `GEOMETRY`.
- Distance en Lambert 93 en mètres : 2,5 km = 2500.
- « Compter les points » demande des points : centroïdes des bâtiments d'abord (et pas de double compte).
