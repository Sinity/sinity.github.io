const catalogue = {
  "papers": [
    {
      "slug": "one-square",
      "title": "One square of each size, and other tilings by different squares",
      "claim": "With one square tile of each side 1, 2, 3, … you can cover exactly a quarter of the plane, or exactly half of it.",
      "status": "<b>Lean:</b> all eight theorems.",
      "source": "https://github.com/Sinity/tilings/blob/71e79401408b01af95056da318a104cb1392c579/Check/OneSquare.lean",
      "record": "https://hexagonmath.org/2612.06070"
    },
    {
      "slug": "triangles",
      "title": "Every triangle twice",
      "claim": "Equilateral triangles can tile the plane so that every side 1, 2, 3, … occurs exactly twice.",
      "status": "<b>Lean:</b> Theorems 1 to 4, on tilings that exist, and Theorem 7: infinitely many sides are repeated. Theorem 7 also shows that no tiling uses every side 1, 2, 3, … just once.",
      "source": "https://github.com/Sinity/tilings/blob/71e79401408b01af95056da318a104cb1392c579/Check/Triangles.lean",
      "record": "https://hexagonmath.org/2612.06327"
    },
    {
      "slug": "connected",
      "title": "The small squares cannot stay together",
      "claim": "Tile the plane with one square of each side 1, 2, 3, … Then for some number <i>n</i> up to 19 the squares 1 to <i>n</i> do not form one connected piece, even if touching at a corner counts. There is a tiling in which they form one for every <i>n</i> up to 18.",
      "status": "<b>Lean:</b> both theorems.",
      "source": "https://github.com/Sinity/tilings/blob/71e79401408b01af95056da318a104cb1392c579/Check/ConnectedSquares.lean",
      "record": "https://hexagonmath.org/2612.06334"
    },
    {
      "slug": "consecutive",
      "title": "Consecutive squares in disjoint rectangles",
      "claim": "If <i>n</i> is large enough, the squares of sides 1 to <i>n</i> can be sorted into at least two groups, each of at least two squares, so that every group exactly fills a rectangle.",
      "status": "<b>Lean:</b> the theorem.",
      "source": "https://github.com/Sinity/tilings/blob/71e79401408b01af95056da318a104cb1392c579/Check/ConsecutiveSquares.lean",
      "record": "https://hexagonmath.org/2612.05604"
    },
    {
      "slug": "odd-tiles",
      "title": "Odd tiles and the gcd of a perfect squared square",
      "claim": "Cut a square into at least two different squares with whole-number sides. Remove any seven of them: the greatest common divisor of the sides is still the same. Removing eight can at most double it, and removing nine multiplies it by 1, 2 or 3.",
      "status": "<b>Lean:</b> all numbered theorems outside Section 9, and the examples for odd sides. The theorems give at least ten sides not divisible by 4, and at least ten not divisible by any given prime number from 5 on. <b>Written proof, not in Lean:</b> the numbers eleven and twelve, and the statement about removing nine squares (Section 9). This proof also needs computer searches.",
      "source": "https://github.com/Sinity/tilings/blob/71e79401408b01af95056da318a104cb1392c579/Check/TilePrimes.lean",
      "record": "https://hexagonmath.org/2612.05700"
    },
    {
      "slug": "words-three",
      "title": "Square-free words from adaptive lists",
      "claim": "Write a word letter by letter, never the same block twice in a row. If three letters are offered at every step, the same three every time leave you the fewest words, for every length.",
      "status": "<b>Lean:</b> the main theorems, including a very large computer-generated case check.",
      "source": "https://github.com/Sinity/words-from-lists/blob/cda7dcfecf42742c2cee1a3d5aa165c82effebea/lean-three-letters/Check.lean",
      "record": "https://hexagonmath.org/2612.05606"
    },
    {
      "slug": "words-large",
      "title": "Square-free words from large lists",
      "claim": "To avoid a block repeated twice in a row, suppose four letters are offered at every step, or five, or any larger fixed number: the same letters every time leave the fewest words without a repeated block.",
      "status": "<b>Lean:</b> all three theorems, including one on random letters.",
      "source": "https://github.com/Sinity/words-from-lists/blob/cda7dcfecf42742c2cee1a3d5aa165c82effebea/lean/Check/LargeLists.lean",
      "record": "https://hexagonmath.org/2612.06026"
    },
    {
      "slug": "words-power",
      "title": "Power-free words from lists",
      "claim": "Forbid three equal blocks in a row and allow two, or forbid four and allow three, and so on. With at least three letters on offer, the same letters every time again leave the fewest words.",
      "status": "<b>Lean:</b> all theorems, among them those on random letters and on circular words. <b>Computation:</b> some numbers, and three counterexamples for a related question with five letters.",
      "source": "https://github.com/Sinity/words-from-lists/blob/cda7dcfecf42742c2cee1a3d5aa165c82effebea/lean/Check/PowerFree.lean",
      "record": "https://hexagonmath.org/2612.06314"
    },
    {
      "slug": "transversals",
      "title": "Counting independent transversals at twice the maximum degree",
      "claim": "Take <i>n</i> groups of 2<i>d</i> items, where every item clashes with at most <i>d</i> others. There are at least (<i>d</i>/10)<sup><i>n</i></sup> ways to choose one item from each group without a clash.",
      "status": "<b>Lean:</b> every theorem in the main table of the paper.",
      "source": "https://github.com/Sinity/independent-transversals/blob/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/Challenge.lean",
      "record": "https://hexagonmath.org/2612.05701"
    },
    {
      "slug": "degree-two",
      "title": "Counting independent transversals: maximum degree two, or at most seven rows",
      "claim": "Take <i>n</i> groups of 2<i>d</i> items in which every item clashes with at most <i>d</i> others. If <i>d</i>&nbsp;=&nbsp;2, or if there are four, five, six or seven groups, there are at least 2<i>d</i><sup><i>n</i></sup> choices without clashes.",
      "status": "<b>Lean:</b> all theorems.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-few-rows",
      "record": "https://hexagonmath.org/2612.06302"
    },
    {
      "slug": "classes",
      "title": "When are there at least 2dⁿ independent transversals?",
      "claim": "Take <i>n</i> groups of 2<i>d</i> items in which every item clashes with at most <i>d</i> others. Are there always at least 2<i>d</i><sup><i>n</i></sup> choices without clashes? The paper lists the arrangements for which this is proved, with sources, and adds new ones.",
      "status": "<b>Lean:</b> Theorems A (rows filled in layers, containing Theorem 3.1 and Lin–Mudrock), 3.1 (the condition with 1.47<i>d</i>), 3.2, 3.3, 4.1, 4.3, 4.4, 9.1 and 10.5 (weights and capacity), and special cases of Theorems 10.1 and 10.4. <b>Written proofs, not in Lean:</b> the other new theorems; Theorem B.1 also uses a computation. For each known class the paper says whether its proof is in Lean.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-layered-rows",
      "record": "https://hexagonmath.org/2612.06850"
    },
    {
      "slug": "two-inequalities",
      "title": "Two inequalities for counting independent transversals",
      "claim": "Take <i>n</i> groups of 2<i>d</i> items in which every item clashes with at most <i>d</i> others. Two inequalities concern the number of choices without clashes from all groups and the numbers when one group is left out. If both always hold, also for items with weights, there are always at least 2<i>d</i><sup><i>n</i></sup> choices, as conjectured. If the second always holds in this sense, there are always more than <i>d</i><sup><i>n</i></sup>.",
      "status": "<b>Lean:</b> all theorems. <b>Written proofs, not in Lean:</b> two remarks, and the partial results on the open questions in Section 7, one of them with a computation.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-two-inequalities",
      "record": "https://hexagonmath.org/2612.07419"
    },
    {
      "slug": "union",
      "title": "Independent transversals under a union condition",
      "claim": "For any two clashing items, let the items that clash with at least one of them be at most as many as one group contains. For up to five groups we prove a lower bound for the number of choices without clashes that cannot be improved in general.",
      "status": "<b>Lean:</b> all theorems except Theorems 2.2, 3.6 and 5.6. <b>Written proofs, not in Lean:</b> these three. For three groups, Theorem 3.6 also uses a certificate that a program checked.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-union",
      "record": "https://hexagonmath.org/2612.06339"
    },
    {
      "slug": "free-rows",
      "title": "Clear rows: a counting conjecture for independent transversals",
      "claim": "Each group has 2<i>d</i> items and each item has at most <i>d</i> clashes. Choose one item from each of <i>n</i> groups at random, then pick <i>m</i> of the groups at random, but not all. We conjecture: with probability at least 1/2<sup><i>m</i></sup> none of the picked groups takes part in a clash. We prove this if <i>n</i> is at least 3000<i>m</i>, and for <i>m</i> up to 4.",
      "status": "<b>Lean:</b> all theorems, corollaries and propositions outside Section 13. <b>Written proofs, not in Lean:</b> Section 13, on choices in only <i>k</i> groups. <b>Computation:</b> a counterexample with 1002 groups to a stronger inequality. <b>Open:</b> most smaller <i>n</i> for <i>m</i> from 5 on.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-free-rows",
      "record": "https://hexagonmath.org/2612.06839"
    },
    {
      "slug": "soft",
      "title": "Independent transversals with soft conflicts: the ring bound for weak conflicts",
      "claim": "This paper is about weak clashes only. It does not prove the conjecture that there are always at least 2<i>d</i><sup><i>n</i></sup> choices without clashes. A clash is not forbidden here: every clash multiplies the weight of a choice by 1&nbsp;−&nbsp;<i>u</i>. If <i>u</i> is above 0 and at most 1/220, the total weight of all choices is smallest for the ring, and only for the ring.",
      "status": "<b>Lean:</b> both theorems. <b>Open:</b> in general, every <i>u</i> above 1/220, the conjecture included.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-soft-conflicts",
      "record": "https://hexagonmath.org/2612.06847"
    },
    {
      "slug": "one-half",
      "title": "Avoiding conflicts up to load one half",
      "claim": "Make <i>n</i> random choices independently. If for every possible outcome of each choice the probabilities of a conflict with the others add up to at most 1/2, then there is no conflict at all with probability at least 1/18<sup><i>n</i></sup>.",
      "status": "<b>Lean:</b> the main theorem (with 18<sup>−<i>n</i></sup>, and also with 20<sup>−<i>n</i></sup>), the bound 1/2<sup><i>n</i>−1</sup> for at most seven choices, and the limits beyond which the main theorem fails. <b>Written proofs, not in Lean:</b> the bound 0.82<sup><i>n</i></sup> for averages, Theorem 9, and Section 7.",
      "source": "https://github.com/Sinity/independent-transversals/blob/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/CheckNine.lean",
      "record": "https://hexagonmath.org/2612.06371"
    },
    {
      "slug": "odd-counts",
      "title": "Counting set families with odd upper counts",
      "claim": "Collect subsets of a set with <i>n</i> elements so that every member of the collection is contained in an odd number of members, itself included. The logarithm of the number of such collections, divided by 2<sup><i>n</i></sup>, tends to the logarithm of 3/2.",
      "status": "<b>Lean:</b> the theorem.",
      "source": "https://github.com/Sinity/odd-upper-counts/blob/fb451ccbcf1f94e52c22cf4187f4deb64f453cfb/Solution.lean",
      "record": "https://hexagonmath.org/2612.05298"
    },
    {
      "slug": "collapse",
      "title": "Counting labelled rational hypertrees and the exponential cost of collapsibility",
      "claim": "For each fixed dimension <i>d</i> ≥ 2 the paper determines the exponential constant in the count of labelled rational hypertrees as the number of vertices grows. Among hypertrees on the same vertices, the fraction that can shed all their top-dimensional faces by successive free-face removals is exponentially small in the number of those faces.",
      "status": "<b>Written proofs, not in Lean:</b> the asymptotic count and the collapse bound. <b>Lean:</b> only the finite counting inequalities in Section 2 under their stated hypotheses. The repository omits that formalization.",
      "source": "https://github.com/Sinity/hypertrees/blob/4ab53668dc6dc46a0106a47016fef558550edd77/hypertrees.tex",
      "record": null
    },
    {
      "slug": "rates",
      "title": "Rényi entropy rates of stationary determinantal processes",
      "claim": "For stationary determinantal processes on a lattice, entropy per site converges on growing cubes in every dimension for every positive order. A proposed shortcut fails.",
      "status": "<b>Lean:</b> the two-site counterexample in Theorem 2, from the Fourier coefficients to the strict inequality. <b>Written proofs, not in Lean:</b> existence of the rates, the mutual information argument and the sharp two-site threshold.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/9c3bbd8e422dd87d4ffb4aa70d53f97e98aea0fc/rates.tex",
      "record": null
    }
  ],
  "tiles": [
    [
      0,
      0,
      80
    ],
    [
      80,
      0,
      59
    ],
    [
      101,
      59,
      38
    ],
    [
      0,
      106,
      33
    ],
    [
      61,
      107,
      32
    ],
    [
      33,
      111,
      28
    ],
    [
      74,
      80,
      27
    ],
    [
      0,
      80,
      26
    ],
    [
      93,
      115,
      24
    ],
    [
      117,
      117,
      22
    ],
    [
      80,
      59,
      21
    ],
    [
      119,
      97,
      20
    ],
    [
      26,
      80,
      19
    ],
    [
      101,
      97,
      18
    ],
    [
      45,
      95,
      16
    ],
    [
      45,
      80,
      15
    ],
    [
      60,
      80,
      14
    ],
    [
      61,
      94,
      13
    ],
    [
      33,
      99,
      12
    ],
    [
      93,
      107,
      8
    ],
    [
      26,
      99,
      7
    ],
    [
      117,
      115,
      2
    ],
    [
      60,
      94,
      1
    ]
  ]
};
