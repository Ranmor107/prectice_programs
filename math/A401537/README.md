# The crossover of the two Klein-bottle spanning-tree counts

Write $c_j(n)$ for the number of spanning trees on the $3$ by $n$ Klein-bottle grid that use exactly $j$ of the three horizontal twist edges. OEIS A401537, revision 37, places the crossover of $c_1$ and $c_2$ between 7 and 8. The data in A401537 and A401989 already contradict this at $n=8$, where the counts are $88{,}757{,}780{,}045$ and $84{,}444{,}825{,}220$.

**Claim.** $c_1(n)>c_2(n)$ for $1\le n\le15$, and $c_1(n)<c_2(n)$ for every $n\ge16$.

**Proof.** Set $F_0=0$, $F_1=1$, $F_{n+1}=5F_n-F_{n-1}$. Subtraction of the published generating functions gives the identity
$$
 c_2(n)-c_1(n)=F_n\big[(n-5)F_n-4(n-3)F_{n-1}\big].
$$
To verify it without guessing coefficients, let $\lambda=(5+\sqrt{21})/2$. Then $F_n=(\lambda^n-\lambda^{-n})/(\lambda-\lambda^{-1})$. The proposed right side is a sum of terms of the form $(a+bn)z^n$ with $z$ among $1,\lambda^2,\lambda^{-2}$. Since $\lambda^2+\lambda^{-2}=23$, it satisfies the same order-six recurrence, with characteristic polynomial $(t-1)^2(t^2-23t+1)^2$, as the difference of the two published generating functions. Its first six values are $-4,-55,-1152,-24265,-506920,-10486080$, precisely the published differences. This proves the identity.

For $n\ge1$, put $r_n=F_{n-1}/F_n$. We have $r_1=0$ and $r_{n+1}=1/(5-r_n)$. The map is strictly increasing on $[0,21/100]$ and takes this interval into itself, since $100/479<21/100$. Hence $F_n>0$ and $r_n$ is increasing and below $21/100$. For $n\ge4$ the sign of $c_2(n)-c_1(n)$ is the sign of $h_n-r_n$, where $h_n=(n-5)/(4(n-3))$. The sequence $h_n$ increases. For $4\le n\le15$, $h_n\le5/24<24/115=r_4\le r_n$. For $n\ge16$, $h_n\ge11/52>21/100>r_n$. The first three differences were checked above. This proves both inequalities.

The counts and their generating functions are from the existing OEIS entries. The contribution here is the exact crossover and its all-index sign proof from those formulas.

- [OEIS A401537, one twist edge](https://oeis.org/A401537)
- [OEIS A401989, two twist edges](https://oeis.org/A401989)
