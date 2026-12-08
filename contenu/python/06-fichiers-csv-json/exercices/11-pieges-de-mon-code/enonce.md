Le code de départ reprend la façon dont j'ai écrit les deux premiers exercices de fichiers sur Schooding. Il a l'air juste, et il passe sur les fichiers « gentils », mais il se trompe dans trois cas. Corrige les trois fonctions.

| Fonction | Renvoie | Exemple |
|---|---|---|
| `numeroter_texte(chemin)` | une seule chaîne : chaque ligne précédée de son numéro et de `": "`, et **chaque** ligne terminée par `"\n"` | fichier `"un\ndeux"` → `"1: un\n2: deux\n"` |
| `numeros_des_lignes(chemin, mot)` | la liste des numéros (à partir de 1) des lignes qui contiennent `mot` | fichier `"chat\nchien\nchaton\n"`, mot `"chat"` → `[1, 3]` |
| `recoder_en_utf8(source, cible, encodage)` | lit `source`, écrit dans `encodage`, et réécrit le même texte dans `cible` en **UTF-8** ; renvoie le nombre de caractères écrits | un vieux fichier Windows (`"cp1252"`) qui contient `l'été` → `cible` contient `l'été` en UTF-8, et la fonction renvoie `5` |

> [!warning] Le piège de la dernière ligne
> La dernière ligne d'un fichier n'a pas toujours de `"\n"`. Si on recopie chaque ligne telle quelle, la dernière reste collée à ce qui suit.

> [!info] Pourquoi `recoder_en_utf8`
> Sans `encoding=`, `open` choisit un encodage qui dépend de l'ordinateur. Le même script lit bien un fichier chez toi et plante (ou affiche `Ã©`) chez un autre. Ici, l'encodage du fichier source est donné : à toi de l'utiliser.
