# 06 · Instagram Profil Tasarımı

`/ig-profile` becerisinin mantığıyla hazırlandı: profil bir vitrin değil, tek bir Reels'ten gelen kişinin **3 saniyede** "burada bana göre bir şey var mı" diye karar verdiği ekrandır.

Görsel önizleme: `assets/profil_onizleme.html` (tarayıcıda açın, telefon genişliğinde).

## 1. Kullanıcı adı

Müsaitlik bu ortamdan kontrol edilemedi (Instagram oturum istiyor). Sırayla deneyin:

| Sıra | Kullanıcı adı | Söylenebilirlik | Not |
| --- | --- | --- | --- |
| 1 | **@tufazpos** | "tufaz pos" | Öneri. Web alan adı ve diğer platformlarla aynı olmalı |
| 2 | @tufaz.pos | "tufaz nokta pos" | Nokta sesli söylenince karışır |
| 3 | @tufaz.tr | "tufaz nokta te re" | Yurt dışına açılırsa sınırlar |
| 4 | @tufazapp | "tufaz app" | POS kelimesi aranıyor, app aranmıyor |
| 5 | @tufaz | "tufaz" | Alınmışsa marka tescili ile talep edilebilir |

Alt çizgi ve rakam kullanılmaz (`rubric.json`: "No stacked underscores or numbers standing in for letters").

## 2. Görünen ad (ad alanı, 30 karakter)

Instagram araması bu alanı eşleştirir. Üç seçenek (karakter sayıları ölçüldü):

1. **`TUFAZ POS · Adisyon ve Kasa`** (27) · öneri
2. `TUFAZ | Kafe Adisyon Programı` (29) · "kafe adisyon programı" aramasını hedefler
3. `TUFAZ POS | Ankara Adisyon` (26) · Ankara reklam dönemi için

## 3. Hesap türü ve kategori

- Profesyonel hesap → **İşletme** (Creator değil).
- Kategori: "Yazılım" (uygulamadaki listede yoksa "Bilgisayar Şirketi"). Profilde gösterilsin.
- Facebook Sayfası ve Meta Business portföyü bağlı (reklam ve WhatsApp'a tıklama reklamı için zorunlu).

## 4. Profil fotoğrafı

- **Monogram** (`assets/logos/tufaz_profil_1080.png`): Gece Laciverti zeminde beyaz "T", alt kenarı fiş tırtığı.
- Daire içinde ~40 px'te bile okunur (%62 doluluk).
- Kurucu yüzü profil fotoğrafında değil; Reels'lerde ve sabitlenmiş tanıtım videosunda. Bir yazılım markası için logo doğru tercih, kişisel marka değiliz.
- Gerçek TUFAZ logosu geldiğinde aynı kurallarla değiştirilir.

## 5. Biyografi

Ana öneri (bkz. 07, seçenek 13, 96 karakter):

```
15 dakikalık demo, kendi menünle.
Masa aç, QR'dan sipariş ver, kârı gör.
WhatsApp'tan KASA yaz ↓
```

## 6. Bağlantı

Skill kuralı: bir kapı, menü değil. **Tek bağlantı** ile başlanır:

```
https://wa.me/90{{WHATSAPP_NUMARASI}}?text=Merhaba%2C%20kasa%20kontrol%C3%BC%20i%C3%A7in%20yaz%C4%B1yorum
```

Açıldığında hazır mesaj: "Merhaba, kasa kontrolü için yazıyorum". Mesajın içeriği, WhatsApp'ta hangi bağlantıdan gelindiğini ayırt etmeyi sağlar (bio'dan gelen herkes bu cümleyle yazar).

Web sitesi (fiyat sayfası) hazır olunca **ikinci** bağlantı olarak eklenir: `{{web sitesi}}/fiyat`. İkiden fazla bağlantı eklenmez.

## 7. İletişim seçenekleri

| Buton | Değer | Not |
| --- | --- | --- |
| WhatsApp | {{WhatsApp Business numarası}} | İşletme hesabında "WhatsApp" butonu |
| E-posta | {{destek@ alan adı}} | Kontrol edilen bir adres |
| Telefon | {{numara}} | Yalnızca gerçekten açılacaksa |
| Adres | Ankara (ilçe) | Ofis varsa; yoksa yalnızca şehir |
| Mesaj butonu | Açık | Hazır yanıtlar ayarlı (bkz. 15) |

**Instagram gelen kutusu hazır sorular** (Business ayarlarında "Sık sorulan sorular"):

1. "Fiyat ne kadar?"
2. "Demo nasıl oluyor?"
3. "İnternet kesilince ne oluyor?"
4. "Eski programımdan geçebilir miyim?"

## 8. Öne çıkan hikâyeler

Brief'teki 9 kategori değerlendirildi. Skill kuralı 4-6 öne çıkan, alıcının sorduğu sorulara göre adlandırılmış.

| Brief kategorisi | Karar | Profildeki ad | Neden |
| --- | --- | --- | --- |
| TUFAZ | Al | **Biz kimiz** | Kurucu ve hikâye. Yeni markada en çok bakılan |
| Özellikler | Al | **Nasıl çalışır** | Alıcının sorusu "ne yapıyor" değil "nasıl" |
| Paketler | Al | **Fiyat** | Açık fiyat stratejisinin vitrini |
| Demo | Al | **Demo** | Kapı |
| S.S.S. | Al | **Sorular** | İtirazlar |
| Patron AI | Al, etiketli | **Yapım günlüğü** | GELİŞTİRMEDE olduğunu dürüstçe gösterir |
| Entegrasyon | **Şimdilik alma** | — | Aktif entegrasyon yok; boş veya "yakında" dolu bir öne çıkan güven kaybettirir |
| Destek | **Şimdilik alma** | — | Müşteri yokken "Sorular" ile birleşik |
| İşletmeler | **Şimdilik alma** | (sonra **Sahadan**) | İlk izinli müşteri hikâyesiyle açılır |

