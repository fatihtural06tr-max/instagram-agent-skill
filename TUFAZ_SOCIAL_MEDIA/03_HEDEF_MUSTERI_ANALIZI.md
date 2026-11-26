# 03 · Hedef Müşteri Analizi

## 1. Kaynaklar ve sınırlar

- **Şikâyetvar** (26 Kasım 2026'da okundu): Adisyo 41, Simpra 18, Menulux 15, SambaPOS 1, robotPOS 2 şikâyet. Bu, işletme sahibinin yazılım hakkındaki gerçek kelimelerinin en zengin herkese açık kaynağı.
- **App Store**: Adisyo Patron 4,4/5, 213 puan.
- **Okunamadı**: Ekşi Sözlük, G2, Capterra (403), Google Play (boş sayfa).
- **Pazar**: IBISWorld tahmini ~198 bin restoran ve paket servis işletmesi (tanıma bağlı tahmin). TÜRYİD: sektör ~25 milyar dolar; zincir payı 2019'da %22, 2025'te %38.
- **Mevzuat**: e-Fatura geçiş sınırı birçok kaynağa göre 2025 hasılatı 3 milyon TL ve üzeri için 1 Temmuz 2026 (kaynaklar arasında çelişki var, GİB tebliğinden doğrulanmalı). e-Adisyon zorunluluğu genel bir tarihle değil, GİB'in işletmeye yazılı bildirimi veya duyurusuyla ve en az 3 ay geçiş süresiyle geliyor.

> Uyarı: Şikâyet sitesi örneklemi şikâyete eğilimlidir. Burada "en sık yaşanan sorun" değil, "en çok kızdıran sorun" ölçülüyor. Reklamda bu kişilerin adı, rakip adı veya birebir alıntısı kullanılmaz.

## 2. İşletme sahibinin gerçek acıları (kaynaklı)

| # | Tema | Kaynakta nasıl söyleniyor (kısa, birebir) | Rakip | TUFAZ'ın bugünkü cevabı |
| --- | --- | --- | --- | --- |
| 1 | Sistem çökmesi, donma, saatlerce kesinti | "Şu anda işletmemde sistem hata veriyor, hesap alamıyorum" | Simpra, Adisyo, Menulux | Yerel çalışan mimari (prototip) **{{kesinti testi yapılmalı}}** |
| 2 | Desteğe ulaşamamak | "Tam 32 dakika boyunca sırada bekledi" / "Sorun yaşadığınızda hiçbir muhatap bulamıyorsunuz" | Adisyo, Menulux, Simpra | Ölçülebilir destek sözü **{{destek saatleri ve yanıt süresi kararı}}** |
| 3 | Paket platform entegrasyonu bozuk | "Onayladığımız tüm siparişler iptale düşüyor" | Menulux, Simpra | **Yok.** Paket ağırlıklı işletme ilk hedefte değil |
| 4 | Ödeme cihazı / POS senkronu | "iki gündür hiç ödeme alamıyorum" | Menulux/Pavo, Adisyo/Beko | **Yok.** ÖKC entegrasyonu PLAN |
| 5 | Yazıcı ve fiş | "her gün yazıcı sorunu yaşıyoruz" | Adisyo, Menulux | ESC/POS yazdırma ve kategoriye göre yönlendirme prototipte var **{{fiziksel yazıcı testi}}** |
| 6 | Güncelleme sonrası bozulma | "bir yeri düzeltirken başka bir yeri bozuyorlar" | Simpra | Açık sürüm notu yayını (içerik fırsatı) |
| 7 | Satışta verilen söz tutulmuyor | "Parayı Alana Kadar Çok İyi İlgileniyor" (başlık) | Menulux | Yazılı kapsam, durum etiketleri (bkz. 21) |
| 8 | İade, iptal, fatura anlaşmazlığı | "programı zaten hiç kullanmıyoruz" (kapanmış işletmeye ücret) | Adisyo, SambaPOS, Simpra | Taahhütsüz aylık seçenek **{{fiyat kararı}}** |
| 9 | Fiyat ve kasa toplamı hatası | "fiyatların görünmemesi sorunu yaşıyoruz" | Simpra, Menulux | — |
| 10 | Yetki ve güvenlik | "garsonlara yönetici yetkisi verilmiş" | Menulux | Rol ve PIN prototipte var |

**Övgüler de ders:** "Kısa sürede arıza giderildi ve hata telafisi yapıldı." (Adisyo). "Widget özelliği ile uygulamaya giriş yapmadan cirolarımı takip edebiliyorum" (Adisyo Patron). İşletme sahibi iki şeyi seviyor: **sorunun hızlı çözülmesi** ve **ciroya tek bakışta ulaşmak.**

**Şikâyetlerde görülmeyen ama sektörde bilinen acılar** (kaynakta yok, saha görüşmesiyle doğrulanacak): personelin ürün silmesi veya ikram yazması, stok firesi, reçete maliyetinin bilinmemesi, garsonun yanlış sipariş alması. Bunlar 04'teki "kayıp kaçak" mesajının temeli ama **önce 10 işletme sahibiyle konuşulup doğrulanmalı** (bölüm 6).

## 3. Kararı kim veriyor

| İşletme büyüklüğü | Karar veren | Etkileyen | Kullanan |
| --- | --- | --- | --- |
| Tek şube, sahibi işin başında | **Sahibi** (çoğunlukla tek başına) | Ortak, eş, muhasebeci, kasiyer | Garson, kasiyer |
| 2-5 şube | Sahibi + işletme müdürü | Muhasebe | Şube müdürleri |
| Zincir / franchise | Genel müdür, BT, satın alma | Franchise merkezi standardı | Herkes |

Instagram'ın doğal hedefi **tek şube ve küçük grup sahibi.** Zincirde karar Instagram'da verilmez; orada LinkedIn ve doğrudan satış çalışır.

## 4. 13 segment

Öncelik sütunu, ürünün **bugünkü** kapsamına (bkz. 21) göre konuldu. Ürün geliştikçe dalga değişir.

| Segment | En büyük operasyon acısı | Fiyat hassasiyeti | Teknoloji alışkanlığı | Tipik itiraz | Dikkat çekecek mesaj | Bugünkü uyum | Dalga |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Kafe** (tek şube) | Yoğun saatte sipariş karışması, ikram/silme, kahve çekirdeği ve süt firesi | Yüksek | Orta-yüksek (genç sahipler) | "Zaten Adisyo var" / "Excel yetiyor" | "Akşam kasada eksik çıkan para nereye gidiyor?" | **Yüksek** (QR, masa, stok, fire) | **1** |
| **Çay bahçesi** | Çok masa, az garson, çay sayımı, nakit ağırlık | Çok yüksek | Düşük-orta | "Bize program lazım değil, defter yeter" | "Bir günde kaç çay sattığını tahmin ediyor musun, yoksa biliyor musun?" | Yüksek (hızlı adisyon, QR'dan garson çağır) | **1** |
| **Okey / oyun salonu, kahvehane** | Masa süresi, oyun ücreti + içecek, gece kapanış hesabı | Yüksek | Düşük | "Benim işim restoran değil" | "Masa başı ücretini hâlâ kafadan mı hesaplıyorsun?" | **Orta** (masa adisyonu var; süreli masa/oyun ücreti GELİŞTİRMEDE) | **1** (araştırma + erken erişim) |
| **Kahvaltı salonu** | Hafta sonu sabah patlaması, serpme kahvaltı porsiyon maliyeti | Orta | Orta | "Hafta içi boş, değmez" | "Pazar sabahı 40 masa açıkken hangi masa ödedi?" | Yüksek | **1** |
| **Pastane** | Vitrin stoku, günlük üretim, fire | Orta | Orta | "Satış kasada, adisyon gerekmez" | "Akşam çöpe giden pasta, öğlen kaç liraya mal oldu?" | Orta (hızlı satış + fire) | 2 |
| **Büfe** | Hız, nakit, ürün çeşidi az | Çok yüksek | Düşük | "Yazarkasa var zaten" | "Hızlı satış ekranı: 2 dokunuş, fiş çıktı" | Orta (hızlı satış var; ÖKC yok) | 2 |
| **Restoran** (masa servisi, tek şube) | Mutfak-salon iletişimi, garson hatası, maliyet | Orta | Orta | "e-Adisyon/e-Fatura var mı?" | "Yanlış masaya giden tabak ayda kaç lira?" | Orta (KDS var; e-belge yok) | 2 |
| **Fast food** | Paket platform siparişleri, hız | Orta | Yüksek | "Yemeksepeti entegrasyonu?" | — | **Düşük** (entegrasyon yok) | 3 |
| **Paket servis işletmesi** | Platform entegrasyonu, kurye | Orta | Yüksek | "Entegrasyon şart" | — | **Düşük** | 3 |
| **Eğlence mekânı / bar** | Gece yoğunluğu, garson ve bar ayrımı, ikram | Düşük-orta | Orta | "Gece 2'de destek var mı?" | "Gece kapanışta barın kasası ile salonun kasası tutuyor mu?" | Orta | 2 |
| **Yeni açılan işletme** | Her şeyi sıfırdan kurmak, bütçe kısıtlı | Çok yüksek | Değişken | "Önce açılalım, sonra bakarız" | "Açılış listende kasa sistemi kaçıncı sırada?" | **Yüksek** (geçiş derdi yok) | **1** |
| **Çok şubeli (2-5)** | Şubeleri uzaktan görmek | Orta | Orta-yüksek | "Merkezi rapor var mı?" | — | Düşük (çok şube PLAN) | 3 |
| **Zincir / franchise** | Standart, entegrasyon, güvenlik | Düşük | Yüksek | "ISO, entegrasyon, SLA" | — | **Düşük** | 4 (Instagram kanalı değil) |

### İlk dalga neden bu beş segment

Kafe, çay bahçesi, okey/oyun salonu, kahvaltı salonu ve yeni açılan işletme:

1. **Ürünün bugün yaptığı şeye uyuyorlar:** masa, adisyon, QR, hızlı satış, stok ve fire, rapor.
2. **Eksiklerden en az etkilenenler:** paket platform entegrasyonuna bağımlı değiller; e-Adisyon bildirimi ve ÖKC entegrasyonu konusu satış görüşmesinde dürüstçe konuşulur.
3. **Rakiplerin boş bıraktığı yer:** okey salonu ve çay bahçesi hiçbir rakibin sitesinde segment olarak geçmiyor.
4. **Ankara'da yoğunlar** ve sahada demo edilebilirler.

## 5. Müşteri profilleri (persona)

Bu profiller **hipotezdir.** İsimler temsilîdir, gerçek kişi değildir. 10 saha görüşmesinden sonra güncellenir.

### 5.1 "Kafeci Kerem" · 31, Çankaya'da 12 masalı kafe, 2 yıllık

- **Günü:** 08:30 açılış, 12:00-14:00 öğle, 16:00-19:00 öğrenci yoğunluğu, 23:00 kapanış. Kapanışta kasayı kendisi sayıyor.
- **Derdi:** "Ay sonunda ciro iyi görünüyor ama hesaba para kalmıyor." Hangi ürünün kazandırdığını bilmiyor. Barista ikram yazıyor, kimse sormuyor.
- **Şu an:** Ya kâğıt adisyon + yazarkasa ya da ucuz bir bulut POS.
- **Satın alma tetikleyicisi:** Kasada açık çıkması, yeni personel, ikinci şube düşüncesi.
- **İtirazları:** "Ayda X lira daha mı?", "Personel alışamaz", "Verilerim ne olacak?"
- **Instagram'da:** Akşam 23:30'dan sonra Reels kaydırıyor. Barista ve kahve hesaplarını takip ediyor.
- **Onu durduracak cümle:** "Kasada 340 lira eksik. Kimse silmedim diyor."

### 5.2 "Çay Bahçesi Hüseyin Abi" · 54, Keçiören'de 40 masalı çay bahçesi + tost

- **Günü:** Öğleden sonra ve akşam yoğun, yazın patlıyor, kışın sakin.
- **Derdi:** Çay sayısını tahmin ediyor. 3 garsonun hangisinin hangi masaya baktığı karışıyor. Nakit ağırlıklı.
- **Şu an:** Defter, kafa hesabı, yazarkasa.
- **İtirazları:** "Bize program lazım değil." "Bilgisayardan anlamam." "İnternet çekmiyor."
- **Satın alma:** Oğlu veya kızı ikna eder. Karar yüz yüze, demo sahada.
- **Instagram'da:** Facebook'ta daha aktif. Oğlu Instagram'da.
- **Onu durduracak cümle:** "Bugün kaç çay sattın? Tahminen değil, tam olarak."
- **Not:** Bu segmentte reklam muhatabı çoğunlukla **işletmenin genç kuşağı.**

### 5.3 "Okey Salonu Murat" · 42, Etimesgut'ta 18 masalı oyun salonu + kafe

- **Günü:** 14:00-02:00. Masa ücreti + içecek. Turnuva geceleri.
- **Derdi:** Hangi masanın kaç saattir açık olduğu, oyun ücreti ile içecek hesabının birleştirilmesi, gece kapanışta tutmayan kasa.
- **Şu an:** Defter ya da genel bir adisyon programı, masa süresi elle.
- **Fırsat:** Hiçbir rakip bu segmente konuşmuyor.
- **Dikkat:** Süreli masa / oyun ücreti modülü (TUFAZ Play) **GELİŞTİRMEDE.** Bu segmentle ilk ilişki anket ve erken erişim listesi üzerinden kurulur, satış vaadiyle değil.
- **Onu durduracak cümle:** "7 numaralı masa kaç saattir açık? Ezbere değil, ekranda."

### 5.4 "Kahvaltıcı Selin" · 38, İncek'te 30 masalı kahvaltı salonu

- **Derdi:** Cumartesi-pazar sabahı 3 saatte haftanın cirosunun yarısı. Masa devri, serpme kahvaltının porsiyon maliyeti.
- **Onu durduracak cümle:** "Pazar 10:30, 30 masa dolu. Hangisi ödedi?"

### 5.5 "Açılışa Hazırlanan Emre" · 27, ilk kafesini açıyor

- **Derdi:** Her şey aynı anda: kira, tadilat, ekipman, menü, personel.
- **Fırsat:** Geçiş derdi yok, alışkanlık yok. En kolay müşteri.
- **Onu durduracak cümle:** "Açılış listende kasa sistemi var mı, yoksa son haftaya mı kaldı?"
- **İçerik:** "Kafe açarken" serisi (ekipman, menü maliyeti, kasa kurulumu), açılışa 30 gün kala ilgisini çeker.

## 6. Doğrulama planı: 10 saha görüşmesi (reklam bütçesinden önce)

Para harcamadan önce, Ankara'da ilk dalga segmentlerinden 10 işletme sahibiyle 15'er dakika konuşulur. Satış yapılmaz, soru sorulur. Sorular:

1. Gün sonunda kasayı nasıl kapatıyorsunuz? Son açık ne zaman çıktı, ne kadardı?
2. Şu an hangi programı kullanıyorsunuz? En çok neye kızıyorsunuz?
3. Bir ürünün size kaça mal olduğunu biliyor musunuz? Hangisi en çok kazandırıyor?
4. Personel bir ürünü silse veya ikram yazsa fark eder misiniz?
5. Program seçerken kime danışırsınız?
6. Ayda ne kadar öderdiniz? Ne kadarı "çok"?
7. İnternet kesilince ne oluyor?
8. Telefonda hangi uygulamalara bakıyorsunuz, Instagram'da kimi takip ediyorsunuz?
9. (Okey/çay bahçesi) Masa süresini ve oyun ücretini nasıl takip ediyorsunuz?
10. Garsona sesle sipariş verip ekrana düşmesi işinize yarar mı, yoksa garip mi gelir?

Cevaplar **birebir** not edilir ve `drafts/saha_gorusmeleri.md` dosyasına yazılır. Bu cümleler reklam metinlerinin ham maddesidir. Kişinin izni olmadan adı veya işletmesi kullanılmaz.

## 7. Mesaj hiyerarşisi (segmentlere göre)

| Segment | 1. mesaj | 2. mesaj | 3. mesaj |
| --- | --- | --- | --- |
| Kafe | Kasadaki açık ve ikram | Ürün başına kâr | QR'dan sipariş |
| Çay bahçesi | Tam sayı (tahmin değil) | Garson çağır butonu | Kolay kullanım |
| Okey salonu | Masa süresi (erken erişim) | Gece kapanış | Oyun + içecek tek hesapta (GELİŞTİRMEDE) |
| Kahvaltı | Hafta sonu masa devri | Porsiyon maliyeti | Hesap iste butonu |
| Yeni açılan | Açılış kontrol listesi | Kurulum kolaylığı | Açık fiyat |
