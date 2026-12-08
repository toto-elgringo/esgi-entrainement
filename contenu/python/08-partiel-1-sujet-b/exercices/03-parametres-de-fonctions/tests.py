def test_composer():
    nettoyer = composer(str.strip, str.upper)
    assert nettoyer("  ok ") == "OK", "strip puis upper"
    assert nettoyer("salut ") == "SALUT", "la fonction renvoyée peut servir plusieurs fois"


def test_composer_ordre():
    assert composer(lambda x: x + 1, lambda x: x * 2)(3) == 8, "de gauche à droite : (3 + 1) × 2 = 8, pas 3 × 2 + 1"
    assert composer(lambda x: x * 2, lambda x: x + 1)(3) == 7, "dans l'autre ordre : 3 × 2 + 1 = 7"


def test_composer_sans_fonction():
    assert composer()(5) == 5, "sans fonction : la valeur est rendue telle quelle"
    assert composer(abs)(-4) == 4, "une seule fonction"


def test_construire_url():
    assert construire_url("https://site.fr", "api", "users", page=2, tri="nom") == "https://site.fr/api/users?page=2&tri=nom", "chemin puis paramètres"


def test_construire_url_slashes():
    assert construire_url("https://site.fr/", "/docs/", "/v2") == "https://site.fr/docs/v2", "les / en trop sont enlevés"
    assert construire_url("https://site.fr/") == "https://site.fr", "sans morceau ni paramètre : la base sans / final"


def test_construire_url_parametres():
    assert construire_url("https://site.fr", q="python") == "https://site.fr?q=python", "paramètres sans chemin"
    assert construire_url("http://a.b", z=1, a=2) == "http://a.b?z=1&a=2", "les paramètres gardent l'ordre donné (pas de tri)"


def test_statistiques():
    assert statistiques(12, 8, 15) == (8, 15, 11.67), "35 / 3 arrondi à 2 décimales"
    assert statistiques(7) == (7, 7, 7.0), "une seule valeur"
    assert statistiques(*[3, 4]) == (3, 4, 3.5), "une liste déballée avec *"


def test_statistiques_arrondi():
    assert statistiques(1, 2, 2, arrondi=0) == (1, 2, 2.0), "5 / 3 arrondi à 0 décimale"
    assert statistiques(1, 2, 2, arrondi=3) == (1, 2, 1.667), "5 / 3 arrondi à 3 décimales"


def test_statistiques_vide():
    try:
        statistiques()
    except ValueError:
        pass
    else:
        assert False, "statistiques() sans valeur doit lever une ValueError"
