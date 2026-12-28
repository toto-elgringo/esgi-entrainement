import os
import tempfile


def _avec_dossier(fonction, dossiers, fichiers):
    with tempfile.TemporaryDirectory() as racine:
        for nom in dossiers:
            os.makedirs(os.path.join(racine, nom))
        for nom, taille in fichiers.items():
            with open(os.path.join(racine, nom), "wb") as f:
                f.write(b"x" * taille)
        return fonction(racine)


_DOSSIERS = ["td", "images"]
_FICHIERS = {"plan.txt": 40, "photo.JPG": 900, "carte.jpg": 300, "LICENCE": 15}


def test_separer_exemple():
    dossiers, fichiers = _avec_dossier(separer, _DOSSIERS, _FICHIERS)
    assert dossiers == ["images", "td"], "les sous-dossiers, dans l'ordre alphabétique (pense à os.path.join)"
    assert fichiers == ["LICENCE", "carte.jpg", "photo.JPG", "plan.txt"], "les fichiers, dans l'ordre alphabétique"


def test_separer_dossier_vide():
    assert tuple(_avec_dossier(separer, [], {})) == ([], []), "dossier vide : deux listes vides"


def test_separer_contenu_direct():
    dossiers, fichiers = _avec_dossier(separer, ["a", os.path.join("a", "b")], {os.path.join("a", "cache.txt"): 5, "vu.txt": 5})
    assert dossiers == ["a"], "on n'entre pas dans les sous-dossiers"
    assert fichiers == ["vu.txt"], "on n'entre pas dans les sous-dossiers"


def test_separer_nom_trompeur():
    dossiers, fichiers = _avec_dossier(separer, ["photos.jpg"], {"sans_extension": 1})
    assert dossiers == ["photos.jpg"], "un dossier peut avoir un point dans son nom : demande à os.path.isdir, pas au nom"
    assert fichiers == ["sans_extension"], "un fichier peut ne pas avoir d'extension"


def test_par_extension_exemple():
    obtenu = _avec_dossier(par_extension, _DOSSIERS, _FICHIERS)
    assert obtenu == {"": ["LICENCE"], ".jpg": ["carte.jpg", "photo.JPG"], ".txt": ["plan.txt"]}, ".JPG et .jpg vont ensemble, les dossiers sont ignorés"


def test_par_extension_plusieurs_points():
    obtenu = _avec_dossier(par_extension, [], {"sauvegarde.tar.gz": 1, "notes.v2.txt": 1})
    assert obtenu == {".gz": ["sauvegarde.tar.gz"], ".txt": ["notes.v2.txt"]}, "l'extension commence au dernier point"


def test_plus_gros_exemple():
    assert _avec_dossier(plus_gros, _DOSSIERS, _FICHIERS) == "photo.JPG", "le fichier de 900 octets"


def test_plus_gros_egalite():
    assert _avec_dossier(plus_gros, [], {"b.txt": 10, "a.txt": 10, "c.txt": 3}) == "a.txt", "à égalité, le premier par ordre alphabétique"


def test_plus_gros_sans_fichier():
    assert _avec_dossier(plus_gros, ["seul"], {}) is None, "aucun fichier : None"


def test_plus_gros_fichier_vide():
    assert _avec_dossier(plus_gros, [], {"vide.txt": 0}) == "vide.txt", "un fichier de 0 octet est quand même un fichier"
