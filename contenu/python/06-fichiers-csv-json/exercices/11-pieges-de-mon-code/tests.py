import os
import tempfile


def _avec_fichier(contenu, fonction, *arguments):
    with tempfile.TemporaryDirectory() as dossier:
        chemin = os.path.join(dossier, "texte.txt")
        with open(chemin, "w", encoding="utf-8", newline="") as f:
            f.write(contenu)
        return fonction(chemin, *arguments)


def _recoder(octets, encodage):
    with tempfile.TemporaryDirectory() as dossier:
        source = os.path.join(dossier, "ancien.txt")
        cible = os.path.join(dossier, "nouveau.txt")
        with open(source, "wb") as f:
            f.write(octets)
        ecrits = recoder_en_utf8(source, cible, encodage)
        with open(cible, "rb") as f:
            return ecrits, f.read().replace(b"\r\n", b"\n")


def test_numeroter_fichier_normal():
    obtenu = _avec_fichier("un\ndeux\n", numeroter_texte)
    assert obtenu == "1: un\n2: deux\n", "chaque ligne numérotée, chacune terminée par \\n"


def test_numeroter_sans_retour_final():
    obtenu = _avec_fichier("un\ndeux", numeroter_texte)
    assert obtenu == "1: un\n2: deux\n", "la dernière ligne n'a pas de \\n dans le fichier : il faut quand même en mettre un"


def test_numeroter_ligne_vide_et_espaces():
    obtenu = _avec_fichier("  a\n\nb  ", numeroter_texte)
    assert obtenu == "1:   a\n2: \n3: b  \n", "la ligne vide est numérotée et les espaces sont gardés"


def test_numeroter_fichier_vide():
    assert _avec_fichier("", numeroter_texte) == "", "un fichier vide donne une chaîne vide"


def test_numeros_commencent_a_un():
    obtenu = _avec_fichier("chat\nchien\nchaton", numeros_des_lignes, "chat")
    assert obtenu == [1, 3], "la première ligne porte le numéro 1, pas 0"


def test_numeros_aucune_ligne():
    obtenu = _avec_fichier("chien\nlapin\n", numeros_des_lignes, "chat")
    assert obtenu == [], "aucune ligne ne contient le mot : liste vide"


def test_recoder_cp1252():
    texte = "l'été à Noël : 10 €\n"
    ecrits, octets = _recoder(texte.encode("cp1252"), "cp1252")
    assert octets == texte.encode("utf-8"), "le fichier cible doit contenir le même texte, écrit en UTF-8"
    assert ecrits == len(texte), "la fonction renvoie le nombre de caractères écrits"


def test_recoder_latin1():
    texte = "Ça déménage\n"
    ecrits, octets = _recoder(texte.encode("latin-1"), "latin-1")
    assert octets == texte.encode("utf-8"), "l'encodage de la source est donné en paramètre : il faut l'utiliser"
    assert ecrits == 12, "12 caractères écrits, le \\n compris"
