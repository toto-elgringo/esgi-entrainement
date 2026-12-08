import functools


def memoriser(func):
    pass


def bornes(minimum, maximum):
    pass


if __name__ == "__main__":
    @memoriser
    def carre(x):
        print("calcul de", x)
        return x * x

    print(carre(3))
    print(carre(3))

    @bornes(0, 20)
    def note_finale(note, bonus=0):
        return note + bonus

    print(note_finale(18, bonus=4))
