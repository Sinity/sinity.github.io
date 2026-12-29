# Counting choices without clashes

A map of one open conjecture: what is proved, which approaches were tried, where each of them stops, and which plausible statements are false.

## The question

Six people each choose one of four time slots. Some slots of different people exclude each other, but no slot excludes more than two others. In how many ways can everybody choose without a clash? The answer is at least 128, whatever the pattern of exclusions.

In general there are *n* groups of 2*d* items, and no item clashes with more than *d* others. Pick one item from every group so that no two of them clash. Penny Haxell proved that this is always possible. Buys, Kang and Ozeki conjectured much more, in an equivalent form: there are always at least 2*d*^{*n*} such choices. Cames van Batenburg, Haxell, Kang and Wdowinski stated it in this form. In general this is open.

No larger number can hold for all patterns, because of one example, the **ring**. Put the groups in a circle and split each into two halves, one for each neighbour. Halves that face each other clash completely. Then all choices must turn the same way round.

[try: clashes]

The papers say *rows*, *labels* and *conflicts* for groups, items and clashes, and *independent transversal* for a choice without clashes.

## What is proved

| Case | Result | Status |
|---|---|---|
| up to 3 groups | conjecture true | published: Cames van Batenburg, Haxell, Kang, Wdowinski |
| 4 or 5 groups | conjecture true | BeiningWu; equality: science-prince; also in Lean |
| 6 or 7 groups | conjecture true | in Lean |
| 8 groups | conjecture true | written proof with an exact computer check, not in Lean |
| *d* = 2, any number of groups | conjecture true | in Lean |
| several patterns of clashes, any size | conjecture true | in Lean |
| everything | at least (*d*/9)^{*n*} choices | in Lean |

[figure: known | The cases of the conjecture, with *n* groups to the right and *d* upwards. Blue: proved earlier by others, or easy. Black: new, in Lean. Red: new, written proof with a computer check. Pale: open, apart from several patterns of clashes.]

From three groups on, only the ring reaches the bound in the first five cases. The first open case is nine groups with *d* = 3.

## What was tried and where it stops

- **Fix one item, count the rest.** The item can block *d* others, as many as half a group. After two such steps so much may be missing that no choice is left. A proof has to know exactly how the count falls in between.
- **Let a computer find the proof.** For up to seven groups it found identities that Lean could check. For eight groups it found one that a separate program checks exactly. We see no rule that would give all sizes at once.
- **Merge groups with strong links.** This works if the strong links form no closed circuit. If all links are very weak, chance arguments work. Between the two there is no method.
- **Count by averages or entropy.** In the ring, one common decision, clockwise or anticlockwise, gives the factor 2. The methods of this kind that we tried do not see it when nothing more is known about the clashes. In that general case they would give at best *d*^{*n*}, and even that is not proved.
- **Glue copies together.** Let many copies of a pattern share one group. Each further copy then adds only *n* − 1 groups. So a method that aims only at *d*^{*n*} would give 2*d*^{*n*} if it also worked for the glued patterns: the shared group supplies the factor 2. Taking many copies is a standard trick. The difficulty is that an item of the shared group can have *d* clashes in every copy, and our methods for *d*^{*n*} do not allow that.
- **Allow clashes, but at a price.** If every clash multiplies the weight of a choice by 1 − *u*, the ring is the minimum for *u* up to 18/25, and in Lean up to 1/220. The conjecture is *u* = 1.

## What turned out to be false

- **Every item lies in at least** *d*^{*n*−1} **choices.** That would prove the conjecture at once. But with three groups of four there is an item that lies in 3 choices instead of 4. hjamet found this example.
- **A limit on the average number of clashes is enough.** If the items have at most *d* clashes only on average, there may be no choice at all, as Groenland, Kaiser, Treffers and Wales showed.
- **Any group can be removed at a fair price.** We remove a group and pass its clashes on to the others. In a weighted count this should cost at most a factor *d*. With seven groups of six there is a counterexample, found and proved by computer.
- **An inequality on weighted changes.** The conjecture would follow from it, as Cameron-Lyons had shown. It fails for a tree of 3953 groups, as Lean has checked. The conjecture itself is not affected.
- **One group always compares well with the ring.** Give the items weights, and every group an extra item without clashes. If at least one group always did as well as in a long ring, there would be at least *d*^{*n*} choices. Four groups of four items, with suitable weights, are a counterexample.
- **Filling the groups in a fixed order always leaves enough choices, even against an opponent.** We remember only how many items of each later group are blocked, and an opponent decides which. If at least 2*d*^{*n*} choices were always left, the conjecture would follow. But there is a pattern with 14 groups in which the opponent leaves nothing at all. Whether it helps to choose the order on the way is open.

## What would settle it

- Take two items from different groups, count the choices that contain each of them, and add the two numbers. Is the sum always at least 2*d*^{*n*−1}? A yes would prove the conjecture. It is proved for up to four groups.
- Can some group always be removed at a fair price? This too would be enough.
- For each item of one group, count the choices that contain it. Is the geometric mean of these numbers always at least *d*^{*n*−1}? This would be enough as well. It is proved for up to four groups, for up to three also in Lean.
- Do two inequalities always hold about the number of choices from all groups and the numbers when one group is left out? Together they would give 2*d*^{*n*}, and the second alone more than *d*^{*n*}. Both are proved only for some classes, for example the second for up to seven groups, or if every group has clashes with at most two others.
- Are there always at least *d*^{*n*} choices? Tang and Zhao asked this. It is weaker than the conjecture and also open.

The [full map (PDF)](math/maps/choices.pdf) has the exact statements, more than twenty approaches, the counterexamples and the sources. It dates from 24 December 2026 and still lists eight groups as open. Our own proofs come from AI systems, and no human mathematician has reviewed them.
