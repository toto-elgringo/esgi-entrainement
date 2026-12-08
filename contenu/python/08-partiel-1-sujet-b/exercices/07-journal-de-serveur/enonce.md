Un serveur écrit son journal dans un fichier texte en **UTF-8**. Chaque ligne **valide** a la forme `date heure NIVEAU message`, où le niveau est `INFO`, `WARNING` ou `ERROR` et où le message (non vide) peut contenir des espaces. Les autres lignes (vides, abîmées, niveau inconnu, sans message) sont **ignorées**. La dernière ligne du fichier peut ne pas se terminer par un retour à la ligne.

```text
2026-12-01 10:15:02 INFO Démarrage du serveur
2026-12-01 10:16:40 WARNING Mémoire à 85 %
2026-12-01 10:17:05 ERROR Disque plein; écriture refusée
ligne abîmée

2026-12-01 10:20:00 DEBUG détail
2026-12-01 10:21:13 ERROR Connexion perdue
```

Écris quatre fonctions.

**1. `lire_journal(chemin)`** : la liste des lignes valides, chacune sous forme de tuple `(date, heure, niveau, message)`, sans espaces ni retour à la ligne autour du message.

```python
lire_journal("serveur.log")[0]   # ('2026-12-01', '10:15:02', 'INFO', 'Démarrage du serveur')
len(lire_journal("serveur.log")) # 4
```

**2. `extrait_numerote(chemin_journal, chemin_sortie, niveau)`** : écrit dans `chemin_sortie` les lignes valides du niveau demandé, **telles qu'elles sont dans le journal** (seul le retour à la ligne de fin est enlevé), chacune précédée de **son numéro de ligne dans le journal** (la première ligne du fichier est la ligne 1, et les lignes ignorées comptent aussi) puis de `": "`. **Chaque** ligne écrite se termine par un retour à la ligne. Renvoie le nombre de lignes écrites.

```python
extrait_numerote("serveur.log", "erreurs.txt", "ERROR")   # 2
```

Le fichier `erreurs.txt` contient alors :

```text
3: 2026-12-01 10:17:05 ERROR Disque plein; écriture refusée
7: 2026-12-01 10:21:13 ERROR Connexion perdue
```

**3. `exporter_erreurs(chemin_journal, chemin_csv)`** : écrit avec le module `csv` un fichier séparé par des `;`, avec la ligne de titres `date;heure;message` puis une ligne par erreur (`ERROR`). Renvoie le nombre d'erreurs. Un message qui contient un `;` doit rester lisible (le module `csv` s'en charge).

**4. `resume_json(chemin_journal, chemin_json)`** : écrit (indenté de 2 espaces, accents tels quels) et renvoie le résumé :

```python
resume_json("serveur.log", "resume.json")
# {'lignes': 4, 'niveaux': {'INFO': 1, 'WARNING': 1, 'ERROR': 2}, 'premiere_erreur': '2026-12-01 10:17:05'}
```

`lignes` compte les lignes valides, `niveaux` a toujours les trois niveaux (même à 0), `premiere_erreur` vaut `"date heure"` de la première erreur, ou `None` s'il n'y en a pas.
