import itertools


def compte_a_rebours(depart, pas=1):
    while depart >= 0:
        yield depart
        depart -= pas


def par_paquets(iterable, taille):
    paquet = []
    for element in iterable:
        paquet.append(element)
        if len(paquet) == taille:
            yield paquet
            paquet = []
    if paquet:
        yield paquet


def alterner(premier, second):
    fin = object()
    for a, b in itertools.zip_longest(premier, second, fillvalue=fin):
        if a is not fin:
            yield a
        if b is not fin:
            yield b


if __name__ == "__main__":
    print(list(compte_a_rebours(10, 3)))
    print(list(par_paquets(range(7), 3)))
    print(list(alterner([1, 2, 3], "ab")))
