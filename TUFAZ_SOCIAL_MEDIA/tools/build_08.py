#!/usr/bin/env python3
"""posts.json'dan 08_ILK_12_GONDERI.md üretir. Lint sonuçlarını da gerçek çalıştırmayla ekler."""
import json, os, subprocess, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
REPO = os.path.dirname(ROOT)
d = json.load(open(os.path.join(HERE, "posts.json"), encoding="utf-8"))

ZEMIN = {
    "gece": ("Gece Laciverti `#0B1F3A` → `#071A33` degrade, beyaz başlık, tek rakam kehribar `#F59E0B`",
             "Üstte seri kapsülü (sol üst, 96 px içeride), ortada 2-3 satırlık başlık (Inter Display Black 120 px), altında tek satır alt başlık (Inter 40 px, %80 beyaz), sağ altta eğik fiş parçası, sağ alt köşede @tufazpos"),
    "kagit": ("Fiş Kâğıdı `#F6F3EC`, Mürekkep `#111827` başlık, vurgu Koyu Kehribar `#B45309`, çizgi Sis `#CBD5E1`",
              "Sol üstte seri kapsülü, ortada başlık (Inter Display Black 116 px), altında noktalı fiş çizgisi ve 2-3 mono fiş satırı, alt kenar tırtıklı, @tufazpos sağ altta"),
    "neon": ("Alternatif yön 'Gece Kasası': `#05070D` zemin, kehribar `#F59E0B` LED rakamlar, ince yeşil `#10B981` çizgi",
             "Ortada LED saat görünümünde '02:00' ve başlık, okey taşı ikonları, düşük ışık; kapak metni orta bantta"),
}


def lint(p):
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as f:
        f.write(p["caption"]); fn = f.name
    a = subprocess.run(["python3", os.path.join(REPO, "skills/ig-caption/caption.py"), fn, "--keywords", ",".join(p["anahtar"])], capture_output=True, text=True).stdout
    b = subprocess.run(["python3", os.path.join(HERE, "tr_kontrol.py"), fn, "--tur", "caption"], capture_output=True, text=True).stdout
    os.unlink(fn)
    first = p["caption"].split("\n")[0]
    warns = [l.strip().split("  ", 1)[1].strip() if "  " in l.strip() else l.strip() for l in a.splitlines() if l.strip().startswith(("FAIL", "WARN")) and "ONE ASK" not in l]
    tr = "HAZIR" if "->  HAZIR" in b else "DÜZELT"
    tags = [w for w in p["caption"].split() if w.startswith("#")]
    return len(first), len(p["caption"]), len(tags), warns, tr


out = []
w = out.append
w("# 08 · İlk 12 Gönderi\n")
w("Bu dosya `tools/posts.json` dosyasından **üretilir** (`python3 tools/build_08.py`). Metni değiştirmek için JSON'u düzenleyin; görseller de aynı kaynaktan basılır (`node tools/render_assets.js`).\n")
w("## Brief'teki 12 konudan yapılan değişiklikler\n")
w("| Brief | Karar | Neden |\n| --- | --- | --- |")
w("| 1 TUFAZ nedir + 2 Tek sistemden yönetin + 10 Modüller | **G01**'de birleşti | Üçü aynı soruya cevap veriyor; üç ayrı gönderi ızgarada tekrar gibi okunur |")
w("| 3 Patron AI | **G09** yapım günlüğü olarak | Kodda yok (bkz. 21). Var gibi anlatılamaz; geliştirme süreci anlatılır, erken erişim toplanır |")
w("| 4 Sesli sipariş | **G10** garson araştırması olarak | Kodda yok. Önce talep doğrulanıyor |")
w("| 5 Fark edilmeyen kayıplar | **G03** (Reels) + **G04** (carousel) | En güçlü tema; iki formatta |")
w("| 6 Stok ve reçete | **G06** stok ve fire | Reçete yok; fire ve minimum stok var |")
w("| 7 Eğlence işletmeleri | **G07** okey salonu sorusu | Modül yok; segment araştırması |")
w("| 8 Sipariş ve mutfak | **G08** | Prototipte var |")
w("| 9 QR Menü | **G05** | Prototipte var, en güçlü demo |")
w("| 11 Doğrulanmış entegrasyonlar | **G11 Açık fiyat** ile değişti | Aktif entegrasyon yok. Yerine olmayanları da dürüstçe yazan fiyat gönderisi |")
w("| 12 Canlı demo çağrısı | **G12** | — |")
w("| (yeni) | **G02** kurucu tanıtımı | Sabit 3. yuva için kişiye giriş şart |\n")
w("## Paylaşım sırası ve sabitleme\n")
w("| Sıra | Kod | Format | Başlık | Sabit | Zemin |\n| --- | --- | --- | --- | --- | --- |")
for p in d["posts"]:
    w(f"| {p['sira']} | {p['id']} | {p['format']} | {p['baslik']} | {p['sabit'] or ''} | {p['zemin']} |")
