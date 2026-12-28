Avec le module `os`, un script peut regarder ce qu'il y a dans un dossier. Écris trois fonctions qui regardent le contenu **direct** du dossier `chemin` (sans entrer dans ses sous-dossiers) :

- `separer(chemin)` : renvoie deux listes, les noms des **sous-dossiers** puis les noms des **fichiers**, chacune dans l'ordre alphabétique ;
- `par_extension(chemin)` : un dictionnaire « extension → liste des fichiers », chaque liste dans l'ordre alphabétique. L'extension est en minuscules avec son point (`".jpg"`), et vaut `""` pour un fichier qui n'en a pas. Les sous-dossiers sont ignorés ;
- `plus_gros(chemin)` : le nom du fichier le plus lourd (le premier par ordre alphabétique en cas d'égalité), ou `None` si le dossier ne contient aucun fichier.

Avec un dossier `cours` qui contient les dossiers `td` et `images`, et les fichiers `plan.txt` (40 octets), `photo.JPG` (900 octets), `carte.jpg` (300 octets) et `LICENCE` (15 octets) :

```python
separer("cours")
# (['images', 'td'], ['LICENCE', 'carte.jpg', 'photo.JPG', 'plan.txt'])

par_extension("cours")
# {'': ['LICENCE'], '.jpg': ['carte.jpg', 'photo.JPG'], '.txt': ['plan.txt']}

plus_gros("cours")
# 'photo.JPG'
```

(L'ordre alphabétique de Python met les majuscules avant les minuscules : `LICENCE` passe avant `carte.jpg`.)

> [!warning] Un nom n'est pas un chemin
> `os.listdir("cours")` donne `"plan.txt"`, pas `"cours/plan.txt"`. Il faut recoller le dossier et le nom avant de poser une question sur le fichier.
