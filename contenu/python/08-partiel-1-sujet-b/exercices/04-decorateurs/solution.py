import functools


def journaliser(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        morceaux = [repr(a) for a in args] + [f"{cle}={valeur!r}" for cle, valeur in kwargs.items()]
        appel = f"{func.__name__}({', '.join(morceaux)})"
        try:
            resultat = func(*args, **kwargs)
        except Exception as erreur:
            wrapper.journal.append(f"{appel} a levé {type(erreur).__name__}")
            raise
        wrapper.journal.append(f"{appel} -> {resultat!r}")
        return resultat
    wrapper.journal = []
    return wrapper


def reessayer(fois):
    def decorateur(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for essai in range(fois):
                try:
                    return func(*args, **kwargs)
                except Exception:
                    if essai == fois - 1:
                        raise
        return wrapper
    return decorateur


if __name__ == "__main__":
    @journaliser
    def addition(a, b=0):
        return a + b

    addition(1, 2)
    addition(3, b=4)
    print(addition.journal)
