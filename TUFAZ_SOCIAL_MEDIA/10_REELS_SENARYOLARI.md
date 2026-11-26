# 10 · Reels Senaryoları (20 tam senaryo)

Bu dosya `tools/reels.json` dosyasından üretilir (`python3 tools/build_10.py`). Her senaryoda:

- 3 hook, farklı formüllerle (`skills/ig-reel/hooks.json`), `hookscore.py` ile **gerçekten** sıralandı.
- Konuşma metni `beats.py --wpm 140` ile zamanlandı (Türkçe kelimeler uzun olduğu için 165 yerine 140).
- Bütün metin `tools/tr_kontrol.py`'den geçti.

> **Puanlar hakkında dürüst not:** Skill paketindeki `beats.py` ve `hookscore.py` kelimeleri `[A-Za-z0-9]` kalıbıyla sayıyor; Türkçe harfli kelimeler bölünüyor ("çay" → "ay"). Ayrıca gerilim, hitap ve selamlama sözlükleri İngilizce. Bu yüzden iki araç, orijinal dosyalara dokunmadan `tools/tr_hook_araclari.py` katmanıyla çalıştırıldı (Unicode kelime sayımı, Türkçe sayı/para kelimeleri, gerilim kökleri, "merhaba/selam" cezası, "sen/-sın" hitabı). Türkçenin ek yapısı yüzünden sözlük eşleşmesi yaklaşık; puan **sıralama** için kullanıldı. Skill README'si de aracın iyi hook'ları birbirinden ayırmada zayıf olduğunu (AUC 0,56) açıkça yazıyor; asıl karar 3 saniye tutma grafiğiyle verilir.

> **`{{...}}` olan senaryolar** (R06, R10, R17, R20) gerçek röportaj, gerçek menü rakamı veya gerçek test sonucu gelmeden çekilmez.

## Ortak çekim ve kurgu kuralları

- Dikey 1080x1920, telefonla. Yazılar y=250 ile y=1440 arasında, sağdan 230 px boş.
- 0. karede hook yazısı ekranda. Logo, selam, giriş yok. Logo yalnızca son karede küçük.
- Her vuruşta kare değişir (kesme, zoom, açı). Ekran kayıtlarında ilgili bölgeye %140 zoom + mavi vurgu kutusu.
- Konuşmanın tamamı ekrana gömülü altyazı (Inter Bold, beyaz, siyah %60 kutu). Seslendirme metni = altyazı metni.
- Son cümle ilk cümledeki bir kelimeyi tekrarlar (döngü).
- **Müzik:** İşletme hesabında popüler müzik kataloğu ticari kullanım kapsamında değil. Yalnızca Meta Ses Koleksiyonu (telifsiz, ticari kullanıma açık, sadece Meta platformlarında geçerli) veya lisansı satın alınmış parça. Reklama dönüştürülecek videolarda bu şart. Aynı video TikTok/YouTube'a gidecekse Ses Koleksiyonu parçası kullanılamaz; telifsiz kütüphane lisansı alınır.
- Kurgu: CapCut veya Instagram Edits. Kapak ayrıca seçilir (`assets/reels/`).

---

## R01 · Neden bir adisyon programı daha?

| | |
| --- | --- |
| Kategori | Güven / kurucu |
| Hedef müşteri | Profile ilk gelen herkes |
| Ürün durumu | Yalnızca kurucu konuşuyor; ürün iddiası yok |
| Tahmini süre | 27.4s (hedef 30 sn) |
| Bağlı gönderi | G02 |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 59.0 OK | #12 The Objection | "Bir adisyon programı daha mı?" Evet. Nedeni şu. | NEDEN BİR TANE DAHA |
| 2 | 42.0 WEAK | #22 Contrarian Flip | Piyasada onlarca adisyon programı var. Biz bir tane daha yaptık. | BİR PROGRAM DAHA? |
| 3 | 27.6 WEAK | #22 Contrarian Flip | Onlarca adisyon programı var. | BİR PROGRAM DAHA? |

**Seçilen açılış:** "Onlarca adisyon programı var." (1. sıradaki değil; videonun 0. karesindeki fiziksel sahneyle en iyi eşleşen hook seçildi)

**Alternatif açılış (A/B, Deneme Reels):** "Piyasada onlarca adisyon programı var. Biz bir tane daha yaptık." · ekranda: BİR PROGRAM DAHA?

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 1.7 sn | Onlarca adisyon programı var. | Kurucu, kafe tezgâhının önünde, göğüs planı, telefon dikey | **BİR PROGRAM DAHA?** |
| 0:01.7 | 2.1 sn | Biz bir tane daha yaptık. | Kurucu hafifçe gülümsüyor, yakın plan | **BİR TANE DAHA** |
| 0:03.9 | 3.9 sn | Çünkü kafe sahipleri bize hep aynı iki şeyi söyledi. | Yakın plan, el iki parmak gösteriyor | **2 ŞEY** |
| 0:07.7 | 3.0 sn | Birincisi: akşam kasa tutmuyor, nedenini gösteren yok. | Kasada sayılan bozuk paralar, üstten çekim | **KASA TUTMUYOR** |
| 0:10.7 | 3.0 sn | İkincisi: bir sorun olunca telefonu açan yok. | Masada çalan, açılmayan telefon | **TELEFONU AÇAN YOK** |
| 0:13.7 | 3.4 sn | TUFAZ'ı Ankara'da bu iki derdi çözmek için yapıyoruz. | Kurucu yürürken, arka planda sokak | **ANKARA** |
| 0:17.1 | 2.6 sn | Fiyatımızı yazıyoruz, demoyu da ben yapıyorum. | Kurucu tablet tutuyor, ekranda masa planı | **DEMOYU BEN YAPIYORUM** |
| 0:19.7 | 2.1 sn | Sen en çok neye kızıyorsun? | Kurucu kameraya, sakin | **NEYE KIZIYORSUN?** |
| 0:21.9 | 3.0 sn | Yorumlara yaz, her birine ben cevap vereceğim. | Kurucu kameraya, sakin (açı değişir) | **NEYE KIZIYORSUN?** |
| 0:24.9 | 2.6 sn | Bu yüzden bir adisyon programı daha. | Başa dönen kadraj, döngü | **BİR PROGRAM DAHA?** |

`beats.py` notları:

- Beat 1 has no number and no name in it. Hooks without something checkable are the ones that get scrolled.
- Beats 7-9 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "adisyon, programı" from the hook. Second watches are free reach.
- Length is on target (27.4s against 30.0s).

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Müzik yok veya Meta Ses Koleksiyonu'ndan çok alçak akustik altlık. Ortam sesi: kafe uğultusu.

**Kapak:** "Neden bir program daha?" (`assets/reels/R01_kapak.png`)

**CTA:** Yorumlara en çok neye kızdığını yaz

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Piyasada onlarca adisyon programı var, biliyoruz. Neden bir tane daha yaptığımızı 30 saniyede anlattım.

Kısaca: kafe ve çay bahçesi sahipleri bize hep aynı şeyi söyledi. Program çok, ama akşam kasa tutmayınca nedenini gösteren yok. Telefonu açan da yok.

TUFAZ'ı Ankara'da, bu iki derdi çözmek için yapıyoruz. Fiyatımızı yazıyoruz, demoyu kendimiz yapıyoruz.

Sen en çok neye kızıyorsun? Yorumlara yaz, her birine ben cevap vereceğim.

#adisyonprogramı #kafeişletmeciliği #ankara
```

**Reklama dönüştürülebilirlik:** Yüksek. Yeniden hedefleme (profil ziyaretçisi) reklamı olarak kullanılır; güven boşluğunu kapatır.

---

## R02 · Kasa neden tutmuyor?

| | |
| --- | --- |
| Kategori | Kâr kayıpları |
| Hedef müşteri | Kafe ve kahvaltı salonu sahibi |
| Ürün durumu | Eğitim; TUFAZ'da var olan kayıtlar: iptal nedeni, fire, ödeme tipi (PİLOT) |
| Tahmini süre | 24.9s (hedef 32 sn) |
| Bağlı gönderi | G03 |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 83.0 STRONG | #1 Cost Confession | Kasada 340 lira eksik. | ₺340 EKSİK |
| 2 | 61.8 OK | #3 Nobody Tells You | Kasa kapanışında kimsenin söylemediği şey: açığın çoğu hırsızlık değil. | HIRSIZLIK DEĞİL |
| 3 | 60.2 OK | #1 Cost Confession | Kasada 340 lira eksik. | ₺340 EKSİK |

**Seçilen açılış:** "Kasada 340 lira eksik." (1. sıradaki değil; videonun 0. karesindeki fiziksel sahneyle en iyi eşleşen hook seçildi)

**Alternatif açılış (A/B, Deneme Reels):** "Kasada 340 lira eksik. Kimse almadım diyor. Büyük ihtimalle doğru söylüyorlar." · ekranda: ₺340 EKSİK

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 1.7 sn | Kasada 340 lira eksik. | Kapanışta tezgâh, para sayan eller, 0. karede yazı | **₺340 EKSİK** |
| 0:01.7 | 3.0 sn | Kimse almadım diyor. Büyük ihtimalle doğru söylüyorlar. | Ekip yüzleri, bulanık arka plan | **KİMSE ALMADI** |
| 0:04.7 | 3.4 sn | Açığın çoğu hırsızlık değil, kayıtsızlık. 4 yerden çıkıyor. | Kurucu kameraya | **4 YER** |
| 0:08.1 | 2.1 sn | Bir: müdavime ikram çay. Yazılmadı. | Çay bardağı masaya konuyor | **1 · İKRAM** |
| 0:10.3 | 3.0 sn | İki: yanan tost çöpe gitti. Fire yazılmadı. | Tost çöpe atılıyor | **2 · FİRE** |
| 0:13.3 | 2.1 sn | Üç: kartla ödendi, nakit yazıldı. | Kart okuyucu ve nakit yan yana | **3 · ÖDEME TİPİ** |
| 0:15.4 | 3.4 sn | Dört: 7 numara ödemeden kalktı, yoğunlukta kimse görmedi. | Boş masa, üstünde fincanlar | **4 · ÖDENMEYEN MASA** |
| 0:18.9 | 3.9 sn | Bu dördünü ortağına gönder, bu akşam kapanışta birlikte bakın. | Kurucu telefonu uzatıyor | **ORTAĞINA GÖNDER** |
| 0:22.7 | 2.1 sn | Belki o 340 lira bulunur. | Para sayan eller, döngü | **₺340** |

`beats.py` notları:

- Loops: the last beat repeats "340, lira" from the hook. Second watches are free reach.
- 7.1s under target. Either add 16 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Ses Koleksiyonu'ndan gergin, düşük tempolu altlık. SFX: yazarkasa fiş sesi her maddede.

**Kapak:** "Kasa neden tutmuyor?" (`assets/reels/R02_kapak.png`)

**CTA:** Ortağına / kasiyerine gönder

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Kasa kapanışında açık çıkıyorsa çoğu zaman hırsızlık değil, kayıtsızlıktır. Videoda en sık 4 nedeni saydım.

İkram yazılmıyor, fire yazılmıyor, kartla nakit karışıyor, ödemeden kalkan masa fark edilmiyor. Dördü de kafe ve restoranlarda her gün oluyor.

Bu listeyi ortağına veya kasiyerine gönder, bu akşam kapanışta birlikte bakın.

#kafeişletmeciliği #restoranişletmeciliği #kasakapanışı
```