w("\nİlk gün: G01, G04, G02 paylaşılıp sabitlenir. Kalan 9 gönderi 3 haftaya yayılır (bkz. 16). Reels senaryolarının tamamı `10_REELS_SENARYOLARI.md`'de.\n")
w("## Ölçüm ve kontrol notu\n")
w("Her açıklama iki araçtan geçti: `skills/ig-caption/caption.py` (ilk 125 karakter, uzunluk, hashtag sınırı, arama ifadeleri) ve `tools/tr_kontrol.py` (Türkçe klişe, yasaklı iddia, durum etiketi). `caption.py`'nin 'ONE ASK' kontrolü yalnızca İngilizce çağrı kalıplarını tanıdığı için Türkçe metinde her zaman uyarı veriyor; bu uyarı listeden çıkarıldı. Her gönderide tek bir istek olduğu elle kontrol edildi.\n")
w("---\n")

for p in d["posts"]:
    renk, yerlesim = ZEMIN[p["zemin"]]
    l1, ln, nt, warns, tr = lint(p)
    w(f"## {p['id']} · {p['baslik']}\n")
    w(f"**Format:** {'Carousel' if p['format']=='carousel' else 'Reels'} · **Seri:** {p['seri']} · **Sabit:** {p['sabit'] or 'hayır'} · **JTBD işi:** {p['is']} (bkz. 04 §1.4)\n")
    w("| Alan | İçerik |\n| --- | --- |")
    w(f"| İçerik amacı | {p['amac']} |")
    w(f"| Hedef müşteri | {p['hedef']} |")
    w(f"| Görsel başlık | {p['baslik']} |")
    w(f"| Alt başlık | {p['alt_baslik']} |")
    w(f"| Renkler | {renk} |")
    w(f"| Tasarım yerleşimi | {yerlesim} |")
    w(f"| Kullanılacak ürün ekranı | {p['ekran']} |")
    w(f"| CTA | {p['cta']} |")
    w(f"| Anahtar kelimeler | {', '.join(p['anahtar'])} |")
    w(f"| Alt metin | {p['alt_text']} |")
    w(f"| Görsel üretim promptu | {p['prompt']} |")
    w(f"| A/B alternatifi | {p['ab']} |")
    w(f"| Dosya | `assets/posts/{p['id']}_kapak.png`" + (f", `assets/carousels/{p['id']}/`" if p['format']=='carousel' else f", senaryo: `10_REELS_SENARYOLARI.md` → {p.get('reel','')}") + " |")
    w("")
    if p["format"] == "carousel":
        w(f"**Sayfa sayfa metin ve görsel kompozisyon** ({len(p['slides'])} sayfa, 1080x1350):\n")
        w("| # | Tür | Başlık | Metin | Görsel |\n| --- | --- | --- | --- | --- |")
        for i, s in enumerate(p["slides"], 1):
            gor = {"kapak": "Kapak düzeni (yukarıda)", "baglam": "Kâğıt zemin, tek büyük cümle", "icerik": "Kâğıt zemin, başlık + gövde", "ozet": "Lacivert zemin üstünde fiş kartı", "cta": "Lacivert zemin, anahtar kelime büyük"}[s["t"]]
            if s.get("ui"): gor += f" + '{s['ui']}' ekran kırpıntısı"
            if s.get("fis") and s["t"] != "ozet": gor += " + fiş satırları"
            body = s.get("b", "")
            if s["t"] == "ozet":
                body = " / ".join(f"{a} {b}".strip() for a, b in s["fis"]) + f" / **{s['toplam'][0]} {s['toplam'][1]}**" + (f" · {s['alt']}" if s.get("alt") else "")
            w(f"| {i} | {s['t']} | {s['h']} | {body} | {gor} |")
        w("")
    else:
        w(f"**Kapak metni:** \"{p['kapak']}\" · Senaryonun tamamı, hook alternatifleri, çekim ve kurgu planı: `10_REELS_SENARYOLARI.md` → **{p['reel']}**\n")
    w("**Instagram açıklaması** (kopyala-yapıştır):\n")
    w("```\n" + p["caption"] + "\n```\n")
    w(f"Kontrol: ilk satır {l1} karakter · toplam {ln}/2200 · {nt} hashtag · Türkçe kontrol **{tr}**" + (" · caption.py uyarısı: " + "; ".join(warns) if warns else " · caption.py: arama ifadeleri metinde, uyarı yok") + "\n")
    w("---\n")

open(os.path.join(ROOT, "08_ILK_12_GONDERI.md"), "w", encoding="utf-8").write("\n".join(out))
print("08_ILK_12_GONDERI.md yazıldı,", len(d["posts"]), "gönderi")
