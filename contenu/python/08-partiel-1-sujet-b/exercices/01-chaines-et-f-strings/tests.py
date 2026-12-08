def test_normaliser_nom():
    assert normaliser_nom("  aDA   lovelace ") == "Ada Lovelace", "espaces en trop enlevés, majuscule au début de chaque mot"
    assert normaliser_nom("émile ZOLA") == "Émile Zola", "marche aussi avec les accents"
    assert normaliser_nom("tom") == "Tom", "un seul mot"


def test_normaliser_nom_vide():
    assert normaliser_nom("") == "", "texte vide : texte vide"
    assert normaliser_nom("    ") == "", "seulement des espaces : texte vide"


def test_ligne_facture():
    assert ligne_facture("Stylo", 3, 1.2) == "Stylo          3 x    1.20 € =     3.60 €", "article sur 12, quantité sur 4, prix sur 7 et total sur 8, avec 2 décimales"


def test_ligne_facture_article_long():
    assert ligne_facture("Cahier grand format", 12, 3.75) == "Cahier grand  12 x    3.75 € =    45.00 €", "un nom trop long est coupé à 12 caractères"


def test_ligne_facture_grands_nombres():
    assert ligne_facture("Clé USB", 150, 12.5) == "Clé USB      150 x   12.50 € =  1875.00 €", "les colonnes restent alignées"


def test_masquer_carte():
    assert masquer_carte("1234 5678 9012 3456") == "**** **** **** 3456", "12 étoiles puis les 4 derniers chiffres, par groupes de 4"
    assert masquer_carte("1234567890123456") == "**** **** **** 3456", "les espaces sont facultatifs"
    assert masquer_carte(" 0000 1111 2222 9876 ") == "**** **** **** 9876", "espaces autour acceptés"


def test_masquer_carte_invalide():
    for numero in ("1234 5678", "1234 5678 9012 34567", "1234 5678 9012 345a", ""):
        try:
            masquer_carte(numero)
        except ValueError:
            pass
        else:
            assert False, "masquer_carte(" + repr(numero) + ") doit lever une ValueError"


def test_compter_categories():
    assert compter_categories("Né en 2004 !") == {"lettres": 4, "chiffres": 4, "espaces": 3, "autres": 1}, "N, é, e, n sont des lettres ; « ! » est un autre caractère"


def test_compter_categories_vide():
    assert compter_categories("") == {"lettres": 0, "chiffres": 0, "espaces": 0, "autres": 0}, "les quatre clés sont toujours présentes, même à 0"
    assert compter_categories("a\tb\n") == {"lettres": 2, "chiffres": 0, "espaces": 2, "autres": 0}, "tabulation et retour à la ligne comptent comme des espaces"