**Reklama dönüştürülebilirlik:** Çok yüksek. Ankara soğuk kitle reklamının ana kreatifi (ThruPlay veya Mesaj hedefi).

---

## R03 · El kaldırmaya son

| | |
| --- | --- |
| Kategori | Ürün ekran kaydı |
| Hedef müşteri | Kafe, çay bahçesi, kahvaltı salonu |
| Ürün durumu | QR menü, garson çağır, hesap iste: PİLOT (prototipte çalışıyor) |
| Tahmini süre | 23.1s (hedef 26 sn) |
| Bağlı gönderi | G05 |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 54.8 OK | #18 Cold Open Demo | Müşteri parmağıyla 'Hesap İste'ye basıyor. Kasada şu oluyor. | HESAP İSTE |
| 2 | 52.4 OK | #18 Cold Open Demo | Müşteri Hesap İste'ye basıyor. | HESAP İSTE |
| 3 | 39.2 WEAK | #13 Before And After, On Screen | El kaldıran müşteri, görmeyen garson. Bir de bu var. | ESKİSİ / YENİSİ |

**Seçilen açılış:** "Müşteri Hesap İste'ye basıyor." (1. sıradaki değil; videonun 0. karesindeki fiziksel sahneyle en iyi eşleşen hook seçildi)

**Alternatif açılış (A/B, Deneme Reels):** "Müşteri parmağıyla 'Hesap İste'ye basıyor. Kasada şu oluyor." · ekranda: HESAP İSTE

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 1.7 sn | Müşteri Hesap İste'ye basıyor. | Telefon ekranına yakın plan, parmak butona basıyor | **HESAP İSTE** |
| 0:01.7 | 1.3 sn | Kasada şu oluyor. | Kasaya hızlı geçiş | **KASADA** |
| 0:03.0 | 3.4 sn | Masa 4'ün rengi değişti. Garson nereye gideceğini biliyor. | Kasa ekranında masa planı, Masa 4 vurgulu | **MASA 4** |
| 0:06.4 | 2.6 sn | Müşteri masadaki QR'ı okutup menüyü açıyor. | Masadaki QR standı, telefon kamerası | **QR OKUT** |
| 0:09.0 | 3.0 sn | Garson çağırabiliyor, hesap isteyebiliyor, isterse sipariş veriyor. | Telefonda üç buton sırayla | **3 BUTON** |
| 0:12.0 | 3.4 sn | Masası çok, garsonu az olan işletmeler için yaptık. | Çay bahçesi geniş plan, 40 masa | **40 MASA, 3 GARSON** |
| 0:15.4 | 1.7 sn | Çay bahçesi, kahvaltı salonu. | Çay bahçesi geniş plan, 40 masa (açı değişir) | **40 MASA, 3 GARSON** |
| 0:17.1 | 3.0 sn | Kendi masalarında denemek istersen yorumlara KASA yaz. | Kurucu kameraya | **YORUMA: KASA** |
| 0:20.1 | 3.0 sn | Bir daha kimse hesap için el kaldırmasın. | Telefon, Hesap İste butonu, döngü | **HESAP İSTE** |

`beats.py` notları:

- Beats 4-6 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "hesap" from the hook. Second watches are free reach.
- 2.9s under target. Either add 6 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Ses Koleksiyonu'ndan hafif, pozitif ritim. SFX: buton dokunuşu, kasa bildirimi.

**Kapak:** "El kaldırmaya son" (`assets/reels/R03_kapak.png`)

**CTA:** Yorumlara KASA yaz

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Müşteri el kaldırıyor, garson görmüyor, masa bekliyor. Bunu QR menüyle nasıl kestiğimizi gerçek telefonla gösterdim.

Masadaki QR'ı okutan müşteri menüyü açıyor, garson çağırma ya da hesap isteme butonuna basıyor. Kasadaki ekranda o masanın durumu anında değişiyor.

Çay bahçesi ve kahvaltı salonu gibi masası çok, garsonu az işletmeler için yaptık.

Kendi masalarında denemek istersen yorumlara KASA yaz.

#qrmenü #kafeişletmeciliği #çaybahçesi #adisyonprogramı
```

**Reklama dönüştürülebilirlik:** Yüksek. Çay bahçesi sezon öncesi (Mart-Nisan) reklamı. Koşul: gerçek TUFAZ markalı ekran.

---

## R04 · Masa saatini kim tutuyor?

| | |
| --- | --- |
| Kategori | Eğlence işletmeleri |
| Hedef müşteri | Okey / oyun salonu, kahvehane |
| Ürün durumu | TUFAZ Play GELİŞTİRMEDE; video araştırma amaçlı |
| Tahmini süre | 26.1s (hedef 28 sn) |
| Bağlı gönderi | G07 |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 62.6 OK | #14 The Callout | Gece 2. Kapanış. Hesap tutmuyor. | GECE 02:00 |
| 2 | 49.2 WEAK | #16 The Verbatim Question | "7 numara kaç saattir oynuyor?" Kapanışta bunu kim hatırlıyor? | 7 NUMARA KAÇ SAAT? |
| 3 | 28.2 WEAK | #14 The Callout | Okey salonu işletenler, bu video sizin için. | OKEY SALONU |

**Seçilen açılış:** "Gece 2. Kapanış. Hesap tutmuyor."

**Alternatif açılış (A/B, Deneme Reels):** "Okey salonu işletenler, bu video sizin için." · ekranda: OKEY SALONU

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 2.1 sn | Gece 2. Kapanış. Hesap tutmuyor. | LED saat 02:00, okey masası üstten, düşük ışık | **GECE 02:00** |
| 0:02.1 | 3.0 sn | 3 çay, 2 saat oyun, 1 tost. | Masadaki çay bardakları ve taşlar | **3 ÇAY · 2 SAAT · 1 TOST** |
| 0:05.1 | 2.1 sn | Okey salonu işletenlere sormak istiyorum. | Kurucu salonun köşesinde, kameraya | **OKEY SALONU** |
| 0:07.3 | 1.7 sn | Masa saatini nasıl tutuyorsun? | Defter, kalem, duvar saati sırayla | **DEFTER? KAFA? PROGRAM?** |
| 0:09.0 | 2.6 sn | Defter mi, kafadan mı, program mı? | Defter, kalem, duvar saati sırayla (açı değişir) | **DEFTER? KAFA? PROGRAM?** |
| 0:11.6 | 3.9 sn | Oyun ücreti ile içecek hesabı akşam birbirine karışıyor mu? | Masada çay bardakları ve taşlar | **KARIŞIYOR MU?** |
| 0:15.4 | 2.6 sn | Bu segment için TUFAZ Play'i geliştiriyoruz. | Kurucu, dürüst ve sakin | **HENÜZ YOK · SORUYORUZ** |
| 0:18.0 | 1.7 sn | Henüz yok, önce soruyoruz. | Kurucu, dürüst ve sakin (açı değişir) | **HENÜZ YOK · SORUYORUZ** |
| 0:19.7 | 1.7 sn | Yorumlara nasıl tuttuğunu yaz. | Kurucu kameraya | **YORUMA YAZ** |
| 0:21.4 | 2.6 sn | En çok gelen yönteme göre tasarlayacağız. | Kurucu kameraya (açı değişir) | **YORUMA YAZ** |
| 0:24.0 | 2.1 sn | Çünkü gece 2'de hesap tutmalı. | LED saat 02:00, döngü | **02:00** |

`beats.py` notları:

- Beats 3-5 have nothing concrete in them. Put a number, a name or a price in one of them.
- Beats 8-10 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "gece, hesap" from the hook. Second watches are free reach.
- Length is on target (26.1s against 28.0s).

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Gece havası, düşük bas; Ses Koleksiyonu. SFX: taş sesi.

**Kapak:** "Masa saatini kim tutuyor?" (`assets/reels/R04_kapak.png`)

**CTA:** Yorumlara yöntemini yaz

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Okey salonu ya da oyun salonu işletenlere sorum var: masa saatini ve oyun ücretini nasıl tutuyorsun?

Defter mi, kafadan mı, bir program mı? Gece 2'de kapanışta 3 çay, 2 saat oyun ve 1 tost aynı hesapta karışıyor mu?

Bu segment için TUFAZ Play'i geliştiriyoruz ve önce sizin nasıl çalıştığınızı öğrenmek istiyoruz. Henüz yok, satmıyoruz, soruyoruz.

Yorumlara nasıl tuttuğunu yaz. En çok gelen yönteme göre tasarlayacağız.

#okeysalonu #kahvehane #oyunsalonu #adisyonprogramı
```

**Reklama dönüştürülebilirlik:** Orta. Anket reklamı olarak (Etkileşim hedefi) segment büyüklüğünü ölçmek için düşük bütçeyle.

---

## R05 · Çay ocağa, tost mutfağa

| | |
| --- | --- |
| Kategori | Sipariş karmaşası |
| Hedef müşteri | Kafe, kahvaltı salonu, küçük restoran |
| Ürün durumu | Kategoriye göre yazıcı yönlendirme ve KDS: PİLOT. Fiziksel yazıcı testi şart |
| Tahmini süre | 19.7s (hedef 25 sn) |
| Bağlı gönderi | G08 |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 54.8 OK | #18 Cold Open Demo | Tek sipariş, iki yazıcı. İzle. | 1 SİPARİŞ · 2 YAZICI |
| 2 | 40.8 WEAK | #2 Negative Command | Siparişi mutfağa elle taşımayı bırak. | ELLE TAŞIMA |
| 3 | 39.2 WEAK | #13 Before And After, On Screen | Elden ele dolaşan sipariş kâğıdı. Bir de bu. | ESKİSİ / YENİSİ |

