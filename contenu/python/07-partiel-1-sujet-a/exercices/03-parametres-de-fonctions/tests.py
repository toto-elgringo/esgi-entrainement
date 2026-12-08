def test_fiche_complete():
    assert fiche("Lina", "python", "sql", age=20, ville="Lyon") == "Lina [python, sql] age=20 ville=Lyon", "compétences entre crochets, puis les informations"


def test_fiche_minimale():
    assert fiche("Tom") == "Tom []", "sans compétence ni information : des crochets vides"


def test_fiche_separateur():
    assert fiche("Ada", "c", "rust", separateur=" / ") == "Ada [c / rust]", "le séparateur se donne par son nom"
    assert fiche("Ada", "c") == "Ada [c]", "une seule compétence : pas de séparateur"


def test_fiche_cles_triees():
    assert fiche("Kim", ville="Nice", age=19) == "Kim [] age=19 ville=Nice", "les clés sont triées : age avant ville"


def test_ajouter_tache_sans_liste():
    assert ajouter_tache("courses") == ["courses"], "sans liste : une nouvelle liste"
    assert ajouter_tache("ménage") == ["ménage"], "deuxième appel sans liste : une nouvelle liste, sans « courses » (piège de la liste par défaut)"


def test_ajouter_tache_avec_liste():
    liste = ["sport"]
    resultat = ajouter_tache("lecture", liste)
    assert resultat == ["sport", "lecture"], "la tâche est ajoutée à la fin de la liste donnée"
    assert resultat is liste, "c'est la liste reçue qui est modifiée et renvoyée, pas une copie"


def test_appliquer_avec_options():
    assert appliquer(round, 2.567, 3.14159, ndigits=2) == [2.57, 3.14], "l'option ndigits=2 est transmise à chaque appel de round"
    assert appliquer(lambda x, facteur=1: x * facteur, 1, 2, facteur=10) == [10, 20], "l'option facteur est transmise"


def test_appliquer_simple():
    assert appliquer(str.upper, "a", "b") == ["A", "B"], "sans option"
    assert appliquer(abs) == [], "sans valeur : liste vide"
