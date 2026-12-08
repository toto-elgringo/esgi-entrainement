def premiers():
    pass


def differences(iterable):
    pass


def sans_doublons_consecutifs(iterable):
    pass


if __name__ == "__main__":
    gen = premiers()
    print([next(gen) for _ in range(6)])
    print(list(differences([1, 4, 9, 16])))
    print(list(sans_doublons_consecutifs("aaabccdaa")))
