# 12 · Hikâye (Story) Stratejisi

`/ig-story` kuralı: Hikâyeleri yalnızca takipçiler görür. Görevi erişim değil **derinlik**: takip eden işletme sahibinin "bunlardan alınır" demesi ve bir dokunuşla konuşmaya geçmesi.

## 1. Günlük akış (3-5 kare)

```
1  AÇILIŞ   bugün olan bir şey, yüz veya el ile (kafede kurulum, ofiste kod, sahada demo)
2-3 İÇERİK   asıl konu: ipucu, ekran, hata, rakam
4  İSTEK    tek çıkartma: anket, soru kutusu, test veya bağlantı
5  KAPANIŞ  cevap, sonuç veya yarının habercisi
```

- İstek **4. karede**, 7. karede değil (izleyen sayısı her dokunuşta düşer).
- İlk karede yüz veya el. Düz renkli zemin üstüne yazı geçilir.
- Yazı orta bantta (1080x1920'de y=250 ile y=1600 arası).
- "Sen" diye tek kişiye konuşulur.
- Kendi feed gönderimizi yorumsuz paylaşmak yok; paylaşılacaksa "yorumlarda şu konuşuldu" notuyla.

## 2. Haftalık ritim

| Gün | Tema | İstek çıkartması | Amaç |
| --- | --- | --- | --- |
| Pazartesi | **Haftanın rakamı** (fire, ikram, açık hakkında soru) | Anket | Etkileşim, sıcak kitle |
| Salı | **Ekranda** (tek özellik, 15 sn ekran kaydı) | Test (quiz) | Ürün eğitimi |
| Çarşamba | **Patron soruyor** (gelen soruya cevap) | Soru kutusu | Kelime toplama |
| Perşembe | **Yapım günlüğü** (Patron AI, Bas-Konuş, Play) | Anket / ERKEN bağlantısı | Erken erişim |
| Cuma | **Hafta sonuna hazırlık** (kahvaltı, çay bahçesi) | Bağlantı (WhatsApp) | Demo talebi |
| Cumartesi | **Sahadan** (izinli işletme ziyareti) veya dinlenme | — | Güven |
| Pazar | Yok veya tek kare | — | — |

Satış hikâyesi kuralı (`/ig-story`): **3 kare bağlam, 1 kare teklif, 1 kare kanıt.** Haftada en fazla bir gün (cuma).

## 3. Çıkartmalar ve TUFAZ'daki işleri

| Çıkartma | İşi | TUFAZ örneği |
| --- | --- | --- |
| Anket | En ucuz dokunuş | "Bu ay kasada açık çıktı mı?" Evet / Hayır |
| Soru kutusu | İşletme sahibinin **kendi kelimelerini** toplamak | "Kullandığın programda seni en çok ne kızdırıyor?" |
| Test (quiz) | Yanlış bildikleri şeyi öğretmek | "Fire hangisi değildir? A) Yanan tost B) İkram çay C) Dökülen süt" |
| Kaydırıcı | Hafif, eğlence | "Bugün kapanış ne kadar sürdü?" |
| Bağlantı | Bio dışındaki tek tıklanabilir yüzey | WhatsApp hazır mesajlı bağlantı |
| Geri sayım | Gerçek bir tarih | Canlı demo yayını, sezon açılışı |
| Sıra sende (Add yours) | Ara sıra erişim | "Kafenin en çok satan ürünü?" |

**Soru kutusu cevapları altın değerinde:** Her cevap birebir `drafts/soru_kutusu.md`'ye yazılır ve formül #16 ile Reels hook'una dönüşür.

## 4. DM hunisi (dürüst sürüm)

Hikâye bir sorunu adlandırır → anket veya soru kutusu "bu benim" dedirtir → **cevap veren herkese** kişisel bir yanıt yazılır (bkz. 15). Önce onlar hareket eder, sonra biz yazarız. Anket cevaplayana toplu, otomatik satış mesajı gönderilmez.

## 5. Örnek gün

```
HİKÂYE · Pazartesi · 5 kare

1  [kurucu, kafede, telefon kamerası]   "Dün bir kafede kapanışa kaldım. Kasada 180 lira fark vardı."
                                          (yalnızca gerçekse; değilse "Dün bir kafeyle kapanışı konuştuk.")
2  [fiş fotoğrafı, rakamlar bulanık]    "Fark 3 yerden çıktı: ikram, fire, kart/nakit."
3  [kurucu]                             "Üçü de yazılmadığı için görünmüyordu."
4  [anket]                              "Bu ay sende kasa açığı çıktı mı?"  Evet / Hayır
5  [yazı + el]                          "Yarın: kapanışta 4 dakikada yapılacak kontrol."

Sonra: "Evet" diyen herkese tek tek yaz (15'teki 'Anket: Evet' şablonu).
```

## 6. Öne çıkan hikâyeler: içerik planı

Kapaklar `assets/highlights/`. Sıra: Demo · Fiyat · Nasıl çalışır · Sorular · Biz kimiz · Yapım günlüğü.

| Öne çıkan | Kareler (sırayla) |
| --- | --- |
| **Demo** | 1) "15 dakika, kendi menünle" 2) Menü fotoğrafını WhatsApp'tan gönder 3) Demoda ne yapıyoruz (masa, QR, mutfak, kâr) 4) Ankara'da yerinde de 5) WhatsApp bağlantı çıkartması |
| **Fiyat** | 1) Ayda {{fiyat}} TL 2) Neler dahil 3) Henüz olmayanlar (e-belge, platform entegrasyonu henüz yok, planlıyoruz) 4) Kurulum ve taahhüt 5) Kime uygun değiliz 6) Bağlantı |
| **Nasıl çalışır** | G01'in 6 ekranı tek tek, her biri 1 kare + 1 kısa ekran kaydı |
| **Sorular** | İnternet kesilince? (test sonucu gelince) · Personel alışır mı? · Verim ne olur? · Hangi donanım? {{doğrula}} · e-Adisyon var mı? (dürüst cevap) · Eski programdan geçiş? |
| **Biz kimiz** | Kurucu kameraya (G02'nin kısaltılmışı) · Ankara · Neden yapıyoruz · Telefonu kim açıyor |
| **Yapım günlüğü** | Patron AI 1. bölüm · Bas-Konuş garson röportajları · TUFAZ Play anketi · Her biri "henüz yok" etiketiyle |

Eklenecekler (koşullu): **Sahadan** (ilk izinli müşteri), **Destek** (ilk müşteriler gelince), **Entegrasyon** (ilk aktif entegrasyon).

---

## 7. 50 hikâye fikri

| # | Kategori | Fikir | Çıkartma |
| --- | --- | --- | --- |
| 1 | Ürün tanıtımı | Masa planında renklerin anlamı (boş, dolu, hesap bekliyor) | Test |
| 2 | Ürün tanıtımı | QR'dan garson çağırma, 10 sn ekran kaydı | — |
| 3 | Ürün tanıtımı | Bir sipariş iki yazıcıdan | Anket: "Kaç yazıcın var?" |
| 4 | Ürün tanıtımı | Fire kaydı nasıl girilir | — |
| 5 | Ürün tanıtımı | Rapordan CSV indirme | Anket: "Programın verini veriyor mu?" |
| 6 | Ürün tanıtımı | Personel PIN ve rol | — |
| 7 | Anket | "Bu ay kasada açık çıktı mı?" | Anket |
| 8 | Anket | "Kapanışı kim yapıyor: sen mi, personel mi?" | Anket |
| 9 | Anket | "Defter mi, program mı?" | Anket |
| 10 | Anket | "Garsona sesle sipariş: evet / hayır" (Bas-Konuş araştırması) | Anket |
| 11 | Anket | "Sabah ilk baktığın: ciro mu, stok mu?" (Patron AI araştırması) | Anket |
| 12 | Anket | "Okey salonunda masa saati: defter / kafa / program" | Anket |
| 13 | Soru-cevap | "Programında seni en çok ne kızdırıyor?" | Soru kutusu |
| 14 | Soru-cevap | "Kasa sistemine dair her şeyi sor" (haftalık) | Soru kutusu |
| 15 | Soru-cevap | Gelen sorulardan 3'üne cevap (kurucu kameraya) | — |
| 16 | Soru-cevap | "Kafe açacaksan en büyük korkun ne?" | Soru kutusu |
| 17 | İşletme problemi | Ödemeden kalkan masa hikâyesi (izinli, isimsiz) | Anket: "Sende oldu mu?" |
| 18 | İşletme problemi | Zam sonrası eski fiyat | Test |
| 19 | İşletme problemi | Yoğun saatte yanlış giden tabak | Kaydırıcı: "Haftada kaç kez?" |
| 20 | İşletme problemi | Kart/nakit karışması | Anket |
| 21 | İşletme problemi | Personel değişiminde şifre | — |
| 22 | Günlük ipucu | "Kapanıştan 10 dk önce fireyi yaz" | — |
| 23 | Günlük ipucu | "İkramı fiyatı 0 olarak yaz" | — |
| 24 | Günlük ipucu | "Menüdeki en kârsız 3 ürünü bul" | Soru kutusu: "Seninki hangisi?" |
| 25 | Günlük ipucu | "Vardiyayı 4 haftalık grafikle kur" | — |
| 26 | Günlük ipucu | "QR standını yansımayan malzemeden seç" | — |
| 27 | Günlük ipucu | "Kasanın yanındaki şifre kâğıdını kaldır" | Test |
| 28 | Günlük ipucu | "Pazartesi sabahı tek rakam: geçen haftanın firesi" | — |
| 29 | Demo çağrısı | "Bu hafta 3 demo yuvası var" (yalnızca gerçek takvimse) | Bağlantı |
| 30 | Demo çağrısı | "Menünün fotoğrafını at, demoda o menü olsun" | Bağlantı |
| 31 | Demo çağrısı | Demo kaydından 15 sn (izinli) | Bağlantı |
| 32 | Demo çağrısı | "Ankara'daysan yerinde gösterelim" | Bağlantı |
| 33 | Yeni özellik | Sürüm notu: bu hafta eklenen/düzeltilen (gerçek) | — |
| 34 | Yeni özellik | Kalem silme kaydı geldiğinde (GELİŞTİRMEDE → CANLI olunca) | Test |
| 35 | Yeni özellik | Reçete modülü ilk ekran (CANLI olunca) | — |
| 36 | Yapım günlüğü | Patron AI: "Bu hafta hangi soruyu öğrettik" | Anket |
| 37 | Yapım günlüğü | Bas-Konuş: gürültülü salonda ilk test (çalışan prototip olunca) | Kaydırıcı |
| 38 | Yapım günlüğü | Kodlama masası, gece mesaisi (ekip yüzü) | — |
| 39 | Entegrasyon | İlk aktif entegrasyon duyurusu (gerçekleşince, iş ortağı onayıyla) | — |
| 40 | Entegrasyon | "Hangi entegrasyonu en çok istiyorsun?" | Anket (4 seçenek: e-Adisyon, Yemeksepeti, Getir, yazarkasa POS) |
| 41 | Entegrasyon | "Entegrasyon anlaşması, geliştirme, aktif: farkı ne?" | Test |
| 42 | Fiyatlandırma | "Ayda {{fiyat}}. Günde {{fiyat/30}}." | — |
| 43 | Fiyatlandırma | "Eklenti ücreti yok mu? Yok." ({{paket yapısı kararıyla}}) | — |
| 44 | Fiyatlandırma | "Kurulum dahil mi?" cevabı | Soru kutusu |
| 45 | Fiyatlandırma | "Kime uygun değiliz" | — |
| 46 | Kullanım gösterimi | Garsonun ilk 10 dakikası (C08'in hikâye hâli) | Test |
| 47 | Kullanım gösterimi | Kapanış ekranı, adım adım | — |
| 48 | Kullanım gösterimi | Haftalık raporu 30 saniyede okumak | — |
| 49 | Güven | Destek hattına gelen bir soru ve çözüm süresi (gerçek) | — |
| 50 | Güven | Kurucu: "Bu hafta neyi yanlış yaptık" | Soru kutusu |

## 8. Ölçüm

- Kare başına ileri dokunma oranı (yüksekse kare sıkıcı).
- Çıkış oranı (hikâyeden tamamen çıkma).
- Çıkartma yanıtı / izleyen.
- **Hikâyeden başlayan DM sayısı** (ana metrik).
- Bağlantı tıklaması.

Haftalık tablo: `18_KPI_VE_PERFORMANS.md`.
