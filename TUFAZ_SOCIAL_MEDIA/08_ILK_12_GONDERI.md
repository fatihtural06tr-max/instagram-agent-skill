# 08 · İlk 12 Gönderi

Bu dosya `tools/posts.json` dosyasından **üretilir** (`python3 tools/build_08.py`). Metni değiştirmek için JSON'u düzenleyin; görseller de aynı kaynaktan basılır (`node tools/render_assets.js`).

## Brief'teki 12 konudan yapılan değişiklikler

| Brief | Karar | Neden |
| --- | --- | --- |
| 1 TUFAZ nedir + 2 Tek sistemden yönetin + 10 Modüller | **G01**'de birleşti | Üçü aynı soruya cevap veriyor; üç ayrı gönderi ızgarada tekrar gibi okunur |
| 3 Patron AI | **G09** yapım günlüğü olarak | Kodda yok (bkz. 21). Var gibi anlatılamaz; geliştirme süreci anlatılır, erken erişim toplanır |
| 4 Sesli sipariş | **G10** garson araştırması olarak | Kodda yok. Önce talep doğrulanıyor |
| 5 Fark edilmeyen kayıplar | **G03** (Reels) + **G04** (carousel) | En güçlü tema; iki formatta |
| 6 Stok ve reçete | **G06** stok ve fire | Reçete yok; fire ve minimum stok var |
| 7 Eğlence işletmeleri | **G07** okey salonu sorusu | Modül yok; segment araştırması |
| 8 Sipariş ve mutfak | **G08** | Prototipte var |
| 9 QR Menü | **G05** | Prototipte var, en güçlü demo |
| 11 Doğrulanmış entegrasyonlar | **G11 Açık fiyat** ile değişti | Aktif entegrasyon yok. Yerine olmayanları da dürüstçe yazan fiyat gönderisi |
| 12 Canlı demo çağrısı | **G12** | — |
| (yeni) | **G02** kurucu tanıtımı | Sabit 3. yuva için kişiye giriş şart |

## Paylaşım sırası ve sabitleme

| Sıra | Kod | Format | Başlık | Sabit | Zemin |
| --- | --- | --- | --- | --- | --- |
| 1 | G01 | carousel | Kasan 6 ekranda | 1 | gece |
| 2 | G02 | reel | Neden bir adisyon programı daha? | 3 | gece |
| 3 | G03 | reel | Kasa neden tutmuyor? |  | kagit |
| 4 | G04 | carousel | Kasadan kaçan 7 kalem | 2 | kagit |
| 5 | G05 | reel | El kaldırmaya son |  | gece |
| 6 | G06 | carousel | Çöpe gideni yaz |  | kagit |
| 7 | G07 | reel | Masa saatini kim tutuyor? |  | neon |
| 8 | G08 | reel | Çay ocağa, tost mutfağa |  | kagit |
| 9 | G09 | carousel | Patron AI'yı yapıyoruz |  | gece |
| 10 | G10 | reel | Garsona sesle sipariş? |  | kagit |
| 11 | G11 | carousel | Fiyatımızı yazıyoruz |  | gece |
| 12 | G12 | reel | 15 dakika, kendi menünle |  | kagit |

İlk gün: G01, G04, G02 paylaşılıp sabitlenir. Kalan 9 gönderi 3 haftaya yayılır (bkz. 16). Reels senaryolarının tamamı `10_REELS_SENARYOLARI.md`'de.

## Ölçüm ve kontrol notu

Her açıklama iki araçtan geçti: `skills/ig-caption/caption.py` (ilk 125 karakter, uzunluk, hashtag sınırı, arama ifadeleri) ve `tools/tr_kontrol.py` (Türkçe klişe, yasaklı iddia, durum etiketi). `caption.py`'nin 'ONE ASK' kontrolü yalnızca İngilizce çağrı kalıplarını tanıdığı için Türkçe metinde her zaman uyarı veriyor; bu uyarı listeden çıkarıldı. Her gönderide tek bir istek olduğu elle kontrol edildi.

---

## G01 · Kasan 6 ekranda

