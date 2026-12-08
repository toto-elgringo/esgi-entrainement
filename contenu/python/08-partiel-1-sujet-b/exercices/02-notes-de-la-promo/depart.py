def moyennes(promo):
    pass


def par_groupe(promo):
    pass


def classement(promo):
    pass


def valides(promo, seuil=10):
    pass


def en_alerte(promo, seuil=5):
    pass


if __name__ == "__main__":
    promo = [
        {"nom": "Lina", "groupe": "A", "notes": [14, 16, 12]},
        {"nom": "Tom", "groupe": "B", "notes": [9, 11]},
        {"nom": "Ada", "groupe": "A", "notes": [15, 13, 14]},
        {"nom": "Hugo", "groupe": "B", "notes": []},
        {"nom": "Zoé", "groupe": "C", "notes": [4, 18]},
    ]
    print(moyennes(promo))
    print(par_groupe(promo))
    print(classement(promo))
    print(valides(promo))
    print(en_alerte(promo))
