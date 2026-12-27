// Render the live, interactive diagram into 1200 by 630 social previews.
const { chromium } = require('playwright');
const root = process.env.BASE || 'http://127.0.0.1:8000';
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROME || undefined});
  try {
    for (const pl of [false,true]) {
      const page = await browser.newPage({viewport:{width:1200,height:630}});
      await page.goto(root + (pl?'/pl':'') + '/math/');
      await page.waitForSelector('#cube svg');
      await page.addStyleTag({content:`
        body{height:630px;border-top:11px solid #103036;overflow:hidden}
        main{margin:0;padding:0}.wrap{max-width:none}
        .wrap>*:not(header),aside,#rail,.mobile,.cubefoot,.actions{display:none!important}
        .hero{padding:0 56px 10px 68px;height:619px;grid-template-columns:1fr 1fr;gap:14px}
        h1{font-size:84px;line-height:1;margin:24px 0 34px}
        .over{font-size:17px}
        .intro p{font-size:22px;max-width:22em;text-wrap:pretty}
        #cube{max-height:490px}
      `});
      await page.evaluate(async () => {
        document.querySelector('.intro .over').textContent = document.documentElement.lang === 'pl' ? 'Sinity   /   Atlas badań' : 'Sinity   /   Research atlas';
        await document.fonts.ready;
      });
      await page.screenshot({path:'math/guide/cover'+(pl?'-pl':'')+'.png'});
      await page.close();
    }
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