Sıra (soldan sağa): **Demo · Fiyat · Nasıl çalışır · Sorular · Biz kimiz · Yapım günlüğü**

Kapaklar: `assets/highlights/` (lacivert zemin, çizgi ikon, mono etiket). Her öne çıkanın içeriği 12'de.

## 9. Sabitlenecek üç gönderi

Skill kuralı: üç yuva, üç farklı iş.

| Yuva | İş | Gönderi (bkz. 08) |
| --- | --- | --- |
| 1 | Teklifin en net açıklaması | **G01** · Carousel "TUFAZ 6 ekranda" |
| 2 | En iyi kanıt / en çok kaydedilecek öğretici | **G04** · Carousel "Kasadan kaçan 7 kalem" |
| 3 | Kişiye giriş | **G02** · Reels "Neden bir adisyon sistemi daha?" (kurucu kameraya) |

İlk gerçek müşteri hikâyesi geldiğinde (izinli) 2. yuvaya geçer.

## 10. İlk 9 ve 12 gönderinin görünümü

Izgarada en yeni gönderi sol üstte. Sabitlenen üçü en üst satırı alır, geri kalan dokuz gönderi yeniden eskiye sıralanır. Kapaklar **dama tahtası** gibi lacivert ve kâğıt dönüşümlü tasarlandı; uzaktan bakınca ızgara bir düzen olarak okunur.

```
 SABİT      SABİT      SABİT
┌─────────┬─────────┬─────────┐
│ G01     │ G04     │ G02     │  1. satır
│ GECE    │ KÂĞIT   │ GECE    │
│ 6 ekran │ 7 kalem │ Kurucu  │
├─────────┼─────────┼─────────┤
│ G12     │ G11     │ G10     │  2. satır (en yeni)
│ KÂĞIT   │ GECE    │ KÂĞIT   │
│ Demo    │ Fiyat   │ Ses?    │
├─────────┼─────────┼─────────┤
│ G09     │ G08     │ G07     │  3. satır
│ GECE    │ KÂĞIT   │ NEON    │
│ AI 1.gün│ Mutfak  │ Okey    │
├─────────┼─────────┼─────────┤
│ G06     │ G05     │ G03     │  4. satır (en eski)
│ KÂĞIT   │ GECE    │ KÂĞIT   │
│ Fire    │ QR      │ Kapanış │
└─────────┴─────────┴─────────┘
```

Her kapakta en fazla 4 kelime; küçük boyutta hesabın ne hakkında olduğu tek bakışta anlaşılır.

## 11. `/ig-profile` puanı (öngörü)

`skills/ig-profile/rubric.json` ile, yukarıdaki kurulum tamamlandığında beklenen puan. Hesap henüz yok, bu bir **öngörüdür.**

```
PROFİL PUANI (öngörü, açılış günü)   74/100
PROFİL PUANI (öngörü, 3. hafta)      88/100

  ad alanı             11/12  arama kelimesi + marka; "kafe" kelimesi yok
  bio ilk satır        10/12  kime ve ne değişiyor net; "adisyon" kelimesi ad alanında
  bio gövde             7/8   tek teklif (demo), cümle
  sabit üç              8/10  üç ayrı iş; gerçek kanıt yok (müşteri yok)
  bağlantı              7/8   tek kapı, bio ile aynı hedef
  öne çıkanlar          7/8   6 adet, alıcı soruları; "Sahadan" eksik
  ızgara okunurluğu     7/8   4 kelimelik kapaklar, dama düzeni
  fotoğraf              5/6   monogram; kişisel marka olmadığı için logo doğru
  kullanıcı adı         6/6   söylenebilir
  kategori, iletişim    6/6   işletme hesabı, WhatsApp butonu
  son etkinlik          0→10  açılışta 0; haftada 3+ paylaşım ve yorumlara yanıtla 10
  hikâye varlığı        0→6   açılışta 0; her gün hikâye ile 6
```

Eksik 12 puan bir yeniden yazımla kapanmaz: gerçek müşteri kanıtı, "Sahadan" öne çıkanı ve ad alanına segment kelimesi. Bunlar ancak sahada çalışan işletmeyle gelir.

## 12. Açılış kontrol listesi

- [ ] Kullanıcı adı alındı (@tufazpos)
- [ ] İşletme hesabı, kategori, Facebook Sayfası, Meta Business portföyü bağlandı
- [ ] İki adımlı doğrulama açık, en az iki yönetici
- [ ] Profil fotoğrafı, ad alanı, bio, WhatsApp bağlantısı
- [ ] WhatsApp Business: işletme profili, karşılama mesajı, hazır yanıtlar (bkz. 15)
- [ ] Gelen kutusu hazır soruları
- [ ] Ayarlar > Gizlilik: "Herkese açık fotoğraf ve videoların arama motoru sonuçlarında görünmesine izin ver" **açık**
- [ ] 12 gönderi hazır, ilk 3'ü (G01, G04, G02) aynı gün paylaşılıp sabitlendi
- [ ] 6 öne çıkan hikâye dolduruldu
- [ ] KASA anahtar kelimesiyle otomatik DM (Instagram'ın kendi aracı veya onaylı iş ortağı) ayarlandı
- [ ] Kapanış Kontrol Listesi PDF'i hazır
