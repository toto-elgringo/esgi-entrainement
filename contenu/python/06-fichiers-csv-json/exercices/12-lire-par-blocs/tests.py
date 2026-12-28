import inspect
import io


def test_sont_des_generateurs():
    for fonction in (par_blocs, phrases):
        assert inspect.isgeneratorfunction(fonction), fonction.__name__ + " doit utiliser yield"


def test_par_blocs_exemple():
    obtenu = list(par_blocs(io.StringIO("Il pleut. Tu viens ? Non"), 10))
    assert obtenu == ["Il pleut. ", "Tu viens ?", " Non"], "des blocs de 10 caractères, le dernier plus court"


def test_par_blocs_taille_exacte():
    assert list(par_blocs(io.StringIO("abcdef"), 3)) == ["abc", "def"], "6 caractères par 3 : deux blocs, pas de bloc vide à la fin"


def test_par_blocs_retours_a_la_ligne():
    assert list(par_blocs(io.StringIO("a\n\nb"), 1)) == ["a", "\n", "\n", "b"], "un retour à la ligne est un caractère comme un autre : ce n'est pas la fin"


def test_fichier_vide():
    assert list(par_blocs(io.StringIO(""), 4)) == [], "fichier vide : aucun bloc"
    assert list(phrases(io.StringIO(""))) == [], "fichier vide : aucune phrase"
    assert list(phrases(io.StringIO("  \n "))) == [], "seulement des blancs : aucune phrase"


def test_ne_lit_que_le_necessaire():
    f = io.StringIO("abcdefghij")
    assert next(par_blocs(f, 3)) == "abc", "le premier bloc"
    assert f.tell() == 3, "demander un seul bloc de 3 caractères ne doit en lire que 3"


def test_phrases_exemple():
    obtenu = list(phrases(io.StringIO("Il pleut. Tu viens ? Non")))
    assert obtenu == ["Il pleut.", "Tu viens ?", "Non"], "la fin sans point compte aussi"


def test_phrases_ponctuation_double():
    obtenu = list(phrases(io.StringIO("Vraiment ?! Oui...\nBon.")))
    assert obtenu == ["Vraiment ?", "Oui.", "Bon."], "un morceau fait seulement de ponctuation est ignoré"


def test_phrases_sur_deux_lignes():
    obtenu = list(phrases(io.StringIO("Le chat\ndort. Chut !\n")))
    assert obtenu == ["Le chat\ndort.", "Chut !"], "une phrase peut continuer sur la ligne suivante"


def test_phrases_ne_lit_que_le_necessaire():
    f = io.StringIO("Un. Deux. Trois.")
    assert next(phrases(f)) == "Un.", "la première phrase"
    assert f.tell() == 3, "pour la première phrase, on s'arrête juste après son point"
