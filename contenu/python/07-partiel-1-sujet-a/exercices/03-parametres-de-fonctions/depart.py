def fiche(nom):
    pass


def ajouter_tache(tache, taches=[]):
    taches.append(tache)
    return taches


def appliquer(fonction):
    pass


if __name__ == "__main__":
    print(fiche("Lina", "python", "sql", age=20, ville="Lyon"))
    print(ajouter_tache("courses"))
    print(ajouter_tache("ménage"))
    print(appliquer(round, 2.567, 3.14159, ndigits=2))
