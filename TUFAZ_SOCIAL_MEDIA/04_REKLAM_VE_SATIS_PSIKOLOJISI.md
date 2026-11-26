# 04 · Reklam ve Satış Psikolojisi

Bu dosya ders kitabı özeti değil. Her yöntem bir TUFAZ cümlesine çevrildi. `{{...}}` olan yerler gerçek veri gelmeden yayınlanmaz.

## 0. Etik sınır (pazarlık konusu değil)

Kullanılmayacaklar: sahte yorum, sahte müşteri, uydurma başarı hikâyesi, kazanç garantisi, satın alınmış takipçi, toplu izinsiz DM, sahte kıtlık ("son 3 kontenjan"), sahte geri sayım, rakibi adıyla kötüleme, şikâyet sitesindeki kişileri alıntılama. `tools/tr_kontrol.py` bunların bir kısmını otomatik yakalar.

## 1. Yöntemler

### 1.1 AIDA (Dikkat, İlgi, İstek, Eylem)

Reels'in doğal iskeleti.

| Aşama | TUFAZ örneği (kafe) |
| --- | --- |
| Dikkat | "Dün gece kasada 340 lira eksik çıktı." |
| İlgi | "Kimse ürün silmedim diyor. Fişte 3 çay, adisyonda 2." |
| İstek | "Ekranda bir satır: hangi ürün, saat kaçta, kim." **{{kalem silme logu GELİŞTİRMEDE, kapanmadan yayınlanmaz}}** |
| Eylem | "Yorumlara KASA yaz, kapanış kontrol listesini göndereyim." |

### 1.2 PAS (Problem, Kışkırtma, Çözüm)

Carousel ve reklam metni için.

- **Problem:** Hafta sonu kahvaltıda 30 masa dolu.
- **Kışkırtma:** Biri ödemeden kalktı. Hangisi olduğunu kapanışta, tutmayan kasadan öğreniyorsun.
- **Çözüm:** Masa planında her masanın rengi: boş, dolu, hesap bekliyor. Ödenmeyen masa kırmızı kalır.

### 1.3 FAB (Özellik, Avantaj, Fayda)

| Özellik | Avantaj | Fayda (patronun cebinde) |
| --- | --- | --- |
| QR'dan garson çağır butonu | Müşteri el kaldırıp beklemiyor | Garson daha az boşa yürüyor, masa daha hızlı dönüyor |
| Fire / zayi kaydı | Çöpe giden ürün kayda giriyor | Ay sonunda "nereye gitti" sorusunun cevabı var |
| Saatlik yoğunluk raporu | Hangi saatin dolu olduğu görülüyor | Personel vardiyası tahminle değil veriyle kuruluyor |

### 1.4 Jobs to Be Done (yapılacak iş)

Patron bir "POS" satın almıyor. Şu işleri yaptırmak için birini işe alıyor:

1. **"Gece eve giderken kasanın tuttuğundan emin olmak."**
2. "Personel bana sormadan ikram yazmasın."
3. "Hangi ürünü menüden çıkaracağımı bilmek."
4. "Yoğun saatte mutfağa yanlış sipariş gitmesin."
5. "Müşteri hesap beklerken sinirlenmesin."

**Bütün içerik takvimi bu beş işe göre etiketlendi** (bkz. 16, `is` sütunu).

### 1.5 Problem odaklı satış

Satış görüşmesi ürünle değil, teşhisle açılır: "Son kasa açığı ne zaman çıktı?" robotPOS'un "İhtiyaç analizi yapın" çağrısı aynı mantık. TUFAZ versiyonu: **"10 Dakikalık Kasa Kontrolü"** (ücretsiz, WhatsApp'tan veya yüz yüze).

### 1.6 Değer odaklı satış

Fiyatı aylık bedel olarak değil, **önlenen kayba** karşı konuşmak. Ama rakamı biz uydurmayız, müşterinin kendi rakamını kullanırız:

