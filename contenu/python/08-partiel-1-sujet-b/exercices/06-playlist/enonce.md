Écris trois classes pour gérer des playlists.

**1. `Morceau(titre, artiste, secondes)`**

| Élément | Rôle |
|---|---|
| attributs `titre`, `artiste` | textes |
| propriété `secondes` | lecture et écriture ; doit être un `int` **strictement positif**, sinon `ValueError` (à la création comme lors d'une modification) |
| propriété `duree` | lecture seule : `"3:05"` pour 185 secondes (minutes, `:`, secondes sur **2 chiffres**) |
| `__str__` | `"Intro - Nova (3:05)"` |
| `__repr__` | `"Morceau('Intro', 'Nova', 185)"` |
| `__eq__` | deux morceaux sont égaux s'ils ont le même titre **et** le même artiste (la durée ne compte pas) |
| `__lt__` | un morceau est « plus petit » qu'un autre s'il est plus **court** (pour que `sorted` les range du plus court au plus long) |

**2. `Playlist(nom)`**

- `ajouter(morceau)` : ajoute le morceau à la fin et renvoie `True`, sauf s'il y est **déjà** (au sens de `==`) : rien n'est ajouté et la méthode renvoie `False` ;
- `len(p)`, `morceau in p`, `p[0]`, `p[-1]`, et `for m in p:` marchent ;
- propriété `duree_totale` (lecture seule) : la somme des secondes ;
- `str(p)` : `"Soirée (2 morceaux, 7:15)"` ;
- `p1 + p2` : une **nouvelle** playlist nommée `"nom1 + nom2"`, avec les morceaux de `p1` puis ceux de `p2`, **sans doublon**.

**3. `PlaylistLimitee(nom, duree_max)`** hérite de `Playlist`. Sa méthode `ajouter` fait comme celle de `Playlist`, mais lève une `ValueError` (sans rien ajouter) si le nouveau morceau ferait **dépasser** `duree_max` secondes au total. Un morceau déjà présent renvoie `False` comme d'habitude.

```python
intro = Morceau("Intro", "Nova", 185)
outro = Morceau("Outro", "Nova", 250)
p = Playlist("Soirée")
p.ajouter(intro)      # True
p.ajouter(outro)      # True
p.ajouter(intro)      # False
print(p)              # Soirée (2 morceaux, 7:15)

courte = PlaylistLimitee("Pause", 300)
courte.ajouter(intro)     # True
courte.ajouter(outro)     # ValueError : 185 + 250 > 300
```
