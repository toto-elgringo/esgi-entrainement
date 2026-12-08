import csv
import json


def lire_ventes(chemin):
    pass


def chiffre_par_produit(chemin):
    pass


def exporter_bilan(chemin_csv, chemin_json):
    pass


if __name__ == "__main__":
    with open("ventes.csv", "w", encoding="utf-8") as f:
        f.write("date,produit,quantite,prix_unitaire\n2026-12-01,café,3,1.5\n2026-12-01,thé,2,2.2\n2026-12-02,café,1,1.5\n2026-12-02,croissant,4,1.1\n")
    print(lire_ventes("ventes.csv"))
    print(chiffre_par_produit("ventes.csv"))
    print(exporter_bilan("ventes.csv", "bilan.json"))
