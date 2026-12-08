import csv
import json


def lire_journal(chemin):
    pass


def extrait_numerote(chemin_journal, chemin_sortie, niveau):
    pass


def exporter_erreurs(chemin_journal, chemin_csv):
    pass


def resume_json(chemin_journal, chemin_json):
    pass


if __name__ == "__main__":
    with open("serveur.log", "w", encoding="utf-8") as f:
        f.write("2026-12-01 10:15:02 INFO Démarrage du serveur\n2026-12-01 10:17:05 ERROR Disque plein\nligne abîmée\n2026-12-01 10:21:13 ERROR Connexion perdue")
    print(lire_journal("serveur.log"))
    print(extrait_numerote("serveur.log", "erreurs.txt", "ERROR"))
    print(exporter_erreurs("serveur.log", "erreurs.csv"))
    print(resume_json("serveur.log", "resume.json"))
