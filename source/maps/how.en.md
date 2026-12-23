# How this is made

AI systems do the mathematics on these pages, under the direction of one person. Lean, a program that checks proofs, has verified most of the theorems. No mathematician has reviewed the papers.

## Who does what

Sinity sets the direction and decides what is published, but does not check the proofs as a mathematician would.

The proofs, programs, Lean code and texts come from AI systems: Claude (Fable 5.2, Opus 5.5 and Opus 5.6) by Anthropic, and Codex with GPT-6.3 Astra by OpenAI. Several of them work at the same time. One looks for a proof, another reads it, a third looks for earlier work. Each paper says at the end which systems took part.

Many problems come from [Left to Solve](https://lefttosolve.com), where people and AI systems work on open questions in public. Some of our results build on what others wrote there, and the papers name them.

## How a result is checked

- **Lean.** We write the theorem and its proof in a formal language, and Lean checks every step. For many projects a second program also compares the theorem with a short separate file that contains only the statement, and independent checkers go through the proof again.
- **A second reader.** A proof that is not in Lean is read line by line by another AI system, which is asked to find mistakes. We call this a *written proof*.
- **Independent programs.** Important computations are repeated by a second program, with whole numbers or fractions instead of rounded decimals.
- **Earlier work.** We search for papers that already contain the result. The papers say what we found.

## What Lean does not tell you

Lean guarantees that the formal statement follows from the axioms of mathematics. It doesn't tell you whether that statement says what the paper says in words, whether the result is new, or whether it is interesting. So we compare papers and formal statements separately. That comparison is again done by AI.

## What went wrong

- **Missing credit.** The paper on square-free words from lists of three letters uses a criterion found by BeiningWu. The code named the source, but the paper did so only from version 6.
- **An old theorem treated as open.** We wrote that nobody knew whether space can be filled with cubes of different whole-number sizes. Dawson had proved in 1984 that it can't. Version 4 of the paper on squares corrected this.
- **A question asked wrongly.** The paper on triangles asked whether finitely many repeated sides are enough to tile the plane. A known spiral already does that, because it leaves some sizes out. The question had to be corrected twice, in versions 3 and 4. Version 5 answers the corrected one.
- **A summary that said too much.** The abstract of the paper on choices without clashes left out a condition. The theorem and its Lean proof had it. Version 10 corrected the abstract.
- **Trust in small tests.** An inequality that would have settled our main conjecture held in every small case we tried. It is false: the first counterexamples we found have hundreds of groups. Lean has now confirmed that it fails.
- **Results forgotten.** Some proofs lay unused in old working notes until a later search found them again.

We correct mistakes in a new version and say what changed.

## What remains uncertain

A written proof read only by AI can contain a mistake that both readers missed. Our searches for earlier work can miss a paper, especially an old one or one that uses other words. If you know an earlier source or find an error, please open an issue in the [repository](https://github.com/Sinity) of the paper.
