// TUFAZ görsel üretici. posts.json + reels.json -> assets/*.png (+ kontrol listesi PDF)
// Çalıştırma: node tools/render_assets.js   (Playwright + Chromium gerekli; Inter, Inter Display, JetBrains Mono kurulu olmalı)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const A = (...p) => path.join(ROOT, 'assets', ...p);
const posts = JSON.parse(fs.readFileSync(path.join(__dirname, 'posts.json'), 'utf8')).posts;
const reels = JSON.parse(fs.readFileSync(path.join(__dirname, 'reels.json'), 'utf8')).reels;

const C = { navy: '#0B1F3A', navy2: '#071A33', paper: '#F6F3EC', ink: '#111827', blue: '#2563EB', amber: '#F59E0B', amberD: '#B45309', green: '#10B981', greenD: '#047857', red: '#DC2626', slate: '#64748B', fog: '#CBD5E1', neon: '#05070D' };
const SERI = { 'KASA KAPANIŞI': C.amber, 'KAYIP KAÇAK': C.amber, 'EKRANDA': C.blue, 'YAPIM GÜNLÜĞÜ': C.blue, 'SİZE SORUYORUZ': C.amber, 'BİZ KİMİZ': '#FFFFFF', 'TUFAZ NEDİR': '#FFFFFF', 'AÇIK FİYAT': C.green, 'DEMO': C.green, 'PATRON SORUYOR': '#FFFFFF', 'SAHADAN': C.green };
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function zigzag(n = 36, depth = 18) { // alt kenarı tırtıklı fiş için clip-path
  const pts = ['0 0', '100% 0'];
  for (let i = n; i >= 0; i--) { const x = (i / n) * 100; pts.push(`${x}% calc(100% - ${i % 2 ? depth : 0}px)`); }
  return `polygon(${pts.join(',')})`;
}

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%}
body{font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
.disp{font-family:'Inter Display','Inter',sans-serif}
.mono{font-family:'JetBrains Mono',monospace}
.frame{position:relative;width:100%;height:100%;overflow:hidden}
.gece{background:linear-gradient(180deg,${C.navy} 0%,${C.navy2} 100%);color:#fff}
.kagit{background:${C.paper};color:${C.ink}}
.neon{background:radial-gradient(120% 80% at 50% 40%,#0B1420 0%,${C.neon} 70%);color:#fff}
.pill{display:inline-flex;align-items:center;gap:14px;padding:12px 26px;border-radius:999px;font-weight:700;letter-spacing:.08em;font-size:26px}
.gece .pill,.neon .pill{background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.14)}
.kagit .pill{background:#fff;border:2px solid #E6E0D2}
.dot{width:14px;height:14px;border-radius:50%}
.handle{position:absolute;right:72px;bottom:56px;font-size:26px;font-weight:600;opacity:.6}
.pg{position:absolute;right:72px;top:72px;font-size:28px;opacity:.55}
.fis{background:${C.paper};color:${C.ink};border-radius:18px 18px 0 0;padding:44px 48px 64px;box-shadow:0 30px 60px rgba(0,0,0,.35);clip-path:${zigzag()}}
.fis .row{display:flex;justify-content:space-between;align-items:baseline;gap:20px;font-size:34px;padding:10px 0;border-bottom:3px dotted ${C.fog}}
.fis .row:last-child{border-bottom:none}
.fis .tot{display:flex;justify-content:space-between;font-size:44px;font-weight:800;padding-top:18px;margin-top:10px;border-top:4px solid ${C.ink}}
.fis .hdr{font-size:26px;letter-spacing:.2em;color:${C.slate};margin-bottom:12px;text-align:center}
.amber{color:${C.amber}} .kagit .amber{color:${C.amberD}}
.ui-note{font-size:22px;opacity:.55;margin-top:14px}
.kagit .fis{background:#fff;box-shadow:0 24px 50px rgba(11,31,58,.16)}
`;

const page = (w, h, inner, extra = '') => `<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${BASE_CSS}${extra} body{width:${w}px;height:${h}px}</style></head><body>${inner}</body></html>`;

// ---------- UI kırpıntıları (prototip ekranlarının TUFAZ renklerinde temsili hâli) ----------
function ui(kind) {
  const card = (inner, w = 820) => `<div style="background:#fff;border-radius:28px;box-shadow:0 20px 50px rgba(11,31,58,.14);padding:34px;width:${w}px;color:${C.ink}">${inner}</div>`;
  const note = `<div class="ui-note">Temsilî ekran · yayından önce gerçek TUFAZ ekranıyla değiştirilecek</div>`;
  if (kind === 'masa') {
    const st = ['bos', 'dolu', 'dolu', 'hesap', 'bos', 'dolu', 'rez', 'bos', 'dolu'];
    const col = { bos: ['#F1F5F9', '#64748B', 'Boş'], dolu: ['#DBEAFE', C.blue, 'Dolu'], hesap: ['#FEE2E2', C.red, 'Hesap Bekliyor'], rez: ['#FEF3C7', C.amberD, 'Rezerve'] };
    const cells = st.map((s, i) => `<div style="background:${col[s][0]};border:3px solid ${col[s][1]}33;border-radius:20px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center"><div class="disp" style="font-size:36px;font-weight:800;color:${col[s][1]}">Masa ${i + 1}</div><div style="font-size:22px;font-weight:700;color:${col[s][1]};margin-top:6px">${col[s][2]}</div></div>`).join('');
    return card(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:22px"><div class="disp" style="font-size:38px;font-weight:800">Salon</div><div style="font-size:22px;color:${C.slate}">15 masa</div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px">${cells}</div>`) + note;
  }
  if (kind === 'adisyon') {
    const items = [['Türk Kahvesi', 2, 45], ['Latte', 1, 65], ['Cappuccino', 1, 65]];
    const rows = items.map(([n, q, p]) => `<div style="display:flex;justify-content:space-between;font-size:30px;padding:14px 0;border-bottom:2px solid #EEF2F7"><span>${n} <span style="color:${C.slate}">×${q}</span></span><span class="mono" style="font-weight:700">₺${q * p},00</span></div>`).join('');
    return card(`<div style="display:flex;justify-content:space-between;margin-bottom:10px"><div class="disp" style="font-size:38px;font-weight:800">Masa 4 · Adisyon</div><div style="font-size:22px;color:${C.blue};font-weight:700">AÇIK</div></div>${rows}<div style="display:flex;justify-content:space-between;font-size:36px;font-weight:800;padding-top:18px"><span>Toplam</span><span class="mono">₺220,00</span></div><div style="display:flex;gap:14px;margin-top:22px">${['Taşı', 'İndirim', 'İptal (neden)', 'Öde'].map((b, i) => `<div style="flex:1;text-align:center;padding:16px 0;border-radius:14px;font-size:24px;font-weight:700;${i === 3 ? `background:${C.blue};color:#fff` : 'background:#F1F5F9'}">${b}</div>`).join('')}</div>`) + note;
  }
  if (kind === 'qr') {
    const items = [['Türk Kahvesi', 45], ['Espresso', 50], ['Latte', 65]];
    return `<div style="width:520px;border-radius:56px;background:#0F172A;padding:18px;box-shadow:0 30px 60px rgba(0,0,0,.3)"><div style="background:#F8FAFC;border-radius:42px;overflow:hidden;color:${C.ink}"><div style="background:linear-gradient(135deg,${C.navy},${C.blue});color:#fff;padding:34px 30px"><div class="disp" style="font-size:34px;font-weight:800">Örnek Kafe</div><div style="font-size:20px;opacity:.8;margin-top:6px">Masa 4 · Dijital menü</div></div><div style="padding:22px">${items.map(([n, p]) => `<div style="display:flex;justify-content:space-between;background:#fff;border-radius:18px;padding:20px;margin-bottom:12px;font-size:24px;box-shadow:0 4px 12px rgba(0,0,0,.05)"><span style="font-weight:700">${n}</span><span class="mono" style="color:${C.blue};font-weight:700">₺${p}</span></div>`).join('')}<div style="display:flex;gap:12px;margin-top:10px"><div style="flex:1;text-align:center;background:#EEF2F7;border-radius:16px;padding:18px 0;font-weight:800;font-size:22px">Garson Çağır</div><div style="flex:1;text-align:center;background:#EEF2F7;border-radius:16px;padding:18px 0;font-weight:800;font-size:22px">Hesap İste</div></div><div style="text-align:center;background:${C.blue};color:#fff;border-radius:16px;padding:18px 0;font-weight:800;font-size:22px;margin-top:12px">Siparişi Gönder</div></div></div></div>` + note;
  }
  if (kind === 'mutfak') {
    const t = (yer, satir, c) => `<div style="background:#fff;border-radius:20px;padding:26px 28px;width:380px;box-shadow:0 20px 40px rgba(11,31,58,.14);clip-path:${zigzag(20, 14)};padding-bottom:44px"><div class="mono" style="font-size:22px;letter-spacing:.2em;color:${c};font-weight:700">${yer}</div><div class="mono" style="font-size:20px;color:${C.slate};margin:6px 0 14px">Masa 4 · 14:32</div>${satir.map((s) => `<div class="mono" style="font-size:30px;font-weight:700;padding:6px 0">${s}</div>`).join('')}</div>`;
    return `<div style="display:flex;gap:40px;align-items:flex-start">${t('OCAK', ['2 × Çay'], C.amberD)}${t('MUTFAK', ['1 × Kaşarlı Tost', '  not: az pişmiş'], C.blue)}</div>` + note;
  }
  if (kind === 'stok') {
    const r = [['Süt', '12 lt', 'min 5', C.greenD], ['Kaşar', '1,2 kg', 'min 2', C.red], ['Türk kahvesi', '3,4 kg', 'min 1', C.greenD]];
    return card(`<div class="disp" style="font-size:38px;font-weight:800;margin-bottom:16px">Stok</div>${r.map(([n, q, m, c]) => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:28px;padding:14px 0;border-bottom:2px solid #EEF2F7"><span style="font-weight:700">${n}</span><span class="mono">${q}</span><span style="font-size:22px;color:${c};font-weight:700">${m}${c === C.red ? ' · UYARI' : ''}</span></div>`).join('')}<div style="margin-top:20px;background:#FEF3C7;border-radius:14px;padding:16px 20px;font-size:24px"><b>Fire:</b> <span class="mono">−3 Kaşarlı Tost</span> · sebep: yandı · 22:40</div>`) + note;
  }
  if (kind === 'rapor') {
    const h = [2, 5, 9, 7, 6, 4, 3, 5, 8, 10, 9, 6, 4, 2, 1, 1];
    const bars = h.map((v, i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px"><div style="width:100%;height:${v * 18}px;background:${v >= 9 ? C.blue : '#BFD3FB'};border-radius:6px"></div><div class="mono" style="font-size:16px;color:${C.slate}">${8 + i}</div></div>`).join('');
    return card(`<div class="disp" style="font-size:36px;font-weight:800;margin-bottom:6px">Saatlik yoğunluk</div><div style="font-size:20px;color:${C.slate};margin-bottom:16px">Örnek veri</div><div style="display:flex;align-items:flex-end;gap:6px;height:200px">${bars}</div><div style="margin-top:22px;border-top:2px solid #EEF2F7;padding-top:14px;font-size:26px;display:flex;justify-content:space-between"><span>Türk Kahvesi</span><span class="mono">₺45 − ₺25 = <b style="color:${C.greenD}">₺20</b></span></div><div style="display:flex;justify-content:flex-end;margin-top:14px"><div style="border:2px solid #E2E8F0;border-radius:12px;padding:10px 18px;font-size:22px;font-weight:700">CSV Dışa Aktar</div></div>`) + note;
  }
  return '';
}

