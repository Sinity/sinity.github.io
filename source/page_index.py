"""Build the optional in-browser search index from the PDFs served here. Requires Poppler."""
import xml.etree.ElementTree as ET
import hashlib, json, os, re, subprocess, sys, unicodedata
from pathlib import Path
root = Path(__file__).resolve().parents[1] / 'math'
def page_text(raw):
    # The PDF remains the reference, especially for mathematical notation.
    s = unicodedata.normalize("NFKC", raw)
    s = re.sub(r'([a-z])[-‐]\s*\n([a-z])', r'\1\2', s)
    s = re.sub(r'[\x00-\x1f]', ' ', s)
    return ' '.join(s.split())
def outline(path, count):
    """Use embedded top-level PDF bookmarks and their own page numbers."""
    xml=subprocess.check_output([os.environ.get('PDFTOHTML','pdftohtml'),'-xml','-stdout','-i',str(path)], stderr=subprocess.DEVNULL)
    if b'<outline>' not in xml:
        # Printed headings for the two short PDFs without embedded outlines.
        headings={
            'tangrams.pdf':[[1,'1 Saving cuts'],[2,'2 The scale of the correction'],
                [3,'3 Many simple paths in five layers'],[4,'4 Paying for the two ends']],
            'cube.pdf':[[1,'The root constant'],[1,'Two permanent estimates'],
                [2,'Selecting short cycles'],[3,'Joining and recovering the layers'],[3,'References']],
        }
        entries=headings.get(path.name,[])
        assert all(1 <= i <= count for i,_ in entries)
        return entries
    node=ET.fromstring(xml[xml.index(b'<outline>'):xml.rindex(b'</outline>')+10])
    while len(node.findall('item'))==1 and node.find('outline') is not None:
        node=node.find('outline')
    sections=[]
    for item in node.findall('item'):
        name=' '.join(''.join(item.itertext()).split())
        page=int(item.attrib['page'])
        assert 1 <= page <= count, (path, name, page)
        # The bookmark flattens a stacked fraction in the printed heading.
        if path.name=='partial-transversals.pdf' and name=='5 The gain up to r=12':
            name='5 The gain up to r = ½'
        if name:
            sections.append([page,name])
    return sections

def make():
    source=(root.parent/'source/catalogue.html').read_text() if (root.parent/'source/catalogue.html').exists() else (root/'index.html').read_text()
    urls = re.findall(r'<article [\s\S]*?href="(papers/[^"]+?\.pdf)"', source)
    urls += re.findall(r'href="/math/(preprints/[^"]+?\.pdf)"', source)
    index={}
    for url in dict.fromkeys(urls):
        path = root/url
        text = subprocess.check_output([os.environ.get('PDFTOTEXT','pdftotext'), '-layout', '-enc', 'UTF-8', str(path), '-']).decode()
        pages = [page_text(s) for s in text.rstrip('\f').split('\f')]
        assert pages and all(pages), url
        index[url]={'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'pages':pages,'sections':outline(path,len(pages))}
    file = root/'pages.json'
    body = json.dumps(index, ensure_ascii=False, separators=(',',':'))+'\n'
    if '--check' in sys.argv:
        assert file.read_text()==body
    else:
        file.write_text(body)
    print(len(index), 'PDFs,', sum(len(p['pages']) for p in index.values()), 'pages,',file.stat().st_size,'bytes')
if __name__=='__main__': make()
