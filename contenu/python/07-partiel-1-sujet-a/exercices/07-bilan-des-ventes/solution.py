import csv
import json


def lire_ventes(chemin):
    with open(chemin, encoding="utf-8", newline="") as f:
        return [
            {
                "date": ligne["date"],
                "produit": ligne["produit"],
                "quantite": int(ligne["quantite"]),
                "prix_unitaire": float(ligne["prix_unitaire"]),
            }
            for ligne in csv.DictReader(f)
        ]


def chiffre_par_produit(chemin):
    totaux = {}
    for vente in lire_ventes(chemin):
        produit = vente["produit"]
        totaux[produit] = totaux.get(produit, 0) + vente["quantite"] * vente["prix_unitaire"]
    return {produit: round(total, 2) for produit, total in totaux.items()}


def exporter_bilan(chemin_csv, chemin_json):
    par_produit = chiffre_par_produit(chemin_csv)
    bilan = {
        "total": round(sum(par_produit.values()), 2),
        "par_produit": par_produit,
        "meilleur": max(par_produit, key=par_produit.get) if par_produit else None,
    }
    with open(chemin_json, "w", encoding="utf-8") as f:
        json.dump(bilan, f, indent=2, ensure_ascii=False)
    return bilan


if __name__ == "__main__":
    with open("ventes.csv", "w", encoding="utf-8") as f:
        f.write("date,produit,quantite,prix_unitaire\n2026-12-01,café,3,1.5\n2026-12-01,thé,2,2.2\n2026-12-02,café,1,1.5\n2026-12-02,croissant,4,1.1\n")
    print(lire_ventes("ventes.csv"))
    print(chiffre_par_produit("ventes.csv"))
    print(exporter_bilan("ventes.csv", "bilan.json"))
