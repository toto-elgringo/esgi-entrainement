def test_journaliser_resultats():
    @journaliser
    def addition(a, b=0):
        return a + b

    assert addition(1, 2) == 3, "la fonction décorée renvoie toujours son résultat"
    assert addition(3, b=4) == 7, "les arguments nommés sont transmis"
    assert addition.journal == ["addition(1, 2) -> 3", "addition(3, b=4) -> 7"], "une ligne par appel, arguments nommés en cle=valeur"


def test_journaliser_repr():
    @journaliser
    def saluer(nom):
        return "Salut " + nom

    saluer("Ada")
    assert saluer.journal == ["saluer('Ada') -> 'Salut Ada'"], "arguments et résultat écrits avec repr : les textes ont leurs guillemets"


def test_journaliser_sans_argument():
    @journaliser
    def rien():
        return None

    rien()
    assert rien.journal == ["rien() -> None"], "sans argument : des parenthèses vides"


def test_journaliser_exception():
    @journaliser
    def diviser(a, b):
        return a / b

    try:
        diviser(1, 0)
    except ZeroDivisionError:
        pass
    else:
        assert False, "l'exception doit être relancée, pas avalée"
    assert diviser.journal == ["diviser(1, 0) a levé ZeroDivisionError"], "l'échec est noté dans le journal"


def test_journaliser_separes():
    @journaliser
    def f(x):
        return x

    @journaliser
    def g(x):
        return x

    f(1)
    f(2)
    g(3)
    assert (len(f.journal), len(g.journal)) == (2, 1), "chaque fonction décorée a son propre journal"
    assert f.__name__ == "f", "le nom de la fonction est gardé (functools.wraps)"


def test_reessayer_reussit_apres_echecs():
    essais = []

    @reessayer(3)
    def connexion():
        essais.append(1)
        if len(essais) < 3:
            raise ConnectionError("serveur occupé")
        return "connecté"

    assert connexion() == "connecté", "le 3e essai réussit : son résultat est renvoyé"
    assert len(essais) == 3, "exactement 3 essais"


def test_reessayer_reussit_tout_de_suite():
    essais = []

    @reessayer(5)
    def calcul(x, y=1):
        essais.append(1)
        return x * y

    assert calcul(4, y=3) == 12, "les arguments sont transmis"
    assert len(essais) == 1, "un essai qui réussit n'est pas refait"


def test_reessayer_echec_final():
    essais = []

    @reessayer(2)
    def toujours_en_panne():
        essais.append(1)
        raise KeyError("panne")

    try:
        toujours_en_panne()
    except KeyError:
        pass
    else:
        assert False, "après 2 échecs, la dernière exception (KeyError) doit être relancée"
    assert len(essais) == 2, "2 essais au total, pas plus"


def test_reessayer_nom():
    @reessayer(1)
    def tache():
        return "ok"

    assert tache() == "ok", "fois=1 : un seul essai"
    assert tache.__name__ == "tache", "le nom de la fonction est gardé (functools.wraps)"
