def par_blocs(f, taille):
    while True:
        bloc = f.read(taille)
        if bloc == "":
            break
        yield bloc


def phrases(f):
    phrase = ""
    while True:
        caractere = f.read(1)
        if caractere == "":
            break
        phrase += caractere
        if caractere in ".!?":
            if phrase.strip(" \n.!?"):
                yield phrase.strip()
            phrase = ""
    if phrase.strip():
        yield phrase.strip()


if __name__ == "__main__":
    with open("message.txt", "w", encoding="utf-8") as f:
        f.write("Il pleut. Tu viens ? Non")
    with open("message.txt", encoding="utf-8") as f:
        print(list(par_blocs(f, 10)))
    with open("message.txt", encoding="utf-8") as f:
        print(list(phrases(f)))