**Format:** Carousel · **Seri:** TUFAZ NEDİR · **Sabit:** 1 · **JTBD işi:** 1, 4, 5 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Teklifin en net açıklaması. Profile gelen herkesin ilk baktığı gönderi. |
| Hedef müşteri | Tüm ilk dalga segmentleri; ağırlıkla kafe sahibi. |
| Görsel başlık | Kasan 6 ekranda |
| Alt başlık | Adisyondan kapanışa, TUFAZ ne yapıyor? |
| Renkler | Gece Laciverti `#0B1F3A` → `#071A33` degrade, beyaz başlık, tek rakam kehribar `#F59E0B` |
| Tasarım yerleşimi | Üstte seri kapsülü (sol üst, 96 px içeride), ortada 2-3 satırlık başlık (Inter Display Black 120 px), altında tek satır alt başlık (Inter 40 px, %80 beyaz), sağ altta eğik fiş parçası, sağ alt köşede @tufazpos |
| Kullanılacak ürün ekranı | Masa planı, adisyon, QR menü, yazıcı/KDS, stok, rapor (prototip ekranlarının TUFAZ markalı temsili kırpıntıları; yayından önce gerçek TUFAZ ekranıyla değiştirilir) |
| CTA | Yorumlara KASA yaz (otomatik DM: kontrol listesi + demo sorusu) |
| Anahtar kelimeler | adisyon programı, kafe, QR menü |
| Alt metin | Lacivert zeminde 'Kasan 6 ekranda' başlığı. Kaydırıldığında TUFAZ'ın masa planı, adisyon, QR menü, mutfak yazıcısı, stok ve rapor ekranları tek tek gösteriliyor. |
| Görsel üretim promptu | Kullanılmaz: bu gönderi yalnızca gerçek ürün ekranıyla yapılır. |
| A/B alternatifi | Kapak B: 'Bir kafenin günü, 6 ekranda'. Ölçüt: kapaktan 2. sayfaya geçiş (carousel'de erişim başına kaydetme ve gönderim). |
| Dosya | `assets/posts/G01_kapak.png`, `assets/carousels/G01/` |

**Sayfa sayfa metin ve görsel kompozisyon** (10 sayfa, 1080x1350):

| # | Tür | Başlık | Metin | Görsel |
| --- | --- | --- | --- | --- |
| 1 | kapak | Kasan 6 ekranda | Adisyondan kapanışa, TUFAZ ne yapıyor? | Kapak düzeni (yukarıda) |
| 2 | baglam | Çoğu işletmede kasa akşam sayılır. | Gün içinde ne olduğu kâğıtta kalır. Bu 6 ekran onu kâğıttan çıkarıyor. | Kâğıt zemin, tek büyük cümle |
| 3 | icerik | 1 · Masa planı | Boş, dolu, hesap bekliyor. Ödenmeden kalkılan masa kırmızı kalır. | Kâğıt zemin, başlık + gövde + 'masa' ekran kırpıntısı |
| 4 | icerik | 2 · Adisyon | Ürün ekle, masayı taşı, indirimi yaz, ödemeyi al. İptal edilen adisyonun nedeni kayda geçer. | Kâğıt zemin, başlık + gövde + 'adisyon' ekran kırpıntısı |
| 5 | icerik | 3 · QR menü | Müşteri menüyü telefonunda açar. Garson çağırır, hesap ister, isterse sipariş verir. | Kâğıt zemin, başlık + gövde + 'qr' ekran kırpıntısı |
| 6 | icerik | 4 · Mutfak ve yazıcı | Çay ocağa, tost mutfağa. Her kategori kendi yazıcısına gider. | Kâğıt zemin, başlık + gövde + 'mutfak' ekran kırpıntısı |
| 7 | icerik | 5 · Stok ve fire | Çöpe gideni yaz. Minimum stoğa inen ürün uyarı verir. | Kâğıt zemin, başlık + gövde + 'stok' ekran kırpıntısı |
| 8 | icerik | 6 · Rapor | Ürün başına kâr, saatlik yoğunluk, ödeme tipi. İstediğinde CSV olarak senin. | Kâğıt zemin, başlık + gövde + 'rapor' ekran kırpıntısı |
| 9 | ozet | Özet | Masa planı ✓ / Adisyon + iptal nedeni ✓ / QR menü + garson çağır ✓ / Mutfak / yazıcı ✓ / Stok + fire ✓ / Rapor + CSV ✓ / **TEK EKRAN 6/6** | Lacivert zemin üstünde fiş kartı |
| 10 | cta | 15 dakika, kendi menünle. | Demo için yorumlara KASA yaz. | Lacivert zemin, anahtar kelime büyük |

**Instagram açıklaması** (kopyala-yapıştır):

```
Adisyon, mutfak, stok ve kasa. Bir kafede gün içinde olan her şey bu 6 ekrandan geçiyor.

Kaydırdıkça sırayla: masa planı, adisyon, QR menü, mutfak ve yazıcı, stok ve fire, rapor. Hepsi aynı adisyon programının parçası, ayrı ayrı ücretli eklenti değil.

Kafe, çay bahçesi ve kahvaltı salonları için yapıyoruz. Ankara'dayız.

Yorumlara KASA yaz, 15 dakikalık demoyu senin menünle hazırlayalım.

#adisyonprogramı #kafeişletmeciliği #restoranyazılımı #qrmenü
```

Kontrol: ilk satır 88 karakter · toplam 455/2200 · 4 hashtag · Türkçe kontrol **HAZIR** · caption.py: arama ifadeleri metinde, uyarı yok

---

## G02 · Neden bir adisyon programı daha?

**Format:** Reels · **Seri:** BİZ KİMİZ · **Sabit:** 3 · **JTBD işi:** 1 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Kişiye giriş. Yeni markanın en büyük açığı güven; yüz ve isim kapatır. |
| Hedef müşteri | Profile ilk kez gelen herkes. |
| Görsel başlık | Neden bir adisyon programı daha? |
| Alt başlık | Kurucu kameraya, 30 saniye. |
| Renkler | Gece Laciverti `#0B1F3A` → `#071A33` degrade, beyaz başlık, tek rakam kehribar `#F59E0B` |
| Tasarım yerleşimi | Üstte seri kapsülü (sol üst, 96 px içeride), ortada 2-3 satırlık başlık (Inter Display Black 120 px), altında tek satır alt başlık (Inter 40 px, %80 beyaz), sağ altta eğik fiş parçası, sağ alt köşede @tufazpos |
| Kullanılacak ürün ekranı | Yok (yüz). Son 4 saniye masa planı ekranı. |
| CTA | Yorumlara en çok neye kızdığını yaz |
| Anahtar kelimeler | adisyon programı, kafe |
| Alt metin | TUFAZ'ın kurucusu kameraya konuşuyor; sonunda masa planı ekranı görünüyor. |
| Görsel üretim promptu | Kullanılmaz: kurucunun gerçek görüntüsü şart. |
| A/B alternatifi | Hook B: 'Her akşam kasa sayan bir patronun oğluyum.' (yalnızca gerçekse). Ölçüt: 3 saniye tutma. |
| Dosya | `assets/posts/G02_kapak.png`, senaryo: `10_REELS_SENARYOLARI.md` → R01 |

**Kapak metni:** "Neden bir program daha?" · Senaryonun tamamı, hook alternatifleri, çekim ve kurgu planı: `10_REELS_SENARYOLARI.md` → **R01**

**Instagram açıklaması** (kopyala-yapıştır):

```
Piyasada onlarca adisyon programı var, biliyoruz. Neden bir tane daha yaptığımızı 30 saniyede anlattım.

Kısaca: kafe ve çay bahçesi sahipleri bize hep aynı şeyi söyledi. Program çok, ama akşam kasa tutmayınca nedenini gösteren yok. Telefonu açan da yok.

TUFAZ'ı Ankara'da, bu iki derdi çözmek için yapıyoruz. Fiyatımızı yazıyoruz, demoyu kendimiz yapıyoruz.

Sen en çok neye kızıyorsun? Yorumlara yaz, her birine ben cevap vereceğim.

#adisyonprogramı #kafeişletmeciliği #ankara
```

Kontrol: ilk satır 103 karakter · toplam 480/2200 · 3 hashtag · Türkçe kontrol **HAZIR** · caption.py: arama ifadeleri metinde, uyarı yok

---

## G03 · Kasa neden tutmuyor?

**Format:** Reels · **Seri:** KASA KAPANIŞI · **Sabit:** hayır · **JTBD işi:** 1 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Erişim. Takipçi olmayan kafe sahiplerine ulaşmak, gönderim almak. |
| Hedef müşteri | Kafe ve kahvaltı salonu sahibi. |
| Görsel başlık | Kasa neden tutmuyor? |
| Alt başlık | Kapanışta açık çıkmasının 4 sıradan nedeni. |
| Renkler | Fiş Kâğıdı `#F6F3EC`, Mürekkep `#111827` başlık, vurgu Koyu Kehribar `#B45309`, çizgi Sis `#CBD5E1` |
| Tasarım yerleşimi | Sol üstte seri kapsülü, ortada başlık (Inter Display Black 116 px), altında noktalı fiş çizgisi ve 2-3 mono fiş satırı, alt kenar tırtıklı, @tufazpos sağ altta |
| Kullanılacak ürün ekranı | İptal nedeni, fire hareketi, ödeme tipi dağılımı. |
| CTA | Ortağına / kasiyerine gönder (send) |
| Anahtar kelimeler | kasa kapanışı, kafe, restoran |
| Alt metin | Kâğıt rengi zeminde fiş tasarımı; 'Kasa neden tutmuyor?' başlığı ve dört satır neden. |
| Görsel üretim promptu | Arka plan için (yalnızca gerçek çekim yoksa): 'Close-up of a cafe owner's hands counting Turkish lira banknotes and coins next to a thermal receipt printer on a wooden counter, late night, warm tungsten light, shallow depth of field, documentary photo style, no faces, no logos.' |
| A/B alternatifi | Hook B (#23 The Statistic): yalnızca gerçek bir saha anketi rakamı olursa. Ölçüt: erişim başına gönderim. |
| Dosya | `assets/posts/G03_kapak.png`, senaryo: `10_REELS_SENARYOLARI.md` → R02 |

**Kapak metni:** "Kasa neden tutmuyor?" · Senaryonun tamamı, hook alternatifleri, çekim ve kurgu planı: `10_REELS_SENARYOLARI.md` → **R02**

**Instagram açıklaması** (kopyala-yapıştır):

```
Kasa kapanışında açık çıkıyorsa çoğu zaman hırsızlık değil, kayıtsızlıktır. Videoda en sık 4 nedeni saydım.

İkram yazılmıyor, fire yazılmıyor, kartla nakit karışıyor, ödemeden kalkan masa fark edilmiyor. Dördü de kafe ve restoranlarda her gün oluyor.

Bu listeyi ortağına veya kasiyerine gönder, bu akşam kapanışta birlikte bakın.

#kafeişletmeciliği #restoranişletmeciliği #kasakapanışı
```

Kontrol: ilk satır 107 karakter · toplam 388/2200 · 3 hashtag · Türkçe kontrol **HAZIR** · caption.py: arama ifadeleri metinde, uyarı yok

---

## G04 · Kasadan kaçan 7 kalem

**Format:** Carousel · **Seri:** KAYIP KAÇAK · **Sabit:** 2 · **JTBD işi:** 1, 3 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Kaydetme ve gönderim. Ay sonunda tekrar açılacak bir kontrol listesi. |
| Hedef müşteri | Kafe, restoran, kahvaltı salonu sahibi. |
| Görsel başlık | Kasadan kaçan 7 kalem |
| Alt başlık | Hiçbiri hırsızlık değil. Hepsi kayıtsızlık. |
| Renkler | Fiş Kâğıdı `#F6F3EC`, Mürekkep `#111827` başlık, vurgu Koyu Kehribar `#B45309`, çizgi Sis `#CBD5E1` |
| Tasarım yerleşimi | Sol üstte seri kapsülü, ortada başlık (Inter Display Black 116 px), altında noktalı fiş çizgisi ve 2-3 mono fiş satırı, alt kenar tırtıklı, @tufazpos sağ altta |
| Kullanılacak ürün ekranı | Yok. Tamamen öğretici; son sayfada fiş. |
| CTA | Kaydet |
| Anahtar kelimeler | kasa açığı, kafe, maliyet |
| Alt metin | Kâğıt rengi zeminde 'Kasadan kaçan 7 kalem' başlığı. Sonraki sayfalarda yedi kayıp türü, son sayfada boş bir fiş. |
| Görsel üretim promptu | Kullanılmaz: tipografik tasarım. |
| A/B alternatifi | Kapak B: 'Ay sonu paran nereye gidiyor?' Ölçüt: erişim başına kaydetme. |
| Dosya | `assets/posts/G04_kapak.png`, `assets/carousels/G04/` |

**Sayfa sayfa metin ve görsel kompozisyon** (10 sayfa, 1080x1350):

| # | Tür | Başlık | Metin | Görsel |
| --- | --- | --- | --- | --- |
| 1 | kapak | Kasadan kaçan 7 kalem | Hiçbiri hırsızlık değil. Hepsi kayıtsızlık. | Kapak düzeni (yukarıda) |
| 2 | baglam | Ciro iyi, hesapta para yok. | Ay sonu bu farkın çoğu aşağıdaki 7 yerde birikir. | Kâğıt zemin, tek büyük cümle |
| 3 | icerik | 1 · Yazılmayan ikram | Müdavime çay, personele tost. Yazılmazsa stok düşer, kasa artmaz. | Kâğıt zemin, başlık + gövde |
| 4 | icerik | 2 · Yazılmayan fire | Yanan tost, dökülen süt, bayatlayan pasta. Yazılmazsa 'eksik' görünür. | Kâğıt zemin, başlık + gövde |
| 5 | icerik | 3 · Porsiyon kayması | Tarif 18 gram diyor, bardağa 22 gram giriyor. Fark her bardakta tekrar eder. | Kâğıt zemin, başlık + gövde |
| 6 | icerik | 4 · Yanlış giden sipariş | Mutfağa yanlış giden tabak iki kez maliyet: ürün ve zaman. | Kâğıt zemin, başlık + gövde |
| 7 | icerik | 5 · Ödemeden kalkan masa | En çok yoğun saatte olur. Fark edildiğinde masa çoktan dolmuştur. | Kâğıt zemin, başlık + gövde |
| 8 | icerik | 6 · Eski fiyat | Menü fiyatı arttı, kasadaki fiyat aynı kaldı. Her satışta küçük bir kayıp. | Kâğıt zemin, başlık + gövde |
| 9 | icerik | 7 · Karışan ödeme tipi | Kart yazılıp nakit alınan hesap. Akşam iki kasa da tutmaz. | Kâğıt zemin, başlık + gövde |
| 10 | ozet | Ay sonu kontrolü | Yazılmayan ikram ? / Yazılmayan fire ? / Porsiyon kayması ? / Yanlış sipariş ? / Ödemeden kalkan masa ? / Eski fiyat ? / Karışan ödeme tipi ? / **TOPLAM ₺ ? ? ?** · Kaydet. Ay sonunda bu listeyle kasana bak. | Lacivert zemin üstünde fiş kartı |

**Instagram açıklaması** (kopyala-yapıştır):

```
Ay sonu ciro iyi ama hesapta para yoksa, kasa açığı büyük ihtimalle bu 7 kalemde.

Hiçbiri hırsızlık değil. İkram, fire, porsiyon, yanlış sipariş, ödemeden kalkan masa, eski fiyat ve karışan ödeme tipi. Hepsi kayda girmediği için görünmüyor.

Kafe ve restoran sahipleriyle en çok konuştuğumuz konu bu; maliyet kontrolünün ilk adımı da. Son sayfa bir fiş; her satıra kendi tahminini yaz.

Kaydet, ay sonunda kasana bu listeyle bak.

#kafeişletmeciliği #restoranişletmeciliği #maliyetkontrolü #adisyonprogramı
```

Kontrol: ilk satır 81 karakter · toplam 507/2200 · 4 hashtag · Türkçe kontrol **HAZIR** · caption.py: arama ifadeleri metinde, uyarı yok

---

## G05 · El kaldırmaya son

**Format:** Reels · **Seri:** EKRANDA · **Sabit:** hayır · **JTBD işi:** 5 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Ürün gösterimi. En güçlü demo anı: telefondan garson çağırma ve hesap isteme. |
| Hedef müşteri | Kafe, çay bahçesi, kahvaltı salonu. |
| Görsel başlık | El kaldırmaya son |
| Alt başlık | Masadaki QR'dan garson çağır, hesap iste. |
| Renkler | Gece Laciverti `#0B1F3A` → `#071A33` degrade, beyaz başlık, tek rakam kehribar `#F59E0B` |
| Tasarım yerleşimi | Üstte seri kapsülü (sol üst, 96 px içeride), ortada 2-3 satırlık başlık (Inter Display Black 120 px), altında tek satır alt başlık (Inter 40 px, %80 beyaz), sağ altta eğik fiş parçası, sağ alt köşede @tufazpos |
| Kullanılacak ürün ekranı | Telefonda QR menü (garson çağır, hesap iste), kasada masa durumu değişimi. |
| CTA | Yorumlara KASA yaz |
| Anahtar kelimeler | QR menü, garson çağırma, çay bahçesi |
| Alt metin | Bir müşteri masadaki QR kodu telefonla okutuyor, 'Garson Çağır' butonuna basıyor; kasa ekranında masa rengi değişiyor. |
| Görsel üretim promptu | B-roll (gerçek çekim yoksa): 'A smartphone held over a wooden cafe table scanning a small QR code stand, Turkish tea glass in the background, natural daylight, realistic photo, no visible brand names.' |
| A/B alternatifi | Hook B (#18 Cold Open Demo): ilk kare doğrudan telefonda 'Hesap İste' butonuna basan parmak. Ölçüt: 3 saniye tutma. |
| Dosya | `assets/posts/G05_kapak.png`, senaryo: `10_REELS_SENARYOLARI.md` → R03 |

**Kapak metni:** "El kaldırmaya son" · Senaryonun tamamı, hook alternatifleri, çekim ve kurgu planı: `10_REELS_SENARYOLARI.md` → **R03**

**Instagram açıklaması** (kopyala-yapıştır):

```
Müşteri el kaldırıyor, garson görmüyor, masa bekliyor. Bunu QR menüyle nasıl kestiğimizi gerçek telefonla gösterdim.

Masadaki QR'ı okutan müşteri menüyü açıyor, garson çağırma ya da hesap isteme butonuna basıyor. Kasadaki ekranda o masanın durumu anında değişiyor.

Çay bahçesi ve kahvaltı salonu gibi masası çok, garsonu az işletmeler için yaptık.

Kendi masalarında denemek istersen yorumlara KASA yaz.

#qrmenü #kafeişletmeciliği #çaybahçesi #adisyonprogramı
```

Kontrol: ilk satır 116 karakter · toplam 462/2200 · 4 hashtag · Türkçe kontrol **HAZIR** · caption.py: arama ifadeleri metinde, uyarı yok

---

## G06 · Çöpe gideni yaz

**Format:** Carousel · **Seri:** KAYIP KAÇAK · **Sabit:** hayır · **JTBD işi:** 3 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Eğitim + kaydetme. Stok ve fire alışkanlığı. |
| Hedef müşteri | Kafe, pastane, kahvaltı salonu. |
| Görsel başlık | Çöpe gideni yaz |
| Alt başlık | Fire kaydı, 5 adımda. |
| Renkler | Fiş Kâğıdı `#F6F3EC`, Mürekkep `#111827` başlık, vurgu Koyu Kehribar `#B45309`, çizgi Sis `#CBD5E1` |
| Tasarım yerleşimi | Sol üstte seri kapsülü, ortada başlık (Inter Display Black 116 px), altında noktalı fiş çizgisi ve 2-3 mono fiş satırı, alt kenar tırtıklı, @tufazpos sağ altta |
| Kullanılacak ürün ekranı | Stok ekranı: fire/zayi hareketi, minimum stok uyarısı. |
| CTA | Kaydet |
| Anahtar kelimeler | stok takibi, fire, pastane |
| Alt metin | Kâğıt zeminde 'Çöpe gideni yaz' başlığı; içeride fire kaydının beş adımı ve stok ekranından bir kırpıntı. |
| Görsel üretim promptu | Kullanılmaz: tipografik tasarım + ürün ekranı. |
| A/B alternatifi | Kapak B: 'Fire bitmez. Kâğıtta kalması biter.' Ölçüt: erişim başına kaydetme. |
| Dosya | `assets/posts/G06_kapak.png`, `assets/carousels/G06/` |

**Sayfa sayfa metin ve görsel kompozisyon** (9 sayfa, 1080x1350):

| # | Tür | Başlık | Metin | Görsel |
| --- | --- | --- | --- | --- |
| 1 | kapak | Çöpe gideni yaz | Fire kaydı, 5 adımda. | Kapak düzeni (yukarıda) |
| 2 | baglam | Yazılmayan fire 'kayıp' olur. | Yazılan fire ise bir karar olur: neyi az üreteceğini söyler. | Kâğıt zemin, tek büyük cümle |
| 3 | icerik | 1 · Her akşam aynı saatte | Kapanıştan 10 dakika önce, tek kişi. Herkes yazarsa kimse yazmaz. | Kâğıt zemin, başlık + gövde |
| 4 | icerik | 2 · Sebebiyle yaz | Yandı, döküldü, bayatladı, iade. Sebep, çözümü gösterir. | Kâğıt zemin, başlık + gövde |
| 5 | icerik | 3 · Adet değil, birim | 3 dilim değil, 0,375 pasta. Maliyet birimden hesaplanır. | Kâğıt zemin, başlık + gövde |
| 6 | icerik | 4 · Haftalık tek rakam | Pazartesi sabahı tek soru: geçen hafta kaç liralık fire? | Kâğıt zemin, başlık + gövde |
| 7 | icerik | 5 · En çok fire veren 3 ürün | Ya üretimi azalt, ya tarifi değiştir, ya menüden çıkar. | Kâğıt zemin, başlık + gövde |
| 8 | icerik | TUFAZ'da bugün | Stok ekranında fire hareketi ve minimum stok uyarısı var. Reçeteye göre otomatik düşüm üzerinde çalışıyoruz. | Kâğıt zemin, başlık + gövde + 'stok' ekran kırpıntısı |
| 9 | ozet | Fire fişi | Ne zaman Her akşam / Kim Tek kişi / Nasıl Sebebiyle / Birim Gram / adet / Bakış Pazartesi / **KARAR 3 ürün** · Kaydet, pazartesi sabahı aç. | Lacivert zemin üstünde fiş kartı |

**Instagram açıklaması** (kopyala-yapıştır):

```
Kafede fire hiç bitmez. Bitmesi gereken şey, firenin kâğıtta kalması.

Fire kaydını 5 adımda anlattım: her akşam aynı saatte, sebebiyle, birim olarak, haftalık tek rakam ve en çok fire veren 3 ürün. Pastane ve kahvaltı salonlarında stok takibine başlamanın 0 liralık yolu bu.

TUFAZ'da stok ekranında fire hareketi ve minimum stok uyarısı var. Reçeteye göre otomatik düşüm üzerinde çalışıyoruz.

Kaydet, pazartesi sabahı aç.

#stoktakibi #kafeişletmeciliği #pastane #maliyetkontrolü
```

Kontrol: ilk satır 69 karakter · toplam 482/2200 · 4 hashtag · Türkçe kontrol **HAZIR** · caption.py: arama ifadeleri metinde, uyarı yok

---

## G07 · Masa saatini kim tutuyor?

**Format:** Reels · **Seri:** SİZE SORUYORUZ · **Sabit:** hayır · **JTBD işi:** 1 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Segment araştırması + erken erişim. Rakiplerin hiç konuşmadığı okey ve oyun salonu kitlesi. |
| Hedef müşteri | Okey / oyun salonu, kahvehane işletmecisi. |
| Görsel başlık | Masa saatini kim tutuyor? |
| Alt başlık | Okey salonu işletenlere soru. |
| Renkler | Alternatif yön 'Gece Kasası': `#05070D` zemin, kehribar `#F59E0B` LED rakamlar, ince yeşil `#10B981` çizgi |
| Tasarım yerleşimi | Ortada LED saat görünümünde '02:00' ve başlık, okey taşı ikonları, düşük ışık; kapak metni orta bantta |
| Kullanılacak ürün ekranı | Yok. Gerçek okey salonunda izinli çekim. |
| CTA | Yorumlara yöntemini yaz |
| Anahtar kelimeler | okey salonu, oyun salonu, kahvehane |
| Alt metin | Koyu zeminde kehribar renkli rakamlarla 'Masa saatini kim tutuyor?' yazısı; arkada okey masası. |
| Görsel üretim promptu | Arka plan (gerçek çekim yoksa): 'Moody overhead shot of a Turkish okey table with tiles and racks, tea glasses, dim warm light, smoke-free, documentary style, no faces, no logos.' |
| A/B alternatifi | Hook B (#14 The Callout): 'Okey salonu işletenler, bu video sizin için.' Ölçüt: yorum sayısı ve takipçi olmayan erişim. |
| Dosya | `assets/posts/G07_kapak.png`, senaryo: `10_REELS_SENARYOLARI.md` → R04 |

**Kapak metni:** "Masa saatini kim tutuyor?" · Senaryonun tamamı, hook alternatifleri, çekim ve kurgu planı: `10_REELS_SENARYOLARI.md` → **R04**

**Instagram açıklaması** (kopyala-yapıştır):

```
Okey salonu ya da oyun salonu işletenlere sorum var: masa saatini ve oyun ücretini nasıl tutuyorsun?

Defter mi, kafadan mı, bir program mı? Gece 2'de kapanışta 3 çay, 2 saat oyun ve 1 tost aynı hesapta karışıyor mu?

Bu segment için TUFAZ Play'i geliştiriyoruz ve önce sizin nasıl çalıştığınızı öğrenmek istiyoruz. Henüz yok, satmıyoruz, soruyoruz.

Yorumlara nasıl tuttuğunu yaz. En çok gelen yönteme göre tasarlayacağız.

#okeysalonu #kahvehane #oyunsalonu #adisyonprogramı
```

Kontrol: ilk satır 100 karakter · toplam 476/2200 · 4 hashtag · Türkçe kontrol **HAZIR** · caption.py uyarısı: HOOK IS CONCRETE  0 number(s) or name(s) in the visible window - nothing checkable before the tap

---

## G08 · Çay ocağa, tost mutfağa

**Format:** Reels · **Seri:** EKRANDA · **Sabit:** hayır · **JTBD işi:** 4 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Ürün gösterimi: mutfak ve yazıcı yönlendirme. |
| Hedef müşteri | Kafe, kahvaltı salonu, küçük restoran. |
| Görsel başlık | Çay ocağa, tost mutfağa |
| Alt başlık | Bir sipariş, iki yazıcı. |
| Renkler | Fiş Kâğıdı `#F6F3EC`, Mürekkep `#111827` başlık, vurgu Koyu Kehribar `#B45309`, çizgi Sis `#CBD5E1` |
| Tasarım yerleşimi | Sol üstte seri kapsülü, ortada başlık (Inter Display Black 116 px), altında noktalı fiş çizgisi ve 2-3 mono fiş satırı, alt kenar tırtıklı, @tufazpos sağ altta |
| Kullanılacak ürün ekranı | Adisyon ekranı, iki yazıcıdan aynı anda çıkan fiş, mutfak ekranı. |
| CTA | Yorumlara yazıcı sayısını yaz |
| Anahtar kelimeler | mutfak ekranı, adisyon yazıcısı, kahvaltı salonu |
| Alt metin | Bir siparişin iki ayrı termal yazıcıdan aynı anda fiş olarak çıkması; biri çay ocağında, biri mutfakta. |
| Görsel üretim promptu | B-roll (gerçek çekim yoksa): 'Two thermal receipt printers printing tickets at the same time, one next to a Turkish tea samovar, one in a small kitchen, realistic, warm light, no logos.' |
| A/B alternatifi | Hook B (#13 Before/After): elden ele dolaşan buruşuk kâğıt → yazıcıdan çıkan fiş. Ölçüt: ortalama izlenme süresi. |
| Dosya | `assets/posts/G08_kapak.png`, senaryo: `10_REELS_SENARYOLARI.md` → R05 |

**Kapak metni:** "Çay ocağa, tost mutfağa" · Senaryonun tamamı, hook alternatifleri, çekim ve kurgu planı: `10_REELS_SENARYOLARI.md` → **R05**

**Instagram açıklaması** (kopyala-yapıştır):

```
Garson tek sipariş giriyor: 2 çay, 1 kaşarlı tost. Çay fişi ocaktan, tost fişi mutfaktan çıkıyor.

Videoda gerçek adisyon yazıcısıyla gösterdim.

TUFAZ'da her kategori kendi yazıcısına ya da mutfak ekranına gider. Kâğıt elden ele dolaşmaz, ocakçı tostu, mutfak çayı beklemez.

Kahvaltı salonu ve kafelerde yoğun saatte en çok karışan yer burası.

Senin mutfağında kaç yazıcı var? Yorumlara yaz.

#mutfakekranı #kafeişletmeciliği #kahvaltısalonu #adisyonprogramı
```

Kontrol: ilk satır 97 karakter · toplam 461/2200 · 4 hashtag · Türkçe kontrol **HAZIR** · caption.py: arama ifadeleri metinde, uyarı yok

---

## G09 · Patron AI'yı yapıyoruz

**Format:** Carousel · **Seri:** YAPIM GÜNLÜĞÜ · **Sabit:** hayır · **JTBD işi:** 3 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Patron AI için dürüst beklenti ve gerçek erken erişim listesi. |
| Hedef müşteri | Teknolojiye açık kafe ve restoran sahibi. |
| Görsel başlık | Patron AI'yı yapıyoruz |
| Alt başlık | Yapım günlüğü, 1. bölüm. Henüz bitmedi. |
| Renkler | Gece Laciverti `#0B1F3A` → `#071A33` degrade, beyaz başlık, tek rakam kehribar `#F59E0B` |
| Tasarım yerleşimi | Üstte seri kapsülü (sol üst, 96 px içeride), ortada 2-3 satırlık başlık (Inter Display Black 120 px), altında tek satır alt başlık (Inter 40 px, %80 beyaz), sağ altta eğik fiş parçası, sağ alt köşede @tufazpos |
| Kullanılacak ürün ekranı | Rapor ekranı (bugün var olan veri). Patron AI arayüzü YOK, gösterilmez. |
| CTA | Yorumlara ERKEN yaz (erken erişim listesi) |
| Anahtar kelimeler | yapay zekâ, restoran yazılımı, sabah raporu |
| Alt metin | Lacivert zeminde 'Patron AI'yı yapıyoruz' başlığı ve 'Henüz bitmedi' notu; içeride örnek bir sabah mesajı fişi. |
| Görsel üretim promptu | Kullanılmaz: yapay zekâ arayüzü olmayan bir şeyi görselleştirmek yanıltıcı olur. |
| A/B alternatifi | Kapak B: 'Sabah tek cümle. Yapıyoruz.' Ölçüt: ERKEN yorum sayısı. |
| Dosya | `assets/posts/G09_kapak.png`, `assets/carousels/G09/` |

**Sayfa sayfa metin ve görsel kompozisyon** (7 sayfa, 1080x1350):

| # | Tür | Başlık | Metin | Görsel |
| --- | --- | --- | --- | --- |
| 1 | kapak | Patron AI'yı yapıyoruz | Yapım günlüğü, 1. bölüm. Henüz bitmedi. | Kapak düzeni (yukarıda) |
| 2 | baglam | Patron 40 rapor istemiyor. | Sabah telefonu açınca tek cümle görmek istiyor. | Kâğıt zemin, tek büyük cümle |
| 3 | icerik | Hedeflediğimiz cümle | Örnek: Dün tost satışı geçen salıya göre %20 düştü. Kaşar 2 günlük kaldı. | Kâğıt zemin, başlık + gövde + fiş satırları |
| 4 | icerik | Neden zor | Doğru cümle için satış, maliyet, stok ve saat verisi birlikte lazım. Biri eksikse tavsiye yanlış olur. | Kâğıt zemin, başlık + gövde |
| 5 | icerik | Bugün elimizde ne var | Ürün başına kâr, saatlik yoğunluk, stok hareketi. Patron AI bu verinin üstüne kuruluyor, henüz yok. | Kâğıt zemin, başlık + gövde + 'rapor' ekran kırpıntısı |
| 6 | icerik | Ne yapmayacak | Senin yerine karar vermeyecek. Fiyat değiştirmeyecek. Sadece söyleyecek. | Kâğıt zemin, başlık + gövde |
| 7 | cta | Sabah ilk neyi soruyorsun? | Yorumlara ERKEN yaz, yanına sabah sorduğun ilk soruyu ekle. Erken erişim listesine alalım. | Lacivert zemin, anahtar kelime büyük |

**Instagram açıklaması** (kopyala-yapıştır):

```
Patron AI'yı yapıyoruz. Bu, yapım günlüğünün ilk bölümü ve henüz bitmedi.

Hedef basit: sabah raporu olarak 40 tablo değil, 1 cümle görmen. Dünkü satış, biten stok, kayan maliyet. Bunu yapmak için önce doğru veri lazım. Bugün TUFAZ'da ürün başına kâr, saatlik yoğunluk ve stok hareketi var; bir restoran yazılımının yapay zekâ kısmı ancak bunun üstüne kurulabilir.

Ne yapmayacağını da yazdık: senin yerine karar vermeyecek.

Yorumlara ERKEN yaz, yanına sabah sorduğun ilk soruyu ekle. Erken erişim listesine alalım.

#yapayzeka #restoranyazılımı #kafeişletmeciliği
```

Kontrol: ilk satır 73 karakter · toplam 565/2200 · 3 hashtag · Türkçe kontrol **HAZIR** · caption.py: arama ifadeleri metinde, uyarı yok

---

## G10 · Garsona sesle sipariş?

**Format:** Reels · **Seri:** YAPIM GÜNLÜĞÜ · **Sabit:** hayır · **JTBD işi:** 4 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Bas-Konuş için talep doğrulama; gerçek garsonlarla sokak araştırması. |
| Hedef müşteri | Kafe ve çay bahçesi sahibi, garsonlar. |
| Görsel başlık | Garsona sesle sipariş? |
| Alt başlık | Yapmadan önce garsonlara sorduk. |
| Renkler | Fiş Kâğıdı `#F6F3EC`, Mürekkep `#111827` başlık, vurgu Koyu Kehribar `#B45309`, çizgi Sis `#CBD5E1` |
| Tasarım yerleşimi | Sol üstte seri kapsülü, ortada başlık (Inter Display Black 116 px), altında noktalı fiş çizgisi ve 2-3 mono fiş satırı, alt kenar tırtıklı, @tufazpos sağ altta |
| Kullanılacak ürün ekranı | Yok. Ankara'da izinli garson röportajları. |
| CTA | Yorumlara fikrini yaz |
| Anahtar kelimeler | garson, sesli sipariş, kafe |
| Alt metin | Ankara'da kafelerde çalışan garsonlara 'sesle sipariş verir misin' diye soruluyor; cevaplar altyazılı. |
| Görsel üretim promptu | Kullanılmaz: gerçek röportaj şart. İzin formu olmadan yüz yayınlanmaz. |
| A/B alternatifi | Hook B (#12 The Objection): '“Salon çok gürültülü, çalışmaz.” Belki. Sorduk.' Ölçüt: yorum sayısı. |
| Dosya | `assets/posts/G10_kapak.png`, senaryo: `10_REELS_SENARYOLARI.md` → R06 |

**Kapak metni:** "Sesle sipariş verir misin?" · Senaryonun tamamı, hook alternatifleri, çekim ve kurgu planı: `10_REELS_SENARYOLARI.md` → **R06**

**Instagram açıklaması** (kopyala-yapıştır):

```
Garson tuşa basıp '7'ye iki çay bir tost' dese, sipariş ekrana düşse ister misin? Yapmadan önce Ankara'da garsonlara sorduk.

Bas-Konuş adını verdiğimiz sesli sipariş özelliğini geliştiriyoruz. Henüz yok. Gürültülü salonda çalışır mı, garson utanır mı, patron güvenir mi; önce bunları soruyoruz.

Sen garson ya da işletme sahibiysen fikrini yorumlara yaz. Olumsuz cevaplar da işimize yarıyor.

#garson #kafeişletmeciliği #çaybahçesi #restoranyazılımı
```

Kontrol: ilk satır 124 karakter · toplam 450/2200 · 4 hashtag · Türkçe kontrol **HAZIR** · caption.py: arama ifadeleri metinde, uyarı yok

---

## G11 · Fiyatımızı yazıyoruz

**Format:** Carousel · **Seri:** AÇIK FİYAT · **Sabit:** hayır · **JTBD işi:** 1 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Güven ve itiraz karşılama. Rakiplerin çoğunun sakladığı fiyatı yazmak, uygun olmadığımız işletmeyi de söylemek. |
| Hedef müşteri | Karar aşamasındaki tüm segmentler. |
| Görsel başlık | Fiyatımızı yazıyoruz |
| Alt başlık | İçinde ne var, ne yok, kime uygun değiliz. |
| Renkler | Gece Laciverti `#0B1F3A` → `#071A33` degrade, beyaz başlık, tek rakam kehribar `#F59E0B` |
| Tasarım yerleşimi | Üstte seri kapsülü (sol üst, 96 px içeride), ortada 2-3 satırlık başlık (Inter Display Black 120 px), altında tek satır alt başlık (Inter 40 px, %80 beyaz), sağ altta eğik fiş parçası, sağ alt köşede @tufazpos |
| Kullanılacak ürün ekranı | Yok. |
| CTA | WhatsApp'tan KASA yaz |
| Anahtar kelimeler | adisyon programı, fiyat |
| Alt metin | Lacivert zeminde 'Fiyatımızı yazıyoruz' başlığı ve aylık fiyat. İçeride dahil olanlar, henüz olmayanlar ve uygun olmadığımız işletmeler listesi. |
| Görsel üretim promptu | Kullanılmaz. |
| A/B alternatifi | Kapak B: 'Kime uygun değiliz?' (merak). Ölçüt: profil ziyareti başına WhatsApp tıklaması. YAYIN KOŞULU: {{fiyat}} kararı verilmeden yayınlanmaz. |
| Dosya | `assets/posts/G11_kapak.png`, `assets/carousels/G11/` |

**Sayfa sayfa metin ve görsel kompozisyon** (8 sayfa, 1080x1350):

| # | Tür | Başlık | Metin | Görsel |
| --- | --- | --- | --- | --- |
| 1 | kapak | Fiyatımızı yazıyoruz | Ayda {{fiyat}} TL. İçinde ne var, ne yok. | Kapak düzeni (yukarıda) |
| 2 | baglam | Fiyat için telefon numarası vermen gerekmiyor. | Program arayan çoğu patron fiyatı öğrenmek için önce aranmayı kabul ediyor. Bizde öyle değil. | Kâğıt zemin, tek büyük cümle |
| 3 | icerik | İçinde olan | Masa planı, adisyon, QR menü, garson çağır, mutfak ve yazıcı, stok ve fire, rapor, personel yetkileri. | Kâğıt zemin, başlık + gövde + fiş satırları |
| 4 | icerik | Henüz olmayan | e-Fatura, e-Adisyon, Yemeksepeti, Getir ve Trendyol bağlantısı, yazarkasa POS bağlantısı henüz yok, planlıyoruz. Tarih netleşince buraya yazacağız. | Kâğıt zemin, başlık + gövde |
| 5 | icerik | Kurulum | {{kurulum bedeli veya dahil}}. Menünü biz giriyoruz. {{doğrula}} | Kâğıt zemin, başlık + gövde |
| 6 | icerik | Taahhüt | {{aylık / yıllık seçenek}}. Gidersen verin CSV olarak yanında. | Kâğıt zemin, başlık + gövde |
| 7 | icerik | Kime uygun değiliz | Paket servis cironun yarısından fazlaysa ya da GİB'den e-Adisyon bildirimi aldıysan (e-Adisyon henüz yok), bugün sana uygun değiliz. | Kâğıt zemin, başlık + gövde |
| 8 | cta | Kendi işletmen için hesaplayalım. | WhatsApp'tan KASA yaz, masa sayını söyle. | Lacivert zemin, anahtar kelime büyük |

**Instagram açıklaması** (kopyala-yapıştır):

```
Fiyatımız ayda {{fiyat}} TL. Öğrenmek için kimseye telefon numarası vermen gerekmiyor.

İçinde ne olduğunu, ne olmadığını ve kime uygun olmadığımızı da yazdık. e-Fatura, e-Adisyon ve yemek platformu bağlantıları henüz yok, planlıyoruz. Paket servis cironun yarısından fazlaysa bugün sana uygun değiliz.

Adisyon programı seçerken en çok sorulan soru fiyat; cevabını saklamak için bir neden göremiyoruz.

Kendi işletmen için hesaplamamızı istersen WhatsApp'tan KASA yaz.

#adisyonprogramı #restoranyazılımı #kafeişletmeciliği
```

Kontrol: ilk satır 86 karakter · toplam 524/2200 · 3 hashtag · Türkçe kontrol **HAZIR** · caption.py uyarısı: HOOK IS CONCRETE  0 number(s) or name(s) in the visible window - nothing checkable before the tap

---

## G12 · 15 dakika, kendi menünle

**Format:** Reels · **Seri:** DEMO · **Sabit:** hayır · **JTBD işi:** 1, 5 (bkz. 04 §1.4)

| Alan | İçerik |
| --- | --- |
| İçerik amacı | Dönüşüm. Demo davetini somutlaştırmak. |
| Hedef müşteri | Karar aşamasındaki kafe, çay bahçesi, kahvaltı salonu sahibi. |
| Görsel başlık | 15 dakika, kendi menünle |
| Alt başlık | Demo nasıl oluyor, baştan sona. |
| Renkler | Fiş Kâğıdı `#F6F3EC`, Mürekkep `#111827` başlık, vurgu Koyu Kehribar `#B45309`, çizgi Sis `#CBD5E1` |
| Tasarım yerleşimi | Sol üstte seri kapsülü, ortada başlık (Inter Display Black 116 px), altında noktalı fiş çizgisi ve 2-3 mono fiş satırı, alt kenar tırtıklı, @tufazpos sağ altta |
| Kullanılacak ürün ekranı | Ürün ekleme, masa açma, QR sipariş, rapor; gerçek bir menüyle (izinli). |
| CTA | Yorumlara KASA yaz |
| Anahtar kelimeler | demo, kafe, Ankara |
| Alt metin | Kâğıt zeminde '15 dakika, senin menün' başlığı. Videoda bir menü fotoğrafının sisteme girilmesi ve bir masanın baştan sona hesabı. |
| Görsel üretim promptu | Kullanılmaz: gerçek ekran kaydı. |
| A/B alternatifi | Hook B (#20 Permission): 'Demo için ofise gelmene gerek yok.' Ölçüt: KASA yorumu / erişim. |
| Dosya | `assets/posts/G12_kapak.png`, senaryo: `10_REELS_SENARYOLARI.md` → R07 |

**Kapak metni:** "15 dakika, senin menün" · Senaryonun tamamı, hook alternatifleri, çekim ve kurgu planı: `10_REELS_SENARYOLARI.md` → **R07**

**Instagram açıklaması** (kopyala-yapıştır):

```
Demo dediğimiz şey 15 dakika ve senin menünle oluyor. Videoda baştan sona gösterdim.

Önce menünün fotoğrafını WhatsApp'tan atıyorsun. Demoda o menü yüklü geliyor: bir masa açıyoruz, QR'dan sipariş veriyoruz, mutfağa düşürüyoruz, hesabı alıyoruz, sonra raporda o siparişin kârına bakıyoruz.

Kafe, çay bahçesi ve kahvaltı salonları için. Ankara'daysan yerinde de yapabiliyoruz.

Yorumlara KASA yaz, menünü isteyelim.

#adisyonprogramı #kafeişletmeciliği #restoranyazılımı #ankara
```

Kontrol: ilk satır 84 karakter · toplam 479/2200 · 4 hashtag · Türkçe kontrol **HAZIR** · caption.py: arama ifadeleri metinde, uyarı yok

---
