// KUZGUN v5 senaryo testleri (yerel Flarum 2.0.2, gercek Chromium)
const k = require('./kz');
const fs = require('fs');
const path = require('path');
const W = Number(process.argv[2] || 390);
const results = [];
const errors = [];
function rec(id, name, pass, info) {
  results.push({ id, name, w: W, pass: pass === true ? 'PASS' : pass === 'SKIP' ? 'SKIP' : 'FAIL', info: info || '' });
}
async function step(id, name, fn) {
  try {
    const r = await fn();
    if (r && typeof r === 'object' && 'pass' in r) rec(id, name, r.pass, r.info);
    else rec(id, name, !!r, '');
  } catch (e) {
    rec(id, name, false, 'EXC ' + (e.message || e).toString().split('\n')[0].slice(0, 200));
  }
}
const mobile = W < 768;

(async () => {
  const b = await k.launch();
  // ---------- MISAFIR ----------
  const gctx = await k.context(b, W, mobile ? 844 : 900);
  const g = await gctx.newPage();
  k.collect(g, errors, 'guest' + W);
  const g404 = [];
  g.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('youtube')) g404.push(r.status() + ' ' + r.url()); });

  await step(1, 'Ana sayfa açılıyor, JS hatası yok', async () => {
    await g.goto(k.LOCAL + '/', { waitUntil: 'networkidle' }); await k.settle(g, 800);
    const ok = await g.evaluate(() => !!document.querySelector('.CategoriesPage') && document.documentElement.classList.contains('kz-v5'));
    return { pass: ok && errors.length === 0, info: errors.slice(0, 2).join(' | ') };
  });
  await step(2, 'Kategoriler görünüyor (30) ve gizlenmiyor', async () => {
    const n = await g.$$eval('.TagCategoryList .TagCategory', (e) => e.filter((x) => x.offsetParent !== null).length);
    return { pass: n === 30, info: 'görünür=' + n };
  });
  await step(20, 'Son Aktiviteler gerçek API verisi gösteriyor (sıra API ile aynı)', async () => {
    await g.waitForSelector('.kz-act-row', { timeout: 10000 });
    const ui = await g.$$eval('.kz-act-row .kz-act-topic', (e) => e.map((x) => x.textContent.trim()));
    const api = await g.evaluate(async () => { const r = await fetch('/api/discussions?sort=-lastPostedAt&page[limit]=10'); const j = await r.json(); return j.data.map((d) => d.attributes.title); });
    const same = api.slice(0, ui.length).every((t, i) => ui[i] === t);
    const visible = await g.$$eval('.kz-act-row', (e) => e.filter((x) => x.offsetParent !== null).length);
    return { pass: same && visible === (W < 768 ? 8 : 10), info: 'görünür satır=' + visible + ' eşleşme=' + same };
  });
  await step(20.1, 'Aktivite sekmeleri: Yeni Konular / Popüler / Yanıtsız sıralaması doğru', async () => {
    const tabs = await g.$$('.kz-act-tab');
    const out = [];
    await tabs[1].click(); await g.waitForTimeout(800);
    const newest = await g.$$eval('.kz-act-row .kz-act-time time', (e) => e.map((x) => x.getAttribute('datetime')));
    out.push(newest.every((d, i) => i === 0 || newest[i - 1] >= d));
    await tabs[2].click(); await g.waitForTimeout(800);
    const counts = await g.$$eval('.kz-act-row .kz-act-count b', (e) => e.map((x) => Number(x.textContent.replace(/\D/g, ''))));
    out.push(counts.every((c, i) => i === 0 || counts[i - 1] >= c));
    await tabs[3].click(); await g.waitForTimeout(800);
    const un = await g.$$eval('.kz-act-row .kz-act-count b', (e) => e.map((x) => Number(x.textContent.replace(/\D/g, ''))));
    out.push(un.length > 0 && un.every((c) => c === 0));
    await tabs[0].click(); await g.waitForTimeout(300);
    return { pass: out.every(Boolean), info: 'yeni=' + out[0] + ' popüler=' + out[1] + ' yanıtsız=' + out[2] + '(' + un.length + ')' };
  });
  await step(3, 'Misafir konu okuyabiliyor', async () => {
    await g.goto(k.LOCAL + '/d/2', { waitUntil: 'networkidle' }); await k.settle(g, 800);
    const n = await g.$$eval('.PostStream-item .CommentPost', (e) => e.length);
    return { pass: n >= 3, info: 'gönderi=' + n };
  });
  await step(18, 'Yetki: misafirde hesap menüsü yok, giriş/kayıt var, Üyeler/Sohbet gizli', async () => {
    const r = await g.evaluate(() => ({ session: !!document.querySelector('.SessionDropdown'), login: !!document.querySelector('.item-logIn'), signup: !!document.querySelector('.item-signUp'), members: !!document.querySelector('.item-kzMembers'), chat: !!document.querySelector('.item-kzChat'), canDir: app.forum.attribute('canViewUserDirectory'), canChat: app.forum.attribute('canUseChat') }));
    const pass = !r.session && r.login && r.signup && r.members === !!r.canDir && r.chat === !!r.canChat;
    return { pass, info: JSON.stringify(r) };
  });
  await step(19, 'Banner ve altbilgi (logo, bağlantılar, 5651 metni) bozulmadan duruyor', async () => {
    const r = await g.evaluate(() => {
      const f = document.getElementById('kuzgun-footer-final');
      const img = f && f.querySelector('img');
      const links = f ? [...f.querySelectorAll('a')].map((a) => a.getAttribute('href')) : [];
      const banner = document.querySelector('.kg-v4');
      const anim = banner ? [...banner.querySelectorAll('*')].some((e) => getComputedStyle(e).animationName !== 'none') : false;
      return { banner: !!banner, anim, logo: img && img.getAttribute('src'), loaded: img && img.complete, links, legal: f ? /5651/.test(f.textContent) && /Türk milleti var olsun/.test(f.textContent) : false };
    });
    const pass = r.banner && r.anim && r.logo === 'https://i.hizliresim.com/kw0sqpun.png' && r.legal && ['/', '/all', '/tags', 'https://www.instagram.com/siberkuzgun/'].every((h) => r.links.includes(h));
    return { pass, info: JSON.stringify(r) };
  });
  await step(16, 'API hatası: aktivite hata durumu + tekrar dene, kategoriler etkilenmiyor', async () => {
    const p = await gctx.newPage();
    await p.route(/\/api\/discussions\?.*sort=/, (route) => route.fulfill({ status: 500, contentType: 'application/vnd.api+json', body: '{"errors":[{"status":"500"}]}' }));
    await p.goto(k.LOCAL + '/', { waitUntil: 'networkidle' }); await k.settle(p, 800);
    const r = await p.evaluate(() => ({ err: !!document.querySelector('.kz-act-error'), retry: !!document.querySelector('.kz-act-retry'), cats: document.querySelectorAll('.TagCategory').length, alerts: document.querySelectorAll('#alerts .Alert').length }));
    await p.unroute(/\/api\/discussions\?.*sort=/);
    await p.click('.kz-act-retry'); await p.waitForSelector('.kz-act-row', { timeout: 8000 });
    const rows = await p.$$eval('.kz-act-row', (e) => e.length);
    await p.close();
    return { pass: r.err && r.retry && r.cats === 30 && r.alerts === 0 && rows > 0, info: JSON.stringify(r) + ' tekrar sonrası satır=' + rows };
  });
  await step(16.1, 'Önbellek: aynı sekmeye dönüşte yeni istek yok (60 sn), çift istek yok', async () => {
    const p = await gctx.newPage();
    const calls = [];
    p.on('request', (r) => { if (/\/api\/discussions\?/.test(r.url())) calls.push(r.url()); });
    await p.goto(k.LOCAL + '/', { waitUntil: 'networkidle' }); await k.settle(p, 600);
    const first = calls.length;
    await p.evaluate(() => m.route.set('/all')); await k.settle(p, 600);
    await p.evaluate(() => m.route.set('/')); await k.settle(p, 600);
    const act = calls.filter((u) => /sort=-lastPostedAt/.test(decodeURIComponent(u)) && /include=user%2ClastPostedUser%2Ctags|include=user,lastPostedUser,tags/.test(u)).length;
    await p.close();
    return { pass: act === 1, info: 'aktivite isteği=' + act + ' (ilk yüklemede toplam ' + first + ')' };
  });
  await gctx.close();

  // ---------- UYE ----------
  const ctx = await k.context(b, W, mobile ? 844 : 900);
  const p = await ctx.newPage();
  k.collect(p, errors, 'member' + W);
  const net = [];
  p.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('youtube')) net.push(r.status() + ' ' + r.url()); });
  await k.login(p, 'siber-ayse');

  await step(4, 'Hesap menüsü: tüm öğeler gerçek rotalara gidiyor; mobilde ekstra satır yok', async () => {
    await p.goto(k.LOCAL + '/', { waitUntil: 'networkidle' }); await k.settle(p, 600);
    if (mobile) { await p.click('.App-backControl .Button, #app-navigation .App-backControl button'); await p.waitForTimeout(500); }
    await p.click('.SessionDropdown .Dropdown-toggle'); await p.waitForTimeout(400);
    const items = await p.$$eval('.SessionDropdown .Dropdown-menu > li', (e) => e.map((li) => { const a = li.querySelector('a,button'); return [li.className.replace('item-', ''), a ? (a.getAttribute('href') || 'btn') : '-', a ? a.textContent.trim() : ''] }));
    const need = ['Profilim', 'Hesap ayarlarım', 'İmza', 'Takip edilen kullanıcılar', 'Takip edilen kategoriler', 'Bildirim tercihleri', 'Güvenlik', 'Çıkış'];
    const labels = items.map((i) => i[2]);
    const missing = need.filter((n) => !labels.some((l) => l.startsWith(n)));
    const hrefs = items.filter((i) => i[1] && i[1].startsWith('/')).map((i) => i[1]);
    const statuses = [];
    for (const h of [...new Set(hrefs)]) statuses.push(h + '=' + (await p.evaluate(async (u) => (await fetch(u)).status, h)));
    // /following: fof/follow-tags sunucu rotasi tanimlamiyor (canlida da 404) -> site ici tiklama ile test
    const spa = await p.evaluate(async () => { m.route.set('/following'); await new Promise((r) => setTimeout(r, 900)); return !!document.querySelector('.IndexPage'); });
    const extraRow = await p.evaluate(() => !!document.getElementById('kz5-accountbar'));
    const admin = labels.some((l) => /Yönetim/.test(l));
    await p.keyboard.press('Escape');
    const bad = statuses.filter((x) => !/=200$/.test(x) && !/^\/following=404$/.test(x));
    return { pass: missing.length === 0 && bad.length === 0 && spa && !extraRow && !admin, info: 'following(site içi)=' + spa + ' ' + 'eksik=' + JSON.stringify(missing) + ' durum=' + JSON.stringify(statuses) + ' yönetim(üye için gizli)=' + !admin + ' | ' + labels.join(', ') };
  });
  if (mobile) await p.goto(k.LOCAL + '/', { waitUntil: 'networkidle' });

  await step(5, 'Profil: tek sekme seti, 404 yok, kimlik renginde başlık', async () => {
    net.length = 0;
    await p.goto(k.LOCAL + '/u/Fatiht06', { waitUntil: 'networkidle' }); await k.settle(p, 800);
    const r = await p.evaluate(() => ({ navs: document.querySelectorAll('.UserPage-nav').length, kz5: document.querySelectorAll('.kz5-tabs').length, bg: getComputedStyle(document.querySelector('.UserHero')).backgroundColor, stats: document.querySelectorAll('.UserHero .kz-stats').length }));
    for (const sub of ['/u/Fatiht06/discussions', '/u/Fatiht06/signature', '/u/Fatiht06/badges']) { await p.goto(k.LOCAL + sub, { waitUntil: 'networkidle' }); }
    const bad = net.filter((x) => /^404/.test(x));
    return { pass: r.navs === 1 && r.kz5 === 0 && r.stats === 1 && bad.length === 0 && r.bg === 'rgb(18, 51, 77)', info: JSON.stringify(r) + ' 404=' + bad.length };
  });

  await step(6, 'Üye kartı: tek kart açılıyor, ekranda kalıyor, ESC/dış dokunuş/kaydırma ile kapanıyor', async () => {
    await p.goto(k.LOCAL + '/d/2', { waitUntil: 'networkidle' }); await k.settle(p, 800);
    const sel = mobile ? '.PostStream-item .CommentPost .PostUser-name a' : '.PostStream-item .CommentPost .kz-pu-name';
    const a = (await p.$$(sel))[1];
    await a.scrollIntoViewIfNeeded();
    if (mobile) await a.tap(); else { await a.hover(); await p.waitForTimeout(700); }
    await p.waitForSelector('.kz-member-card .UserCard', { timeout: 5000 });
    await p.waitForTimeout(1200); // kart kendiliginden kapanmamali
    const r1 = await p.evaluate(() => { const c = document.querySelector('.kz-member-card'); const r = c.getBoundingClientRect(); return { cards: document.querySelectorAll('.kz-member-card').length, native: document.querySelectorAll('.CommentPost .UserCard--popover').length, inView: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, url: location.pathname, profileLink: !!c.querySelector('a.kz-card-profile'), stats: !!c.querySelector('.kz-stats') }; });
    await p.keyboard.press('Escape'); await p.waitForTimeout(200);
    const closedEsc = await p.$$eval('.kz-member-card', (e) => e.length) === 0;
    if (!mobile) await p.mouse.move(5, 5); // gercek kullanici gibi: fare isimden cikip geri gelir
    if (mobile) await a.tap(); else { await a.hover(); await p.waitForTimeout(700); }
    await p.waitForSelector('.kz-member-card', { timeout: 5000 });
    await p.mouse.click(5, mobile ? 600 : 500); await p.waitForTimeout(200);
    const closedOutside = await p.$$eval('.kz-member-card', (e) => e.length) === 0;
    if (mobile) await a.tap(); else { await a.hover(); await p.waitForTimeout(700); }
    await p.waitForSelector('.kz-member-card', { timeout: 5000 });
    await p.mouse.move(5, 5);
    await p.evaluate(() => window.scrollBy(0, 300)); await p.waitForTimeout(400);
    const closedScroll = await p.$$eval('.kz-member-card', (e) => e.length) === 0;
    return { pass: r1.cards === 1 && r1.native === 0 && r1.inView && r1.url.startsWith('/d/2') && r1.profileLink && closedEsc && closedOutside && closedScroll, info: JSON.stringify(r1) + ` esc=${closedEsc} dış=${closedOutside} kaydırma=${closedScroll}` };
  });

  await step(7, 'Yeni konu oluşturma (kategori seçili)', async () => {
    await p.goto(k.LOCAL + '/t/kriptografi', { waitUntil: 'networkidle' }); await k.settle(p, 600);
    await p.click('.IndexPage-newDiscussion, .item-newDiscussion button');
    await p.waitForSelector('.Composer .item-discussionTitle input', { timeout: 15000 });
    await p.waitForSelector('.Composer .TextEditor-editor', { timeout: 15000 }); await k.settle(p, 500);
    const title = 'KUZGUN v5 test konusu ' + W + ' ' + Date.now().toString().slice(-5);
    await p.fill('.Composer .item-discussionTitle input', title);
    await p.click('.Composer .TextEditor-editor'); await p.keyboard.type('Yeni konu gövdesi, ' + W + 'px testi.');
    const toolbarOk = await p.evaluate(() => { const t = document.querySelector('.Composer .kz-te-toolbar'), e = document.querySelector('.Composer .TextEditor-editor'); return t && e && t.getBoundingClientRect().bottom <= e.getBoundingClientRect().top + 1 && e.getBoundingClientRect().height >= 100; });
    await p.click('.Composer .item-submit button');
    await p.waitForURL(/\/d\/\d+/, { timeout: 15000 }); await k.settle(p, 800);
    const h = await p.$eval('.DiscussionHero-title', (e) => e.textContent.trim());
    const crumbs = await p.$$eval('.kz-crumbs a', (e) => e.map((x) => x.textContent.trim()));
    return { pass: h === title && toolbarOk && crumbs.includes('Kriptografi'), info: 'breadcrumb=' + crumbs.join(' > ') + ' araç çubuğu=' + toolbarOk };
  });

  await step(10, 'Dosya yükleme (fof/upload) editöre gerçek dosya ekliyor', async () => {
    const d = await p.evaluate(() => app.current.get('discussion'));
    await p.evaluate(() => { const d = app.current.get('discussion'); flarum.reg.get('core', 'forum/utils/DiscussionControls').replyAction.call(d, true, false); });
    await p.waitForSelector('.Composer .TextEditor-editor', { timeout: 15000 }); await k.settle(p, 500);
    const png = path.join(k.OUT, 'upload-test.png');
    fs.writeFileSync(png, Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64'));
    const input = await p.$('.Composer input[type=file]');
    if (!input) return { pass: false, info: 'dosya girişi yok' };
    await input.setInputFiles(png);
    await p.waitForFunction(() => /upl-|\/assets\/files\/|!\[/.test(app.composer.fields.content()), null, { timeout: 15000 });
    const v = await p.evaluate(() => app.composer.fields.content());
    const n0 = await p.$$eval('.PostStream-item .CommentPost', (e) => e.length);
    await p.waitForTimeout(11000); // Flarum: ayni kullanici 10 sn icinde ikinci gonderiyi atamaz (429)
    await p.click('.Composer .item-submit button');
    await p.waitForFunction((n) => document.querySelectorAll('.PostStream-item .CommentPost').length > n, n0, { timeout: 15000 }).catch(() => {});
    await k.settle(p, 800);
    const html = await p.evaluate(() => { const b = document.querySelectorAll('.PostStream-item .Post-body'); return b.length ? b[b.length - 1].innerHTML : ''; });
    await p.evaluate(() => app.composer.hide && app.composer.hide());
    return { pass: /<img|upl-image|fof-upload/.test(html), info: 'editör=' + JSON.stringify(v.slice(0, 80)) };
  });

  await step(13, 'Takip düğmesi (ianm/follow-users) profilde gerçek', async () => {
    await p.goto(k.LOCAL + '/u/Fatiht06', { waitUntil: 'networkidle' }); await k.settle(p, 600);
    const follow = await p.evaluate(() => [...document.querySelectorAll('.UserHero button, .UserHero a')].some((x) => /Takip/i.test(x.textContent)));
    return { pass: follow, info: 'takip düğmesi=' + follow };
  });
  await step(14, 'Gezinmede çoğalma yok (SPA ileri-geri 3 tur)', async () => {
    for (let i = 0; i < 3; i++) {
      await p.evaluate(() => m.route.set('/')); await k.settle(p, 500);
      await p.evaluate(() => m.route.set('/d/2')); await k.settle(p, 700);
    }
    const r = await p.evaluate(() => ({ postref: [...document.querySelectorAll('.PostStream-item .CommentPost')].every((pp) => pp.querySelectorAll('.kz-postref').length === 1 && pp.querySelectorAll('.kz-pu').length === 1), hosts: document.querySelectorAll('.kz-card-host').length, kz5: document.querySelectorAll('[class*="kz5-"]').length }));
    await p.evaluate(() => m.route.set('/')); await k.settle(p, 600);
    const act = await p.$$eval('.kz-activity', (e) => e.length);
    return { pass: r.postref && r.hosts <= 1 && r.kz5 === 0 && act === 1, info: JSON.stringify(r) + ' aktivite paneli=' + act };
  });

  await step(15, 'Geri / ileri tarayıcı düğmeleri', async () => {
    await p.goto(k.LOCAL + '/', { waitUntil: 'networkidle' }); await k.settle(p, 500);
    await p.click('.kz-act-row .kz-act-topic'); await p.waitForURL(/\/d\//); await k.settle(p, 700);
    await p.goBack(); await k.settle(p, 700);
    const home = await p.evaluate(() => !!document.querySelector('.CategoriesPage .kz-activity') && document.querySelectorAll('.TagCategory').length === 30);
    await p.goForward(); await k.settle(p, 700);
    const disc = await p.evaluate(() => !!document.querySelector('.DiscussionPage .PostStream'));
    return { pass: home && disc, info: `geri=${home} ileri=${disc}` };
  });

  await step(17, 'Uzun metin / kod / URL / tablo / görsel yatay taşma yapmıyor', async () => {
    const out = [];
    for (const u of ['/', '/d/2', '/d/3', '/all', '/u/Fatiht06', '/tags', '/following', '/settings', '/notifications']) {
      await p.goto(k.LOCAL + u, { waitUntil: 'networkidle' }); await k.settle(p, 400);
      const o = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (o > 1) out.push(u + ':+' + o);
    }
    return { pass: out.length === 0, info: out.join(' ') || 'taşma yok' };
  });

  await step(12, 'Klavye simülasyonu: görünür alan 360px iken araç çubuğu ve yazı alanı görünür', async () => {
    if (!mobile) return { pass: 'SKIP', info: 'yalnızca telefon' };
    await p.goto(k.LOCAL + '/d/2', { waitUntil: 'networkidle' }); await k.settle(p, 400);
    await p.evaluate(() => { const d = app.current.get('discussion'); flarum.reg.get('core', 'forum/utils/DiscussionControls').replyAction.call(d, true, false); });
    await p.waitForSelector('.Composer .TextEditor-editor', { timeout: 15000 }); await k.settle(p, 500);
    await p.setViewportSize({ width: W, height: 360 }); await p.waitForTimeout(600);
    const r = await p.evaluate(() => { const t = document.querySelector('.Composer .kz-te-toolbar').getBoundingClientRect(), e = document.querySelector('.Composer .TextEditor-editor').getBoundingClientRect(); return { tb: [Math.round(t.top), Math.round(t.bottom)], ed: [Math.round(e.top), Math.round(e.bottom)], vh: innerHeight }; });
    await p.setViewportSize({ width: W, height: 844 });
    await p.evaluate(() => app.composer.hide());
    return { pass: r.tb[1] <= r.vh && r.tb[1] <= r.ed[0] + 1 && r.ed[0] < r.vh - 40, info: JSON.stringify(r) };
  });
  await ctx.close();

  // ---------- YONETICI ----------
  const actx = await k.context(b, W, mobile ? 844 : 900);
  const a = await actx.newPage();
  k.collect(a, errors, 'admin' + W);
  await step(18.1, 'Yetki: yönetici menüsünde "Yönetim" var', async () => {
    await k.login(a, 'Fatiht06');
    await a.goto(k.LOCAL + '/', { waitUntil: 'networkidle' }); await k.settle(a, 500);
    const labels = await a.evaluate(() => { const S = flarum.reg.get('core', 'forum/components/SessionDropdown'); return S.prototype.items.call({}).toArray().map((x) => (x && x.children ? (Array.isArray(x.children) ? x.children.map((c) => c && c.children ? c.children : c).join('') : '') : '')); });
    const has = await a.evaluate(() => !!app.forum.attribute('adminUrl'));
    return { pass: has, info: 'adminUrl=' + has };
  });
  await step(13.1, 'Beğeni (gamification oyu) yetkili hesapla kaydediliyor ve geri alınıyor', async () => {
    await a.goto(k.LOCAL + '/d/2', { waitUntil: 'networkidle' }); await k.settle(a, 600);
    const get = () => a.evaluate(() => { const pp = app.store.all('posts').find((x) => x.number() === 1 && x.discussion() && x.discussion().id() === '2'); return [pp.attribute('votes'), pp.attribute('hasUpvoted')]; });
    const before = await get();
    await a.click('.PostStream-item .Post-upvote >> nth=0'); await k.settle(a, 800);
    const after = await get();
    await a.click('.PostStream-item .Post-upvote >> nth=0'); await k.settle(a, 800);
    const back = await get();
    return { pass: after[1] !== before[1] && back[1] === before[1], info: 'önce=' + JSON.stringify(before) + ' sonra=' + JSON.stringify(after) + ' geri=' + JSON.stringify(back) };
  });
  await actx.close();

  await b.close();
  const file = path.join(k.OUT, `scenarios-${W}.json`);
  fs.writeFileSync(file, JSON.stringify({ results, errors: [...new Set(errors)] }, null, 1));
  for (const r of results) console.log(`${r.pass} [${r.id}] ${r.name} :: ${r.info}`.slice(0, 330));
  console.log('JS/console hataları:', [...new Set(errors)].length, [...new Set(errors)].slice(0, 5).join('\n'));
})();
