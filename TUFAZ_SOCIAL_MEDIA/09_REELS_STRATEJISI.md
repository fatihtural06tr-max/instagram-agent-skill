# 09 · Reels Stratejisi

## 1. Reels'in görevi

Instagram'da takipçi olmayanlara düzenli ulaşan tek format Reels (skill: `/ig-plan`). TUFAZ için Reels'in üç işi var:

1. **Erişim:** Ankara'daki kafe ve çay bahçesi sahibine, bizi hiç duymamışken ulaşmak.
2. **Güven:** Kurucunun yüzü ve gerçek ekran.
3. **Konuşma:** Yorum ve gönderim; oradan WhatsApp.

## 2. Seriler

Her Reels bir seriye ait. Seri, izleyicinin "bunun devamı var" demesini ve kapak düzeninin tutarlı kalmasını sağlar.

| Seri | Kapsül rengi | Ne anlatır | Sıklık | Ana metrik |
| --- | --- | --- | --- | --- |
| **KASA KAPANIŞI** | Kehribar | Kayıp, açık, kapanış rutini | Haftada 1 | Erişim başına gönderim |
| **EKRANDA** | Mavi | Ürünün gerçek ekranı, tek akış | Haftada 1 | Profil ziyareti, KASA yorumu |
| **YAPIM GÜNLÜĞÜ** | Mavi | Patron AI, Bas-Konuş, TUFAZ Play'in yapılışı | 2 haftada 1 | ERKEN yorumu |
| **PATRON SORUYOR** | Beyaz | Yorumlardan ve DM'den gelen sorular (formül #16) | 2 haftada 1 | Kaydetme |
| **SAHADAN** | Yeşil | Ankara'da gerçek işletme ziyareti (izinli) | Müşteri geldikçe | Takip, gönderim |

## 3. Format oranı ve sıklık

- Haftada **3 Reels** (`/ig-plan` kuralı: haftada 4-5 gönderi, en az 3'ü Reels), 1-2 carousel, her gün hikâye.
- Süre: 18-35 saniye (Instagram rehberi 15-60 sn öneriyor; senaryolarımız `beats.py` ile 18-28 sn çıktı).
- **Deneme Reels:** Açıldığı anda her hafta 1 Reels'in alternatif hook'u deneme olarak yayınlanır; kazanan ana akışa alınır.

## 4. Hook seçimi

20 senaryonun 60 hook'u `hooks.json`'daki 26 formülün 18'inden seçildi ve Türkçe uyarlama katmanıyla puanlandı. Dağılım (`reels.json`'dan sayıldı):

| Formül | Kullanım | Neden TUFAZ'a uyuyor |
| --- | --- | --- |
| #1 Cost Confession | 9 | Kasanın dili para; "Kasada 340 lira eksik" |
| #3 Nobody Tells You | 6 | Kafe açanlar, kapanış |
| #22 Contrarian Flip | 5 | "Defter kötü değil, yetersiz" |
| #12 The Objection | 5 | "Defter yeter", "Salon gürültülü" |
| #16 The Verbatim Question | 5 | Demo ve DM'de gelen sorular |
| #18 Cold Open Demo | 4 | Ekran gösterimleri |
| #13 Before And After | 4 | Kâğıt adisyon → ekran |
| #21 Mid-Sentence Start | 4 | Sahne ortasından açılış |
| #14 The Callout, #2 Negative Command, #10 If This Then Watch | 3'er | Segment çağırma, alışkanlık bırakma |
| #20 Permission, #11 Numbered | 2'şer | — |
| #5, #19, #9, #24, #6 | 1'er | — |

**Kural:** Aynı hafta iki Reels aynı formülle açılmaz (`/ig-repurpose` kuralı: aynı şekil "içerik fabrikası" gibi okunur).

## 5. Çekim düzeni

- **Toplu çekim günü:** Haftada 1 gün, 2 saat, bir işletmede (izinli) veya ofiste. 3-4 Reels.
- **Ekipman:** Telefon, yaka mikrofonu, küçük ışık, tripod. Bu kadar.
- **Ekran kaydı:** Tablet/bilgisayar ekranı doğrudan kaydedilir, telefonla çekilmez (yansıma olmasın). Demo verisi kullanılır, gerçek müşteri verisi asla.
- **İzin:** Garson, müşteri veya işletme görünecekse yazılı izin formu (`assets/templates/` altına eklenecek, hukukçu onayıyla).

## 6. Müzik ve ses: ticari kullanım hakları

