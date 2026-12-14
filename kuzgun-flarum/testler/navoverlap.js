// Mobil ust cubukta geri/baslik/birincil kontrollerin birbirini ortup ortmedigini olcer (uye olarak).
const k = require('./kz');
const widths = (process.argv[2] || '320,360,375,390,412,767').split(',').map(Number);
const pages = ['/', '/all', '/t/kriptografi', '/t/siber-guvenlik', '/d/2', '/u/Fatiht06', '/following', '/tags'];
(async () => {
  const b = await k.launch();
  let fails = 0;
  for (const user of [null, 'siber-ayse']) {
    for (const W of widths) {
      const ctx = await k.context(b, W, 700);
      const p = await ctx.newPage();
      if (user) await k.login(p, user);
      for (const url of pages) {
        if (url === '/following' && !user) continue;
        await p.goto(k.LOCAL + (url === '/following' ? '/' : url), { waitUntil: 'networkidle' });
        if (url === '/following') await p.evaluate(() => m.route.set('/following'));
        await k.settle(p, 500);
        const r = await p.evaluate(() => {
          const els = [...document.querySelectorAll('.App-backControl, .App-titleControl, .App-primaryControl')]
            .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; });
          const boxes = els.map((e) => { const r = e.getBoundingClientRect(); return { c: e.className.split(' ').filter((x) => /App-|item-/.test(x)).join('.') || e.className.slice(0, 40), l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom) }; });
          const bad = [];
          for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i], c = boxes[j];
            if (a.l < c.r - 1 && c.l < a.r - 1 && a.t < c.b - 1 && c.t < a.b - 1) bad.push(a.c + '[' + a.l + '..' + a.r + '] x ' + c.c + '[' + c.l + '..' + c.r + ']');
          }
          // birincil kontrolun merkezine tiklaninca kendisi mi aliyor?
          const hit = [...document.querySelectorAll('.App-primaryControl')].filter((e) => e.getBoundingClientRect().width > 0).map((e) => { const r = e.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!(t && e.contains(t)); });
          const off = boxes.filter((x) => x.l < -1 || x.r > innerWidth + 1).map((x) => x.c);
          return { bad, hit, off, n: boxes.length };
        });
        const ok = r.bad.length === 0 && r.hit.every(Boolean) && r.off.length === 0;
        if (!ok) fails++;
        console.log((ok ? 'OK  ' : 'FAIL') + ' ' + (user || 'misafir') + ' ' + W + ' ' + url + ' n=' + r.n + (ok ? '' : ' ' + JSON.stringify(r)));
      }
      await ctx.close();
    }
  }
  console.log('toplam hata', fails);
  await b.close();
})();
