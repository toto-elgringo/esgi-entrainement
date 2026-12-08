Une boulangerie note ses ventes dans un fichier CSV (séparateur `,`, première ligne = noms des colonnes, nombres décimaux avec un point) :

```text
date,produit,quantite,prix_unitaire
2026-12-01,café,3,1.5
2026-12-01,thé,2,2.2
2026-12-02,café,1,1.5
2026-12-02,croissant,4,1.1
```

Écris trois fonctions, avec les modules `csv` et `json`. Les fichiers sont en **UTF-8**.

- `lire_ventes(chemin)` : la liste des ventes, chacune sous forme de dictionnaire avec les **bons types** : `quantite` en `int`, `prix_unitaire` en `float`, `date` et `produit` en texte. Les lignes vides sont ignorées. Un nom de produit peut contenir une virgule s'il est entre guillemets (`"pain, beurre"`).
- `chiffre_par_produit(chemin)` : le dictionnaire produit → somme des `quantite × prix_unitaire`, **arrondie à 2 décimales**.
- `exporter_bilan(chemin_csv, chemin_json)` : écrit dans `chemin_json` un bilan, et le **renvoie** aussi :
  - `"total"` : le chiffre d'affaires total, arrondi à 2 décimales (`0` s'il n'y a aucune vente) ;
  - `"par_produit"` : le dictionnaire de `chiffre_par_produit` ;
  - `"meilleur"` : le produit qui rapporte le plus (en cas d'égalité, le premier apparu dans le fichier), ou `None` s'il n'y a aucune vente.

  Le JSON est **lisible** : indenté de 2 espaces, accents écrits tels quels (`café`, pas `café`).

```python
lire_ventes("ventes.csv")[0]
# {'date': '2026-12-01', 'produit': 'café', 'quantite': 3, 'prix_unitaire': 1.5}

chiffre_par_produit("ventes.csv")
# {'café': 6.0, 'thé': 4.4, 'croissant': 4.4}

exporter_bilan("ventes.csv", "bilan.json")
# {'total': 14.8, 'par_produit': {'café': 6.0, 'thé': 4.4, 'croissant': 4.4}, 'meilleur': 'café'}
```
