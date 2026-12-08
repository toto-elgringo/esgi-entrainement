def convertir_temps(textes):
    pass


def ordre_arrivee(noms, temps):
    pass


def podium(noms, temps):
    pass


def sous_la_limite(noms, temps, limite):
    pass


def tous_qualifies(temps, limite):
    pass


def record_battu(temps, record):
    pass


def ecarts(temps):
    pass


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
