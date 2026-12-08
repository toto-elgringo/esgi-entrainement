Complète les trois fonctions. C'est à toi de choisir les **bons paramètres** (`*args`, `**kwargs`, valeurs par défaut).

**1. `fiche`** reçoit un nom, puis **autant de compétences que l'on veut**, puis des informations nommées (âge, ville…). Elle renvoie un texte : le nom, les compétences entre crochets séparées par `separateur` (par défaut `", "`), puis chaque information sous la forme ` cle=valeur`, **clés triées** par ordre alphabétique.

```python
fiche("Lina", "python", "sql", age=20, ville="Lyon")   # 'Lina [python, sql] age=20 ville=Lyon'
fiche("Tom")                                          # 'Tom []'
fiche("Ada", "c", "rust", separateur=" / ")           # 'Ada [c / rust]'
fiche("Kim", ville="Nice", age=19)                    # 'Kim [] age=19 ville=Nice'
```

**2. `ajouter_tache(tache, taches)`** ajoute `tache` à la fin de la liste `taches` et renvoie cette liste. Le paramètre `taches` est **facultatif** : sans lui, la tâche est mise dans une **nouvelle** liste vide. Le code de départ contient un piège classique : deux appels sans liste ne doivent **jamais** partager la même liste.

```python
ajouter_tache("courses")             # ['courses']
ajouter_tache("ménage")              # ['ménage']   (et pas ['courses', 'ménage'])
liste = ["sport"]
ajouter_tache("lecture", liste)      # ['sport', 'lecture'], et c'est bien l'objet liste
```

**3. `appliquer`** reçoit une fonction, puis **autant de valeurs que l'on veut**, puis des options nommées. Elle renvoie la liste des résultats de la fonction appelée sur chaque valeur, **avec les options transmises** à chaque appel.

```python
appliquer(round, 2.567, 3.14159, ndigits=2)                  # [2.57, 3.14]
appliquer(str.upper, "a", "b")                               # ['A', 'B']
appliquer(abs)                                               # []
appliquer(lambda x, facteur=1: x * facteur, 1, 2, facteur=10)  # [10, 20]
```
