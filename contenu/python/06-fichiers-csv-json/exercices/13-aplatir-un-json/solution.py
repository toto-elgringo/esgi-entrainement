def aplatir(donnees, prefixe=""):
    resultat = {}
    if isinstance(donnees, dict):
        for cle in sorted(donnees):
            nouveau = f"{prefixe}.{cle}" if prefixe else cle
            resultat.update(aplatir(donnees[cle], nouveau))
    elif isinstance(donnees, list):
        for i, element in enumerate(donnees):
            nouveau = f"{prefixe}.{i}" if prefixe else str(i)
            resultat.update(aplatir(element, nouveau))
    else:
        resultat[prefixe] = donnees
    return resultat


def lire_chemin(donnees, chemin):
    if chemin == "":
        return donnees
    position = donnees
    for morceau in chemin.split("."):
        if isinstance(position, list):
            position = position[int(morceau)]
        else:
            position = position[morceau]
    return position


if __name__ == "__main__":
    fiche = {"nom": "Kim", "notes": [12, 15], "adresse": {"ville": "Lyon", "gps": [45.7, 4.8]}}
    print(aplatir(fiche))
    print(aplatir([{"id": 7}, {"id": 9}]))
    print(lire_chemin(fiche, "adresse.gps.1"))
