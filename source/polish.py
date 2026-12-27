"""Makes the Polish pages pl/index.html and pl/math/index.html from the English pages and polish.txt.
Links, drawings, order and structure have one source, the English pages. polish.txt holds each English text with its
translation; the script stops if a text has none, if one is left over, or if numbers, variables or status kinds differ.
Run: python3 -I polish.py"""
import re, sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://sinity.github.io/"
STATUS = {"Lean": "Lean", "Written proof, not in Lean": "Dowód na piśmie, nie w Leanie", "Written proofs, not in Lean": "Dowody na piśmie, nie w Leanie", "Computation": "Obliczenia",
          "Computation only": "Tylko obliczenia", "Open": "Otwarte"}
NAMES = "aiXiv MathOverflow PDF Sinity GitHub ORCID Lean Hexagon Diderot Palomar Polylogue Sinex Lynchpin Sinnix intercept-bounce scribe-tap".split()   # stay as they are

def texts():
    """polish.txt: paragraphs of two lines, English and Polish. '#' starts a comment, '@' marks the title of a paper, ~ is a no-break space."""
    table, titles = {}, {}
    for part in re.split(r"\n\s*\n", (Path(__file__).parent / "polish.txt").read_text(encoding="utf-8").strip()):
        lines = [l for l in part.split("\n") if not l.startswith("#")]
        if not lines: continue
        assert len(lines) == 2, part
        en, pl = lines; to = titles if en[0] == "@" else table; en = en.lstrip("@")
        assert en not in table and en not in titles, f"twice: {en}"
        check(en, pl); to[en] = pl
    return table, titles
def check(en, pl):
    """Same numbers, variables and status kinds in both languages."""
    plain = lambda s: re.sub(r"<[^>]*>", " ", s.replace("&nbsp;", " ").replace("~", " "))
    numbers = lambda s: Counter(re.findall(r"\d+", re.sub(r"(?<=\d),(?=\d{3}(?!\d))", "", plain(s))))
    assert numbers(en) == numbers(pl) or re.findall(r"\d+",plain(en)) == re.findall(r"\d+",plain(pl)), f"numbers differ: {en}"
    names = lambda s: Counter(re.findall(r"<i>(\w+)</i>", s))
    assert set(names(en)) == set(names(pl)), f"variables differ: {en}"
    kinds = lambda s: re.findall(r"<b>(.*?):</b>", s)
    assert [STATUS[k] for k in kinds(en)] == kinds(pl), f"status kinds differ: {en}"
    assert en.count("<a>") == pl.count("<a>") and en.count("<sup>") == pl.count("<sup>"), f"tags differ: {en}"
def breaks(html):
    """Soft hyphens in long words, because not every browser can hyphenate Polish."""
    for word in "trans-wersal programi-stycz prawdopodo-bieństw cztero-literow cztero-element nieskoń-czon bezkwadra-tow kontr-przykład".split():
        html = html.replace(word.replace("-", ""), word.replace("-", "&shy;"))
    return html
def typeset(html):
    """No-break space after words of one letter, outside tags."""
    return "".join(p if p.startswith("<") else re.sub(r"(?<![\w;])([aiouwzAIOUWZ]) ", r"\1&nbsp;", p) for p in re.split(r"(<[^>]*>)", html.replace("~", "&nbsp;")))

