def _leve_value_error(action):
    try:
        action()
    except ValueError:
        return True
    return False


def test_produit_affichage():
    clavier = Produit("Clavier", 49.9)
    assert str(clavier) == "Clavier : 49.90 €", "str affiche le prix avec 2 décimales"
    assert repr(clavier) == "Produit('Clavier', 49.9)", "repr affiche Produit('nom', prix)"
    assert clavier.prix_final() == 49.9, "sans remise, le prix final est le prix"


def test_produit_prix_negatif_a_la_creation():
    assert _leve_value_error(lambda: Produit("X", -1)), "Produit('X', -1) doit lever une ValueError"
    assert Produit("Gratuit", 0).prix == 0, "un prix nul est accepté"


def test_produit_modifier_prix():
    clavier = Produit("Clavier", 49.9)
    clavier.prix = 45
    assert str(clavier) == "Clavier : 45.00 €", "le nouveau prix est pris en compte"

    def mettre_negatif():
        clavier.prix = -5

    assert _leve_value_error(mettre_negatif), "un prix négatif doit lever une ValueError (propriété avec setter)"
    assert clavier.prix == 45, "après l'erreur, l'ancien prix est gardé"


def test_produit_egalite():
    assert Produit("A", 10) == Produit("A", 10), "même nom, même prix : égaux"
    assert not (Produit("A", 10) == Produit("A", 11)), "prix différents : pas égaux"
    assert not (Produit("A", 10) == Produit("B", 10)), "noms différents : pas égaux"
    assert not (Produit("A", 10) == "A"), "un produit n'est pas égal à un texte"


def test_produit_solde():
    souris = ProduitSolde("Souris", 25, 20)
    assert isinstance(souris, Produit), "ProduitSolde hérite de Produit"
    assert souris.prix_final() == 20.0, "25 € avec 20 % de remise : 20 €"
    assert souris.prix == 25, "le prix de base reste 25"
    assert str(souris) == "Souris : 20.00 € (-20 %)", "str ajoute la remise"


def test_produit_solde_arrondi():
    assert ProduitSolde("Câble", 19.99, 15).prix_final() == 16.99, "19.99 × 0.85 = 16.9915, arrondi à 16.99"
    assert ProduitSolde("Câble", 19.99, 15) == Produit("Câble", 16.99), "l'égalité compare les prix finaux"


def test_produit_solde_invalide():
    assert _leve_value_error(lambda: ProduitSolde("A", 10, 120)), "une remise de 120 % lève une ValueError"
    assert _leve_value_error(lambda: ProduitSolde("A", 10, -5)), "une remise négative lève une ValueError"
    assert _leve_value_error(lambda: ProduitSolde("A", -10, 10)), "un prix négatif est refusé aussi pour un produit soldé"


def test_panier():
    clavier = Produit("Clavier", 49.9)
    souris = ProduitSolde("Souris", 25, 20)
    panier = Panier()
    assert panier.ajouter(clavier) is panier, "ajouter renvoie le panier lui-même"
    panier.ajouter(souris)
    assert len(panier) == 2, "2 produits dans le panier"
    assert list(panier) == [clavier, souris], "on parcourt les produits dans l'ordre d'ajout"
    assert panier.total() == 69.9, "49.9 + 20.0 (prix final de la souris)"


def test_panier_vide():
    assert len(Panier()) == 0, "un panier neuf est vide"
    assert Panier().total() == 0, "le total d'un panier vide vaut 0"


def test_panier_addition():
    a = Panier().ajouter(Produit("A", 1))
    b = Panier().ajouter(Produit("B", 2)).ajouter(Produit("C", 3.5))
    c = a + b
    assert len(c) == 3, "le nouveau panier contient les 3 produits"
    assert c.total() == 6.5, "1 + 2 + 3.5"
    assert (len(a), len(b)) == (1, 2), "les paniers de départ ne changent pas"
    c.ajouter(Produit("D", 4))
    assert len(a) == 1, "ajouter au nouveau panier ne touche pas aux anciens"
