def composer(*fonctions):
    def composee(valeur):
        for fonction in fonctions:
            valeur = fonction(valeur)
        return valeur
    return composee


def construire_url(base, *chemins, **parametres):
    url = "/".join([base.rstrip("/")] + [chemin.strip("/") for chemin in chemins])
    if parametres:
        url += "?" + "&".join(f"{cle}={valeur}" for cle, valeur in parametres.items())
    return url


def statistiques(*valeurs, arrondi=2):
    if not valeurs:
        raise ValueError("aucune valeur")
    return min(valeurs), max(valeurs), round(sum(valeurs) / len(valeurs), arrondi)


if __name__ == "__main__":
    print(composer(str.strip, str.upper)("  ok "))
    print(construire_url("https://site.fr", "api", "users", page=2, tri="nom"))
    print(statistiques(12, 8, 15))
