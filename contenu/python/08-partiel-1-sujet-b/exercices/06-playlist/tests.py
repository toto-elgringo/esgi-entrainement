def _leve(exception, action):
    try:
        action()
    except exception:
        return True
    return False


def _deux():
    return Morceau("Intro", "Nova", 185), Morceau("Outro", "Nova", 250)


def test_morceau_affichage():
    intro, _ = _deux()
    assert intro.duree == "3:05", "185 s = 3 min 05 (secondes sur 2 chiffres)"
    assert str(intro) == "Intro - Nova (3:05)", "str : titre - artiste (durée)"
    assert repr(intro) == "Morceau('Intro', 'Nova', 185)", "repr : Morceau('titre', 'artiste', secondes)"
    assert Morceau("Court", "X", 59).duree == "0:59", "moins d'une minute"
    assert Morceau("Long", "X", 600).duree == "10:00", "10 minutes pile"


def test_morceau_secondes_invalides():
    assert _leve(ValueError, lambda: Morceau("A", "B", 0)), "0 seconde : ValueError"
    assert _leve(ValueError, lambda: Morceau("A", "B", -3)), "durée négative : ValueError"
    assert _leve(ValueError, lambda: Morceau("A", "B", "200")), "un texte n'est pas un nombre de secondes : ValueError"


def test_morceau_modifier_secondes():
    intro, _ = _deux()
    intro.secondes = 61
    assert intro.duree == "1:01", "la durée suit la modification"

    def mettre_zero():
        intro.secondes = 0

    assert _leve(ValueError, mettre_zero), "modifier avec 0 doit lever une ValueError (setter)"
    assert intro.secondes == 61, "après l'erreur, l'ancienne valeur est gardée"


def test_morceau_duree_lecture_seule():
    intro, _ = _deux()

    def modifier():
        intro.duree = "1:00"

    assert _leve(AttributeError, modifier), "duree est en lecture seule (propriété sans setter)"


def test_morceau_comparaisons():
    intro, outro = _deux()
    assert intro == Morceau("Intro", "Nova", 999), "même titre et même artiste : égaux, quelle que soit la durée"
    assert not (intro == Morceau("Intro", "Autre", 185)), "artiste différent : pas égaux"
    assert intro < outro, "185 s < 250 s"
    assert sorted([outro, intro]) == [intro, outro], "sorted range du plus court au plus long"


def test_playlist_ajouter():
    intro, outro = _deux()
    p = Playlist("Soirée")
    assert p.ajouter(intro) is True, "premier ajout : True"
    assert p.ajouter(outro) is True, "deuxième morceau : True"
    assert p.ajouter(Morceau("Intro", "Nova", 100)) is False, "un morceau égal est déjà là : False"
    assert len(p) == 2, "2 morceaux dans la playlist"


def test_playlist_acces():
    intro, outro = _deux()
    p = Playlist("Soirée")
    p.ajouter(intro)
    p.ajouter(outro)
    assert p[0] == intro and p[-1] == outro, "accès par position, y compris négative"
    assert intro in p, "in marche"
    assert Morceau("Autre", "Nova", 10) not in p, "un morceau absent n'est pas dedans"
    assert [m.titre for m in p] == ["Intro", "Outro"], "on parcourt dans l'ordre d'ajout"


def test_playlist_duree_et_affichage():
    intro, outro = _deux()
    p = Playlist("Soirée")
    assert str(p) == "Soirée (0 morceaux, 0:00)", "playlist vide"
    p.ajouter(intro)
    p.ajouter(outro)
    assert p.duree_totale == 435, "185 + 250 = 435 secondes"
    assert str(p) == "Soirée (2 morceaux, 7:15)", "435 s = 7:15"

    def modifier():
        p.duree_totale = 0

    assert _leve(AttributeError, modifier), "duree_totale est en lecture seule"


def test_playlist_addition():
    intro, outro = _deux()
    a = Playlist("A")
    a.ajouter(intro)
    b = Playlist("B")
    b.ajouter(outro)
    b.ajouter(intro)
    c = a + b
    assert c.nom == "A + B", "le nom de la nouvelle playlist"
    assert [m.titre for m in c] == ["Intro", "Outro"], "les morceaux de A puis ceux de B, sans doublon"
    assert (len(a), len(b)) == (1, 2), "les playlists de départ ne changent pas"


def test_playlist_limitee():
    intro, outro = _deux()
    courte = PlaylistLimitee("Pause", 300)
    assert isinstance(courte, Playlist), "PlaylistLimitee hérite de Playlist"
    assert courte.ajouter(intro) is True, "185 s <= 300 s : ajouté"
    assert _leve(ValueError, lambda: courte.ajouter(outro)), "185 + 250 > 300 : ValueError"
    assert len(courte) == 1, "le morceau refusé n'est pas ajouté"
    assert courte.ajouter(Morceau("Fin", "Nova", 115)) is True, "185 + 115 = 300 : pile la limite, accepté"
    assert courte.ajouter(intro) is False, "déjà présent : False, même si la playlist est pleine"
    assert str(courte) == "Pause (2 morceaux, 5:00)", "str vient de Playlist"
