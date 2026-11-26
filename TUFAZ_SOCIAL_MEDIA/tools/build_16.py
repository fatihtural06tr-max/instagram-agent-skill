#!/usr/bin/env python3
"""16_30_GUNLUK_ICERIK_TAKVIMI.csv üretir. Başlangıç tarihini değiştirmek için: python3 build_16.py 2027-01-04"""
import csv, datetime, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
P = {p["id"]: p for p in json.load(open(os.path.join(HERE, "posts.json"), encoding="utf-8"))["posts"]}
R = {r["id"]: r for r in json.load(open(os.path.join(HERE, "reels.json"), encoding="utf-8"))["reels"]}
start = datetime.date.fromisoformat(sys.argv[1] if len(sys.argv) > 1 else "2026-12-07")
GUN = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]
HIKAYE = {0: "Haftanın rakamı (anket)", 1: "Ekranda (test)", 2: "Patron soruyor (soru kutusu)", 3: "Yapım günlüğü (anket / ERKEN)", 4: "Hafta sonuna hazırlık (WhatsApp bağlantısı)", 5: "Sahadan veya dinlenme", 6: "Yok"}

# gün sırası -> (kod, saat) listesi
PLAN = {
    1: [("G01", "09:30"), ("G04", "12:00"), ("G02", "15:30")],
    3: [("G03", "15:30")],
    5: [("G05", "15:30")],
    8: [("G06", "09:30")],
    10: [("G07", "23:30")],
    11: [("G09", "09:30")],
    12: [("G08", "15:30")],
    15: [("G10", "15:30")],
    17: [("G11", "09:30")],
    18: [("G12", "23:30")],
    19: [("R18", "15:30")],
    22: [("C17", "09:30")],
    23: [("R09", "15:30")],
    25: [("R14", "23:30")],
    26: [("R08", "15:30")],
    29: [("C09", "09:30")],
    30: [("R12", "15:30")],
}
EKSTRA = {
    "C17": ("Carousel", "Kasa açığını 3 dakikada hesapla", "Herkes", "Değer satışı: kendi açığını hesaplatmak", "1", "KÂĞIT · boş fiş son sayfada", "Yorumlara KASA yaz", "Erişim başına kaydetme, KASA yorumu"),
    "C09": ("Carousel", "İkram için 5 kural", "Kafe, restoran", "Eğitim + gönderim", "2", "GECE · fiş satırı", "Ortağına gönder", "Erişim başına gönderim"),
}
KOSUL = {"G10": "Gerçek garson röportajı (izinli) şart", "G11": "Fiyat kararı şart", "G12": "Gerçek demo ekran kaydı", "G07": "Okey salonunda izinli çekim", "G02": "Kurucu çekimi"}

rows = []
for i in range(30):
    d = start + datetime.timedelta(days=i)
    n = i + 1
    hik = HIKAYE[d.weekday()]
    items = PLAN.get(n, [])
    if not items:
        tur = "Hikâye" if d.weekday() != 6 else "Dinlenme + haftalık plan (/ig-plan) ve denetim"
        rows.append([d.isoformat(), GUN[d.weekday()], n, tur, hik if d.weekday() != 6 else "Haftalık rapor (18) ve gelecek haftanın planı", "—", "Takipçiler" if d.weekday() != 6 else "—",
                     "Derinlik, DM başlatma" if d.weekday() != 6 else "Ölçüm", "", "12 §2 haftalık ritim" if d.weekday() != 6 else "", "Bkz. 12", "Akşam 20:30-22:00 hikâye", "Çıkartma yanıtı", "Hikâyeden başlayan DM", hik, ""])
        continue
    for kod, saat in items:
        if kod in P:
            p = P[kod]
            tur = "Carousel" if p["format"] == "carousel" else "Reels"
            konu, hedef, amac, is_, tasarim, cta = p["baslik"], p["hedef"], p["amac"], p["is"], f"{p['zemin'].upper()} · {p['seri']}", p["cta"]
            acik = p["caption"].split("\n")[0]
            kpi = "Erişim başına kaydetme ve gönderim" if tur == "Carousel" else "3 sn tutma, ortalama izlenme, erişim başına gönderim"
        elif kod in R:
            r = R[kod]
            tur, konu, hedef, amac, is_ = "Reels", r["baslik"], r["hedef"], r["kategori"], ""
            tasarim, cta = f"Kapak: {r['kapak']}", r["cta"]
            acik = "Bkz. 10_REELS_SENARYOLARI.md → " + kod
            kpi = "3 sn tutma, ortalama izlenme, erişim başına gönderim"
        else:
            tur, konu, hedef, amac, is_, tasarim, cta, kpi = EKSTRA[kod]
            acik = "Bkz. 11_CAROUSEL_ICERIKLERI.md → " + kod
        rows.append([d.isoformat(), GUN[d.weekday()], n, tur, konu, kod, hedef, amac, is_, tasarim, acik, saat, cta, kpi, hik, KOSUL.get(kod, "")])

head = ["Tarih", "Gün", "Gün no", "İçerik türü", "Konu", "Kod", "Hedef müşteri", "İçerik amacı", "JTBD işi (04 §1.4)", "Tasarım", "Açıklama (ilk satır / kaynak)", "Paylaşım saati", "CTA", "Ölçülecek KPI", "Günün hikâyesi", "Yayın koşulu"]
out = os.path.join(ROOT, "16_30_GUNLUK_ICERIK_TAKVIMI.csv")
with open(out, "w", encoding="utf-8-sig", newline="") as f:
    w = csv.writer(f)
    w.writerow(head)
    w.writerows(rows)
print(out, len(rows), "satır; başlangıç", start)
