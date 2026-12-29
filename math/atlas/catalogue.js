const catalogue = {
  "papers": [
    {
      "slug": "faces",
      "title": "Where a lattice triangulation loses faces",
      "group": "tiles",
      "claim": "A unimodular triangulation maximizes every face count. Once a lattice triangulation falls short in one dimension, it falls short in every higher dimension too.",
      "status": "Expository note. Three exact counts agree on 29 examples through dimension five. No Lean proof.",
      "source": "https://github.com/Sinity/tilings/blob/64a0d994211320b6e434aa57e1eff6ed2ae225a3/papers/faces/faces.tex",
      "lean": false,
      "pdf": "../papers/faces.pdf",
      "record": "",
      "context": "Every largest simplex in the triangulation has the smallest possible volume for a lattice simplex of dimension n."
    },
    {
      "slug": "stacks",
      "title": "Stacking distinct squares in strips of width 1 through 61",
      "group": "tiles",
      "claim": "How many full rows can you build using each square size at most once? Every square needs support along its whole base.",
      "status": "A written proof and exhaustive search give the upper bounds. The code replays a construction at every width. No Lean proof.",
      "source": "https://github.com/Sinity/tilings/blob/395f24ad5c52cccddfc2e3c0447dfdbd9f032051/papers/stacks/stacks.tex",
      "lean": false,
      "pdf": "../papers/stacks.pdf",
      "record": "",
      "context": "The shortest column sets the score. At width seven the score cannot exceed 12."
    },
    {
      "slug": "one-square",
      "title": "One square of each size",
      "group": "tiles",
      "claim": "With one square tile of each side 1, 2, 3, … you can cover exactly a quarter of the plane, half of it, or all of it. The first n tiles can lie close together for every n. But they cannot be connected for every n: that works up to 18 and never up to 19.",
      "status": "<b>Lean:</b> all theorems except the two on colours, up to a few additions that Section 15 lists. <b>Written proofs, not in Lean:</b> the two theorems on colours. <b>Open:</b> whether the first n squares can be connected for infinitely many n.",
      "source": "https://github.com/Sinity/tilings/tree/83eb2f5e2e949df6054a7fa3bba66f0f960b9d20/Check",
      "lean": true,
      "pdf": "../papers/one-square-of-each-size.pdf",
      "record": "https://hexagonmath.org/2612.06070",
      "context": "A strip extending to infinity has infinite area. Deep inside a strip of fixed integer width w, a square can have side at most w. Even using every one of those sizes gives only a finite area. Enlarging the strip changes w, yet the same obstruction remains."
    },
    {
      "slug": "triangles",
      "title": "How different can the triangles of a tiling be?",
      "group": "tiles",
      "claim": "Equilateral triangles can tile the plane so that every side 1, 2, 3, … occurs exactly twice. But if every side is used and there is a limit on how often a side may occur, then infinitely many sides are repeated.",
      "status": "<b>Lean:</b> the theorems on equilateral triangles, if each of them points up or down, but not the explicit list of sides in Theorem 4. <b>Written proof, not in Lean:</b> the short step from other directions to these, and the theorem on two fixed radii, with four inequalities checked in exact arithmetic. <b>Open:</b> smaller r/R when corners may fall inside sides.",
      "source": "https://github.com/Sinity/tilings/blob/83eb2f5e2e949df6054a7fa3bba66f0f960b9d20/Check/TriangleRepeats.lean",
      "lean": true,
      "pdf": "../papers/triangles.pdf",
      "record": "",
      "context": "Map the two unit coordinate vectors to unit vectors at 60 degrees. A square becomes a rhombus. Its short diagonal has exactly the side length, so cutting along it gives two equilateral triangles. Applying the same linear map everywhere preserves all the joins."
    },
    {
      "slug": "odd-squares",
      "title": "Odd squares among the even ones",
      "group": "tiles",
      "claim": "Take one square of every even side and add some odd ones, all different. When can they tile the plane without gaps? With one, with three or with infinitely many odd squares, always. With two, never. With an even number of them, only if they can be divided into two groups with the same sum of sides.",
      "status": "<b>Lean:</b> the case of three odd squares in the plane, the condition for rectangles, a lower bound for the number of exceptions, and the two filling theorems on which everything rests. <b>Written proof, not in Lean:</b> all other statements. <b>Open:</b> whether any set with an odd number of odd squares is impossible.",
      "source": "https://github.com/Sinity/tilings/blob/9acf1a4bead2f4016bff02da4ab8635725a48d3c/Check/ThreeOddTiles.lean",
      "lean": true,
      "pdf": "../papers/odd-squares.pdf",
      "record": "",
      "context": "A triple is possible in a rectangle exactly when these two smaller rectangles can be cut into squares with whole-number sides, all different, also between the two. The parity no longer plays a role."
    },
    {
      "slug": "odd-tiles",
      "title": "Odd tiles and the gcd of a perfect squared square",
      "group": "squared",
      "claim": "Cut a square into at least two different squares with whole-number sides. Remove any seven of them: the greatest common divisor of the sides is still the same. Removing eight can at most double it, and removing nine multiplies it by 1, 2 or 3.",
      "status": "<b>Lean:</b> all numbered theorems outside Section 9, and the examples for odd sides. The theorems give at least ten sides not divisible by 4, and at least ten not divisible by any given prime number from 5 on. <b>Written proof, not in Lean:</b> the numbers eleven and twelve, and the statement about removing nine squares (Section 9). This proof also needs computer searches.",
      "source": "https://github.com/Sinity/tilings/blob/71e79401408b01af95056da318a104cb1392c579/Check/TilePrimes.lean",
      "lean": true,
      "pdf": "../papers/tile-gcd.pdf",
      "record": "https://hexagonmath.org/2612.05700",
      "context": "Add the areas modulo two. For an odd outer side the number of odd tiles must be odd. This explains why a lower bound of eight automatically rises to nine in that case. The parity calculation alone would also allow one, three, five or seven."
    },
    {
      "slug": "squares-and-detours",
      "title": "Tiling a torus with few squares, and long detours in the minimum spanning tree",
      "group": "squared",
      "claim": "Two questions in geometry. Every number is a sum of four squares, but do four squares with integer sides and that total area always tile a torus, or at least a bounded number of squares? And in the minimum spanning tree of random points, how many edges separate a point from its Delaunay neighbours?",
      "status": "<b>Written proofs, not in Lean:</b> all theorems. <b>Computation:</b> the small areas and the description of four squares rest on an exhaustive computer search. A decision procedure, the area 46 and the lower bound for the minimum spanning tree were proved earlier in Lean on Left to Solve.",
      "source": "https://github.com/Sinity/tilings/blob/58f992a616a0723232759525e808c9b2dfccf4c9/papers/squares-and-detours/squares-and-detours.tex",
      "lean": false,
      "pdf": "../papers/squares-and-detours.pdf",
      "record": "",
      "context": "Squares with sides 1, 2 and 3 tile a torus of area 14. Put the two small ones side by side on top of the large one and repeat this shape. In general three squares work exactly if two sides are equal or one side is the sum of the other two."
    },
    {
      "slug": "tesseract-nets",
      "title": "How many blocks can we make from the tesseract nets?",
      "group": "squared",
      "claim": "The boundary of a four-dimensional cube consists of eight ordinary cubes. Cut it open and unfold it into space, and you get a net. There are 261 different nets. Tomás Correia showed that one copy of each can be glued together to a solid whose shifted copies fill space. Can one divide the 261 nets into blocks, so that every selection of blocks still gives such a solid?",
      "status": "<b>Lean:</b> only the construction with 87 blocks, in integer coordinates, for every nonempty selection of blocks. <b>Written proofs, not in Lean:</b> all bounds, the list of the 261 nets, and the step from coordinates to solid cubes. <b>Computation:</b> the bounds and the list use exhaustive finite searches.",
      "source": "https://github.com/Sinity/tilings/tree/48ba69e1c46a12e060e4d16d215c9f7ec57a8fd3/papers/tesseract-nets/lean",
      "lean": true,
      "pdf": "../papers/tesseract-nets.pdf",
      "record": "",
      "context": "Compute the height of each small cube from its position. Two cubes with different heights can never lie in the same place, and one step to the right raises the height by&nbsp;1."
    },
    {
      "slug": "words-lists",
      "title": "Constant lists leave the fewest power-free words",
      "group": "words",
      "claim": "Write a word letter by letter, never the same block twice in a row. If at every step at least three letters are offered, always the same number, then offering the same ones every time leaves you the fewest words, for every length.",
      "status": "<b>Lean:</b> the main theorem in all cases, uniqueness for lists fixed in advance, and random letters (except for blocks twice in a row from lists of three). A second, shorter proof covers lists of three that are fixed in advance. The automatic check at Left to Solve has accepted it. <b>Written proof, not in Lean:</b> the general versions of three consequences. <b>Open:</b> two letters and exponents from 2 to 3, so also three equal blocks.",
      "source": "https://github.com/Sinity/words-from-lists/blob/cc38d9f384c08bb5210d1b57bd913a46428be7cc/papers/lists/README.md#what-is-verified",
      "lean": true,
      "pdf": "../papers/lists.pdf",
      "record": "",
      "context": "After AB the next letter can be A. A later B would complete ABAB. Thus two histories of the same length need not have the same continuation count. Optimizing the next move alone can miss the worst tree."
    },
    {
      "slug": "edits",
      "title": "Deleting and restoring letters in square-free words",
      "group": "words",
      "claim": "A word is square-free if no block stands twice in a row. Can it stay so when someone deletes any k of its letters? If at least k + 14 letters are offered at every step, whatever they are, one can write for ever and survive all such deletions. With k + 2 letters one cannot.",
      "status": "<b>Lean:</b> the numbers of offered letters, the counterexample 2012 and a condition under which the insertion process from the empty word cannot stop. <b>Written proof, not in Lean:</b> a bound for a fixed alphabet, and the words with freely deletable letters, which also need finite checks by a program. <b>Open:</b> whether four letters are enough for one deletion, and whether the process from the empty word over three letters ever stops.",
      "source": "https://github.com/Sinity/words-from-lists/blob/b1529698131ddd0d4b988ac32f7e275d10ea7e83/papers/edits/README.md#what-lean-proves",
      "lean": true,
      "pdf": "../papers/edits.pdf",
      "record": "",
      "context": "A square that appears after deletions was already there as two rows of equal letters with a few unused places in between. The writer therefore avoids all such pairs of rows, whoever deletes the letters later."
    },
    {
      "slug": "races",
      "title": "Races between order patterns",
      "group": "words",
      "claim": "Two players wait for order patterns in a stream of random numbers. To every pattern of length at least 4 the best reply is to move its last entry to the front, except for two patterns, or four if the length is odd.",
      "status": "<b>Written proofs, not in Lean:</b> both theorems, with exact computations for short patterns. <b>Lean:</b> steps of both proofs, among them the advantage at time k + 1, the overlaps one step apart and the final comparisons from given bounds.",
      "source": "https://github.com/Sinity/words-from-lists/tree/3550bdcd9c1ed33f94a5c53908e5625fcfb969d3/papers/races/programs/lean",
      "lean": true,
      "pdf": "../papers/races.pdf",
      "record": "",
      "context": "The last three ranks of the reply increase, just like the first three of the opening pattern. Both can occur in five observations, with the reply first."
    },
    {
      "slug": "random-words",
      "title": "What does a random word or permutation contain?",
      "group": "words",
      "claim": "Five questions about random words and permutations. How much do the numbers of squares and cubes in a random word vary? In how many words does no pair of neighbouring letters occur twice? How many longest increasing subsequences does a random permutation have? Is the number of alternating sets that it keeps alternating even as often as odd? And how can one count the permutations that avoid the pattern 321 and keep the parity of every position?",
      "status": "<b>Lean:</b> the covariances of the numbers of squares, cubes and higher powers in a random word, with sharp bounds for the variances, the leading term 2n(n!)ⁿ for the number of words without a repeated pair, and that almost every permutation of n numbers has between e<sup>c√n</sup> and e<sup>3√n</sup> longest increasing subsequences. <b>Written proofs, not in Lean:</b> the central limit theorem for powers, the second term and the exact formula for words without a repeated pair, the sharper upper bound for longest increasing subsequences, and the answers to the last two questions. <b>Computation:</b> two numerical bounds and one table, in integer arithmetic.",
      "source": "https://github.com/Sinity/words-from-lists/tree/ed5927b611cf60927a5ff7788c157adf68325315/papers/random-words/lean",
      "lean": true,
      "pdf": "../papers/random-words.pdf",
      "record": "",
      "context": "Take an alphabet of n letters and forbid that the same two neighbouring letters occur twice in the same order. With two letters 25 words remain, counting the empty one. The longest of them have five letters and contain each of the four pairs once."
    },
    {
      "slug": "edit-distance",
      "title": "Counting words at a given edit distance",
      "group": "words",
      "claim": "The edit distance of two words is the least number of single letters that must be added, removed or replaced to turn one into the other. How many words of the same length can have distance exactly p from one word? In 2010 Rob Grey published a table of the greatest numbers on MathOverflow and asked for a formula.",
      "status": "<b>Lean:</b> all theorems. <b>Written proofs, not in Lean:</b> the asymptotic form for two letters and the comparison with earlier formulas. <b>Open:</b> the exact greatest numbers for three or more edits, unless their number is close to the length.",
      "source": "https://github.com/Sinity/words-from-lists/tree/ed5927b611cf60927a5ff7788c157adf68325315/papers/edit-distance/lean",
      "lean": true,
      "pdf": "../papers/edit-distance.pdf",
      "record": "",
      "context": "For a long word and a few edits, choose p places where something happens. There are about Lᵖ/p! ways. At each place a letter is replaced, added or removed. With M letters in the alphabet there are M − 1 replacements, M − 1 additions and one removal that count as different. Since the length stays the same, there are as many additions as removals. The number of ways to fill the p places under this condition is τ."
    },
    {
      "slug": "tangrams",
      "title": "Words that avoid tangrams",
      "group": "words",
      "claim": "Cut a word into pieces and put them together in another order. If this can give the same word twice in a row, the original is a tangram. How many letters do you need for arbitrarily long words in which no block is a tangram with at most k cuts? A little more than log₂ k, and the surplus grows without bound.",
      "status": "<b>Lean:</b> no constant surplus is enough, and on four letters avoiding six cuts means avoiding every tangram, with at most 15 letters. <b>Written proofs, not in Lean:</b> the formula, the bounds, and six letters for k = 6, 7 and 8, the last with finite checks by a program. <b>Open:</b> whether five letters are enough for six cuts.",
      "source": "https://github.com/Sinity/words-from-lists/blob/cc38d9f384c08bb5210d1b57bd913a46428be7cc/papers/tangrams/README.md#what-lean-checks",
      "lean": true,
      "pdf": "../papers/tangrams.pdf",
      "record": "",
      "context": "Record the parity of each letter after every prefix, including the empty one. On q letters there are only 2ᵠ possible records. A word of length 2ᵠ already has one prefix too many. Two equal records enclose a block with all counts even."
    },
    {
      "slug": "transversals",
      "title": "Counting independent transversals at twice the maximum degree",
      "group": "choices",
      "claim": "Take n groups of 2d items in which every item clashes with at most d others. Are there always at least 2dⁿ ways to choose one item from each group without a clash? This is open. The paper proves it for many kinds of arrangements and lists the kinds that had a proof when its version 14 was written. Eight groups were settled later.",
      "status": "<b>Lean:</b> Theorem 1.1 with its six cases and most other theorems. The table in Section 12 gives the names. <b>Written proofs, not in Lean:</b> Theorem 1.2 (subdivided graphs, two colours, two sets of groups, twin halves, one group with several separate bundles), the theorems on one item in every group, and what remains of two failed ways. <b>Computation:</b> one theorem on forests also uses an exact computation.",
      "source": "https://github.com/Sinity/independent-transversals/blob/490decb0972911a5b5d4e48c38121f4e76310745/README.md#what-is-proved-in-lean",
      "lean": true,
      "pdf": "../papers/independent-transversals.pdf",
      "record": "https://hexagonmath.org/2612.05701",
      "context": "Fix the target row first. Each other row sends its most damaging single label towards that target. Adding these maxima measures how much of a row could be ruled out by a coordinated choice. In the ring the two neighbours each contribute d, putting it outside this test."
    },
    {
      "slug": "degree-two",
      "title": "Counting independent transversals: maximum degree two, or at most eight rows",
      "group": "choices",
      "claim": "Take n groups of 2d items in which every item clashes with at most d others. If d = 2, or if there are four, five, six, seven or eight groups, there are at least 2dⁿ choices without clashes. With three or more groups, only the ring has so few.",
      "status": "<b>Lean:</b> d = 2 and four to eight groups with the case of equality, the gap for d = 2, the second term for four groups, and that eight groups need three marked rows. <b>Written proofs, not in Lean:</b> the stronger bound for eight groups, using an exact computer check, the examples, and one more term that eight groups need. <b>Computation:</b> a stronger bound for eight groups if all items with clashes in two or more other groups lie in one group, or in two in special position.",
      "source": "https://github.com/Sinity/independent-transversals/tree/357dc02dc51a1b75b7bd86ea021aa62d52927821/lean-few-rows",
      "lean": true,
      "pdf": "../papers/degree-two-or-seven-rows.pdf",
      "record": "https://hexagonmath.org/2612.06302",
      "context": "The six-row example satisfies both small-parameter hypotheses. To see the difference, keep four labels per row and go to nine rows. Now only the degree hypothesis applies. Seven rows of twenty labels instead use only the row hypothesis."
    },
    {
      "slug": "weighted-cuts-paper",
      "title": "A weighted counting conjecture for independent transversals",
      "group": "choices",
      "claim": "Take groups of 2d items in which every item clashes with at most d others. The conjecture says that there are at least 2dⁿ ways to choose one item from each of the n groups without a clash. We study a stronger version in which the items have weights, and prove it for six kinds of arrangements and for everything glued together from them.",
      "status": "<b>Lean:</b> the weighted version for forests of groups and for five of the six kinds taken alone, and the bound for small bundles. <b>Written proofs, not in Lean:</b> the sixth kind, gluing different kinds, and everything about smallest counterexamples.",
      "source": "https://github.com/Sinity/independent-transversals/tree/490decb0972911a5b5d4e48c38121f4e76310745/lean-weighted-classes",
      "lean": true,
      "pdf": "../papers/weighted-counts.pdf",
      "record": "",
      "context": "Choose one item from each group at random. The choice counts as 0 if it has a clash, and otherwise as the product of the weights of its items. Z(w) is the mean of this number, and gᵢ(w) the geometric mean of the weights in group i. If all weights are 1, the inequality says that a random choice has no clash with probability at least 2¹⁻ⁿ. That is the bound 2dⁿ."
    },
    {
      "slug": "six-tests",
      "title": "Six tests decide weighted choices in four rows",
      "group": "choices",
      "claim": "Four rows of labels have total mass two each. Labels of mass 1/2 have at most two conflicts each, and labels of mass 1/3 form disjoint four-cliques. Which linear corrections, in six statistics, can be added to the lower bound for the mass of choices of one label per row without conflicts? Six explicit systems test every one, and no smaller collection does.",
      "status": "<b>Lean:</b> both sets of tests, their minimality, the bound with its margin, and equality in the cases given. <b>Written proof, not in Lean:</b> that mixed systems have no other case of equality, and equality after splitting labels.",
      "source": "https://github.com/Sinity/independent-transversals/tree/697464e0eff5725f6256143c58f73e04ef3abe51/lean-five-tests",
      "lean": true,
      "pdf": "../papers/six-tests.pdf",
      "record": "",
      "context": "Without cliques, each of five proposed inequalities fails on its own example. No graph can refute two of these particular inequalities. A collection of four graphs must therefore miss at least one."
    },
    {
      "slug": "boundary-queries",
      "title": "Boundary queries for weighted independent transversals",
      "group": "choices",
      "claim": "Several known graphs are glued to the same unknown graph along shared groups of items. One call returns, for one of them, the total weight of all choices of one item from each group without a clash. How many calls are needed to know these totals for all of the graphs?",
      "status": "<b>Written proofs, not in Lean:</b> all theorems. <b>Lean:</b> only the finite counting argument behind the lower bound, under explicit assumptions. <b>Computation:</b> exact checks of the small examples, which no proof uses.",
      "source": "https://github.com/Sinity/independent-transversals/blob/49cb8fe5d3842bbe66e6348202e7b2c0c96bf7c5/lean-boundary-queries/Adaptive.lean",
      "lean": true,
      "pdf": "../papers/boundary-queries.pdf",
      "record": "",
      "context": "In the drawing three extra groups can be added to a known graph or left out. Let F be the total without them, F₂ the total with the second group, F₂₃ the total with the second and the third, and so on. The unknown graph is the same in all eight cases."
    },
    {
      "slug": "two-inequalities",
      "title": "An inequality for deleting one row",
      "group": "choices",
      "claim": "Take n groups of 2d items in which every item clashes with at most d items of other groups. Choose one item from each group without a clash. It is conjectured that there are always at least 2dⁿ ways. Leave out one group, count again, and divide by dⁿ⁻¹. We conjecture that the reciprocals of these n numbers have sum at most 1. For all systems, also with weights, this would give more than dⁿ ways. We prove it for at most seven groups, and for any number of groups if the groups that clash with each other form trees, or graphs with at most one cycle in each component.",
      "status": "<b>Lean:</b> at most seven groups, trees, groups that clash with at most two others, at most 4d²/(n − 1)² clashes between any two of n ≥ 3 groups, and what follows from the inequalities. <b>Written proofs, not in Lean:</b> with exact computations, at most one cycle per component including the equality cases, and the values with equality for seven groups in general; without them, subdivisions that satisfy the conditions of Theorem 1.3(d), and the bounds for cacti in Theorem 1.5.",
      "source": "https://github.com/Sinity/independent-transversals/tree/bee3e1abf8a9935fcf7d8898eb102bbc0bcc9b4f/lean-two-inequalities",
      "lean": true,
      "pdf": "../papers/deleted-rows.pdf",
      "record": "https://hexagonmath.org/2612.07419",
      "context": "Normalize each row to mass two. Let Dᵢ be the total weight of legal choices after deleting row i. A small Dᵢ makes a large contribution. The reciprocal sum therefore detects a single hard deletion even when the arithmetic mean looks comfortable."
    },
    {
      "slug": "union",
      "title": "Independent transversals under a union condition",
      "group": "choices",
      "claim": "For any two clashing items, let the items that clash with at least one of them be at most as many as one group contains. For up to five groups we prove a lower bound for the number of choices without clashes that cannot be improved in general.",
      "status": "<b>Lean:</b> all theorems except Theorems 2.2, 3.6 and 5.6. <b>Written proofs, not in Lean:</b> these three. For three groups, Theorem 3.6 also uses a certificate that a program checked.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-union",
      "lean": true,
      "pdf": "../papers/union-transversals.pdf",
      "record": "https://hexagonmath.org/2612.06339",
      "context": "Give each row five labelled columns and forbid using the same column twice. A legal selection is a permutation of the columns. For a conflicting pair, the union of their neighbourhoods consists of the five labels of that column, including the pair itself."
    },
    {
      "slug": "free-rows",
      "title": "Clear rows: a counting conjecture for independent transversals",
      "group": "choices",
      "claim": "Choose one item from each of <i>n</i> groups at random, then pick <i>m</i> of the groups at random, but not all. We conjecture: with probability at least 1/2<sup><i>m</i></sup> none of the picked groups takes part in a clash. We prove this if <i>n</i> is at least 3000<i>m</i>, and for <i>m</i> up to 4.",
      "status": "<b>Lean:</b> all theorems, corollaries and propositions outside Section 13. <b>Written proofs, not in Lean:</b> Section 13, on choices in only <i>k</i> groups. <b>Computation:</b> a counterexample with 1002 groups to a stronger inequality. <b>Open:</b> most smaller <i>n</i> for <i>m</i> from 5 on.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-free-rows",
      "lean": true,
      "pdf": "../papers/clear-rows.pdf",
      "record": "https://hexagonmath.org/2612.06839",
      "context": "Suppose exactly C rows have no conflict in a particular draw. Sampling m rows without replacement succeeds in precisely the fraction shown. Averaging this ratio over draws converts the question to one about the distribution of C."
    },
    {
      "slug": "ring-sums",
      "title": "The ring minimizes weighted sums",
      "group": "choices",
      "claim": "Choose at most one item from each of n groups of 2d. Each item clashes with at most d items in other groups. Every clash multiplies the weight of a choice by 1 − u. When does the ring, in which each group clashes with its two neighbours, give the smallest total weight? For n ≥ 3 and 0 ≤ u ≤ 0.72, any nonnegative weight for empty groups works. For larger u up to 1, a weight of at least 0.9d(u − 0.72) per empty group suffices.",
      "status": "For forbidden clashes, <b>Lean</b> verifies the total bound through t = 6300/1369 and the equality case for n ≥ 3 and t > 0 in this range. For every t > 0 it gives the infimum of the probability of using one group over all finite weighted systems. The extension to fractional costs and the full stability table have <b>written proofs</b>. Lean also covers every u when empty groups have weight at least ud/2, u up to 1/220 without empty groups, k = 3, and k = 4 with at least five groups. In the appendix Lean checks only the parity counts.",
      "source": "https://github.com/Sinity/independent-transversals/blob/6fbd16d08892226bf61f76ac5254aa4c47b4a2d5/lean-partial-counts/README.md#total-weight-and-row-probabilities",
      "lean": true,
      "pdf": "../papers/ring-sums.pdf",
      "record": "",
      "context": "Here every group has mass 2 and we choose one item from every group. At u = 0 the ring has total weight 2ⁿ, since clashes cost nothing. At u = 1 the total is 2, one for each direction around the ring. The theorem says that no other system has a smaller total for u up to 0.72."
    },
    {
      "slug": "half-load",
      "title": "Independent choices with load one half",
      "group": "choices",
      "claim": "Make n random choices independently. If for every possible outcome of each choice the probabilities of a conflict with the others add up to at most 1/2, then there is no conflict at all with probability at least 1/9.42ⁿ. If more than 1/2 is allowed, a conflict can be certain.",
      "status": "<b>Lean:</b> the main theorem, the bounds for at most seven choices and for unlikely conflicts, the bounds for lists and matchings, and the limits beyond which the main theorem fails. For cycles Lean proves the first case from inequalities for rows and paths. <b>Written proofs, not in Lean:</b> those inequalities, the second case for cycles, the bound 0.82ⁿ and Theorem 6.1.",
      "source": "https://github.com/Sinity/independent-transversals/tree/c929e1343e940a5d09716e0cbbc9338d2bf02322/lean-half-load",
      "lean": true,
      "pdf": "../papers/half-load.pdf",
      "record": "",
      "context": "Condition on one label. Each conflicting label has probability 1/(2d) under uniform choice in its own row. Summing at most d of these terms gives the half-load hypothesis. This application uses a bound for every possible label."
    },
    {
      "slug": "percolation",
      "title": "When does an independent transversal survive?",
      "group": "choices",
      "claim": "Keep each item with the same probability, independently of the others. How likely is it that a choice without clashes is still left? In the ring the chance is 2qⁿ − q²ⁿ, where q is the chance that at least one of d given items is kept. No system does worse if its groups are linked like a forest, if it is built from simple systems by splitting groups, or if nearly all items are kept.",
      "status": "<b>Lean:</b> parts of the proofs, among them the induction for forests and the counting lemma for families of sets. The step from graphs to these statements and the topological argument are written proofs. <b>Open:</b> general systems at a general probability.",
      "source": "https://github.com/Sinity/independent-transversals/tree/9fc51331ca99b14484f108041df78605cd9974fa/lean-percolation",
      "lean": true,
      "pdf": "../papers/percolation.pdf",
      "record": "",
      "context": "A choice without clashes in the ring uses the same half of every group. Such a half survives if at least one of its d items is kept, which has probability q. The two halves use different items, so the two chances are independent, and the formula follows."
    },
    {
      "slug": "few-agreements",
      "title": "Independent transversals with few agreements",
      "group": "choices",
      "claim": "Take n groups of 2d items. Each item clashes with at most d others. Start with any choice of one item per group without clashes. By changing one group at a time and avoiding clashes throughout, you can reach more than (d/4.71)ⁿ choices. More is true. Among them one can pick a choice at random so that it seldom agrees with any choice fixed in advance.",
      "status": "<b>Lean:</b> the count with 4.71 and the bound on agreements for every weight and every parameter (Theorem 1), and the bound for groups that are too small with a weaker constant. <b>Written proofs, not in Lean:</b> the numbers for single d, the class with the sharp bound, the consequences for colourings, matchings and random variables, and the limit of the method. <b>Computation:</b> the numerical steps and the examples use exact arithmetic. <b>Open:</b> 2dⁿ.",
      "source": "https://github.com/Sinity/independent-transversals/tree/c929e1343e940a5d09716e0cbbc9338d2bf02322/lean-helper-bounds",
      "lean": true,
      "pdf": "../papers/few-agreements.pdf",
      "record": "",
      "context": "Draw a legal choice τ at random and let σ be the legal choice for which V is smallest. This σ agrees with τ as rarely as possible. Every legal change of σ then makes V larger or keeps it equal. That is a strong condition, and it can be used for one, two or three rows at a time."
    },
    {
      "slug": "one-law",
      "title": "One law for every projection of an independent transversal",
      "group": "choices",
      "claim": "Take one item from each group of 2d. Each item clashes with at most d others. We look for one random rule such that two independent draws agree on any s given groups with probability at most 1/(2d<sup>s</sup>), for all sets of groups at once. Such a rule exists if the graph of the groups is a forest, if the clashes of each item lie in one other group, if d = 2 and the graph of the groups is a cactus, and if the groups form bounded blocks with forests inside and thin links between them.",
      "status": "<b>Lean:</b> the cases of forests, cacti and blocks in full, and the splitting lemma for the second case. <b>Written proofs, not in Lean:</b> the rest of the second case, attaching systems, the general form of the block theorem and the sharpness of the exponent 2.",
      "source": "https://github.com/Sinity/independent-transversals/blob/066de9d91617d6bfdea6c3e43ef4b74140833d4d/lean-one-law/README.md",
      "lean": true,
      "pdf": "../papers/one-law.pdf",
      "record": "",
      "context": "Draw twice from the table. To see the same cell both times, square its probability. Adding those squares gives the chance that both groups match. To check just one group, first add along each row or each column, then square and add. That gives 1/4."
    },
    {
      "slug": "pointwise",
      "title": "Pointwise bounds for random independent transversals",
      "group": "choices",
      "claim": "Take one item from each group of 2d. Each item clashes with at most d others. Is there a random choice without clashes in which any s given items from different groups appear together with probability at most 1/(2d<sup>s</sup>)? Not always. It exists if every item has only a small fixed share of d clashes with any single group.",
      "status": "<b>Written proofs</b>, with exact computations for up to four groups and for the finite examples. <b>Lean</b> checks that six clashes are too many and the arithmetic of adding a group. The theorem for small shares of clashes is not in Lean.",
      "source": "https://github.com/Sinity/independent-transversals/tree/066de9d91617d6bfdea6c3e43ef4b74140833d4d/lean-energy/OrderedLaws",
      "lean": true,
      "pdf": "../papers/pointwise.pdf",
      "record": "",
      "context": "The first group gives a number three times in four. On each such history the cap forces a fair choice between the two remaining items. The second star already exceeds its target of 1/4."
    },
    {
      "slug": "johnson",
      "title": "The sharp vertex deletion bound for Hamilton paths in Johnson graphs",
      "group": "choices",
      "claim": "For 2 ≤ k ≤ n − 2, list the k-element subsets of an n-element set, exchanging one element per step. Even if any k(n − k) − 3 subsets are forbidden, you can still visit every remaining subset exactly once with any two distinct prescribed ends.",
      "status": "The proof uses finite cases. Two independent programs each construct and check 21,380 paths. No Lean proof.",
      "source": "https://github.com/Sinity/hamilton-cycles/blob/dd301929f3366568d3643ce83ee84be7d8e65837/johnson/johnson.tex",
      "lean": false,
      "pdf": "../papers/johnson.pdf",
      "record": "",
      "context": "Remove 123, 134, 146, 345, 356 and 456 from the triples on six elements. Lü and Liu report no spanning path from 235 to 245. The count above gives the number of such paths."
    },
    {
      "slug": "halin",
      "title": "How many Hamilton cycles can a Halin graph have?",
      "group": "choices",
      "claim": "Join the leaves of a plane tree in order around its rim. Among trees without degree-two vertices, which give the most Hamilton cycles? A recurrence gives the maximum and a tree attaining it for every order from four onward.",
      "status": "The proof uses 164 exact checks. Direct enumeration agrees on 988 trees through order twelve. No Lean proof.",
      "source": "https://github.com/Sinity/hamilton-cycles/blob/90aa5323a58186706721ad3e3416d664161dad31/halin/halin.tex",
      "lean": false,
      "pdf": "../papers/halin.pdf",
      "record": "",
      "context": "Cut the edge leading to the parent. Two rim edges also leave the branch. A tour must cross the cut a positive even number of times."
    },
    {
      "slug": "fair-coins",
      "title": "Fair coins for families with odd upper counts",
      "group": "families",
      "claim": "Visit proper subsets from largest to smallest. Toss a fair coin to decide membership whenever the number of already chosen strict supersets is even. Otherwise skip the set.",
      "status": "<b>Lean</b> counts the coin strings giving each output for a general decision rule. The subset interpretation and limit theorems have written proofs.",
      "source": "https://github.com/Sinity/odd-upper-counts/blob/921d9926fe9e9979e3d10219eab0816233a8d5b1/families/Coins.lean",
      "lean": true,
      "pdf": "../papers/fair-coins.pdf",
      "record": "",
      "context": "A forced decision costs no toss."
    },
    {
      "slug": "odd-upper-sets",
      "title": "Counting subsets with odd upper counts",
      "group": "families",
      "claim": "In how many families of sets is every member contained in an odd number of members? Every set counts itself. For subsets of an n-element set the number of such families is (3/2 + o(1))<sup>2ⁿ</sup>. This answers a question of Mikhail Tikhomirov.",
      "status": "<b>Lean:</b> the theorem for families of sets, completely. <b>Written proof, not in Lean:</b> powers of other posets and the stricter count.",
      "source": "https://github.com/Sinity/odd-upper-counts/blob/55aaa3df6f2f29911e438209c3a6d1b223fab857/odd-upper-sets/README.md#what-lean-proves",
      "lean": true,
      "pdf": "../papers/odd-upper-sets.pdf",
      "record": "",
      "context": "Each of the 2ⁿ subsets can be present or absent. Without the rule there are two choices per subset. With the oddness rule the effective number of choices tends to one and a half. This is a geometric average. It does not assert that the decisions are independent."
    },
    {
      "slug": "pairs",
      "title": "Which pairs of descent sets occur?",
      "group": "families",
      "claim": "Can we prescribe the drops of both a permutation and its inverse? A single comparison of sorted run lengths decides whether such a permutation exists.",
      "status": "<b>Lean</b> proves all results of the paper: the criterion, both conjectures of Jandhyala, and the limit 8/9 of the missing fraction divided by n(3/4)ⁿ. It also proves the next term of the expansion, 4/(25φ⁶)·n³(φ²/4)ⁿ with error O(n²(φ²/4)ⁿ), where φ is the golden ratio.",
      "source": "https://github.com/Sinity/odd-upper-counts/blob/87a0c7ca91f1432937afd9c0f60480613fb1c058/pairs/Statement.lean",
      "lean": true,
      "pdf": "../papers/pairs.pdf",
      "record": "",
      "context": "The number 1 is in position 3, the number 2 in position 1 and the number 3 in position 2. Reading off those positions gives the inverse."
    },
    {
      "slug": "descent-parity",
      "title": "How often is a descent statistic odd?",
      "group": "families",
      "claim": "Write the numbers 1 to n in any order and mark the places where the next number is smaller. For each set of marks, count the orders that produce it. Is this count odd for half of the sets?",
      "status": "<b>Lean:</b> the reduction to the number of ones, for every n, the counts for n = 14 from the recurrence, and the signed sums for chains and cycles of triangles. For fillings of several rows also the sign of the difference, columns of unequal heights and the generating function for two rows. <b>Written proofs, not in Lean:</b> the other main theorems. The table for remainders modulo four was computed by two programs, and the share for seven ones by two independent programs.",
      "source": "https://github.com/Sinity/odd-upper-counts/blob/db199bbd4ef22f80ff4fabe37fcf1f86b6c331c1/descent-parity/README.md#proof-status",
      "lean": true,
      "pdf": "../papers/descent-parity.pdf",
      "record": "",
      "context": "Here k ≥ 4 is the number of ones in the binary form of n, and N is the largest binomial coefficient in row k. So the bound falls doubly exponentially in k."
    },
    {
      "slug": "making-orders",
      "title": "Orders from ballots, polynomials and a shuffle",
      "group": "families",
      "claim": "Several voters rank the same candidates. Are there always two rankings that keep everything on which all voters agree, and that together contain every comparison made by at least half of the voters?",
      "status": "<b>Lean:</b> the counterexamples, the number of rankings that are needed, the polynomials at explicit numbers, and the number of repetitions of the shuffle. <b>Written proofs, not in Lean:</b> the bounds for the degree of the polynomials, and the lists of all cycles of the shuffle. <b>Computation:</b> an exact search shows that eight candidates are not enough.",
      "source": "https://github.com/Sinity/odd-upper-counts/blob/10ab67a90860c3267f9c2a63167c973dd887087e/making-orders/README.md#proof-status",
      "lean": true,
      "pdf": "../papers/making-orders.pdf",
      "record": "",
      "context": "There are K voters, and we want to keep every comparison made by at least h of them. Take any K − h + 1 of their own rankings. At most K − h voters disagree with such a comparison, so one of the chosen rankings contains it. All of them keep what is unanimous."
    },
    {
      "slug": "placing-pieces",
      "title": "Solving permutation puzzles by placing a fraction of the pieces",
      "group": "families",
      "claim": "A puzzle has n pieces, and every move rearranges them. Suppose that for any m pieces and any m target places some move puts these pieces exactly there, wherever the others go. How many moves are needed to reach every arrangement that can be reached at all? Dmytro Taranovsky asked whether a constant times n/m is always enough if m &gt; 3.",
      "status": "<b>Lean:</b> if moves may be undone, a bound that depends only on the share, and an explicit bound with other numbers than in the paper. <b>Written proofs, not in Lean:</b> the explicit bound of the paper, and the result without undoing. <b>Open:</b> whether a constant times n/m is always enough for m &gt; 3.",
      "source": "https://github.com/Sinity/odd-upper-counts/tree/12d59ce370765ace9bb9dd3d06ed9ce5a1d7f034/placing-pieces/lean",
      "lean": true,
      "pdf": "../papers/placing-pieces.pdf",
      "record": "",
      "context": "If two products of moves agree on all but a few pieces, then one followed by the inverse of the other moves only these few pieces. Since we can place m pieces freely, such a small change can be carried to any other place. From small changes everywhere one builds every even arrangement."
    },
    {
      "slug": "cheap-dances",
      "title": "Cheap dances in which everyone meets",
      "group": "families",
      "claim": "Dancers stand in a row. In every step they change places, and the step costs the sum of the distances they move. How cheap is a dance in which every two dancers stand next to each other at some time? On MathOverflow Fumiyo Eda suspected that eight dancers need at least 42, and asked for dances in which only dancers who start close together have to meet.",
      "status": "<b>Lean:</b> the exact cost when no step reverses three dancers, the general bounds, and the dances of cost 42 and 34. <b>Computation:</b> that 34 is least possible, and the exact costs for 3 to 9 dancers. <b>Written proofs, not in Lean:</b> the results on starting distances.",
      "source": "https://github.com/Sinity/odd-upper-counts/tree/a9ae2ddcafb9ffed82a2fa7b4dc5c2d40872d189/cheap-dances/lean",
      "lean": true,
      "pdf": "../papers/cheap-dances.pdf",
      "record": "",
      "context": "One schedule of exchanges is simple. The first dancer stays. The third dancer, the fourth and so on walk one after the other to the second place. On the way each of them passes and meets the dancers in between, and at the end stands next to the first one. This takes 1 + 2 + … + (n − 2) exchanges, and each exchange costs 2."
    },
    {
      "slug": "rooted-factorizations",
      "title": "Rooted factorizations of permutations",
      "group": "families",
      "claim": "Some elements of a finite set are marked, and a permutation maps marked elements to marked elements. When is it a product of two permutations whose cycles each contain exactly one marked element? A question on MathOverflow, asked under the name Marcel, is about all such pairs.",
      "status": "<b>Lean:</b> the criterion for existence, and the formula for one cycle of marked elements. <b>Written proofs, not in Lean:</b> NP-completeness, and the numbers for at most three marked elements. <b>Open:</b> in the other cases the paper has only a sum over characters for the number.",
      "source": "https://github.com/Sinity/odd-upper-counts/tree/db199bbd4ef22f80ff4fabe37fcf1f86b6c331c1/rooted-factorizations/lean",
      "lean": true,
      "pdf": "../papers/rooted-factorizations.pdf",
      "record": "",
      "context": "Join two elements if one of the two factors carries one to the other. The set then falls into parts, and each part consists of whole cycles of the product. Let λ run over the lengths of its marked cycles and μ over those of the other cycles in it. Glue a disc to every cycle of the two factors and of the product. This gives a closed surface with g handles, and counting discs gives the formula. So the number on the left is even and not negative."
    },
    {
      "slug": "rainbow",
      "title": "The sharp third-side threshold for fractionally balanced tripartite matchings",
      "group": "families",
      "claim": "Each triple uses one vertex from each of three groups of sizes n, n and k. Give the triples nonnegative weights of positive total so that all vertices within each group carry equal weight.",
      "status": "<b>Lean</b> proves the matching theorem, the stronger capacity threshold, sharpness and the guarantee of n − 1 edges at the boundary. The classification of reduced optima and the interval construction in Sections 5 and 6 have written proofs.",
      "source": "https://github.com/Sinity/dense-matchings/blob/d098bf121d095cdbd551f95fa69a7ed9812e145e/rainbow/Rainbow.lean",
      "lean": true,
      "pdf": "../papers/rainbow.pdf",
      "record": "",
      "context": "Choose one symbol in each row and column. Each letter and each digit appears twice. Every row and column has three symbols."
    },
    {
      "slug": "tripartite-submatrices",
      "title": "Which submatrices detect tripartite hypergraphs?",
      "group": "families",
      "claim": "In the hypergraphs here every edge joins three vertices. Such a hypergraph is tripartite if its vertices can be coloured with three colours so that every edge has one vertex of each colour. A graph is bipartite exactly when all square submatrices of its incidence matrix have determinant 0, 1 or −1. On MathOverflow Erel Segal-Halevi asks whether a weaker property of the matrix singles out the tripartite hypergraphs.",
      "status": "<b>Lean:</b> no test of single square submatrices is enough, the test with more rows is enough, and for every odd q ≥ 3 that many rows are needed. <b>Written proofs, not in Lean:</b> the remarks on linear programs, complexity and balanced matrices. <b>Open:</b> the paper does not settle the least number of rows for even q.",
      "source": "https://github.com/Sinity/dense-matchings/tree/0d201ab00c9be2c1172c8a390a3b088559f748a5/tripartite-submatrices/lean",
      "lean": true,
      "pdf": "../papers/tripartite-submatrices.pdf",
      "record": "",
      "context": "Take some rows of an incidence matrix and colour them so that the ones in each column have different colours. Then the submatrix occurs in a tripartite hypergraph: for every colour that is missing in a column, add a new vertex that lies only in this edge. So a submatrix is harmless exactly when its rows can be coloured in this way."
    },
    {
      "slug": "perfect-matchings",
      "title": "How many perfect matchings? Comparison with the random count",
      "group": "families",
      "claim": "A perfect matching splits the vertices of a graph or hypergraph into edges. If a random fraction p of all possible edges is present, the expected number of perfect matchings is a simple power of p times the largest possible number. How far can other graphs be from this value?",
      "status": "<b>Lean:</b> the theorem on hypergraphs of large minimum degree, in full and without further assumptions, by a different proof. <b>Written proof, not in Lean:</b> the other theorems, and the shorter proof in the paper, which uses published theorems of Kwan, Safavi and Wang and of Kühn, Osthus and Townsend.",
      "source": "https://github.com/Sinity/dense-matchings/blob/cd596861050ae333cc04536f67b04380f3490f28/perfect-matchings/README.md#what-lean-proves",
      "lean": true,
      "pdf": "../papers/perfect-matchings.pdf",
      "record": "",
      "context": "Nine points can be split into three blocks of three in 280 ways. If each block is allowed with probability 2/3, the expected number of allowed splittings is 280 · (2/3)³, about 83. The theorem says that for many points no list with the degree condition falls far below this expectation, measured per point."
    },
    {
      "slug": "bent-strips",
      "title": "Domino tilings of bent strips and Latin squares with several symbols in a cell",
      "group": "families",
      "claim": "Three equal squares form a straight strip or an L. Which shape has more tilings by dominoes? And how many square tables have two different symbols in each cell, so that every symbol occurs exactly twice in each row and column?",
      "status": "<b>Written proofs, not in Lean:</b> all theorems.",
      "source": "https://github.com/Sinity/dense-matchings/blob/3378c8a6b397ade3a41cead0a00caf2d0583285b/bent-strips/bent-strips.tex",
      "lean": false,
      "pdf": "../papers/bent-strips.pdf",
      "record": "",
      "context": "For three squares of side 2 the strip has 13 tilings and the L has 12, so the ratio is about 0.92. For side 2n it falls very slowly. At n = 1280 it is still about 0.61."
    },
    {
      "slug": "matchings-and-factors",
      "title": "Perfect matchings in random graphs and in cubic graphs, and edge colourings",
      "group": "families",
      "claim": "Three questions about perfect matchings. Is a sum in the classic proof of Erdős and Rényi as small as they write? Which cycle lengths can all 2-factors of a cubic graph share? And are partitions into vertex covers rarer than edge colourings?",
      "status": "<b>Written proofs, not in Lean:</b> all theorems. <b>Computation:</b> Section 3 uses computations for the census, residue list and Coxeter rank. A note on Left to Solve found the failure of the displayed bound earlier, and it was then proved there in Lean. A graph with the cycle lengths 14, 14 and 30 also has an earlier Lean proof there.",
      "source": "https://github.com/Sinity/dense-matchings/blob/06e56917d89eca21763af4dbfe367b07c54d1372/matchings-and-factors/matchings-and-factors.tex",
      "lean": false,
      "pdf": "../papers/matchings-and-factors.pdf",
      "record": "",
      "context": "Take any perfect matching out of the Petersen graph. Two cycles with 5 vertices each remain. Choose four vertices of which no two are neighbours, like the yellow ones in the picture. Each of the two cycles always contains exactly 2 of them."
    },
    {
      "slug": "surface-matchings",
      "title": "Prescribed permanents and perfect matchings on surfaces",
      "group": "families",
      "claim": "Every edge of a bipartite graph joins a black vertex to a white one, and a perfect matching pairs up all vertices along edges. How small can such a graph be if it has exactly 2ⁿ perfect matchings and lies on a given surface without crossings? In the plane it needs n + 1 vertices of each colour, and that is enough. On the torus it is n for all n ≥ 5.",
      "status": "<b>Lean:</b> the table for every N ≥ 1 with bounds on its size and its zeros, the 32 matchings of the graph in the drawing, and the doubling step. <b>Written proofs, not in Lean:</b> everything about surfaces, smallest sizes and growth. For the plane, weaker bounds were stated by romechenko and proved in Lean by muhuuh earlier on Left to Solve.",
      "source": "https://github.com/Sinity/dense-matchings/tree/24174ea655b55caba824cea621dfd2ee6dbb5360/surface-matchings/lean",
      "lean": true,
      "pdf": "../papers/surface-matchings.pdf",
      "record": "",
      "context": "In the graph of the drawing one white vertex has only two neighbours. If it is matched with the first one, the rest can be completed in 18 ways, and with the second one in 14 ways. Together this gives 32 perfect matchings."
    },
    {
      "slug": "collapsible-hypertrees",
      "title": "Collapsible hypertrees",
      "group": "hypertrees",
      "claim": "A hypertree made of triangles is collapsible if it can be taken apart by always removing a triangle that has an edge of its own. How rare is that? The number of collapsible hypertrees on n points grows like cn to the power n²/2, with a constant c between 0.762 and 0.797. For all hypertrees this constant is about 0.841. So from dimension two on a random hypertree is collapsible with exponentially small probability.",
      "status": "<b>Lean:</b> for every fixed dimension d ≥ 2 the growth rates of the numbers of all hypertrees and of the collapsible ones, with bounds for the constant, and so the exponentially small probability, a conjecture of Linial and Peled. Also the exchanges for triangles and for at most d + 3 points, and the answer for triangles in any order. <b>Written proofs, not in Lean:</b> that the constant in Lean, a limit of finite problems, is the one defined in the paper, and the other theorems, among them the results on cubes. <b>Open:</b> the exact constant, exchanges in dimension three and higher with more than d + 3 points, and whether random exchanges mix quickly.",
      "source": "https://github.com/Sinity/hypertrees/blob/f9e79c756a9879d6e264a2b892fd82e76d7d3e57/README.md#proof-status",
      "lean": true,
      "pdf": "../papers/collapsible-hypertrees.pdf",
      "record": "",
      "context": "For fixed dimension d ≥ 2 and sufficiently many vertices, a positive constant c<sub>d</sub> works. Here T counts all labelled rational hypertrees and C counts the collapsible ones. Each hypertree has s top faces. The scale of the exponent is therefore quadratic in n for triangles."
    },
    {
      "slug": "bases",
      "title": "Entropy bounds for the number of bases",
      "group": "hypertrees",
      "claim": "Hypertrees on n points all have the same number of faces. How many sets of this size are hypertrees? If the dimension grows in proportion to n, the logarithm of their number is almost that of all sets of this size. The relative error is at most a constant times n<sup>−1/89</sup> log n.",
      "status": "<b>Written proof, not in Lean:</b> all theorems. A second bound works for every matroid and gives a weaker estimate for hypertrees over every field.",
      "source": "https://github.com/Sinity/hypertrees/blob/04bf9610997c7f7995aef7ada623e7e1dcaedbaf/bases.tex",
      "lean": false,
      "pdf": "../papers/bases.pdf",
      "record": "",
      "context": "Here B is the number of bases among the sets of r out of M elements. A random basis is drawn one element at a time from a projection matrix. At the start all elements are equally likely."
    },
    {
      "slug": "uniform-hypertrees",
      "title": "Uniform hypertrees and simplicial forests",
      "group": "hypertrees",
      "claim": "Fill in triangles on n points so that no combination of them has zero boundary. Such a set is a forest, and a largest forest is a hypertree. How many are there, and what does a random one look like near a typical edge? The paper answers both questions for hypertrees, for forests with any number of triangles, and in every dimension.",
      "status": "<b>Lean:</b> the growth rate of the number of hypertrees on n points in every fixed dimension d ≥ 2, and the rank of the boundary matrix. <b>Written proofs, not in Lean:</b> the local limits, the forests, the core, and the count for cubes. <b>Open:</b> the narrow window around the threshold density.",
      "source": "https://github.com/Sinity/hypertrees/blob/f9e79c756a9879d6e264a2b892fd82e76d7d3e57/README.md#proof-status",
      "lean": true,
      "pdf": "../papers/uniform-hypertrees.pdf",
      "record": "",
      "context": "For triangles d = 2, λ ≈ 2.149 and x ≈ 0.284. A typical edge belongs to L + K triangles, where L is a Poisson variable of mean λ conditioned to be positive, and K is an independent Poisson variable of mean dx. The average is d + 1 = 3, since a hypertree has almost as many triangles as there are edges, and every triangle has three sides."
    },
    {
      "slug": "covers",
      "title": "Covers and connected covers in regular linear hypergraphs",
      "group": "hypertrees",
      "claim": "Take n points and pick random triangles on them, as many as a hypertree has. Suppose every edge happens to lie in one of the triangles. Is the result likely to be a hypertree? Gil Kalai asked this in 2008. The answer is no. The chance is exponentially small in the number of edges, even if the triangles also hang together through common edges. The same is true in every higher dimension.",
      "status": "<b>Written proof, not in Lean:</b> the whole result.",
      "source": "https://github.com/Sinity/hypertrees/blob/af2f338f12a03cec56cb57c690acdd8b18372fa8/covers.tex",
      "lean": false,
      "pdf": "../papers/covers.pdf",
      "record": "",
      "context": "This is the case of triangles, and D is the number of edges on n points. There are far more ways to cover all edges than to build a hypertree. Asking for a connected cover changes the constant by only about 0.0002."
    },
    {
      "slug": "sparse-homology",
      "title": "Torsion and finite coefficients in sparse random complexes",
      "group": "hypertrees",
      "claim": "Join every pair of n points and keep each possible triangle with probability c/n. Can twice a loop be a boundary when the loop itself is not? Łuczak and Peled conjectured that away from one critical density this does not happen. Below that density they were right. Above it they were not.",
      "status": "<b>Written proof, not in Lean:</b> the whole result. <b>Open:</b> the critical window and upper bounds for the torsion above it.",
      "source": "https://github.com/Sinity/hypertrees/blob/046b5a87bbffb4e5edd950e2d450e2f7b9de1b9e/sparse-homology.tex",
      "lean": false,
      "pdf": "../papers/sparse-homology.pdf",
      "record": "",
      "context": "Suppose the rest of the complex fills the white star modulo 2 and no other triangle uses a gold edge. Subtract that filling from the band, take the boundary over the integers and halve the coefficients. This gives a cycle h."
    },
    {
      "slug": "hypertree-torsion",
      "title": "Torsion of uniform hypertrees and permanents of 1-out complexes",
      "group": "hypertrees",
      "claim": "Every edge on n points picks one triangle that contains it, at random. In how many ways can you now give each picked triangle an edge of its own? Linial and Peled asked whether the local picture around a typical edge gives a bound. It gives more: it determines the logarithm of this number up to an error that is small compared with the number of edges. The same constant gives the size of the finite group, the torsion, that a random hypertree hides if hypertrees with a large group are favoured in the usual way. All this holds in higher dimensions too.",
      "status": "<b>Written proof, not in Lean:</b> the whole result. The two constants have only been estimated numerically. <b>Open:</b> the typical size of the group when all hypertrees are equally likely.",
      "source": "https://github.com/Sinity/hypertrees/blob/5e7fcc138db3ce2c57c46d8305c230b9cc655bf3/hypertree-torsion.tex",
      "lean": false,
      "pdf": "../papers/hypertree-torsion.pdf",
      "record": "",
      "context": "|H| is the size of the group, and both bounds hold up to small errors in the exponent. For triangles D is the number of edges, I is about 0.173 and g about 0.00014. The gap is small, but it is multiplied by D."
    },
    {
      "slug": "binary",
      "title": "The binary homology of determinantal hypertrees",
      "group": "hypertrees",
      "claim": "Take a random two-dimensional hypertree, weighted by the square of its torsion. How large is its homology modulo 2? In the limit it has two parts: a Poisson number of small odd cycles with branches, and the corank of a large random binary matrix whose shape depends on that number.",
      "status": "<b>Written proof, not in Lean:</b> all theorems. <b>Computation:</b> exact checks of small cases, which are not part of the proof.",
      "source": "https://github.com/Sinity/hypertrees/blob/4e30954fcf0f563738196ac308373942a99b0b87/binary.tex",
      "lean": false,
      "pdf": "../papers/binary.pdf",
      "record": "",
      "context": "A small graph gives a class if every triangle of the hypertree contains an even number of its edges. With probability tending to one, such a small graph is made of pieces with exactly one cycle, and this cycle is odd. If it is a triangle, a branch starts at each of its corners. The number of these pieces has the mean Λ."
    },
    {
      "slug": "word-probabilities",
      "title": "Word probabilities of determinantal processes",
      "group": "entropy",
      "claim": "A function on the circle or the torus with values between 0 and 1 defines a random pattern of zeros and ones, a determinantal process. Its Rényi entropy per site converges for every positive order, whatever the function is.",
      "status": "<b>Lean:</b> the whole of Theorem 1 on the entropy rates, and the counterexample on two sites. <b>Written proofs, not in Lean:</b> likely words, random frequencies, common words and the threshold 3/2. <b>Open:</b> a general criterion for almost sure convergence of the longest common word.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/cd49650761bfcc432d31f875a4cf164ac58cf89e/word-probabilities/README.md#what-lean-proves",
      "lean": true,
      "pdf": "../papers/word-probabilities.pdf",
      "record": "",
      "context": "After dividing the determinant columns by four, each becomes a probability distribution. The second is the product of the marginals of the first. Differentiating the difference of the powered sums at one brings down a logarithm. What remains is mutual information."
    },
    {
      "slug": "one-dependent-memory",
      "title": "How much memory does a one-dependent sequence need?",
      "group": "entropy",
      "claim": "In a one-dependent sequence the letters before and after any single place are independent. A predictor who reads all earlier letters can still gain from the distant past. How much is lost with only w reads before each guess? For n places and q letters the largest total loss is exactly ⌊n/(w + 2)⌋ · log₂ q bits.",
      "status": "<b>Lean:</b> the exact largest loss for any alphabet, any number of reads at each place and any weights, complete. <b>Written proofs, not in Lean:</b> everything else. <b>Computation:</b> the constant 0.3459 with exact bounds, and finite examples. <b>Open:</b> the best constant for all stationary one-dependent bits.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/beaae9a311db39e06457fbcba452c1a7b4f3f799/one-dependent/README.md#what-lean-proves",
      "lean": true,
      "pdf": "../papers/one-dependent-memory.pdf",
      "record": "",
      "context": "A guess that may use w reads owns the interval of w + 2 symbols that ends with it. Suppose that it loses something. Then this loss can be charged to all symbols of the interval, and no symbol ever pays more than its own entropy. Disjoint intervals therefore give the largest total."
    },
    {
      "slug": "long-run-variance",
      "title": "The sharp power for long-run variance on the half-integer lattice",
      "group": "entropy",
      "claim": "Take a random sequence of half-integers, such as −3/2 or 1/2, with mean zero and the same law everywhere. Groups of values with a gap between them are independent, but neighbours may influence each other. The variance of a long sum grows in proportion to the number of terms. How small can the growth per term be?",
      "status": "<b>Written proofs, not in Lean:</b> all theorems. <b>Open:</b> whether the logarithms are needed.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/7377d2d46a856f679d8b61aa1fc7664443456452/long-run-variance/variance.tex",
      "lean": false,
      "pdf": "../papers/long-run-variance.pdf",
      "record": "",
      "context": "Let every value be xᵢ = vᵢ + yᵢ − yᵢ₋₁, with a half-integer vᵢ and whole numbers yᵢ, all chosen independently. Neighbouring values share one y, and values further apart share nothing. In a long sum the y cancel, except for the first and the last. So the growth per term is the variance of a single vᵢ."
    },
    {
      "slug": "markov-and-ruin",
      "title": "Merged Markov chains, a Markov-like system, moving averages and ruin",
      "group": "entropy",
      "claim": "Four questions about random processes. Does merging two states of a Markov chain lower its long-run cost in one of the two directions? Does a system of equations that resembles the equations of a stationary distribution have a unique solution? Is a moving average stationary only if its innovations are? And what does a reserve that survives for a long time pay on average, when the claims have infinite mean?",
      "status": "<b>Written proofs, not in Lean:</b> all theorems. <b>Computation:</b> the example with four variables, exactly. The claim for two merged states and the certainty of ruin were proved earlier in Lean on Left to Solve. <b>Open:</b> whether the iteration converges from every positive starting point.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/f8f2a4c34353a232eca007bd1516dd7e0505192e/markov-and-ruin/markov-and-ruin.tex",
      "lean": false,
      "pdf": "../papers/markov-and-ruin.pdf",
      "record": "",
      "context": "A machine works for an hour and then fails. Half of the failures are small and cost 1 for one hour. The others are large and cost 4 per hour, and after each such hour the repair is finished with probability 1/2. In the long run this costs 9/5 per hour."
    },
    {
      "slug": "two-copies",
      "title": "Two independent copies of a Markov chain: right spectral gaps and point-start variance",
      "group": "entropy",
      "claim": "Two questions about Markov chains. Suppose that for every quantity the correlation between its value now and one step later stays below a fixed number smaller than 1. Is this also true for two independent copies of the chain that move at the same time? And if the chain starts at a fixed state, does the variance of an eigenfunction always grow?",
      "status": "<b>Lean:</b> the example with four states, in discrete time. <b>Written proofs, not in Lean:</b> all theorems, that four states are necessary, and everything in continuous time.",
      "source": "https://github.com/Sinity/determinantal-entropy/tree/7de2e55fadf046f5ba0f9ab94fefd1766cf7f2db/two-copies/lean",
      "lean": true,
      "pdf": "../papers/two-copies.pdf",
      "record": "",
      "context": "Take a clock whose hand moves on by one hour in every step. Two such clocks can show different times, but the difference never changes. So the pair keeps a quantity forever, although a single clock keeps none except the constants. The theorem says that this is the only way: if one chain has a positive gap and the pair has none, then the states carry such a clock."
    },
    {
      "slug": "exchangeable-arrays",
      "title": "Skorokhod representations for exchangeable arrays",
      "group": "entropy",
      "claim": "A sequence of random graphs approaches a limit in the sense that small samples do. Can we put all of them and the limit on the same vertices, so that every edge finally agrees with the limit? Each graph together with the limit should be exchangeable: a relabelling of the vertices changes no probability. And what if the whole sequence together must have this symmetry?",
      "status": "<b>Written proofs, not in Lean:</b> all results about graphs and arrays. Lean has checked only a finite version of the estimates in Lemma 10, for rational weights. The public folder does not contain this code.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/a3cc05594a41777d23addc871d5d94143cee4c78/exchangeable-arrays/exchangeable-arrays.tex",
      "lean": false,
      "pdf": "../papers/exchangeable-arrays.pdf",
      "record": "",
      "context": "Let a fair coin decide every edge of the limit. For the n-th random graph let dₙ be the smallest possible probability that a given edge differs from the limit, when this graph and the limit are exchangeable together. If dₙ tends to 0, all edges can settle down in the first sense."
    },
    {
      "slug": "walk-hulls",
      "title": "Convex hulls of random walk endpoints",
      "group": "entropy",
      "claim": "Random walks start at zero and take independent steps with the same law and mean zero. At every time take the convex hull of the positions of d walks in d dimensions. In the plane this is a segment. Must it meet the unit ball again and again? Keivan Karai asked this on MathOverflow for walks on a lattice. Tomás Correia found two walks in the plane for which the answer is no.",
      "status": "<b>Written proofs, not in Lean:</b> all theorems. <b>Computation:</b> finite checks of single estimates, which prove no theorem. <b>Open:</b> the exact value of c at which escape becomes possible.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/483308ff4489152a195aea7c2e1890efb8eb5d34/walk-hulls/paper.tex",
      "lean": false,
      "pdf": "../papers/walk-hulls.pdf",
      "record": "",
      "context": "Let a walk go up by 1 with probability 1 − p, and with the small probability p let it fall by (1 − p)/p. The mean is zero. But until the first fall, which takes about 1/p steps, the walk only rises. Several such walks rise together, so for a while their hull lies on one side of zero."
    },
    {
      "slug": "coordinate-erasures",
      "title": "The sharp tail cost of deterministic coordinate erasures",
      "group": "entropy",
      "claim": "The long steps of a walk with mean zero can come so late that the walk drifts for a while. To keep several walks away from zero forever, one can make a timetable. For every interval of time it names one coordinate and leaves out its rare long steps down. How likely must long steps be for such a timetable to exist?",
      "status": "<b>Written proofs, not in Lean:</b> all theorems.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/a2bf74b5871e23a864be5a7cde356527ec2edbbf/coordinate-erasures/paper.tex",
      "lean": false,
      "pdf": "../papers/coordinate-erasures.pdf",
      "record": "",
      "context": "A machine makes three goods, and each is used up at the rate 1/3. If it makes every good once in a round of length 1, the stock of a good rises to 2/9 and falls back to 0. At every moment the three stocks add up to 1/3, as in the drawing."
    },
    {
      "slug": "bond-deletion",
      "title": "The cost of deleting bonds in planar percolation",
      "group": "entropy",
      "claim": "Open every edge of the square grid independently with probability p. An infinite open path appears when p passes 1/2. Another random process, independent of the first, now deletes a share d of the edges, and no two deleted edges share a vertex. How much larger must p be? On MathOverflow user507474 asked whether it must be larger at all.",
      "status": "<b>Written proofs, not in Lean:</b> all theorems. <b>Lean:</b> a lemma that compares dependent events with independent ones, for finitely many inputs with finitely many values. Also an identity and two inequalities for finitely many edges, and calculations on a given tree, under explicit assumptions. <b>Open:</b> the exact smallest increase, and the exact largest d for each r.",
      "source": "https://github.com/Sinity/determinantal-entropy/tree/4694fc0240ae53c81e04f4023f42fbf6033786d6/bond-deletion/read-product",
      "lean": true,
      "pdf": "../papers/bond-deletion.pdf",
      "record": "",
      "context": "Take a square of side r at p = 1/2 and look for an open path from left to right. Away from the sides, a single edge decides this only if four paths lead away from it, in turn along open edges and across closed ones. If q(r) is the probability of this, the square has about G(r) = r² · q(r) such edges."
    },
    {
      "slug": "extraction",
      "title": "Which order statistics preserve a determinantal law?",
      "group": "entropy",
      "claim": "Sort N points from an orthogonal polynomial ensemble on an interval and keep a fixed set of ranks. With a continuous positive weight and finite moments through order 2N − 2, the unordered result has a scalar correlation kernel exactly when we keep none, one or all.",
      "status": "Written proof. Exact calculations cover all pairs of ranks for three points with constant weight on the unit interval. No Lean proof of this classification.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/f9e409d6498557a1ac6c731acfc1781ea3fe9c77/extraction/extraction.tex",
      "lean": false,
      "pdf": "../papers/extraction.pdf",
      "record": "",
      "context": "Fix all but two selected points. Evaluate their remaining pair density at five choices for each coordinate."
    },
    {
      "slug": "pool",
      "title": "One discrete draw for a continuous determinantal process",
      "group": "entropy",
      "claim": "Can a discrete draw approximate a continuous point process? Draw independent candidate locations, then select points using the correlation matrix on that sample.",
      "status": "<b>Written proofs, not in Lean:</b> all theorems. <b>Lean:</b> counting steps behind the explicit bound, for finite tables. <b>Computation:</b> exact checks in small cases.",
      "source": "https://github.com/Sinity/determinantal-entropy/tree/6cb349597d2857e29c163e039b32386d561f32d9/pool/lean",
      "lean": true,
      "pdf": "../papers/pool.pdf",
      "record": "",
      "context": "In this example four points survive. Next time all twelve starting locations are drawn afresh."
    },
    {
      "slug": "hard-core",
      "title": "How dense can a finitely dependent hard-core process be?",
      "group": "entropy",
      "claim": "Mark integers at random, with the same law everywhere, so that no two neighbours are marked and groups of sites more than k apart are independent. What share of the sites can be marked? For k = 2 the maximum lies between 0.36127578 and 0.3615. For k = 3 it lies between 0.3817 and 0.4. Holroyd and Liggett had asked whether 1/3 is the maximum for k = 2.",
      "status": "<b>Lean:</b> both bounds on the supremum for k = 2, the exact maximum for independent gaps and parts of the proof for the second class. <b>Written proofs, not in Lean:</b> existence of a maximizer, the rank of the new process, both bounds for k = 3 and the full proofs for the other two classes. <b>Open:</b> the exact maximum for k = 2 and for k = 3.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/018f51d1470c29d68ec3c7c11b7953c93b4c80c0/hard-core/README.md#what-lean-proves",
      "lean": true,
      "pdf": "../papers/hard-core.pdf",
      "record": "",
      "context": "At range two, knowing the first site is occupied can change the chance that the third is occupied. It cannot change the chance for the fourth."
    },
    {
      "slug": "pairs-entropy",
      "title": "How pairs control the entropy of a determinantal process",
      "group": "entropy",
      "claim": "How much do random bits depend on each other in total, and how much of this can you see by looking at two bits at a time? For determinantal processes the pairs show almost everything. The total is at least the sum over all pairs, and at most a constant times that sum and a logarithmic factor.",
      "status": "<b>Written proofs, not in Lean:</b> all results. The constant is not computed. <b>Open:</b> the smallest entropy among functions with values 0 and 1.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/cd49650761bfcc432d31f875a4cf164ac58cf89e/pairs-entropy/pairs-entropy.tex",
      "lean": false,
      "pdf": "../papers/pairs-entropy.pdf",
      "record": "",
      "context": "D is the total dependence: how far the process is from independent bits with the same densities. I₂ adds up the information that each pair shares, and s is the sum of the variances of the bits. C is the same constant for all processes."
    },
    {
      "slug": "continuity",
      "title": "When is determinantal prediction continuous?",
      "group": "entropy",
      "claim": "Hide one bit of a stationary determinantal process and observe the others. Does the guess settle down as you look farther out? On the line, prediction from the past does so for almost every past exactly when the symbol and its complement have positive geometric means. If all other bits are observed, in any dimension, a test with polynomials decides it.",
      "status": "<b>Lean:</b> the criterion for the past on the line with its rate and entropy bounds, complete, and steps for two other results. <b>Written proofs, not in Lean:</b> everything else. <b>Computation:</b> exact checks on finite windows. <b>Open:</b> a criterion for continuity at every past.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/beaae9a311db39e06457fbcba452c1a7b4f3f799/continuity/README.md#what-lean-proves",
      "lean": true,
      "pdf": "../papers/continuity.pdf",
      "record": "",
      "context": "Every finite window of the pictured pattern leaves predictions arbitrarily close to zero and others at least 1/64. Yet almost every exterior drawn from the process is a point of continuity."
    },
    {
      "slug": "cut-ranks",
      "title": "Cut ranks and determinantal prediction",
      "group": "entropy",
      "claim": "Hide one bit of a random pattern at a time and predict it from all the others. How much can the bits outside a window change the predictions inside? For thinned determinantal processes the ranks of the matrix across all cuts of the window give the exact answer.",
      "status": "<b>Written proofs, not in Lean:</b> all results. <b>Computation:</b> exact checks of finite cases. <b>Open:</b> projections with a cut of rank two or more.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/cd49650761bfcc432d31f875a4cf164ac58cf89e/cut-ranks/cut-ranks.tex",
      "lean": false,
      "pdf": "../papers/cut-ranks.pdf",
      "record": "",
      "context": "For each hidden site, take the largest and smallest predictions consistent with the two visible bits. Average their difference over those bits. Then add the three averages."
    },
    {
      "slug": "bandwidth",
      "title": "How far back must one look? Determinantal processes of finite range",
      "group": "entropy",
      "claim": "In some random sequences of bits two bits are independent if they are more than b places apart. Still a bit can depend on the distant past once you know the bits between. How much do you lose if you predict it from the last w bits only? For determinantal processes the worst loss decays exponentially in w/b², and nothing else about the process matters.",
      "status": "<b>Written proofs, not in Lean:</b> all theorems. <b>Lean:</b> two inequalities for comparing two laws. <b>Open:</b> the loss of stationary processes for b of at least 2.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/beaae9a311db39e06457fbcba452c1a7b4f3f799/bandwidth/README.md#proof-status",
      "lean": true,
      "pdf": "../papers/bandwidth.pdf",
      "record": "",
      "context": "Score every site by the extra log loss from using only the last w bits instead of its full past. In this range the worst average over a finite interval has order b²/w²."
    },
    {
      "slug": "fluctuations",
      "title": "Fluctuations of random independent sets and matchings",
      "group": "independent-sets",
      "claim": "Draw a set of vertices with no two neighbours, each set with weight equal to the product of the weights of its vertices. Suppose that adding a vertex always moves a statistic by at least one, in a direction that belongs to the vertex. Then the variance is at least a sum of one simple term per vertex. Equality holds exactly when the graph is a disjoint union of complete graphs and the statistic adds a fixed unit step for each chosen vertex, the same one within a component.",
      "status": "<b>Lean:</b> equal steps, claw-free graphs, the corrected bound, the size, the mean, the partition function and the two largest sizes, with all cases of equality. <b>Written proof, not in Lean:</b> the exact ratio two, with an integer interval computation, and matchings with one edge missing.",
      "source": "https://github.com/Sinity/independent-sets/tree/2bd458650b299b1823037514a5dc8b7ffb927125/fluctuations",
      "lean": true,
      "pdf": "../papers/fluctuations.pdf",
      "record": "",
      "context": "Here x(N[v]) sums the activities of v and its neighbours. Give all three vertices of a path activity one. Each of the five sets in the figure then has probability 1/5. Their sizes are 0, 1, 1, 1, 2. Count the vertices they cover instead, including neighbours, and the list becomes 0, 2, 3, 2, 3."
    },
    {
      "slug": "twin-free",
      "title": "Maximal independent sets in twin-free graphs",
      "group": "independent-sets",
      "claim": "An independent set is maximal if no further vertex can be added. A triangle-free graph with n vertices, none of them isolated and no two with the same neighbours, has at least ⌈n/2⌉ + 1 of them. If n is even and the bound is attained, the graph is bipartite. Cambie and Wagner conjectured both.",
      "status": "<b>Lean:</b> the conjecture for triangle-free graphs and the growth rate 2<sup>k/2</sup>, both completely. With two published estimates as hypotheses also graphs without four mutually adjacent vertices, up to a short written step. <b>Written proof, not in Lean:</b> all other results. The case without five mutually adjacent vertices uses recent preprints on Ramsey numbers.",
      "source": "https://github.com/Sinity/independent-sets/blob/2bcba232e90c8d0bf05c4c33682ce41443ad798c/twin-free-graphs/README.md#what-is-proved-in-lean",
      "lean": true,
      "pdf": "../papers/twin-free-graphs.pdf",
      "record": "",
      "context": "Number the path from left to right. The three pairs shown are precisely its maximal independent sets. Each avoids adjacent vertices and leaves no room to add another vertex."
    },
    {
      "slug": "fixed-size",
      "title": "Extending independent sets of a fixed size through maximum degree nine",
      "group": "independent-sets",
      "claim": "Compare a graph with a disjoint union of complete graphs that has the same degrees. A random independent set of size k should have at least as many extensions by one vertex in the graph, on average. We prove this for every k when the maximum degree is at most nine and the graph has at least 51,780 vertices, or at least 1,950 vertices outside complete components.",
      "status": "<b>Lean:</b> maximum degree nine with the slightly larger numbers 54,189 and 2,136, and two degrees whose closed neighbourhoods differ in size at most by a factor of two. <b>Written proof, not in Lean:</b> the better numbers and the other cases, with exact rational checks. <b>Open:</b> below these sizes, cases with at least three different degrees.",
      "source": "https://github.com/Sinity/independent-sets/blob/2bcba232e90c8d0bf05c4c33682ce41443ad798c/fixed-size-nine/lean/FixedNine/Main.lean",
      "lean": true,
      "pdf": "../papers/fixed-size-through-nine.pdf",
      "record": "",
      "context": "Let a and b count independent sets in the original graph and the comparison graph. Every independent set of size k + 1 can be reached by adding a vertex in exactly k + 1 ways, depending on which vertex was last. The mean number of extensions is therefore (k + 1)a<sub>k+1</sub>/a<sub>k</sub>. Cross-multiplication keeps the statement meaningful even when a denominator vanishes."
    },
    {
      "slug": "lorentzian-colourings",
      "title": "Graphs whose homomorphism polynomials are Lorentzian for every antiferromagnetic model",
      "group": "independent-sets",
      "claim": "Colour the vertices of a graph and give each pair of colours on an edge a weight. Adding up all colourings gives a polynomial. Lee, Oh and Seo conjectured that among connected graphs only the complete ones make it Lorentzian for every antiferromagnetic choice of weights. We prove this for every connected graph, unless it is regular and has two adjacent vertices with the same other neighbours.",
      "status": "<b>Lean:</b> the theorem for all connected graphs. <b>Written proofs, not in Lean:</b> the further conditions. <b>Computation:</b> the remaining graphs with at most twelve vertices. The list for eleven and twelve comes from the program geng. <b>Open:</b> regular graphs with such a pair and at least thirteen vertices.",
      "source": "https://github.com/Sinity/lorentzian-colourings/blob/e93dfdb2d78e4d847fc08f196003d818bcd8e194/Lorentzian.lean",
      "lean": true,
      "pdf": "../papers/lorentzian-colourings.pdf",
      "record": "",
      "context": "The sum runs over all colourings f, the first product over the edges and the second over the vertices. The weights H are antiferromagnetic if their matrix has at most one positive eigenvalue. Lorentzian polynomials satisfy the same condition for their second derivatives, at every stage of differentiation."
    },
    {
      "slug": "cube-cycles",
      "title": "Counting and predicting Hamilton cycles of the hypercube",
      "group": "codes",
      "claim": "How many ways are there to visit all words of d bits by flipping one bit at a time and return to the start, and how well can one guess the next step? Written as a power with one factor per word, the number has a factor between (d − 0.2105)/e and d/e + O(d<sup>−1/10</sup>) for all large d. This answers problem P12 of Mütze’s survey of Gray codes, which asked for the leading multiplier.",
      "status": "<b>Lean:</b> the bounds for the number of cycles, with the constant 0.2105. Also the inequality for unvisited neighbours in all finite graphs and the resulting bound for the loss. <b>Written proofs, not in Lean:</b> the share of Hamilton cycles among all 2-factors of the cube, and the statements on prediction and memory for the cube.",
      "source": "https://github.com/Sinity/hamilton-cycles/tree/2e9bfbadcf24da28314cd304ecdafec5dbddd1a8/cube-cycles/lean",
      "lean": true,
      "pdf": "../papers/cube-cycles.pdf",
      "record": "",
      "context": "The leading multiplier in Mütze’s problem P12 is one. It was known to lie between 1/4 and 1. Taking a root of order 2ᵈ expresses the count per vertex. A single explicit Gray code shows existence but says little about this scale."
    },
    {
      "slug": "product-cycles",
      "title": "How many factors make a Cartesian product Hamiltonian?",
      "group": "codes",
      "claim": "Multiply many small connected graphs, each with at most m vertices. When must the product have a cycle through all vertices? If in every factor the vertices split into two unequal sides with all edges between them, there is no such cycle. In all other cases enough factors suffice.",
      "status": "<b>Lean:</b> the inequality behind the lower bound for Hamilton cycles and for disjoint cycles. <b>Written proof, not in Lean:</b> all upper bounds and the lower bound for cycles that may repeat one edge.",
      "source": "https://github.com/Sinity/hamilton-cycles/blob/f0137f90573fb7b2db990ef06f94f85c45e4fb8c/product-cycles/README.md#what-lean-proves",
      "lean": true,
      "pdf": "../papers/product-cycles.pdf",
      "record": "",
      "context": "One bad case sets the lower bound. Many factors are stars, where one centre has many leaves. One further factor is a star joined to a triangle by a single edge. All the imbalance of the stars has to pass over copies of that edge, and with too few factors there are not enough copies."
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
