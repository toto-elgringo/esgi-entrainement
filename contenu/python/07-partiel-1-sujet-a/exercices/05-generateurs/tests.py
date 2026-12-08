import inspect


def test_sont_des_generateurs():
    for fonction in (compte_a_rebours, par_paquets, alterner):
        assert inspect.isgeneratorfunction(fonction), fonction.__name__ + " doit utiliser yield"


def test_compte_a_rebours():
    assert list(compte_a_rebours(3)) == [3, 2, 1, 0], "de 3 à 0 compris"
    assert list(compte_a_rebours(0)) == [0], "compte_a_rebours(0) fournit seulement 0"
    assert list(compte_a_rebours(-1)) == [], "départ négatif : rien"


def test_compte_a_rebours_pas():
    assert list(compte_a_rebours(10, 3)) == [10, 7, 4, 1], "de 3 en 3, on s'arrête avant de passer sous 0"
    assert list(compte_a_rebours(6, 2)) == [6, 4, 2, 0], "0 est encore fourni"
    assert list(compte_a_rebours(2, pas=5)) == [2], "pas plus grand que le départ : une seule valeur"


def test_par_paquets():
    assert list(par_paquets(range(7), 3)) == [[0, 1, 2], [3, 4, 5], [6]], "le dernier paquet est plus petit"
    assert list(par_paquets("abcd", 2)) == [["a", "b"], ["c", "d"]], "pas de paquet vide à la fin quand ça tombe juste"
    assert list(par_paquets([], 2)) == [], "itérable vide : aucun paquet"
    assert list(par_paquets([1, 2], 5)) == [[1, 2]], "moins d'éléments que la taille : un seul paquet"


def test_par_paquets_au_fur_et_a_mesure():
    lus = []

    def source():
        for i in range(100):
            lus.append(i)
            yield i

    paquets = par_paquets(source(), 3)
    assert next(paquets) == [0, 1, 2], "premier paquet"
    assert lus == [0, 1, 2], "pour le premier paquet, seuls 3 éléments doivent avoir été lus"


def test_par_paquets_listes_distinctes():
    paquets = list(par_paquets(range(4), 2))
    paquets[0].append("x")
    assert paquets[1] == [2, 3], "chaque paquet est une liste différente"


def test_alterner():
    assert list(alterner([1, 2, 3], "ab")) == [1, "a", 2, "b", 3], "on alterne, puis on finit le plus long"
    assert list(alterner("x", "yz")) == ["x", "y", "z"], "le second est plus long"
    assert list(alterner([], [1, 2])) == [1, 2], "premier vide"
    assert list(alterner([], "")) == [], "deux vides : rien"


def test_alterner_none_et_generateurs():
    assert list(alterner([None, 0], [False])) == [None, False, 0], "None, 0 et False sont de vraies valeurs à fournir"
    assert list(alterner((i for i in range(3)), iter([10]))) == [0, 10, 1, 2], "marche avec des générateurs"
