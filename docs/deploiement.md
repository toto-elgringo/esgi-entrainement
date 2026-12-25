# Déploiement

`npm run deployer`, depuis `main`, dossier propre :

1. compare le commit local et `origin/main` : s’ils diffèrent, le déploiement est refusé ;
2. lance `npm run test:rapide` ;
3. envoie les supports déclarés dans les `chapitre.json` absents ou différents (comparés par empreinte) ;
4. installe exactement ce commit sur le serveur, lance `scripts/hermes/installer.sh`, puis vérifie que l’adresse répond.

- Réglages dans `scripts/deployer.json`, dont `adresse`, l’adresse du site. Si elle change, adapter aussi `ESGI_ADRESSES` et `ESGI_CHEMIN` dans le service (un test le vérifie).
- Service `scripts/hermes/esgi-entrainement.service` : port 3000 derrière le serveur web, synchros coupées, programmes enfermés par bwrap (dossier personnel caché, pas de réseau), limites de mémoire, de processus et de taille de fichier.
- Avec `ESGI_CHEMIN`, le jeton de session n’est envoyé qu’à ce dossier du site et seulement en HTTPS.
