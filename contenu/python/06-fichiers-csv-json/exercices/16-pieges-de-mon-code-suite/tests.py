import os
import tempfile

_NOTES = "Ben;10;15;20\nSophie;12;4\n\nLou\n"


def _avec_fichier(contenu, fonction, *arguments):
    with tempfile.TemporaryDirectory() as dossier:
        chemin = os.path.join(dossier, "donnees.txt")
        with open(chemin, "w", encoding="utf-8", newline="") as f:
            f.write(contenu)
        return fonction(chemin, *arguments)


def test_fin_normale():
    assert _avec_fichier("un\ndeux\ntrois\n", fin_du_fichier, 2) == "deux\ntrois\n", "les 2 dernières lignes"


def test_fin_zero():
    assert _avec_fichier("un\ndeux\n", fin_du_fichier, 0) == "", "0 ligne demandée : texte vide, pas tout le fichier"
    assert _avec_fichier("un\ndeux\n", fin_du_fichier, -1) == "", "un nombre négatif donne aussi un texte vide"


def test_fin_sans_retour_final():
    assert _avec_fichier("un\ndeux\ntrois", fin_du_fichier, 2) == "deux\ntrois\n", "la dernière ligne doit aussi finir par \\n"


def test_fin_fichier_court():
    assert _avec_fichier("seul", fin_du_fichier, 5) == "seul\n", "moins de lignes que n : on renvoie tout"


def test_moyennes_trois_notes():
    assert _avec_fichier("Ben;10;15;20\nJohn;3;2;8\n", moyennes) == {"Ben": 15.0, "John": 4.3}, "le cas normal"


def test_moyennes_exemple():
    assert _avec_fichier(_NOTES, moyennes) == {"Ben": 15.0, "Sophie": 8.0, "Lou": None}, "ligne vide sautée, nombre de notes libre, None sans note"


def test_moyennes_fichier_vide():
    assert _avec_fichier("", moyennes) == {}, "fichier vide : dictionnaire vide"


def test_moyenne_colonne_exemple():
    assert _avec_fichier(_NOTES, moyenne_colonne, 1) == 11.0, "10 et 12 : 11.0"
    assert _avec_fichier(_NOTES, moyenne_colonne, 3) == 20.0, "seul Ben a une troisième note"


def test_moyenne_colonne_absente():
    assert _avec_fichier(_NOTES, moyenne_colonne, 4) is None, "personne n'a de quatrième note : None"
    assert _avec_fichier("\n\n", moyenne_colonne, 1) is None, "aucun élève : None, sans division par zéro"