**Seçilen açılış:** "Tek sipariş, iki yazıcı. İzle."

**Alternatif açılış (A/B, Deneme Reels):** "Elden ele dolaşan sipariş kâğıdı. Bir de bu." · ekranda: ESKİSİ / YENİSİ

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 2.1 sn | Tek sipariş, iki yazıcı. İzle. | Tablet, parmak siparişi gönderiyor | **1 SİPARİŞ · 2 YAZICI** |
| 0:02.1 | 2.1 sn | İki çay, bir kaşarlı tost. | Ekranda ürünler sepete ekleniyor | **2 ÇAY · 1 TOST** |
| 0:04.3 | 1.7 sn | Çay fişi ocaktan çıkıyor. | Çay ocağının yanındaki yazıcıdan fiş | **ÇAY → OCAK** |
| 0:06.0 | 1.3 sn | Tost fişi mutfaktan. | Mutfaktaki yazıcıdan fiş | **TOST → MUTFAK** |
| 0:07.3 | 3.9 sn | Kâğıt elden ele dolaşmıyor. Ocakçı tostu, mutfak çayı beklemiyor. | Buruşuk kâğıt çöpe, kesme | **ELDEN ELE YOK** |
| 0:11.1 | 3.9 sn | Her kategori kendi yazıcısına ya da mutfak ekranına gidiyor. | Ayarlar ekranında kategori-yazıcı eşleşmesi | **KATEGORİ → YAZICI** |
| 0:15.0 | 3.0 sn | Senin mutfağında kaç yazıcı var? Yorumlara yaz. | Kurucu kameraya | **KAÇ YAZICI?** |
| 0:18.0 | 1.7 sn | Bir sipariş, iki yazıcı. | İki fiş yan yana, döngü | **1 · 2** |

`beats.py` notları:

- Loops: the last beat repeats "iki, sipariş, yazıcı" from the hook. Second watches are free reach.
- 5.3s under target. Either add 12 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Ritmik, mutfak temposunda; Ses Koleksiyonu. SFX: termal yazıcı sesi (gerçek kayıt).

**Kapak:** "Çay ocağa, tost mutfağa" (`assets/reels/R05_kapak.png`)

**CTA:** Yorumlara yazıcı sayısını yaz

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Garson tek sipariş giriyor: 2 çay, 1 kaşarlı tost. Çay fişi ocaktan, tost fişi mutfaktan çıkıyor.

Videoda gerçek adisyon yazıcısıyla gösterdim.

TUFAZ'da her kategori kendi yazıcısına ya da mutfak ekranına gider. Kâğıt elden ele dolaşmaz, ocakçı tostu, mutfak çayı beklemez.

Kahvaltı salonu ve kafelerde yoğun saatte en çok karışan yer burası.

Senin mutfağında kaç yazıcı var? Yorumlara yaz.

#mutfakekranı #kafeişletmeciliği #kahvaltısalonu #adisyonprogramı
```

**Reklama dönüştürülebilirlik:** Yüksek. Kahvaltı salonu ve kafe hedefli; ürün gösterimi olduğu için yeniden hedeflemede güçlü.

---

## R06 · Garsona sesle sipariş?

| | |
| --- | --- |
| Kategori | Sesli sipariş (yapım günlüğü) |
| Hedef müşteri | Kafe, çay bahçesi sahibi; garsonlar |
| Ürün durumu | Bas-Konuş GELİŞTİRMEDE. Video gerçek röportaj; izin formu şart |
| Tahmini süre | 24.9s (hedef 35 sn) |
| Bağlı gönderi | G10 |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 75.8 STRONG | #12 The Objection | "Salon çok gürültülü, sesle sipariş çalışmaz." Belki. Garsonlara sorduk. | ÇALIŞMAZ MI? |
| 2 | 53.4 OK | #16 The Verbatim Question | Garsona sorduk: tuşa basıp '7'ye iki çay' desen, ekrana düşse ister misin? | İSTER MİSİN? |
| 3 | 37.8 WEAK | #12 The Objection | Garsona sorduk: sesle sipariş ister misin? | İSTER MİSİN? |

**Seçilen açılış:** "Garsona sorduk: sesle sipariş ister misin?" (1. sıradaki değil; videonun 0. karesindeki fiziksel sahneyle en iyi eşleşen hook seçildi)

**Alternatif açılış (A/B, Deneme Reels):** ""Salon çok gürültülü, sesle sipariş çalışmaz." Belki. Garsonlara sorduk." · ekranda: ÇALIŞMAZ MI?

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 2.6 sn | Garsona sorduk: sesle sipariş ister misin? | Mikrofon uzatılmış, garson sırtı dönük ya da izinli yüz | **İSTER MİSİN?** |
| 0:02.6 | 3.4 sn | Tuşa basıp yediye iki çay desen, ekrana düşse? | Garsonun eli, telefonda tuşa basma taklidi | **7'YE 2 ÇAY** |
| 0:06.0 | 1.7 sn | {{garson 1 cevabı, birebir}} | Garson 1 röportaj | **{{kısa alıntı}}** |
| 0:07.7 | 1.7 sn | {{garson 2 cevabı, birebir}} | Garson 2 röportaj | **{{kısa alıntı}}** |
| 0:09.4 | 2.1 sn | {{olumsuz bir cevap da konur}} | Garson 3 | **{{kısa alıntı}}** |
| 0:11.6 | 0.9 sn | Bas-Konuş'u geliştiriyoruz. | Kurucu, kafe gürültüsünün ortasında | **HENÜZ YOK** |
| 0:12.4 | 0.9 sn | Henüz yok. | Kurucu, kafe gürültüsünün ortasında (açı değişir) | **HENÜZ YOK** |
| 0:13.3 | 3.9 sn | Gürültüde çalışır mı, garson utanır mı, önce bunu soruyoruz. | Kurucu, kafe gürültüsünün ortasında (açı değişir) (açı değişir) | **ÖNCE SORUYORUZ** |
| 0:17.1 | 3.9 sn | Sen garson ya da işletme sahibiysen fikrini yorumlara yaz. | Kurucu kameraya | **FİKRİN?** |
| 0:21.0 | 2.1 sn | Olumsuz cevaplar da işimize yarıyor. | Kurucu kameraya (açı değişir) | **FİKRİN?** |
| 0:23.1 | 1.7 sn | Sesle sipariş, ister misin? | İlk kadraj, döngü | **İSTER MİSİN?** |

`beats.py` notları:

- Beat 1 has no number and no name in it. Hooks without something checkable are the ones that get scrolled.
- Beats 7-9 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "ister, misin, sesle" from the hook. Second watches are free reach.
- 10.1s under target. Either add 23 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Müzik yok; gerçek kafe sesi bilinçli bırakılır (gürültü konunun parçası).

**Kapak:** "Sesle sipariş verir misin?" (`assets/reels/R06_kapak.png`)

**CTA:** Yorumlara fikrini yaz

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Garson tuşa basıp '7'ye iki çay bir tost' dese, sipariş ekrana düşse ister misin? Yapmadan önce Ankara'da garsonlara sorduk.

Bas-Konuş adını verdiğimiz sesli sipariş özelliğini geliştiriyoruz. Henüz yok. Gürültülü salonda çalışır mı, garson utanır mı, patron güvenir mi; önce bunları soruyoruz.

Sen garson ya da işletme sahibiysen fikrini yorumlara yaz. Olumsuz cevaplar da işimize yarıyor.

#garson #kafeişletmeciliği #çaybahçesi #restoranyazılımı
```

**Reklama dönüştürülebilirlik:** Düşük. Organik kalır; ürün yokken reklam verilmez.

---

## R07 · 15 dakika, kendi menünle

| | |
| --- | --- |
| Kategori | Satış odaklı |
| Hedef müşteri | Karar aşamasındaki sahip |
| Ürün durumu | Ürün ekleme, masa, QR sipariş, rapor: PİLOT |
| Tahmini süre | 23.6s (hedef 30 sn) |
| Bağlı gönderi | G12 |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 80.8 STRONG | #20 Permission | Demo için ofise gelmene gerek yok. 15 dakika, senin menün. | 15 DAKİKA |
| 2 | 75.8 STRONG | #5 Time Collapse | Bir menüyü sisteme girmek bize 10 dakika sürüyor. Sonrası 5 dakika. | 10 + 5 DK |
| 3 | 56.0 OK | #20 Permission | 15 dakika, senin menün. | 15 DAKİKA |

**Seçilen açılış:** "15 dakika, senin menün." (1. sıradaki değil; videonun 0. karesindeki fiziksel sahneyle en iyi eşleşen hook seçildi)

**Alternatif açılış (A/B, Deneme Reels):** "Demo için ofise gelmene gerek yok. 15 dakika, senin menün." · ekranda: 15 DAKİKA

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 1.7 sn | 15 dakika, senin menün. | Telefonda WhatsApp, menü fotoğrafı gönderiliyor | **15 DAKİKA** |
| 0:01.7 | 2.6 sn | Demo için ofise gelmene gerek yok. | Kurucu kafede, rahat | **OFİSE GELME** |
| 0:04.3 | 2.1 sn | Önce menünün fotoğrafını WhatsApp'tan atıyorsun. | Menü fotoğrafı yakın plan | **1 · MENÜ FOTOĞRAFI** |
| 0:06.4 | 1.7 sn | Biz o menüyü yüklüyoruz. | Ürün ekranında ürünler beliriyor | **2 · SENİN FİYATIN** |
| 0:08.1 | 2.6 sn | Senin latten, senin tostun, senin fiyatın. | Ürün ekranında ürünler beliriyor (açı değişir) | **2 · SENİN FİYATIN** |
| 0:10.7 | 3.4 sn | Bir masa açıyoruz, QR'dan sipariş veriyoruz, mutfağa düşürüyoruz. | Masa planı, QR, mutfak ekranı hızlı kesme | **3 · MASA · QR · MUTFAK** |
| 0:14.1 | 3.9 sn | Hesabı alıyoruz, sonra raporda o 3 siparişin kârına bakıyoruz. | Rapor ekranında kâr satırı | **4 · KÂR** |
| 0:18.0 | 1.7 sn | Ankara'daysan yerinde de yapıyoruz. | Kurucu kafeye giriyor | **ANKARA'DA YERİNDE** |
| 0:19.7 | 2.1 sn | Yorumlara KASA yaz, menünü isteyelim. | Kurucu kameraya | **YORUMA: KASA** |
| 0:21.9 | 1.7 sn | 15 dakika. Senin menün. | Menü fotoğrafı, döngü | **15 DAKİKA** |