// ---------- Gönderi ve carousel sayfaları (1080x1350) ----------
function slideHTML(p, s, i, n) {
  const z = s.t === 'kapak' || s.t === 'cta' || s.t === 'ozet' ? (p.zemin === 'neon' ? 'neon' : (s.t === 'kapak' ? p.zemin : 'gece')) : 'kagit';
  const dotC = (SERI[p.seri] || C.amber) === '#FFFFFF' && z === 'kagit' ? C.ink : (SERI[p.seri] || C.amber);
  const pill = `<div class="pill" style="position:absolute;left:96px;top:96px"><span class="dot" style="background:${dotC}"></span>${esc(p.seri)}</div>`;
  const pg = n > 1 ? `<div class="pg mono">${i}/${n}</div>` : '';
  let body = '';
  if (s.t === 'kapak') {
    const fisEk = `<div class="fis" style="position:absolute;right:96px;bottom:150px;width:420px;transform:rotate(-4deg);padding:28px 32px 52px"><div class="hdr mono">ADİSYON</div><div class="row mono" style="font-size:26px"><span>Masa 4</span><span>₺220</span></div><div class="row mono" style="font-size:26px"><span>İptal · neden</span><span class="amber">?</span></div></div>`;
    body = `${pill}<div style="position:absolute;left:96px;right:120px;top:300px"><div class="disp" style="font-size:132px;font-weight:900;line-height:.95;letter-spacing:-.02em">${esc(s.h)}</div><div style="font-size:42px;margin-top:40px;opacity:.82;max-width:760px;line-height:1.25">${esc(s.b)}</div></div>${fisEk}`;
  } else if (s.t === 'baglam') {
    body = `${pill}<div style="position:absolute;left:96px;right:96px;top:380px"><div class="disp" style="font-size:96px;font-weight:900;line-height:1.02">${esc(s.h)}</div><div style="font-size:44px;margin-top:44px;line-height:1.3;color:#334155">${esc(s.b)}</div></div>`;
  } else if (s.t === 'icerik') {
    const vis = s.ui ? `<div style="margin-top:44px">${ui(s.ui)}</div>` : (s.fis ? `<div class="fis" style="margin-top:44px;width:760px">${s.fis.map(([a, b]) => `<div class="row mono"><span>${esc(a)}</span><span class="amber">${esc(b)}</span></div>`).join('')}</div>` : '');
    body = `<div style="position:absolute;left:96px;right:96px;top:110px"><div class="disp" style="font-size:${s.ui ? 76 : 92}px;font-weight:900;line-height:1">${esc(s.h)}</div><div style="font-size:${s.ui ? 36 : 44}px;margin-top:28px;line-height:1.3;color:#334155;max-width:860px">${esc(s.b)}</div>${vis}</div>`;
  } else if (s.t === 'ozet') {
    const rows = s.fis.map(([a, b]) => `<div class="row mono"><span>${esc(a)}</span><span style="color:${b === '✓' ? C.greenD : C.amberD};font-weight:800">${esc(b)}</span></div>`).join('');
    body = `<div style="position:absolute;left:120px;right:120px;top:110px"><div class="disp" style="font-size:64px;font-weight:900;margin-bottom:34px">${esc(s.h)}</div><div class="fis"><div class="hdr mono">TUFAZ · FİŞ</div>${rows}<div class="tot mono"><span>${esc(s.toplam[0])}</span><span>${esc(s.toplam[1])}</span></div></div>${s.alt ? `<div style="font-size:36px;margin-top:40px;opacity:.85">${esc(s.alt)}</div>` : ''}</div>`;
  } else if (s.t === 'cta') {
    body = `<div style="position:absolute;left:96px;right:96px;top:300px"><div class="disp" style="font-size:96px;font-weight:900;line-height:1">${esc(s.h)}</div><div style="font-size:44px;margin-top:36px;opacity:.85;line-height:1.3">${esc(s.b)}</div><div class="mono" style="margin-top:70px;display:inline-block;border:5px solid ${C.amber};color:${C.amber};font-size:120px;font-weight:800;padding:18px 54px;border-radius:28px;letter-spacing:.06em">${esc(s.kelime)}</div></div>`;
  }
  return page(1080, 1350, `<div class="frame ${z}">${body}${pg}<div class="handle">@tufazpos</div></div>`);
}

