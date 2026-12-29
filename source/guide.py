"""Static bilingual mathematics guide. Uses only Python's standard library."""
from html import escape, unescape
import re, json, math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def data(name):
    """Pairs of paragraphs. Each line is a separate text block in both languages."""
    entries={}
    for part in (ROOT/'source'/name).read_text().strip().split('\n\n'):
        k,*lines=part.splitlines()
        assert len(lines)%2==0 and k not in entries, k
        entries[k]=lines
    return entries
def txt(s):
    return ' '.join(unescape(re.sub('<[^>]*>','',s)).replace('\xad','').replace('\xa0',' ').split())
def inline(s):
    """Keep the inline mathematics. Without it an exponent would read as a factor."""
    return re.sub(r'<(?!/?(?:b|i|sup|sub)>)[^>]*>','',s).strip()
def match(pattern,s):
    return re.search(pattern,s,re.S)[1]
def picture(t):
    return f'<svg viewBox="0 0 300 145" aria-hidden="true">{t}</svg>'
def preview(i):
    ink='#123e43'
    if i==1:
        tiles=[60,50,23,27,24,22,14,7,16,8,6,12,15,13,2,28,26,4,21,3,18,17]
        top=[0]*110
        rects=''
        for n in tiles:
            y=min(top);x=top.index(y)
            assert all(t==y for t in top[x:x+n]) and x+n<=110
            top[x:x+n]=[y+n]*n
            col='#ffb873' if n%2 else ('#3c9284' if n in [60,28,24,18] else '#8ac5b5')
            rects+=f'<rect x="{x}" y="{y}" width="{n}" height="{n}" fill="{col}" stroke="#103f40" stroke-width="1.25"/>'
            if n>15:rects+=f'<text x="{x+n/2}" y="{y+n/2+3}" font-size="9" text-anchor="middle" fill="{ink}">{n}</text>'
        assert min(top)==max(top)==110
        return picture(f'<g transform="translate(95 17.5)">{rects}</g>')
    if i==2:
        out=''
        tree=[['']]
        for depth in range(4):
            new=[w+c for w in tree[-1] for c in 'abc']
            tree.append([s for s in new if not any(s[-n:]==s[-2*n:-n] for n in range(1,len(s)//2+1))])
        assert len(tree[-1])==18
        pos={w:22+256*i/17 for i,w in enumerate(tree[-1])}
        nodes=''
        for level in reversed(range(4)):
            for w in tree[level]:
                kids=[v for v in tree[level+1] if v[:-1]==w]
                pos[w]=sum(pos[v] for v in kids)/len(kids)
                y=14+29*level
                for v in kids:
                    out+=f'<path d="M{pos[w]:.1f} {y} {pos[v]:.1f} {y+29}" stroke="#477f83" stroke-width="1.4"/>'
                    fill=['#096a61','#de703c','#39778c']['abc'.index(v[-1])]
                    nodes+=f'<circle cx="{pos[v]:.1f}" cy="{y+29}" r="{4 if level==3 else 6}" fill="{fill}" stroke="#f1f5ee"/>'
        out+=nodes
        return picture(out+'<circle cx="150" cy="14" r="6" fill="#16383c"/>')
    pts=[(150+63*math.cos(j*math.pi/3),73+63*math.sin(j*math.pi/3)) for j in range(6)]
    points=lambda ids:' '.join('%.2f,%.2f'%pts[j] for j in ids)
    out=''.join(f'<polygon points="{points([0,j,j+1])}" fill="{clr}"/>' for j,clr in enumerate(['#ed9454','#fdcf91','#76b4aa','#338e86'],1))
    out+=''.join(f'<polyline points="{points([a,b])}" stroke="#224d50" fill="none" stroke-width="1.35"/>' for a in range(6) for b in range(a))
    return picture(out+''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="#184046" stroke="white" />' for x,y in pts))
def emblem():
    return '<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 1 33 9.5V26.5L18 35 3 26.5V9.5Z M3 9.5 18 18 33 9.5M18 18V35 M3 26.5 18 1 33 26.5Z" stroke="currentColor" fill="none" stroke-width="1.6"/></svg>'
def sync_atlas(records,notes):
    """The compact illustrated edition uses the same article titles and proof scopes."""
    atlas=ROOT/'math/atlas'
    p=atlas/'catalogue.js'
    obj=json.loads(p.read_text().split('=',1)[1].strip().rstrip(';'))
    papers=[]
    for slug,(group,body,title,pdf) in records.items():
        claim=match('<p class="claim">(.*?)</p>',body)
        status=match('<p class="status">(.*?)</p>',body)
        primary=match(r'<p class="links">(.*?)</p>',body)
        github=re.findall('<a href="(https://github.com/Sinity/[^"]+)"[^>]*>(.*?)</a>',primary)
        snapshot=next((url for url,label in github if 'Lean' in label),None)
        source=snapshot or next((url for url,label in github if 'Source' in label),github[0][0])
        hx=re.findall('<a href="(https://hexagonmath.org/[^"]+)"[^>]*>Hexagon</a>',body)
        papers.append(dict(slug=slug,title=title,group=group,claim=claim,status=status,source=source,
            lean=bool(snapshot),pdf='../'+pdf,record=hx[0] if hx else '',context=notes[slug][4]))
    obj['papers']=papers
    p.write_text("const catalogue = "+json.dumps(obj,ensure_ascii=False,indent=2)+";\n")
    path=atlas/'index.html'
    path.write_text(re.sub(r'Paper index <span>\d+</span>',f'Paper index <span>{len(papers)}</span>',path.read_text()))

def make(base,pl):
    L=lambda en,pol:pol if pl else en
    T=lambda s: s.split('|')[int(pl)]
    lang=L('en','pl')
    root=L('../','../../')
    local=L('','../../math/')
    src=local+'guide/'
    guide=data('chapters.txt')
    notes=data('reading.txt')
    glossary=data('glossary.txt')
    def blocks(d,k):
        return d[k][int(pl)::2]
    def getsection(k):
        return match(r'(<section [^>]*id="'+k+r'".*?</section>)',base)
    def links(k):
        return re.findall('<a [^>]*href="([^"]*)"[^>]*>(.*?)</a>',k,re.S)
    groups=[
      ('tiles','Plane tilings|Parkietaże płaszczyzny','grow'),
      ('squared','Squared squares|Kwadrat w kwadratach','divide'),
      ('words','Words & repetitions|Słowa i powtórzenia','tangent'),
      ('choices','Transversals|Transwersale','ring'),
      ('families','Families of sets|Rodziny zbiorów','family'),
      ('hypertrees','Hypertrees|Hiperdrzewa','peel'),
      ('entropy','Entropy|Entropia','moments'),
      ('independent-sets','Independent sets & colourings|Zbiory niezależne i kolorowania','weighted'),
      ('codes','Cycles & Gray codes|Cykle i kody Graya','walk')]
    ids=[k for k,_,_ in groups]
    navnames={k:escape(T(title)) for k,title,_ in groups}
    maps={}
    for name in ['tilings','choices','words','how']:
        route='how' if name=='how' else 'math/maps/'+name
        doc=(ROOT/L('','pl')/route/'index.html').read_text()
        maps[name]=re.sub(r'((?:src|href)=")(?:\.\./)+',r'\1'+root,doc)
    records={}; bygroup={k:[] for k in ids}
    for k in ids:
        for slug,body in re.findall(r'<article id="([^"]+)">(.*?)</article>',getsection(k),re.S):
            title=match('<h3>(.*?)</h3>',body)
            if pl and '</span>' in title:title=match('<small>(.*?)</small>',title)
            pdf=next(h for h,a in links(body) if 'papers/' in h and h.endswith('.pdf'))
            bygroup[k].append(slug)
            records[slug]=(k,body,title,pdf)
    if not pl:
        sync_atlas(records,notes)
    working=dict(re.findall('<p id="([^"]+)">(.*?)</p>',getsection('working'),re.S))
    workinggroups=['choices']
    assert list(working)==['weighted-cuts-paper']
    for (slug,body),k in zip(working.items(),workinggroups):
        pdf,title=links(body)[0]
        records[slug]=(k,body,title,pdf)
        bygroup[k].append(slug)
    nums={k:f'{i+1:02}' for i,k in enumerate(records)}
    assert set(records)==set(notes),set(records)^set(notes)
    def take(name,cls):
        s=match(r'(<div class="try '+cls+r' [^\n]*?</div>)',maps[name])
        return s.replace('id="clashes"','id="arrange"')
    def reading_map(name):
        s=match('<main>(.*?)</main>',maps[name])
        s=re.sub('<div class="try [^\n]*?</div>','',s)
        s=s.replace('<h2>','<h4>').replace('</h2>','</h4>').replace('<section>','<div class="method">').replace('</section>','</div>')
        s=s.replace('<table>','<div class="tablewrap"><table>').replace('</table>','</table></div>')
        return s
    def a(h,label,cls=''):
        return f'<a href="{h}" class="{cls}">{label}</a>'
    def label(s):
        return f'<span class="over">{s}</span>'
    def det(title,inside,cls='morebox'):
        return f'<details class="{cls}"><summary>{title}</summary><div class="inset">{inside}</div></details>'
    def paras(ps):
        return ''.join(f'<p>{p}</p>' for p in ps)
    def reference(k):
        return a('#'+k,records[k][2])
    def section(k,title,eyebrow,inside):
        return f'<section class="chapter" id="{k}">{label(eyebrow)}<h2>{title}</h2>{inside}</section>\n'
    def navrow(k,title,n=''):
        return f'<a href="#{k}"><i>{n}</i>{title}</a>'
    toc=label(L('Overview','Przegląd'))+navrow('start',L('Introduction','Wprowadzenie'),'⌂')+navrow('lab',L('Experiments','Eksperymenty'),'◇')+navrow('recent',L('New results','Nowe wyniki'),'+')+navrow('all',L('Paper index','Spis prac'),'≡')
    toc+=label(L('Chapters','Rozdziały'))+''.join(navrow(k,navnames[k],f'{i+1:02}') for i,k in enumerate(ids))
    toc+=label(L('Reference','Materiały'))+navrow('open',L('Open questions','Otwarte pytania'),'?')+navrow('glossary',L('Glossary','Słownik'),'Aa')+navrow('methods',L('Proofs & checks','Weryfikacja'),'✓')+navrow('history',L('Earlier versions','Starsze wersje'),'↺')
    toc=toc.replace(navrow('all',L('Paper index','Spis prac'),'≡'),navrow('collections',L('Research by question','Badania według pytań'),'§')+navrow('all',L('Source index','Indeks źródeł'),'≡'))
    count=len(records)
    pdfindex=ROOT/'math/pages.json'
    pdfs=json.loads(pdfindex.read_text()) if pdfindex.exists() else {}
    audits=json.loads((ROOT/'source/lean-coverage.json').read_text())
    assert audits.keys() <= records.keys()
    def coverage(slug):
        audit=audits.get(slug)
        if not audit:
            return 'unaudited'
        _,body,_,pdf=records[slug]
        if pdfs[pdf.split('math/')[-1]]['sha256'] != audit['sha256'] or audit['source'] not in body:
            return 'unaudited'
        assert audit['level'] in ('partial','complete')
        if audit['level']=='complete':
            assert audit['audit'] and (ROOT/audit['audit']).is_file()
        return audit['level']
    badges={'unaudited':L('Lean · unaudited','Lean · brak audytu'),
            'partial':L('Lean · partial','Lean · częściowa'),
            'complete':L('Lean · complete','Lean · pełna')}
    npages=sum(len(x['pages']) for x in pdfs.values())
    title=L('Discrete mathematics · Sinity','Matematyka dyskretna · Sinity')
    desc=L(f'Explore {count} papers through interactive experiments on tilings, words, graphs, hypertrees and entropy. Includes proofs, Lean sources and open questions.',f'{count} prac o parkietażach, słowach, grafach, hiperdrzewach i entropii. Interaktywne eksperymenty, dowody, kod w Leanie i otwarte pytania.')
    home=L('/math/','/pl/math/')
    top=f'''<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}"><meta name="theme-color" content="#103036">
<link rel="canonical" href="https://sinity.github.io{home}">
<link rel="alternate" hreflang="en" href="https://sinity.github.io/math/"><link rel="alternate" hreflang="pl" href="https://sinity.github.io/pl/math/">
<link rel="alternate" hreflang="x-default" href="https://sinity.github.io/math/">
<meta property="og:url" content="https://sinity.github.io{home}"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:type" content="website"><meta property="og:image" content="https://sinity.github.io/math/guide/cover{L('','-pl')}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{root}figures/icon.svg" type="image/svg+xml">
<link rel="preload" href="{root}fonts/familjen-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{src}book.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body><a class="skip" href="#start">{L('Skip to content','Przejdź do treści')}</a>
<div class="mobile"><button aria-controls="rail" aria-expanded="false" id="toggle">☰　Sinity / {L('Math','Matematyka')}</button><a href="#all">{L('Papers','Prace')} ↓</a></div>
<aside id="rail"><a class="brand" href="{L('../','../')}">{emblem()} Sinity <span>/</span> {L('Math','Matematyka')}</a>
<a class="find" href="#all"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg>{L('Find a paper','Szukaj pracy')}<kbd>/</kbd></a>
<nav aria-label="{L('Contents','Spis treści')}">{toc}</nav>
<div class="railfoot"><a href="../">{L('Sinity home','Strona główna')} ↗</a><a href="https://github.com/Sinity">GitHub ↗</a></div></aside>
<div id="shade"></div>
<main id="start"><div class="wrap"><div class="crumb"><div><a href="../">Sinity</a><span>/</span>{L('Mathematics','Matematyka')}</div><div class="switch">{L('<b>English</b><a lang="pl" hreflang="pl" href="../pl/math/">Polski</a>','<a lang="en" hreflang="en" href="../../math/">English</a><b>Polski</b>')}</div></div>
<header class="hero"><div class="intro">
{label(L('Research atlas &nbsp; / &nbsp; December 2026','Atlas badań &nbsp; / &nbsp; Grudzień 2026'))}
<h1>{L('Discrete<em>mathematics</em>','Matematyka<em>dyskretna</em>')}</h1>
<p>{L('How many cycles visit each vertex of a cube exactly once? How long can a tiling stay connected? Start with a small example and follow the proof.','Ile cykli odwiedza każdy wierzchołek kostki dokładnie raz? Jak długo kwadraty tworzą spójną całość? Od małych przykładów do dowodów.')}</p>
<div class="actions">{a('#lab',L('Try an experiment','Eksperymenty')+' <span>↓</span>','button primary')}{a('#all',L('Browse papers','Spis prac'),'button')}</div></div>
<div class="heroart" id="projection">
<div id="cube"></div>
<div class="cubefoot"><button id="play" class="jscontrol" title="{L('Play or pause the walk','Uruchom lub wstrzymaj spacer')}">▶</button>
<a href="#walk">{L('Cyclic Gray code','Cykliczny kod Graya')} <span>↘</span></a>
<div id="dimensions" class="jscontrol" role="group" aria-label="{L('Dimension','Wymiar')}">{''.join(f'<button data-d="{i}" aria-pressed="{str(i==5).lower()}">{i}D</button>' for i in [3,4,5,6])}</div></div>
<noscript><img src="{root}figures/connected-wide.svg" alt="{L('Connected squares','Połączone kwadraty')}"></noscript>
</div></header>'''
    stats=[('collections',len((ROOT/'source/collections.txt').read_text().splitlines()),'Collections|Zbiory wyników'),('working',len(working),'Working papers|Wersje robocze'),('lab',len(groups),'Chapters|Rozdziały'),('open',10,'Open questions|Otwarte pytania')]
    top+='<div class="stats">'+''.join(a('#'+k,f'<b>{n}</b>{T(name)}') for k,n,name in stats)+'</div>'
    top+=f'''<p class="byline">{L('AI systems developed the proofs, code and text under Sinity’s direction. No human peer review is claimed.','Dowody, kod i tekst opracowały systemy AI pod kierunkiem Sinity. Prace nie przeszły recenzji naukowej.')} {a('#methods',L('How the proofs are checked','Jak sprawdzamy dowody')+' ↗')}</p>'''
    top+=f'<section id="lab"><span id="guide"></span><div class="subhead"><h2>{L("Start with an experiment","Zacznij od eksperymentu")}</h2><a href="#experiments">{L("All experiments","Wszystkie eksperymenty")} ↓</a></div><div class="posters">'
    for i,(h,title,verb) in enumerate([('divide','Eight odd squares|Osiem nieparzystych kwadratów','Remove a tile|Usuń kwadrat'),('offers','The branching alphabet|Drzewo słów','Change the list|Zmień listę'),('peel','A stubborn hypertree|Oporne hiperdrzewo','Peel a triangle|Usuń trójkąt')],1):
        top+=f'<a href="#{h}" class="poster"><div>{preview(i)}</div><h3>{T(title)}</h3><span>{T(verb)} ↗</span></a>'
    top+='</div>'
    experiments=[
        ('walk','Trace a Gray code|Przejdź po kodzie Graya'),('grow','Grow a connected tiling|Rozbuduj parkietaż'),
        ('divide','Change the gcd|Zmień NWD'),('writer','Write a square-free word|Ułóż słowo bez kwadratów'),('offers','Choose the alphabet|Wybierz alfabet'),
        ('tangent','Cut a tangram|Potnij tangram'),('ring','Open the ring|Otwórz pierścień'),('arrange','Edit conflicts|Zmień konflikty'),
        ('family','Test a family|Sprawdź rodzinę'),('peel','Peel a hypertree|Redukuj hiperdrzewo'),('moments','Compare two moments|Porównaj momenty'),
        ('weighted','Weight the vertices|Zmień wagi wierzchołków'),('variance-choices','Count independent sets|Policz zbiory niezależne'),('threshold','Compare cycle covers|Porównaj pokrycia cyklami'),('gain','Compare counting bounds|Porównaj dolne ograniczenia'),('extend','Count extensions|Policz rozszerzenia'),('partition','Skip some rows|Pomiń część wierszy')]
    top+='<div id="experiments">'+det(L(f'All {len(experiments)} experiments',f'Wszystkie eksperymenty ({len(experiments)})'),'<div class="exlist">'+''.join(a('#'+k,f'<i>{i+1:02}</i> {T(title)}') for i,(k,title) in enumerate(experiments))+'</div>')+'</div></section>'
    highlights=[
        ('few-agreements','Full choices|Pełne wybory','The general lower bound is now (d/4.71)ⁿ, proved in Lean. The conjectured 2dⁿ remains open.|Ogólna dolna granica wynosi teraz (d/4,71)ⁿ i ma dowód w Leanie. Hipoteza 2dⁿ pozostaje otwarta.'),
        ('making-orders','Two rankings|Dwa rankingi','Two rankings cannot always keep what all voters agree on and together cover everything that at least half of them say. The smallest counterexample has four voters and nine candidates.|Dwa rankingi nie zawsze mogą zachować to, w czym wszyscy wyborcy są zgodni, i razem objąć wszystko, co mówi co najmniej połowa z nich. Najmniejszy kontrprzykład ma czterech wyborców i dziewięciu kandydatów.'),
        ('perfect-matchings','Perfect matchings|Skojarzenia doskonałe','A hypergraph in which all small sets of points have many edges has at least about as many perfect matchings as a random one. Lean now proves this in full.|Hipergraf, w którym wszystkie małe zbiory punktów mają wiele krawędzi, ma co najmniej mniej więcej tyle skojarzeń doskonałych co losowy. Lean dowodzi tego teraz w całości.'),
        ('hard-core','Marks without neighbours|Punkty bez sąsiadów','If groups of sites more than 2 apart are independent, the largest share of marked sites lies between 0.361275 and 0.3615. Holroyd and Liggett had asked whether it is 1/3.|Jeśli grupy miejsc odległe o więcej niż 2 są niezależne, największy udział zaznaczonych miejsc leży między 0,361275 a 0,3615. Holroyd i Liggett pytali, czy wynosi 1/3.'),
    ]
    news=''.join(a('#'+k,'<strong>'+T(h)+' ↗</strong><span>'+T(t)+'</span>') for k,h,t in highlights)
    top+='<section id="recent"><div class="subhead"><h2>'+L('New results','Nowe wyniki')+'</h2>'+label(L('29 December 2026','29 grudnia 2026'))+'</div><div class="news">'+news+'</div></section>'
    series=[r.split('|') for r in (ROOT/'source/collections.txt').read_text().splitlines() if r]
    members=[s for _,_,ss,_,_ in series for s in ss.split()]
    assert len(set(members))==len(members) and set(members)==set(records), set(members)^set(records)
    proof_labels={
        'complete':L('Full edition','Pełna weryfikacja'),
        'main-proved':L('Main result in Lean','Główny wynik w Leanie'),
        'conditional':L('Conditional proof','Dowód warunkowy'),
        'component':L('Selected steps in Lean','Wybrane kroki w Leanie'),
        'written':L('Written proof','Dowód pisemny'),
        'exploratory':L('Exploratory','Wstępne badania'),
        'unknown':L('Scope under review','Zakres do sprawdzenia')}
    claims=json.loads((ROOT/'source/principal.json').read_text())
    def proof_scope(slug):
        slug_pdf=records[slug][-1].split('math/')[-1]
        entry=claims.get(slug,{})
        if coverage(slug)=='complete': return 'complete'
        if entry.get('sha256')!=pdfs[slug_pdf]['sha256']: return 'unknown'
        if not pl and entry['evidence'] not in txt(records[slug][1]): return 'unknown'
        assert entry['level']!='complete' and entry['evidence'].strip()
        return entry['level']
    overview='<p>'+L('Read each question as a whole. Each section links to the original proof and its exact scope. Labels summarise the authors’ proof notes. Only a full edition has a separate audit of all claims.','Każde pytanie łączy powiązane wyniki. Odsyłacze prowadzą do dowodów i opisu ich zakresu. Etykiety streszczają informacje autorów. Pełna weryfikacja wymaga osobnego audytu wszystkich twierdzeń.')+'</p>'
    for i,(en,pol,items,qen,qpl) in enumerate(series,1):
        content='<p><strong>'+escape(L(qen,qpl))+'</strong></p>'
        for slug in items.split():
            _,b,title,pdf=records[slug]
            claim=re.search(r'<p class="claim">(.*?)</p>',b,re.S)
            status=re.search(r'<p class="status">(.*?)</p>',b,re.S)
            tag=proof_labels[proof_scope(slug)]
            if slug in working: tag=L('Working paper','Wersja robocza')+' · '+tag
            content+=f'<h4>{reference(slug)}</h4><p>{inline(claim[1] if claim else b.split("<br>")[-1])}</p>'
            content+='<p class="fine">'+a(pdf,'PDF ↗')+' · '+tag+' · '+(inline(status[1]) if status else a('#'+slug,L('Proof notes','Opis dowodu')))+'</p>'
            if slug=='two-inequalities':content+=a(local+'preprints/deletions/deletions.pdf',L('Deletion supplement','Dodatek o usuwaniu wierszy'))
        overview+=det(f'<i>{i:02}</i> <span>{escape(L(en,pol))}</span>',content)
    top+=section('collections',L('Research by question','Badania według pytań'),L('Collected results','Zebrane wyniki'),overview)

    alltitle=L('Source index','Indeks źródeł')
    searchtext=L('Search titles, results and proof notes','Szukaj w tytułach, wynikach i opisach dowodów')
    filters=f'''<div class="filter jscontrol">
    <div class="filters"><input id="query" type="search" aria-label="{searchtext}" placeholder="{searchtext}">
    <select id="topic" aria-label="{L('Subject','Temat')}"><option value="">{L('All subjects','Wszystkie tematy')}</option>{''.join(f'<option value="{k}">{v}</option>' for k,v in navnames.items())}</select>
    <select id="kind" aria-label="{L('Document type','Rodzaj dokumentu')}"><option value="">{L('All papers','Wszystkie prace')}</option><option value="main">{L('Published sources','Opublikowane źródła')}</option><option value="draft">{L('Working papers','Wersje robocze')}</option>{'<option value="complete">'+L('Complete Lean proofs only','Tylko pełna weryfikacja w Leanie')+'</option>' if any(coverage(s)=='complete' for s in records) else ''}{''.join(f'<option value="{code}">{name}</option>' for code,name in proof_labels.items() if code!='complete')}<option value="lean">{L('With a Lean link','Z odsyłaczem do Leana')}</option></select></div>
    <div class="filterbar"><label><input id="full" type="checkbox"> {L(f'Search inside the PDFs in English ({npages} pages)',f'Szukaj w angielskich plikach PDF ({npages} stron)')}</label><button id="clear">{L('Clear','Wyczyść')}</button></div></div>
    <div id="summary" role="status"></div><div id="matches" hidden></div>'''
    lib=''
    for slug,(k,body,title,pdf) in records.items():
        draft=slug in working
        if slug=='weighted-cuts-paper':lib+=f'<h3 id="working">{L("Working papers","Wersje robocze")}</h3>'
        primary=body if draft else match(r'<p class="links">(.*?)</p>',body)
        lean=next(((url,t) for url,t in links(primary) if ('Lean' in t and ('github.com' in url or '.lean' in url))),None)
        level=coverage(slug)
        chip=a(lean[0],badges[level]+' ↗','lean') if lean else ''
        lib+=f'<li data-principal="{proof_scope(slug)}" data-coverage="{level}" data-slug="{slug}" data-topic="{k}" data-kind="{("draft" if draft else "main")}" data-path="{pdf.split("math/")[-1]}"><a class="entry" href="#{slug}"><i>{nums[slug]}</i><span>{title}<small>{navnames[k]}</small></span></a>{chip}<a href="{pdf}" aria-label="PDF · {escape(txt(title))}" class="pdf">PDF</a></li>\n'
    lib=lib.replace('<h3 id="working">','</ul><h3 id="working">').replace('</h3>','</h3><ul class="entries">')
    card=f'<div id="library"><ul class="entries">{lib}</ul></div>'
    top+=section('all',alltitle,L(f'Library &nbsp; / &nbsp; {count} titles',f'Biblioteka &nbsp; / &nbsp; {count} tytułów'),filters+card+'<p class="fine">'+L('Complete means every mathematical claim in this edition has been checked in Lean. Partial covers selected claims. Unaudited means the edition still needs a coverage review. Follow a title for details. The deletion supplement is indexed with its parent paper.','Pełna weryfikacja oznacza, że Lean sprawdził wszystkie twierdzenia tego wydania. Częściowa obejmuje wybrane wyniki. Brak audytu oznacza, że zakres weryfikacji wydania wymaga przeglądu. Kliknij tytuł, aby poznać szczegóły. Dodatek o usuwaniu wierszy znajduje się przy pracy głównej.')+'</p>')
    lab=getsection('lab')
    ring=match(r'(<div id="ring">.*?</div>\s*)<div id="family">',lab)
    family=match(r'(<div id="family">.*?</div>\s*)</div>\s*</section>',lab)
    extra={'tiles':take('tilings','grow'),'squared':take('tilings','square'),'words':take('words','offers'),
           'choices':take('choices','clashes'),'families':family,'hypertrees':'','entropy':'','independent-sets':'','codes':''}
    names=dict(experiments)
    def experiment(key,box=''):
        attr='' if f'id="{key}"' in box else f' id="{key}"'
        return f'<div class="exercise"{attr}><div class="exercisehead">{label(L("Experiment","Eksperyment"))}<h3>{T(names[key])}</h3></div>{box or f"""<div class="mount" data-viz="{key}"></div>"""}</div>'
    def contents(pdf,extra=False):
        info=pdfs.get(pdf.split('math/')[-1])
        if not info or not info.get('sections'):return ''
        links=''.join(a(pdf+'#page='+str(page),f'<span lang="en">{escape(name)}</span><i>{L("p.","s.")} {page} ↗</i>') for page,name in info['sections'])
        title=L('Inside the PDF','Spis treści PDF (EN)') if not extra else L('Inside the deletion supplement','Spis treści dodatku o usuwaniu wierszy (EN)')
        return det(title,links,'morebox contents')
    def essay(slug):
        heading,eq,*ps=blocks(notes,slug)
        return f'<div class="read"><h4>{heading}</h4><div class="mathline">{eq}</div>{paras(ps)}</div>'
    def paper(slug):
        k,body,title,pdf=records[slug]
        head=f'<div class="paperline">{label(L("Working paper","Wersja robocza") if slug in working else L("Paper","Praca"))} <span>{nums[slug]} / {count}</span><a href="#{slug}" aria-label="{L("Permalink","Odsyłacz")}">#</a></div>'
        if slug in working:
            body=f'<div><h3>{title}</h3><p class="claim">{body.split("<br>")[-1]}</p>'+essay(slug)+'<p class="links">'+''.join(a(h,('PDF' if h==pdf else t)) for h,t in links(body))+'</p></div>'
        else:
            body=re.sub(r'<a class="back".*?</a>','',body,flags=re.S)
            body=body.replace('<p class="status">',essay(slug)+'<p class="status">').replace('<img ','<img loading="lazy" width="600" height="600" ')
        level=coverage(slug)
        if any('Lean' in t and ('github.com' in h or '.lean' in h) for h,t in links(body)):
            badge=f'<span class="coverage {level}">{badges[level]}</span>'
            if level=='complete':
                badge+=' '+a(root+audits[slug]['audit'],L('Claim audit','Zakres audytu'))
            body=body.replace('</h3>','</h3>'+badge,1)
        body=body.replace('</h3>','</h3><p class="fine">'+proof_labels[proof_scope(slug)]+'</p>',1)
        sections=contents(pdf)
        if slug=='two-inequalities':
            sections+=contents('/math/preprints/deletions/deletions.pdf',True)
        body=body.rstrip().removesuffix('</div>')+sections+'</div>'
        return f'<article id="{slug}" class="paper{" draft" if slug in working else ""}">{head}<div class="spread">{body}</div><a class="back" href="#all">↑ {alltitle}</a></article>'
    for i,(k,name,principal) in enumerate(groups):
        title,lead,focus,eq,*ps=blocks(guide,k)
        if k in ['words','choices']:principal='offers' if k=='words' else 'arrange'
        intro=f'<p class="lead">{lead}</p>'
        intro+='<div class="jump">'+''.join(a('#'+s,nums[s]+' · '+blocks(notes,s)[0]) for s in bygroup[k])+'</div>'
        intro+=f'<div class="explainer"><div class="prose"><h3>{focus}</h3><div class="mathline">{eq}</div>{paras(ps)}</div>{experiment(principal,extra[k])}</div>'
        if k in ['families','entropy','independent-sets']:
            raw=match(r'<div class="head"[^>]*>.*?</h2>(.*?)</div>\s*<article',getsection(k))
            intro+=det(L('Check the numbers','Sprawdź rachunki'),raw,'morebox numbers')
        if k=='choices':intro+=det(L('Why only two directions survive','Dlaczego zostają tylko dwa kierunki'),ring)
        if k=='words':
            intro+=f'<div class="pair">{experiment("writer",take("words","word"))}{experiment("tangent")}</div>'
        if k in ['choices','independent-sets']:
            calc='gain' if k=='choices' else 'extend'
            intro+='<div class="explainer"><div class="prose">'+paras(blocks(guide,calc))+'</div>'+experiment(calc)+'</div>'
        if k=='choices':
            intro+='<div class="explainer"><div class="prose">'+paras(blocks(guide,'partition'))+'</div>'+experiment('partition')+'</div>'
        if k=='codes':
            intro+='<div class="explainer"><div class="prose">'+paras(blocks(guide,'threshold'))+'</div>'+experiment('threshold')+'</div>'
        if k in ['tiles','words','choices']:
            m='tilings' if k=='tiles' else k
            intro+=det(L('Proof methods, failed approaches and counterexamples','Metody dowodu, nieudane próby i kontrprzykłady'),f'<p class="fine">{a("maps/"+m+"/",L("Standalone research map","Osobna mapa badań")+" ↗")}</p>'+reading_map(m),'morebox methods')
        intro+=''.join(paper(s) for s in bygroup[k])
        top+=section(k,title,f'{i+1:02} &nbsp; / &nbsp; '+navnames[k],intro)
    questions=getsection('open')
    qlist=re.findall(r'<li><h3>(.*?)</h3>(.*?)</li>',questions,re.S)
    assert len(qlist)==10
    qrefs=['degree-two','triangles','one-square','one-square','words-lists','odd-tiles','free-rows','union','one-square','collapsible-hypertrees']
    qs=''.join(det(f'<i>{i+1:02}</i> <span>{q}</span>',ans+reference(qrefs[i])) for i,(q,ans) in enumerate(qlist))
    top+=section('open',L('Open questions','Otwarte pytania'),L('Frontiers &nbsp; / &nbsp; 10 questions','Granice wiedzy &nbsp; / &nbsp; 10 pytań'),qs)
    terms=''
    for title,definition,k in sorted([(*blocks(glossary,x),x.split('.')[0]) for x in glossary],key=lambda t:t[0].lower()):
        terms+=f'<div><dt>{a("#"+k,title+" ↗")}</dt><dd>{definition}</dd></div>'
    top+=section('glossary',L('Glossary','Słownik'),L('Reference &nbsp; / &nbsp; Definitions','Materiały &nbsp; / &nbsp; Definicje'),'<dl>'+terms+'</dl>')
    top+=section('methods',L('Proofs and checks','Jak weryfikujemy wyniki'),L('Research notes &nbsp; / &nbsp; Authorship','O badaniach &nbsp; / &nbsp; Autorstwo'),reading_map('how')+a('https://lean-lang.org/',L('About Lean','O systemie Lean')+' ↗'))
    top+=getsection('history').replace('<section ', '<section class="chapter" ')
    top+=getsection('maps').replace('class="maps"','class="chapter maps"')
    top+=f'<p>{a("/math/atlas/",L("Illustrated atlas (EN)","Atlas ilustrowany (EN)"))} · {a("/math/entropy/"+L("","?lang=pl"),L("Two-site experiment","Eksperyment dla dwóch pozycji"))}</p>'
    top+=match('(<footer>.*?</footer>)',base)+'</div></main>'
    sources=['figures/count.js','figures/variance.js']+['math/maps/'+s+'.js' for s in ['grow','square','word','offers','clashes']]+['math/guide/experiments.js','math/guide/book.js']
    top+='\n'.join(f'<script src="{root+s}" defer></script>' for s in sources)
    return '\n'.join(line.rstrip() for line in top.splitlines())+'\n</body>\n</html>\n'
