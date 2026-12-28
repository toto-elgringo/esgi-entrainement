def fin_du_fichier(chemin, n):
    if n <= 0:
        return ""
    with open(chemin, encoding="utf-8") as f:
        lignes = f.readlines()
    return "".join(ligne.rstrip("\n") + "\n" for ligne in lignes[-n:])


def lire_notes(chemin):
    eleves = []
    with open(chemin, encoding="utf-8") as f:
        for ligne in f:
            if not ligne.strip():
                continue
            nom, *notes = ligne.strip().split(";")
            eleves.append((nom, [float(note) for note in notes]))
    return eleves


def moyenne(valeurs):
    if not valeurs:
        return None
    return round(sum(valeurs) / len(valeurs), 1)


def moyennes(chemin):
    return {nom: moyenne(notes) for nom, notes in lire_notes(chemin)}


def moyenne_colonne(chemin, numero):
    return moyenne([notes[numero - 1] for _, notes in lire_notes(chemin) if len(notes) >= numero])


if __name__ == "__main__":
    with open("notes.csv", "w", encoding="utf-8") as f:
        f.write("Ben;10;15;20\nSophie;12;4\n\nLou\n")
    print(repr(fin_du_fichier("notes.csv", 0)))
    print(moyennes("notes.csv"))
    print(moyenne_colonne("notes.csv", 3))