> "Geçen ay kasada toplam ne kadar açık çıktı?" → "{{müşterinin rakamı}}" → "TUFAZ ayda {{fiyat}}. O açığın {{oran}}'ini yakalasa kendini çıkarıyor."

Kazanç garantisi verilmez; hesap müşteriye yaptırılır.

### 1.7 Danışmanlık temelli satış

Satış kişisi değil, "kasa danışmanı." İlk görüşmede ürünü göstermeden 3 tavsiye verilir (fire kaydı, kapanış rutini, ikram yetkisi). Programı almasa bile işine yarar. Bu, TUFAZ'ın 15'teki DM'lerinin ve 12'deki hikâyelerin tonudur.

### 1.8 Kayıptan kaçınma

İnsanlar aynı miktarı kaybetmekten, kazanmaktan daha çok rahatsız olur. Türk esnafının dili de kayıp: "kaçak", "açık", "fire", "zayi".

- Zayıf: "TUFAZ ile kârınızı artırın."
- Güçlü: "Ayda kaç liranın nereye gittiğini bilmiyorsan, o para gidiyor."

**Kural:** Kayıp mesajı korku değil merak üretmeli. "Batacaksın" değil, "nereye gidiyor bak."

### 1.9 Sosyal kanıt (müşteri yokken)

| Bugün kullanılabilir | Gerçek müşteri gelince |
| --- | --- |
| Kurucunun yüzü, adı, hikâyesi | Müşterinin adıyla, izinli video |
| Saha ziyareti (izinli) | Ortak (collab) gönderi |
| Yapım günlüğü (açık geliştirme) | Kullanım rakamı (gerçek) |
| Erken erişim listesindeki gerçek kayıt sayısı | Google yorum puanı |
| Açık fiyat | Vaka çalışması |

"8.000+ işletme" gibi bir rakam olmadığı için tersini yapıyoruz: **"Yeniyiz. Ankara'dayız. Kurucumuz telefonu açıyor."** Küçüklük, yakınlığa çevriliyor.

### 1.10 Fiyat çerçeveleme