`beats.py` notları:

- Beats 2-4 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "15, dakika, menün" from the hook. Second watches are free reach.
- 6.4s under target. Either add 14 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Ses Koleksiyonu'ndan orta tempolu, temiz altlık.

**Kapak:** "15 dakika, senin menün" (`assets/reels/R07_kapak.png`)

**CTA:** Yorumlara KASA yaz

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Demo dediğimiz şey 15 dakika ve senin menünle oluyor. Videoda baştan sona gösterdim.

Önce menünün fotoğrafını WhatsApp'tan atıyorsun. Demoda o menü yüklü geliyor: bir masa açıyoruz, QR'dan sipariş veriyoruz, mutfağa düşürüyoruz, hesabı alıyoruz, sonra raporda o siparişin kârına bakıyoruz.

Kafe, çay bahçesi ve kahvaltı salonları için. Ankara'daysan yerinde de yapabiliyoruz.

Yorumlara KASA yaz, menünü isteyelim.

#adisyonprogramı #kafeişletmeciliği #restoranyazılımı #ankara
```

**Reklama dönüştürülebilirlik:** Çok yüksek. Sıcak kitle (video izleyen, profil ziyaretçisi) için WhatsApp'a tıklama reklamı.

---

## R08 · Ödemeden kalkan masa

| | |
| --- | --- |
| Kategori | Kâr kayıpları |
| Hedef müşteri | Kahvaltı salonu, kafe |
| Ürün durumu | Masa planı ve 'Hesap Bekliyor' durumu: PİLOT |
| Tahmini süre | 24.4s (hedef 27 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 59.6 OK | #21 Mid-Sentence Start | Ve kalktıklarında masada sadece 4 fincan vardı. | SADECE FİNCAN |
| 2 | 59.0 OK | #1 Cost Confession | Pazar sabahı bir masa ödemeden kalktı. 680 lira. | ₺680 |
| 3 | 44.4 WEAK | #21 Mid-Sentence Start | ...ve kalktıklarında masada sadece fincanlar vardı. | MASADA SADECE FİNCAN |

**Seçilen açılış:** "Ve kalktıklarında masada sadece 4 fincan vardı."

**Alternatif açılış (A/B, Deneme Reels):** "...ve kalktıklarında masada sadece fincanlar vardı." · ekranda: MASADA SADECE FİNCAN

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 3.0 sn | Ve kalktıklarında masada sadece 4 fincan vardı. | Boş masa, fincanlar, 0. karede yazı | **SADECE FİNCAN** |
| 0:03.0 | 2.1 sn | Pazar sabahı, 30 masa dolu. | Kalabalık kahvaltı salonu, hızlı geçiş | **30 MASA** |
| 0:05.1 | 3.0 sn | Kim ödedi, kim ödemedi, akşam kasadan öğreniyorsun. | Kalabalık kahvaltı salonu, hızlı geçiş (açı değişir) | **30 MASA** |
| 0:08.1 | 3.0 sn | Masa planında her masanın bir rengi var. | Masa planı ekranı | **RENK = DURUM** |
| 0:11.1 | 1.7 sn | Boş, dolu, hesap bekliyor. | Masa renkleri tek tek vurgulu | **ÖDENENE KADAR** |
| 0:12.9 | 2.6 sn | Ödenmeyen masa ödenene kadar rengini değiştirmiyor. | Masa renkleri tek tek vurgulu (açı değişir) | **ÖDENENE KADAR** |
| 0:15.4 | 3.0 sn | Garson 30 masaya değil, tek ekrana bakıyor. | Garson elinde tablet | **EKRANA BAK** |
| 0:18.4 | 3.0 sn | Hafta sonu yoğunsa bu videoyu müdürüne gönder. | Kurucu kameraya | **MÜDÜRÜNE GÖNDER** |
| 0:21.4 | 3.0 sn | Bir dahaki sefere masada sadece fincan kalmasın. | Boş masa, döngü | **SADECE FİNCAN** |

`beats.py` notları:

- Beats 3-5 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "fincan, masada, sadece" from the hook. Second watches are free reach.
- Length is on target (24.4s against 27.0s).

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Ses Koleksiyonu, gerilimli giriş, sakin çözüm.

**Kapak:** "Ödemeden kalktılar" (`assets/reels/R08_kapak.png`)

**CTA:** Müdürüne gönder

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Hafta sonu kahvaltı salonunda en çok kaçan para, ödemeden kalkan masa. Videoda masa planının bunu nasıl görünür yaptığını gösterdim.

Boş, dolu, hesap bekliyor. Ödenmeyen masa ödenene kadar rengini değiştirmiyor.

Hafta sonu yoğunsa bu videoyu müdürüne gönder.

#kahvaltısalonu #kafeişletmeciliği #adisyonprogramı
```

**Reklama dönüştürülebilirlik:** Yüksek. Kahvaltı salonu hedefli hafta sonu öncesi (perşembe-cuma) reklam.

---

## R09 · "Defter yeter."

