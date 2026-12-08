def premiers():
    trouves = []
    n = 2
    while True:
        if all(n % p != 0 for p in trouves if p * p <= n):
            trouves.append(n)
            yield n
        n += 1


def differences(iterable):
    iterateur = iter(iterable)
    try:
        precedent = next(iterateur)
    except StopIteration:
        return
    for valeur in iterateur:
        yield valeur - precedent
        precedent = valeur


def sans_doublons_consecutifs(iterable):
    rien = object()
    precedent = rien
    for element in iterable:
        if precedent is rien or element != precedent:
            yield element
        precedent = element


if __name__ == "__main__":
    gen = premiers()
    print([next(gen) for _ in range(6)])
    print(list(differences([1, 4, 9, 16])))
    print(list(sans_doublons_consecutifs("aaabccdaa")))
