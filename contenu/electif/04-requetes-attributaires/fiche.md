# Requêtes attributaires

## Définitions

- **Requête attributaire** : sélectionne les objets d'après les **valeurs de leur table d'attributs** (si la réponse se lit dans une colonne).
- **Analyse spatiale** : choisit les objets d'après leur **position** (distance, inclusion…).

## Outils QGIS

| Outil | Où | Effet |
|---|---|---|
| **Sélectionner par expression** | barre d'outils, icône ε | **surligne** (en jaune), tout reste visible |
| **Filtre** | clic droit sur la couche > **Filtrer** | **masque** les autres objets (icône d'entonnoir), réversible |

- Aucun des deux ne supprime de données. Sélectionner d'abord pour vérifier, filtrer ensuite.
- Nombre d'objets sélectionnés : barre d'état en bas ou table d'attributs.

## Syntaxe

| Élément | Écriture |
|---|---|
| Champ | guillemets doubles : `"POPULATION"` |
| Texte | apostrophes, **exactement** comme dans la table : `'Résidentiel'` |
| Nombre | tout nu, sans espace : `10000` |

| Opérateur | Sens |
|---|---|
| `=`, `<>` | égal, différent |
| `>`, `<`, `>=`, `<=` | comparaisons |
| `AND` | les deux vraies |
| `OR` | au moins une vraie |
| `NOT` | contraire |
| `LIKE` | texte qui ressemble (`%` = n'importe quoi) |
| `IN` | valeur dans une liste |

| En français | Opérateur |
|---|---|
| plus de 10 | `> 10` (10 exclu) |
| au moins 10 | `>= 10` (10 inclus) |
| moins de 10 | `< 10` |
| au plus 10 | `<= 10` |
| tout sauf 10 | `<> 10` |

```text
"NATURE" = 'Type autoroutier'
"POPULATION" > 10000
"USAGE1" = 'Résidentiel' AND "HAUTEUR" > 4
"NOM" LIKE 'Rue%'
"USAGE1" IN ('Sportif', 'Religieux')
```

## Exercices du cours

| Demande | Couche (thème) | Champs |
|---|---|---|
| autoroutes | `TRONCON_DE_ROUTE` (TRANSPORT) | `NATURE` = `Type autoroutier` |
| communes de plus de 10 000 habitants | `COMMUNE` (ADMINISTRATIF) | `POPULATION` |
| bâtiments résidentiels de plus de 4 m | `BATIMENT` (BATI) | `USAGE1`, `HAUTEUR` |

## Pièges

- `'HAUTEUR'` = un texte, pas le champ ; `"Sportif"` = un champ qui n'existe pas ; `'10'` = un texte, pas un nombre.
- Opérateurs en anglais : `AND`, pas `ET`.
- « Et en même temps » → `AND` ; `OR` garde les objets qui ne remplissent qu'une condition.
- 0 résultat → recopier la valeur exacte de la table (majuscules, accents).
- BD TOPO 75 : **une seule commune** (Paris) ; les 20 arrondissements sont dans `ARRONDISSEMENT`. Charger plusieurs départements (Petite Couronne).
- `USAGE1` ne donne que de grands usages (résidentiel, commercial et services, sportif…) : pas d'écoles ni d'hôpitaux → OpenStreetMap avec **QuickOSM**.
- Un filtre resté actif cache une partie de la couche.
