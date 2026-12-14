// 9 genislik x sayfa matrisi: yatay tasma, JS hatasi, temel ogeler, ekran goruntusu
const k = require('./kz');
const fs = require('fs');
const widths = [320, 360, 375, 390, 412, 768, 1024, 1366, 1920];
const pages = [
  ['home', '/'],
  ['konu', '/d/2'],
  ['liste', '/all'],
  ['profil', '/u/Fatiht06'],
  ['kategoriler', '/tags'],
  ['bildirim', '/notifications'],
  ['ayarlar', '/settings'],
  ['arama', '/all?q=nmap'],
  ['uyeler', '/users'],
  ['siralama', '/rankings'],
];
(async () => {
  const b = await k.launch();
  const rows = [];
  for (const w of widths) {
    const ctx = await k.context(b, w, w < 768 ? 844 : 900);
    const p = await ctx.newPage();
    const errs = [];
    k.collect(p, errs, 'm' + w);
    await k.login(p, 'Fatiht06');
    for (const [name, url] of pages) {
      errs.length = 0;
      await p.goto(k.LOCAL + url, { waitUntil: 'networkidle' });
      await k.settle(p, 500);
      const r = await p.evaluate(() => ({
        ovf: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        banner: !!document.querySelector('.kg-v4'),
        footer: !!document.querySelector('#kuzgun-footer-final img'),
        hdr: (() => { const h = document.querySelector('#header'); return h ? Math.round(h.getBoundingClientRect().height) : 0; })(),
        navOverlap: (() => {
          const a = document.querySelector('#app-navigation');
          const c = document.querySelector('.App-content');
          if (!a || getComputedStyle(a).display === 'none') return false;
          const ra = a.getBoundingClientRect(), rc = c.getBoundingClientRect();
          return rc.top < ra.bottom - 1 && getComputedStyle(a).position === 'fixed';
        })(),
      }));
      const bad = errs.filter((e) => !/status of 404/.test(e) || url !== '/following');
      rows.push({ w, page: name, ovf: r.ovf, banner: r.banner, footer: r.footer, navOverlap: r.navOverlap, errors: bad.length, err1: bad[0] || '' });
      if (['home', 'konu', 'profil'].includes(name)) await k.shot(p, `m-${name}-${w}`);
    }
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(k.OUT + 'matrix.json', JSON.stringify(rows, null, 1));
  let fails = 0;
  for (const r of rows) {
    const ok = r.ovf <= 1 && r.banner && r.footer && !r.navOverlap && r.errors === 0;
    if (!ok) fails++;
    if (!ok) console.log('FAIL', JSON.stringify(r));
  }
  console.log('toplam', rows.length, 'kombinasyon, başarısız', fails);
})();
