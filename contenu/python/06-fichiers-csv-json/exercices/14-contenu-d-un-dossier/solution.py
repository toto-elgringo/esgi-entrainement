import os


def separer(chemin):
    dossiers = []
    fichiers = []
    for nom in sorted(os.listdir(chemin)):
        if os.path.isdir(os.path.join(chemin, nom)):
            dossiers.append(nom)
        else:
            fichiers.append(nom)
    return dossiers, fichiers


def par_extension(chemin):
    groupes = {}
    _, fichiers = separer(chemin)
    for nom in fichiers:
        extension = os.path.splitext(nom)[1].lower()
        groupes.setdefault(extension, []).append(nom)
    return groupes


def plus_gros(chemin):
    meilleur = None
    taille_max = -1
    _, fichiers = separer(chemin)
    for nom in fichiers:
        taille = os.path.getsize(os.path.join(chemin, nom))
        if taille > taille_max:
            meilleur = nom
            taille_max = taille
    return meilleur


if __name__ == "__main__":
    os.makedirs("cours/td", exist_ok=True)
    os.makedirs("cours/images", exist_ok=True)
    for nom, taille in [("plan.txt", 40), ("photo.JPG", 900), ("carte.jpg", 300), ("LICENCE", 15)]:
        with open(os.path.join("cours", nom), "w", encoding="utf-8") as f:
            f.write("x" * taille)
    print(separer("cours"))
    print(par_extension("cours"))
    print(plus_gros("cours"))
