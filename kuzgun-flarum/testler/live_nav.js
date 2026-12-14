// CANLI misafir: mobil ust cubukta kontrol cakismasi (eski vs yeni). Yalnizca GET, uretime yazmaz.
const k = require('./kz');
const fs = require('fs');
const LIVE = 'https://siberkuzgun.freeflarum.com';
const B = '/tmp/claude-0/s/548419127919/scratchpad/';
const newFooter = fs.readFileSync(B + 'out/footer.html', 'utf8');
const newCustom = fs.readFileSync(B + 'out/new_custom_compiled.css', 'utf8');
const widths = (process.argv[2] || '320,360,390').split(',').map(Number);
const MODE = process.argv[3] || 'new';

async function patch(ctx) {
  if (MODE === 'old') return;
  await ctx.route(/siberkuzgun\.freeflarum\.com\/(\?.*)?(d\/|u\/|t\/|all|tags|$)/, async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const res = await route.fetch(); let body = await res.text();
    const a = body.indexOf('<!-- KUZGUN UNIFIED THEME START -->'), z = body.indexOf('<!-- KUZGUN UNIFIED THEME END -->');
    if (a >= 0 && z >= 0) body = body.slice(0, a) + newFooter + body.slice(z + '<!-- KUZGUN UNIFIED THEME END -->'.length);
    route.fulfill({ response: res, body, headers: { ...res.headers(), 'content-type': 'text/html; charset=utf-8' } });
  });
  await ctx.route(/\/assets\/forum\.css/, async (route) => {
    const res = await route.fetch(); let css = await res.text();
    const s = css.indexOf('.kg-v4{'), e = css.indexOf(':root{--tag-bg:var(--control-bg)', s);
    if (s >= 0 && e >= 0) css = css.slice(0, s) + newCustom + css.slice(e);
    route.fulfill({ response: res, body: css, headers: { ...res.headers(), 'content-type': 'text/css' } });
  });
}

(async () => {
  const b = await k.launch();
  let fails = 0;
  for (const W of widths) {
    const ctx = await k.context(b, W, 700);
    await patch(ctx);
    const p = await ctx.newPage();
    await p.goto(LIVE + '/', { waitUntil: 'networkidle' }); await k.settle(p, 800);
    const tag = await p.evaluate(() => { const t = app.store.all('tags').filter((x) => x.parent && x.parent())[0]; return t ? t.slug() : null; });
    for (const url of ['/', '/all', '/tags', '/d/1', '/t/' + tag]) {
      if (url !== '/') { await p.evaluate((u) => m.route.set(u), url); await k.settle(p, 1200); }
      const r = await p.evaluate(() => {
        const boxes = [...document.querySelectorAll('.App-backControl, .App-titleControl, .App-primaryControl')]
          .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; })
          .map((e) => { const r = e.getBoundingClientRect(); return { c: e.className.split(' ').filter((x) => /App-/.test(x)).join('.'), l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom) }; });
        const bad = [];
        for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i], c = boxes[j];
          if (a.l < c.r - 1 && c.l < a.r - 1 && a.t < c.b - 1 && c.t < a.b - 1) bad.push(a.c + '[' + a.l + '..' + a.r + '] x ' + c.c + '[' + c.l + '..' + c.r + ']');
        }
        return { bad, n: boxes.length };
      });
      if (r.bad.length) fails++;
      console.log((r.bad.length ? 'FAIL' : 'OK  ') + ' ' + MODE + ' ' + W + ' ' + url + ' n=' + r.n + ' ' + (r.bad.length ? JSON.stringify(r.bad) : ''));
    }
    await ctx.close();
  }
  console.log('toplam hata', fails);
  await b.close();
})();
