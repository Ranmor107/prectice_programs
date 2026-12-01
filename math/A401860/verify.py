"""Independent finite checks of the square/triangular obstructions."""
from math import isqrt


def forbidden_modulo_49():
    modulus = 49
    squares = {s * s % modulus for s in range(modulus)}
    triangles = {t * (t + 1) // 2 % modulus for t in range(2 * modulus)}
    excluded = []
    for n in range(modulus):
        for k in range(modulus):
            total, product = (n + k) % modulus, n * k % modulus
            if (total in squares and product in triangles) or (
                product in squares and total in triangles
            ):
                break
        else:
            excluded.append(n)
    return excluded


def check_prime(p):
    modulus = p * p
    squares = {s * s % modulus for s in range(modulus)}
    roots = {r for r in range(p) if (1 - 8 * r * r) % p == 0}
    assert len(roots) == 2
    root, = [r for r in roots if pow(8 * r, (p - 1) // 2, p) == p - 1]
    second_root = -pow(8, -1, p) % p
    forbidden_first = [n for n in range(root, modulus, p) if (1-8*n*n) % modulus]
    forbidden_second = [n for n in range(second_root, modulus, p) if (8*n+1) % modulus]
    assert len(forbidden_first) == len(forbidden_second) == p - 1
    for n in forbidden_first:
        for k in range(modulus):
            assert (n+k) % modulus not in squares or (8*n*k+1) % modulus not in squares
    for n in forbidden_second:
        for k in range(modulus):
            assert n*k % modulus not in squares or (8*(n+k)+1) % modulus not in squares


if __name__ == "__main__":
    expected = [13, 20, 34, 41, 48]
    assert forbidden_modulo_49() == expected
    primes = [p for p in range(7, 80, 8) if all(p % d for d in range(2, isqrt(p)+1))]
    for prime in primes:
        check_prime(prime)
    print("Excluded residues modulo 49:", expected)
    print("Both prime-square obstructions checked for:", primes)
