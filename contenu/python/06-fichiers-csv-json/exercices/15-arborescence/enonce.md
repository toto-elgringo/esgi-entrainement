Le code de départ reprend ma solution de l'exercice « Parcours récursif de répertoires » de Schooding. Elle a été notée 100 %, mais les tests n'allaient pas assez **profond** : à partir du 4e étage, le dessin est faux.

1. **Corrige `arborescence(chemin)`** : elle renvoie la **liste** des lignes du dessin. À chaque étage, les éléments sont dans l'ordre alphabétique (dossiers et fichiers mélangés) et le contenu d'un dossier vient juste après lui. Tu peux changer les paramètres facultatifs.

| Étage | Devant le nom |
|---|---|
| 1 (contenu direct) | rien |
| 2 | `+ ` |
| 3 | `\| + ` |
| 4 | `\| \| + ` |
| 5 | `\| \| \| + ` |

2. **Écris `chercher(chemin, extension)`** : la liste triée des fichiers qui se terminent par `extension`, à n'importe quelle profondeur. Chaque fichier est donné par son chemin **à partir de** `chemin`, avec des `/`.

Pour ce dossier `site` :

```text
css
+ base
| + couleurs
| | + sombre.css
| + page.css
index.html
```

```python
arborescence("site")
# ['css', '+ base', '| + couleurs', '| | + sombre.css', '| + page.css', 'index.html']

chercher("site", ".css")
# ['css/base/couleurs/sombre.css', 'css/base/page.css']
```