def translate(page):
    html = (ROOT / ("source/catalogue.html" if page=="math/index.html" else page)).read_text(encoding="utf-8"); depth = "../" if "/" in page else ""; path = page.removesuffix("index.html")
    def look(en):
        key = en.replace("&nbsp;", "~")
        if key in NAMES: return en
        if key in TITLES: used.add(key); return TITLES[key]
        if key not in TABLE: missing.append(key); return en
        used.add(key); return TABLE[key]
    def text(run):
        a, core, z = re.fullmatch(r"(\s*)(.*?)(\s*)", run, re.S).groups()
        if not re.search(r"[A-Za-z]", re.sub(r"<[^>]*>", "", core)): return run
        links = re.findall(r"<a\b[^>]*>", core)
        if re.fullmatch(r"(?:<a\b[^>]*>[^<]*</a>\s*)+", core):                  # nothing but links: each for itself
            return a + re.sub(r">([^<]*[^<\s][^<]*)</a>", lambda m: ">" + typeset(look(m[1])) + "</a>", core) + z
        out = typeset(look(re.sub(r"<a\b[^>]*>", "<a>", core)))
        for tag in links: out = out.replace("<a>", tag.replace("<a", "<a\0", 1), 1)
        return a + breaks(out.replace("\0", "")) + z
    def attribute(m):
        name, value = m[1], m[2]
        if name == "aria-label" and ": " in value and value.split(": ", 1)[1] in TITLES:
            kind, title = value.split(": ", 1); return f'{name}="{look(kind)}: {typeset(look(title)) if kind == "PDF" else title}"'   # PDF: next to a Polish title
        return f'{name}="{typeset(look(value))}"' if value else m[0]
    # The switch, the addresses and the language of the document.
    html = re.sub(r'(<nav class="lang".*?</nav>)', "\0", html, flags=re.S)
    html = html.replace('<html lang="en">', '<html lang="pl">')
    html = re.sub(r'(rel="canonical" href="|og:url" content=")' + re.escape(SITE), rf"\g<1>{SITE}pl/", html)
    html = re.sub(r"(/figures/preview(?:-math)?)\.png", r"\1-pl.png", html)
    html = re.sub(r'((?:src|href)=")((?:\.\./)?(?:figures|fonts|style))', r"\1../\2", html)
    html = html.replace('href="papers/', 'href="../../math/papers/')                 # the same files for both languages
    html = html.replace('href="/math/entropy/"', 'href="/math/entropy/?lang=pl"')
    head, body = html.split("</head>")
    head = re.sub(r"(<title>)(.*?)(</title>)", lambda m: m[1] + look(m[2]) + m[3], head)
    head = re.sub(r'((?:description|og:title|image:alt)" content=")([^"]*)', lambda m: m[1] + typeset(look(m[2])), head)
    body = re.sub(r"<h3>([^<]*)</h3>", lambda m: m[0] if m[1] not in TITLES else f'<h3\x01><span lang="en">{m[1]}</span> <small>{typeset(look(m[1]))}</small></h3>', body)
    body = re.sub(r"(<td>\d+)\.(\d+</td>)", r"\1,\2", body)
    body = re.sub(r'(alt|aria-label)="([^"]*)"', attribute, body)
    parts = re.split(r"(<h3\x01>.*?</h3>|<(?!/?(?:a|b|i|sup|small)\b)[^>]*>)", body)
    body = "".join(p if k % 2 else text(p) for k, p in enumerate(parts)).replace("<h3\x01>", "<h3>")   # odd places: tags and titles
    up = "../" * (1 + path.count("/"))
    switch = f'<nav class="lang" aria-label="Język"><a href="{up}{path}" lang="en" hreflang="en" onclick="this.hash=location.hash">English</a><b>Polski</b></nav>'
    out = ROOT / "pl" / page; out.parent.mkdir(parents=True, exist_ok=True)
    rendered = (head + "</head>" + body).replace("\0", switch)
    if page == 'math/index.html':
        from guide import make
        (ROOT / page).write_text(make((ROOT/'source/catalogue.html').read_text(), False))
        rendered = make(rendered, True)
    out.write_text(rendered, encoding="utf-8")

if __name__ == "__main__":
    sys.path.insert(0,str(Path(__file__).resolve().parent))
    TABLE, TITLES = texts(); used, missing = set(), []
    for page in ("index.html", "math/index.html"): translate(page)
    for key in dict.fromkeys(missing): print(key + "\n")
    for key in (TABLE | TITLES).keys() - used: print("left over:", key)
    sys.exit(bool(missing or (TABLE | TITLES).keys() - used))
