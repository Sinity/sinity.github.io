# Counting Hamilton cycles in the hypercube

**Current paper:** [Counting Hamilton cycles in the hypercube up to a bounded additive term](hamilton-cubes.pdf) · [LaTeX source](hamilton-cubes.tex) · [repository](https://github.com/Sinity/hamilton-cycles). It proves $(d-0.2105)/e\le H(d)^{1/2^d}\le d/e+O(d^{-1/10})$ for all large $d$ and replaces the draft described below.

[Three-page draft](cube.pdf) · [LaTeX source](cube.tex)

Count Hamilton cycles of the binary d-cube as undirected edge sets. Coordinates retain their names. Starting point and direction are immaterial. The proof gives

$$H(d)^{1/2^d}=d/e+O(\log d).$$

This gives multiplier 1 in [Mütze, §3.11, P12](https://tmuetze.de/papers/survey.pdf#page=17). The error still permits a factor exponential in $O(2^d\log d/d)$ in the count. The last paragraph explains the cost of this particular construction.

AI systems developed, wrote and reviewed this hand proof. No human verification, formal certification or priority claim is implied.

To rebuild with TeX Live 2025, run twice in this directory.

    SOURCE_DATE_EPOCH=1798243200 FORCE_SOURCE_DATE=1 pdflatex -no-shell-escape -halt-on-error cube.tex

The bibliography is inline. Different TeX installations can change PDF bytes.
