def nettoyer(texte):
    for signe in ".,;:!?":
        texte = texte.replace(signe, " ")
    return texte.lower().split()


def frequences(texte):
    compteur = {}
    for mot in nettoyer(texte):
        compteur[mot] = compteur.get(mot, 0) + 1
    return compteur


def plus_frequent(texte):
    compteur = frequences(texte)
    if not compteur:
        return None
    maximum = max(compteur.values())
    return min(mot for mot in compteur if compteur[mot] == maximum)


def mots_communs(texte1, texte2):
    return sorted(set(nettoyer(texte1)) & set(nettoyer(texte2)))


def mots_exclusifs(texte1, texte2):
    return sorted(set(nettoyer(texte1)) ^ set(nettoyer(texte2)))


if __name__ == "__main__":
    print(nettoyer("Bonjour, le MONDE ! Le monde..."))
    print(frequences("Le chat; le chien. LE chat !"))
    print(plus_frequent("b a b a c"))
    print(mots_communs("Le chat dort.", "le chien dort !"))
    print(mots_exclusifs("Le chat dort.", "le chien dort !"))
