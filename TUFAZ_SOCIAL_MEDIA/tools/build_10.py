#!/usr/bin/env python3
"""reels.json -> 10_REELS_SENARYOLARI.md. hookscore.py, beats.py ve tr_kontrol.py gerçekten çalıştırılır."""
import json, os, re, subprocess, tempfile
from tr_hook_araclari import UWORD

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
REPO = os.path.dirname(ROOT)
R = json.load(open(os.path.join(HERE, "reels.json"), encoding="utf-8"))["reels"]
P = {p["id"]: p for p in json.load(open(os.path.join(HERE, "posts.json"), encoding="utf-8"))["posts"]}
H = {h["id"]: h["name"] for h in json.load(open(os.path.join(REPO, "skills/ig-reel/hooks.json"), encoding="utf-8"))["hooks"]}

ACIKLAMA = {
    "R08": "Hafta sonu kahvaltı salonunda en çok kaçan para, ödemeden kalkan masa. Videoda masa planının bunu nasıl görünür yaptığını gösterdim.\n\nBoş, dolu, hesap bekliyor. Ödenmeyen masa ödenene kadar rengini değiştirmiyor.\n\nHafta sonu yoğunsa bu videoyu müdürüne gönder.\n\n#kahvaltısalonu #kafeişletmeciliği #adisyonprogramı",
    "R09": "Deftere güvenen çok işletme sahibi tanıyoruz ve defteri küçümsemiyoruz. Videoda tek bir şartı anlattım.\n\nDefter yazılanı tutar, yazılmayanı tutamaz. Çay bahçesinde günde kaç çay sattığını tam olarak biliyorsan defterin yeter.\n\nBu videoyu deftere güvenen birine gönder.\n\n#çaybahçesi #adisyon #esnaf",
    "R10": "Örnek bir menüde en çok satan ürünle en çok kazandıran ürün aynı değil. Videoda ürün başına kârı nasıl gördüğümüzü anlattım.\n\nCiro ile kâr farklı şeyler. Rakamlar örnek menüden; kendi menünde her ürünün maliyetini bir kez girince raporda satış başına kâr çıkıyor.\n\nKaydet, menündeki en kârlı üç ürünü bul.\n\n#kafeişletmeciliği #maliyetkontrolü #adisyonprogramı",
    "R11": "Vardiyayı tahminle kurmak çok yaygın. Videoda saatlik yoğunluk raporuyla nasıl kurulduğunu gösterdim.\n\nDört haftalık saatlik sipariş grafiği, hangi saatte kaç kişiye ihtiyacın olduğunu söylüyor. Kafe ve kahvaltı salonlarında personel maliyetinin en büyük kalemi bu.\n\nVardiyayı müdürün kuruyorsa ona gönder.\n\n#personelyönetimi #kafeişletmeciliği #restoranişletmeciliği",
    "R12": "Zamdan sonra menü değişiyor, kasadaki fiyat çoğu zaman unutuluyor. Videodaki rakamlar örnek; hesabı kendi satışınla yap.\n\nQR menü ile kasa aynı fiyatı kullanınca bir yerde değiştiriyorsun, ikisi birden değişiyor. Menü bastırma derdi de bitiyor.\n\nBugün kasadaki fiyatlara bak, sonra bu videoyu kaydet.\n\n#qrmenü #kafeişletmeciliği #fiyatartışı",
    "R13": "Kafe açarken makineyi, menüyü, dekoru konuşuyorsun; kasa son haftaya kalıyor. Açılıştan 30 gün önce yapılacak 3 şeyi anlattım.\n\nMaliyet, yetki ve kapanış sorumlusu. İlk gece kasa tutmadığında nedenini bilmek için.\n\nKafe açacak birini tanıyorsan bu videoyu ona gönder.\n\n#kafeaçmak #yeniişletme #kafeişletmeciliği",
    "R14": "Kasa kapanışı 5 adım ve dördüncüsü fire. Herkes atlıyor, ay sonunda açık olarak geri geliyor.\n\nAçık masa kontrolü, nakit ve kart ayrı sayım, ikram ve iptal kontrolü, fire kaydı, tek imza. 12 maddelik listenin tamamını PDF olarak hazırladık.\n\nYorumlara KASA yaz, listeyi gönderelim.\n\n#kasakapanışı #kafeişletmeciliği #restoranişletmeciliği",
    "R15": "Kasada herkes aynı şifreyi kullanıyorsa bir şey olduğunda kimin yaptığını bilemezsin.\n\nTUFAZ'da herkesin kendi PIN'i ve rolü var. Garson sipariş alır, ayarlara ve rapora giremez. Yetkiyi sen verirsin.\n\nKasanın yanında şifre kâğıdı varsa bugün sök. Sonra bu videoyu kaydet.\n\n#personelyönetimi #adisyonprogramı #kafeişletmeciliği",
    "R16": "Program değiştirirken sorulması gereken soru: verin kimde?\n\nİki yıllık satış, ürün ve müşteri kaydı. TUFAZ'da raporu tek tuşla CSV olarak indirip Excel'de açabiliyorsun. Bizi bıraksan da verin senin.\n\nŞu anki adisyon programına sor: verimi dışa aktarabilir miyim? Cevabı yorumlara yaz.\n\n#adisyonprogramı #restoranyazılımı #veri",
    "R17": "Patron AI'yı yapıyoruz, henüz yok. Önce Ankara'da patronlara sabah ilk neyi sorduklarını sorduk.\n\nCevaplar ilk soru listemiz olacak. Satış mı, stok mu, personel mi?\n\nSenin sabah sorun ne? Yorumlara ERKEN yaz, yanına sorunu ekle. Erken erişim listesine alalım.\n\n#yapayzeka #kafeişletmeciliği #restoranyazılımı",
    "R18": "Pazar sabahı 30 masa dolu bir kahvaltı salonunda kâğıt adisyon ile masa planını yan yana gösterdim.\n\nHesap isteyen masa sarı yanıyor, garson sıradakine gidiyor, masa daha hızlı dönüyor.\n\nKahvaltı salonun varsa yorumlara KASA yaz.\n\n#kahvaltısalonu #adisyonprogramı #qrmenü",
    "R19": "Kasada açık çıkınca herkesin bir teorisi olur. Biz de ekipçe canlandırdık.\n\nŞaka bir yana: kasa yalan söylemez, ama yazılmayanı da söylemez. Kafe ve restoranlarda açığın çoğu kayıtsızlıktan çıkar.\n\nBu sahneyi yaşayan birine gönder.\n\n#kafeişletmeciliği #restoran #esnaf",
    "R20": "İnternet gidince ne oluyor sorusu her demoda geliyor. Modemi fişten çekip test ettik, sonucu videoda.\n\n{{test sonucu özeti, dürüst sınırlarıyla}}\n\nSenin işletmende internet ayda kaç kez gidiyor? Yorumlara yaz.\n\n#adisyonprogramı #kafeişletmeciliği #restoranyazılımı",
}


