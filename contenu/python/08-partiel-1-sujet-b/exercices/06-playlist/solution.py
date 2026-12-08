class Morceau:
    def __init__(self, titre, artiste, secondes):
        self.titre = titre
        self.artiste = artiste
        self.secondes = secondes

    @property
    def secondes(self):
        return self._secondes

    @secondes.setter
    def secondes(self, valeur):
        if not isinstance(valeur, int) or valeur <= 0:
            raise ValueError("la durée doit être un nombre entier de secondes positif")
        self._secondes = valeur

    @property
    def duree(self):
        return f"{self.secondes // 60}:{self.secondes % 60:02d}"

    def __str__(self):
        return f"{self.titre} - {self.artiste} ({self.duree})"

    def __repr__(self):
        return f"Morceau({self.titre!r}, {self.artiste!r}, {self.secondes})"

    def __eq__(self, autre):
        return isinstance(autre, Morceau) and self.titre == autre.titre and self.artiste == autre.artiste

    def __lt__(self, autre):
        return self.secondes < autre.secondes


class Playlist:
    def __init__(self, nom):
        self.nom = nom
        self.morceaux = []

    def ajouter(self, morceau):
        if morceau in self.morceaux:
            return False
        self.morceaux.append(morceau)
        return True

    @property
    def duree_totale(self):
        return sum(morceau.secondes for morceau in self.morceaux)

    def __len__(self):
        return len(self.morceaux)

    def __iter__(self):
        return iter(self.morceaux)

    def __getitem__(self, index):
        return self.morceaux[index]

    def __contains__(self, morceau):
        return morceau in self.morceaux

    def __str__(self):
        total = self.duree_totale
        return f"{self.nom} ({len(self)} morceaux, {total // 60}:{total % 60:02d})"

    def __add__(self, autre):
        resultat = Playlist(f"{self.nom} + {autre.nom}")
        for morceau in self.morceaux + autre.morceaux:
            resultat.ajouter(morceau)
        return resultat


class PlaylistLimitee(Playlist):
    def __init__(self, nom, duree_max):
        super().__init__(nom)
        self.duree_max = duree_max

    def ajouter(self, morceau):
        if morceau not in self and self.duree_totale + morceau.secondes > self.duree_max:
            raise ValueError("durée maximale dépassée")
        return super().ajouter(morceau)


if __name__ == "__main__":
    intro = Morceau("Intro", "Nova", 185)
    outro = Morceau("Outro", "Nova", 250)
    p = Playlist("Soirée")
    print(p.ajouter(intro), p.ajouter(outro), p.ajouter(intro))
    print(p)