function reelCoverPost(p) { // reels gönderisinin ızgara kapağı (4:5)
  const z = p.zemin;
  const neonExtra = z === 'neon' ? `<div class="mono" style="position:absolute;left:96px;top:250px;font-size:150px;font-weight:800;color:${C.amber};text-shadow:0 0 40px ${C.amber}88">02:00</div>` : '';
  const top = z === 'neon' ? 470 : 330;
  return page(1080, 1350, `<div class="frame ${z}"><div class="pill" style="position:absolute;left:96px;top:96px"><span class="dot" style="background:${SERI[p.seri] || C.amber}"></span>${esc(p.seri)}</div>${neonExtra}<div style="position:absolute;left:96px;right:110px;top:${top}px"><div class="disp" style="font-size:124px;font-weight:900;line-height:.96;letter-spacing:-.02em">${esc(p.kapak)}</div><div style="font-size:40px;margin-top:36px;opacity:.75">${esc(p.alt_baslik)}</div></div><div style="position:absolute;left:96px;bottom:150px;display:flex;align-items:center;gap:18px;font-size:30px;font-weight:700;opacity:.85"><div style="width:64px;height:64px;border-radius:50%;background:${z === 'kagit' ? C.ink : '#fff'};display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-left:22px solid ${z === 'kagit' ? '#fff' : C.navy};border-top:14px solid transparent;border-bottom:14px solid transparent;margin-left:6px"></div></div>REELS</div><div class="handle">@tufazpos</div></div>`);
}