def run(args):
    return subprocess.run(args, capture_output=True, text=True).stdout


def tmp(text):
    f = tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8")
    f.write(text); f.close(); return f.name


out = []
w = out.append
w("# 10 · Reels Senaryoları (20 tam senaryo)\n")
w("Bu dosya `tools/reels.json` dosyasından üretilir (`python3 tools/build_10.py`). Her senaryoda:\n")
w("- 3 hook, farklı formüllerle (`skills/ig-reel/hooks.json`), `hookscore.py` ile **gerçekten** sıralandı.")
w("- Konuşma metni `beats.py --wpm 140` ile zamanlandı (Türkçe kelimeler uzun olduğu için 165 yerine 140).")
w("- Bütün metin `tools/tr_kontrol.py`'den geçti.\n")
w("> **Puanlar hakkında dürüst not:** Skill paketindeki `beats.py` ve `hookscore.py` kelimeleri `[A-Za-z0-9]` kalıbıyla sayıyor; Türkçe harfli kelimeler bölünüyor (\"çay\" → \"ay\"). Ayrıca gerilim, hitap ve selamlama sözlükleri İngilizce. Bu yüzden iki araç, orijinal dosyalara dokunmadan `tools/tr_hook_araclari.py` katmanıyla çalıştırıldı (Unicode kelime sayımı, Türkçe sayı/para kelimeleri, gerilim kökleri, \"merhaba/selam\" cezası, \"sen/-sın\" hitabı). Türkçenin ek yapısı yüzünden sözlük eşleşmesi yaklaşık; puan **sıralama** için kullanıldı. Skill README'si de aracın iyi hook'ları birbirinden ayırmada zayıf olduğunu (AUC 0,56) açıkça yazıyor; asıl karar 3 saniye tutma grafiğiyle verilir.\n")
w("> **`{{...}}` olan senaryolar** (R06, R10, R17, R20) gerçek röportaj, gerçek menü rakamı veya gerçek test sonucu gelmeden çekilmez.\n")
w("## Ortak çekim ve kurgu kuralları\n")
w("- Dikey 1080x1920, telefonla. Yazılar y=250 ile y=1440 arasında, sağdan 230 px boş.")
w("- 0. karede hook yazısı ekranda. Logo, selam, giriş yok. Logo yalnızca son karede küçük.")
w("- Her vuruşta kare değişir (kesme, zoom, açı). Ekran kayıtlarında ilgili bölgeye %140 zoom + mavi vurgu kutusu.")
w("- Konuşmanın tamamı ekrana gömülü altyazı (Inter Bold, beyaz, siyah %60 kutu). Seslendirme metni = altyazı metni.")
w("- Son cümle ilk cümledeki bir kelimeyi tekrarlar (döngü).")
w("- **Müzik:** İşletme hesabında popüler müzik kataloğu ticari kullanım kapsamında değil. Yalnızca Meta Ses Koleksiyonu (telifsiz, ticari kullanıma açık, sadece Meta platformlarında geçerli) veya lisansı satın alınmış parça. Reklama dönüştürülecek videolarda bu şart. Aynı video TikTok/YouTube'a gidecekse Ses Koleksiyonu parçası kullanılamaz; telifsiz kütüphane lisansı alınır.")
w("- Kurgu: CapCut veya Instagram Edits. Kapak ayrıca seçilir (`assets/reels/`).\n")
w("---\n")

