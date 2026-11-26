#!/usr/bin/env python3
"""assets/profil_onizleme.html üretir: mobil profil görünümü, ilk 9/12 gönderi, tıklayınca carousel sayfaları ve açıklama."""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
posts = json.load(open(os.path.join(HERE, "posts.json"), encoding="utf-8"))["posts"]

pinned = sorted([p for p in posts if p["sabit"]], key=lambda p: p["sabit"])
rest = sorted([p for p in posts if not p["sabit"]], key=lambda p: -p["sira"])
order = pinned + rest
data = []
for p in order:
    slides = [f"carousels/{p['id']}/{p['id']}_{i:02d}.png" for i in range(1, len(p.get("slides", [])) + 1)] or [f"posts/{p['id']}_kapak.png"]
    data.append({"id": p["id"], "format": p["format"], "pinned": bool(p["sabit"]), "cover": f"posts/{p['id']}_kapak.png",
                 "slides": slides, "caption": p["caption"], "baslik": p["baslik"], "reel": p.get("reel", ""), "alt": p["alt_text"]})

HL = [("Demo", "demo"), ("Fiyat", "fiyat"), ("Nasıl çalışır", "nasil_calisir"), ("Sorular", "sorular"), ("Biz kimiz", "biz_kimiz"), ("Yapım günlüğü", "yapim_gunlugu")]