function reelCover(r) { // 1080x1920, metin orta bantta (y 285-1635 ızgara kırpması)
  const p = posts.find((x) => x.reel === r.id);
  const z = p ? p.zemin : (['R09', 'R12', 'R14', 'R16', 'R18'].includes(r.id) ? 'kagit' : 'gece');
  const seri = p ? p.seri : ({ R08: 'KAYIP KAÇAK', R09: 'PATRON SORUYOR', R10: 'KAYIP KAÇAK', R11: 'PATRON SORUYOR', R12: 'KAYIP KAÇAK', R13: 'PATRON SORUYOR', R14: 'KASA KAPANIŞI', R15: 'EKRANDA', R16: 'AÇIK FİYAT', R17: 'YAPIM GÜNLÜĞÜ', R18: 'EKRANDA', R19: 'KASA KAPANIŞI', R20: 'EKRANDA' })[r.id];
  const neon = z === 'neon' ? `<div class="mono" style="font-size:170px;font-weight:800;color:${C.amber};text-shadow:0 0 50px ${C.amber}88;margin-bottom:40px">02:00</div>` : '';
  return page(1080, 1920, `<div class="frame ${z}"><div style="position:absolute;left:96px;right:120px;top:420px"><div class="pill"><span class="dot" style="background:${SERI[seri] || C.amber}"></span>${esc(seri)}</div><div style="margin-top:60px">${neon}<div class="disp" style="font-size:136px;font-weight:900;line-height:.95;letter-spacing:-.02em">${esc(r.kapak)}</div></div><div class="mono" style="margin-top:60px;font-size:36px;opacity:.6">${esc(r.id)} · ${esc(r.kategori)}</div></div><div class="handle" style="bottom:330px">@tufazpos</div></div>`);
}

