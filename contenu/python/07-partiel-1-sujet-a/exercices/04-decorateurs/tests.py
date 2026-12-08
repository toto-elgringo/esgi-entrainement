def test_memoriser_resultats():
    calculs = []

    @memoriser
    def carre(x):
        calculs.append(x)
        return x * x

    assert carre(3) == 9, "carre(3) renvoie 9"
    assert carre(3) == 9, "deuxième appel : toujours 9"
    assert carre(4) == 16, "carre(4) renvoie 16"
    assert calculs == [3, 4], "carre(3) ne doit être vraiment calculé qu'une fois"
    assert len(carre.cache) == 2, "le cache contient 2 résultats (pour 3 et pour 4)"


def test_memoriser_parametres_nommes():
    calculs = []

    @memoriser
    def puissance(x, n=2):
        calculs.append((x, n))
        return x ** n

    assert puissance(2, n=3) == 8, "2 puissance 3"
    assert puissance(2, n=3) == 8, "même appel : même résultat"
    assert puissance(2) == 4, "puissance(2) n'est pas le même appel que puissance(2, n=3)"
    assert calculs == [(2, 3), (2, 2)], "chaque appel différent est calculé une fois, les paramètres nommés comptent dans la clé"


def test_memoriser_recursif():
    calculs = []

    @memoriser
    def fib(n):
        calculs.append(n)
        return n if n < 2 else fib(n - 1) + fib(n - 2)

    assert fib(25) == 75025, "fib(25) vaut 75025"
    assert len(calculs) == 26, "chaque fib(k), de 0 à 25, est calculé une seule fois"


def test_memoriser_caches_separes():
    @memoriser
    def double(x):
        return 2 * x

    @memoriser
    def triple(x):
        return 3 * x

    assert (double(5), triple(5)) == (10, 15), "chaque fonction a son propre cache"


def test_memoriser_nom():
    @memoriser
    def carre(x):
        """Renvoie le carré."""
        return x * x

    assert carre.__name__ == "carre", "le nom de la fonction est gardé (functools.wraps)"
    assert carre.__doc__ == "Renvoie le carré.", "la documentation est gardée (functools.wraps)"


def test_bornes():
    @bornes(0, 20)
    def note_finale(note, bonus=0):
        return note + bonus

    assert note_finale(15) == 15, "15 est dans [0, 20] : inchangé"
    assert note_finale(18, bonus=4) == 20, "22 est ramené à 20"
    assert note_finale(-2) == 0, "-2 est ramené à 0"
    assert note_finale(20) == 20, "20 est la borne : inchangé"


def test_bornes_independantes():
    @bornes(1, 5)
    def identite(x):
        return x

    @bornes(10, 10)
    def toujours_dix(x):
        return x

    assert identite(9) == 5, "bornes(1, 5) : 9 devient 5"
    assert toujours_dix(3) == 10, "bornes(10, 10) : tout devient 10"


def test_bornes_invalides():
    try:
        bornes(5, 1)
    except ValueError:
        pass
    else:
        assert False, "bornes(5, 1) doit lever une ValueError dès la décoration"


def test_bornes_nom():
    @bornes(0, 1)
    def proba(x):
        """Une probabilité."""
        return x

    assert proba.__name__ == "proba", "le nom de la fonction est gardé (functools.wraps)"
    assert proba.__doc__ == "Une probabilité.", "la documentation est gardée"
