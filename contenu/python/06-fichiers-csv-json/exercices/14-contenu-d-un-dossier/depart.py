import os


def separer(chemin):
    pass


def par_extension(chemin):
    pass


def plus_gros(chemin):
    pass


if __name__ == "__main__":
    os.makedirs("cours/td", exist_ok=True)
    os.makedirs("cours/images", exist_ok=True)
    for nom, taille in [("plan.txt", 40), ("photo.JPG", 900), ("carte.jpg", 300), ("LICENCE", 15)]:
        with open(os.path.join("cours", nom), "w", encoding="utf-8") as f:
            f.write("x" * taille)
    print(separer("cours"))
    print(par_extension("cours"))
    print(plus_gros("cours"))
