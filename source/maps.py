"""Writes the research maps, math/maps/NAME/, and the page how/, each also below pl/, from source/maps/NAME.en.md and NAME.pl.md.

The two texts must agree block by block: the same headings, lists, tables and links, and the same numbers and variables.
Known are # and ##, paragraphs, lists, tables, **bold**, *italic*, [links](...), ^{powers} and [figure: name | caption].
"""
import re, sys
from collections import Counter
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://sinity.github.io/"
MAPS = {"choices": ("sky", "ring"), "words": ("ochre", "word"), "tilings": ("oxblood", "square"), "how": ("slate", None)}   # the colour and the drawing at the top
WORDS = {
    "en": dict(home="Mathematics", nav="Path", lang="Language", pdf="Full map (PDF)", date="As of", other="Polski"),
    "pl": dict(home="Matematyka", nav="Ścieżka", lang="Język", pdf="Pełna mapa (PDF, po angielsku)", date="Stan na", other="English"),
}
RING = {
    "en": dict(alt="Six groups of four items in a ring. Every dark item clashes with the two nearest light items of the next group.", item="Group {g}, item {i}", how="Pick one item in each group. Lines join items that clash.",
               clashes="Clashes: {c}", left="Choices without clashes that still fit: {k} of 128", done="No clash. All six items have the same colour, and it can be done in 128 ways.", show="Show a choice without clashes", clear="Start again"),
    "pl": dict(alt="Sześć grup po cztery elementy ustawionych w krąg. Każdy ciemny element jest w konflikcie z dwoma najbliższymi jasnymi elementami następnej grupy.", item="Grupa {g}, element {i}", how="Wybierz po jednym elemencie z każdej grupy. Linie łączą elementy w konflikcie.",
               clashes="Konflikty: {c}", left="Pasujące jeszcze wybory bez konfliktów: {k} ze 128", done="Bez konfliktu. Wszystkie sześć elementów ma ten sam kolor, a da się to zrobić na 128 sposobów.", show="Pokaż wybór bez konfliktów", clear="Od nowa"),
}
SQUARE = {
    "en": dict(alt="A square of side 110 cut into 22 different squares. The eight with an odd side are removed.", item="Remove side {s}", how="Remove squares: tap them in the drawing or tap their sides below.", sides="Sides of the 22 squares",
               state="Removed: {n}. Greatest common divisor of the remaining sides: {g}.", few="Up to seven never change it.", show="Remove the eight odd ones", clear="Start again"),
    "pl": dict(alt="Kwadrat o boku 110 podzielony na 22 różne kwadraty. Usunięto wszystkie osiem kwadratów o boku nieparzystym.", item="Usuń bok {s}", how="Usuwaj kwadraty: dotykaj ich na rysunku albo wybieraj ich boki poniżej.", sides="Boki 22 kwadratów",
               state="Usunięte: {n}. Największy wspólny dzielnik pozostałych boków: {g}.", few="Usunięcie najwyżej siedmiu nigdy go nie zmienia.", show="Usuń osiem nieparzystych", clear="Od nowa"),
}
WORD = {
    "en": dict(alt="Two trees of words. The upper one, with constant offers, has fewer branches.", how="Write a word. A block must not stand twice in a row. Crossed-out letters would do that.", offer="Letters on offer", same="Offer 0, 1, 2 every time", fresh="Offer a new letter every time",
               item="Letter {c}", no="would repeat a block", dead="With {c} the block {b} would stand twice in a row.", state="Length {n}.", left="Letters that still work: {k} of 3.", stuck="Dead end: none of the three letters works.", end="Long enough. A new letter never repeats a block, and with 0, 1, 2 there are endless words too.",
               back="Take one back", show="Show a dead end", clear="Start again"),
    "pl": dict(alt="Dwa drzewa słów. Górne, ze stałą listą, ma mniej gałęzi.", how="Pisz słowo. Żaden kawałek nie może wystąpić dwa razy z rzędu. Przekreślone litery by do tego doprowadziły.", offer="Litery do wyboru", same="Zawsze litery 0, 1, 2", fresh="Za każdym razem nowa litera",
               item="Litera {c}", no="powtórzyłaby kawałek", dead="Po dopisaniu {c} kawałek {b} wystąpiłby dwa razy z rzędu.", state="Długość: {n}.", left="Litery, które jeszcze pasują: {k} z 3.", stuck="Ślepy zaułek: żadna z trzech liter nie pasuje.", end="Wystarczy. Nowa litera nigdy nie powtarza kawałka, a z samych liter 0, 1, 2 też można pisać bez końca.",
               back="Cofnij", show="Pokaż ślepy zaułek", clear="Od nowa"),
}
TRY = {"ring": (RING, "ring-six"), "square": (SQUARE, "tile-gcd"), "word": (WORD, "words-three")}   # the drawings to try out: the words and the picture without the script

