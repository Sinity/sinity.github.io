"""Check both languages, preserved permalinks, source coverage and edition pins."""
from pathlib import Path
import collections, json, re, hashlib, subprocess
from urllib.parse import urlsplit
root=Path(__file__).resolve().parents[1]
pdf=json.loads((root/'math/pages.json').read_text())
for path,obj in pdf.items():
 assert hashlib.sha256((root/'math'/path).read_bytes()).hexdigest()==obj['sha256'],path
seen=None
for path in ('math/index.html','pl/math/index.html'):
 s=(root/path).read_text()
 ids=re.findall(r' id="([^"]+)"',s)
 assert len(set(ids))==len(ids)
 for url in re.findall(r' href="([^"]+)"',s):
  if url.startswith('#'):assert url[1:] in ids,url
  if urlsplit(url).path.endswith('.pdf') and not urlsplit(url).netloc:
   assert ((root/path).parent/urlsplit(url).path.lstrip('/')).exists() or (root/urlsplit(url).path.lstrip('/')).exists(),url
 rows=re.findall(r'<li data-principal="([^"]+)" data-coverage="([^"]+)" data-slug="([^"]+)"[^>]*data-path="([^"]+)"',s)
 assert len(rows)+1==len(pdf)
 if seen is not None:assert seen==rows
 seen=rows
 sec=s.split('id="collections">')[1].split('</section>')[0]
 included=re.findall(r'<h4><a href="#([^"]+)"',sec)
 assert sorted(included)==sorted(r[2] for r in rows)
 for scope,audit,k,file in rows:
  assert (scope=='complete')==(audit=='complete')
  assert file in pdf
 print(path,len(rows),sec.count('<details'),collections.Counter(x[0] for x in rows))