- İşletme hesabında Instagram'ın popüler müzik kataloğu ticari kullanım için lisanslı değil. **Meta Ses Koleksiyonu** telifsiz ve ticari kullanıma (reklam dahil) açık, ama yalnızca Meta platformlarında geçerli.
- Aynı video TikTok, YouTube veya web sitesine gidecekse: lisansı satın alınmış telifsiz kütüphane (ör. Epidemic Sound, Artlist gibi) veya kendi kaydımız.
- **Trend ses kullanılmaz** (skill kuralı: kullanılamayan bir trend sesin etrafında senaryo yazılmaz). TUFAZ'ın sesi kurucunun sesi ve mekân sesi: çay kaşığı, termal yazıcı, kasa çekmecesi. Bu sesler marka imzasıdır.

## 7. Yayın sonrası 60 dakika

- İlk 1 saatte gelen her yoruma yanıt (`/ig-reply` triyaj: KEYWORD, LEAD, SUBSTANCE, QUESTION, SUPPORT, NOISE).
- KASA yazan herkese anahtar kelime DM'i (otomatik, Instagram'ın kendi aracı veya onaylı iş ortağıyla).
- 30'dan fazla kişinin sorduğu soru → **Reels ile yanıt** (yorum, yeni videoya çıkartma olarak eklenir).

## 8. Durdur / devam kuralı

`18_KPI_VE_PERFORMANS.md`'deki kurala bağlı. Özetle: 3 saniye tutma oranı hesabın medyanının altındaysa hook sorunu; görüntülenme var takip yoksa profil sorunu (`/ig-audit`).

---

## 9. 50 Reels fikri

İlk 20'si `10_REELS_SENARYOLARI.md`'de tam senaryo. Kalan 30 fikir, ilk 30 günün performansına göre senaryolaştırılacak.

`Durum` sütunu: P = ürün ekranı PİLOT, G = GELİŞTİRMEDE (yalnızca yapım günlüğü dili), E = eğitim (ürün iddiası yok).

