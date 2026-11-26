#!/usr/bin/env python3
"""skills/ig-reel/beats.py ve hookscore.py için Türkçe uyarlama katmanı.

Neden var: iki araç da kelimeleri r"[A-Za-z0-9$%'’-]+" ile sayıyor. Türkçe
harfler (ç, ğ, ı, İ, ö, ş, ü) bu kalıba girmediği için "müdavime" kelimesi
"m" + "davime", "çay" kelimesi "ay" olarak sayılıyor; süre ve puanlar kayıyor.
Ayrıca gerilim, hitap, selamlama sözlükleri yalnızca İngilizce.

Bu dosya orijinal araçlara DOKUNMAZ. Modülleri içe aktarır, sözlükleri ve
kelime kalıbını Türkçeyle genişletir, sonra aracın kendi main() fonksiyonunu
çalıştırır. Hesap mantığı birebir aynı kalır.

Kullanım:
  python3 tr_hook_araclari.py beats senaryo.txt --target 30 --wpm 140
  python3 tr_hook_araclari.py hookscore hooks.txt
"""
import importlib.util, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SKILL = os.path.join(os.path.dirname(os.path.dirname(HERE)), "skills", "ig-reel")

UWORD = re.compile(r"[\wçğıöşüÇĞİÖŞÜâîû$%₺'’-]+", re.UNICODE)
TR_CAPS = r"[A-ZÇĞİÖŞÜ][a-zçğıöşüâ]{2,}"

TR_SAYI = {"iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz", "on", "yirmi", "otuz", "kırk",
           "elli", "altmış", "yetmiş", "seksen", "doksan", "yüz", "bin", "milyon", "yarım", "çeyrek",
           "dakika", "saniye", "saat", "gün", "hafta", "kat"}
TR_PARA = {"lira", "tl", "kuruş", "para", "ciro", "kâr", "kar", "maaş", "kira", "fiyat", "maliyet", "zam", "kasa", "kasada", "hesap", "fiş"}
TR_GERILIM_KOK = ("kayıp", "kayb", "kaçır", "kaçan", "açık", "eksik", "hata", "yanlış", "asla", "hiç", "kimse",
                  "değil", "yok", "dur", "bırak", "zarar", "ceza", "fire", "çöp", "boşa", "gizli", "gerçek",
                  "ama", "yerine", "sadece", "bile", "hâlâ", "artık", "yalan", "hırsız", "bozuk", "çök", "ödemeden",
                  "tutmuyor", "tutmaz", "unut", "olmaz", "çalışmaz", "neden", "risk", "son", "yeter", "sorun")
TR_ZAYIF_ACILIS = ["merhaba", "selam", "selamlar", "arkadaşlar", "bugün", "şimdi", "evet", "bu videoda",
                   "size", "biliyor musunuz", "herkese", "hoş geldiniz", "aslında"]
TR_EMIR = {"bak", "dur", "bırak", "kaydet", "gönder", "yaz", "izle", "dene", "sor", "say", "sök", "al", "çek", "kontrol", "unutma", "yap"}
TR_STOP = {"ve", "bir", "bu", "da", "de", "ki", "mi", "mı", "ne", "çok", "için", "ile", "gibi", "ama", "o", "şu",
           "ben", "sen", "biz", "siz", "her", "en", "daha", "var", "yok", "değil", "sonra", "önce"}


def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(SKILL, name + ".py"))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def patch_beats(m):
    m.WORD_RE = UWORD
    m.CONCRETE_RE = re.compile(r"₺\s?\d|\$\s?\d|\b\d[\d,.]*\b|(?<!^)\b" + TR_CAPS + r"\b|\b(?:" + "|".join(sorted(TR_SAYI)) + r")\b", re.MULTILINE)
    caps = sorted({w.capitalize() for w in TR_SAYI} | {"İ" + w[1:] for w in TR_SAYI if w.startswith("i")})
    base = m.CONCRETE_RE.pattern
    m.CONCRETE_RE = re.compile(base + r"|\b(?:" + "|".join(caps) + r")\b", re.MULTILINE)
    m.STOPWORDS = set(m.STOPWORDS) | TR_STOP


def patch_hookscore(m):
    m.WORD_RE = UWORD
    m.PROPER_RE = re.compile(r"(?<!^)\b" + TR_CAPS + r"\b")
    m.SPOKEN_NUMBERS = set(m.SPOKEN_NUMBERS) | TR_SAYI
    m.MONEY_WORDS = set(m.MONEY_WORDS) | TR_PARA
    m.WEAK_OPENERS = list(m.WEAK_OPENERS) + TR_ZAYIF_ACILIS
    m.IMPERATIVES = set(m.IMPERATIVES) | TR_EMIR
    m.DEALBREAKERS = list(m.DEALBREAKERS) + [
        (re.compile(r"(?i)^\s*(?:merhaba|selam|selamlar|herkese merhaba)"), "Selamlama. Akışa kimse selam almaya gelmedi."),
        (re.compile(r"(?i)\b(?:bu videoda|size göstereceğim|anlatacağım)\b"), "Video önsözü. Videonun asıl başladığı cümleden başla."),
        (re.compile(r"(?i)^\s*(?:kaydırmayı bırak|dur kaydırma)"), "'Kaydırmayı bırak' demek dikkati hak etmediğini kanıtlar."),
    ]

    class Gerilim(set):
        def __contains__(self, x):
            return set.__contains__(self, x) or any(x.startswith(k) for k in TR_GERILIM_KOK)
    m.STAKES = Gerilim(m.STAKES)

    orig_address = m.check_address

    def check_address(text):
        low = text.lower().replace("İ", "i").replace("I", "ı")
        w = [x.lower() for x in m.words(text)]
        if re.search(r"\b(sen|senin|sana|seni|siz|sizin|size|sizi)\b", low) or any(re.search(r"(sın|sin|sun|sün|sınız|siniz|sunuz|sünüz|san|sen)$", x) for x in w if len(x) > 4):
            return 100.0, "izleyiciye hitap ediyor"
        if w and w[0] in m.IMPERATIVES:
            return 90.0, f"emir kipiyle açılış (\"{w[0]}\")"
        if re.search(r"\b(ben|benim|bana|biz|bizim|bize)\b", low) or any(re.search(r"(dım|dim|dum|düm|tım|tim|tum|tüm|dık|dik|duk|dük|tık|tik|tuk|tük|yorum|yoruz)$", x) for x in w):
            return 70.0, "birinci tekil/çoğul, izleyici adlandırılmamış"
        return orig_address(text)
    m.check_address = check_address


def main():
    if len(sys.argv) < 3 or sys.argv[1] not in ("beats", "hookscore"):
        print(__doc__); sys.exit(1)
    tool = sys.argv[1]
    m = load(tool)
    (patch_beats if tool == "beats" else patch_hookscore)(m)
    sys.argv = [tool + ".py"] + sys.argv[2:]
    m.main()


if __name__ == "__main__":
    main()
