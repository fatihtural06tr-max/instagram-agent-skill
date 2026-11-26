# 11 · Carousel İçerikleri (20)

`/ig-carousel` kuralları: 6-10 sayfa; kapak 6 kelimeyi geçmez; 2. sayfa ikinci kapak gibi tek başına durur; her sayfada tek fikir (başlık 3-7 kelime, gövde en fazla 25 kelime); sondan bir önceki sayfa ekran görüntüsü alınacak **özet fişi**; son sayfa **tek** eylem; her sayfada sayfa numarası ve `@tufazpos`; kapağa alt metin.

Tasarım şablonları `05_MARKA_KIMLIGI.md` §11. Kapak lacivert (GECE) veya kâğıt (KÂĞIT) dönüşümlü. Dosyalar `node tools/render_assets.js` ile basılır; 08'deki 5 carousel'in tüm sayfaları `assets/carousels/` altında hazır.

Açıklamalar `/ig-caption` Job B kuralıyla yazılır (carousel'de açıklama da iş görür): ilk satır hook, gövdede arama ifadesi, tek istek, 3-5 etiket. Her biri yayından önce `caption.py` ve `tools/tr_kontrol.py`'den geçirilir.

## Liste

| # | Başlık | Hedef | Durum | İstek |
| --- | --- | --- | --- | --- |
| C01 | Kasan 6 ekranda (**G01**) | Herkes | PİLOT ekranlar | Yorum: KASA |
| C02 | Kasadan kaçan 7 kalem (**G04**) | Kafe, restoran | Eğitim | Kaydet |
| C03 | Çöpe gideni yaz (**G06**) | Pastane, kafe | Eğitim + PİLOT | Kaydet |
| C04 | Patron AI'yı yapıyoruz (**G09**) | Kafe, restoran | GELİŞTİRMEDE | Yorum: ERKEN |
| C05 | Fiyatımızı yazıyoruz (**G11**) | Karar aşaması | — | WhatsApp: KASA |
| C06 | Açılış listesinin kasa sayfası | Yeni işletme | Eğitim | Gönder |
| C07 | Bir latte kaça mal oluyor? | Kafe | Eğitim (reçete GELİŞTİRMEDE) | Kaydet |
| C08 | Garsonun ilk 10 dakikası | Kafe, çay bahçesi | PİLOT | Yorum |
| C09 | İkram için 5 kural | Kafe, restoran | Eğitim | Gönder |
| C10 | Çay bahçesi sezonuna 6 hazırlık | Çay bahçesi | Eğitim | Kaydet |
| C11 | Okey salonunda kapanış | Okey salonu | GELİŞTİRMEDE (araştırma sonucu) | Yorum: ERKEN |
| C12 | QR menüde 6 hata | Kafe | Eğitim + PİLOT | Kaydet |
| C13 | Yoğunluk grafiği nasıl okunur | Kahvaltı, kafe | PİLOT | Kaydet |
| C14 | Program değiştirmeden 8 soru | Rakip kullanan | Eğitim | Kaydet |
| C15 | Pazar sabahı masa devri | Kahvaltı | Eğitim + PİLOT | Gönder |
| C16 | Zam yaparken 5 adım | Kafe, pastane | Eğitim + PİLOT | Kaydet |
| C17 | Kasa açığını 3 dakikada hesapla | Herkes | Eğitim | Yorum: KASA |
| C18 | Garsonlar sesle siparişe ne dedi | Kafe | GELİŞTİRMEDE | Yorum |
| C19 | Menünü 4 kutuya ayır | Kafe, restoran | Eğitim | Kaydet |
| C20 | Kapanış kontrol listesi, 12 madde | Herkes | Eğitim | Kaydet |

C01-C05'in sayfa sayfa metni, görsel düzeni ve açıklaması `08_ILK_12_GONDERI.md`'de. Aşağıda C06-C20.

---

## C06 · Açılış listesinin kasa sayfası

Zemin: KÂĞIT · Seri: KAFE AÇARKEN · 8 sayfa

| # | Başlık | Metin | Görsel |
| --- | --- | --- | --- |
| 1 | Açılış listesinin kasa sayfası | Makineyi aldın, menü hazır. Kasa? | Kâğıt zemin, kontrol kutucuklu liste, ilk 3 kutu işaretli, kasa kutusu boş |
| 2 | İlk gece kasa tutmazsa | Nedenini bilmek için kurulumu açılıştan önce yapmak gerekir. | Tek büyük cümle |
| 3 | 1 · Her ürünün maliyeti | Fiyatı değil, maliyeti yaz. Kâr hesabı buradan başlar. | Fiş satırı: Latte ₺{{fiyat}} / maliyet ₺{{maliyet}} |
| 4 | 2 · Kim neye dokunur | Kasa, indirim, ikram, iptal. Her biri için tek yetkili. | 4 satırlık yetki tablosu |
| 5 | 3 · Ödeme tipleri | Nakit, kart, yemek kartı. Hangisi kabul, kim sayar. | 3 ikon |
| 6 | 4 · Kapanış sorumlusu ve saati | Kapanış kimdeyse imza onda. | Saat ikonu 23:30 |
| 7 | Özet fiş | Maliyet ✓ · Yetki ✓ · Ödeme tipi ✓ · Kapanış ✓ · TOPLAM: açılışa hazır | Lacivert zeminde fiş kartı |
| 8 | Açılış yapacak birini tanıyorsan | Bu listeyi ona gönder. | Gönder ikonu büyük |

**Açıklama ilk satırı:** "Kafe açarken makine, menü ve dekor konuşuluyor; kasa son haftaya kalıyor." · **Etiketler:** #kafeaçmak #yeniişletme #kafeişletmeciliği

## C07 · Bir latte kaça mal oluyor?

Zemin: GECE · Seri: KAYIP KAÇAK · 9 sayfa

| # | Başlık | Metin | Görsel |
| --- | --- | --- | --- |
| 1 | Bir latte kaça mal oluyor? | Kalem kalem, kendi rakamınla. | Lacivert, ortada fiş: "LATTE ₺?" |
| 2 | Satış fiyatını biliyorsun. | Maliyeti bilen az. Hesap 5 kalem. | Tek cümle |
| 3 | 1 · Espresso | Gram başı çekirdek fiyatı × tarifteki gram. | Fiş satırı: {{g}} g × ₺{{kg fiyatı}}/1000 |
| 4 | 2 · Süt | Litre fiyatı × bardağa giden ml. | Fiş satırı |
| 5 | 3 · Bardak, kapak, peçete | Paket servis veya karton bardaksa bunu unutma. | Fiş satırı |
| 6 | 4 · Şurup veya ek | Varsa. Pompa başı gram. | Fiş satırı |
| 7 | 5 · Fire payı | Dökülen, yanlış yapılan. Tahmini bir yüzde koy. | Fiş satırı: %{{oran}} |
| 8 | Toplam ve kâr | Satış − maliyet = bir bardaktan kalan. | Fiş: TOPLAM MALİYET / SATIŞ / KALAN, hepsi {{}} |
| 9 | Kaydet, akşam hesapla | TUFAZ'da ürün başına maliyet alanı var; malzeme bazlı reçete üzerinde çalışıyoruz. | Kaydet ikonu |

Not: Bu carousel'de **örnek rakam yazılmaz**; kullanıcının kendi rakamını yazacağı boş fiş verilir. Uydurma "latte 18 lira maliyet" yok. · **Etiketler:** #kafeişletmeciliği #maliyethesabı #barista

## C08 · Garsonun ilk 10 dakikası

Zemin: KÂĞIT · Seri: EKRANDA · 8 sayfa · Ön koşul: ekran görüntüleri gerçek TUFAZ arayüzü

| # | Başlık | Metin | Görsel |
| --- | --- | --- | --- |
| 1 | Garsonun ilk 10 dakikası | "Personel alışamaz" itirazına cevap. | Kâğıt zemin, kronometre 10:00 |
| 2 | 4 şey öğrenmesi yeterli. | Gerisi kasanın ve senin işin. | Tek cümle |
| 3 | 1 · PIN ile giriş | Herkesin kendi PIN'i. | PIN ekranı kırpıntısı |
| 4 | 2 · Masayı aç | Masa planında dokun, adisyon açılır. | Masa planı kırpıntısı |
| 5 | 3 · Ürünü ekle | Kategori, ürün, not ("şekersiz"). | Ürün ızgarası kırpıntısı |
| 6 | 4 · Mutfağa gönder | Tek tuş. Fiş doğru yazıcıdan çıkar. | Gönder butonu |
| 7 | Özet fiş | PIN · Masa · Ürün · Gönder · TOPLAM: 10 dakika | Fiş kartı |
| 8 | Garsonun bunu 10 dakikada öğrenemez mi diyorsun? | Yorumlara yaz, birlikte deneyelim. | Yorum ikonu |

**Açıklama ilk satırı:** "En sık duyduğumuz itiraz: personel alışamaz. Garsonun öğrenmesi gereken 4 şey var." · **Etiketler:** #garson #kafeişletmeciliği #adisyonprogramı

## C09 · İkram için 5 kural

Zemin: GECE · Seri: KAYIP KAÇAK · 8 sayfa

| # | Başlık | Metin | Görsel |
| --- | --- | --- | --- |
| 1 | İkram için 5 kural | İkram cömertlik. Yazılmayan ikram kayıp. | Lacivert, çay bardağı ikonu |
| 2 | İkram kötü değil. | Müdavimi tutan şey çoğu zaman o bir çay. Sorun kayıtsız ikram. | Tek cümle |
| 3 | 1 · Kim ikram edebilir | Tek kişi veya iki kişi. Herkes değil. | Yetki ikonu |
| 4 | 2 · Ne ikram edilebilir | Liste: çay, kurabiye. Pahalı ürün değil. | Kısa liste |
| 5 | 3 · Her ikram yazılır | Fiyatı 0 olarak, sebebiyle. | Fiş satırı: Çay ×1 ₺0 · "müdavim" |
| 6 | 4 · Haftada bir toplam | Bu hafta kaç liralık ikram yaptık? | Tek rakam {{}} |
| 7 | 5 · Personel yemeği ayrı | İkram değil, gider. Ayrı yazılır. | İki kutu |
| 8 | Ortağına gönder | Bu 5 kuralı birlikte belirleyin. | Gönder ikonu |

**Etiketler:** #kafeişletmeciliği #restoranişletmeciliği #personelyönetimi

## C10 · Çay bahçesi sezonuna 6 hazırlık

Zemin: KÂĞIT · Seri: SEZON · 9 sayfa · Yayın: Şubat sonu - Mart

| # | Başlık | Metin | Görsel |
| --- | --- | --- | --- |
| 1 | Sezona 6 hazırlık | Çay bahçesi açılmadan önce. | Kâğıt, çay bardağı ve güneş ikonu |
| 2 | Yaz ortasında sistem değişmez. | Değişecekse şimdi. | Tek cümle |
| 3 | 1 · Masa numaraları | Her masaya kalıcı, okunur numara. | Masa numarası tabelası |
| 4 | 2 · Bölgeler | Bahçe, teras, iç salon. Garson bölgesi belli. | Basit kroki |
| 5 | 3 · Menü ve fiyat | Sezon fiyatı tek yerde. | Menü |
| 6 | 4 · Garson çağırma | Masada QR veya zil. El sallamak değil. | QR stand |
| 7 | 5 · Nakit sayımı | Gün içinde kasadan nakit alma kuralı. | Para ikonu |
| 8 | 6 · Kapanış | Gece kim, kaçta, nasıl kapatır. | Saat |
| 9 | Kaydet, mart başında aç | Sezon öncesi kurulum için WhatsApp'tan KASA da yazabilirsin. | Kaydet ikonu |

Not: 9. sayfada iki eylem görünüyor; ana eylem **kaydet**. WhatsApp yalnızca küçük not. Test sonucuna göre tek eyleme indirilir. · **Etiketler:** #çaybahçesi #esnaf #adisyon

## C11 · Okey salonunda kapanış

Zemin: NEON (Gece Kasası) · Seri: SİZE SORUYORUZ · 7 sayfa · **Ön koşul:** G07/R04 yorumlarından gerçek cevaplar

| # | Başlık | Metin | Görsel |
| --- | --- | --- | --- |
| 1 | Okey salonunda kapanış | Size sorduk, {{N}} kişi cevap verdi. | LED 02:00 |
| 2 | En çok verilen cevap | "{{birebir yorum, izinsiz kullanıcı adı yok}}" | Tırnak içinde |
| 3 | Yöntem 1 · {{}} | {{yüzde/adet}} | Çubuk |
| 4 | Yöntem 2 · {{}} | {{}} | Çubuk |
| 5 | Ortak dert | {{en çok tekrar eden sorun}} | Tek cümle |
| 6 | Ne yapıyoruz | TUFAZ Play'i bu cevaplara göre geliştiriyoruz. Henüz yok. | Yapım günlüğü kapsülü |
| 7 | Erken erişim | Yorumlara ERKEN yaz. | ERKEN büyük |

## C12 · QR menüde 6 hata

Zemin: GECE · Seri: EKRANDA · 9 sayfa

| # | Başlık | Metin | Görsel |
| --- | --- | --- | --- |
| 1 | QR menüde 6 hata | Müşteriyi menüden kaçıranlar. | Telefon + QR |
| 2 | QR menü kâğıdın yerini aldı. | Ama kâğıt menünün hatalarını da taşıdı. | Tek cümle |
| 3 | 1 · Fiyatı eski | Kasadaki fiyatla aynı değilse tartışma çıkar. | Fiş: menü 65 / kasa 55 (örnek) |
| 4 | 2 · Fotoğraf yok ya da kötü | Bir iyi fotoğraf, beş açıklamadan iyidir. | İki kart |
| 5 | 3 · Kategori çok uzun | 40 ürünlük "İçecekler" kimse kaydırmaz. | Uzun liste |
| 6 | 4 · QR masada okunmuyor | Yansıyan, küçük, kirli kod. | Kötü / iyi stand |
| 7 | 5 · Garson çağırma yok | Menüyü açtı, sipariş verecek kimse yok. | Buton |
| 8 | 6 · İnternet çekmiyor | Bahçede Wi-Fi şifresi QR'ın yanında olsun. | Wi-Fi ikonu |
| 9 | Kaydet, masalarına bak | — | Kaydet ikonu |

TUFAZ notu (açıklamada): QR menü ile kasa aynı fiyatı kullanır, garson çağır ve hesap iste butonları var (PİLOT). · **Etiketler:** #qrmenü #kafeişletmeciliği #dijitalmenü

## C13 · Yoğunluk grafiği nasıl okunur

Zemin: KÂĞIT · Seri: PATRON SORUYOR · 8 sayfa

| # | Başlık | Metin | Görsel |
| --- | --- | --- | --- |
| 1 | Yoğunluk grafiği nasıl okunur | Vardiyayı tahminle kurmayı bırak. | Çubuk grafik 8-23 |
| 2 | Grafik sana şunu söyler: | Hangi saatte kaç sipariş geliyor. Personel buna göre. | Tek cümle |
| 3 | 1 · 4 haftayı birlikte oku | Tek gün yanıltır. | 4 küçük grafik |
| 4 | 2 · Hafta içi ve sonu ayrı | İki ayrı işletme gibi. | İki grafik |
| 5 | 3 · Tepe saati bul | Çubuğun en yüksek olduğu 2 saat. | Vurgulu çubuk |
| 6 | 4 · Ölü saati bul | En düşük 2 saat: hazırlık, temizlik, mola. | Gri çubuklar |
| 7 | 5 · Vardiyayı çiz | Tepe saatte +1, ölü saatte −1. | Takvim blokları |
| 8 | Kaydet | TUFAZ raporlarında saatlik yoğunluk var. | Rapor kırpıntısı |

## C14 · Program değiştirmeden 8 soru

Zemin: GECE · Seri: AÇIK FİYAT · 10 sayfa · Rakip adı anılmaz

| # | Başlık | Metin |
| --- | --- | --- |
| 1 | Program değiştirmeden 8 soru | Satış görüşmesinde sor. Cevapları yaz. |
| 2 | Değiştirmek zor. | Bu yüzden yanlış programa geçmek daha zor. |
| 3 | 1 · Toplam aylık bedel ne? | Eklentilerle birlikte, KDV dahil, tek rakam. |
| 4 | 2 · Taahhüt var mı? | Kapatırsam ne olur? |
| 5 | 3 · Verimi dışa aktarabilir miyim? | Hangi formatta? |
| 6 | 4 · Destek saatleri ve ortalama yanıt süresi? | "7/24" değil, dakika olarak. |
| 7 | 5 · İnternet kesilince ne çalışıyor? | Göster, anlatma. |
| 8 | 6 · Yazıcım ve donanımım çalışır mı? | Model model. |
| 9 | 7 · Kurulumu ve menü girişini kim yapıyor? 8 · Gelecek ay ne değişiyor? | Sürüm notu yayınlıyorlar mı? |
| 10 | Kaydet, görüşmeye yanında götür. | Bu 8 soruyu bize de sorabilirsin. |

Not: Bu carousel TUFAZ'ı da aynı sorulara karşı sorumlu tutar; her sorunun TUFAZ cevabı hazır olmadan yayınlanmaz (bkz. 21 §6).

## C15 · Pazar sabahı masa devri

Zemin: KÂĞIT · Seri: KASA KAPANIŞI · 8 sayfa

| # | Başlık | Metin |
| --- | --- | --- |
| 1 | Pazar sabahı masa devri | 3 saatte haftanın en yoğun anı. |
| 2 | Masa dönmezse sıra beklenir. | Sıra bekleyen müşteri başka yere gider. |
| 3 | 1 · Hesap istemeyi kolaylaştır | Masada QR'dan hesap iste. |
| 4 | 2 · Hesap bekleyen masayı gör | Masa planında renk. |
| 5 | 3 · Ödeme noktası tek değil | Kart cihazı masaya gitsin. |
| 6 | 4 · Masayı 2 dakikada hazırla | Hazır set: örtü, çatal, peçete. |
| 7 | 5 · Bekleyen misafire çay | Bu ikram yazılır (bkz. C09). |
| 8 | Kahvaltı salonu işleten birine gönder | — |

## C16 · Zam yaparken 5 adım

Zemin: GECE · Seri: KAYIP KAÇAK · 8 sayfa

| # | Başlık | Metin |
| --- | --- | --- |
| 1 | Zam yaparken 5 adım | Menüye yazmak işin yarısı. |
| 2 | Zam günü en çok hata yapılan gün. | Menü, kasa, QR, tabela farklı fiyat söyler. |
| 3 | 1 · Önce maliyeti güncelle | Zam maliyetten hesaplanır, rakipten değil. |
| 4 | 2 · Fiyatı tek yerde değiştir | Kasa ve QR aynı kaynaktan okusun. |
| 5 | 3 · Tabela ve basılı menü | Aynı gün. |
| 6 | 4 · Personele söyle | Müşteri sorarsa ne denecek. |
| 7 | 5 · Bir hafta sonra kontrol | Satış adedi düştü mü? |
| 8 | Kaydet, bir sonraki zamda aç | — |

## C17 · Kasa açığını 3 dakikada hesapla

Zemin: KÂĞIT · Seri: KASA KAPANIŞI · 7 sayfa · Değer odaklı satışın içerik hâli (bkz. 04 §1.6)

| # | Başlık | Metin |
| --- | --- | --- |
| 1 | Kasa açığını 3 dakikada hesapla | Kendi rakamınla. Kâğıt, kalem. |
| 2 | Ay sonu "biraz eksik" deniyor. | Biraz kaç lira? |
| 3 | 1 · Son 30 günün kapanış farkları | Her gün: beklenen − sayılan. |
| 4 | 2 · Topla | Negatifleri ayrı, pozitifleri ayrı. |
| 5 | 3 · Yıla çevir | × 12. |
| 6 | Boş fiş | GÜNLÜK FARK ₺___ · AYLIK ₺___ · YILLIK ₺___ |
| 7 | Çıkan rakamı bize yazmak istersen | Yorumlara KASA yaz; nereden çıkıyor olabileceğine birlikte bakalım. |

## C18 · Garsonlar sesle siparişe ne dedi

Zemin: KÂĞIT · Seri: YAPIM GÜNLÜĞÜ · 7 sayfa · **Ön koşul:** R06 röportajlarının birebir cevapları

| # | Başlık | Metin |
| --- | --- | --- |
| 1 | Garsonlar ne dedi? | Bas-Konuş'u yapmadan önce {{N}} garsona sorduk. Henüz yok. |
| 2 | Soru | Tuşa basıp "7'ye iki çay" desen, ekrana düşse? |
| 3 | Evet diyenler | {{sayı}} · "{{birebir alıntı}}" |
| 4 | Hayır diyenler | {{sayı}} · "{{birebir alıntı}}" |
| 5 | En çok tekrar eden çekince | {{gürültü / utanma / hata}} |
| 6 | Bu yüzden önce şunu test ediyoruz | {{}} |
| 7 | Sen ne dersin? | Yorumlara yaz. |

## C19 · Menünü 4 kutuya ayır

Zemin: GECE · Seri: PATRON SORUYOR · 9 sayfa · Kaynak: menü mühendisliği matrisi (Kasavana ve Smith, 1982), restoran işletmeciliği eğitiminde yaygın kullanılan yöntem

| # | Başlık | Metin |
| --- | --- | --- |
| 1 | Menünü 4 kutuya ayır | Hangi ürün kalsın, hangisi gitsin. |
| 2 | İki soru yeter. | Çok satıyor mu? Çok kazandırıyor mu? |
| 3 | Kutu 1 · Çok satıyor, çok kazandırıyor | Dokunma. Menüde en görünür yere koy. |
| 4 | Kutu 2 · Çok satıyor, az kazandırıyor | Maliyetine bak, fiyatı veya porsiyonu düşün. |
| 5 | Kutu 3 · Az satıyor, çok kazandırıyor | Görünür yap, garson önersin. |
| 6 | Kutu 4 · Az satıyor, az kazandırıyor | Menüden çıkarmayı düşün. |
| 7 | Nereden bileceksin? | Satış adedi ve ürün başına kâr, son 30 gün. |
| 8 | Özet fiş | 4 kutu, 4 karar |
| 9 | Kaydet | TUFAZ raporunda ürün bazlı satış ve kâr var. |

## C20 · Kapanış kontrol listesi, 12 madde

Zemin: KÂĞIT · Seri: KASA KAPANIŞI · 8 sayfa · Bu, KASA anahtar kelimesinin gönderdiği PDF'in carousel hâli

| # | Başlık | Metin |
| --- | --- | --- |
| 1 | Kapanış: 12 madde | Ekran görüntüsü al, kasanın yanına as. |
| 2 | Kapanış 15 dakika sürmeli. | Bu sırayla. |
| 3 | Masa ve adisyon (1-3) | Açık masa yok · Bekleyen sipariş yok · İptallerin nedeni yazılı |
| 4 | Para (4-6) | Nakit sayıldı · Kart slipi toplamı eşleşti · Yemek kartı ayrı |
| 5 | İkram ve fire (7-9) | İkramlar yazıldı · Fire yazıldı · Personel yemeği ayrı |
| 6 | Stok ve yarın (10-11) | Biten ürün listesi · Sabah siparişi notu |
| 7 | İmza (12) | Kapanışı yapan tek kişi imzaladı |
| 8 | Kaydet | — |

---

## Yayın sırası (ilk 90 gün)

C01-C05 ilk 3 hafta (08 ve 16'da). Sonra: C17 → C09 → C12 → C07 → C14 → C20 → C08 → C13 → C16 → C19 → C06 → C15 → C10 (Şubat sonu) → C11 ve C18 (araştırma verisi geldikçe).
