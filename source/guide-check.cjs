// Run from the site root with Playwright installed and a static server running.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {createHash}=require('node:crypto');
const root=process.env.BASE||'http://127.0.0.1:8000';
const index=JSON.parse(fs.readFileSync('math/pages.json'));
for(const [url,rec] of Object.entries(index)){
  const pdf=fs.readFileSync('math/'+url);
  assert.equal(createHash('sha256').update(pdf).digest('hex'),rec.sha256,url);
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,headless:true});
  const errors=[];
  try{
    const cases=[['en',1440,true],['pl',390,true],['en',360,false],['pl',1280,false]];
    for (const [lang,width,scripts] of cases){
      const page=await browser.newPage({viewport:{width,height:900},javaScriptEnabled:scripts});
      const base=root+(lang==='pl'?'/pl':'')+'/math/';
      page.setDefaultTimeout(4500);
      page.on('pageerror',e=>errors.push(String(e)));
      page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
      await page.goto(base,{waitUntil:'load',timeout:45000});
      const report=await page.evaluate(()=>{
        const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
        const hashes=[...document.querySelectorAll('a[href^="#"]')].map(a=>a.hash.slice(1));
        const loc=[...document.querySelectorAll('a[href],link[href],script[src],img[src]')].map(e=>new URL(e.href||e.src)).filter(a=>a.origin===location.origin);
        return {lang:document.documentElement.lang,duplicates:ids.filter((x,i)=>ids.indexOf(x)!==i),
          missing:hashes.filter(k=>!ids.includes(k)),files:[...new Set(loc.map(u=>u.pathname))],
          papers:document.querySelectorAll('.paper').length,items:document.querySelectorAll('.entries li').length,
          overflow:document.body.scrollWidth-innerWidth,keys:[...document.querySelectorAll('[data-path]')].map(n=>n.dataset.path)};
      });
      console.log(lang,width,scripts,'titles',report.papers,'local assets',report.files.length);
      assert.equal(report.lang,lang);assert.equal(report.papers,report.items);
      assert.deepEqual(report.duplicates,[]);assert.deepEqual(report.missing,[]);
      assert.equal(report.overflow,0);
      assert.deepEqual([...report.keys,'preprints/deletions/deletions.pdf'].sort(),Object.keys(index).sort());
      const missing=report.files.filter(p=>!fs.existsSync('.'+p+(p.endsWith('/')?'index.html':'')));
      assert.deepEqual(missing,[]);
      const table=await page.locator('.contents a').evaluateAll(as=>as.map(a=>[new URL(a.href).pathname.split('/math/')[1],+a.hash.split('=')[1]]));
      assert.equal(table.length,Object.values(index).reduce((n,x)=>n+x.sections.length,0));
      for(const [path,p] of table)assert.ok(index[path] && 1<=p && p<=index[path].pages.length);
      assert.equal(await page.locator('#recent a').count(),4);
      if(!scripts){await page.close();continue}
      const get=s=>page.locator(s).first();
      const click=async s=>get(s).click();
      const slide=async(s,v)=>get(s).evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))},String(v));
      const read=async s=>get(s).innerText();
      if(width<880){
        await click('#toggle');assert.ok(await get('#rail').isVisible());
        await click('#rail a[href="#words"]');assert.ok(!await get('#rail').isVisible());
        assert.equal(new URL(page.url()).hash,'#words');
      }
      await page.keyboard.press('/');assert.ok(await get('#query').evaluate(el=>el===document.activeElement));
      await get('#query').fill('transversal');
      assert.ok(await page.locator('.entries li:visible').count()>0);
      await get('#query').fill('torsion');await click('#full');
      await get('#matches a').waitFor();
      assert.match(await get('#matches a').getAttribute('href'),/collapsible-hypertrees.pdf#page=/);
      await click('#clear');
      await get('#kind').selectOption('main-proved');
      assert.deepEqual(await page.locator('.entries li:visible').evaluateAll(rs=>rs.map(r=>r.dataset.slug)),
        await page.locator('.entries li[data-principal="main-proved"]').evaluateAll(rs=>rs.map(r=>r.dataset.slug)));
      assert.equal(await get('[data-slug="six-tests"]').isVisible(),true);
      assert.equal(await get('[data-slug="six-tests"]').getAttribute("data-coverage"),"partial");
      const audit=await page.locator('a[href$="audits/five-tests.html"]').first().getAttribute("href");
      assert.equal(new URL(audit,base).pathname,"/math/audits/five-tests.html");
      assert.equal(await get('[data-slug="perfect-matchings"]').getAttribute('data-coverage'),'partial');
      assert.equal(await get('[data-slug="perfect-matchings"]').isVisible(),true);
      assert.equal(await get('[data-slug="pool"]').isVisible(),false);
      await get('#kind').selectOption('draft');assert.equal(await page.locator('.entries li:visible').count(),1);
      await click('#clear');await click('.stats a[href="#working"]');
      assert.ok(await get('#working').evaluate(el=>el.getBoundingClientRect().top>=0 && el.getBoundingClientRect().top<innerHeight));
      await click('#dimensions [data-d="6"]');assert.equal(await get('#phase').getAttribute('max'),'63');
      await slide('#phase',63);await click('#walk [data-id="next"]');assert.equal(await get('#phase').inputValue(),'0');
      await click('#play');await page.waitForTimeout(800);await click('#play');assert.notEqual(await get('#phase').inputValue(),'0');
      await click('#grow .keys button');assert.ok(await get('#grow .keys button:nth-child(4)').isEnabled());
      await click('#divide .keys button');assert.equal(await page.locator('#divide .sides [aria-pressed=true]').count(),8);
      await click('#writer .letters button');assert.ok(await get('#writer .dead').isVisible());
      await click('#offers .keys button:last-child');assert.equal(await read('#offers .steps > div:first-child b'),'3');
      await click('#tangent [data-id="ABBA"]');assert.match(await read('#tangent output'),/2/);
      await click('#arrange .keys button:last-child');assert.match(await read('#arrange [role="status"]'),/256/);
      await click('#arrange .keys button:nth-child(2)');assert.match(await read('#arrange [role="status"]'),/32/);
      await click('#sets button:nth-child(6)');assert.ok(await page.locator('#sets .error').count());
      await click('#reset');await slide('#deg',10);await slide('#nrows',20);assert.ok((await read('#gain output')).length>10);
      await click('#peel [data-id="rp"]');assert.ok(await get('#peel [data-id="go"]').isDisabled());
      await click('#peel [data-id="cone"]');
      for(let j=0;j<10;j++)await click('#peel [data-id="go"]');
      assert.equal(await page.locator('#peel svg path').count(),5);
      await click('#peel [data-id="undo"]');assert.ok(await get('#peel [data-id="go"]').isEnabled());
      await slide('#q',2);assert.match(await read('#moments output'),/-0[.,]/);
      await click('#partition [data-id="4"]');await slide('#activity-t',1);
      assert.match(await read('#partition .bar b'),/^47$/);
      assert.match(await read('#partition .bar.alt b'),/^49$/);
      await click('#partition [data-id="high"]');assert.equal(await get('#activity-t').inputValue(),'4.54');
      await click('#weighted [data-id="covered"]');assert.match(await read('#weighted .bar.alt b'),/^1[.,]2$/);
      await click('#weighted [data-id="signed"]');assert.match(await read('#weighted .bar.alt b'),/^1[.,]04$/);
      await click('#weighted [data-id="count"]');
      await slide('#middle',0);assert.match(await read('#weighted output'),/= 0$/);
      await click('#extend [data-id="18"]');await slide('#rank',6);assert.match(await read('#extend output'),/₊₁ = 0$/);
      const old=await read('#threshold output');await slide('#size',1800);assert.notEqual(await read('#threshold output'),old);
      await page.goto(base+'#ring');await get('#closed').waitFor();await click('#closed');
      assert.match(await read('#clashes'),/7/);
      await page.goto(base+'#variance-choices');await click('[data-edges="3"]');assert.equal(await read('#variance-values tr:last-child td'),'3/16');
      await click('.switch a');assert.ok(page.url().endsWith('#variance-choices'));
      assert.notEqual(await page.locator('html').getAttribute('lang'),lang);
      await page.close();
      console.log('Navigation, PDF search and all 17 experiments passed.');
    }
    const atlas=await browser.newPage();
    atlas.on('pageerror',e=>errors.push(String(e)));
    await atlas.goto(root+'/math/atlas/#index');
    assert.equal(await atlas.locator('.entry').count(),Object.keys(index).length-2);
    await atlas.goto(root+'/math/atlas/#sets');await atlas.locator('.option button').last().click({timeout:5000});
    assert.match(await atlas.locator('output').innerText(),/17\/36/);
    assert.deepEqual(errors,[]);
    console.log('Compact atlas and local link checks passed.');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