// ---------- Logo ----------
const monogramSVG = (size = 1080, bg = C.navy, fg = '#FFFFFF') => {
  const n = 18, w = size, d = size * 0.035; let zz = '';
  for (let i = 0; i <= n; i++) zz += `${(i / n) * w},${size * 0.86 + (i % 2 ? d : 0)} `;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="${bg}"/><polygon points="0,0 ${w},0 ${w},${size * 0.86} ${zz.trim().split(' ').reverse().join(' ')} 0,${size * 0.86}" fill="${bg}"/><polygon points="${zz.trim()} ${w},${size} 0,${size}" fill="${C.amber}"/><text x="50%" y="56%" text-anchor="middle" dominant-baseline="middle" font-family="Inter Display, Inter, sans-serif" font-weight="900" font-size="${size * 0.56}" fill="${fg}">T</text></svg>`;
};
const wordmark = (bg, fg) => page(1600, 600, `<div class="frame" style="background:${bg};display:flex;align-items:center;justify-content:center;gap:48px"><div style="width:220px;height:220px;border-radius:44px;overflow:hidden;box-shadow:0 0 0 4px ${bg === C.navy ? 'rgba(255,255,255,.18)' : 'transparent'}">${monogramSVG(220, bg === C.navy ? C.blue : C.navy, '#fff')}</div><div><div class="disp" style="font-size:210px;font-weight:900;letter-spacing:-.02em;color:${fg};line-height:.9">TUFAZ</div><div class="mono" style="font-size:40px;letter-spacing:.42em;color:${fg};opacity:.6;margin-top:16px">POS · ADİSYON · KASA</div></div></div>`);

// ---------- Öne çıkanlar ----------
const ICON = {
  Demo: '<polygon points="40,28 40,92 92,60" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>',
  Fiyat: '<text x="60" y="88" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="78" fill="#fff">₺</text>',
  'Nasıl çalışır': '<rect x="24" y="24" width="30" height="30" rx="6" fill="none" stroke="#fff" stroke-width="7"/><rect x="66" y="24" width="30" height="30" rx="6" fill="none" stroke="#fff" stroke-width="7"/><rect x="24" y="66" width="30" height="30" rx="6" fill="none" stroke="#fff" stroke-width="7"/><rect x="66" y="66" width="30" height="30" rx="6" fill="none" stroke="#fff" stroke-width="7"/>',
  Sorular: '<text x="60" y="90" text-anchor="middle" font-family="Inter Display" font-weight="900" font-size="88" fill="#fff">?</text>',
  'Biz kimiz': '<circle cx="60" cy="44" r="18" fill="none" stroke="#fff" stroke-width="7"/><path d="M26 98 C30 74 90 74 94 98" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
  'Yapım günlüğü': '<path d="M40 40 L20 60 L40 80 M80 40 L100 60 L80 80 M68 30 L52 90" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
};
const hlCover = (name) => page(1080, 1920, `<div class="frame gece" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:60px"><div style="width:520px;height:520px;border-radius:50%;border:6px solid ${C.amber};display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.04)"><svg width="300" height="300" viewBox="0 0 120 120">${ICON[name]}</svg></div><div class="mono" style="font-size:56px;letter-spacing:.14em;font-weight:700">${esc(name.toLocaleUpperCase('tr'))}</div></div>`);

