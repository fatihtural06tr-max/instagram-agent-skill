#!/usr/bin/env python3
"""TUFAZ Türkçe metin kontrolü.

skills/ig-human ve skills/ig-caption araçlarının Türkçe tamamlayıcısıdır.
Orijinal araçlara dokunmaz. Yerelde çalışır, hiçbir şey yüklemez.

Kullanım:
  python3 tr_kontrol.py metin.txt                 # genel kontrol
  python3 tr_kontrol.py metin.txt --tur caption   # ilk 125 karakter + hashtag + tek çağrı
  python3 tr_kontrol.py metin.txt --tur bio       # 150 karakter sınırı
  python3 tr_kontrol.py metin.txt -o temiz.txt    # görünmez karakter ve tipografi temizliği
  python3 tr_kontrol.py --bolum dosya.md          # '### ' başlıklarına göre ayırıp her bölümü ayrı kontrol eder
"""
import argparse, json, os, re, statistics, sys

HERE = os.path.dirname(os.path.abspath(__file__))
LEX = json.load(open(os.path.join(HERE, "tr_slop.json"), encoding="utf-8"))
_f = lambda x: x.replace("ı", "i")
LEX["klise"] = [[_f(k), v] for k, v in LEX["klise"]]
for _k in ("yasak_iddia", "durum_etiketi_gereken", "durum_etiketleri", "sayi_kelimeleri", "cagri_kaliplari"):
    LEX[_k] = [_f(x) for x in LEX[_k]]

INVISIBLE = re.compile("[​‌‍⁠﻿­     \U000E0000-\U000E007F]")
TYPO = [("—", ", "), ("–", "-"), ("“", '"'), ("”", '"'), ("‘", "'"), ("’", "'"), ("…", "...")]


def tr_lower(s):
    # Eşleştirme için katlanmış biçim: Türkçe küçük harf, sonra ı -> i (AI, BIO gibi Latin kısaltmalar kaçmasın)
    return s.replace("I", "ı").replace("İ", "i").lower().replace("ı", "i")


def clean(text):
    n_inv = len(INVISIBLE.findall(text))
    text = INVISIBLE.sub(lambda m: " " if m.group() in "   " else "", text)
    n_typo = 0
    for a, b in TYPO:
        n_typo += text.count(a)
        text = text.replace(a, b)
    text = re.sub(r" ,", ",", text)
    text = re.sub(r",\s*,", ",", text)
    text = re.sub(r"[ \t]{2,}", " ", text)
    return text, n_inv, n_typo


def sentences(text):
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+|\n+", text) if len(s.strip().split()) >= 2]


