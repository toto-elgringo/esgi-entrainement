Écris cinq fonctions pour analyser des textes. Un **mot** est un morceau de texte entre deux espaces, une fois les signes `. , ; : ! ?` remplacés par des espaces et le texte passé en minuscules.

- `nettoyer(texte)` : la liste des mots du texte, dans l'ordre ;
- `frequences(texte)` : le dictionnaire mot → nombre d'apparitions ;
- `plus_frequent(texte)` : le mot qui apparaît le plus souvent. En cas d'égalité, le **premier dans l'ordre alphabétique**. S'il n'y a aucun mot, renvoie `None` ;
- `mots_communs(texte1, texte2)` : la liste **triée** des mots présents dans les deux textes (chacun une seule fois) ;
- `mots_exclusifs(texte1, texte2)` : la liste **triée** des mots présents dans un seul des deux textes.

```python
nettoyer("Bonjour, le MONDE ! Le monde...")
# ['bonjour', 'le', 'monde', 'le', 'monde']

frequences("Le chat; le chien. LE chat !")
# {'le': 3, 'chat': 2, 'chien': 1}

plus_frequent("b a b a c")         # 'a' (a et b à égalité : a vient avant)
plus_frequent(" ?! ")              # None

mots_communs("Le chat dort.", "le chien dort !")      # ['dort', 'le']
mots_exclusifs("Le chat dort.", "le chien dort !")    # ['chat', 'chien']
```