// ---------- Hikâye şablonları ----------
const storyT = {
  '01_anket': `<div class="disp" style="font-size:96px;font-weight:900;line-height:1">Bu ay kasada açık çıktı mı?</div><div style="margin-top:80px;background:#fff;color:${C.ink};border-radius:36px;padding:40px;box-shadow:0 30px 60px rgba(0,0,0,.3)"><div style="display:flex;gap:24px"><div style="flex:1;text-align:center;font-size:52px;font-weight:800;padding:34px 0;border-radius:24px;background:#F1F5F9">Evet</div><div style="flex:1;text-align:center;font-size:52px;font-weight:800;padding:34px 0;border-radius:24px;background:#F1F5F9">Hayır</div></div><div style="font-size:26px;color:${C.slate};margin-top:22px;text-align:center">[Instagram anket çıkartması buraya]</div></div>`,
  '02_soru_kutusu': `<div class="disp" style="font-size:92px;font-weight:900;line-height:1">Kullandığın programda seni en çok ne kızdırıyor?</div><div style="margin-top:80px;background:#fff;color:${C.slate};border-radius:36px;padding:60px 40px;font-size:34px;text-align:center">[Soru kutusu çıkartması]</div>`,
  '03_gunun_ipucu': `<div class="pill" style="margin-bottom:60px"><span class="dot" style="background:${C.amber}"></span>GÜNÜN İPUCU</div><div class="fis"><div class="hdr mono">KAPANIŞ · 23:20</div><div class="row mono"><span>Fireyi yaz</span><span class="amber">10 dk önce</span></div><div class="row mono"><span>Sebebiyle</span><span class="amber">yandı/döküldü</span></div><div class="row mono"><span>Tek kişi</span><span class="amber">her akşam</span></div></div>`,
  '04_ekranda': `<div class="pill" style="margin-bottom:50px"><span class="dot" style="background:${C.blue}"></span>EKRANDA</div><div class="disp" style="font-size:84px;font-weight:900;line-height:1;margin-bottom:50px">Hesap isteyen masa kırmızı.</div>${ui('masa')}`,
  '05_demo_cagrisi': `<div class="disp" style="font-size:110px;font-weight:900;line-height:.95">15 dakika, kendi menünle.</div><div style="font-size:44px;margin-top:40px;opacity:.85;line-height:1.3">Menünün fotoğrafını at, demoyu o menüyle yapalım.</div><div style="margin-top:80px;background:#fff;color:${C.ink};border-radius:999px;padding:30px 50px;font-size:40px;font-weight:800;display:inline-block">↗ WhatsApp'tan yaz</div><div style="font-size:24px;opacity:.5;margin-top:20px">[Bağlantı çıkartması]</div>`,
  '06_yapim_gunlugu': `<div class="pill" style="margin-bottom:60px"><span class="dot" style="background:${C.blue}"></span>YAPIM GÜNLÜĞÜ</div><div class="disp" style="font-size:96px;font-weight:900;line-height:1">Patron AI'yı yapıyoruz.</div><div class="mono" style="font-size:40px;margin-top:40px;color:${C.amber}">HENÜZ YOK</div><div style="font-size:42px;margin-top:40px;opacity:.85;line-height:1.3">Sabah ilk neyi soruyorsun?</div><div style="margin-top:60px;background:#fff;color:${C.slate};border-radius:36px;padding:50px 40px;font-size:32px;text-align:center">[Soru kutusu]</div>`,
};
const story = (k) => page(1080, 1920, `<div class="frame ${k === '03_gunun_ipucu' || k === '04_ekranda' ? 'kagit' : 'gece'}"><div style="position:absolute;left:96px;right:96px;top:300px">${storyT[k]}</div><div class="handle" style="bottom:360px">@tufazpos</div></div>`);

