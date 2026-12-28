_FICHE = {"nom": "Kim", "notes": [12, 15], "adresse": {"ville": "Lyon", "gps": [45.7, 4.8]}}


def test_aplatir_exemple():
    attendu = {"adresse.gps.0": 45.7, "adresse.gps.1": 4.8, "adresse.ville": "Lyon", "nom": "Kim", "notes.0": 12, "notes.1": 15}
    assert aplatir(_FICHE) == attendu, "une entrée par valeur simple, avec tout son chemin"


def test_aplatir_ordre():
    assert list(aplatir({"b": 1, "a": {"d": 2, "c": 3}})) == ["a.c", "a.d", "b"], "clés dans l'ordre alphabétique, à chaque étage"


def test_aplatir_liste_a_la_racine():
    assert aplatir([10, 20]) == {"0": 10, "1": 20}, "le JSON est une liste : la clé est \"0\", pas \".0\""
    assert aplatir([{"id": 7}, {"id": 9}]) == {"0.id": 7, "1.id": 9}, "une liste de dictionnaires, sans point devant"


def test_aplatir_listes_dans_des_listes():
    assert aplatir([[1, 2], [[3]]]) == {"0.0": 1, "0.1": 2, "1.0.0": 3}, "chaque étage ajoute son indice"


def test_aplatir_valeurs_speciales():
    assert aplatir({"ok": True, "rien": None, "zero": 0, "texte": ""}) == {"ok": True, "rien": None, "texte": "", "zero": 0}, "None, 0 et le texte vide sont des valeurs comme les autres"


def test_aplatir_vides():
    assert aplatir({"amis": [], "infos": {}, "age": 20}) == {"age": 20}, "une liste ou un dictionnaire vide ne donne rien"


def test_lire_chemin_exemple():
    assert lire_chemin(_FICHE, "adresse.gps.1") == 4.8, "dictionnaire, dictionnaire, puis liste"
    assert lire_chemin(_FICHE, "notes") == [12, 15], "le chemin peut s'arrêter sur une liste entière"
    assert lire_chemin(_FICHE, "nom") == "Kim", "un seul morceau"


def test_lire_chemin_racine():
    assert lire_chemin(_FICHE, "") == _FICHE, "le chemin vide désigne les données entières"
    assert lire_chemin([{"id": 7}, {"id": 9}], "1.id") == 9, "la racine peut être une liste"


def test_lire_chemin_cle_en_chiffres():
    assert lire_chemin({"2026": {"0": "janvier"}}, "2026.0") == "janvier", "dans un dictionnaire, \"2026\" et \"0\" sont des textes, pas des indices"


def test_aller_retour():
    donnees = {"a": [1, {"b": [2, 3]}], "c": {"d": "x"}}
    for chemin, valeur in aplatir(donnees).items():
        assert lire_chemin(donnees, chemin) == valeur, "lire_chemin doit retrouver chaque valeur d'aplatir"
