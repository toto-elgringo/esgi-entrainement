import os


def arborescence(chemin, profondeur=0):
    devant = "| " * (profondeur - 1) + "+ " if profondeur > 0 else ""
    lignes = []
    for nom in sorted(os.listdir(chemin)):
        complet = os.path.join(chemin, nom)
        lignes.append(devant + nom)
        if os.path.isdir(complet):
            lignes.extend(arborescence(complet, profondeur + 1))
    return lignes


def chercher(chemin, extension):
    trouves = []
    for nom in os.listdir(chemin):
        complet = os.path.join(chemin, nom)
        if os.path.isdir(complet):
            trouves.extend(nom + "/" + suite for suite in chercher(complet, extension))
        elif nom.endswith(extension):
            trouves.append(nom)
    return sorted(trouves)


if __name__ == "__main__":
    os.makedirs("site/css/base/couleurs", exist_ok=True)
    for nom in ["site/index.html", "site/css/base/page.css", "site/css/base/couleurs/sombre.css"]:
        with open(nom, "w", encoding="utf-8") as f:
            f.write("\n")
    print("\n".join(arborescence("site")))
    print(chercher("site", ".css"))