// ---------- Reklam görselleri ----------
const ads = {
  'A1_kasa_neden_tutmuyor_1080x1350': [1080, 1350, `<div class="frame kagit"><div style="position:absolute;left:96px;right:96px;top:110px"><div class="disp" style="font-size:120px;font-weight:900;line-height:.95">Kasada<br><span style="color:${C.amberD}">₺340</span> eksik.</div><div style="font-size:46px;margin-top:36px;line-height:1.25;color:#334155">Çoğu zaman sebep hırsızlık değil, kayıtsızlık.</div><div class="fis" style="margin-top:56px;width:780px"><div class="hdr mono">KAPANIŞ</div><div class="row mono"><span>Yazılmayan ikram</span><span class="amber">?</span></div><div class="row mono"><span>Yazılmayan fire</span><span class="amber">?</span></div><div class="row mono"><span>Kart / nakit karışması</span><span class="amber">?</span></div><div class="row mono"><span>Ödemeden kalkan masa</span><span class="amber">?</span></div></div></div><div style="position:absolute;left:96px;bottom:70px;font-size:34px;font-weight:800">TUFAZ · Ankara</div><div class="handle">WhatsApp'tan yaz →</div></div>`],
  'A2_kahvalti_pazar_1080x1920': [1080, 1920, `<div class="frame gece"><div style="position:absolute;left:96px;right:96px;top:300px"><div class="pill"><span class="dot" style="background:${C.green}"></span>KAHVALTI SALONLARI</div><div class="disp" style="font-size:130px;font-weight:900;line-height:.95;margin-top:50px">Pazar 10:30.<br>30 masa.</div><div style="font-size:50px;margin-top:40px;opacity:.85">Hangisi ödedi?</div><div style="margin-top:70px">${ui('masa')}</div></div></div>`],
  'A3_cay_bahcesi_1080x1350': [1080, 1350, `<div class="frame gece"><div style="position:absolute;left:96px;top:96px" class="pill"><span class="dot" style="background:${C.blue}"></span>ÇAY BAHÇELERİ</div><div style="position:absolute;left:96px;right:96px;top:220px"><div class="disp" style="font-size:104px;font-weight:900;line-height:.96">El kaldırmaya son.</div><div style="font-size:40px;margin-top:28px;opacity:.85;line-height:1.3;max-width:860px">Müşteri masadaki QR'dan garson çağırıyor, hesap istiyor.</div></div><div style="position:absolute;left:50%;top:600px;transform:translateX(-50%) scale(.9);transform-origin:top center">${ui('qr')}</div></div>`],
  'A4_demo_1080x1350': [1080, 1350, `<div class="frame kagit"><div style="position:absolute;left:96px;right:96px;top:200px"><div class="disp" style="font-size:150px;font-weight:900;line-height:.92">15<br>dakika.</div><div class="disp" style="font-size:72px;font-weight:800;margin-top:30px">Senin menünle demo.</div><div style="font-size:42px;margin-top:40px;color:#334155;line-height:1.3">Menünün fotoğrafını WhatsApp'tan at. Ankara'daysan yerinde gösterelim.</div><div style="margin-top:70px;background:${C.ink};color:#fff;border-radius:999px;padding:30px 50px;font-size:40px;font-weight:800;display:inline-block">WhatsApp'tan yaz</div></div></div>`],
};

