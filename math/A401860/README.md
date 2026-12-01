# A density-one theorem for OEIS A401860

For a positive integer $n$, let $a(n)$ be the least positive integer $k$ such that one of $n+k,nk$ is a square and the other is triangular. Set $a(n)=-1$ if no such $k$ exists. Alex Ratushnyak asked whether $-1$ occurs infinitely often. The companion entry A402168 lists the exceptional indices and mentions modular contradictions for seventeen individual terms.

**Theorem.** For every $n$ congruent to $13,20,34,41,$ or $48$ modulo $49$, one has $a(n)=-1$. Moreover,
$$
\lim_{X\to\infty}\frac{\#\{1\le n\le X:a(n)=-1\}}{X}=1.
$$

The first statement answers the recorded conjecture. The second determines the natural density of A402168. The argument below does not require any conjecture about primes or about rational points.

## An elementary proof of infinitude

A triangular number $T=t(t+1)/2$ satisfies $8T+1=(2t+1)^2$. In the first orientation write $n+k=s^2$ and $8nk+1=v^2$. In the second write $nk=u^2$ and $8(n+k)+1=w^2$. Eliminating $k$ gives, respectively,
$$
 v^2-8ns^2=1-8n^2, \qquad
 (nw)^2-8nu^2=n^2(8n+1).                       \tag{1}
$$

Suppose $n\equiv6\pmod7$. Both right sides vanish modulo $7$ and $8n\equiv-1\pmod7$. Since the square residues modulo $7$ are $0,1,2,4$, a sum of two squares is zero modulo $7$ only when both are zero modulo $7$. In either equation both squared variables are therefore multiples of $7$ before squaring, so its right side must be divisible by $49$.

Write $n=6+7j$. Modulo $49$ we have
$$
1-8n^2\equiv 7(1+2j),\qquad 8n+1\equiv 7j.
$$
Also $7\nmid n$. The first orientation can survive only if $j\equiv3\pmod7$, and the second only if $j\equiv0\pmod7$. The other five residues of $j$ give exactly the five progressions in the theorem. In particular, $n=49m+13$ works for every $m\ge0$.

## Proof of density one

Let $E_1,E_2$ be the sets of positive $n$ admitting a witness in the first and second orientations of (1), respectively. We prove that each has upper natural density zero.

Fix any prime $p\equiv7\pmod8$. The supplementary laws of quadratic reciprocity give $(2/p)=1$ and $(-1/p)=-1$, where the notation is the Legendre symbol. If $D$ is a quadratic nonresidue modulo $p$, then
$$
p\mid x^2-Dy^2\quad\Longrightarrow\quad p\mid x\text{ and }p\mid y
\quad\Longrightarrow\quad p^2\mid x^2-Dy^2.
$$
Indeed, a nonzero $y$ modulo $p$ would give a square root $x/y$ of $D$. Thus an integer divisible by $p$ exactly once cannot be represented by this form.

**First orientation.** Since $8$ is a nonzero quadratic residue, $8r^2=1\pmod p$ has two roots $r,-r$. The numbers $8r$ and $-8r$ have opposite quadratic characters. Choose the root for which $8r$ is a nonresidue. Its $p$ lifts modulo $p^2$ all satisfy $p\mid 1-8n^2$. Exactly one satisfies $p^2\mid1-8n^2$, because $1-8(r+pj)^2\equiv1-8r^2-16rpj\pmod{p^2}$ and $-16r$ is invertible modulo $p$. The other $p-1$ residue classes are forbidden for $E_1$ by the first equation of (1).

**Second orientation.** Take $8n\equiv-1\pmod p$. Here $8n$ is a nonresidue and $p\nmid n$. Of the $p$ lifts modulo $p^2$, exactly one satisfies $p^2\mid 8n+1$. The other $p-1$ make $n^2(8n+1)$ divisible by $p$ exactly once and are forbidden for $E_2$ by the second equation of (1).

For either $i$, let $F$ be any finite set of primes congruent to $7$ modulo $8$. The Chinese remainder theorem counts the proportion of residue classes surviving the exclusions for $E_i$ modulo $\prod_{p\in F}p^2$. Thus
$$
\overline d(E_i)\le\prod_{p\in F}\left(1-\frac{p-1}{p^2}\right).
$$
The classical reciprocal-prime theorem for arithmetic progressions gives $\sum_{p\equiv7\ (8)}1/p=\infty$. Since $(p-1)/p^2\ge1/(2p)$, the displayed product tends to zero as $F$ exhausts these primes. Each $E_i$ has upper density zero, hence so does their union. Its complement is A402168, proving the density claim.

## Reproduction and scope

With Lean 4.8.0, run `lean A401860.lean`. The file defines both square/triangular orientations over the natural numbers and proves both the five-class obstruction and unboundedness of the indices without a witness. Its finite residue checks use kernel reduction. The analytic density argument is the written proof above. Run `python3 verify.py` for a separate integer-arithmetic check of the modulus-49 classes and samples of both prime-square obstructions.

The conjecture, the definitions, and the modular observation for the first seventeen terms belong to Alex Ratushnyak. This note and its Lean formalization were developed with OpenAI Codex. Public searches by sequence number and by the defining equations located no prior proof of the density-one statement as of 2026-12-02. This is a record of the search and does not certify priority.

## References

- Alex Ratushnyak, [OEIS A401860](https://oeis.org/A401860) and [A402168](https://oeis.org/A402168).
- The OEIS Foundation, pinned export of [A401860](https://github.com/oeis/oeisdata/blob/68da2221a4b58e5334cd46892c412e33ec12effa/seq/A401/A401860.seq) and [A402168](https://github.com/oeis/oeisdata/blob/68da2221a4b58e5334cd46892c412e33ec12effa/seq/A402/A402168.seq), 2026-11-30.
- Andrew V. Sutherland, MIT 18.785, [Number Theory I, fall 2021, Lecture 18](https://ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/resources/mit18_785f21_full_lec/), on Dirichlet density for primes in a reduced residue class.
