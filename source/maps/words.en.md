# Words without repetitions

A map of the question whether equal lists of letters are the worst: what is proved, why the proof is so large, and what is still open.

## The question

Write a word letter by letter, and never write the same block twice in a row: 0102 is allowed, 0101 and 0120120 are not. Such words are called **square-free**. At each step somebody else offers you three letters, and you must take one of them. How should they choose the offers so that you can write as few words as possible?

The simplest plan is to offer the same three letters every time. Then you soon run into repetitions. A letter that is new to the word never completes one, so other offers seem to help you. But they might lead you into a trap many steps later. Matthieu Rosenfeld conjectured that the simplest plan is the best one for the opponent.

[try: offers]

[figure: words-three | Above, 0, 1, 2 are always offered: 18 words of four letters remain. Below, 0, 1, 3 are offered after a 2: 34 remain.]

## What is proved

| Forbidden | Letters offered | Equal lists leave the fewest words |
|---|---|---|
| squares (*XX*) | 3 | yes, in Lean, with a table of several hundred megabytes |
| squares | 4 or more | yes, in Lean |
| cubes (*XXX*) and all exponents above 2 | 3 or more | yes, in Lean |
| fourth powers and all exponents above 3 | 2 | yes, in Lean |
| cubes | 2 | open |
| squares, on a circle, lists fixed in advance | 3 or more | open |

Except on the circle, the opponent may look at the word before each offer. An exponent says how often a block is repeated: 010 has exponent 3/2, a square 2, a cube 3.

BeiningWu found a condition that is enough for lists of three letters fixed in advance, and a matching argument that our proofs use too.

## What was tried and where it stops

- **A smaller table.** The proof remembers only the end of the word, enough to see repeated blocks of up to 13 letters. Longer repetitions are paid for with a gain that new letters bring. If one remembers less, there is more to pay than there is gain.
- **Share the costs better.** With a new rule for the payments, blocks of up to 10 letters seem to be enough. But checking that nobody pays too often takes even more numbers than the table saves.
- **Start afresh after a new letter.** For lists fixed in advance this works for up to 18 further letters, by computer. A proof for all lengths would replace the large table. If the opponent may react to the word, it is false.
- **Two letters and cubes.** Here the known method would have to pay about three times what it gains. The reason is that the number of words grows slowly.

## What turned out to be false

- **From every word on, equal offers are the worst.** After 0102013010201 two different offers leave no word at all. Two equal offers always leave at least one.
- **On a circle equal lists are the worst, even if the opponent reacts.** With six places and three letters the opponent can prevent every word. Equal lists leave 18.
- **A new letter is always at least as good as an old one.** For squares no counterexample is known. For the exponent 5/3 it is false.

## What is still open

- Are equal lists the worst for cubes with two letters offered? By computer this is true for up to 14 letters.
- Is there a proof for three letters that a person can read?
- Are equal lists the worst on a circle, if all lists are fixed in advance?
- For exponents below 2 an opponent who reacts can often do better than with equal lists. Is this so for every exponent below 2?

The [full map (PDF)](math/maps/words.pdf) has the exact statements, eleven approaches, the counterexamples and the sources. Our own proofs come from AI systems, and no human mathematician has reviewed them.
