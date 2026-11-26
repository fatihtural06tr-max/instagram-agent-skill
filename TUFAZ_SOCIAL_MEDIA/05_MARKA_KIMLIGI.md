# 05 · Marka Kimliği (Instagram Tasarım Sistemi)

> **Durum: ÖNERİ.** Mevcut bir TUFAZ logosu, renk paleti veya tasarım dosyası bu çalışmada bulunamadı (bkz. 21). Aşağıdaki sistem, gerçek marka materyali gelene kadar kullanılmak üzere hazırlandı. Gerçek logo geldiğinde yalnızca `assets/logos/` değişir; renk ve tipografi sistemi korunabilir veya gerçek renklere göre yeniden ayarlanır.

## 1. Fikir: "Fiş"

Rakiplerin hepsi aynı görünüyor: mavi degrade, tablet fotoğrafı, gülümseyen garson stok fotoğrafı. TUFAZ'ın imzası, Türk esnafının her gün elinde tuttuğu nesne: **adisyon fişi.**

- Kâğıt rengi zemin, tırtıklı alt kenar, eşit aralıklı (monospace) rakamlar, noktalı çizgiyle hizalanmış satırlar, en altta **TOPLAM.**
- Her içerik bir fiş gibi okunur: kalemler, rakamlar, sonuç.
- Gelenekten gelen bir nesne, teknolojiyle birleşiyor. Kasanın dili.

Bu fikir PYOVEX prototipinin arayüz renkleriyle (lacivert, mavi, yeşil) uyumlu tutuldu; ürün ekranı ile Instagram görselleri yan yana aynı aileden görünür.

## 2. Renkler

| Rol | Ad | HEX | Kullanım |
| --- | --- | --- | --- |
| Ana koyu | **Gece Laciverti** | `#0B1F3A` | Kapaklar, Reels zemini, profil fotoğrafı zemini |
| Ana koyu 2 | Derin Lacivert | `#071A33` | Degrade alt ucu, gölgeli kartlar |
| Ana açık | **Fiş Kâğıdı** | `#F6F3EC` | Carousel iç sayfaları, fiş kartları |
| Metin | Mürekkep | `#111827` | Kâğıt üstü metin |
| Marka | **TUFAZ Mavisi** | `#2563EB` | Buton, bağlantı, vurgu çizgisi (ürün arayüzündeki mavi) |
| Vurgu | **Kehribar** | `#F59E0B` | Kayıp, açık, uyarı rakamı (lacivert zeminde) |
| Vurgu (kâğıtta) | Koyu Kehribar | `#B45309` | Kayıp rakamı kâğıt zeminde (kontrast için) |
| Olumlu | Kasa Yeşili | `#10B981` / kâğıtta `#047857` | "Tuttu", "çözüldü" |
| Hata | Kırmızı | `#DC2626` | Yalnızca "silindi / iptal" satırında |
| Nötr | Arduvaz | `#64748B` | Açıklama, dipnot |
| Çizgi | Sis | `#CBD5E1` | Noktalı fiş çizgisi |

**Oran kuralı:** Bir görselde %60 zemin (lacivert veya kâğıt), %30 metin, %10 vurgu. Kehribar yalnızca **bir** rakamda. İki rakam kehribarsa hiçbiri vurgulu değildir.

**Kontrast:** Lacivert üstü beyaz ve kehribar, kâğıt üstü mürekkep ve koyu kehribar WCAG AA eşiğini geçecek şekilde seçildi. Açık mavi üstüne beyaz küçük metin yazılmaz.

## 3. Tipografi

Üçü de SIL Open Font License; ticari kullanım ve reklamda serbest.

| Rol | Font | Ağırlık | Boyut (1080 genişlik) |
| --- | --- | --- | --- |
| Başlık | **Inter Display** | Black (900) / ExtraBold (800) | 88-140 px, satır aralığı 0,95 |
| Alt başlık | Inter Display | SemiBold (600) | 40-52 px |
| Gövde | **Inter** | Medium (500) | 32-38 px (32 altı yasak) |
| Rakam ve fiş satırı | **JetBrains Mono** | Bold (700) / Medium | 34-64 px |
| Dipnot, el adı | Inter | Medium | 24-26 px |

Kurallar: Başlıkta en fazla 6 kelime. Rakamlar her zaman monospace. Tamamı büyük harf yalnızca fiş başlığında ("ADİSYON", "TOPLAM"). Türkçe karakterler (İ, ı, ş, ğ) her fontta test edildi.

## 4. Grid ve boşluk

- Feed: **1080x1350** (4:5). Dış kenar boşluğu **96 px**, kapak yazısı için **120 px** güvenli alan (ızgara kırpması).
- Reels / Hikâye: **1080x1920.** Yazı güvenli alanı: y=250 ile y=1440 arası, sağdan 230 px boş (beğeni/yorum ikonları).
- 8 px taban ızgarası. Bloklar arası 32 / 48 / 64 px.
- Her sayfada sağ altta `@tufazpos` (24 px, %60 opaklık).
- Carousel sayfa numarası sağ üstte: `3/8` (JetBrains Mono).

## 5. İkon sistemi

- Çizgi ikon, 2,5 px kalınlık, yuvarlak uç. Prototipin SVG ikon diliyle aynı aile.
- Emoji, ikon yerine kullanılmaz.
- Temel set: kasa, fiş, masa, mutfak, QR, stok kutusu, grafik, kullanıcı, mikrofon (Bas-Konuş), çay bardağı, okey taşı.

