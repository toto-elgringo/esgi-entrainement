def par_blocs(f, taille):
    pass


def phrases(f):
    pass


if __name__ == "__main__":
    with open("message.txt", "w", encoding="utf-8") as f:
        f.write("Il pleut. Tu viens ? Non")
    with open("message.txt", encoding="utf-8") as f:
        print(par_blocs(f, 10))
    with open("message.txt", encoding="utf-8") as f:
        print(phrases(f))
