# Tilings by different squares

A map of five questions about squares and triangles of different sizes: what is proved, how it was done, where the methods stop, and what is open.

## The questions

A square can be cut into smaller squares that all have different sizes. The one at the top of this page has side 110 and 22 pieces. How much freedom is there in such puzzles?

- Can the whole plane be covered with one square of each size 1, 2, 3, …, and how close together can the small ones lie?
- Can the squares 1, …, *n* always stay in one connected piece?
- Can the squares 1, …, *n* be sorted into several rectangles without gaps?
- In a square cut into different squares, how many sides can fail to be divisible by a given number?
- What changes with equilateral triangles?

## What is proved

| Question | Answer | Status |
|---|---|---|
| plane, one square of each size | yes | published: Henle and Henle, 2008 |
| small squares close together | yes, almost as close as their area allows | written proof; a weaker bound in Lean |
| 1, …, *n* connected for every *n* | no, it fails at the latest at 19; up to 18 is possible | in Lean, for squares with parallel sides |
| 1, …, *n* in several rectangles | yes, for every large *n* | in Lean |
| sides not divisible by a number *m* ≥ 2 | at least 8, if the sides have no common divisor | in Lean |
| triangles, every size exactly twice | yes; every size once is impossible | in Lean; the impossibility was known |

## How it works and where it stops

- **Filling gaps.** One tool appears almost everywhere: large rectangles can be filled with different squares, and one may forbid many sizes. But nobody knows how large they must be. So most of these tilings cannot be drawn.
- **Regular blocks.** Consecutive squares fit into a grid with thin margins, which wastes little area. But the squares that fill the margins are then missing elsewhere. For the rectangles a reserve solved this: some pieces are built in advance so that one square can be taken out later.
- **Looking at corners.** Whether the small squares can stay together is decided at the outline. A rule for one corner at a time was not enough. Rules for two neighbouring corners give the exact value: 18.
- **Counting remainders.** For divisors one follows the sides from line to line. In one direction alone this does not say enough. Horizontal and vertical lines must be used together.

## What turned out to be false

- **Finitely many repeated triangles are never enough.** A known spiral with sides 1, 1, 1, 2, 2, 3, 4, 5, 7, 9, … repeats only the sides 1 and 2. But it leaves out most sizes. If every size is used, and none more than a fixed number of times, infinitely many sizes are repeated (written proof, not in Lean).
- **If a search finds nothing, there is nothing.** A simple estimate suggested that the squares 1, …, *n* can never be sorted into rectangles. For large *n* they can.

## What is still open

- Is there an *n* that one can name for which 1, …, *n* can be sorted into several rectangles?
- Can the squares 1, …, *n* be connected for infinitely many *n*?
- Is there a tiling with one square of each size whose first few hundred squares can be drawn, for a quarter of the plane?
- What is the smallest number of sides not divisible by 5?
- If triangles of all sizes are used, how many sizes must be repeated?

The [full map (PDF)](math/maps/tilings.pdf) has the exact statements, the approaches and the sources. Our own proofs come from AI systems, and no human mathematician has reviewed them.
