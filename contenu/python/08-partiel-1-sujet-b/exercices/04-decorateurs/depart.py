import functools


def journaliser(func):
    pass


def reessayer(fois):
    pass


if __name__ == "__main__":
    @journaliser
    def addition(a, b=0):
        return a + b

    addition(1, 2)
    addition(3, b=4)
    print(addition.journal)
