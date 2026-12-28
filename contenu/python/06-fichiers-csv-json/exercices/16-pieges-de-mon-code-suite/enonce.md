Le code de départ rassemble des morceaux de mes exercices Schooding de décembre (dernières lignes, moyennes d'un CSV). Tous étaient notés 100 %, mais ils plantent ou se trompent dès que le fichier est un peu différent de l'exemple. Corrige les trois fonctions.

| Fonction | Renvoie |
|---|---|
| `fin_du_fichier(chemin, n)` | un seul texte : les `n` dernières lignes, **chacune** terminée par `"\n"`. Si `n` vaut 0 (ou moins) : `""` |
| `moyennes(chemin)` | le dictionnaire nom → moyenne arrondie à une décimale. Le nombre de notes peut changer d'un élève à l'autre. Un élève sans note : `None` |
| `moyenne_colonne(chemin, numero)` | la moyenne (une décimale) de la colonne `numero` (1 = première note). Les élèves qui n'ont pas cette note sont ignorés. Personne n'a cette note : `None` |

Le fichier de notes n'a pas d'en-tête, et il peut contenir des **lignes vides** (souvent la dernière) :

```text
Ben;10;15;20
Sophie;12;4

Lou
```

```python
moyennes("notes.csv")             # {'Ben': 15.0, 'Sophie': 8.0, 'Lou': None}
moyenne_colonne("notes.csv", 1)   # 11.0
moyenne_colonne("notes.csv", 3)   # 20.0
moyenne_colonne("notes.csv", 4)   # None
```

> [!tip] La bonne habitude
> Un exercice réussi à 100 % veut seulement dire que les tests **prévus** passent. Avant d'envoyer, essaie toujours : fichier vide, ligne vide, zéro, une seule valeur.
