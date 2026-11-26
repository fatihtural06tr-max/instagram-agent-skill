# 07 · Biyografi Alternatifleri

## Sınırlar

- Biyografi: **150 karakter** (satır sonları dahil). Ad alanı: **30 karakter.** Bağlantı: en fazla **5.** Bu sınırlar Instagram'ın yardım sayfası oturum istediği için resmi sayfadan okunamadı; yaygın kabul gören ve skill paketinin `rubric.json` dosyasında da kullanılan değerlerdir. Hesap açılırken uygulamadaki karakter sayacıyla doğrulanmalı.
- Karakter sayıları elle değil, Python ile ölçüldü. Hepsi `tools/tr_kontrol.py --tur bio` kontrolünden **HAZIR** olarak geçti (klişe yok, yasaklı iddia yok, geliştirmedeki özellikler etiketli).

## 15 seçenek

`↵` satır sonu demektir.

| # | Tür | Biyografi | Kar. |
| --- | --- | --- | --- |
| 1 | Kurumsal | Kafe, çay bahçesi ve restoranlar için adisyon, mutfak, stok ve kasa yönetimi. ↵ Ankara merkezli. Açık fiyat, Türkçe destek. | 121 |
| 2 | Kurumsal | Yeme-içme işletmeleri için kasa ve adisyon sistemi. ↵ Masa, QR menü, mutfak ekranı, stok ve rapor tek ekranda. ↵ Ankara | 115 |
| 3 | Satış odaklı | Kasandaki açığı gösteren adisyon sistemi. ↵ 15 dakikalık demo, senin menünle. ↵ 👇 WhatsApp'tan yaz | 94 |
| 4 | Satış odaklı | Ay sonunda "para nereye gitti" diye sorma. ↵ Adisyon, stok, fire ve kâr tek ekranda. ↵ Demo için WhatsApp ↓ | 103 |
| 5 | Yapay zekâ odaklı | Kasanı Türkçe konuşarak yönet. ↵ Patron AI ve Bas-Konuş sesli sipariş geliştiriyoruz, erken erişim açık. ↵ Şimdi: adisyon, QR, stok. | 128 |
| 6 | Yapay zekâ odaklı | Sabah telefonuna tek cümle: dün kasada ne oldu. ↵ Patron AI yapım günlüğü burada. Erken erişim listesi ↓ | 102 |
| 7 | Kısa ve vurucu | Kasandan kaçanı gösteren sistem. ↵ Ankara · Açık fiyat · Türkçe destek | 68 |
| 8 | Kısa ve vurucu | Sen misafire bak. Kasayı TUFAZ tutar. ↵ Kafe · Çay bahçesi · Okey salonu | 70 |
| 9 | Güven odaklı | Fiyatımızı yazarız. Verin senindir, istediğinde dışa aktarırsın. ↵ Kurucusu telefonu açan adisyon sistemi. Ankara | 111 |
| 10 | Güven odaklı | Yeni bir firmayız, saklamıyoruz. ↵ Demoyu kurucumuz kendisi yapıyor. ↵ Kafe ve çay bahçeleri için adisyon ve kasa. | 110 |
| 11 | İşletme sahibine | Kafen, çay bahçen ya da okey salonun var, kasa her akşam tutmuyor mu? ↵ Adisyon, stok ve kâr tek ekranda. | 103 |
| 12 | İşletme sahibine | Patron, bu hesap senin için. ↵ Kasa kapanışı, fire, ikram ve kâr üzerine haftada 3 video. ↵ Demo ↓ | 94 |
| 13 | Demo odaklı | 15 dakikalık demo, kendi menünle. ↵ Masa aç, QR'dan sipariş ver, kârı gör. ↵ WhatsApp'tan KASA yaz ↓ | 96 |
| 14 | Demo odaklı | Kafe ve çay bahçeleri için adisyon sistemi. ↵ Ankara'da yerinde demo, kendi menünle. ↵ Randevu ↓ | 92 |
| 15 | Demo odaklı | Yorumlara KASA yaz, kapanış kontrol listesini gönderelim. ↵ Adisyon · QR · Stok · Kâr ↵ Ankara | 90 |

## Değerlendirme

Her kriter 1-5. **Dönüşüm** ağırlığı 2 kat (asıl hedef demo ve WhatsApp). Toplam en fazla 30.