def blocks(text): return [b.strip("\n") for b in re.split(r"\n\s*\n", text.strip()) if b.strip()]
def kind(b): return next((k for k, p in (("#", r"# "), ("##", r"## "), ("figure", r"\[figure:"), ("list", r"- "), ("table", r"\|")) if re.match(p, b)), "p") + (f" {b.count(chr(10))}" if re.match(r"- |\|", b) else "")
def compare(name, en, pl):
    assert len(en) == len(pl), f"{name}: {len(en)} blocks in English, {len(pl)} in Polish"
    numbers = lambda s: Counter(re.findall(r"\d+", re.sub(r"(?<=\d)[, ](?=\d{3}\b)", "", re.sub(r"\]\([^)]*\)", "]", s))))
    for a, b in zip(en, pl):
        assert kind(a) == kind(b), f"{name}: {kind(a)} / {kind(b)}: {a[:60]}"
        assert numbers(a) == numbers(b), f"{name}: numbers differ: {a[:60]} {numbers(a) - numbers(b)} {numbers(b) - numbers(a)}"
        assert re.findall(r"\]\(([^)]*)\)", a) == re.findall(r"\]\(([^)]*)\)", b), f"{name}: links differ: {a[:60]}"
        single = lambda s: set(re.findall(r"(?<!\*)\*([A-Za-z])\*(?!\*)", s))
        assert single(a) == single(b), f"{name}: variables differ: {a[:60]}"

def inline(s, up, lang):
    s = escape(s, quote=False)
    s = re.sub(r"\^\{([^}]*)\}", r"<sup>\1</sup>", s)
    def link(m):
        to = m[2]
        if not re.match(r"https?://", to): to = up + to                              # written from the root of the site
        return f'<a href="{to}">{m[1]}</a>'
    s = re.sub(r"\[([^\]]*)\]\(([^)]*)\)", link, s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s); s = re.sub(r"\*(.+?)\*", r"<i>\1</i>", s)
    s = re.sub(r" ([=≥≤<>·−+]|&lt;|&gt;) ", r"&nbsp;\1 ", s)
    if lang == "pl": s = "".join(p if p.startswith("<") else re.sub(r"(?<![\w;])([aiouwzAIOUWZ]) ", r"\1&nbsp;", p) for p in re.split(r"(<[^>]*>)", s))
    return s

