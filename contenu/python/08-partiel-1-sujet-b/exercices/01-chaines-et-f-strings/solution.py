def normaliser_nom(texte):
    return " ".join(mot.capitalize() for mot in texte.split())


def ligne_facture(article, quantite, prix):
    return f"{article[:12]:<12}{quantite:>4} x {prix:>7.2f} € = {quantite * prix:>8.2f} €"


def masquer_carte(numero):
    chiffres = numero.replace(" ", "")
    if len(chiffres) != 16 or not chiffres.isdigit():
        raise ValueError("numéro de carte invalide")
    masque = "*" * 12 + chiffres[-4:]
    return " ".join(masque[i:i + 4] for i in range(0, 16, 4))


def compter_categories(texte):
    resultat = {"lettres": 0, "chiffres": 0, "espaces": 0, "autres": 0}
    for caractere in texte:
        if caractere.isalpha():
            resultat["lettres"] += 1
        elif caractere.isdigit():
            resultat["chiffres"] += 1
        elif caractere.isspace():
            resultat["espaces"] += 1
        else:
            resultat["autres"] += 1
    return resultat


if __name__ == "__main__":
    print(normaliser_nom("  aDA   lovelace "))
    print(ligne_facture("Stylo", 3, 1.2))
    print(masquer_carte("1234 5678 9012 3456"))
    print(compter_categories("Né en 2004 !"))
