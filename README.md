# sinity.github.io

The homepage at https://sinity.github.io shows the software projects and links to the papers, which are listed at https://sinity.github.io/math/. Both pages are also in Polish, at https://sinity.github.io/pl/ and https://sinity.github.io/pl/math/. The site consists of HTML files, one stylesheet, a font and drawings. The language switch keeps the current fragment. Small local scripts power the counting examples and the research maps. The papers and explanations remain readable without JavaScript.

The Polish pages are made from the English ones: change `index.html` or `math/index.html`, put the Polish text into `source/polish.txt` and run `python3 source/polish.py`. Links, versions and the order of the entries are kept only in the English pages. The program stops if a text has no translation, or if the numbers, links or status labels in a translation differ from the English.

The papers in `math/papers` are copies of the PDFs in their repositories, listed in `source/papers.txt`. Run `python3 source/papers.py` with every change of the site: it compares checksums with the public repositories, fetches what is new and writes the overview of all papers from the entries (before `polish.py`). The addresses stay the same between versions.

`figures/source/draw.py` draws every figure and checks the tilings, the number of papers and the numbers in the captions. With the path of a headless Chrome as argument it also makes the four preview images.

The font Familjen Grotesk is under the SIL Open Font License, see `fonts/OFL.txt`.

For a local preview, run `python3 source/polish.py` followed by `python3 -m http.server 8000 --bind 127.0.0.1` from the site root. Open `http://127.0.0.1:8000/math/`. The checked-in pages and PDFs are enough for offline use. Run `node source/count-check.js` for independent enumeration of the two examples and the small family counts. The same check reconstructs the two-site table and compares the powered averages numerically.

The question guide and the earlier-paper links live in `math/index.html`. When revising a paper, check its proof scope and update the corresponding commit link and short hash together. An aiXiv link identifies an index record by its Hexagon source URL. Keep records for predecessors separate from direct matches.