// ---------- Kapanış Kontrol Listesi (KASA anahtar kelimesinin gönderdiği PDF) ----------
const listeHTML = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${BASE_CSS} body{overflow:visible;background:${C.paper};color:${C.ink}} @page{size:A4;margin:0} .wrap{padding:40px 56px} html,body{height:auto}</style></head><body><div class="wrap"><div style="display:flex;justify-content:space-between;align-items:center"><div class="disp" style="font-size:40px;font-weight:900">TUFAZ</div><div class="mono" style="font-size:14px;letter-spacing:.2em;color:${C.slate}">KAPANIŞ KONTROL LİSTESİ</div></div><div class="disp" style="font-size:46px;font-weight:900;line-height:1;margin-top:28px">Kapanış: 12 madde, 15 dakika.</div><div style="font-size:18px;color:#334155;margin-top:14px">Yazdır, kasanın yanına as. Her akşam aynı kişi, aynı sırayla.</div>${[['Masa ve adisyon', ['Açık masa kalmadı', 'Bekleyen sipariş yok', 'İptallerin nedeni yazılı']], ['Para', ['Nakit sayıldı ve yazıldı', 'Kart slip toplamı sistemle eşleşti', 'Yemek kartı ayrı sayıldı']], ['İkram ve fire', ['Günün ikramları yazıldı (fiyatı 0, sebebiyle)', 'Fire yazıldı (sebebiyle, birim olarak)', 'Personel yemeği ayrı yazıldı']], ['Stok ve yarın', ['Biten / azalan ürün listesi', 'Sabah siparişi notu']], ['İmza', ['Kapanışı yapan tek kişi imzaladı']]].map(([g, items], gi) => `<div style="margin-top:20px"><div class="mono" style="font-size:13px;letter-spacing:.2em;color:${C.amberD};font-weight:700">${g.toLocaleUpperCase('tr')}</div>${items.map((it) => `<div style="display:flex;align-items:center;gap:16px;font-size:18px;padding:8px 0;border-bottom:2px dotted ${C.fog}"><div style="width:24px;height:24px;border:3px solid ${C.ink};border-radius:6px;flex:none"></div>${esc(it)}</div>`).join('')}</div>`).join('')}<div style="margin-top:34px;display:flex;gap:24px"><div style="flex:1;border:3px solid ${C.ink};border-radius:12px;padding:16px"><div class="mono" style="font-size:12px;color:${C.slate}">BEKLENEN</div><div class="mono" style="font-size:24px;margin-top:6px">₺ ________</div></div><div style="flex:1;border:3px solid ${C.ink};border-radius:12px;padding:16px"><div class="mono" style="font-size:12px;color:${C.slate}">SAYILAN</div><div class="mono" style="font-size:24px;margin-top:6px">₺ ________</div></div><div style="flex:1;border:3px solid ${C.amberD};border-radius:12px;padding:16px"><div class="mono" style="font-size:12px;color:${C.amberD}">FARK</div><div class="mono" style="font-size:24px;margin-top:6px">₺ ________</div></div></div><div style="margin-top:30px;font-size:14px;color:${C.slate}">TUFAZ · @tufazpos · Sorunuz olursa WhatsApp: {{numara}}</div></div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ deviceScaleFactor: 1 });
  const pg = await ctx.newPage();
  let count = 0;
  const shot = async (html, w, h, out) => {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await pg.setViewportSize({ width: w, height: h });
    await pg.setContent(html, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: out, type: 'png' });
    count++;
  };
  // logolar
  fs.mkdirSync(A('logos'), { recursive: true });
  fs.writeFileSync(A('logos', 'tufaz_monogram.svg'), monogramSVG(1080));
  await shot(page(1080, 1080, monogramSVG(1080)), 1080, 1080, A('logos', 'tufaz_profil_1080.png'));
  await shot(wordmark(C.paper, C.ink), 1600, 600, A('logos', 'tufaz_wordmark_acik.png'));
  await shot(wordmark(C.navy, '#FFFFFF'), 1600, 600, A('logos', 'tufaz_wordmark_koyu.png'));
  // gönderiler + carousel sayfaları
  for (const p of posts) {
    if (p.format === 'carousel') {
      for (let i = 0; i < p.slides.length; i++) {
        const html = slideHTML(p, p.slides[i], i + 1, p.slides.length);
        await shot(html, 1080, 1350, A('carousels', p.id, `${p.id}_${String(i + 1).padStart(2, '0')}.png`));
        if (i === 0) await shot(html, 1080, 1350, A('posts', `${p.id}_kapak.png`));
      }
    } else {
      await shot(reelCoverPost(p), 1080, 1350, A('posts', `${p.id}_kapak.png`));
    }
  }
  for (const r of reels) await shot(reelCover(r), 1080, 1920, A('reels', `${r.id}_kapak.png`));
  const SLUG = { Demo: 'demo', Fiyat: 'fiyat', 'Nasıl çalışır': 'nasil_calisir', Sorular: 'sorular', 'Biz kimiz': 'biz_kimiz', 'Yapım günlüğü': 'yapim_gunlugu' };
  for (const k of Object.keys(ICON)) await shot(hlCover(k), 1080, 1920, A('highlights', `${SLUG[k]}.png`));
  for (const k of Object.keys(storyT)) await shot(story(k), 1080, 1920, A('stories', `story_${k}.png`));
  for (const [k, [w, h, inner]] of Object.entries(ads)) await shot(page(w, h, inner), w, h, A('ads', `${k}.png`));
  // PDF
  await pg.setContent(listeHTML, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path: A('templates', 'Kapanis_Kontrol_Listesi.pdf'), format: 'A4', printBackground: true });
  console.log('üretilen görsel:', count, '+ 1 PDF');
  await b.close();
})();
