Une boucle `for ligne in f` coupe le fichier aux retours à la ligne. Mais certains fichiers tiennent sur **une seule ligne géante**, ou se découpent autrement. On lit alors morceau par morceau, avec `f.read(n)`.

Écris deux **générateurs** (avec `yield`). Ils reçoivent un fichier **déjà ouvert** en lecture, et non un chemin :

- `par_blocs(f, taille)` : fournit le contenu du fichier par blocs de `taille` caractères. Le dernier bloc peut être plus court ;
- `phrases(f)` : fournit les phrases une par une. Une phrase se termine par `.`, `!` ou `?` (gardé à la fin de la phrase), les blancs autour sont enlevés, et une fin de texte sans point compte aussi comme une phrase. Un morceau sans aucune lettre ni chiffre (par exemple le `!` de `?!`) est ignoré.

Avec un fichier qui contient `Il pleut. Tu viens ? Non` :

```python
with open("message.txt", encoding="utf-8") as f:
    print(list(par_blocs(f, 10)))   # ['Il pleut. ', 'Tu viens ?', ' Non']

with open("message.txt", encoding="utf-8") as f:
    print(list(phrases(f)))         # ['Il pleut.', 'Tu viens ?', 'Non']
```

> [!warning] Ne lis que le nécessaire
> Pas de `f.read()` sans nombre ni de `readlines()` : le but est de pouvoir traiter un fichier énorme. Demander **un seul** bloc de 3 caractères ne doit lire que 3 caractères.