def check(text, tur):
    out, fails = [], 0
    low = tr_lower(text)
    words = re.findall(r"\w+", text, re.UNICODE)
    nw = max(len(words), 1)

    _, n_inv, n_typo = clean(text)
    status = "PASS" if (n_inv + n_typo) == 0 else "FIX "
    out.append(f"{status}  TİPOGRAFİ       {n_inv} görünmez karakter, {n_typo} uzun tire/kıvrık tırnak/üç nokta karakteri")
    if status != "PASS":
        fails += 1

    hits = [k for k, _ in LEX["klise"] if k in low]
    out.append(("PASS" if not hits else "FAIL") + f"  KLİŞE           {len(hits)} kalıp" + (": " + ", ".join(hits) if hits else ""))
    fails += bool(hits)

    yasak = [k for k in LEX["yasak_iddia"] if re.search(r"(?<!\w)" + re.escape(k) + r"(?!\w)", low)]
    out.append(("PASS" if not yasak else "FAIL") + f"  YASAK İDDİA     {len(yasak)}" + (": " + ", ".join(yasak) if yasak else ""))
    fails += bool(yasak)

    etiketsiz = []
    for line in low.splitlines():
        for k in LEX["durum_etiketi_gereken"]:
            if k in line and not any(e in line for e in LEX["durum_etiketleri"]):
                etiketsiz.append(k)
    etiketsiz = sorted(set(etiketsiz))
    out.append(("PASS" if not etiketsiz else "FAIL") + f"  DURUM ETİKETİ   " + ("tüm geliştirmedeki özellikler etiketli" if not etiketsiz else "etiketsiz: " + ", ".join(etiketsiz) + " (bkz. 21_URUN_DOGRULAMA_MATRISI.md)"))
    fails += bool(etiketsiz)

    somut = len(re.findall(r"\d", text)) and len(re.findall(r"\d+[.,]?\d*", text))
    somut += text.count("₺") + sum(1 for w in words if tr_lower(w) in LEX["sayi_kelimeleri"])
    per100 = somut * 100 / nw
    st = "PASS" if per100 >= 3 else "WARN"
    out.append(f"{st}  SOMUTLUK        {somut} somut işaret, 100 kelimede {per100:.1f} (hedef 3+)")

    ph = re.findall(r"\{\{[^}]+\}\}", text)
    out.append(("PASS" if not ph else "TODO") + f"  YER TUTUCU      {len(ph)}" + (": " + ", ".join(sorted(set(ph))) if ph else ""))

    lens = [len(s.split()) for s in sentences(text)]
    if len(lens) >= 4:
        cv = statistics.pstdev(lens) / max(statistics.mean(lens), 1)
        out.append(("PASS" if cv >= 0.35 else "WARN") + f"  RİTİM           cümle uzunluğu değişkenliği {cv:.2f} (0.35 altı makine gibi düz)")

    if tur in ("caption", "genel"):
        tags = re.findall(r"#\w+", text, re.UNICODE)
        if tur == "caption" or tags:
            st = "PASS" if len(tags) <= 5 else "FAIL"
            out.append(f"{st}  HASHTAG         {len(tags)} (sınır 5, Aralık 2025)")
            fails += st == "FAIL"
        asks = sum(low.count(k) for k in LEX["cagri_kaliplari"])
        if tur == "caption":
            st = "PASS" if 1 <= asks <= 2 else "WARN"
            out.append(f"{st}  ÇAĞRI           {asks} çağrı kalıbı (hedef tek bir istek)")
            first = text.strip().split("\n")[0]
            out.append(("PASS" if len(first) <= 125 else "WARN") + f"  İLK SATIR       {len(first)} karakter (akışta ~125 görünür)")
    if tur == "bio":
        n = len(text.strip())
        st = "PASS" if n <= 150 else "FAIL"
        out.append(f"{st}  BIO UZUNLUĞU    {n}/150")
        fails += st == "FAIL"

    verdict = "HAZIR" if fails == 0 else "DÜZELT"
    return out, verdict


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("dosya")
    ap.add_argument("--tur", default="genel", choices=["genel", "caption", "bio", "script", "dm"])
    ap.add_argument("-o", "--cikti")
    ap.add_argument("--bolum", action="store_true", help="### başlıklarına göre böl")
    a = ap.parse_args()
    text = open(a.dosya, encoding="utf-8").read()
    if a.cikti:
        t, ni, nt = clean(text)
        open(a.cikti, "w", encoding="utf-8").write(t)
        print(f"temizlendi: {ni} görünmez, {nt} tipografi -> {a.cikti}")
        return
    parts = [("tümü", text)]
    if a.bolum:
        chunks = re.split(r"^### ", text, flags=re.M)
        parts = [(c.split("\n", 1)[0][:60], c) for c in chunks[1:]] or parts
    toplam = {"HAZIR": 0, "DÜZELT": 0}
    for name, body in parts:
        lines, v = check(body, a.tur)
        toplam[v] += 1
        print(f"\n== {name}  ->  {v}")
        for l in lines:
            print("   " + l)
    print(f"\nÖZET: {toplam['HAZIR']} hazır, {toplam['DÜZELT']} düzeltilecek, toplam {len(parts)}")


if __name__ == "__main__":
    main()
