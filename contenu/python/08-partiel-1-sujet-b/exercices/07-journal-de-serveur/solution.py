import csv
import json

NIVEAUX = ("INFO", "WARNING", "ERROR")


def _analyser(ligne):
    morceaux = ligne.strip().split(maxsplit=3)
    if len(morceaux) == 4 and morceaux[2] in NIVEAUX:
        return tuple(morceaux)
    return None


def lire_journal(chemin):
    with open(chemin, encoding="utf-8") as f:
        return [entree for entree in map(_analyser, f) if entree is not None]


def extrait_numerote(chemin_journal, chemin_sortie, niveau):
    ecrites = 0
    with open(chemin_journal, encoding="utf-8") as entree, open(chemin_sortie, "w", encoding="utf-8") as sortie:
        for numero, ligne in enumerate(entree, start=1):
            analyse = _analyser(ligne)
            if analyse is not None and analyse[2] == niveau:
                texte = ligne.rstrip("\n")
                sortie.write(f"{numero}: {texte}\n")
                ecrites += 1
    return ecrites


def exporter_erreurs(chemin_journal, chemin_csv):
    erreurs = [(date, heure, message) for date, heure, niveau, message in lire_journal(chemin_journal) if niveau == "ERROR"]
    with open(chemin_csv, "w", encoding="utf-8", newline="") as f:
        ecrivain = csv.writer(f, delimiter=";")
        ecrivain.writerow(["date", "heure", "message"])
        ecrivain.writerows(erreurs)
    return len(erreurs)


def resume_json(chemin_journal, chemin_json):
    entrees = lire_journal(chemin_journal)
    niveaux = {niveau: 0 for niveau in NIVEAUX}
    for _, _, niveau, _ in entrees:
        niveaux[niveau] += 1
    erreurs = [f"{date} {heure}" for date, heure, niveau, _ in entrees if niveau == "ERROR"]
    resume = {
        "lignes": len(entrees),
        "niveaux": niveaux,
        "premiere_erreur": erreurs[0] if erreurs else None,
    }
    with open(chemin_json, "w", encoding="utf-8") as f:
        json.dump(resume, f, indent=2, ensure_ascii=False)
    return resume


if __name__ == "__main__":
    with open("serveur.log", "w", encoding="utf-8") as f:
        f.write("2026-12-01 10:15:02 INFO Démarrage du serveur\n2026-12-01 10:17:05 ERROR Disque plein\nligne abîmée\n2026-12-01 10:21:13 ERROR Connexion perdue")
    print(lire_journal("serveur.log"))
    print(extrait_numerote("serveur.log", "erreurs.txt", "ERROR"))
    print(exporter_erreurs("serveur.log", "erreurs.csv"))
    print(resume_json("serveur.log", "resume.json"))
