class Produit:
    def __init__(self, nom, prix):
        self.nom = nom
        self.prix = prix

    @property
    def prix(self):
        return self._prix

    @prix.setter
    def prix(self, valeur):
        if valeur < 0:
            raise ValueError("le prix ne peut pas être négatif")
        self._prix = valeur

    def prix_final(self):
        return self.prix

    def __str__(self):
        return f"{self.nom} : {self.prix_final():.2f} €"

    def __repr__(self):
        return f"Produit({self.nom!r}, {self.prix!r})"

    def __eq__(self, autre):
        return isinstance(autre, Produit) and self.nom == autre.nom and self.prix_final() == autre.prix_final()


class ProduitSolde(Produit):
    def __init__(self, nom, prix, remise):
        super().__init__(nom, prix)
        if not 0 <= remise <= 100:
            raise ValueError("la remise doit être entre 0 et 100")
        self.remise = remise

    def prix_final(self):
        return round(self.prix * (1 - self.remise / 100), 2)

    def __str__(self):
        return f"{super().__str__()} (-{self.remise} %)"


class Panier:
    def __init__(self):
        self.produits = []

    def ajouter(self, produit):
        self.produits.append(produit)
        return self

    def __len__(self):
        return len(self.produits)

    def __iter__(self):
        return iter(self.produits)

    def total(self):
        return round(sum(produit.prix_final() for produit in self.produits), 2)

    def __add__(self, autre):
        nouveau = Panier()
        nouveau.produits = self.produits + autre.produits
        return nouveau


if __name__ == "__main__":
    clavier = Produit("Clavier", 49.9)
    souris = ProduitSolde("Souris", 25, 20)
    panier = Panier().ajouter(clavier).ajouter(souris)
    print(souris)
    print(len(panier))
    print(panier.total())
