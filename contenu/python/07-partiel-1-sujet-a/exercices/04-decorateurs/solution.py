import functools


def memoriser(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        cle = (args, tuple(sorted(kwargs.items())))
        if cle not in wrapper.cache:
            wrapper.cache[cle] = func(*args, **kwargs)
        return wrapper.cache[cle]
    wrapper.cache = {}
    return wrapper


def bornes(minimum, maximum):
    if minimum > maximum:
        raise ValueError("minimum plus grand que maximum")

    def decorateur(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            return max(minimum, min(maximum, func(*args, **kwargs)))
        return wrapper
    return decorateur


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
