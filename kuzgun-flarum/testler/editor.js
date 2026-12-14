const k = require('./kz');
const W = Number(process.argv[2] || 390);
(async () => {
  const b = await k.launch(); const errs = []; const res = [];
  const ok = (name, cond, info) => { res.push((cond ? 'PASS ' : 'FAIL ') + name + (info ? ' :: ' + info : '')); };
  const ctx = await k.context(b, W, W < 768 ? 844 : 900); const p = await ctx.newPage(); k.collect(p, errs, 'ed' + W);
  await k.login(p, 'siber-ayse');
  // ensure rich mode on start
  await p.goto(k.LOCAL + '/d/3', { waitUntil: 'networkidle' }); await k.settle(p, 800);
  await p.evaluate(() => app.session.user.savePreferences({ useRichTextEditor: true }));
  const before = await p.$$eval('.PostStream-item .CommentPost', e => e.length);
  await p.evaluate(() => { const d = app.current.get('discussion'); flarum.reg.get('core', 'forum/utils/DiscussionControls').replyAction.call(d, true, false); });
  await p.waitForSelector('.Composer .ProseMirror', { timeout: 15000 }); await k.settle(p, 800);
  const geo = await p.evaluate(() => { const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { top: Math.round(b.top), bottom: Math.round(b.bottom), h: Math.round(b.height) }; };
    return { composer: r('.Composer'), toolbar: r('.Composer .kz-te-toolbar'), editor: r('.Composer .TextEditor-editor'), footer: r('.Composer .kz-te-footer'), order: [...document.querySelector('.Composer .TextEditor').children].map(c => c.className) }; });
  ok('editor yapısı: araç çubuğu üstte, yazı alanı ortada, alt satır altta', geo.toolbar && geo.editor && geo.footer && geo.toolbar.bottom <= geo.editor.top + 1 && geo.editor.bottom <= geo.footer.top + 1, JSON.stringify(geo));
  ok('yazı alanı yeterli yükseklikte (>=120px)', geo.editor && geo.editor.h >= 120, 'h=' + (geo.editor && geo.editor.h));
  ok('alt satır kompozitör içinde', geo.footer && geo.composer && geo.footer.bottom <= geo.composer.bottom + 1, '');
  await k.shot(p, `ed-rich-${W}`);
  // type text, select a word, underline + color + size
  await p.click('.Composer .ProseMirror');
  await p.keyboard.type('KUZGUN editör testi kelime');
  await p.evaluate(() => { const ed = app.composer.editor; const doc = ed.editor.state.doc; let from = -1; doc.descendants((n, pos) => { if (n.isText && from < 0) { const i = n.text.indexOf('kelime'); if (i >= 0) from = pos + i; } }); ed.setSelectionRange(from, from + 6); });
  const fmt = async (label) => {
    await p.click('.Composer .kz-fmt-toggle'); await p.waitForTimeout(250);
    const vis = await p.evaluate(() => { const m = document.querySelector('.Composer .kz-fmt .Dropdown-menu'); if (!m) return null; const r = m.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), vw: innerWidth, vh: innerHeight, disp: getComputedStyle(m).display }; });
    if (label === 'Altı çizili') ok('KUZGUN biçim menüsü ekranda tam görünür', vis && vis.disp !== 'none' && vis.top >= 0 && vis.bottom <= vis.vh && vis.left >= 0 && vis.right <= vis.vw, JSON.stringify(vis));
    if (label === 'Altı çizili') await k.shot(p, `ed-menu-${W}`);
    if (label === 'Tablo') { await k.shot(p, `ed-menu-tablo-${W}`); console.log('TABLO', JSON.stringify(vis), await p.evaluate(() => { const b = [...document.querySelectorAll('.Composer .kz-fmt .Dropdown-menu button')].find(x => x.textContent.includes('Tablo')); const r = b.getBoundingClientRect(); const m = b.closest('.Dropdown-menu'); return [r.top, r.bottom, m.scrollTop, m.scrollHeight, m.clientHeight, m.className, scrollY]; })); }
    await p.click(`.Composer .kz-fmt .Dropdown-menu button:has-text("${label}")`); await p.waitForTimeout(200);
  };
  await fmt('Altı çizili');
  await p.click('.Composer .kz-fmt-toggle'); await p.waitForTimeout(200);
  await p.click('.Composer .kz-swatch[title="Kırmızı"]'); await p.waitForTimeout(200);
  await fmt('Büyük (20)');
  const val1 = await p.evaluate(() => app.composer.fields.content());
  ok('zengin modda BBCode sarmalama (u+color+size) içeriğe yazıldı', /\[u\]/.test(val1) && /\[color=#E05252\]/.test(val1) && /\[size=20\]/.test(val1) && /kelime\[\/size\]\[\/color\]\[\/u\]/.test(val1), JSON.stringify(val1));
  // undo/redo via menu
  await fmt('Geri al');
  const vUndo = await p.evaluate(() => app.composer.fields.content());
  await fmt('Yinele');
  const vRedo = await p.evaluate(() => app.composer.fields.content());
  ok('geri al / yinele çalışıyor', vUndo !== val1 && vRedo === val1, JSON.stringify([vUndo, vRedo]));
  // switch to markdown mode with the rich-text toggle and back: content preserved
  const toggle = await p.$('.Composer .item-rich-text button');
  ok('zengin/markdown geçiş düğmesi var', !!toggle);
  if (toggle) {
    await toggle.click(); await p.waitForSelector('.Composer textarea.TextEditor-editor', { timeout: 10000 }); await k.settle(p, 400);
    const vMd = await p.evaluate(() => document.querySelector('.Composer textarea.TextEditor-editor').value);
    ok('rich→markdown geçişinde içerik korunuyor', vMd.includes('[u][color=#E05252][size=20]kelime[/size][/color][/u]'), JSON.stringify(vMd));
    // table in markdown mode at end
    await p.evaluate(() => { const ta = document.querySelector('.Composer textarea.TextEditor-editor'); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); });
    await fmt('Tablo');
    const vTbl = await p.evaluate(() => app.composer.fields.content());
    ok('markdown modunda tablo şablonu eklendi', vTbl.includes('| Başlık 1 | Başlık 2 |'), '');
    await k.shot(p, `ed-md-${W}`);
    // back to rich
    await (await p.$('.Composer .item-rich-text button')).click(); await p.waitForSelector('.Composer .ProseMirror', { timeout: 10000 }); await k.settle(p, 400);
    const vBack = await p.evaluate(() => app.composer.fields.content());
    ok('markdown→rich dönüşünde BBCode korunuyor', vBack.includes('[u][color=#E05252][size=20]kelime[/size][/color][/u]'), JSON.stringify(vBack.slice(0, 160)));
    ok('markdown→rich dönüşünde tablo kaybolmuyor', vBack.includes('Başlık 1') && vBack.includes('Hücre'), JSON.stringify(vBack));
  }
  // video
  await p.evaluate(() => { const ed = app.composer.editor; const end = ed.editor.state.doc.content.size - 1; ed.setSelectionRange(end, end); });
  await fmt('Video (YouTube)');
  await p.waitForSelector('.KzVideoModal input', { timeout: 5000 });
  await p.fill('.KzVideoModal input', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  await p.click('.KzVideoModal button[type=submit]'); await p.waitForTimeout(500);
  const vVid = await p.evaluate(() => app.composer.fields.content());
  ok('video bağlantısı ayrı satıra eklendi', /\n?https:\/\/www\.youtube\.com\/watch\?v=dQw4w9WgXcQ/.test(vVid), '');
  // submit
  await p.click('.Composer .item-submit button'); 
  await p.waitForFunction((n) => document.querySelectorAll('.PostStream-item .CommentPost').length > n, before, { timeout: 15000 }).catch(() => {});
  await k.settle(p, 800);
  const html = await p.evaluate(() => { const posts = document.querySelectorAll('.PostStream-item .CommentPost .Post-body'); return posts[posts.length - 1].innerHTML; });
  console.log('HTML:', html.slice(0, 400));
  ok('sunucu: altı çizili <u> kaydedildi', /<u>/.test(html) && /kelime/.test(html), '');
  ok('sunucu: renk kaydedildi', /color:\s*#E05252/i.test(html), '');
  ok('sunucu: boyut kaydedildi', /font-size:\s*20px/i.test(html), '');
  ok('sunucu: tablo <table> olarak işlendi', /<table/.test(html), '');
  ok('sunucu: YouTube oynatıcı (MediaEmbed)', /youtube/.test(html) && /iframe|data-s9e-mediaembed/.test(html), '');
  await k.shot(p, `ed-posted-${W}`);
  // edit the new post
  const pid = await p.evaluate(() => { const ps = app.current.get('discussion').posts().filter(Boolean); return ps[ps.length - 1].id(); });
  await p.evaluate((id) => { const post = app.store.getById('posts', id); flarum.reg.get('core', 'forum/utils/PostControls').editAction.call(post); }, pid);
  await p.waitForSelector('.Composer .ProseMirror, .CommentPost.editing .ProseMirror', { timeout: 15000 }); await k.settle(p, 800);
  const editVal = await p.evaluate(() => app.composer.fields ? app.composer.fields.content() : null);
  ok('düzenle: mevcut içerik editöre yüklendi (BBCode korunuyor)', editVal && editVal.includes('[size=20]kelime[/size]') && editVal.includes('Başlık 1'), JSON.stringify((editVal || '').slice(0, 200)));
  const geo2 = await p.evaluate(() => { const t = document.querySelector('.kz-te-toolbar'), e = document.querySelector('.ProseMirror'); return t && e ? [Math.round(t.getBoundingClientRect().bottom), Math.round(e.getBoundingClientRect().top), Math.round(e.getBoundingClientRect().height)] : null; });
  ok('düzenle: araç çubuğu yazı alanını örtmüyor', geo2 && geo2[0] <= geo2[1] + 1 && geo2[2] >= 100, JSON.stringify(geo2));
  await k.shot(p, `ed-edit-${W}`);
  await p.click('.Composer .ProseMirror p >> nth=0'); await p.keyboard.press('End'); await p.keyboard.type(' (düzenlendi)');
  console.log('AFTER-TYPE', JSON.stringify(await p.evaluate(() => [app.composer.fields.content().slice(0, 120), document.activeElement && document.activeElement.className])));
  await p.click('.Composer .item-submit button'); await k.settle(p, 1500);
  const html2 = await p.evaluate((id) => app.store.getById('posts', id).contentHtml(), pid);
  console.log('EDIT-DEBUG', JSON.stringify(await p.evaluate(() => ({ composerVisible: app.composer.isVisible && app.composer.isVisible(), pos: app.composer.position, alerts: [...document.querySelectorAll('.Alert')].map(a => a.textContent).join('|') }))), html2.slice(0, 300));
  ok('düzenle: kaydedildi ve biçim korundu', html2.includes('düzenlendi') && /<u>/.test(html2) && /<table/.test(html2), '');
  console.log(res.join('\n'));
  console.log('ERRORS:\n' + [...new Set(errs)].join('\n'));
  await b.close();
})();
