def fin_du_fichier(chemin, n):
    with open(chemin, encoding="utf-8") as f:
        lignes = f.readlines()
    texte = ""
    for ligne in lignes[-n:]:
        texte += ligne
    return texte


def moyennes(chemin):
    resultat = {}
    with open(chemin, encoding="utf-8") as f:
        for ligne in f:
            donnees = ligne.strip().split(";")
            nom = donnees[0]
            maths = float(donnees[1])
            physique = float(donnees[2])
            histoire = float(donnees[3])
            resultat[nom] = round((maths + physique + histoire) / 3, 1)
    return resultat


def moyenne_colonne(chemin, numero):
    valeurs = []
    with open(chemin, encoding="utf-8") as f:
        for ligne in f:
            donnees = ligne.strip().split(";")
            valeurs.append(float(donnees[numero]))
    return round(sum(valeurs) / len(valeurs), 1)


if __name__ == "__main__":
    with open("notes.csv", "w", encoding="utf-8") as f:
        f.write("Ben;10;15;20\nSophie;12;4\n\nLou\n")
    print(repr(fin_du_fichier("notes.csv", 0)))
    print(moyennes("notes.csv"))
    print(moyenne_colonne("notes.csv", 3))