| # | Fikir | Kategori | Hook formülü | Hedef | Durum |
| --- | --- | --- | --- | --- | --- |
| 1 | Neden bir adisyon programı daha? (R01) | Güven | #22 | Herkes | E |
| 2 | Kasa neden tutmuyor? 4 neden (R02) | Kâr kaybı | #1 | Kafe | E/P |
| 3 | El kaldırmaya son: QR'dan hesap iste (R03) | Ekran | #18 | Çay bahçesi | P |
| 4 | Okey salonunda masa saatini kim tutuyor? (R04) | Eğlence | #1 | Okey salonu | G |
| 5 | Çay ocağa, tost mutfağa (R05) | Sipariş karmaşası | #18 | Kahvaltı | P |
| 6 | Garsona sesle sipariş ister misin? (R06) | Sesli sipariş | #16 | Kafe | G |
| 7 | 15 dakika, kendi menünle (R07) | Satış | #20 | Karar aşaması | P |
| 8 | Ödemeden kalkan masa (R08) | Kâr kaybı | #21 | Kahvaltı | P |
| 9 | "Defter yeter" (R09) | İtiraz | #12 | Çay bahçesi | E |
| 10 | Çok satan ≠ kâr (R10) | Eğitim | #1 | Kafe | P |
| 11 | Salı boş, cumartesi eksik: vardiya (R11) | İpucu | #1 | Kafe | P |
| 12 | Menüde 65, kasada 55 (R12) | Kâr kaybı | #1 | Kafe, pastane | P |
| 13 | Kafe açarken kimse kapanışı anlatmıyor (R13) | Yeni işletme | #3 | Açılış | E |
| 14 | Kapanış rutini 5 adım (R14) | Eğitim | #11 | Herkes | E |
| 15 | 5 garsona aynı şifre (R15) | Garson hatası | #2 | Kafe | P |
| 16 | 2 yıllık verin kimde? (R16) | Farklılaşma | #16 | Rakip kullanan | P |
| 17 | Sabah 9'da ilk neyi soruyorsun? (R17) | Yapay zekâ | #16 | Kafe | G |
| 18 | Pazar 10:30, 30 masa (R18) | Öncesi / sonrası | #13 | Kahvaltı | P |
| 19 | Kasada açık çıkınca herkesin teorisi (R19) | Mizah | #21 | Herkes | E |
| 20 | Modemi fişten çektik (R20) | İtiraz | #18 | Herkes | **Test şart** |
| 21 | İkram kimin yetkisinde? | Personel | #7 | Kafe | E |
| 22 | Garson "2 çay" dedi, mutfağa 3 gitti | Sipariş hatası | #1 | Kafe | E |
| 23 | Bir latte sana kaça mal oluyor? (reçete yapım günlüğü) | Stok/reçete | #3 | Kafe | G |
| 24 | Fire yazmayan işletme ay sonunda ne görür? | Stok | #21 | Pastane | E |
| 25 | Kâğıt menü bastırmanın yıllık maliyeti | QR | #1 | Kafe | E/P |
| 26 | 12 maddelik kapanış listesi, madde madde | Eğitim | #9 | Herkes | E |
| 27 | Hesap bölme kavgası (hesabı nasıl ayırıyoruz) | Mizah/ekran | #21 | Kafe | **Doğrula: hesap bölme var mı** |
| 28 | Kasiyer değişiminde kasa devri | İpucu | #10 | Restoran | E |
| 29 | "Programı personel kullanamaz" itirazı: 10 dakikalık eğitim | İtiraz | #12 | Çay bahçesi | P |
| 30 | Bir garsonun ilk 10 dakikası TUFAZ'da | Ekran | #18 | Kafe | P |
| 31 | Kahvaltıda serpme porsiyon maliyeti | Kâr kaybı | #3 | Kahvaltı | E |
| 32 | Çay bahçesinde günde kaç çay? Tahmin vs kayıt | Kâr kaybı | #16 | Çay bahçesi | P |
| 33 | Turnuva gecesi okey salonu kapanışı | Eğlence | #21 | Okey salonu | G |
| 34 | Bas-Konuş ilk test: gürültülü salonda | Sesli sipariş | #6 | Kafe | G (çalışan prototip şart) |
| 35 | Patron AI'nın ilk cümlesi | Yapay zekâ | #24 | Kafe | G (çalışan prototip şart) |
| 36 | Zam sonrası menü fiyatı tek tuşla | Ekran | #5 | Kafe | P |
| 37 | Hangi saat dolu? 4 haftalık grafik okuma | Eğitim | #11 | Kahvaltı | P |
| 38 | Müdavimi tanımak: puan ve müşteri kaydı | Ekran | #14 | Kafe | P |
| 39 | Eski programdan geçiş: menü nasıl taşınır | Satış | #12 | Rakip kullanan | P **Doğrula: içe aktarım** |
| 40 | Açık fiyat: neden yazıyoruz (G11'in Reels'i) | Güven | #22 | Karar aşaması | — |
| 41 | Kime uygun değiliz | Güven | #20 | Karar aşaması | — |
| 42 | Destek hattını canlı arıyoruz (yanıt süresi) | Güven | #6 | Herkes | **Ölçülmüş süre şart** |
| 43 | Sürüm notu: bu hafta ne düzelttik | Güven | #24 | Mevcut müşteri | P |
| 44 | Garson çağır butonuna 1 günde kaç basıldı (pilot verisi) | Kanıt | #6 | Çay bahçesi | **Pilot verisi şart** |
| 45 | Ankara'da bir sabah: 3 işletme, 3 kapanış hikâyesi | Sahadan | #25 | Herkes | **İzin şart** |
| 46 | "En pahalı program" ile "en ucuz program" | Farklılaşma | #22 | Karar aşaması | E |
| 47 | Kafe ekipmancısıyla ortak: açılış kontrol listesi | Collab | #9 | Açılış | E |
| 48 | Mali müşavirle ortak: kapanış raporunu muhasebeci nasıl okur | Collab | #8 | Herkes | E |
| 49 | Yorumdan gelen soru → Reels yanıt | Soru | #16 | Değişken | — |
| 50 | İlk pilot işletmenin 30. günü | Sahadan / kanıt | #6 | Herkes | **Gerçek müşteri ve izin şart** |

## 10. Reklama dönüşecek ilk 5

Organikte erişim başına gönderimi ve 3 saniye tutması hesap medyanının üstünde olanlar reklama alınır (bkz. 13). Ön tahmin:

1. **R02** Kasa neden tutmuyor (soğuk kitle)
2. **R18** Pazar 10:30 (kahvaltı salonu, hafta sonu öncesi)
3. **R03** El kaldırmaya son (çay bahçesi, sezon öncesi)
4. **R07** 15 dakika, kendi menünle (sıcak kitle, WhatsApp'a tıklama)
5. **R16** 2 yıllık verin kimde? (rakip kullanan kitle, rakip adı anılmadan)