html = """<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TUFAZ Profil Önizleme</title>
<style>
:root{--bg:#ffffff;--page:#eef1f5;--ink:#0f1115;--muted:#6b7280;--line:#e5e7eb;--btn:#efefef;--blue:#2563EB;--amber:#F59E0B}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#0b0d10;--page:#050608;--ink:#f3f4f6;--muted:#9ca3af;--line:#23262d;--btn:#1f2329}}
:root[data-theme="dark"]{--bg:#0b0d10;--page:#050608;--ink:#f3f4f6;--muted:#9ca3af;--line:#23262d;--btn:#1f2329}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--page);color:var(--ink);font-family:Inter,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
.note{max-width:430px;margin:0 auto;padding:10px 16px;font-size:12px;color:var(--muted);text-align:center}
.phone{max-width:430px;margin:0 auto 40px;background:var(--bg);min-height:100vh;border-left:1px solid var(--line);border-right:1px solid var(--line)}
.top{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;font-weight:700;font-size:20px}
.top small{font-size:12px;color:var(--muted);font-weight:500}
.head{display:flex;align-items:center;gap:24px;padding:8px 16px}
.ring{width:92px;height:92px;border-radius:50%;padding:3px;background:conic-gradient(var(--amber),#fbbf24,var(--amber));flex:none}
.ring img{width:100%;height:100%;border-radius:50%;border:3px solid var(--bg);display:block;object-fit:cover}
.stats{display:flex;flex:1;justify-content:space-around;text-align:center}
.stats b{display:block;font-size:17px}.stats span{font-size:13px;color:var(--muted)}
.bio{padding:10px 16px 0;font-size:14px;line-height:1.4}
.bio .name{font-weight:700}.bio .cat{color:var(--muted)}.bio .link{color:#1e3a8a;font-weight:600}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .bio .link{color:#93c5fd}}
.btns{display:flex;gap:6px;padding:12px 16px}
.btns div{flex:1;text-align:center;background:var(--btn);border-radius:8px;padding:8px 0;font-weight:600;font-size:14px}
.btns .f{background:var(--blue);color:#fff}
.hl{display:flex;gap:14px;padding:8px 16px 14px;overflow-x:auto}
.hl figure{text-align:center;flex:none}
.hl .c{width:64px;height:64px;border-radius:50%;border:1px solid var(--line);padding:3px}
.hl .c img{width:100%;height:100%;border-radius:50%;object-fit:cover}
.hl figcaption{font-size:12px;margin-top:5px;max-width:70px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tabs{display:flex;border-top:1px solid var(--line)}
.tabs div{flex:1;text-align:center;padding:10px 0;font-size:13px;color:var(--muted);cursor:pointer}
.tabs .on{color:var(--ink);border-bottom:2px solid var(--ink);font-weight:700}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px}
.cell{position:relative;aspect-ratio:4/5;cursor:pointer;overflow:hidden;background:#111}
.cell img{width:100%;height:100%;object-fit:cover;display:block}
.badge{position:absolute;top:6px;right:6px;color:#fff;font-size:12px;font-weight:800;text-shadow:0 1px 3px rgba(0,0,0,.6)}
.pin{position:absolute;top:6px;left:6px;color:#fff;font-size:12px;text-shadow:0 1px 3px rgba(0,0,0,.6)}
.modal{position:fixed;inset:0;background:rgba(0,0,0,.85);display:none;align-items:center;justify-content:center;padding:16px;z-index:9}
.modal.on{display:flex}
.box{background:var(--bg);color:var(--ink);max-width:430px;width:100%;max-height:94vh;overflow:auto;border-radius:12px}
.sl{position:relative;background:#000}
.sl img{width:100%;display:block}
.nav{position:absolute;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.9);color:#111;border:none;border-radius:50%;width:34px;height:34px;font-size:18px;cursor:pointer}
.prev{left:8px}.nextb{right:8px}
.dots{text-align:center;font-size:12px;color:var(--muted);padding:6px}
.cap{padding:8px 14px 16px;font-size:14px;line-height:1.45;white-space:pre-wrap;word-break:break-word}
.cap b{font-weight:700}.more{color:var(--muted);cursor:pointer}
.meta{padding:0 14px 14px;font-size:12px;color:var(--muted)}
.close{display:block;margin:0 auto 14px;background:var(--btn);border:none;border-radius:8px;padding:8px 18px;font-weight:600;color:var(--ink);cursor:pointer}
</style>
</head>
<body>
<div class="note">Taslak önizleme · gerçek bir Instagram sayfası değildir · görseller <code>assets/</code> klasöründen</div>
<div class="phone">
  <div class="top"><span>tufazpos</span><small id="mode">ilk 12</small></div>
  <div class="head">
    <div class="ring"><img src="logos/tufaz_profil_1080.png" alt="TUFAZ profil fotoğrafı"></div>
    <div class="stats"><div><b>12</b><span>gönderi</span></div><div><b>–</b><span>takipçi</span></div><div><b>–</b><span>takip</span></div></div>
  </div>
  <div class="bio">
    <div class="name">TUFAZ POS · Adisyon ve Kasa</div>
    <div class="cat">Yazılım</div>
    <div>15 dakikalık demo, kendi menünle.<br>Masa aç, QR'dan sipariş ver, kârı gör.<br>WhatsApp'tan KASA yaz ↓</div>
    <div class="link">wa.me/90{{numara}}</div>
  </div>
  <div class="btns"><div class="f">Takip et</div><div>Mesaj</div><div>WhatsApp</div></div>
  <div class="hl">__HL__</div>
  <div class="tabs"><div class="on" data-n="12">▦ 12 gönderi</div><div data-n="9">▦ ilk 9</div></div>
  <div class="grid" id="grid"></div>
</div>
<div class="modal" id="modal"><div class="box">
  <div class="sl"><img id="simg" alt=""><button class="nav prev" id="prev">‹</button><button class="nav nextb" id="next">›</button></div>
  <div class="dots" id="dots"></div>
  <div class="cap" id="cap"></div>
  <div class="meta" id="meta"></div>
  <button class="close" id="close">Kapat</button>
</div></div>
<script>
const POSTS = __DATA__;
const grid = document.getElementById('grid');
function draw(n){
  grid.innerHTML = '';
  POSTS.slice(0, n).forEach((p, i) => {
    const d = document.createElement('div'); d.className = 'cell';
    d.innerHTML = '<img src="' + p.cover + '" alt="' + p.alt.replace(/"/g,'&quot;') + '">' +
      (p.pinned ? '<span class="pin">📌</span>' : '') +
      '<span class="badge">' + (p.format === 'carousel' ? '❐ ' + p.slides.length : '▶') + '</span>';
    d.onclick = () => open(i); grid.appendChild(d);
  });
  document.getElementById('mode').textContent = n === 9 ? 'ilk 9' : 'ilk 12';
}
document.querySelectorAll('.tabs div').forEach(t => t.onclick = () => {
  document.querySelectorAll('.tabs div').forEach(x => x.classList.remove('on')); t.classList.add('on'); draw(+t.dataset.n);
});
let cur = null, idx = 0, full = false;
function render(){
  const p = POSTS[cur];
  document.getElementById('simg').src = p.slides[idx];
  document.getElementById('simg').alt = p.alt;
  document.getElementById('dots').textContent = p.slides.length > 1 ? (idx + 1) + ' / ' + p.slides.length : (p.reel ? 'Reels kapağı · senaryo ' + p.reel : '');
  document.getElementById('prev').style.display = document.getElementById('next').style.display = p.slides.length > 1 ? '' : 'none';
  const cap = p.caption, cut = 125;
  const el = document.getElementById('cap');
  if (!full && cap.length > cut) { el.innerHTML = '<b>tufazpos</b> ' + esc(cap.slice(0, cut)) + '<span class="more"> ... daha fazla</span>'; el.querySelector('.more').onclick = () => { full = true; render(); }; }
  else el.innerHTML = '<b>tufazpos</b> ' + esc(cap);
  document.getElementById('meta').textContent = p.id + ' · ' + p.baslik + ' · açıklama ' + cap.length + ' karakter';
}
function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
function open(i){ cur = i; idx = 0; full = false; render(); document.getElementById('modal').classList.add('on'); }
document.getElementById('prev').onclick = () => { const n = POSTS[cur].slides.length; idx = (idx - 1 + n) % n; render(); };
document.getElementById('next').onclick = () => { const n = POSTS[cur].slides.length; idx = (idx + 1) % n; render(); };
document.getElementById('close').onclick = () => document.getElementById('modal').classList.remove('on');
document.getElementById('modal').onclick = (e) => { if (e.target.id === 'modal') document.getElementById('modal').classList.remove('on'); };
draw(12);
</script>
</body>
</html>
"""
hl = "".join(f'<figure><div class="c"><img src="highlights/{f}.png" alt="{n}"></div><figcaption>{n}</figcaption></figure>' for n, f in HL)
html = html.replace("__HL__", hl).replace("__DATA__", json.dumps(data, ensure_ascii=False))
out = os.path.join(ROOT, "assets", "profil_onizleme.html")
open(out, "w", encoding="utf-8").write(html)
print(out)
