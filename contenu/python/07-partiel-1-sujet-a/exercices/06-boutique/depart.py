class Produit:
    def __init__(self, nom, prix):
        self.nom = nom
        self.prix = prix


class ProduitSolde(Produit):
    pass


class Panier:
    def __init__(self):
        self.produits = []


if __name__ == "__main__":
    clavier = Produit("Clavier", 49.9)
    souris = ProduitSolde("Souris", 25, 20)
    panier = Panier().ajouter(clavier).ajouter(souris)
    print(souris)
    print(len(panier))
    print(panier.total())
