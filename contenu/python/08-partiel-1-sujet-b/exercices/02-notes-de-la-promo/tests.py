def _promo():
    return [
        {"nom": "Lina", "groupe": "A", "notes": [14, 16, 12]},
        {"nom": "Tom", "groupe": "B", "notes": [9, 11]},
        {"nom": "Ada", "groupe": "A", "notes": [15, 13, 14]},
        {"nom": "Hugo", "groupe": "B", "notes": []},
        {"nom": "Zoé", "groupe": "C", "notes": [4, 18]},
    ]


def test_moyennes():
    assert moyennes(_promo()) == {"Lina": 14.0, "Tom": 10.0, "Ada": 14.0, "Hugo": 0.0, "Zoé": 11.0}, "moyenne de chacun, 0.0 pour Hugo qui n'a pas de note"
    assert moyennes([{"nom": "Kim", "groupe": "A", "notes": [10, 10, 11]}]) == {"Kim": 10.33}, "31 / 3 arrondi à 2 décimales"
    assert moyennes([]) == {}, "promo vide : dictionnaire vide"


def test_par_groupe():
    assert par_groupe(_promo()) == {"A": ["Ada", "Lina"], "B": ["Hugo", "Tom"], "C": ["Zoé"]}, "noms rangés par groupe, triés"
    assert par_groupe([]) == {}, "promo vide : dictionnaire vide"


def test_classement():
    attendu = ["1. Ada (14.00)", "2. Lina (14.00)", "3. Zoé (11.00)", "4. Tom (10.00)", "5. Hugo (0.00)"]
    assert classement(_promo()) == attendu, "de la meilleure moyenne à la moins bonne ; Ada avant Lina (même moyenne, ordre alphabétique)"


def test_promo_non_modifiee():
    promo = _promo()
    classement(promo)
    par_groupe(promo)
    assert promo == _promo(), "la promo reçue ne doit pas être modifiée (sorted, pas sort)"


def test_valides():
    assert valides(_promo()) == ["Lina", "Ada"], "toutes les notes >= 10, dans l'ordre de la promo"
    assert valides(_promo(), seuil=9) == ["Lina", "Tom", "Ada"], "avec un seuil de 9, Tom (9 et 11) valide aussi"


def test_valides_sans_note():
    assert "Hugo" not in valides(_promo(), seuil=0), "Hugo n'a aucune note : il ne valide pas (attention, all([]) vaut True)"


def test_en_alerte():
    assert en_alerte(_promo()) == {"Zoé"}, "seule Zoé a une note sous 5 (le 4)"
    assert en_alerte(_promo(), seuil=10) == {"Tom", "Zoé"}, "sous 10 : le 9 de Tom et le 4 de Zoé"
    assert en_alerte(_promo(), seuil=4) == set(), "strictement inférieur : le 4 de Zoé ne compte pas"
