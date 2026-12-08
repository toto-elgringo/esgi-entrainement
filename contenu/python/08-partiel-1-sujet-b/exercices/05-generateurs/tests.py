import inspect
import itertools


def test_sont_des_generateurs():
    for fonction in (premiers, differences, sans_doublons_consecutifs):
        assert inspect.isgeneratorfunction(fonction), fonction.__name__ + " doit utiliser yield"


def test_premiers():
    assert list(itertools.islice(premiers(), 10)) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], "les 10 premiers nombres premiers"


def test_premiers_sans_fin():
    gen = premiers()
    for _ in range(100):
        dernier = next(gen)
    assert dernier == 541, "le 100e nombre premier est 541"


def test_differences():
    assert list(differences([1, 4, 9, 16])) == [3, 5, 7], "4 - 1, 9 - 4, 16 - 9"
    assert list(differences([10, 7, 7])) == [-3, 0], "les différences peuvent être négatives ou nulles"


def test_differences_courtes():
    assert list(differences([5])) == [], "un seul élément : aucune différence"
    assert list(differences([])) == [], "itérable vide : rien (et pas d'erreur)"


def test_differences_generateur():
    assert list(differences(i * i for i in range(5))) == [1, 3, 5, 7], "marche avec un générateur"
    lus = []

    def source():
        for i in range(100):
            lus.append(i)
            yield i

    gen = differences(source())
    assert next(gen) == 1, "première différence : 1 - 0"
    assert lus == [0, 1], "pour la première différence, seuls 2 éléments doivent avoir été lus"


def test_sans_doublons_consecutifs():
    assert list(sans_doublons_consecutifs("aaabccdaa")) == ["a", "b", "c", "d", "a"], "le « a » de la fin est gardé : il ne suit pas un autre « a » gardé"
    assert list(sans_doublons_consecutifs([1, 1, 2, 2, 1])) == [1, 2, 1], "les répétitions éloignées restent"
    assert list(sans_doublons_consecutifs([])) == [], "vide : rien"


def test_sans_doublons_none():
    assert list(sans_doublons_consecutifs([None, None, 0, 0])) == [None, 0], "None en premier est un vrai élément : il doit être fourni"
