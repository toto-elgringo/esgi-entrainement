def numeroter_texte(chemin):
    with open(chemin, encoding="utf-8") as f:
        lignes = f.readlines()
        nombre = len(lignes)
        texte = ""
        for i in range(nombre):
            texte += f"{i + 1}: {lignes[i]}"
    return texte


def numeros_des_lignes(chemin, mot):
    numeros = []
    with open(chemin, encoding="utf-8") as f:
        for numero, ligne in enumerate(f):
            if mot in ligne:
                numeros.append(numero)
    return numeros


def recoder_en_utf8(source, cible, encodage):
    with open(source) as f:
        contenu = f.read()
    with open(cible, "w") as f:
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
