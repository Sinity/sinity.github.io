"""Keeps math/papers/NAME.pdf equal to the papers at the public HEAD of their repositories, listed in papers.txt.
It compares the checksums that Git itself uses, downloads what differs and checks the download. It also checks that
the mathematics page links only to listed papers, and one for every entry. With --check it changes nothing and fails if a copy is behind.
Run: python3 -I papers.py [--check]"""
import hashlib, os, re, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAPERS = ROOT / "math/papers"

def git(*args):
    """Anonymous, so that only what is public can be copied."""
    env = os.environ | {"GIT_CONFIG_GLOBAL": "/dev/null", "GIT_CONFIG_SYSTEM": "/dev/null", "GIT_TERMINAL_PROMPT": "0"}
    return subprocess.run(["git", *args], env=env, check=True, stdout=subprocess.PIPE).stdout
def blob(data): return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()

rows = [l.split() for l in (Path(__file__).parent / "papers.txt").read_text().splitlines() if l and not l.startswith("#")]
listed = {name for name, _, _ in rows}
assert len(listed) == len(rows), "a name is listed twice"
page = (ROOT / "math/index.html").read_text(encoding="utf-8")
linked = re.findall(r'href="papers/([^"]+)\.pdf"', page)
assert all(a.split("</article>")[0].count('href="papers/') == 1 for a in page.split("<article ")[1:]), "not one paper for every entry"
assert set(linked) <= listed, f"not listed: {set(linked) - listed}"
PAPERS.mkdir(exist_ok=True)
assert {p.stem for p in PAPERS.glob("*.pdf")} <= listed, "a copy without a source"

heads, behind = {}, []
with tempfile.TemporaryDirectory() as tmp:
    for name, repo, path in rows:
        at = f"{tmp}/{repo}"
        if repo not in heads:                                                       # the list of files only, no contents
            git("clone", "-q", "--depth=1", "--filter=blob:none", "--no-checkout", f"https://github.com/Sinity/{repo}", at)
            heads[repo] = {l.split("\t")[1]: l.split()[2] for l in git("-C", at, "ls-tree", "-r", "HEAD").decode().splitlines()}
        files = heads[repo]; copy = PAPERS / f"{name}.pdf"
        if v := re.match(r"paper/v(\d+)/", path):                                   # a folder for each version: it must be the last
            assert int(v[1]) == max(int(m[1]) for f in files if (m := re.match(r"paper/v(\d+)/.*\.pdf$", f))), f"newer version: {name}"
        if copy.exists() and blob(copy.read_bytes()) == files[path]: continue
        behind.append(name)
        if "--check" in sys.argv: continue
        data = git("-C", at, "show", f"HEAD:{path}")
        assert blob(data) == files[path] and data.startswith(b"%PDF"), f"bad download: {name}"
        copy.write_bytes(data)
print(f"{len(rows)} papers,", ("behind: " if "--check" in sys.argv else "updated: ") + ", ".join(behind) if behind else "all current")
sys.exit("--check" in sys.argv and bool(behind))