| | |
| --- | --- |
| Kategori | Rakiplerden farklılaşma / itiraz |
| Hedef müşteri | Çay bahçesi, küçük kafe (programsız) |
| Ürün durumu | Genel; ürün iddiası yok |
| Tahmini süre | 24.4s (hedef 28 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 84.4 STRONG | #12 The Objection | "Bize program lazım değil, defter yeter." Yeter. Bir şartla. | DEFTER YETER |
| 2 | 60.8 OK | #22 Contrarian Flip | Defter kötü değil. Yetersiz. | KÖTÜ DEĞİL |
| 3 | 57.2 OK | #12 The Objection | Defter yeter. Bir şartla. | DEFTER YETER |

**Seçilen açılış:** "Defter yeter. Bir şartla." (1. sıradaki değil; videonun 0. karesindeki fiziksel sahneyle en iyi eşleşen hook seçildi)

**Alternatif açılış (A/B, Deneme Reels):** ""Bize program lazım değil, defter yeter." Yeter. Bir şartla." · ekranda: DEFTER YETER

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 1.7 sn | Defter yeter. Bir şartla. | Eski bir adisyon defteri açılıyor, el yazısı | **DEFTER YETER** |
| 0:01.7 | 3.0 sn | Bize program lazım değil diyorsun. Haklı olabilirsin. | Çay bahçesi sahibi defteri kapatıyor | **PROGRAM LAZIM DEĞİL** |
| 0:04.7 | 2.1 sn | Defter, yazılanı tutar. Yazılmayanı tutamaz. | Deftere yazılan satırlar | **YAZILMAYANI TUTAMAZ** |
| 0:06.9 | 2.1 sn | İkram, fire, ödemeden kalkan masa. | Yoğun servis, dolu tepsiler | **ELİ BOŞ DEĞİL** |
| 0:09.0 | 3.9 sn | Deftere girmez çünkü o an kimsenin eli boş değil. | Yoğun servis, dolu tepsiler (açı değişir) | **ELİ BOŞ DEĞİL** |
| 0:12.9 | 3.4 sn | Bugün kaç çay sattın? Tahminen değil, tam olarak. | Çay ocağı, sayılmayan bardaklar | **TAM OLARAK?** |
| 0:16.3 | 3.9 sn | Biliyorsan defterin yeter. Bilmiyorsan, o fark her gün gidiyor. | Kurucu kameraya, saygılı ton | **FARK GİDİYOR** |
| 0:20.1 | 2.6 sn | Bu videoyu deftere güvenen birine gönder. | Kurucu gülümsüyor | **GÖNDER** |
| 0:22.7 | 1.7 sn | Defter yeter. Bildiğin sürece. | Defter kapanıyor, döngü | **DEFTER YETER?** |

`beats.py` notları:

- Loops: the last beat repeats "defter, yeter" from the hook. Second watches are free reach.
- 3.6s under target. Either add 8 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Eski plak hissi veren akustik; Ses Koleksiyonu.

**Kapak:** "Defter yeter mi?" (`assets/reels/R09_kapak.png`)

**CTA:** Deftere güvenen birine gönder

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Deftere güvenen çok işletme sahibi tanıyoruz ve defteri küçümsemiyoruz. Videoda tek bir şartı anlattım.

Defter yazılanı tutar, yazılmayanı tutamaz. Çay bahçesinde günde kaç çay sattığını tam olarak biliyorsan defterin yeter.

Bu videoyu deftere güvenen birine gönder.

#çaybahçesi #adisyon #esnaf
```

**Reklama dönüştürülebilirlik:** Yüksek. Çay bahçesi sahibinin genç kuşağına (25-40) hedefli.

---

## R10 · En çok satan, en az kazandıran

| | |
| --- | --- |
| Kategori | Eğitim / rapor |
| Hedef müşteri | Kafe sahibi |
| Ürün durumu | Ürün başına kâr (maliyet alanı): PİLOT. Rakamlar örnek menüden |
| Tahmini süre | 28.3s (hedef 32 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 58.4 OK | #22 Contrarian Flip | Türk kahvesi 45 lira. Sana kalan 20. | ₺45'TEN ₺20 |
| 2 | 45.6 WEAK | #1 Cost Confession | Örnek menüde bir Türk kahvesinin 45 lirasından 20'si kalıyor. Seninkinden kaç kalıyor? | ₺45'TEN ₺20 |
| 3 | 30.0 WEAK | #22 Contrarian Flip | En çok sattığın ürün, en az kazandırdığın ürün olabilir. | EN ÇOK SATAN ≠ KÂR |

**Seçilen açılış:** "Türk kahvesi 45 lira. Sana kalan 20."

**Alternatif açılış (A/B, Deneme Reels):** "En çok sattığın ürün, en az kazandırdığın ürün olabilir." · ekranda: EN ÇOK SATAN ≠ KÂR

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 3.0 sn | Türk kahvesi 45 lira. Sana kalan 20. | Fiş kartı: 45 eksi 25 | **₺45'TEN ₺20** |
| 0:03.0 | 1.3 sn | Örnek bir menüden. | Rapor ekranı, ürün listesi | **ÇOK SATAN ≠ KÂR** |
| 0:04.3 | 3.4 sn | En çok satan ürün, en çok kazandıran olmayabilir. | Rapor ekranı, ürün listesi (açı değişir) | **ÇOK SATAN ≠ KÂR** |
| 0:07.7 | 3.4 sn | {{ikinci örnek ürün: fiyat, maliyet, kâr; gerçek menüden}} | Fiş kartı | **{{rakam}}** |
| 0:11.1 | 2.6 sn | Ciroya bakınca ikisi de iyi görünüyor. | İki satır yan yana | **CİRO ≠ KÂR** |
| 0:13.7 | 2.1 sn | Kâra bakınca biri seni taşıyor. | İki satır yan yana (açı değişir) | **CİRO ≠ KÂR** |
| 0:15.9 | 3.0 sn | TUFAZ'da her ürünün maliyetini bir kez giriyorsun, | Ürün düzenleme, maliyet alanı | **MALİYET BİR KEZ** |
| 0:18.9 | 2.1 sn | raporda satış başına kâr çıkıyor. | Ürün düzenleme, maliyet alanı (açı değişir) | **MALİYET BİR KEZ** |
| 0:21.0 | 2.6 sn | Menündeki en kârlı üç ürün hangisi? | Kurucu kameraya | **KAYDET** |
| 0:23.6 | 1.7 sn | Bilmiyorsan bu videoyu kaydet. | Kurucu kameraya (açı değişir) | **KAYDET** |
| 0:25.3 | 3.0 sn | Türk kahvesi 45, kalan 20. Seninki kaç? | Fiş kartı, döngü | **₺45 · ₺20 · SEN?** |

`beats.py` notları:

- Beats 2-4 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "20, 45, kahvesi" from the hook. Second watches are free reach.
- 3.7s under target. Either add 8 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Sakin, düşünceli; Ses Koleksiyonu.

**Kapak:** "Çok satan ≠ kâr" (`assets/reels/R10_kapak.png`)

**CTA:** Kaydet

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Örnek bir menüde en çok satan ürünle en çok kazandıran ürün aynı değil. Videoda ürün başına kârı nasıl gördüğümüzü anlattım.

Ciro ile kâr farklı şeyler. Rakamlar örnek menüden; kendi menünde her ürünün maliyetini bir kez girince raporda satış başına kâr çıkıyor.

Kaydet, menündeki en kârlı üç ürünü bul.

#kafeişletmeciliği #maliyetkontrolü #adisyonprogramı
```

**Reklama dönüştürülebilirlik:** Orta-yüksek. Rakamlar gerçek bir pilot menüden geldiğinde güçlenir.

---

## R11 · Hangi saat dolu?

| | |
| --- | --- |
| Kategori | Restoran yönetimi ipucu |
| Hedef müşteri | Kafe, kahvaltı salonu |
| Ürün durumu | Saatlik yoğunluk raporu: PİLOT |
| Tahmini süre | 24.0s (hedef 27 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 64.8 OK | #1 Cost Confession | Salı öğleden sonra 2 garson boş bekliyordu. Cumartesi 2 garson eksikti. | SALI BOŞ · CMT EKSİK |
| 2 | 59.6 OK | #10 If This, Then Watch | Salı öğleden sonra 2 garson boştu. | SALI BOŞ · CMT EKSİK |
| 3 | 53.4 OK | #10 If This, Then Watch | Personel vardiyasını tahminle kuruyorsan, bu 20 saniye sana göre. | VARDİYA TAHMİN |

**Seçilen açılış:** "Salı öğleden sonra 2 garson boştu."

**Alternatif açılış (A/B, Deneme Reels):** "Personel vardiyasını tahminle kuruyorsan, bu 20 saniye sana göre." · ekranda: VARDİYA TAHMİN

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 2.6 sn | Salı öğleden sonra 2 garson boştu. | Boş kafe / dolu kafe ikili ekran | **SALI BOŞ · CMT EKSİK** |
| 0:02.6 | 1.7 sn | Cumartesi 2 garson eksikti. | Dolu kafe, koşturan garson | **CUMARTESİ EKSİK** |
| 0:04.3 | 2.1 sn | Vardiyayı tahminle kuruyorsan bu normal. | Kurucu kameraya | **TAHMİN** |
| 0:06.4 | 2.1 sn | Raporda saatlik yoğunluk grafiği var. | Saatlik yoğunluk grafiği, saat 8-23 | **SAAT SAAT** |
| 0:08.6 | 2.1 sn | Hangi saatte kaç sipariş geldiği. | Saatlik yoğunluk grafiği, saat 8-23 (açı değişir) | **SAAT SAAT** |
| 0:10.7 | 3.0 sn | Dört haftalık grafiğe bakınca vardiya kendiliğinden çıkıyor. | Grafiğe çizilen vardiya blokları | **4 HAFTA** |
| 0:13.7 | 2.1 sn | Boş saatte bir kişi az, | İki takvim bloğu | **−1 · +1** |
| 0:15.9 | 2.1 sn | dolu saatte bir kişi fazla. | İki takvim bloğu (açı değişir) | **−1 · +1** |
| 0:18.0 | 3.4 sn | Vardiyayı sen mi kuruyorsun, müdürün mü? Ona gönder. | Kurucu kameraya | **MÜDÜRE GÖNDER** |
| 0:21.4 | 2.6 sn | Salı boş, cumartesi eksik. Artık değil. | İkili ekran, döngü | **SALI · CMT** |

`beats.py` notları:

- Beats 3-5 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "salı" from the hook. Second watches are free reach.
- 3.0s under target. Either add 7 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Ses Koleksiyonu, saat tıkırtısı ritmi.

**Kapak:** "Hangi saat dolu?" (`assets/reels/R11_kapak.png`)

**CTA:** Müdürüne gönder

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Vardiyayı tahminle kurmak çok yaygın. Videoda saatlik yoğunluk raporuyla nasıl kurulduğunu gösterdim.

Dört haftalık saatlik sipariş grafiği, hangi saatte kaç kişiye ihtiyacın olduğunu söylüyor. Kafe ve kahvaltı salonlarında personel maliyetinin en büyük kalemi bu.

Vardiyayı müdürün kuruyorsa ona gönder.

#personelyönetimi #kafeişletmeciliği #restoranişletmeciliği
```

**Reklama dönüştürülebilirlik:** Orta. Eğitim reklamı olarak yeniden hedeflemede.

---

## R12 · Eski fiyat

| | |
| --- | --- |
| Kategori | Kâr kayıpları |
| Hedef müşteri | Kafe, pastane |
| Ürün durumu | QR menü ve ürün fiyatı tek yerden: PİLOT |
| Tahmini süre | 27.0s (hedef 26 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 59.6 OK | #3 Nobody Tells You | Zam yapınca kimsenin kontrol etmediği bir yer var. | ZAMDAN SONRA |
| 2 | 58.4 OK | #1 Cost Confession | Menüde 65, kasada 55. | MENÜ 65 · KASA 55 |
| 3 | 48.2 WEAK | #1 Cost Confession | Menüde 65, kasada 55. | MENÜ 65 · KASA 55 |

**Seçilen açılış:** "Menüde 65, kasada 55." (1. sıradaki değil; videonun 0. karesindeki fiziksel sahneyle en iyi eşleşen hook seçildi)

**Alternatif açılış (A/B, Deneme Reels):** "Menüde 65, kasada 55. Ayda 300 latte. Hesabı sen yap." · ekranda: MENÜ 65 · KASA 55

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 1.7 sn | Menüde 65, kasada 55. | Basılı menü ve kasa ekranı yan yana | **MENÜ 65 · KASA 55** |
| 0:01.7 | 2.6 sn | Ayda 300 latte. Hesabı sen yap. | Hesap makinesi | **300 LATTE** |
| 0:04.3 | 3.9 sn | Zam yapınca menüyü bastırıyorsun. Kasadaki fiyat çoğu zaman unutuluyor. | Matbaa poşeti, yeni menüler | **KASA UNUTULUYOR** |
| 0:08.1 | 3.9 sn | 300 çarpı 10. Ayda 3000 lira, kimse fark etmeden. | Hesap makinesi | **₺3.000 / AY** |
| 0:12.0 | 3.0 sn | QR menü ve kasa aynı fiyatı kullanıyor. | Ürün fiyatı düzenleniyor, QR menüde anında | **TEK YERDE** |
| 0:15.0 | 2.6 sn | Bir yerde değiştiriyorsun, ikisi birden değişiyor. | Ürün fiyatı düzenleniyor, QR menüde anında (açı değişir) | **TEK YERDE** |
| 0:17.6 | 2.1 sn | Menü bastırma derdi de bitiyor. | Matbaa poşeti çöpe | **BASKI YOK** |
| 0:19.7 | 3.0 sn | Son zamdan sonra kasadaki fiyatlara baktın mı? | Kurucu kameraya | **BUGÜN BAK** |
| 0:22.7 | 2.6 sn | Bugün bak, sonra bu videoyu kaydet. | Kurucu kameraya (açı değişir) | **BUGÜN BAK** |
| 0:25.3 | 1.7 sn | Menüde 65, kasada 65. | Yan yana, döngü | **65 · 65** |

`beats.py` notları:

- Beats 5-7 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "65, kasada, menüde" from the hook. Second watches are free reach.
- Length is on target (27.0s against 26.0s).

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Ses Koleksiyonu, hızlı. SFX: hesap makinesi.

**Kapak:** "Menüde 65, kasada 55" (`assets/reels/R12_kapak.png`)

**CTA:** Kaydet

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Zamdan sonra menü değişiyor, kasadaki fiyat çoğu zaman unutuluyor. Videodaki rakamlar örnek; hesabı kendi satışınla yap.

QR menü ile kasa aynı fiyatı kullanınca bir yerde değiştiriyorsun, ikisi birden değişiyor. Menü bastırma derdi de bitiyor.

Bugün kasadaki fiyatlara bak, sonra bu videoyu kaydet.

#qrmenü #kafeişletmeciliği #fiyatartışı
```

**Reklama dönüştürülebilirlik:** Yüksek. Zam dönemlerinde (enflasyon gündemi) güçlü. Rakamlar örnek; 'örnek' notu açıklamada.

---

## R13 · Kafe açarken kimse anlatmıyor

| | |
| --- | --- |
| Kategori | Yeni açılan işletme |
| Hedef müşteri | Açılışa hazırlanan girişimci |
| Ürün durumu | Eğitim |
| Tahmini süre | 27.4s (hedef 30 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 62.6 OK | #3 Nobody Tells You | 30 gün kala kimse kapanışı anlatmıyor. | KİMSE ANLATMIYOR |
| 2 | 52.2 OK | #3 Nobody Tells You | Kafe açarken kimse sana kapanışı anlatmıyor. | KİMSE ANLATMIYOR |
| 3 | 50.6 OK | #19 The Deadline | Açılışa 30 gün kaldıysa bu listeyi bugün yap. | AÇILIŞA 30 GÜN |

**Seçilen açılış:** "30 gün kala kimse kapanışı anlatmıyor."

**Alternatif açılış (A/B, Deneme Reels):** "Kafe açarken kimse sana kapanışı anlatmıyor." · ekranda: KİMSE ANLATMIYOR

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 2.6 sn | 30 gün kala kimse kapanışı anlatmıyor. | Tadilattaki kafe, boya kokusu hissi | **KİMSE ANLATMIYOR** |
| 0:02.6 | 3.4 sn | Makineyi, menüyü, dekoru konuşuyorsun. Kasayı son haftaya bırakıyorsun. | Espresso makinesi kurulumu | **KASA SON HAFTA** |
| 0:06.0 | 3.9 sn | Sonra ilk gece kasa tutmuyor ve neden tutmadığını bilmiyorsun. | İlk gece, yorgun sahip | **İLK GECE** |
| 0:09.9 | 3.0 sn | Açılıştan 30 gün önce üç şey yap. | Kurucu kameraya | **30 GÜN ÖNCE** |
| 0:12.9 | 2.1 sn | Bir: her ürünün maliyetini yaz. | Not defteri, iki madde | **MALİYET · YETKİ** |
| 0:15.0 | 3.0 sn | İki: kim ne yetkiyle kasaya dokunacak, belirle. | Not defteri, iki madde (açı değişir) | **MALİYET · YETKİ** |
| 0:18.0 | 3.4 sn | Üç: kapanışın kimde olduğunu ve saatini şimdiden koy. | Duvardaki çizelge | **KAPANIŞ KİMDE** |
| 0:21.4 | 3.9 sn | Açılış yapacak birini tanıyorsan bu 3 maddeyi ona gönder. | Kurucu kameraya | **GÖNDER** |
| 0:25.3 | 2.1 sn | Çünkü kimse sana kapanışı anlatmıyor. | Tadilat kafe, döngü | **KAPANIŞ** |

`beats.py` notları:

- Loops: the last beat repeats "anlatmıyor, kapanışı, kimse" from the hook. Second watches are free reach.
- Length is on target (27.4s against 30.0s).

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Umutlu, akustik; Ses Koleksiyonu.

**Kapak:** "Açılıştan 30 gün önce" (`assets/reels/R13_kapak.png`)

**CTA:** Açılış yapacak birine gönder

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Kafe açarken makineyi, menüyü, dekoru konuşuyorsun; kasa son haftaya kalıyor. Açılıştan 30 gün önce yapılacak 3 şeyi anlattım.

Maliyet, yetki ve kapanış sorumlusu. İlk gece kasa tutmadığında nedenini bilmek için.

Kafe açacak birini tanıyorsan bu videoyu ona gönder.

#kafeaçmak #yeniişletme #kafeişletmeciliği
```

**Reklama dönüştürülebilirlik:** Orta. 'Yeni işletme' hedeflemesi Meta'da güvenilir değil; organik + collab (ekipmancı).

---

## R14 · Kapanış rutini, 5 adım

| | |
| --- | --- |
| Kategori | Eğitim |
| Hedef müşteri | Tüm segmentler |
| Ürün durumu | Eğitim; ödeme tipi raporu PİLOT |
| Tahmini süre | 25.3s (hedef 30 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 80.8 STRONG | #11 Numbered With A Favourite | Kasa kapanışı, 5 adım. Dördüncüsünü kimse yapmıyor. | 5 ADIM |
| 2 | 80.8 STRONG | #11 Numbered With A Favourite | Kasa kapanışı 5 adım. Dördüncüsünü kimse yapmıyor. | 5 ADIM |
| 3 | 51.2 OK | #9 The Steal | Bizim kapanış listemizi al. 12 maddeden 5'i burada. | LİSTEYİ AL |

**Seçilen açılış:** "Kasa kapanışı, 5 adım. Dördüncüsünü kimse yapmıyor."

**Alternatif açılış (A/B, Deneme Reels):** "Kasa kapanışı 5 adım. Dördüncüsünü kimse yapmıyor." · ekranda: 5 ADIM

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 3.0 sn | Kasa kapanışı, 5 adım. Dördüncüsünü kimse yapmıyor. | Kapanış saati, sandalyeler masada | **5 ADIM** |
| 0:03.0 | 3.0 sn | Bir: masa planında 0 açık masa kalsın. | Masa planı, hepsi boş | **1 · AÇIK MASA YOK** |
| 0:06.0 | 3.4 sn | İki: nakit ile kartı ayrı say, ayrı yaz. | Nakit ve POS slipi ayrı | **2 · NAKİT / KART** |
| 0:09.4 | 2.6 sn | Üç: günün ikram ve iptallerine bak. | Liste ekranı | **3 · İKRAM / İPTAL** |
| 0:12.0 | 1.3 sn | Dört: fireyi yaz. | Fire kaydı | **4 · FİRE** |
| 0:13.3 | 3.4 sn | Herkes atlıyor, ay sonunda açık olarak geri geliyor. | Fire kaydı (açı değişir) | **4 · FİRE** |
| 0:16.7 | 3.4 sn | Beş: rakamı tek kişi imzalasın. Kapanış kimdeyse o. | İmza | **5 · TEK İMZA** |
| 0:20.1 | 3.4 sn | 12 maddelik listenin tamamı için yorumlara KASA yaz. | Kurucu kameraya | **YORUMA: KASA** |
| 0:23.6 | 1.7 sn | 5 adım. Dördüncüyü atlama. | Sandalyeler, döngü | **4 · FİRE** |

`beats.py` notları:

- Loops: the last beat repeats "5, adım" from the hook. Second watches are free reach.
- 4.7s under target. Either add 11 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Sakin, gece; Ses Koleksiyonu.

**Kapak:** "Kapanış: 5 adım" (`assets/reels/R14_kapak.png`)

**CTA:** Yorumlara KASA yaz (12 maddelik liste)

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Kasa kapanışı 5 adım ve dördüncüsü fire. Herkes atlıyor, ay sonunda açık olarak geri geliyor.

Açık masa kontrolü, nakit ve kart ayrı sayım, ikram ve iptal kontrolü, fire kaydı, tek imza. 12 maddelik listenin tamamını PDF olarak hazırladık.

Yorumlara KASA yaz, listeyi gönderelim.

#kasakapanışı #kafeişletmeciliği #restoranişletmeciliği
```

**Reklama dönüştürülebilirlik:** Yüksek. Lead magnet (kontrol listesi) reklamı; WhatsApp veya anlık form.

---

## R15 · Garson yönetici ekranına giremez

| | |
| --- | --- |
| Kategori | Garson hataları / güvenlik |
| Hedef müşteri | Kafe, restoran sahibi |
| Ürün durumu | Rol, PIN, yetki: PİLOT |
| Tahmini süre | 21.9s (hedef 25 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 59.6 OK | #1 Cost Confession | 5 garsona aynı şifreyi vermeyi bırak. | AYNI ŞİFRE |
| 2 | 59.6 OK | #1 Cost Confession | Garsonun şifresiyle indirim yapılmış. Kim yaptı, bilen yok. | KİM YAPTI? |
| 3 | 37.2 WEAK | #2 Negative Command | Herkese aynı şifreyi vermeyi bırak. | AYNI ŞİFRE |

**Seçilen açılış:** "5 garsona aynı şifreyi vermeyi bırak."

**Alternatif açılış (A/B, Deneme Reels):** "Garsonun şifresiyle indirim yapılmış. Kim yaptı, bilen yok." · ekranda: KİM YAPTI?

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 2.6 sn | 5 garsona aynı şifreyi vermeyi bırak. | Kasanın yanına yapıştırılmış şifre kâğıdı | **AYNI ŞİFRE** |
| 0:02.6 | 2.1 sn | Kasada herkes her şeyi yapabiliyorsa, | Kurucu kameraya | **KİM?** |
| 0:04.7 | 2.6 sn | bir şey olduğunda kimin yaptığını bilemezsin. | Kurucu kameraya (açı değişir) | **KİM?** |
| 0:07.3 | 2.1 sn | TUFAZ'da herkesin kendi PIN'i var. | PIN ekranı | **HERKESE PIN** |
| 0:09.4 | 3.4 sn | Garson sipariş alır. Ayarlara, rapora, personel ekranına giremez. | Garson rolü, kilitli menüler | **GARSON = SİPARİŞ** |
| 0:12.9 | 2.1 sn | Yetkiyi sen verirsin, sen alırsın. | Personel ekranında rol değiştirme | **YETKİ SENDE** |
| 0:15.0 | 3.0 sn | Kasanın yanında şifre kâğıdı varsa bugün sök. | Kâğıt sökülüyor | **BUGÜN SÖK** |
| 0:18.0 | 1.7 sn | Sonra bu videoyu kaydet. | Kâğıt sökülüyor (açı değişir) | **BUGÜN SÖK** |
| 0:19.7 | 2.1 sn | Herkese aynı şifre, artık yok. | Döngü | **AYNI ŞİFRE** |

`beats.py` notları:

- Beats 2-4 have nothing concrete in them. Put a number, a name or a price in one of them.
- Beats 6-8 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "aynı" from the hook. Second watches are free reach.
- 3.1s under target. Either add 7 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Ses Koleksiyonu, kararlı. SFX: PIN tuş sesi.

**Kapak:** "Herkese aynı şifre?" (`assets/reels/R15_kapak.png`)

**CTA:** Kaydet

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Kasada herkes aynı şifreyi kullanıyorsa bir şey olduğunda kimin yaptığını bilemezsin.

TUFAZ'da herkesin kendi PIN'i ve rolü var. Garson sipariş alır, ayarlara ve rapora giremez. Yetkiyi sen verirsin.

Kasanın yanında şifre kâğıdı varsa bugün sök. Sonra bu videoyu kaydet.

#personelyönetimi #adisyonprogramı #kafeişletmeciliği
```

**Reklama dönüştürülebilirlik:** Orta-yüksek. Personel sayısı 5+ olan işletmelere.

---

## R16 · Verin senin

| | |
| --- | --- |
| Kategori | Güven / farklılaşma |
| Hedef müşteri | Program değiştirmeyi düşünen sahip |
| Ürün durumu | CSV dışa aktarım: PİLOT |
| Tahmini süre | 20.1s (hedef 26 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 45.2 WEAK | #3 Nobody Tells You | 2 yıllık verin kimde? | VERİN KİMDE? |
| 2 | 44.4 WEAK | #3 Nobody Tells You | Program değiştirirken kimsenin söylemediği şey: verin kimde? | VERİN KİMDE? |
| 3 | 30.0 WEAK | #2 Negative Command | Verini dışarı vermeyen programa girme. | VERİNİ VERMEYEN |

**Seçilen açılış:** "2 yıllık verin kimde?"

**Alternatif açılış (A/B, Deneme Reels):** "Program değiştirirken kimsenin söylemediği şey: verin kimde?" · ekranda: VERİN KİMDE?

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 1.7 sn | 2 yıllık verin kimde? | Kutuya konan eski kasa | **VERİN KİMDE?** |
| 0:01.7 | 2.1 sn | Program değiştirirken kimse bunu sormuyor. | Kutuya konan eski kasa | **KİMSE SORMUYOR** |
| 0:03.9 | 2.1 sn | İki yıllık satışın, ürünlerin, müşterilerin. | Rapor sayfaları, hızlı | **2 YIL** |
| 0:06.0 | 1.7 sn | Bıraktığında yanında götürebiliyor musun? | Kurucu kameraya | **GÖTÜREBİLİR MİSİN?** |
| 0:07.7 | 3.9 sn | TUFAZ'da raporu tek tuşla CSV olarak indiriyorsun. Excel'de açılıyor. | CSV Dışa Aktar butonu, Excel açılıyor | **TEK TUŞ · CSV** |
| 0:11.6 | 2.1 sn | Bizi bıraksan bile verin senin. | Kurucu, sakin | **VERİN SENİN** |
| 0:13.7 | 3.4 sn | Şu anki programına sor: verimi dışa aktarabilir miyim? | Kurucu kameraya | **SOR · YAZ** |
| 0:17.1 | 1.3 sn | Cevabı yorumlara yaz. | Kurucu kameraya (açı değişir) | **SOR · YAZ** |
| 0:18.4 | 1.7 sn | 2 yıllık verin kimde? | Döngü | **VERİN KİMDE?** |

`beats.py` notları:

- Beats 6-8 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "2, kimde, verin" from the hook. Second watches are free reach.
- 5.9s under target. Either add 13 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Ses Koleksiyonu, güven veren sade ton.

**Kapak:** "Verin kimde?" (`assets/reels/R16_kapak.png`)

**CTA:** Yorumlara cevabı yaz

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Program değiştirirken sorulması gereken soru: verin kimde?

İki yıllık satış, ürün ve müşteri kaydı. TUFAZ'da raporu tek tuşla CSV olarak indirip Excel'de açabiliyorsun. Bizi bıraksan da verin senin.

Şu anki adisyon programına sor: verimi dışa aktarabilir miyim? Cevabı yorumlara yaz.

#adisyonprogramı #restoranyazılımı #veri
```

**Reklama dönüştürülebilirlik:** Yüksek. Rakip kullanan kitleye (rakip adı anılmadan) geçiş reklamı.

---

## R17 · Sabah ilk neyi soruyorsun?

| | |
| --- | --- |
| Kategori | Yapay zekâ (yapım günlüğü) |
| Hedef müşteri | Kafe ve restoran sahibi |
| Ürün durumu | Patron AI GELİŞTİRMEDE. Video soru toplama amaçlı |
| Tahmini süre | 19.3s (hedef 32 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 55.4 OK | #16 The Verbatim Question | Sabah 9'da ilk neyi soruyorsun? | SABAH İLK SORU |
| 2 | 43.4 WEAK | #24 The Reveal | Patron AI'yı yapıyoruz. Önce patronlara sorduk. | PATRON AI · YAPIYORUZ |
| 3 | 36.4 WEAK | #16 The Verbatim Question | Patronlara sorduk: sabah telefonu açınca ilk neyi soruyorsun? | SABAH İLK SORU |

**Seçilen açılış:** "Sabah 9'da ilk neyi soruyorsun?"

**Alternatif açılış (A/B, Deneme Reels):** "Patronlara sorduk: sabah telefonu açınca ilk neyi soruyorsun?" · ekranda: SABAH İLK SORU

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 2.1 sn | Sabah 9'da ilk neyi soruyorsun? | Sabah, kepenk açılıyor | **SABAH İLK SORU** |
| 0:02.1 | 1.3 sn | Ankara'da patronlara sorduk. | Kepenk açılıyor, sokak | **PATRONLARA SORDUK** |
| 0:03.4 | 1.7 sn | {{patron 1 cevabı, birebir}} | İzinli röportaj | **{{alıntı}}** |
| 0:05.1 | 1.7 sn | {{patron 2 cevabı, birebir}} | İzinli röportaj | **{{alıntı}}** |
| 0:06.9 | 1.7 sn | {{patron 3 cevabı, birebir}} | İzinli röportaj | **{{alıntı}}** |
| 0:08.6 | 3.4 sn | Patron AI'yı bu sorulara cevap vermek için yapıyoruz. | Kurucu, ofis veya kafe | **YAPIYORUZ · HENÜZ YOK** |
| 0:12.0 | 0.9 sn | Henüz yok. | Kurucu, ofis veya kafe (açı değişir) | **YAPIYORUZ · HENÜZ YOK** |
| 0:12.9 | 1.7 sn | Senin sabah sorun ne? | Kurucu kameraya | **YORUMA: ERKEN** |
| 0:14.6 | 2.6 sn | Yorumlara ERKEN yaz, yanına sorunu ekle. | Kurucu kameraya (açı değişir) | **YORUMA: ERKEN** |
| 0:17.1 | 2.1 sn | Sabah 9'da ilk soru ne? | Kepenk, döngü | **İLK SORU?** |

`beats.py` notları:

- Beats 6-8 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "9'da, ilk, sabah" from the hook. Second watches are free reach.
- 12.7s under target. Either add 29 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Sabah havası, Ses Koleksiyonu.

**Kapak:** "Sabah ilk soru?" (`assets/reels/R17_kapak.png`)

**CTA:** Yorumlara ERKEN yaz

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Patron AI'yı yapıyoruz, henüz yok. Önce Ankara'da patronlara sabah ilk neyi sorduklarını sorduk.

Cevaplar ilk soru listemiz olacak. Satış mı, stok mu, personel mi?

Senin sabah sorun ne? Yorumlara ERKEN yaz, yanına sorunu ekle. Erken erişim listesine alalım.

#yapayzeka #kafeişletmeciliği #restoranyazılımı
```

**Reklama dönüştürülebilirlik:** Düşük. Organik; erken erişim listesi büyütme.

---

## R18 · Pazar 10:30, 30 masa

| | |
| --- | --- |
| Kategori | Öncesi ve sonrası |
| Hedef müşteri | Kahvaltı salonu |
| Ürün durumu | Masa planı, QR hesap iste: PİLOT |
| Tahmini süre | 21.4s (hedef 27 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 50.6 OK | #13 Before And After, On Screen | Ve 14 numara üçüncü kez hesap istedi. | 14 NUMARA |
| 2 | 50.6 OK | #13 Before And After, On Screen | Pazar 10:30. Solda kâğıt adisyon, sağda masa planı. | ÖNCESİ / SONRASI |
| 3 | 47.0 WEAK | #10 If This, Then Watch | Kahvaltı salonun pazar sabahı kilitleniyorsa, bu 25 saniye. | PAZAR 10:30 |

**Seçilen açılış:** "Ve 14 numara üçüncü kez hesap istedi."

**Alternatif açılış (A/B, Deneme Reels):** "Pazar 10:30. Solda kâğıt adisyon, sağda masa planı." · ekranda: ÖNCESİ / SONRASI

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 3.0 sn | Ve 14 numara üçüncü kez hesap istedi. | Garson koşturuyor, el kaldıran müşteri | **14 NUMARA** |
| 0:03.0 | 3.9 sn | Pazar 10:30. 30 masa dolu. Kâğıt adisyonla böyle. | Solda: kâğıt adisyonlar, karışık tezgâh | **ÖNCESİ** |
| 0:06.9 | 2.1 sn | Aynı sabah, masa planıyla böyle. | Sağda: masa planı ekranı | **SONRASI** |
| 0:09.0 | 3.4 sn | Hesap isteyen masa sarı yanıyor. Garson sıradakine gidiyor. | Masa planında sarı masa | **SARI = HESAP** |
| 0:12.4 | 2.6 sn | Ödeyen masa boşalıyor, yeni misafir oturuyor. | Masa boşalıp doluyor | **MASA DÖNÜYOR** |
| 0:15.0 | 3.9 sn | Kahvaltı salonun varsa yorumlara KASA yaz, pazardan önce kuralım. | Kurucu kameraya | **YORUMA: KASA** |
| 0:18.9 | 2.6 sn | 14 numara bir kez istedi, yetti. | Döngü | **14 NUMARA** |

`beats.py` notları:

- Loops: the last beat repeats "14, istedi, kez" from the hook. Second watches are free reach.
- 5.6s under target. Either add 12 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Hareketli sabah ritmi; Ses Koleksiyonu.

**Kapak:** "Pazar 10:30, 30 masa" (`assets/reels/R18_kapak.png`)

**CTA:** Yorumlara KASA yaz

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Pazar sabahı 30 masa dolu bir kahvaltı salonunda kâğıt adisyon ile masa planını yan yana gösterdim.

Hesap isteyen masa sarı yanıyor, garson sıradakine gidiyor, masa daha hızlı dönüyor.

Kahvaltı salonun varsa yorumlara KASA yaz.

#kahvaltısalonu #adisyonprogramı #qrmenü
```

**Reklama dönüştürülebilirlik:** Çok yüksek. Kahvaltı salonu hedefli, perşembe-cuma yayın. Not: 'pazardan önce kuralım' sözü kurulum kapasitesine bağlı {{doğrula}}.

---

## R19 · Kasada açık çıkınca

| | |
| --- | --- |
| Kategori | İşletme sahiplerinin mizahı |
| Hedef müşteri | Tüm segmentler |
| Ürün durumu | Skeç; ürün iddiası yok |
| Tahmini süre | 22.3s (hedef 28 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 83.0 STRONG | #21 Mid-Sentence Start | ...ve kasada 200 lira açık çıktığında herkesin bir teorisi vardı. | HERKESİN TEORİSİ |
| 2 | 60.2 OK | #21 Mid-Sentence Start | Kasada 200 lira açık. | HERKESİN TEORİSİ |
| 3 | 30.0 WEAK | #14 The Callout | Kafe sahipleri, bu sahneyi kaç kez yaşadınız? | KAÇ KEZ? |

**Seçilen açılış:** "Kasada 200 lira açık." (1. sıradaki değil; videonun 0. karesindeki fiziksel sahneyle en iyi eşleşen hook seçildi)

**Alternatif açılış (A/B, Deneme Reels):** "...ve kasada 200 lira açık çıktığında herkesin bir teorisi vardı." · ekranda: HERKESİN TEORİSİ

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 1.7 sn | Kasada 200 lira açık. | Ekip tezgâhın etrafında toplanmış | **HERKESİN TEORİSİ** |
| 0:01.7 | 1.7 sn | Herkesin bir teorisi vardı. | Ekip tezgâhın etrafında | **HERKESİN TEORİSİ** |
| 0:03.4 | 1.7 sn | Barista: makine bozuk çıkardı. | Barista omuz silkiyor | **BARİSTA: MAKİNE** |
| 0:05.1 | 3.0 sn | Garson: 5 numara bahşiş bıraktı, kasaya koydum. | Garson emin | **GARSON: BAHŞİŞ** |
| 0:08.1 | 2.1 sn | Mutfak: biz kasaya dokunmuyoruz ki. | Aşçı elleri havada | **MUTFAK: DOKUNMADIK** |
| 0:10.3 | 2.6 sn | Patron: ben yine çay ısmarladım galiba. | Patron kameraya, utangaç | **PATRON: ...ÇAY** |
| 0:12.9 | 2.6 sn | Kasa yalan söylemez. Yazılmayanı da söylemez. | Kurucu kameraya, ciddi | **YAZILMAYANI SÖYLEMEZ** |
| 0:15.4 | 3.4 sn | Bu sahneyi yaşayan birini etiketle değil, ona gönder. | Ekip gülüyor | **GÖNDER** |
| 0:18.9 | 3.4 sn | Kasada 200 lira açık. Herkesin bir teorisi var. | Döngü | **TEORİ** |

`beats.py` notları:

- Loops: the last beat repeats "200, açık, kasada" from the hook. Second watches are free reach.
- 5.7s under target. Either add 13 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Komik gerilim; Ses Koleksiyonu. SFX: dramatik zoom sesi her teoride.

**Kapak:** "Herkesin bir teorisi var" (`assets/reels/R19_kapak.png`)

**CTA:** Gönder

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
Kasada açık çıkınca herkesin bir teorisi olur. Biz de ekipçe canlandırdık.

Şaka bir yana: kasa yalan söylemez, ama yazılmayanı da söylemez. Kafe ve restoranlarda açığın çoğu kayıtsızlıktan çıkar.

Bu sahneyi yaşayan birine gönder.

#kafeişletmeciliği #restoran #esnaf
```

**Reklama dönüştürülebilirlik:** Orta. Erişim reklamı olarak soğuk kitlede marka bilinirliği; mizah reklamda daha az dönüştürür.

---

## R20 · İnternet kesilince ne oluyor?

| | |
| --- | --- |
| Kategori | İtiraz / güven |
| Hedef müşteri | Tüm segmentler |
| Ürün durumu | YAYIN KOŞULU: gerçek kesinti testi yapılmadan çekilmez. Yerel çalışma prototipte muhtemel, doğrulanmadı |
| Tahmini süre | 18.4s (hedef 30 sn) |
| Bağlı gönderi | takvimde (bkz. 16) |
| Türkçe kontrol | **HAZIR** |

**Hook seçenekleri** (`hookscore.py` sıralaması):

| Sıra | Puan | Formül | Konuşma | Ekranda |
| --- | --- | --- | --- | --- |
| 1 | 84.4 STRONG | #6 The Receipt | Modemi 30 dakika kapattık. Gerçek sonuç bu. | 30 DAKİKA |
| 2 | 45.0 WEAK | #16 The Verbatim Question | "İnternet gidince ne oluyor?" Her demoda soruluyor. Test ettik. | İNTERNET GİDİNCE? |
| 3 | 43.4 WEAK | #18 Cold Open Demo | Modemi şimdi fişten çekiyorum. İzle. | FİŞTEN ÇEKİYORUM |

**Seçilen açılış:** "Modemi şimdi fişten çekiyorum. İzle." (1. sıradaki değil; videonun 0. karesindeki fiziksel sahneyle en iyi eşleşen hook seçildi)

**Alternatif açılış (A/B, Deneme Reels):** ""İnternet gidince ne oluyor?" Her demoda soruluyor. Test ettik." · ekranda: İNTERNET GİDİNCE?

**Saniye saniye senaryo** (zamanlar `beats.py` çıktısından):

| Zaman | Süre | Konuşma (seslendirme = altyazı) | Kamera / ekran kaydı | Ekrandaki yazı |
| --- | --- | --- | --- | --- |
| 0:00.0 | 2.1 sn | Modemi şimdi fişten çekiyorum. İzle. | Modem fişi çekiliyor, ışıklar sönüyor | **FİŞTEN ÇEKİYORUM** |
| 0:02.1 | 3.4 sn | İnternet gidince ne oluyor diye her demoda soruluyor. | Kurucu kameraya | **HER DEMODA** |
| 0:05.6 | 2.1 sn | {{test sonucu: sipariş alınabiliyor mu}} | Tablette sipariş, internet ikonu kapalı | **{{sonuç}}** |
| 0:07.7 | 2.1 sn | {{test sonucu: yazıcı çalışıyor mu}} | Yazıcıdan fiş | **{{sonuç}}** |
| 0:09.9 | 1.7 sn | {{internet gelince ne oluyor}} | Modem takılıyor | **{{sonuç}}** |
| 0:11.6 | 1.7 sn | {{dürüst sınır: ne çalışmıyor}} | Kurucu kameraya | **{{sınır}}** |
| 0:13.3 | 3.9 sn | Senin işletmende internet ayda kaç kez gidiyor? Yorumlara yaz. | Kurucu kameraya | **AYDA KAÇ KEZ?** |
| 0:17.1 | 1.3 sn | Fişten çektik, gördün. | Modem, döngü | **FİŞ** |

`beats.py` notları:

- Beats 2-4 have nothing concrete in them. Put a number, a name or a price in one of them.
- Loops: the last beat repeats "fişten" from the hook. Second watches are free reach.
- 11.6s under target. Either add 27 words or shoot it short. Short is usually right.

**Kurgu ve geçişler:** Her satır bir kesme. Ekran kaydı satırlarında 0,3 sn yumuşak zoom. Son satır ilk kareye görsel olarak döner (döngü). Hook yazısı 0. karede, 1,5 sn'den önce kaybolmaz.

**Müzik / ses:** Gerilim, sessizlik anı; Ses Koleksiyonu.

**Kapak:** "Modemi fişten çektik" (`assets/reels/R20_kapak.png`)

**CTA:** Yorumlara yaz

**Açıklama** (Job A: hook videoda, açıklama bağlam + tek istek + arama kelimeleri):

```
İnternet gidince ne oluyor sorusu her demoda geliyor. Modemi fişten çekip test ettik, sonucu videoda.

{{test sonucu özeti, dürüst sınırlarıyla}}

Senin işletmende internet ayda kaç kez gidiyor? Yorumlara yaz.

#adisyonprogramı #kafeişletmeciliği #restoranyazılımı
```

**Reklama dönüştürülebilirlik:** Çok yüksek (test olumluysa). Ama robotPOS sloganına benzememeli; kanıt göstermek slogandan farklı.

---

## Özet tablo

| Kod | Başlık | Kategori | Süre | En iyi hook puanı | Türkçe kontrol |
| --- | --- | --- | --- | --- | --- |
| R01 | Neden bir adisyon programı daha? | Güven / kurucu | 27.4s | 59.0 | HAZIR |
| R02 | Kasa neden tutmuyor? | Kâr kayıpları | 24.9s | 83.0 | HAZIR |
| R03 | El kaldırmaya son | Ürün ekran kaydı | 23.1s | 54.8 | HAZIR |
| R04 | Masa saatini kim tutuyor? | Eğlence işletmeleri | 26.1s | 62.6 | HAZIR |
| R05 | Çay ocağa, tost mutfağa | Sipariş karmaşası | 19.7s | 54.8 | HAZIR |
| R06 | Garsona sesle sipariş? | Sesli sipariş (yapım günlüğü) | 24.9s | 75.8 | HAZIR |
| R07 | 15 dakika, kendi menünle | Satış odaklı | 23.6s | 80.8 | HAZIR |
| R08 | Ödemeden kalkan masa | Kâr kayıpları | 24.4s | 59.6 | HAZIR |
| R09 | "Defter yeter." | Rakiplerden farklılaşma / itiraz | 24.4s | 84.4 | HAZIR |
| R10 | En çok satan, en az kazandıran | Eğitim / rapor | 28.3s | 58.4 | HAZIR |
| R11 | Hangi saat dolu? | Restoran yönetimi ipucu | 24.0s | 64.8 | HAZIR |
| R12 | Eski fiyat | Kâr kayıpları | 27.0s | 59.6 | HAZIR |
| R13 | Kafe açarken kimse anlatmıyor | Yeni açılan işletme | 27.4s | 62.6 | HAZIR |
| R14 | Kapanış rutini, 5 adım | Eğitim | 25.3s | 80.8 | HAZIR |
| R15 | Garson yönetici ekranına giremez | Garson hataları / güvenlik | 21.9s | 59.6 | HAZIR |
| R16 | Verin senin | Güven / farklılaşma | 20.1s | 45.2 | HAZIR |
| R17 | Sabah ilk neyi soruyorsun? | Yapay zekâ (yapım günlüğü) | 19.3s | 55.4 | HAZIR |
| R18 | Pazar 10:30, 30 masa | Öncesi ve sonrası | 21.4s | 50.6 | HAZIR |
| R19 | Kasada açık çıkınca | İşletme sahiplerinin mizahı | 22.3s | 83.0 | HAZIR |
| R20 | İnternet kesilince ne oluyor? | İtiraz / güven | 18.4s | 84.4 | HAZIR |