"""Writes the research maps, math/maps/NAME/, and the page how/, each also below pl/, from source/maps/NAME.en.md and NAME.pl.md.

The two texts must agree block by block: the same headings, lists, tables and links, and the same numbers and variables.
Known are # and ##, paragraphs, lists, tables, **bold**, *italic*, [links](...), ^{powers}, [figure: name | caption] and [try: name].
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
GROW = {
    "en": dict(alt="The squares of sides 1 to 18 lying together in the middle of larger squares.", how="Try it: lay the squares 1, 2, 3, … against each other, one of each side. Tap a place, then tap again to lay the square. How far do you get?",
               first="Where do you lay the 2?", state="The squares 1 to {n} are in one piece, and the test finds no dead end.", dead="Dead end: this cannot be part of a tiling.",
               edge="The marked edge between two corners is {a} long, but only squares of side {k} or more are left. They cannot fill it.",
               step="The marked edges are {a} and {b} long. One of them must be filled exactly, but only squares of side {k} or more are left.",
               room="A square of side {k} does not fit into the marked corner, and all smaller ones are used.", corner="Some square must lie in the marked corner. Whatever its side, it leads to a dead end at once.",
               good="Places for {k} that are not a dead end at once: {g} of {p}.", hint="Give me a hint",
               other="All 18, and the test finds no dead end. But a longer computer search excludes every arrangement of the 18 except one, and this is another one.",
               end="All 18! A computer search leaves only this arrangement, apart from turning and reflecting it. No tiling keeps 1 to 19 together at every step.",
               tiling="The middle of a tiling of the plane. The light squares 1 to 18 are in one piece, at every step from 1 to 18. The square 19, outlined in white, lies apart.",
               lay="Lay {k}", before="Previous place", after="Next place", back="Take one back", show="Show a tiling", clear="Start again"),
    "pl": dict(alt="Kwadraty o bokach od 1 do 18 leżące razem pośród większych kwadratów.", how="Spróbuj: układaj obok siebie kwadraty 1, 2, 3, …, po jednym każdej wielkości. Dotknij miejsca, a potem dotknij jeszcze raz, żeby położyć kwadrat. Jak daleko dojdziesz?",
               first="Gdzie położysz kwadrat 2?", state="Kwadraty od 1 do {n} tworzą jedną całość, a test nie znajduje ślepego zaułka.", dead="Ślepy zaułek: to nie może być częścią parkietażu.",
               edge="Zaznaczony brzeg między dwoma narożnikami ma długość {a}, a zostały tylko kwadraty o boku {k} lub większym. Nie da się go nimi wypełnić.",
               step="Zaznaczone brzegi mają długości {a} i {b}. Jeden z nich trzeba wypełnić dokładnie, a zostały tylko kwadraty o boku {k} lub większym.",
               room="Kwadrat o boku {k} nie mieści się w zaznaczonym narożniku, a wszystkie mniejsze są już użyte.", corner="W zaznaczonym narożniku musi leżeć jakiś kwadrat. Każdy, bez względu na bok, od razu prowadzi do ślepego zaułka.",
               good="Miejsca dla {k}, które nie są od razu ślepym zaułkiem: {g} z {p}.", hint="Podpowiedz",
               other="Wszystkie 18 już leży, a test nie znajduje ślepego zaułka. Dłuższe obliczenia wykluczają jednak każde ułożenie tych 18 kwadratów poza jednym, a to jest inne.",
               end="Wszystkie 18 już leży! Poszukiwania komputerowe wykluczyły wszystkie inne ułożenia, nie licząc obrotów i odbić tego jednego. W żadnym parkietażu kwadraty nie tworzą jednej całości na każdym kroku od 1 do 19.",
               tiling="Środek parkietażu płaszczyzny. Jasne kwadraty od 1 do 18 tworzą jedną całość, na każdym kroku od 1 do 18. Kwadrat 19, w białej ramce, leży osobno.",
               lay="Połóż {k}", before="Poprzednie miejsce", after="Następne miejsce", back="Cofnij", show="Pokaż parkietaż", clear="Od nowa"),
}
CLASHES = {
    "en": dict(alt="Four rings of groups of four items, each with one choice without clashes circled.", how="Try it: four groups of four items. Join items of different groups to make them clash, at most two clashes for each item. Can you leave fewer than 32 choices?",
               item="Group {g}, item {i}, clashes: {c}", state="Clashes: {e}. Choices without a clash: {c} of 256.", least="It never falls below 32.", full="No further clash fits, and the number is still above 32.",
               ring="This is the ring. No other pattern goes down to 32, and none goes lower.", random="Fill at random", show="Show the ring", clear="Start again"),
    "pl": dict(alt="Cztery kręgi grup po cztery elementy, w każdym zaznaczony jeden wybór bez konfliktów.", how="Spróbuj: cztery grupy po cztery elementy. Łącz elementy różnych grup, żeby były w konflikcie. Każdy element może mieć najwyżej dwa konflikty. Czy uda się zostawić mniej niż 32 wybory?",
               item="Grupa {g}, element {i}, konflikty: {c}", state="Konflikty: {e}. Wybory bez konfliktów: {c} z 256.", least="Liczba wyborów nigdy nie spada poniżej 32.", full="Żaden konflikt już się nie zmieści, a wyborów wciąż jest więcej niż 32.",
               ring="To jest krąg. Żaden inny układ nie schodzi do 32 i żaden nie schodzi niżej.", random="Wypełnij losowo", show="Pokaż krąg", clear="Od nowa"),
}
OFFERS = {
    "en": dict(how="Try the other side: you make the offers. At each of six steps, tap the letter to leave out. The number behind it says how many words without a repeated block are possible up to there.", step="Step {i}", item="Leave out {c}",
               state="Words of six letters: {n}. With the same three letters every time: {m}.", more="Can you get it down to that?", least="No offers leave fewer. For every length, the same three letters every time leave the fewest words.", random="At random", same="The same every time"),
    "pl": dict(how="Spróbuj z drugiej strony: to ty podajesz litery. W każdym z sześciu kroków dotknij litery, którą chcesz pominąć. Liczba obok mówi, ile słów bez powtórzonego kawałka można ułożyć do tego kroku włącznie.", step="Krok {i}", item="Pomiń {c}",
               state="Słowa z sześciu liter: {n}. Gdy za każdym razem są te same trzy litery: {m}.", more="Czy uda ci się zejść do tej liczby?", least="Mniej się nie da. Dla każdej długości najmniej słów zostaje, gdy za każdym razem są te same trzy litery.", random="Losowo", same="Zawsze te same"),
}
TRY = {"grow": (GROW, "connected"), "clashes": (CLASHES, "rings"), "offers": (OFFERS, None), "ring": (RING, "ring-six"), "square": (SQUARE, "tile-gcd"), "word": (WORD, "words-three")}   # the drawings to try out: the words and the picture without the script

def blocks(text): return [b.strip("\n") for b in re.split(r"\n\s*\n", text.strip()) if b.strip()]
def kind(b): return next((k for k, p in (("#", r"# "), ("##", r"## "), ("figure", r"\[figure:"), ("try", r"\[try:"), ("list", r"- "), ("table", r"\|")) if re.match(p, b)), "p") + (f" {b.count(chr(10))}" if re.match(r"- |\|", b) else "")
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
    scripts = []
    def tryout(name, at=""):                                    # a drawing to try out; without the script it is a picture, or empty and hidden
        words, still = TRY[name]; r = words[lang]; scripts.append(f'<script src="{up}math/maps/{name}.js" defer></script>\n')
        data = "".join(f' data-{k}="{escape(v)}"' for k, v in r.items() if k != "alt")
        return f'<div class="try {name} {colour}"{at}{data}>' + (f'<img src="{up}figures/{still}.svg" width="600" height="600" alt="{escape(r["alt"])}">' if still else "") + "</div>"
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
        elif k == "try": puzzle = b[len("[try:"):].rstrip("]").strip(); out.append(tryout(puzzle, f' id="{puzzle}"') + "\n")
        elif k == "list": out.append("<ul>" + "".join(f"<li>{say(' '.join(x.split()))}</li>" for x in re.split(r"(?m)^- ", b)[1:]) + "</ul>\n")
        elif k == "table":
            rows = [[c.strip() for c in r.strip().strip("|").split("|")] for r in b.split("\n")]; assert re.fullmatch(r"[|\s:-]+", b.split("\n")[1])
            out.append("<table><thead><tr>" + "".join(f'<th scope="col">{say(c)}</th>' for c in rows[0]) + "</tr></thead><tbody>" +
                       "".join("<tr>" + "".join(f'<td data-label="{escape(plain(h))}">{say(c)}</td>' for h, c in zip(rows[0], r)) + "</tr>" for r in rows[2:]) + "</tbody></table>\n")
        else: out.append(f"<p>{say(' '.join(b.split()))}</p>\n")
    close()
    here = ("pl/" if lang == "pl" else "") + path
    picture = tryout(top) if top in TRY else ""
    script = "".join(reversed(scripts))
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
