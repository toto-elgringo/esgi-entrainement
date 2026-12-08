def _course():
    return ["Lina", "Tom", "Ada", "Hugo"], [12.4, 11.8, 12.4, 13.05]


def test_convertir_temps():
    assert convertir_temps(["12,5", " 11.8 ", "9"]) == [12.5, 11.8, 9.0], "virgule remplacée par un point, espaces acceptés, résultat en float"
    assert convertir_temps([]) == [], "liste vide : liste vide"


def test_ordre_arrivee():
    noms, temps = _course()
    assert ordre_arrivee(noms, temps) == ["Tom", "Ada", "Lina", "Hugo"], "du plus rapide au plus lent, Ada avant Lina (même temps, ordre alphabétique)"


def test_listes_non_modifiees():
    noms, temps = _course()
    ordre_arrivee(noms, temps)
    podium(noms, temps)
    assert (noms, temps) == (["Lina", "Tom", "Ada", "Hugo"], [12.4, 11.8, 12.4, 13.05]), "les listes reçues ne doivent pas être modifiées (sorted, pas sort)"


def test_podium():
    noms, temps = _course()
    assert podium(noms, temps) == ["1. Tom : 11.80 s", "2. Ada : 12.40 s", "3. Lina : 12.40 s"], "3 premiers, numérotés à partir de 1, temps avec 2 décimales"


def test_podium_court():
    assert podium(["Zoé"], [9.5]) == ["1. Zoé : 9.50 s"], "un seul coureur : un podium d'une ligne"
    assert podium([], []) == [], "aucun coureur : podium vide"


def test_sous_la_limite():
    noms, temps = _course()
    assert sous_la_limite(noms, temps, 12.4) == {"Lina": 12.4, "Tom": 11.8, "Ada": 12.4}, "la limite est comprise (<=)"
    assert sous_la_limite(noms, temps, 10) == {}, "personne sous 10 s"


def test_tous_qualifies():
    _, temps = _course()
    assert tous_qualifies(temps, 13.05) is True, "13.05 <= 13.05 : tout le monde est qualifié"
    assert tous_qualifies(temps, 13) is False, "Hugo (13.05) dépasse 13"
    assert tous_qualifies([], 10) is True, "all d'une liste vide vaut True"


def test_record_battu():
    _, temps = _course()
    assert record_battu(temps, 11.8) is False, "11.8 égale le record sans le battre"
    assert record_battu(temps, 11.9) is True, "11.8 < 11.9 : record battu"
    assert record_battu([], 10) is False, "any d'une liste vide vaut False"


def test_ecarts():
    _, temps = _course()
    assert ecarts(temps) == [0.6, 0.0, 0.6, 1.25], "écart avec 11.8, arrondi à 2 décimales, dans l'ordre des coureurs"
    assert ecarts([]) == [], "liste vide : pas d'écart (et pas d'erreur)"