- **Günlük bedel:** "{{fiyat/30}} TL. Bir çay parasından az." (fiyat belli olunca hesaplanır)
- **Karşılaştırma:** Rakiplerin ek modül ücretleri var (Adisyo'da ÖKC +₺565, QR +₺546 /ay, kendi sitesinde). TUFAZ "tek fiyat, hepsi dahil" olursa bu bir çerçevedir. **{{paket yapısı kararı}}**
- **Personel karşılığı:** "Yarım günlük bir garson maaşının {{oran}}'i."

### 1.11 Çapa etkisi

İlk görülen rakam sonraki değerlendirmeyi etkiler. Fiyat sayfasında önce "ayda kasada çıkan ortalama açık" sorusu sorulur (müşteri kendi rakamını yazar), sonra fiyat görünür. Paket tablosunda üst paket solda durur.

### 1.12 Gerçek aciliyet

Uydurma aciliyet yok. Gerçek olanlar:

- **Mevsim:** Çay bahçeleri için sezon öncesi (Mart-Nisan) kurulum. Yazın ortasında sistem değiştirilmez.
- **Mevzuat:** e-belge geçiş tarihleri (TUFAZ bu modülleri yapınca).
- **Erken erişim:** Patron AI pilotu için gerçekten sınırlı pilot işletme sayısı (gerçek kapasite neyse, o yazılır).
- **Açılış tarihi:** Yeni işletmenin açılış günü.

### 1.13 Karar sürtünmesini azaltmak

- Demo talebi 3 soruyla: işletme türü, masa sayısı, ilçe.
- WhatsApp tek dokunuşla, hazır mesajla açılır.
- Kurulum ve veri aktarımı kimin işi, ilk mesajda yazılır.
- "Taahhüt yok" seçeneği varsa en başta söylenir. **{{doğrula}}**

### 1.14 Fayda odaklı metin yazarlığı

Kural: her özelliğin sonuna "yani?" diye sor, cevap paraya, zamana veya huzura varana kadar.

> Raporlama → yani? → Hangi ürünün sattığını görürsün → yani? → Az satanı menüden çıkarırsın → yani? → Stokta bekleyen para azalır.

### 1.15 Merak uyandıran başlık

| Formül (`hooks.json`) | TUFAZ başlığı |
| --- | --- |
| #1 Cost Confession | "340 lira. Bir gecede, bir kasadan." |
| #3 Nobody Tells You | "Kafe açarken kimse sana kapanışı anlatmıyor." |
| #12 The Objection | "'Defter yeter.' Yeter, ta ki..." |
| #13 Before/After | Buruşuk adisyon → masa planı ekranı |
| #14 The Callout | "Okey salonu işletenler, bu sizin için." |
| #16 Verbatim Question | "'Bizim internet çok kesiliyor, ne olacak?' Her hafta soruluyor." |
| #20 Permission | "Kasa sistemi için 50 bin lira donanım almana gerek yok." **{{doğrula: hangi donanımla çalışıyor}}** |
| #22 Contrarian Flip | "Ucuz program pahalıya patlar. Pahalı program da." |

### 1.16 Mikro dönüşümler

Demo büyük bir adım. Önce küçük evetler:

1. Reels'i kaydetmek
2. Yorumlara **KASA** yazmak → otomatik DM ile "Kapanış Kontrol Listesi" PDF'i
3. Hikâye anketine cevap
4. WhatsApp'tan "Kasa kontrolü" mesajı
5. 15 dakikalık demo
6. Teklif

### 1.17 Yeniden hedefleme

- Reels'i %50+ izleyen → 7 gün içinde demo reklamı
- Profili ziyaret edip takip etmeyen → "Kurucu kim" tanıtımı
- WhatsApp'ı açıp yazmayan → itiraz videoları (fiyat, geçiş, internet)
- Detaylar: 13.

### 1.18 Satın alma itirazlarını karşılama

| İtiraz | Cevap çerçevesi |
| --- | --- |
| "Pahalı" | Önce kendi açığını hesaplatmak (1.6). Sonra günlük bedel |
| "Zaten X kullanıyorum" | Kötülemeden: "Neye kızıyorsunuz?" → o tek konuda fark |
| "Personel alışamaz" | Garsonun 10 dakikalık eğitim videosu (gerçek çekilmiş) |
| "İnternet kesilince?" | Mimarinin gerçek davranışı **{{kesinti testi sonucu}}** |
| "Yeni firmasınız, batarsanız?" | Veri dışa aktarım (CSV), kurucunun adı ve telefonu, taahhütsüz seçenek |
| "e-Adisyon / e-Fatura var mı?" | Dürüst: "Bugün yok. {{tarih}} hedefliyoruz. Bildirimi aldıysanız bugün size uygun değiliz." |
| "Yemeksepeti entegrasyonu?" | Dürüst: "Yok. Paket servisiniz cironuzun yarısından fazlaysa şimdilik size uygun değiliz." |

Dürüst "uygun değiliz" cevabı kısa vadede satış kaybettirir, uzun vadede referans kazandırır. Şikâyetlerin 7. teması "satışta verilen söz tutulmuyor."

### 1.19 Demo odaklı müşteri kazanımı

Demo, ürün turu değil **müşterinin kendi menüsüyle 15 dakika:**

1. (Önceden) Menünün fotoğrafını WhatsApp'tan iste.
2. Demoda o menü yüklenmiş olarak açılır. "Sizin latteniz bu."
3. Bir masa aç, QR'dan sipariş ver, mutfağa düşür, hesap al.
4. Raporda o 3 siparişin kârını göster.
5. Tek soru: "Bunu yarın kafede denemek ister misiniz?"

---

## 2. Bütün modüller için özellik → fayda çevirisi

Durum sütunu 21'deki matristen gelir. **GELİŞTİRMEDE** olanlar yalnızca "yapıyoruz" diliyle anlatılır.

| Modül | Durum | Özellik anlatımı (kullanmayacağız) | Fayda anlatımı (kullanacağız) |
| --- | --- | --- | --- |
| Adisyon ve sipariş | PİLOT | Masa bazlı sipariş yönetimi | Hangi masanın ne yediği, ne ödediği, ne beklediği tek ekranda |
| Masa planı | PİLOT | Salon ve masa durum takibi | Kalkan müşterinin masası "hesap bekliyor" diye kırmızı kalır |
| Hızlı satış | PİLOT | Hızlı kasa ekranı | Büfede iki dokunuşta satış, kuyruk kısalır |
| QR Menü | PİLOT | Dijital menü | Fiyat değişince menü bastırmazsın |
| QR'dan sipariş, garson çağır, hesap iste | PİLOT | QR sipariş modülü | Müşteri el kaldırıp beklemez, garson boşa yürümez |
| Mutfak ekranı ve yazıcı yönlendirme | PİLOT | KDS entegrasyonu | Çay ocağa, tost mutfağa; kâğıt kaybolmaz |
| Stok ve fire | PİLOT | Stok hareketleri | Çöpe gideni yazarsın, ay sonunda "nereye gitti" diye sormazsın |
| Ürün başına kâr | PİLOT | Maliyet alanı | Hangi ürünün kazandırdığını, hangisinin sadece yer kapladığını görürsün |
| Raporlar ve saatlik yoğunluk | PİLOT | Gelişmiş raporlama | Personeli tahminle değil, dolu saate göre koyarsın |
| CSV dışa aktarım | PİLOT | Veri dışa aktarma | Verin senin. Gidersen yanında götürürsün |
| Personel, rol, PIN | PİLOT | Yetkilendirme | Garson yönetici ekranına giremez |
| Müşteri, puan | PİLOT | CRM ve sadakat | Düzenli müşterini tanırsın |
| Kalem silme / iptal kaydı | GELİŞTİRMEDE | Denetim logu | Silinen ürünü, saatini ve kimin sildiğini görürsün |
| Reçete | GELİŞTİRMEDE | Reçete yönetimi | Bir latte sana tam olarak kaça mal oluyor |
| Patron Yapay Zekâsı | GELİŞTİRMEDE | AI destekli raporlama | Sabah telefonuna tek cümle: "Dün tost satışı %20 düştü, peynir stoğu bitmek üzere." |
| Bas-Konuş sesli sipariş | GELİŞTİRMEDE | Türkçe ses tanıma | Garson tuşa basıp "7'ye iki çay bir tost" der, sipariş ekrana düşer |
| TUFAZ Play (eğlence) | GELİŞTİRMEDE | Oyun ve eğlence modülü | Masa saati, oyun ücreti ve içecek tek hesapta |
| Rezervasyon ve ön ödeme | PLAN | — | (anlatılmaz) |
| Yemek platformu entegrasyonu | PLAN | — | (anlatılmaz) |
| ÖKC / fiziksel POS | PLAN | — | (anlatılmaz) |
| e-Fatura, e-Arşiv, e-Adisyon | PLAN | — | (anlatılmaz, sorulursa dürüst cevap) |
| Tedarik, Olay, Pro, Patron paketleri | PLAN | — | (anlatılmaz) |

## 3. Tek cümlelik çekirdek

**"Kasandan kaçanı gösteren sistem."**

Alt cümle seçenekleri (A/B test edilir):

- A: "Sen misafire bak. Kasayı TUFAZ tutar."
- B: "Adisyon, mutfak, stok ve kasa. Ankara'dan, Türkçe, açık fiyatla."
- C: "Ay sonunda 'para nereye gitti' diye sormayan işletmeler için."
