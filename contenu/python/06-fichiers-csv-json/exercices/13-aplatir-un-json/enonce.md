Un JSON peut contenir des dictionnaires dans des listes dans des dictionnaires… Pour le parcourir sans connaître sa forme, on utilise une fonction **récursive** qui transporte le chemin déjà parcouru (le **préfixe**).

Le code de départ reprend la façon dont j'ai écrit l'exercice « Affichage plat d'un JSON » sur Schooding. Il a été noté 100 %, mais il se trompe quand le JSON est **directement une liste**.

1. **Corrige `aplatir(donnees)`** : elle renvoie un dictionnaire « chemin → valeur simple ». Les morceaux du chemin sont séparés par des points, un élément de liste est repéré par son indice, et les clés de chaque dictionnaire sont parcourues dans l'ordre alphabétique. Une liste ou un dictionnaire vide ne donne rien.
2. **Écris `lire_chemin(donnees, chemin)`**, qui fait l'inverse : elle renvoie ce qui se trouve au bout du chemin. Le chemin existe toujours, et `""` désigne les données entières.

```python
fiche = {"nom": "Kim", "notes": [12, 15], "adresse": {"ville": "Lyon", "gps": [45.7, 4.8]}}

aplatir(fiche)
# {'adresse.gps.0': 45.7, 'adresse.gps.1': 4.8, 'adresse.ville': 'Lyon',
#  'nom': 'Kim', 'notes.0': 12, 'notes.1': 15}

aplatir([{"id": 7}, {"id": 9}])
# {'0.id': 7, '1.id': 9}

lire_chemin(fiche, "adresse.gps.1")   # 4.8
lire_chemin(fiche, "notes")           # [12, 15]
```

> [!info] Les clés
> Les clés d'un JSON sont toujours des textes, même `"2026"`. Dans cet exercice, elles ne contiennent jamais de point.
