import os


def arborescence(chemin, prefixe=""):
    lignes = []
    for nom in sorted(os.listdir(chemin)):
        complet = os.path.join(chemin, nom)
        lignes.append(prefixe + nom)
        if os.path.isdir(complet):
            if prefixe == "":
                nouveau_prefixe = "+ "
            elif prefixe == "+ ":
                nouveau_prefixe = "| + "
            else:
                nouveau_prefixe = "+ "
            lignes.extend(arborescence(complet, nouveau_prefixe))
    return lignes


def chercher(chemin, extension):
    pass


if __name__ == "__main__":
    os.makedirs("site/css/base/couleurs", exist_ok=True)
    for nom in ["site/index.html", "site/css/base/page.css", "site/css/base/couleurs/sombre.css"]:
        with open(nom, "w", encoding="utf-8") as f:
            f.write("\n")
    print("\n".join(arborescence("site")))
    print(chercher("site", ".css"))
