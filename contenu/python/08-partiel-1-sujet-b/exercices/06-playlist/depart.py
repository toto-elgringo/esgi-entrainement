class Morceau:
    def __init__(self, titre, artiste, secondes):
        self.titre = titre
        self.artiste = artiste
        self.secondes = secondes


class Playlist:
    def __init__(self, nom):
        self.nom = nom
        self.morceaux = []


class PlaylistLimitee(Playlist):
    pass


if __name__ == "__main__":
    intro = Morceau("Intro", "Nova", 185)
    outro = Morceau("Outro", "Nova", 250)
    p = Playlist("Soirée")
    print(p.ajouter(intro), p.ajouter(outro), p.ajouter(intro))
    print(p)
