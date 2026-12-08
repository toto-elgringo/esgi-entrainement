def convertir_temps(textes):
    return [float(texte.replace(",", ".")) for texte in textes]


def _trier(noms, temps):
    return sorted(zip(noms, temps), key=lambda couple: (couple[1], couple[0]))


def ordre_arrivee(noms, temps):
    return [nom for nom, _ in _trier(noms, temps)]


def podium(noms, temps):
    return [f"{rang}. {nom} : {t:.2f} s" for rang, (nom, t) in enumerate(_trier(noms, temps)[:3], start=1)]


def sous_la_limite(noms, temps, limite):
    return {nom: t for nom, t in zip(noms, temps) if t <= limite}


def tous_qualifies(temps, limite):
    return all(t <= limite for t in temps)


def record_battu(temps, record):
    return any(t < record for t in temps)


def ecarts(temps):
    if not temps:
        return []
    meilleur = min(temps)
    return [round(t - meilleur, 2) for t in temps]


if __name__ == "__main__":
    noms = ["Lina", "Tom", "Ada", "Hugo"]
    temps = [12.4, 11.8, 12.4, 13.05]
    print(convertir_temps(["12,5", " 11.8 ", "9"]))
    print(ordre_arrivee(noms, temps))
    print(podium(noms, temps))
    print(sous_la_limite(noms, temps, 12.4))
    print(tous_qualifies(temps, 13))
    print(record_battu(temps, 11.8))
    print(ecarts(temps))