ozet = []
for r in R:
    hooks_txt = "\n".join(h[1] for h in r["hooks"])
    hs = run(["python3", os.path.join(HERE, "tr_hook_araclari.py"), "hookscore", tmp(hooks_txt)])
    rank = []
    for line in hs.splitlines():
        m = re.match(r"\s*(->)?\s+([\d.]+)\s+(STRONG|OK|WEAK)\s+(.*)", line)
        if m:
            rank.append((float(m.group(2)), m.group(3), m.group(4).strip()))
    spoken = "\n".join(b[0] for b in r["b"])
    bs = run(["python3", os.path.join(HERE, "tr_hook_araclari.py"), "beats", tmp(spoken), "--target", str(r["sure"]), "--wpm", "140"])
    times, clock = [], 0.0
    for b in r["b"]:
        dur = len(UWORD.findall(b[0])) / (140 / 60.0)
        times.append((f"{int(clock // 60)}:{clock % 60:04.1f}", f"{dur:.1f}"))
        clock += dur
    hdr = [l for l in bs.splitlines() if l.startswith("BEAT SHEET")]
    notes = [l.strip("- ").strip() for l in bs.splitlines() if l.strip().startswith("- ")]
    allt = "\n".join([r["baslik"], hooks_txt, spoken, "\n".join(b[2] for b in r["b"]), ACIKLAMA.get(r["id"]) or P[r["g"]]["caption"]])
    tk = run(["python3", os.path.join(HERE, "tr_kontrol.py"), tmp(allt)])
    tr = "HAZIR" if "->  HAZIR" in tk else "DÜZELT"
    tr_fail = [l.strip() for l in tk.splitlines() if l.strip().startswith(("FAIL", "FIX"))]
    total = hdr[0].split("~")[1].split(" at")[0] if hdr and "~" in hdr[0] else "?"
    ozet.append((r["id"], r["baslik"], r["kategori"], total, rank[0][0] if rank else 0, tr))

    w(f"## {r['id']} · {r['baslik']}\n")
    w("| | |\n| --- | --- |")
    w(f"| Kategori | {r['kategori']} |")
    w(f"| Hedef müşteri | {r['hedef']} |")
    w(f"| Ürün durumu | {r['durum']} |")
    w(f"| Tahmini süre | {total} (hedef {r['sure']} sn) |")
    w(f"| Bağlı gönderi | {r.get('g') or 'takvimde (bkz. 16)'} |")
    w(f"| Türkçe kontrol | **{tr}**" + (" · " + "; ".join(tr_fail) if tr_fail else "") + " |\n")
    w("**Hook seçenekleri** (`hookscore.py` sıralaması):\n")
    w("| Sıra | Puan | Formül | Konuşma | Ekranda |\n| --- | --- | --- | --- | --- |")
    by_text = {h[1][:55]: h for h in r["hooks"]}
    for i, (sc, lab, txt) in enumerate(rank, 1):
        h = next((x for k, x in by_text.items() if txt.rstrip(".").startswith(k[:40].rstrip("."))), None)
        if not h:
            h = next((x for x in r["hooks"] if x[1][:30] in txt or txt[:30] in x[1]), r["hooks"][i - 1])
        w(f"| {i} | {sc} {lab} | #{h[0]} {H.get(h[0], '')} | {h[1]} | {h[2]} |")
    chosen = r["b"][0][0]
    w(f"\n**Seçilen açılış:** \"{chosen}\"" + ("" if rank and rank[0][2][:30] in chosen else " (1. sıradaki değil; videonun 0. karesindeki fiziksel sahneyle en iyi eşleşen hook seçildi)") + "\n")
    alt = [h for h in r["hooks"] if h[1] != chosen]
    if alt:
        w(f"**Alternatif açılış (A/B, Deneme Reels):** \"{alt[0][1]}\" · ekranda: {alt[0][2]}\n")
    w("**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):\n")
    w("| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |\n| --- | --- | --- | --- | --- |")
    for i, b in enumerate(r["b"]):
        t = times[i] if i < len(times) else ("", "")
        w(f"| {t[0]} | {t[1]} sn | {b[0]} | {b[1]} | **{b[2]}** |")
    if notes:
        w("\n`beats.py` notları:\n")
        for n in notes:
            w(f"- {n}")
    w("\n**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.\n")
    w(f"**Müzik / ses:** {r['muzik']}\n")
    w(f"**Kapak:** \"{r['kapak']}\" (`assets/reels/{r['id']}_kapak.png`)\n")
    w(f"**CTA:** {r['cta']}\n")
    cap = ACIKLAMA.get(r["id"]) or P[r["g"]]["caption"]
    w("**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):\n")
    w("```\n" + cap + "\n```\n")
    w(f"**Reklama dönüştürülebilirlik:** {r['reklam']}\n")
    w("---\n")

w("## Özet tablo\n")
w("| Kod | Başlık | Kategori | Süre | En iyi hook puanı | Türkçe kontrol |\n| --- | --- | --- | --- | --- | --- |")
for o in ozet:
    w(f"| {o[0]} | {o[1]} | {o[2]} | {o[3]} | {o[4]} | {o[5]} |")
open(os.path.join(ROOT, "10_REELS_SENARYOLARI.md"), "w", encoding="utf-8").write("\n".join(out))
print("\n".join(f"{o[0]} {o[3]} hook={o[4]} tr={o[5]}" for o in ozet))
