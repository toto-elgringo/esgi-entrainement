def test_nettoyer():
    assert nettoyer("Bonjour, le MONDE ! Le monde...") == ["bonjour", "le", "monde", "le", "monde"], "ponctuation retirée, tout en minuscules, l'ordre est gardé"
    assert nettoyer("fin.début") == ["fin", "début"], "un point colle deux mots : il devient une espace et les sépare"


def test_nettoyer_vide():
    assert nettoyer("") == [], "texte vide : aucun mot"
    assert nettoyer("  !? ;  ") == [], "seulement de la ponctuation et des espaces : aucun mot (pas de mot vide)"


def test_frequences():
    assert frequences("Le chat; le chien. LE chat !") == {"le": 3, "chat": 2, "chien": 1}, "« Le », « le » et « LE » sont le même mot"
    assert frequences("") == {}, "texte vide : dictionnaire vide"


def test_plus_frequent():
    assert plus_frequent("un deux deux trois") == "deux", "« deux » apparaît 2 fois"
    assert plus_frequent("b a b a c") == "a", "a et b à égalité (2 fois) : on garde le premier dans l'ordre alphabétique"
    assert plus_frequent("Zèbre zèbre, ours ours ane") == "ours", "égalité entre zèbre et ours : ours vient avant"


def test_plus_frequent_sans_mot():
    assert plus_frequent(" ?! ") is None, "aucun mot : la fonction renvoie None"


def test_mots_communs():
    assert mots_communs("Le chat dort.", "le chien dort !") == ["dort", "le"], "liste triée des mots présents dans les deux textes"
    assert mots_communs("a a a b", "a") == ["a"], "chaque mot une seule fois"
    assert mots_communs("", "a b") == [], "un texte vide n'a aucun mot en commun"


def test_mots_exclusifs():
    assert mots_exclusifs("Le chat dort.", "le chien dort !") == ["chat", "chien"], "mots présents dans un seul des deux textes, triés"
    assert mots_exclusifs("x y", "Y X") == [], "mêmes mots (à la casse près) : rien d'exclusif"
