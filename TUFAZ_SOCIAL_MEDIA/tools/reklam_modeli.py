#!/usr/bin/env python3
"""TUFAZ Meta reklam bütçe modeli. Bütün girdiler VARSAYIMDIR; ilk 7 günün gerçek verisiyle değiştirilir.

python3 reklam_modeli.py            # markdown tabloları basar
python3 reklam_modeli.py --mesaj 45 --fiyat 1500   # kendi rakamlarınla
"""
import argparse

SENARYO = {
    #            mesaj başı TL, nitelikli oran, nitelikli->demo, demo->satış
    # Konuşmadan satışa toplam dönüşüm: İyimser %4,5 · Orta %2 · Kötümser %0,54
    "İyimser":  (40, 0.30, 0.50, 0.30),
    "Orta":     (75, 0.25, 0.40, 0.20),
    "Kötümser": (150, 0.15, 0.30, 0.12),
}
BUTCE = [  # toplam TL, gün
    (5000, 14),
    (10000, 21),
    (20000, 30),
    (30000, 30),
]


def tl(x):
    return f"₺{x:,.0f}".replace(",", ".")


def model(butce, mesaj, nit, demo, satis):
    konusma = butce / mesaj
    nitelikli = konusma * nit
    demolar = nitelikli * demo
    satislar = demolar * satis
    return konusma, nitelikli, demolar, satislar


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fiyat", type=float, default=1500, help="aylık abonelik, KDV hariç")
    ap.add_argument("--marj", type=float, default=0.80, help="brüt marj")
    ap.add_argument("--churn", type=float, default=0.04, help="aylık kayıp oranı")
    ap.add_argument("--mesaj", type=float, help="tek senaryo: mesaj başı maliyet")
    a = ap.parse_args()

    aylik_katki = a.fiyat * a.marj
    ltv = aylik_katki / a.churn
    print(f"Varsayım: aylık fiyat {tl(a.fiyat)} (KDV hariç), brüt marj %{a.marj*100:.0f}, aylık kayıp %{a.churn*100:.0f}")
    print(f"Müşteri başına aylık katkı {tl(aylik_katki)} · ömür boyu katkı (LTV) {tl(ltv)} · 6 ayda geri dönüş için en fazla CAC {tl(aylik_katki*6)} · 12 ayda {tl(aylik_katki*12)}\n")

    senaryolar = SENARYO if not a.mesaj else {"Özel": (a.mesaj,) + SENARYO["Orta"][1:]}
    for butce, gun in BUTCE:
        print(f"\n#### {tl(butce)} · {gun} gün · günlük {tl(butce/gun)}\n")
        print("| Senaryo | Mesaj başı | Konuşma | Nitelikli aday | Nitelikli aday başı | Demo | Haftalık demo | Demo başı | Satış | CAC | Başabaş (ay) |")
        print("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |")
        for ad, (m, n, d, s) in senaryolar.items():
            k, q, dm, st = model(butce, m, n, d, s)
            cac = butce / st if st else float("inf")
            basabas = cac / aylik_katki
            print(f"| {ad} | {tl(m)} | {k:.0f} | {q:.0f} | {tl(butce/q)} | {dm:.1f} | {dm/(gun/7):.1f} | {tl(butce/dm)} | {st:.1f} | {tl(cac)} | {basabas:.1f} |")

    print("\n#### Fiyat duyarlılığı (Orta senaryo, CAC sabit)\n")
    m, n, d, s = SENARYO["Orta"]
    cac = m / (n * d * s)
    print(f"Orta senaryoda CAC ≈ {tl(cac)} (bütçeden bağımsız, oranlar sabitken).\n")
    print("| Aylık fiyat | Aylık katkı | CAC'yi geri ödeme süresi |")
    print("| --- | --- | --- |")
    for f in (1200, 1500, 2000, 2500):
        katki = f * a.marj
        print(f"| {tl(f)} | {tl(katki)} | {cac/katki:.1f} ay |")


if __name__ == "__main__":
    main()
