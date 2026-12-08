import csv
import json
import os
import tempfile

_JOURNAL = (
    "2026-12-01 10:15:02 INFO Démarrage du serveur\n"
    "2026-12-01 10:16:40 WARNING Mémoire à 85 %\n"
    "2026-12-01 10:17:05 ERROR Disque plein; écriture refusée\n"
    "ligne abîmée\n"
    "\n"
    "2026-12-01 10:20:00 DEBUG détail\n"
    "2026-12-01 10:21:13 ERROR Connexion perdue"
)


def _ecrire(chemin, contenu):
    with open(chemin, "w", encoding="utf-8") as f:
        f.write(contenu)


def _lire(chemin):
    with open(chemin, encoding="utf-8") as f:
        return f.read()


def _avec_journal(contenu, action):
    with tempfile.TemporaryDirectory() as dossier:
        journal = os.path.join(dossier, "serveur.log")
        _ecrire(journal, contenu)
        sortie = os.path.join(dossier, "sortie")
        renvoye = action(journal, sortie)
        texte = _lire(sortie) if os.path.exists(sortie) else None
        return renvoye, texte


def test_lire_journal():
    entrees, _ = _avec_journal(_JOURNAL, lambda journal, _: lire_journal(journal))
    assert entrees == [
        ("2026-12-01", "10:15:02", "INFO", "Démarrage du serveur"),
        ("2026-12-01", "10:16:40", "WARNING", "Mémoire à 85 %"),
        ("2026-12-01", "10:17:05", "ERROR", "Disque plein; écriture refusée"),
        ("2026-12-01", "10:21:13", "ERROR", "Connexion perdue"),
    ], "4 lignes valides : la ligne abîmée, la ligne vide et le niveau DEBUG sont ignorés"


def test_lire_journal_lignes_invalides():
    contenu = "2026-12-01 10:22:00 INFO\n   2026-12-02 08:00:00 INFO  Relance   \n"
    entrees, _ = _avec_journal(contenu, lambda journal, _: lire_journal(journal))
    assert entrees == [("2026-12-02", "08:00:00", "INFO", "Relance")], "une ligne sans message est ignorée ; espaces autour retirés"


def test_extrait_numerote():
    renvoye, texte = _avec_journal(_JOURNAL, lambda journal, sortie: extrait_numerote(journal, sortie, "ERROR"))
    assert texte == "3: 2026-12-01 10:17:05 ERROR Disque plein; écriture refusée\n7: 2026-12-01 10:21:13 ERROR Connexion perdue\n", "vrai numéro de ligne (lignes ignorées comprises), « : », la ligne telle quelle, et un \\n après chaque ligne, même la dernière"
    assert renvoye == 2, "2 lignes écrites"


def test_extrait_numerote_premiere_ligne():
    renvoye, texte = _avec_journal(_JOURNAL, lambda journal, sortie: extrait_numerote(journal, sortie, "INFO"))
    assert texte == "1: 2026-12-01 10:15:02 INFO Démarrage du serveur\n", "la numérotation commence à 1, pas à 0"
    assert renvoye == 1, "1 ligne écrite"


def test_extrait_numerote_espaces_gardes():
    contenu = "2026-12-01 09:00:00 WARNING  Chauffe   \n"
    _, texte = _avec_journal(contenu, lambda journal, sortie: extrait_numerote(journal, sortie, "WARNING"))
    assert texte == "1: 2026-12-01 09:00:00 WARNING  Chauffe   \n", "seul le retour à la ligne est enlevé : les espaces de la ligne restent"


def test_extrait_numerote_rien():
    renvoye, texte = _avec_journal("ligne abîmée\n", lambda journal, sortie: extrait_numerote(journal, sortie, "ERROR"))
    assert renvoye == 0, "aucune ligne du niveau demandé : 0"
    assert texte == "", "le fichier de sortie est créé, mais vide"


def test_exporter_erreurs():
    def action(journal, sortie):
        nombre = exporter_erreurs(journal, sortie)
        with open(sortie, encoding="utf-8", newline="") as f:
            return nombre, list(csv.reader(f, delimiter=";"))

    (nombre, lignes), _ = _avec_journal(_JOURNAL, action)
    assert nombre == 2, "2 erreurs"
    assert lignes == [
        ["date", "heure", "message"],
        ["2026-12-01", "10:17:05", "Disque plein; écriture refusée"],
        ["2026-12-01", "10:21:13", "Connexion perdue"],
    ], "titres puis une ligne par erreur ; le « ; » du message est protégé par le module csv"


def test_resume_json():
    resume, texte = _avec_journal(_JOURNAL, resume_json)
    attendu = {"lignes": 4, "niveaux": {"INFO": 1, "WARNING": 1, "ERROR": 2}, "premiere_erreur": "2026-12-01 10:17:05"}
    assert resume == attendu, "le résumé renvoyé"
    assert json.loads(texte) == attendu, "le fichier contient le même résumé"
    assert '\n  "lignes"' in texte, "le JSON est indenté de 2 espaces"


def test_resume_json_sans_erreur():
    resume, texte = _avec_journal("2026-12-01 10:15:02 INFO Démarrage à froid", resume_json)
    assert resume == {"lignes": 1, "niveaux": {"INFO": 1, "WARNING": 0, "ERROR": 0}, "premiere_erreur": None}, "les trois niveaux sont toujours là ; pas d'erreur : None"
    assert '"premiere_erreur": null' in texte, "None s'écrit null dans le JSON"