def page(name, lang, parts, both):
    colour, top = MAPS[name]; t = WORDS[lang]; path = "how/" if name == "how" else f"math/maps/{name}/"; up = "../" * (path.count("/") + (lang == "pl"))
    home = "../" * path.count("/")                              # the homepage in the same language
    say = lambda s: inline(s, up, lang)
    title, lead = parts[0].removeprefix("# "), parts[1]
    plain = lambda s: re.sub(r"\[([^\]]*)\]\([^)]*\)|[*]|\^\{([^}]*)\}", lambda m: m[1] or m[2] or "", s)
    out, figures, opened = [], [], False
    def close():
        nonlocal figures, opened
        if opened: out.append("</div>" + ("<div class=\"side\">" + "".join(figures) + "</div>" if figures else "") + "</section>\n")
        figures, opened = [], False
    for b in parts[2:]:
        k = kind(b).split()[0]
        if k == "##":
            close(); out.append(f"<section><h2>{say(b[3:])}</h2><div>\n"); opened = True
        elif k == "figure":
            fig, caption = [x.strip() for x in b[len("[figure:"):].rstrip("]").split("|", 1)]
            assert (ROOT / f"figures/{fig}.svg").exists(), f"no drawing: {fig}"
            figures.append(f'<figure><div class="plate {colour}"><img src="{up}figures/{fig}.svg" alt=""></div><figcaption>{say(caption)}</figcaption></figure>')
        elif k == "list": out.append("<ul>" + "".join(f"<li>{say(' '.join(x.split()))}</li>" for x in re.split(r"(?m)^- ", b)[1:]) + "</ul>\n")
        elif k == "table":
            rows = [[c.strip() for c in r.strip().strip("|").split("|")] for r in b.split("\n")]; assert re.fullmatch(r"[|\s:-]+", b.split("\n")[1])
            out.append("<table><thead><tr>" + "".join(f'<th scope="col">{say(c)}</th>' for c in rows[0]) + "</tr></thead><tbody>" +
                       "".join("<tr>" + "".join(f'<td data-label="{escape(plain(h))}">{say(c)}</td>' for h, c in zip(rows[0], r)) + "</tr>" for r in rows[2:]) + "</tbody></table>\n")
        else: out.append(f"<p>{say(' '.join(b.split()))}</p>\n")
    close()
    here = ("pl/" if lang == "pl" else "") + path
    if top in TRY:
        words, still = TRY[top]; r = words[lang]; data = "".join(f' data-{k}="{escape(v)}"' for k, v in r.items() if k != "alt")
        picture = f'<div class="try {top} {colour}"{data}><img src="{up}figures/{still}.svg" width="600" height="600" alt="{escape(r["alt"])}"></div>'
        script = f'<script src="{up}math/maps/{top}.js" defer></script>\n'
    elif not top: picture = script = ""
    else: picture, script = f'<div class="plate {colour}"><img src="{up}figures/{top}.svg" alt=""></div>', ""
    pdf = ROOT / f"math/maps/{name}.pdf"
    switch = (f'<b>English</b><a href="{up}pl/{path}" lang="pl" hreflang="pl">Polski</a>' if lang == "en" else
              f'<a href="{up}{path}" lang="en" hreflang="en">English</a><b>Polski</b>')
    html = f'''<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(plain(title))} – Sinity</title>
<meta name="description" content="{escape(plain(lead))}">
<link rel="canonical" href="{SITE}{here}">
<link rel="alternate" hreflang="en" href="{SITE}{path}">
<link rel="alternate" hreflang="pl" href="{SITE}pl/{path}">
<link rel="icon" href="{up}figures/icon.svg" type="image/svg+xml">
<link rel="preload" href="{up}fonts/familjen-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{up}style.css">
{script}</head>
<body class="map" style="--c:var(--{colour})">
<header>
  <nav class="path" aria-label="{t["nav"]}"><a href="{home}">Sinity</a><a href="{home}math/">{t["home"]}</a></nav>
  <nav class="lang" aria-label="{t["lang"]}">{switch}</nav>
  <div class="intro"><h1>{say(title)}</h1><p>{say(lead)}</p>{f'<p class="links"><a href="{up}math/maps/{name}.pdf">{t["pdf"]}</a></p>' if pdf.exists() else ""}</div>
  {picture}
</header>
<main>
{"".join(out)}</main>
</body>
</html>
'''
    at = ROOT / here / "index.html"; at.parent.mkdir(parents=True, exist_ok=True); at.write_text(html, encoding="utf-8")

for name in MAPS:
    files = {l: ROOT / f"source/maps/{name}.{l}.md" for l in ("en", "pl")}
    texts = {l: blocks(f.read_text(encoding="utf-8")) for l, f in files.items() if f.exists()}
    if not texts: continue
    if len(texts) == 2: compare(name, texts["en"], texts["pl"])
    else: print("only one language:", name)
    for l, parts in texts.items(): page(name, l, parts, len(texts) == 2)
    print(name, {l: sum(len(b.split()) for b in p) for l, p in texts.items()}, "words")