## 6. Zeminler

1. **Gece:** `#0B1F3A` düz veya `#0B1F3A → #071A33` dikey degrade. Kapak ve Reels.
2. **Kâğıt:** `#F6F3EC` + çok hafif kâğıt dokusu (%3 gürültü). İç sayfa.
3. **Fiş kartı:** Kâğıt rengi, alt kenar tırtıklı, gölge `0 24px 48px rgba(0,0,0,.35)` lacivert zemin üstünde.
4. Fotoğraf zemini: Gerçek işletme fotoğrafı + %55 lacivert örtü. Stok fotoğraf kullanılmaz.

## 7. Ürün ekran görüntüsü kullanımı

- Ekran görüntüsü **gerçek** olacak. Mockup yalnızca çerçevesi için (tablet/telefon çerçevesi).
- Müşteri verisi, kişi adı, telefon görünmez. Demo verisinde "Masa 7", "Türk Kahvesi" gibi genel isimler.
- Ekranın tamamı değil, **tek bir bölgesi** büyütülür (zoom + vurgu kutusu). 1080 genişlikte tam ekran okunmaz.
- Vurgu kutusu: 4 px TUFAZ Mavisi çerçeve, 16 px köşe.
- **PYOVEX logosu görünen hiçbir ekran yayınlanmaz.** Varsayım A (21) doğrulanır ve ürün TUFAZ adıyla çalışır hâle gelince yeniden çekilir.

## 8. Fotoğraf ve video dili

- Gerçek mekân, gerçek el, gerçek kâğıt. Kafe tezgâhı, çay ocağı, okey masası.
- Işık: Doğal, sıcak. Aşırı renk düzeltmesi yok.
- Yüz: Kurucu ve ekip. Müşteri yalnızca yazılı izinle.
- Kamera: Telefon, dikey, el kamerası serbest. Kurumsal reklam filmi havası istenmiyor.
- Ses: Konuşma net, arka planda mekân sesi (çay kaşığı, kasa fişi). Telifli müzik yok (bkz. 09).

## 9. Reklam tasarım dili

- İlk karede **rakam veya fiş.** Logo ilk karede değil, son karede.
- Tek mesaj, tek rakam, tek buton.
- Reklam ile organik içerik aynı görünür; "reklam kokan" parlak tasarım yok.

## 10. Reels kapak sistemi

- 1080x1920, kapak metni orta bantta (ızgarada 1080x1350 kırpılınca görünür kalacak şekilde, y=285 ile y=1635 arası).
- Üstte seri etiketi (küçük kapsül): `KASA KAPANIŞI`, `KAYIP KAÇAK`, `YAPIM GÜNLÜĞÜ`, `PATRON SORUYOR`, `SAHADAN`.
- Ortada en fazla 4 kelimelik başlık, Inter Display Black, 120-140 px.
- Altta tek bir fiş satırı veya tek rakam.
- Seri renk kodu kapsülde: Kasa Kapanışı = kehribar, Yapım Günlüğü = mavi, Sahadan = yeşil, Patron Soruyor = beyaz.

## 11. Carousel şablonları

`assets/templates/` ve `tools/render_assets.js` içinde.

| Sayfa | Zemin | Yapı |
| --- | --- | --- |
| Kapak | Gece | Seri kapsülü, 6 kelimelik başlık, tek satır vaat, sağ altta fiş parçası |
| Bağlam | Kâğıt | Tek cümle, büyük |
| İçerik | Kâğıt | 3-7 kelimelik başlık + en fazla 25 kelime + isteğe bağlı fiş satırı veya ekran kırpıntısı |
| Özet (fiş) | Gece + fiş kartı | Bütün maddeler fiş satırı olarak, en altta TOPLAM |
| Çağrı | Gece | Tek eylem, anahtar kelime büyük (KASA) |

## 12. Hikâye şablonları

1080x1920: (1) Anket, (2) Soru kutusu, (3) Günün ipucu (fiş kartı), (4) Ekran gösterimi, (5) Demo çağrısı, (6) Yapım günlüğü. Hepsi orta bantta (y=250-1600).

## 13. Logo kullanım kuralları (öneri logo için)

`assets/logos/` içindeki öneri:

- **Kelime markası:** "TUFAZ" Inter Display Black, harf arası -2%.
- **Monogram:** Lacivert kare içinde beyaz "T", alt kenarı fiş gibi tırtıklı.
- Profil fotoğrafı: monogram, daire kırpmasına göre ortalanmış, %62 doluluk.
- Minimum boyut: kelime markası 120 px genişlik, monogram 48 px.
- Koruma alanı: "T" harfinin genişliği kadar.
- Yapılmayacaklar: gölge, degrade logo, eğme, renk değiştirme (yalnızca lacivert, beyaz veya mürekkep), fotoğraf üstüne örtüsüz koyma.

## 14. Alternatif yön (karar sizin)

Fiş konsepti tutmazsa ikinci yön: **"Gece Kasası"** — tamamen koyu, neon kehribar rakamlar, LED kasa ekranı estetiği. Daha teknolojik, daha az sıcak. Eğlence mekânı ve okey salonu segmentinde daha iyi çalışabilir. İlk 12 gönderide bir tanesi (G07) bu yönde tasarlandı; performansı karşılaştırılabilir.
