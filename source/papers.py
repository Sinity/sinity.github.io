"""Keeps math/papers/NAME.pdf equal to the papers at the public HEAD of their repositories, listed in papers.txt.
It compares the checksums that Git itself uses, downloads what differs and checks the download. It also checks that
the mathematics page links only to listed papers, and one for every entry. With --check it changes nothing and fails if a copy is behind.
Run: python3 -I papers.py [--check]"""
import hashlib, json, re, sys
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent.parent
PAPERS = ROOT / "math/papers"

def get(url): return urlopen(Request(url, headers={"User-Agent": "papers.py"}), timeout=60).read()
def blob(data): return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()

rows = [l.split() for l in (Path(__file__).parent / "papers.txt").read_text().splitlines() if l and not l.startswith("#")]
listed = {name for name, _, _ in rows}
assert len(listed) == len(rows), "a name is listed twice"
page = (ROOT / "math/index.html").read_text(encoding="utf-8")
linked = re.findall(r'href="papers/([^"]+)\.pdf"', page)
assert len(set(linked)) == len(linked) == page.count("<article "), "not one paper for every entry"
assert set(linked) <= listed, f"not listed: {set(linked) - listed}"
PAPERS.mkdir(exist_ok=True)
assert {p.stem for p in PAPERS.glob("*.pdf")} <= listed, "a copy without a source"

heads, behind = {}, []
for name, repo, path in rows:
    if repo not in heads:
        tree = json.loads(get(f"https://api.github.com/repos/Sinity/{repo}/git/trees/HEAD?recursive=1"))
        assert not tree["truncated"], repo
        heads[repo] = {f["path"]: f["sha"] for f in tree["tree"]}, json.loads(get(f"https://api.github.com/repos/Sinity/{repo}/commits/HEAD"))["sha"]
    files, commit = heads[repo]
    if v := re.match(r"paper/v(\d+)/", path):                                       # a folder for each version: it must be the last
        assert int(v[1]) == max(int(m[1]) for f in files if (m := re.match(r"paper/v(\d+)/.*\.pdf$", f))), f"newer version: {name}"
    copy = PAPERS / f"{name}.pdf"
    if copy.exists() and blob(copy.read_bytes()) == files[path]: continue
    behind.append(name)
    if "--check" in sys.argv: continue
    data = get(f"https://raw.githubusercontent.com/Sinity/{repo}/{commit}/{path}")
    assert blob(data) == files[path] and data.startswith(b"%PDF"), f"bad download: {name}"
    copy.write_bytes(data)
print(f"{len(rows)} papers,", ("behind: " if "--check" in sys.argv else "updated: ") + ", ".join(behind) if behind else "all current")
sys.exit("--check" in sys.argv and bool(behind))
