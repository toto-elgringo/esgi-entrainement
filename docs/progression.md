# Progression

## Dans le navigateur

`js/stockage.js`, clé `esgi-entrainement` du `localStorage` : exercices réussis, scores et parties de quiz, saisies, codes, affichages, chronos, notes perso des quiz du jour. Écritures regroupées (300 ms, immédiates pour une réussite ou un score), relues avant chaque écriture pour ne pas écraser un autre onglet. « Enregistré » s’affiche après l’écriture réelle.

Le navigateur range ces données **par adresse, port compris** : `localhost:3000` et `localhost:3001` ont chacun leur progression. Pour passer de l’une à l’autre : « Tout exporter », puis « Tout importer ». Un fichier importé est contrôlé valeur par valeur.

« Remettre à zéro » garde les notes perso (`PARTIES_GARDEES_A_ZERO`).

## Sur le serveur (`ESGI_PROGRESSION`)

- `serveur/progression.js` garde un fichier JSON. Règles de fusion partagées avec la page (`js/fusion-progression.js`) : un exercice réussi et le meilleur score sont gardés, le reste suit la dernière modification, une remise à zéro n’est jamais annulée. Une date future est ramenée à l’heure du serveur.
- `js/synchro-progression.js` envoie les changements (tout de suite pour une réussite, sinon après 2 s) et les garde en attente s’ils ne passent pas. À l’ouverture et au retour sur la page, il demande « quelque chose a changé depuis `modifieLe` ? ».

## Copies de secours

- Une copie par jour dans `sauvegardes/`, à côté du fichier, faite avant la première modification du jour (14 gardées).
- Fichier illisible : il est renommé `….abime-<date>`, la dernière copie lisible est reprise et le champ `reprise` note la période perdue. Chaque navigateur qui avait vu cette période renvoie alors son contenu.
- Fichier disparu : chaque navigateur renvoie tout son contenu au lieu de l’effacer.
