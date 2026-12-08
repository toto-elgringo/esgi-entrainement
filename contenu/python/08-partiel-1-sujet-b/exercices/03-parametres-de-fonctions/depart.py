def composer():
    pass


def construire_url(base):
    pass


def statistiques():
    pass


if __name__ == "__main__":
    print(composer(str.strip, str.upper)("  ok "))
    print(construire_url("https://site.fr", "api", "users", page=2, tri="nom"))
    print(statistiques(12, 8, 15))
