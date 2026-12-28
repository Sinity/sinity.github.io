const catalogue = {
  "papers": [
    {
      "slug": "one-square",
      "title": "One square of each size, and other tilings by different squares",
      "group": "tiles",
      "claim": "With one square tile of each side 1, 2, 3, … you can cover exactly a quarter of the plane, or exactly half of it.",
      "status": "<b>Lean:</b> all eight theorems.",
      "source": "https://github.com/Sinity/tilings/blob/71e79401408b01af95056da318a104cb1392c579/Check/OneSquare.lean",
      "lean": true,
      "pdf": "../papers/one-square-of-each-size.pdf",
      "record": "https://hexagonmath.org/2612.06070",
      "context": "A strip extending to infinity has infinite area. Deep inside a strip of fixed integer width w, a square can have side at most w. Even using every one of those sizes gives only a finite area. Enlarging the strip changes w, yet the same obstruction remains."
    },
    {
      "slug": "triangles",
      "title": "Every triangle twice",
      "group": "tiles",
      "claim": "Equilateral triangles can tile the plane so that every side 1, 2, 3, … occurs exactly twice.",
      "status": "<b>Lean:</b> Theorems 1 to 4, on tilings that exist, and Theorem 7: infinitely many sides are repeated. Theorem 7 also shows that no tiling uses every side 1, 2, 3, … just once.",
      "source": "https://github.com/Sinity/tilings/blob/71e79401408b01af95056da318a104cb1392c579/Check/Triangles.lean",
      "lean": true,
      "pdf": "../papers/triangles.pdf",
      "record": "https://hexagonmath.org/2612.06327",
      "context": "Map the two unit coordinate vectors to unit vectors at 60 degrees. A square becomes a rhombus. Its short diagonal has exactly the side length, so cutting along it gives two equilateral triangles. Applying the same linear map everywhere preserves all the joins."
    },
    {
      "slug": "connected",
      "title": "The small squares cannot stay together",
      "group": "tiles",
      "claim": "Tile the plane with one square of each side 1, 2, 3, … Then for some number <i>n</i> up to 19 the squares 1 to <i>n</i> do not form one connected piece, even if touching at a corner counts. There is a tiling in which they form one for every <i>n</i> up to 18.",
      "status": "<b>Lean:</b> both theorems.",
      "source": "https://github.com/Sinity/tilings/blob/71e79401408b01af95056da318a104cb1392c579/Check/ConnectedSquares.lean",
      "lean": true,
      "pdf": "../papers/connected-squares.pdf",
      "record": "https://hexagonmath.org/2612.06334",
      "context": "A picture of 18 touching squares is only part of the evidence. Cover up the largest square. Do the rest stay connected? Repeat this until you reach the unit square. This checks the entire chain of finite conditions in reverse."
    },
    {
      "slug": "consecutive",
      "title": "Consecutive squares in disjoint rectangles",
      "group": "tiles",
      "claim": "If <i>n</i> is large enough, the squares of sides 1 to <i>n</i> can be sorted into at least two groups, each of at least two squares, so that every group exactly fills a rectangle.",
      "status": "<b>Lean:</b> the theorem.",
      "source": "https://github.com/Sinity/tilings/blob/71e79401408b01af95056da318a104cb1392c579/Check/ConsecutiveSquares.lean",
      "lean": true,
      "pdf": "../papers/consecutive-squares.pdf",
      "record": "https://hexagonmath.org/2612.05604",
      "context": "For example, the first eleven squares have total area 506, which factors as 22 × 23. Even an exact area match says nothing about whether edges and corners can be made to fit. Partitioning the sizes adds another constraint. No size may be shared between the rectangles."
    },
    {
      "slug": "three-odd-tiles",
      "title": "Three odd tiles",
      "group": "tiles",
      "claim": "Take any three different odd numbers. The squares with these sides, together with one square of every even side, tile the whole plane without gaps or overlaps. This answers a question of Berkoff, Henle, McDonough and Wesolowski.",
      "status": "<b>Lean:</b> the tiling of the plane, the condition for rectangles, and a lower bound for the number of exceptions. <b>Written proof, not in Lean:</b> that a large enough gap between a and b always suffices.",
      "source": "https://github.com/Sinity/tilings/blob/c9d409fdbc01bb7d77bbdbe51a78282b34ecd359/Check/ThreeOddTiles.lean",
      "lean": true,
      "pdf": "../papers/three-odd-tiles.pdf",
      "record": "",
      "context": "A triple is possible in a rectangle exactly when these two smaller rectangles can be cut into squares with whole-number sides, all different, also between the two. The parity no longer plays a role."
    },
    {
      "slug": "sparse-evens",
      "title": "A sparse supply of even squares",
      "group": "tiles",
      "claim": "Different squares with odd sides never tile the plane without help from even ones. How many even squares must be added? One very thin set works for every infinite set of odd squares. Up to x it has little more than (log x)³ members.",
      "status": "<b>Written proof, not in Lean:</b> both theorems. They use a filling lemma that is in Lean. <b>Open:</b> the right order between log x and (log x)³.",
      "source": "https://github.com/Sinity/tilings/blob/c9d409fdbc01bb7d77bbdbe51a78282b34ecd359/papers/sparse-even-squares/sparse-even-squares.tex",
      "lean": false,
      "pdf": "../papers/sparse-evens.pdf",
      "record": "",
      "context": "The upper bound holds for every ε &gt; 0 and large x. The strips around the chain are divided into rectangles whose sides roughly double from step to step. Only a few rectangles of each size are needed."
    },
    {
      "slug": "greedy-colours",
      "title": "Greedy colours of touching squares",
      "group": "tiles",
      "claim": "Place squares of different sizes one after another, so that each new one touches an earlier one. Give it the smallest of the colours 1, 2, 3, … that no touching square has. Henle and Henle asked for the largest colour that can be forced in this way. There is none, but the number of squares needed grows exponentially with the colour.",
      "status": "<b>Written proofs, not in Lean:</b> both theorems. The tiling uses a lemma on filling rectangles that is in Lean. <b>Open:</b> how fast the smallest number of squares grows. The factor per colour is between 4/3 and about 1.618.",
      "source": "https://github.com/Sinity/tilings/blob/2545f7df7aa587c1226ec4dc777cc93547d1da49/papers/greedy-colours/greedy-colours.tex",
      "lean": false,
      "pdf": "../papers/greedy-colours.pdf",
      "record": "",
      "context": "A square gets colour h if it touches squares of all smaller colours. They stand side by side in a row, and a shorter row with i − 2 squares hangs below square number i. The sizes of these patterns add up like the Fibonacci numbers."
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
      "slug": "words-three",
      "title": "Square-free words from adaptive lists",
      "group": "words",
      "claim": "Write a word letter by letter, never the same block twice in a row. If three letters are offered at every step, the same three every time leave you the fewest words, for every length.",
      "status": "<b>Lean:</b> the main theorems, including a very large computer-generated case check.",
      "source": "https://github.com/Sinity/words-from-lists/blob/cda7dcfecf42742c2cee1a3d5aa165c82effebea/lean-three-letters/Check.lean",
      "lean": true,
      "pdf": "../papers/square-free-lists.pdf",
      "record": "https://hexagonmath.org/2612.05606",
      "context": "After AB the next letter can be A. A later B would complete ABAB. Thus two histories of the same length need not have the same continuation count. Optimizing the next move alone can miss the worst tree."
    },
    {
      "slug": "words-large",
      "title": "Square-free words from large lists",
      "group": "words",
      "claim": "The same holds if four letters are offered at every step, or five, or any larger fixed number: the same letters every time leave the fewest words without a repeated block.",
      "status": "<b>Lean:</b> all three theorems, including one on random letters. Also a <a href=\"https://github.com/Sinity/words-from-lists/blob/770ea6789cf80c1d4e7c8a7d00cd3cb7c5e935a6/papers/large-lists/first-change.md\">bound for the first list change</a>: if <i>r</i> of <i>q</i> letters are replaced after a constant start, at least 1 + <i>r</i>/(<i>q</i>(<i>q</i> − 1)) times as many words remain.",
      "source": "https://github.com/Sinity/words-from-lists/blob/cda7dcfecf42742c2cee1a3d5aa165c82effebea/lean/Check/LargeLists.lean",
      "lean": true,
      "pdf": "../papers/square-free-large-lists.pdf",
      "record": "https://hexagonmath.org/2612.06026",
      "context": "With q fixed letters, exclude adjacent repeats first. The only remaining way to fail at length four is an alternating pair ABAB with A different from B. Setting q to four gives 108 candidates minus 12, hence 96."
    },
    {
      "slug": "words-power",
      "title": "Power-free words from lists",
      "group": "words",
      "claim": "Forbid three equal blocks in a row and allow two, or forbid four and allow three, and so on. With at least three letters on offer, the same letters every time again leave the fewest words.",
      "status": "<b>Lean:</b> all theorems, among them those on random letters and on circular words. <b>Computation:</b> some numbers, and three counterexamples for a related question with five letters.",
      "source": "https://github.com/Sinity/words-from-lists/blob/cda7dcfecf42742c2cee1a3d5aa165c82effebea/lean/Check/PowerFree.lean",
      "lean": true,
      "pdf": "../papers/power-free-lists.pdf",
      "record": "https://hexagonmath.org/2612.06314",
      "context": "The first example passes the cube-free test. Appending AB makes it fail. Allowing squares changes which suffixes can become dangerous and how long the proof has to remember them."
    },
    {
      "slug": "words-deletions",
      "title": "Square-free words that survive deletions",
      "group": "words",
      "claim": "A word is square-free if no block stands twice in a row. Now someone may delete any one letter, and still no block may repeat. If at every step you are offered five letters, you can always choose one so that the word stays safe for ever. The offers may depend on everything you have written.",
      "status": "<b>Lean:</b> Theorems 1 to 5, among them all results above. <b>Written proof, not in Lean:</b> a bound for a fixed alphabet, which uses the proof of Dejean’s conjecture. <b>Open:</b> whether four letters suffice for one deletion.",
      "source": "https://github.com/Sinity/words-from-lists/blob/be90ec50f4d93bb0eab8dcab3b54a4d2b4b8fd24/lean/Check/Deletions.lean",
      "lean": true,
      "pdf": "../papers/words-deletions.pdf",
      "record": "",
      "context": "A square that appears after deletions was already there as two rows of equal letters with a few unused places in between. The writer therefore avoids all such pairs of rows, whoever deletes the letters later."
    },
    {
      "slug": "rotation-race",
      "title": "Rotation at every stopping time in permutation Penney games",
      "group": "words",
      "claim": "Look for a given order pattern of length k ≥ 3 in successive windows of independent samples from the same continuous distribution. Race it against the pattern formed by moving the last rank to the front. The rotation wins more often even if we know exactly when the race ended, provided it ran past the first window.",
      "status": "<b>Written proof, not in Lean:</b> the comparison at each stopping time and the asymptotic advantage. <b>Computation:</b> integer certificates for lengths 3 to 7.",
      "source": "https://github.com/Sinity/words-from-lists/blob/f0d4217acac63ef7760892e527b3a28936297c57/papers/rotation/rotation-race.tex",
      "lean": false,
      "pdf": "../papers/rotation-race.pdf",
      "record": "",
      "context": "Read 4, 1, 2, 3. The first window has order 312 and misses both targets. The next has order 123. The rotation wins at time four."
    },
    {
      "slug": "tangrams",
      "title": "Words that avoid tangrams",
      "group": "words",
      "claim": "Cut a word into pieces and put them together in another order. If this can give the same word twice in a row, the original is a tangram. How many letters do you need for arbitrarily long words in which no block is a tangram with at most k cuts? A little more than log₂ k, and the surplus grows without bound.",
      "status": "<b>Lean:</b> no constant surplus is enough, with a slightly weaker lower bound, and four letters are not enough for k ≥ 6. <b>Written proof, not in Lean:</b> the formula, and six letters for k = 6, 7 and 8. <b>Computation:</b> part of the proof for these k. <b>Open:</b> whether five letters are enough for them.",
      "source": "https://github.com/Sinity/words-from-lists/blob/3faf93703556ad297563a0c78575280ca1488b3d/lean/Check/Tangrams.lean",
      "lean": true,
      "pdf": "../papers/tangrams.pdf",
      "record": "",
      "context": "Record the parity of each letter after every prefix, including the empty one. On q letters there are only 2ᵠ possible records. A word of length 2ᵠ already has one prefix too many. Two equal records enclose a block with all counts even."
    },
    {
      "slug": "transversals",
      "title": "Counting independent transversals at twice the maximum degree",
      "group": "choices",
      "claim": "Take <i>n</i> groups of 2<i>d</i> items, where every item clashes with at most <i>d</i> others. There are at least (<i>d</i>/10)<sup><i>n</i></sup> ways to choose one item from each group without a clash.",
      "status": "<b>Lean:</b> every theorem in the main table of the paper.",
      "source": "https://github.com/Sinity/independent-transversals/blob/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/Challenge.lean",
      "lean": true,
      "pdf": "../papers/independent-transversals.pdf",
      "record": "https://hexagonmath.org/2612.05701",
      "context": "Choose independently and uniformly in each row. Every complete choice has the same probability. A lower bound on the chance of avoiding all conflicts therefore gives a counting bound by multiplication. The improvement from 20 to 18 is recorded in <a href=\"#one-half\">the later paper</a>."
    },
    {
      "slug": "degree-two",
      "title": "Counting independent transversals: maximum degree two, or at most seven rows",
      "group": "choices",
      "claim": "Take <i>n</i> groups of 2<i>d</i> items in which every item clashes with at most <i>d</i> others. If <i>d</i>&nbsp;=&nbsp;2, or if there are four, five, six or seven groups, there are at least 2<i>d</i><sup><i>n</i></sup> choices without clashes.",
      "status": "<b>Lean:</b> all theorems.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-few-rows",
      "lean": true,
      "pdf": "../papers/degree-two-or-seven-rows.pdf",
      "record": "https://hexagonmath.org/2612.06302",
      "context": "The six-row example satisfies both small-parameter hypotheses. To see the difference, keep four labels per row and go to eight rows. Now only the degree hypothesis applies. Seven rows of twenty labels instead use only the row hypothesis."
    },
    {
      "slug": "four-rows",
      "title": "Four rows: stability of the ring",
      "group": "choices",
      "claim": "Take four groups of 2d items in which every item clashes with at most d items of other groups. At least 2d⁴ choices of one item per group avoid all clashes, and only the ring has so few. How close to the ring must an arrangement be if it has only a few more? This paper adds a term to the bound that grows when items have clashes in two different groups. In the ring no item does.",
      "status": "<b>Lean:</b> the bound with both terms. <b>Written proof, not in Lean:</b> the short derivation of the case of equality, and an example. <b>Open:</b> whether the coefficient 3/4 of the new term can be raised to 1.",
      "source": "https://github.com/Sinity/independent-transversals/tree/c6363f903d4cc7946946daafcddc2c86bc94d687/lean-four-rows",
      "lean": true,
      "pdf": "../papers/four-rows.pdf",
      "record": "",
      "context": "F is the number of choices divided by d⁴, and E the number of clashes divided by d². With all clashes in place E is 4. W counts the pairs of clashes that lead from one item into two different groups, and T counts triangles of clashes, both divided by d³."
    },
    {
      "slug": "three-marked-rows",
      "title": "Eight rows need three marked rows",
      "group": "choices",
      "claim": "For up to seven groups, a computer found a short certificate for the bound 2dⁿ. It writes the difference as a sum of terms that cannot be negative. Can the same kind of certificate settle eight groups? Not in the same form. Every certificate for eight groups needs a term with correction factors in at least three different groups. Up to seven groups, two were enough.",
      "status": "<b>Written proof, not in Lean:</b> the need for three groups. <b>Computation:</b> the identity with 19 terms, checked exactly in all 75 cases. <b>Open:</b> the bound for eight groups.",
      "source": "https://github.com/Sinity/independent-transversals/blob/7f7698f21233cf6bc42143d6c8eb94a8be49be69/paper/three-marked-rows.tex",
      "lean": false,
      "pdf": "../papers/three-marked-rows.pdf",
      "record": "",
      "context": "Here T is the value of one term. If a term has correction factors in at most two groups, this inequality holds for it. So it would hold for a sum of such terms too."
    },
    {
      "slug": "seven-deletions",
      "title": "Deleting one of seven rows",
      "group": "choices",
      "claim": "Take seven groups of 2d items in which every item clashes with at most d others. Leave out one group and count the choices without clashes from the other six, divided by d⁶. Do this for each group in turn. The reciprocals of the seven numbers add up to at most 1. This also holds for items with weights. It was known for up to six groups.",
      "status": "<b>Lean:</b> the inequality for seven groups. <b>Written proof, not in Lean:</b> the four cases of equality and the full list of bounds for six groups. <b>Computation:</b> exact certificates for these two results and for the bound 64 for eight groups. <b>Open:</b> the inequality for eight or more groups in general, and five further bounds that would complete the list for seven.",
      "source": "https://github.com/Sinity/independent-transversals/tree/13d2d8a1b87ed5b0d149c7a44b7064aef6d6456e/lean-two-inequalities/SevenRows",
      "lean": true,
      "pdf": "../papers/seven-deletions.pdf",
      "record": "",
      "context": "Z<sub>1</sub> and Z<sub>2</sub> are the numbers left without group 1 and without group 2. If one of them is close to its minimum 2, the other must be at least about 12. The proof for seven groups uses five bounds of this kind, and a short calculation then gives the sum of the reciprocals."
    },
    {
      "slug": "cacti",
      "title": "Deleting a row of a cactus or of a long subdivision",
      "group": "choices",
      "claim": "Remove one group and count the choices without clashes that are left, divided by d for each remaining group. Take the reciprocal, and add these numbers for all groups. The conjecture says that the sum is never more than 1. It would imply the bound 2dⁿ. The paper proves it for two classes of systems with cycles.",
      "status": "<b>Written proof, not in Lean:</b> all theorems. Only the last summation for the second class is in Lean. <b>Computation:</b> an exact check of finitely many cases is part of the proof for the first class. <b>Open:</b> the inequality for all systems, and also for all cacti.",
      "source": "https://github.com/Sinity/independent-transversals/blob/c376a7b1d8713bb94736c58393ed1f796a9d732a/paper/cacti-and-subdivisions.tex",
      "lean": false,
      "pdf": "../papers/cacti.pdf",
      "record": "",
      "context": "This is the bound for a multigraph with k vertices and m edges, after new groups have been placed on all edges. Z<sub>r</sub> is the count that is left without group r. Every further edge doubles the denominator, so the sum soon falls below 1."
    },
    {
      "slug": "classes",
      "title": "When are there at least 2dⁿ independent transversals?",
      "group": "choices",
      "claim": "Take <i>n</i> groups of 2<i>d</i> items in which every item clashes with at most <i>d</i> others. Are there always at least 2<i>d</i><sup><i>n</i></sup> choices without clashes? The paper lists the arrangements for which this is proved, with sources, and adds new ones.",
      "status": "<b>Lean:</b> Theorems A (rows filled in layers, containing Theorem 3.1 and Lin–Mudrock), 3.1 (the condition with 1.47<i>d</i>), 3.2, 3.3, 4.1, 4.3, 4.4, 9.1 and 10.5 (weights and capacity), and special cases of Theorems 10.1 and 10.4. <b>Written proofs, not in Lean:</b> the other new theorems; Theorem B.1 also uses a computation. For each known class the paper says whether its proof is in Lean.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-layered-rows",
      "lean": true,
      "pdf": "../papers/special-classes.pdf",
      "record": "https://hexagonmath.org/2612.06850",
      "context": "Fix the target row first. Each other row sends its most damaging single label towards that target. Adding these maxima measures how much of a row could be ruled out by a coordinated choice. In the ring the two neighbours each contribute d, putting it outside this test."
    },
    {
      "slug": "two-inequalities",
      "title": "Two inequalities for counting independent transversals",
      "group": "choices",
      "claim": "Take <i>n</i> groups of 2<i>d</i> items in which every item clashes with at most <i>d</i> others. Two inequalities concern the number of choices without clashes from all groups and the numbers when one group is left out. If both always hold, also for items with weights, there are always at least 2<i>d</i><sup><i>n</i></sup> choices, as conjectured. If the second always holds in this sense, there are always more than <i>d</i><sup><i>n</i></sup>.",
      "status": "<b>Lean:</b> all theorems. <b>Written proofs, not in Lean:</b> two remarks, and the partial results on the open questions in Section 7, one of them with a computation.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-two-inequalities",
      "lean": true,
      "pdf": "../papers/two-inequalities.pdf",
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
      "slug": "soft-ring",
      "title": "The ring bound for soft conflicts up to strength 18/25",
      "group": "choices",
      "claim": "Every clash multiplies the weight of a choice by 1 − u instead of being forbidden. For every u up to 0.72 the total weight of all choices is smallest for the ring, and only for the ring. The earlier paper reached 1/220.",
      "status": "<b>Lean:</b> every u up to 1, if each empty group counts with a weight of at least ud/2. <b>Written proof, not in Lean:</b> the bound up to 18/25 without empty groups, and smaller weights for larger u. <b>Computation:</b> an exact interval computation is part of that proof. <b>Open:</b> every u above 18/25 without empty groups, the conjecture included.",
      "source": "https://github.com/Sinity/independent-transversals/blob/e0b65af9f77245c17891ba664005955e59d15632/lean-soft-conflicts/CheckEmptyRows.lean",
      "lean": true,
      "pdf": "../papers/soft-ring.pdf",
      "record": "",
      "context": "This is the total weight of the ring if each group has total weight 2. At u = 0 it is 2ⁿ, since clashes cost nothing. At u = 1 it is 2, one for each direction around the ring. The theorem says that no other system has a smaller total for u up to 0.72."
    },
    {
      "slug": "soft",
      "title": "Independent transversals with soft conflicts: the ring bound for weak conflicts",
      "group": "choices",
      "claim": "This paper is about weak clashes only. It does not prove the conjecture that there are always at least 2<i>d</i><sup><i>n</i></sup> choices without clashes. A clash is not forbidden here: every clash multiplies the weight of a choice by 1&nbsp;−&nbsp;<i>u</i>. If <i>u</i> is above 0 and at most 1/220, the total weight of all choices is smallest for the ring, and only for the ring.",
      "status": "<b>Lean:</b> both theorems. <b>Open:</b> in general, every <i>u</i> above 18/25, the conjecture included.",
      "source": "https://github.com/Sinity/independent-transversals/tree/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/lean-soft-conflicts",
      "lean": true,
      "pdf": "../papers/soft-conflicts.pdf",
      "record": "https://hexagonmath.org/2612.06847",
      "context": "At zero every complete selection contributes one. At one only conflict-free selections contribute. In between, a choice with three clashes contributes the cube of the penalty factor. The Lean theorem covers an interval near zero, and a newer written proof reaches 0.72. Continuing all the way to one would settle the conjecture."
    },
    {
      "slug": "one-half",
      "title": "Avoiding conflicts up to load one half",
      "group": "choices",
      "claim": "Make <i>n</i> random choices independently. If for every possible outcome of each choice the probabilities of a conflict with the others add up to at most 1/2, then there is no conflict at all with probability at least 1/18<sup><i>n</i></sup>.",
      "status": "<b>Lean:</b> the main theorem (with 18<sup>−<i>n</i></sup>, and also with 20<sup>−<i>n</i></sup>), the bound 1/2<sup><i>n</i>−1</sup> for at most seven choices, and the limits beyond which the main theorem fails. <b>Written proofs, not in Lean:</b> the bound 0.82<sup><i>n</i></sup> for averages, Theorem 9, and Section 7.",
      "source": "https://github.com/Sinity/independent-transversals/blob/e0293ecb3cdf349ad3c6f614046cae1e17b45f4e/CheckNine.lean",
      "lean": true,
      "pdf": "../papers/local-lemma.pdf",
      "record": "https://hexagonmath.org/2612.06371",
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
      "slug": "helper-bounds",
      "title": "Counting independent transversals with three helpers",
      "group": "choices",
      "claim": "Take n groups of 2d items. Each item clashes with at most d others. Start with any choice of one item per group without clashes. By changing one group at a time and avoiding clashes throughout, you can reach more than (d/5.973)ⁿ choices, counting the starting one.",
      "status": "<b>Lean:</b> the count given the initial bound and the agreement estimates. <b>Written proof, not in Lean:</b> the bound with denominator 5.973. <b>Computation:</b> rational bounds for the integral.",
      "source": "https://github.com/Sinity/independent-transversals/tree/4bc29f62ee2d7dde93d28abdd0cb61e6fc2b64f0/lean-energy/Bounds",
      "lean": true,
      "pdf": "../papers/helper-bounds.pdf",
      "record": "",
      "context": "This is the factor gained over the previous general bound. Each extra group multiplies the gain by about 1.08."
    },
    {
      "slug": "forest-laws",
      "title": "Projection laws on weighted row forests",
      "group": "choices",
      "claim": "Join groups whenever their items clash. Suppose these links form no cycle. With 2d items per group and at most d clashes per item, one sampling rule gives legal choices whose independent draws agree on any k specified groups with probability at most 1/(2d<sup>k</sup>) for k ≥ 1.",
      "status": "<b>Lean:</b> the recursion given local inequalities. <b>Written proof, not in Lean:</b> the forest theorem. <b>Computation:</b> an exact polynomial inequality for hidden groups.",
      "source": "https://github.com/Sinity/independent-transversals/tree/4bc29f62ee2d7dde93d28abdd0cb61e6fc2b64f0/lean-energy/Bounds",
      "lean": true,
      "pdf": "../papers/forest-laws.pdf",
      "record": "",
      "context": "Pick two groups at opposite ends of a path. Each has four items. The chance of matching at both ends in two independent draws is at most 1/8."
    },
    {
      "slug": "energy-transversals",
      "title": "Minimizing agreements between independent transversals",
      "group": "choices",
      "claim": "With n rows of 2d vertices and at most d neighbours per vertex in other rows, every component of the reconfiguration graph contains at least (d/6.455)ⁿ legal choices. Two choices are adjacent in this graph when they differ in a single row. The previous paper had 7.629 in place of 6.455.",
      "status": "<b>Lean:</b> for every component the count with divisor 6.5, and larger bases for single degrees (5.02 for d = 10 and 34 for d = 100). Also Theorem 2, which is the main inequality behind them, and parts of a supplement on two independent samples. <b>Written proofs, not in Lean:</b> the count with divisor 6.455 and the other new results. <b>Computation:</b> the numerical steps and a five-row example use exact arithmetic.",
      "source": "https://github.com/Sinity/independent-transversals/blob/4430e5b722a72ebd9abc08197ed40e009f5e3bf4/CheckMore.lean",
      "lean": true,
      "pdf": "../papers/energy-transversals.pdf",
      "record": "",
      "context": "Draw a legal choice τ at random and let σ be the legal choice for which V is smallest. This σ agrees with τ as rarely as possible. Every legal change of σ then makes V larger or keeps it equal. That is a strong condition, and it can be used for one, two or three rows at a time."
    },
    {
      "slug": "projection-laws",
      "title": "One law for every projection of an independent transversal",
      "group": "choices",
      "claim": "Take one item from each group of 2d, avoiding clashes. Each item clashes with at most d others, all in a single other group that can depend on the item. There is a way to draw a legal choice so that two independent draws agree on any s specified groups with probability at most 1/(2d<sup>s</sup>). The same rule works for every nonempty set of groups.",
      "status": "<b>Lean:</b> the splitting of a coupling on two groups in Lemma 3. <b>Written proofs, not in Lean:</b> the full construction, attachment, second proof by rank and sharpness of the exponent 2.",
      "source": "https://github.com/Sinity/independent-transversals/tree/faedee2c01ea42c4576c0658f9b79d37cbcd7d7f/lean-energy/ProjectionSplit",
      "lean": true,
      "pdf": "../papers/projection-laws.pdf",
      "record": "",
      "context": "Draw twice from the table. To see the same cell both times, square its probability. Adding those squares gives the chance that both groups match. To check just one group, first add along each row or each column, then square and add. That gives 1/4."
    },
    {
      "slug": "row-orders",
      "title": "When the next row depends on a coin",
      "group": "choices",
      "claim": "A rule for drawing a choice without clashes visits each group of four items once. Split the group into pairs and keep one pair by a fair coin toss. It must always be possible to colour the survivors with two colours so that retained pairs and clashing pairs have opposite colours. Take one colour at random.",
      "status": "<b>Computation:</b> a Python program checks all 2401 states on four groups. <b>Written proofs, not in Lean:</b> the sampling bound and the passage to any number of copies.",
      "source": "https://github.com/Sinity/independent-transversals/blob/faedee2c01ea42c4576c0658f9b79d37cbcd7d7f/paper/row-orders.tex",
      "lean": false,
      "pdf": "../papers/row-orders.pdf",
      "record": "",
      "context": "These are the two orders used by one successful strategy. The second group reveals the result of the first toss. The four-group calculation shows that every successful strategy has to reveal that bit, even if it uses more orders."
    },
    {
      "slug": "ordered-laws",
      "title": "Sampling independent transversals in a prescribed order",
      "group": "choices",
      "claim": "Choose one of four items per group in order, with at most two conflicts per item. Suppose every legal history rules out at most two options and each triple in the next group has at most five conflicts with earlier groups. Then all items can have equal chances, with no chance above 1/2 even given the earlier choices.",
      "status": "<b>Written proof, not in Lean:</b> the extension and the infinite families. <b>Lean:</b> the two-group example and one deletion. <b>Computation:</b> exact checks of the finite cases used in the proof.",
      "source": "https://github.com/Sinity/independent-transversals/tree/5cc64488884f7f83a232463a132c871ebefe01b7/lean-energy/OrderedLaws",
      "lean": true,
      "pdf": "../papers/ordered-laws.pdf",
      "record": "",
      "context": "The first group gives a number three times in four. On each such history the cap forces a fair choice between the two remaining items. The second star already exceeds its target of 1/4."
    },
    {
      "slug": "cylinder-packing",
      "title": "Packing and covering independent transversals by cylinders",
      "group": "choices",
      "claim": "A pattern fixes some choices and leaves the rest free. With four items per group and at most two conflicts per item, a pattern with j free groups can hold at most 2<sup>j</sup> selected words. Through four groups, allowing fractions of words never increases the largest packing.",
      "status": "<b>Computation:</b> exact classification through four groups. <b>Written proof, not in Lean:</b> products and extensions. <b>Lean:</b> the cost calculation given the slice bounds.",
      "source": "https://github.com/Sinity/independent-transversals/tree/79928f84e3368bfa0f0cfa4269962a79724dc9a4/lean-energy/CylinderPacking",
      "lean": true,
      "pdf": "../papers/cylinder-packing.pdf",
      "record": "",
      "context": "In each exception a collection costing 62 covers every legal word at least twice. Take half of every pattern and the cost drops to 31."
    },
    {
      "slug": "more-transversals",
      "title": "More independent transversals",
      "group": "choices",
      "claim": "With n rows of 2d vertices and at most d neighbours per vertex in other rows, every component of the reconfiguration graph contains at least (d/7.629)ⁿ legal choices. Two choices are adjacent in this graph when they differ in a single row.",
      "status": "<b>Lean:</b> the main inequality, and the count with divisor 6.5 by a later proof. <b>Written proofs, not in Lean:</b> this paper’s own route to 7.629, the degree-specific bounds and the limit of the method. <b>Computation:</b> the numerical steps use exact arithmetic.",
      "source": "https://github.com/Sinity/independent-transversals/blob/4430e5b722a72ebd9abc08197ed40e009f5e3bf4/CheckMore.lean",
      "lean": true,
      "pdf": "../papers/more-transversals.pdf",
      "record": "",
      "context": "At fixed degree the ratio grows by about 18 percent with each added row. This is a comparison of two lower bounds on the same count. It makes no prediction about how many selections a particular graph actually has."
    },
    {
      "slug": "partial-transversals",
      "title": "Partial independent transversals and the ring",
      "group": "choices",
      "claim": "We may now skip rows. Each row has 2d vertices and each vertex has at most d neighbours in other rows. A legal choice of k vertices has weight (t/d)ᵏ. For 0 &lt; t ≤ 4.54 the ring has the smallest total weight. For at least three rows it is the only minimizer up to relabelling.",
      "status": "<b>Lean:</b> up to the threshold near 3.07087, a ring of the same size gives the least total weight and uses each row least often. The single-row statement fails beyond the threshold. <b>Written proof, not in Lean:</b> the equality cases, the comparison from there to 4.54 and the full single-row formula, with exact computations.",
      "source": "https://github.com/Sinity/independent-transversals/blob/22abdfe8c82eab55edeb95f4c7c1cb6780142f11/lean-two-inequalities/CheckActivity.lean",
      "lean": true,
      "pdf": "../papers/partial-transversals.pdf",
      "record": "",
      "context": "Take the three rows in the diagram, with d = 1. There is one empty choice and there are six singletons. Each pair of rows allows three of the four possible pairs. Filling all three rows forces the same direction around the ring, leaving just two choices."
    },
    {
      "slug": "partial-counts",
      "title": "Partial independent transversals of a fixed size",
      "group": "choices",
      "claim": "Choose one item in each of k groups and leave the other groups empty. Take all systems of n groups with 2d items in which every item has at most d clashes. The ring allows the fewest such choices without clashes, for every k from 3 to about 0.407 n. For k = 6 this holds for every n.",
      "status": "<b>Written proof, not in Lean:</b> all results. <b>Computation:</b> exact certificates are part of the proof. <b>Open:</b> k close to n, and with it the conjecture on full choices.",
      "source": "https://github.com/Sinity/independent-transversals/blob/92b1da5d2afb43d230f39db26673902c7590f08b/paper/partial-counts.tex",
      "lean": false,
      "pdf": "../papers/partial-counts.pdf",
      "record": "",
      "context": "Going around the ring you meet 2n halves of d items. Two neighbouring halves belong to the same group or clash, so you cannot use both. The formula counts the ways to pick k halves with no two next to each other. For n = 3, k = 3 and d = 1 it gives 2."
    },
    {
      "slug": "odd-counts",
      "title": "Counting set families with odd upper counts",
      "group": "families",
      "claim": "Collect subsets of a set with <i>n</i> elements so that every member of the collection is contained in an odd number of members, itself included. The logarithm of the number of such collections, divided by 2<sup><i>n</i></sup>, tends to the logarithm of 3/2.",
      "status": "<b>Lean:</b> the theorem.",
      "source": "https://github.com/Sinity/odd-upper-counts/blob/fb451ccbcf1f94e52c22cf4187f4deb64f453cfb/Solution.lean",
      "lean": true,
      "pdf": "../papers/odd-upper-counts.pdf",
      "record": "https://hexagonmath.org/2612.05298",
      "context": "Each of the 2ⁿ subsets can be present or absent. Without the rule there are two choices per subset. With the oddness rule the effective number of choices tends to one and a half. This is a geometric average. It does not assert that the decisions are independent."
    },
    {
      "slug": "descent-sets",
      "title": "How many descent sets are odd",
      "group": "families",
      "claim": "Write the numbers 1 to n in any order and mark the places where the next number is smaller. For each set of marks, count the orders that produce it. Is this count odd for half of the sets? Not exactly, but almost: the share tends to one half very fast as the number of ones in the binary form of n grows.",
      "status": "<b>Written proof, not in Lean:</b> the limit and the two procedures. <b>Computation:</b> the exact values. The one for seven ones comes from a single program.",
      "source": "https://github.com/Sinity/odd-upper-counts/blob/b673836b2325e20e612220b0e13f6ea94d1cd634/descents/odd-descent-sets.tex",
      "lean": false,
      "pdf": "../papers/descent-sets.pdf",
      "record": "",
      "context": "Here k ≥ 4 is the number of ones in the binary form of n, and N is the largest binomial coefficient in row k. So the bound falls doubly exponentially in k."
    },
    {
      "slug": "odd-powers",
      "title": "Odd upper counts in powers of a poset",
      "group": "families",
      "claim": "Pick some points of an ordered set so that above every picked point, itself included, there is an odd number of picked points. For the subsets of a finite set, the number of ways grows like 3/2 per point. The same constant 3/2 appears for the powers of every finite order in which at least two elements can be compared.",
      "status": "<b>Written proof, not in Lean:</b> both theorems. They use three facts from the paper on subsets, whose main theorem is in Lean.",
      "source": "https://github.com/Sinity/odd-upper-counts/blob/b673836b2325e20e612220b0e13f6ea94d1cd634/powers/odd-upper-counts-in-powers.tex",
      "lean": false,
      "pdf": "../papers/odd-powers.pdf",
      "record": "",
      "context": "For each point let x say whether it is picked, and y whether the number of picked points strictly above it is odd. Only x = y = 1 is forbidden. Each allowed pair satisfies two of the three equations x = 0, y = 0 and x + y = 1. This is where the 3/2 comes from."
    },
    {
      "slug": "dense-matchings",
      "title": "The number of perfect matchings in hypergraphs of large minimum degree",
      "group": "families",
      "claim": "You have a list of allowed blocks of k points. A perfect matching splits all n points into allowed blocks. Suppose any d points can be completed to an allowed block in at least a share p of all possible ways, where d is less than k/2 and p is at least 1 − 1/⌈k/d⌉. Then the least possible number of perfect matchings is, up to a factor (1 + o(1))ⁿ, the number you expect when every block is allowed with probability p.",
      "status": "<b>Written proof, not in Lean:</b> the whole result, which builds on cited theorems. <b>Open:</b> densities below the cutoff.",
      "source": "https://github.com/Sinity/dense-matchings/blob/d034311f51eff7c8da13fd7ce8b3119ea58bc2c5/dense-matchings.tex",
      "lean": false,
      "pdf": "../papers/dense-matchings.pdf",
      "record": "",
      "context": "Nine points can be split into three blocks of three in 280 ways. If each block is allowed with probability 2/3, the expected number of allowed splittings is 280 · (2/3)³, about 83. The theorem says that for many points no list with the degree condition falls far below this expectation, measured per point."
    },
    {
      "slug": "collapse",
      "title": "Counting labelled rational hypertrees and the exponential cost of collapsibility",
      "group": "hypertrees",
      "claim": "For each fixed dimension <i>d</i> ≥ 2 the paper determines the exponential constant in the count of labelled rational hypertrees as the number of vertices grows. Among hypertrees on the same vertices, the fraction that can shed all their top-dimensional faces this way is exponentially small in the number of those faces.",
      "status": "<b>Lean:</b> the finite statements. These are the upper bounds for the number of hypertrees on n vertices, the rank of the boundary matrix, and the exact code for collapsible sets. <b>Written proofs, not in Lean:</b> the asymptotic count and the collapse bound.",
      "source": "https://github.com/Sinity/hypertrees/tree/ba82380d1bfc4910ebf86734bca2bc14ab20079c/lean",
      "lean": true,
      "pdf": "../papers/collapse.pdf",
      "record": "",
      "context": "For fixed dimension d ≥ 2 and sufficiently many vertices, a positive constant c<sub>d</sub> works. Here T counts all labelled rational hypertrees and C counts the collapsible ones. Each hypertree has s top faces. The scale of the exponent is therefore quadratic in n for triangles."
    },
    {
      "slug": "collapsible",
      "title": "The number of collapsible hypertrees",
      "group": "hypertrees",
      "claim": "A hypertree made of triangles is collapsible if it can be taken apart by always removing a triangle that has an edge of its own. How many collapsible hypertrees are there on n points? The number grows like cn to the power n²/2, with a constant c between 0.762 and 0.797. For all hypertrees this constant is about 0.841.",
      "status": "<b>Written proof, not in Lean:</b> all theorems. <b>Open:</b> the exact constant. The paper describes it as the solution of an optimization problem.",
      "source": "https://github.com/Sinity/hypertrees/blob/465b6096e680c9451de671672ea16feb50c0017b/collapsible.tex",
      "lean": false,
      "pdf": "../papers/collapsible.pdf",
      "record": "",
      "context": "Start with n − 1 active edges and activate the others one after another. Every other edge has a random threshold. It may become active as soon as enough triangles at this edge have their other two edges active. The chance that all edges become active gives the count."
    },
    {
      "slug": "exchange",
      "title": "Exchange and exact sampling for collapsible hypertrees",
      "group": "hypertrees",
      "claim": "Take a collapsible hypertree made of triangles and exchange one triangle at a time, so that it always stays a collapsible hypertree. Can every other one be reached in this way? Yes, for any number of points. Linial and Peled had asked this question.",
      "status": "<b>Lean:</b> for triangles, every collapsible hypertree can be reached. <b>Written proof, not in Lean:</b> the shortest paths and all other theorems. <b>Open:</b> whether random exchanges mix quickly. The paper has only weak bounds for this.",
      "source": "https://github.com/Sinity/hypertrees/tree/04bf9610997c7f7995aef7ada623e7e1dcaedbaf/lean",
      "lean": true,
      "pdf": "../papers/exchange.pdf",
      "record": "",
      "context": "A second method draws a collapsible hypertree exactly uniformly. It proposes random thresholds from a suitable list of product laws, runs the activation of the edges and rejects failures. Simple rejection takes time exp(C · n<sup>d</sup>). The method is theoretical and has not been programmed."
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
      "slug": "greedy-hypertrees",
      "title": "Greedy collapsible complexes",
      "group": "hypertrees",
      "claim": "Go through all triangles on n points in random order. Accept a triangle if the accepted ones can still be taken apart, by always removing one that has an edge of its own. Linial and Peled asked how many triangles are accepted in the end. Almost the maximum of (n − 1)(n − 2)/2, whatever the order is.",
      "status": "<b>Lean:</b> the answer for triangles, for every order. <b>Written proofs, not in Lean:</b> the other theorems. <b>Open:</b> whether a random order also loses a fixed share in dimension three or higher.",
      "source": "https://github.com/Sinity/hypertrees/tree/8ea19842279f0037e5aba2bc95613c62f21d6430/lean",
      "lean": true,
      "pdf": "../papers/greedy-hypertrees.pdf",
      "record": "",
      "context": "Build the accepted triangles in the reverse order of taking them apart. A step loses something if it uses more than one new edge. The proof follows small classes of edges and shows that a large loss leads to many special triangles without a common edge, which have an order in time."
    },
    {
      "slug": "local-limit",
      "title": "The local limit of uniform rational hypertrees",
      "group": "hypertrees",
      "claim": "Choose a rational hypertree uniformly at random and look at the faces around a random face one dimension lower. For every fixed dimension <i>d</i> ≥ 2 the picture converges to an explicit random tree as the number of vertices grows. This answers a question of András Mészáros, who found the limit when each hypertree is weighted by the square of its torsion. The two limits differ already in the number of top faces at the starting face.",
      "status": "<b>Lean:</b> two finite steps, the rank of the boundary matrix and a counting lemma. <b>Written proofs, not in Lean:</b> the results themselves. The bounds on the error probability are exponential in the number of faces, for a fixed radius. The proof gives no rate of convergence.",
      "source": "https://github.com/Sinity/hypertrees/tree/ba82380d1bfc4910ebf86734bca2bc14ab20079c/lean",
      "lean": true,
      "pdf": "../papers/local-limit.pdf",
      "record": "",
      "context": "For triangles d = 2, λ ≈ 2.149 and x ≈ 0.284. A typical edge belongs to L + K triangles, where L is a Poisson variable of mean λ conditioned to be positive, and K is an independent Poisson variable of mean dx. The average is d + 1 = 3, since a hypertree has almost as many triangles as there are edges, and every triangle has three sides."
    },
    {
      "slug": "simplicial-forests",
      "title": "Uniform simplicial forests beyond the homology threshold",
      "group": "hypertrees",
      "claim": "Fill in triangles on n points so that no combination of them has zero boundary. Such a set is a forest, and a largest forest is a hypertree. The paper counts the forests with a given number of triangles up to a factor exp(o(n²)), and it treats every higher dimension in the same way. Up to a density found by Linial and Peled it costs almost nothing to be a forest. Beyond it the cost grows.",
      "status": "<b>Written proof, not in Lean:</b> the whole result. <b>Open:</b> the narrow window around the threshold density.",
      "source": "https://github.com/Sinity/hypertrees/blob/8270e37d86745281e5ead7cf5db2c3e5dbc1d492/forests.tex",
      "lean": false,
      "pdf": "../papers/forests.pdf",
      "record": "",
      "context": "Take a random set of triangles whose size is the share α of a hypertree. The formula gives the chance that it is a forest, up to a factor exp(o(D)). The cost K is zero up to α ≈ 0.918. At α = 1, the size of a hypertree, it is about 0.074."
    },
    {
      "slug": "cubes",
      "title": "Uniform cubical trees and the probability of collapse",
      "group": "hypertrees",
      "claim": "Take the squares of a cube in n dimensions. A square tree keeps all edges and as many squares as possible, so that no combination of the squares has zero boundary. The paper counts these trees up to a factor exp(o(D)), where D is the number of edges, and describes what surrounds a typical edge. It does the same for faces of every fixed dimension.",
      "status": "<b>Lean:</b> three finite steps, namely the extension inequality, a count that bounds torsion, and the example of twenty squares in dimension five. <b>Written proof, not in Lean:</b> the results themselves. <b>Open:</b> how fast the chance falls for squares.",
      "source": "https://github.com/Sinity/hypertrees/tree/ba82380d1bfc4910ebf86734bca2bc14ab20079c/lean",
      "lean": true,
      "pdf": "../papers/cubes.pdf",
      "record": "",
      "context": "This is the case of squares, with positive constants a and b. Both exponents grow without bound, but more slowly than D, the number of edges. In higher dimensions the exponent is proportional to D."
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
      "slug": "one-out",
      "title": "The permanent of a random 1-out complex",
      "group": "hypertrees",
      "claim": "Every edge on n points picks one triangle that contains it, at random. In how many ways can you now give each picked triangle an edge of its own? Linial and Peled asked whether the local picture around a typical edge can tell. It can: it determines the logarithm of this number up to an error that is small compared with the number of edges. The same holds in higher dimensions.",
      "status": "<b>Written proof, not in Lean:</b> the whole result. The constant has only been estimated numerically.",
      "source": "https://github.com/Sinity/hypertrees/blob/af2f338f12a03cec56cb57c690acdd8b18372fa8/one-out.tex",
      "lean": false,
      "pdf": "../papers/one-out.pdf",
      "record": "",
      "context": "P is the number of assignments, D the number of edges. L is an average of a logarithm over the spectrum of a random tree, the limit of what one sees around an edge. For triangles the estimate is about 0.19."
    },
    {
      "slug": "transition",
      "title": "Torsion in sparse random complexes on both sides of the transition",
      "group": "hypertrees",
      "claim": "Join every pair of n points and keep each possible triangle independently with probability c/n. Can twice a loop be the boundary of an integer combination of triangles when the loop itself cannot? Below the threshold for large top homology, with high probability no such loop exists, even after deleting any set of triangles.",
      "status": "<b>Written proof, not in Lean:</b> the bounds on both sides. <b>Open:</b> the behaviour in the critical window.",
      "source": "https://github.com/Sinity/hypertrees/blob/49143a72617c1f6f1d915abe1379eaee1896dda2/transition.tex",
      "lean": false,
      "pdf": "../papers/transition.pdf",
      "record": "",
      "context": "Suppose the rest of the complex fills the white star modulo 2 and no other triangle uses a gold edge. Subtract that filling from the band, take the boundary over the integers and halve the coefficients. This gives a cycle h."
    },
    {
      "slug": "finite-groups",
      "title": "Finite abelian groups in the homology of sparse random complexes",
      "group": "hypertrees",
      "claim": "Choose any finite abelian group. In every sufficiently high fixed dimension, a sparse random complex above the homology threshold contains that group as a direct summand of its integral homology with high probability.",
      "status": "<b>Written proof, not in Lean:</b> lower bounds on the number of summands or the probability of finding one.",
      "source": "https://github.com/Sinity/hypertrees/blob/284f8970dad77cea07b72e0d4abe6e4b442ed011/groups.tex",
      "lean": false,
      "pdf": "../papers/groups.pdf",
      "record": "",
      "context": "Follow the white zigzag in each strip. A value placed on its first directed edge changes sign at every step. After four triangles it has returned to the original value."
    },
    {
      "slug": "cocycles",
      "title": "Cocycles of random 1-out complexes",
      "group": "hypertrees",
      "claim": "Each edge on n points picks a triangle containing it, uniformly and independently. How many ways can we mark edges so that every chosen triangle has an even number of marks? The logarithm of the expected count grows linearly in n. This confirms the sharper estimate suggested by Linial and Peled.",
      "status": "<b>Written proof, not in Lean:</b> the linear bounds and the estimates in higher dimensions. <b>Open:</b> a limiting slope.",
      "source": "https://github.com/Sinity/hypertrees/blob/45c535f9256bcdbc728a5b0b4b3991f79f24f8bf/cocycles.tex",
      "lean": false,
      "pdf": "../papers/cocycles.pdf",
      "record": "",
      "context": "Mark the two gold edges together or leave both blank. Either decision preserves even parity in every chosen triangle. There are typically at least a constant times n isolated pairs."
    },
    {
      "slug": "torsion",
      "title": "The torsion of uniform hypertrees",
      "group": "hypertrees",
      "claim": "A rational hypertree has no holes that rational numbers can see, but it can hide a finite group, its torsion. How large is this group? The usual random model favours hypertrees with a large group. If instead every hypertree is equally likely, the group is exponentially smaller, except with exponentially small probability.",
      "status": "<b>Written proof, not in Lean:</b> the whole result. <b>Open:</b> the typical size of the group when all hypertrees are equally likely.",
      "source": "https://github.com/Sinity/hypertrees/blob/af2f338f12a03cec56cb57c690acdd8b18372fa8/torsion.tex",
      "lean": false,
      "pdf": "../papers/torsion.pdf",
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
      "slug": "rates",
      "title": "Rényi entropy rates of stationary determinantal processes",
      "group": "entropy",
      "claim": "For stationary determinantal processes on a lattice, entropy per site converges on growing cubes in every dimension for every positive order. A proposed shortcut fails. Raise each number in the last two columns to the power 101/100, then average each column. The joint average exceeds the product average by more than 1/4,000,000. For integer orders above one the inequality goes the other way.",
      "status": "<b>Lean:</b> the two-site counterexample in Theorem 2, from the Fourier coefficients to the strict inequality. <b>Written proofs, not in Lean:</b> existence of the rates, the mutual information argument and the sharp two-site threshold.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/9c3bbd8e422dd87d4ffb4aa70d53f97e98aea0fc/Pair.lean",
      "lean": true,
      "pdf": "../papers/rates.pdf",
      "record": "",
      "context": "After dividing the determinant columns by four, each becomes a probability distribution. The second is the product of the marginals of the first. Differentiating the difference of the powered sums at one brings down a logarithm. What remains is mutual information."
    },
    {
      "slug": "common-words",
      "title": "Common words along determinantal processes with unequal sampling",
      "group": "entropy",
      "claim": "Several readers read a random pattern of zeros and ones, and each may choose a starting point from a list. How long is the longest word that all of them can read? For lists whose sizes are powers of n, its length divided by log n converges in probability to an explicit constant. This holds for every stationary determinantal process on the line whose bits are not all equal.",
      "status": "<b>Written proof, not in Lean:</b> the whole result. <b>Open:</b> a general criterion for almost sure convergence.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/ade1868c9b948b364509b146e2b0e7e7e4476f10/common-words.tex",
      "lean": false,
      "pdf": "../papers/common-words.pdf",
      "record": "",
      "context": "A(q) measures how fast the sum of the q-th powers of all word probabilities decays with the length. B(q) adds up the exponents of the q shortest lists and is linear between whole numbers."
    },
    {
      "slug": "entropy-extremes",
      "title": "Entropy extremes of determinantal processes with a prescribed value distribution",
      "group": "entropy",
      "claim": "A function on the circle with values between 0 and 1 defines a stationary determinantal process. Rearrange its values. How large can the entropy get? Lyons and Steif asked this. The supremum is the entropy of independent bits of the same density, and only constant functions attain it. Functions come arbitrarily close exactly if their largest nonzero Fourier coefficient tends to 0.",
      "status": "<b>Written proof, not in Lean:</b> the whole result. <b>Open:</b> the smallest entropy among functions with values 0 and 1.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/ade1868c9b948b364509b146e2b0e7e7e4476f10/entropy-extremes.tex",
      "lean": false,
      "pdf": "../papers/entropy-extremes.pdf",
      "record": "",
      "context": "The covariance of two bits at distance j is minus the squared size of the j-th Fourier coefficient. Moving the values of the function around changes these numbers but keeps the density p. If all of them are small, the process is hard to tell from independent bits."
    },
    {
      "slug": "sine-variance",
      "title": "The discrete sine process maximizes entropy among processes with the same count variances",
      "group": "entropy",
      "claim": "Count the ones in a window of j bits and let Vⱼ be the variance of this count. The entropy of every stationary sequence of bits is at most an explicit sum of these variances with positive weights. Equality holds for the discrete sine process.",
      "status": "<b>Written proof, not in Lean:</b> the whole result.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/ade1868c9b948b364509b146e2b0e7e7e4476f10/sine-variance.tex",
      "lean": false,
      "pdf": "../papers/sine-variance.pdf",
      "record": "",
      "context": "For independent bits Vⱼ grows in proportion to j and the sum is infinite, so the bound says nothing. It bites when the counts are much steadier. In the sine process Vⱼ grows only like the logarithm of j."
    },
    {
      "slug": "random-sampling",
      "title": "Random exponentials at critical density and the words of a determinantal process",
      "group": "entropy",
      "claim": "Keep each whole number with probability t, independently of the others, and use the kept numbers as frequencies. Can sums of these pure waves approximate every square-integrable function on a given part E of the circle? Almost surely yes if t is at least the share of the circle that E covers, and almost surely no otherwise. The case of equality is included.",
      "status": "<b>Written proof, not in Lean:</b> the whole result.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/47919c9e38cd1f9b305972c350e0bca8e399ed0e/random-sampling.tex",
      "lean": false,
      "pdf": "../papers/random-sampling.pdf",
      "record": "",
      "context": "Averages show that the space left over on one side minus the space left over on the other equals t − |E|. At equality both could still be positive. The proof has to rule this out."
    },
    {
      "slug": "short-memory",
      "title": "The price of a short memory for one-dependent bits",
      "group": "entropy",
      "claim": "In a one-dependent sequence the past and the future become independent as soon as one bit between them is left out. Predict the next bit from the last w bits instead of the whole past. How much do you lose in the worst case? If every bit is a function of two neighbours in an independent sequence, the largest loss is about 0.3459 / w bits for large w.",
      "status": "<b>Written proof, not in Lean:</b> all bounds. <b>Computation:</b> the numerical constant. <b>Open:</b> the best constant for all stationary one-dependent sequences.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/ade1868c9b948b364509b146e2b0e7e7e4476f10/short-memory.tex",
      "lean": false,
      "pdf": "../papers/short-memory.pdf",
      "record": "",
      "context": "The last w products determine the hidden signs up to flipping all of them at once. If plus is more frequent than minus, the majority suggests which of the two versions is right. That tells you something about the next product."
    },
    {
      "slug": "fresh-reads",
      "title": "The exact price of predicting from a few fresh reads",
      "group": "entropy",
      "claim": "A predictor knows the law of a random word but keeps no memory. Before each guess it may look up a few earlier symbols. How much does it lose in total compared with one that sees the whole past? The paper gives the exact largest loss for words in which the two sides of every single symbol are independent.",
      "status": "<b>Lean:</b> the exact value for bits, with the same number of reads before every guess. <b>Written proofs, not in Lean:</b> the general case and the other two theorems.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/65260b78fef0cd54a2df59d19e05f22894f16abd/FreshReads.lean",
      "lean": true,
      "pdf": "../papers/fresh-reads.pdf",
      "record": "",
      "context": "A guess that may use w reads owns the interval of w + 2 symbols that ends with it. Suppose that it loses something. Then this loss can be charged to all symbols of the interval, and no symbol ever pays more than its own entropy. Disjoint intervals therefore give the largest total."
    },
    {
      "slug": "pair-information",
      "title": "Pair information of determinantal processes",
      "group": "entropy",
      "claim": "How much do the bits of a random sequence depend on each other in total, and how much of this can you see by looking at two bits at a time? For determinantal processes the pairs show almost everything. The total is at least the sum over all pairs, and at most a constant times that sum and a logarithmic factor.",
      "status": "<b>Written proof, not in Lean:</b> the whole result. The constant is not computed.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/47919c9e38cd1f9b305972c350e0bca8e399ed0e/pair-information.tex",
      "lean": false,
      "pdf": "../papers/pair-information.pdf",
      "record": "",
      "context": "D is the total dependence: how far the process is from independent bits with the same densities. I₂ adds up the information that each pair shares, and s is the sum of the variances of the bits. C is the same constant for all processes."
    },
    {
      "slug": "remote-past",
      "title": "The remote past of a stationary determinantal process",
      "group": "entropy",
      "claim": "On the line, prediction is continuous at almost every past exactly when the symbol and its complement have positive geometric means. This excludes the two deterministic laws.",
      "status": "<b>Written proofs, not in Lean:</b> the continuity, entropy and order results. <b>Computation:</b> exact comparisons for 56 finite conditional laws.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/67a587897994e90adbf293949240847b98e05025/remote-past.tex",
      "lean": false,
      "pdf": "../papers/remote-past.pdf",
      "record": "",
      "context": "Keep the recent bits. Force all earlier bits to be ones, then try all zeros. The two predictions bound what any earlier history can do. For almost every sampled past the bounds meet in the limit precisely under the displayed condition, apart from deterministic laws."
    },
    {
      "slug": "odds",
      "title": "When is determinantal prediction continuous?",
      "group": "entropy",
      "claim": "Hide one bit and observe all the others. In every dimension a polynomial test tells when prediction is continuous almost surely. Two tests on sets of frequencies tell when it is continuous everywhere.",
      "status": "<b>Written proofs, not in Lean:</b> both criteria and the examples. <b>Computation:</b> exact checks on a 3 × 3 square.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/7f20a97bba877f8ed3e6b7d70d55bf7d9ba96db3/odds.tex",
      "lean": false,
      "pdf": "../papers/odds.pdf",
      "record": "",
      "context": "Every finite window of the pictured pattern leaves predictions arbitrarily close to zero and others at least 1/64. Yet almost every exterior drawn from the process is a point of continuity."
    },
    {
      "slug": "quasilocality",
      "title": "Finite-range determinantal processes on the line are quasi-local",
      "group": "entropy",
      "claim": "Hide one bit of a stationary determinantal process on the line. If the kernel has finite range, changing distant observations has a vanishing effect on the prediction for every pattern. This holds whether you see both sides, only the past or any selection of sites.",
      "status": "<b>Written proof, not in Lean:</b> the continuity and decay theorems. <b>Lean:</b> the abstract commutator argument in Lemma 5. <b>Computation:</b> exact checks on finite windows.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/5c2caaa61eb938742e5c65a0f90bc73443fef95f/SpectralSeparation.lean",
      "lean": true,
      "pdf": "../papers/quasilocality.pdf",
      "record": "",
      "context": "Take the symbol (1 + cos θ)/2. Observe n bits on either side of the hole. When they are all ones, two long tails of zeros and two long tails of ones give the largest possible gap in the limit. With n = 3 the gap is 1/7."
    },
    {
      "slug": "finite-range",
      "title": "Determinantal processes of finite range forget exponentially fast",
      "group": "entropy",
      "claim": "Suppose the kernel of a determinantal process links only positions at distance at most b. To predict the next bit, how much do you lose if you remember only the last w bits? The loss falls exponentially in w, at a rate that depends only on b.",
      "status": "<b>Written proof, not in Lean:</b> the whole result. <b>Open:</b> the best rate for each range.",
      "source": "https://github.com/Sinity/determinantal-entropy/blob/47919c9e38cd1f9b305972c350e0bca8e399ed0e/banded-history.tex",
      "lean": false,
      "pdf": "../papers/finite-range.pdf",
      "record": "",
      "context": "The loss is measured in nats per prediction. The numbers 40 and 2 are not claimed to be best possible. What matters is that the bound does not depend on the kernel in any other way."
    },
    {
      "slug": "variance",
      "title": "A degree-sequence lower bound for hard-core variance",
      "group": "independent-sets",
      "claim": "Each vertex contributes a term that depends on its weight and the weights of its neighbours. Add these contributions to bound the variance of the count. Equality holds exactly when the vertices of positive weight form a disjoint union of complete graphs.",
      "status": "<b>Lean:</b> the bound for all nonnegative vertex weights, its common-weight form and the equality cases.",
      "source": "https://github.com/Sinity/independent-sets/blob/f72c083b7bad0c16f8a883c79aa3f5824d6d4741/IndependentSets/Variance.lean",
      "lean": true,
      "pdf": "../papers/hard-core-variance.pdf",
      "record": "",
      "context": "List the independent sets of a three-vertex path. The empty set, three singletons and the two endpoints have sizes 0, 1, 1, 1 and 2. At unit activity these are equiprobable. The exact variance comes directly from those five numbers."
    },
    {
      "slug": "twin-free",
      "title": "Maximal independent sets and vertex covers in twin-free graphs",
      "group": "independent-sets",
      "claim": "Suppose no two vertices have the same set of neighbours. If the graph has k maximal independent sets, how many vertices can it take to touch every edge? The largest possible minimum grows on the order of 2<sup>k/2</sup>.",
      "status": "<b>Written proof, not in Lean:</b> all bounds and constructions. <b>Computation:</b> six examples by exact enumeration.",
      "source": "https://github.com/Sinity/independent-sets/blob/4290d7fbd933d10a53c51948a45d9671e2132c71/twin-free/twin-free.tex",
      "lean": false,
      "pdf": "../papers/twin-free.pdf",
      "record": "",
      "context": "Number the path from left to right. The three pairs shown are precisely its maximal independent sets. Each avoids adjacent vertices and leaves no room to add another vertex."
    },
    {
      "slug": "fixed-size",
      "title": "Extending independent sets of a fixed size in graphs of maximum degree eight",
      "group": "independent-sets",
      "claim": "Fix the size of an independent set and sample it uniformly. For sufficiently large graphs of maximum degree at most eight, the average number of ways to add a vertex is at least that in the matching union of cliques, at every size where both samples exist. The number of vertices can be arbitrary if the degrees outside the complete components take at most two values and the larger degree D and the smaller degree d satisfy D + 1 ≤ 2(d + 1).",
      "status": "<b>Lean:</b> both theorems, the version for graphs with at least 5·10⁹ vertices outside the complete components, and small set sizes for every maximum degree.",
      "source": "https://github.com/Sinity/independent-sets/blob/e94ef9ebac9a4580a9472e56f60f73dfdac75499/fixed-size/FixedSize/Main.lean",
      "lean": true,
      "pdf": "../papers/fixed-size.pdf",
      "record": "",
      "context": "Let a and b count independent sets in the original graph and the comparison graph. Every independent set of size k + 1 can be reached by adding a vertex in exactly k + 1 ways, depending on which vertex was last. The mean number of extensions is therefore (k + 1)a<sub>k+1</sub>/a<sub>k</sub>. Cross-multiplication keeps the statement meaningful even when a denominator vanishes."
    },
    {
      "slug": "statistics",
      "title": "Variance bounds for statistics of a random independent set",
      "group": "independent-sets",
      "claim": "Replace the size of a random independent set by a statistic f, possibly nonlinear or vector-valued. If each vertex has a fixed direction along which inserting it always moves f by at least one, the same lower bound on the variance holds.",
      "status": "<b>Lean:</b> the unit bound, the covariance result, both characterizations and the bound for random matchings, with the equality cases. <b>Written proof, not in Lean:</b> on general graphs the bound can fail once the squared scores differ by more than a factor of 2.",
      "source": "https://github.com/Sinity/independent-sets/blob/031d167674eba1d6d618bc34a96a60753b82e218/statistics/Statistics/Theorems.lean",
      "lean": true,
      "pdf": "../papers/statistics.pdf",
      "record": "",
      "context": "Here x(N[v]) sums the activities of v and its neighbours. Give all three vertices of a path activity one. Each of the five sets in the figure then has probability 1/5. Their sizes are 0, 1, 1, 1, 2. Count the vertices they cover instead, including neighbours, and the list becomes 0, 2, 3, 2, 3."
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