| # | Açıklık | Güven | Farklılaşma | Dönüşüm (x2) | Arama kelimesi | Toplam | Not |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 5 | 4 | 2 | 2 (4) | 5 | 20 | Doğru ama sıradan, çağrı yok |
| 2 | 5 | 3 | 1 | 2 (4) | 5 | 18 | Rakip gibi okunuyor |
| 3 | 4 | 3 | 4 | 5 (10) | 3 | 24 | Net kapı, ama "açık" belirsiz kalabilir |
| 4 | 5 | 3 | 4 | 4 (8) | 4 | 24 | Esnaf cümlesi, iyi |
| 5 | 3 | 4 | 5 | 3 (6) | 3 | 21 | Bugünü ve geleceği dürüst ayırıyor ama kalabalık |
| 6 | 3 | 3 | 5 | 3 (6) | 1 | 18 | Ürün bugün olmayan şeyi öne koyuyor |
| 7 | 4 | 4 | 5 | 2 (4) | 2 | 19 | Slogan güçlü, kapı yok |
| 8 | 4 | 3 | 4 | 2 (4) | 3 | 18 | Sıcak ama satış yok |
| 9 | 4 | 5 | 5 | 3 (6) | 3 | 23 | En güçlü güven bio'su |
| 10 | 4 | 5 | 4 | 3 (6) | 4 | 23 | Dürüst, küçüklüğü yakınlığa çeviriyor |
| 11 | 5 | 3 | 4 | 3 (6) | 5 | 23 | Segment listesi arama için iyi |
| 12 | 4 | 3 | 3 | 4 (8) | 2 | 20 | "Haftada 3 video" sözünü tutmak şart |
| 13 | 5 | 4 | 4 | 5 (10) | 3 | **26** | Demonun ne olduğunu anlatıyor, tek çağrı |
| 14 | 5 | 4 | 3 | 4 (8) | 5 | 25 | Yerellik + arama kelimesi |
| 15 | 4 | 3 | 3 | 4 (8) | 3 | 21 | Anahtar kelime iyi ama bio'da kalabalık |

## En iyi üç ve gerekçe

### 1. Seçenek 13 (26 puan) · ANA ÖNERİ

```
15 dakikalık demo, kendi menünle.
Masa aç, QR'dan sipariş ver, kârı gör.
WhatsApp'tan KASA yaz ↓
```

- Biyografi, profile tek bir Reels'ten gelen kişiye "burada ne olacak" sorusunu cevaplıyor: **somut bir demo.**
- "Kendi menünle" rakiplerin genel demosundan ayırıyor.
- Üç fiil (aç, ver, gör) prototipte gerçekten çalışan üç akış. Söz tutulabilir.
- Tek çağrı, tek anahtar kelime (KASA), alttaki bağlantıyla aynı hedef (WhatsApp).
- Zayıf yanı: "adisyon" kelimesi yok; bu yüzden ad alanına konur (bkz. 06).

### 2. Seçenek 14 (25 puan) · Yerel reklam dönemi için

```
Kafe ve çay bahçeleri için adisyon sistemi.
Ankara'da yerinde demo, kendi menünle.
Randevu ↓
```

Ankara reklamları dönerken: arama kelimesi + yer + yüz yüze demo. Saha ekibi demo yapabiliyorsa bu sürüm daha güçlü.

### 3. Seçenek 9 (23 puan) · Güven testi için

```
Fiyatımızı yazarız. Verin senindir, istediğinde dışa aktarırsın.
Kurucusu telefonu açan adisyon sistemi. Ankara
```

Rakiplerin hiçbirinin söylemediği iki şey (açık fiyat ve veri sahipliği). **Ön koşul:** fiyat gerçekten web sitesinde yazılı olmalı ve kurucu gerçekten telefonu açmalı. İkisi de doğru değilse kullanılmaz.

## Test planı

Biyografi değişikliği A/B testine uygun değil (aynı anda iki sürüm yayınlanamaz). Dönüşümlü kullanılır:

- Hafta 1-4: Seçenek 13
- Hafta 5-8: Seçenek 14 (Ankara reklamlarıyla aynı döneme denk getirilir)
- Hafta 9-12: Kazanan + Seçenek 9 denemesi

Ölçüt: **profil ziyareti başına bağlantı tıklaması** (Instagram içgörüleri). Her dönemde en az 300 profil ziyareti birikmeden karar verilmez.
