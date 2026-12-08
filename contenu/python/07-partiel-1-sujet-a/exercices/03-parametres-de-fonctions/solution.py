def fiche(nom, *competences, separateur=", ", **infos):
    texte = f"{nom} [{separateur.join(competences)}]"
    for cle in sorted(infos):
        texte += f" {cle}={infos[cle]}"
    return texte


def ajouter_tache(tache, taches=None):
    if taches is None:
        taches = []
    taches.append(tache)
    return taches


def appliquer(fonction, *valeurs, **options):
    return [fonction(valeur, **options) for valeur in valeurs]


if __name__ == "__main__":
    print(fiche("Lina", "python", "sql", age=20, ville="Lyon"))
    print(ajouter_tache("courses"))
    print(ajouter_tache("ménage"))
    print(appliquer(round, 2.567, 3.14159, ndigits=2))
