# Exact counts of tree polyplets on 13 and 14 cells

| Number of cells | Up to translation | Up to translation, rotation and reflection |
|---:|---:|---:|
| 12 | 33,067,980 | 4,135,915 |
| 13 | 177,865,191 | **22,237,452** |
| 14 | 962,215,366 | **120,289,421** |

A polyplet is a finite set of cells of the square grid connected by king moves. Make an edge for **every** pair of cells sharing a side or corner. The problem is to count the shapes for which this induced graph is a tree. Peter Exley gave the free counts through 11 and a provisional count at 12. He identified an independent verification of 12 and the computation of 13 as open enumeration work. We verify the 12-cell count and extend the enumeration to 14.

The claim is an exact finite enumeration. Both programs ran through size 14. Each reproduces the 11 terms in the OEIS entry, and their fixed and free counts agree at every size. Searches of the OEIS entry, the author's public account of the problem, and the numbers and sequence ID on 2 December 2026 (Hong Kong time) did not locate a prior public value for either 13 or 14. Publication priority is unverified. The separate asymptotic conjecture has a pre-existing disproof in the upstream discussion.

- [OEIS A397059](https://oeis.org/A397059)
- [Peter Exley's enumeration and open questions](https://github.com/pexley-math/oeis-A397059)
- [Existing work on the distinct growth-rate question](https://github.com/lefttosolve2/open-math-agents/pull/108259#issuecomment-7259458051)

## Why the enumeration is exhaustive

Anchor the lowest row of a nonempty shape at the origin's row and place its leftmost cell in that row at the origin. This selects exactly one representative of each translation class. The other cells are later in row-major order. In a connected shape of size $n$, each cell is reachable from the root in at most $n-1$ king moves. The arrays in both programs contain the entire reachable square and an extra ring for testing neighbors. Consequently the finite working array imposes no geometric cutoff.

A connected prefix is an induced tree precisely when it starts as a single cell and every subsequent addition touches exactly one old cell. One old neighbor preserves connectedness and acyclicity. Two old neighbors would close a cycle through their existing path. Every rooted tree admits an insertion order with one old neighbor per insertion.

### Count A. Frontier search and Burnside's lemma

At a prefix, keep all eligible neighboring sites in a deterministic list. Explore siblings in list order. After branching on a site, exclude it from all later siblings and their descendants. A newly exposed site is appended only on its first contact. A site with two or more contacts can never become legal along a growing branch.

To see uniqueness and completeness, fix a target tree containing the prefix and respecting the inherited exclusions. Unless the prefix is already the target, there is an unchosen target cell adjacent to it. Every such cell has just one contact because the target is an induced tree. Choose the earliest eligible target cell in the list. Its branch is the only branch that can reach the target: earlier siblings add non-target cells, and later siblings exclude the chosen cell. Induction reaches the target exactly once. The implementation undoes exclusions and neighbor counts on return from each branch.

For each translation class, test each of the eight symmetries of the square on its normalized bounding box. A symmetry fixes the translation class exactly when the transformed occupied set equals the original one. The sum of the eight fixed counts divided by eight is the free count by Burnside's lemma. For 14 cells the eight counts are 962215366, 11614, 11614, 53230, 11772, 0, 0, 11772. Their sum is 962315368, giving 120289421 free shapes.

### Count B. Ordered breadth-first trees and direct orbit representatives

Root the induced tree at the same distinguished cell. Its parent relation is unique, because paths to the root are unique. Order each vertex's children by a fixed order of the eight compass directions. The resulting breadth-first listing is uniquely determined by the embedded tree. Conversely, generate lists in which parent indices are nondecreasing, child directions strictly increase within each group of siblings, and the new cell touches exactly its chosen parent in the prefix. Every list generated this way is precisely the ordered breadth-first listing of its final tree. Every normalized tree admits exactly one such list. This search uses neither frontier exclusions nor a table of previously seen shapes.

This program counts one representative per orbit directly. For a shape of size $n$ with centroid $c$ and bounding-box center $b$, the vector $v=2n(c-b)$ has integer components and transforms equivariantly under square symmetries. Keep the orientations with $v_x\geq v_y\geq 0$. All orbits of vectors meet this wedge in exactly one vector, including vectors on its boundary. If the vector is interior its stabilizer is trivial. Otherwise choose the lexicographically least normalized cell list among the symmetries fixing that vector. Identical lists describe the same translation class, already counted just once. This selects one shape in every orbit without using the Burnside calculation.

## Reproduce

Install a C++17 compiler and Python 3. From the extracted directory run:

```sh
python3 verify.py
```

The script compiles in a temporary directory, reruns both exhaustive searches to size 14, compares their outputs with both CSV tables and checks the orbit sum at every size. Each C++ source also accepts a maximum size argument (default 13, allowed 1–15). Only sizes 1–14 are reported here. No network access or third-party Python packages are needed for reproduction.

Prepared with OpenAI Codex. The verification consists of executable exhaustive enumeration and the correctness arguments above. No Lean certificate is included.
