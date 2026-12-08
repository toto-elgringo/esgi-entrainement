def numeroter_texte(chemin):
    morceaux = []
    with open(chemin, encoding="utf-8") as f:
        for numero, ligne in enumerate(f, start=1):
            texte = ligne.rstrip("\n")
            morceaux.append(f"{numero}: {texte}\n")
    return "".join(morceaux)


def numeros_des_lignes(chemin, mot):
    with open(chemin, encoding="utf-8") as f:
        return [numero for numero, ligne in enumerate(f, start=1) if mot in ligne]


def recoder_en_utf8(source, cible, encodage):
    with open(source, encoding=encodage) as f:
        contenu = f.read()
    with open(cible, "w", encoding="utf-8") as f:
        return f.write(contenu)


if __name__ == "__main__":
    with open("animaux.txt", "w", encoding="utf-8") as f:
        f.write("chat\nchien\nchaton")
    print(numeroter_texte("animaux.txt"), end="")
    print("(fin du fichier)")
    print(numeros_des_lignes("animaux.txt", "chat"))
    with open("ancien.txt", "w", encoding="cp1252") as f:
        f.write("l'été à Noël\n")
    print(recoder_en_utf8("ancien.txt", "nouveau.txt", "cp1252"))
