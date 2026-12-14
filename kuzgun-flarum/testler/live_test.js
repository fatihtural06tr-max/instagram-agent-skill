// CANLI misafir testi: uretime yazmadan, tarayici icinde eski altbilgi+CSS yerine yenisini koyar.
const k = require('./kz');
const fs = require('fs');
const LIVE = 'https://siberkuzgun.freeflarum.com';
const B = '/tmp/claude-0/s/548419127919/scratchpad/';
const newFooter = fs.readFileSync(B + 'out/footer.html', 'utf8');
const newCustom = fs.readFileSync(B + 'out/new_custom_compiled.css', 'utf8');
const widths = (process.argv[2] || '390,1366').split(',').map(Number);
const MODE = process.argv[3] || 'new'; // new | old

async function patch(ctx, log) {
  await ctx.route(/siberkuzgun\.freeflarum\.com\/(\?.*)?(d\/|u\/|t\/|all|tags|$)/, async (route) => {
    if (route.request().resourceType() !== 'document' || MODE === 'old') return route.continue();
    const res = await route.fetch();
    let body = await res.text();
    const a = body.indexOf('<!-- KUZGUN UNIFIED THEME START -->');
    const z = body.indexOf('<!-- KUZGUN UNIFIED THEME END -->');
    if (a < 0 || z < 0) { log.push('altbilgi işaretleri bulunamadı'); return route.fulfill({ response: res, body }); }
    body = body.slice(0, a) + newFooter + body.slice(z + '<!-- KUZGUN UNIFIED THEME END -->'.length);
    route.fulfill({ response: res, body, headers: { ...res.headers(), 'content-type': 'text/html; charset=utf-8' } });
  });
  await ctx.route(/\/assets\/forum\.css/, async (route) => {
    if (MODE === 'old') return route.continue();
    const res = await route.fetch();
    let css = await res.text();
    const s = css.indexOf('.kg-v4{');
    const e = css.indexOf(':root{--tag-bg:var(--control-bg)', s);
    if (s < 0 || e < 0) { log.push('CSS sınırları bulunamadı'); return route.fulfill({ response: res, body: css }); }
    css = css.slice(0, s) + newCustom + css.slice(e);
    route.fulfill({ response: res, body: css, headers: { ...res.headers(), 'content-type': 'text/css' } });
  });
}

(async () => {
  const b = await k.launch();
  const out = [];
  for (const w of widths) {
    const ctx = await k.context(b, w, w < 768 ? 844 : 900);
    const log = [];
    await patch(ctx, log);
    const p = await ctx.newPage();
    const errs = [];
    k.collect(p, errs, 'live' + w);
    await p.goto(LIVE + '/', { waitUntil: 'networkidle', timeout: 60000 });
    await k.settle(p, 1500);
    const home = await p.evaluate(() => ({
      v5: document.documentElement.classList.contains('kz-v5'),
      cats: document.querySelectorAll('.TagCategory').length,
      act: document.querySelectorAll('.kz-act-row').length,
      actVisible: [...document.querySelectorAll('.kz-act-row')].filter((x) => x.offsetParent).length,
      actState: (document.querySelector('.kz-act-state') || {}).textContent || '',
      oldBits: document.querySelectorAll('#kz5-accountbar, .kz5-tabs, #kz5-dialog, #kuzgun-unified-css').length,
      ovf: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      footer: !!document.querySelector('#kuzgun-footer-final img'),
      banner: !!document.querySelector('.kg-v4'),
      widgets: [...document.querySelectorAll('.FofWidgets-Widget')].map((x) => x.className.split(' ').pop()),
    }));
    out.push(`${w} ANA: ${JSON.stringify(home)}`);
    await k.shot(p, `live-${MODE}-home-${w}`, true);
    const firstTopic = await p.$('.kz-act-row .kz-act-topic');
    if (firstTopic) {
      await firstTopic.click();
      await p.waitForURL(/\/d\//, { timeout: 20000 });
      await k.settle(p, 1500);
      const d = await p.evaluate(() => ({
        posts: document.querySelectorAll('.PostStream-item .CommentPost').length,
        crumbs: [...document.querySelectorAll('.kz-crumbs a')].map((a) => a.textContent.trim()),
        byline: !!document.querySelector('.kz-byline'),
        postref: document.querySelectorAll('.kz-postref').length,
        pu: document.querySelectorAll('.PostStream-item .kz-pu').length,
        ovf: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      }));
      out.push(`${w} KONU: ${JSON.stringify(d)}`);
      await k.shot(p, `live-${MODE}-d-${w}`, true);
      const a = await p.$(w < 768 ? '.PostStream-item .PostUser-name a' : '.PostStream-item .kz-pu-name');
      if (a) {
        if (w < 768) await a.tap(); else { await a.hover(); await p.waitForTimeout(800); }
        const c = await p.waitForSelector('.kz-member-card .UserCard', { timeout: 8000 }).then(() => true).catch(() => false);
        await p.waitForTimeout(600);
        const card = await p.evaluate(() => { const el = document.querySelector('.kz-member-card'); if (!el) return null; const r = el.getBoundingClientRect(); return { inView: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, n: document.querySelectorAll('.kz-member-card').length, native: document.querySelectorAll('.CommentPost .UserCard--popover').length }; });
        await k.shot(p, `live-${MODE}-card-${w}`);
        await p.keyboard.press('Escape'); await p.waitForTimeout(300);
        const closed = (await p.$$('.kz-member-card')).length === 0;
        out.push(`${w} KART: açıldı=${c} ${JSON.stringify(card)} ESC kapandı=${closed}`);
      }
    }
    await p.goto(LIVE + '/all', { waitUntil: 'networkidle', timeout: 60000 }); await k.settle(p, 1000);
    out.push(`${w} LISTE: ovf=${await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)} satır=${(await p.$$('.DiscussionListItem')).length}`);
    await k.shot(p, `live-${MODE}-all-${w}`);
    out.push(`${w} HATALAR(${errs.length}): ${[...new Set(errs)].slice(0, 4).join(' | ')}  YAMA: ${log.join(',') || 'tamam'}`);
    await ctx.close();
  }
  await b.close();
  console.log(out.join('\n'));
})();
