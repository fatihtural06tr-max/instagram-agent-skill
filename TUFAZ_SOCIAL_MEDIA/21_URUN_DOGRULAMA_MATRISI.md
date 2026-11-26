# 21 · Ürün Doğrulama Matrisi

**Bu dosya bütün pazarlama çalışmasının emniyet kemeridir.** Hiçbir içerik, reklam veya DM, burada "CANLI" görünmeyen bir özelliği satışa hazırmış gibi anlatamaz.

Tarih: 26 Kasım 2026

## 1. Kaynak durumu

| Kaynak | Durum | Not |
| --- | --- | --- |
| TUFAZ POS kaynak kodu | **Erişilemedi** | Bu çalışma ortamında TUFAZ adlı bir depo yok. GitHub hesabında `instagram-agent-skill`, `pyovex-pos` (boş) ve `pyovex-pos1` var. |
| TUFAZ web sitesi | **Bulunamadı** | "TUFAZ POS", "TUFAZ adisyon", "TUFAZ restoran yazılımı" aramaları sonuç vermedi. |
| TUFAZ logosu, renkleri, fiyatları | **Bulunamadı** | Marka materyali paylaşılmadı. |
| PYOVEX POS (`pyovex-pos1`) | **İncelendi ve çalıştırıldı** | Aynı GitHub hesabında, Haziran 2026 tarihli, Ankara/Çankaya örnek verili bir POS prototipi. TUFAZ ile ilişkisi **doğrulanmalı**. |
| Kullanıcının brief'i | Okundu | Modül listesi (Patron AI, Bas-Konuş, TUFAZ Play/Pro/Tedarik/Patron/Olay vb.) yalnızca brief'te geçiyor. |

> **Varsayım A (doğrulanmalı):** PYOVEX POS, TUFAZ POS'un önceki adı veya ilk sürümüdür. Bu varsayım doğruysa aşağıdaki "Prototipte var" sütunu TUFAZ için kanıt sayılır. Yanlışsa tüm satırlar "BİLİNMİYOR"a düşer.

## 2. Durum etiketleri

Her içerikte ve satış konuşmasında bu dört etiketten biri kullanılır:

- **CANLI**: Gerçek bir işletmede en az 30 gün çalıştı, destek ekibi kurulumunu yapabiliyor. Reklamı yapılabilir.
- **PİLOT**: Kodda var, çalışıyor ama sahada sınırlı. Organik içerikte gerçek ekranı gösterilebilir ve nasıl çalıştığı anlatılabilir. **Performans veya güvenilirlik vaadi ("hiç kesilmez", "hatasız") ve ücretli reklam, en az bir işletmede 30 gün sorunsuz çalıştıktan sonra.**
- **GELİŞTİRMEDE**: Kodda yok veya yarım. Yalnızca "yapıyoruz" günlüğü (build in public) olarak anlatılır, erken erişim listesi toplanır.
- **PLAN**: Fikir aşaması. Instagram'da hiç anlatılmaz.

## 3. Modül modül kanıt matrisi

"Prototipte var" sütunu PYOVEX kodunun okunmasıyla ve uygulamanın yerelde çalıştırılıp ekran görüntüsü alınmasıyla doldu. Ekran görüntüleri: `assets/reference/pyovex_prototip/`.

| Modül (brief) | Prototipte var mı | Kanıt | Önerilen etiket (Varsayım A doğruysa) | İçerikte nasıl anlatılır |
| --- | --- | --- | --- | --- |
| Adisyon ve sipariş yönetimi | **Evet** | Masa açma, ürün ekleme, masa taşıma, ödeme, iptal + iptal nedeni (`/api/orders/:id/cancel`, `cancelReason`) | PİLOT → saha testinden sonra CANLI | Ekran kaydıyla, gerçek akış |
| Hızlı satış (büfe/kasa) | **Evet** | `quick-sale` ekranı, `/api/quick-sale/pay` | PİLOT | Büfe ve gel-al segmentine |
| Masa / salon planı | **Evet** | Bölgeler (Salon vb.), Boş / Dolu / Rezerve / Hesap Bekliyor durumları | PİLOT | Ekran kaydı |
| QR Menü | **Evet** | Herkese açık menü sayfası, masaya özel bağlantı | PİLOT | Mobil ekran kaydı |
| QR'dan sipariş, garson çağır, hesap iste | **Evet** | `/api/public/menu/:slug/order`, `/api/qr/call-waiter`, `/api/qr/request-bill` | PİLOT | En güçlü demo anı, gerçek telefonla çekilmeli |
| Mutfak ekranı (KDS) ve yazıcı yönlendirme | **Evet** | `/api/kds/orders`, kategoriye göre yazıcı yönlendirme, ESC/POS çıktı | PİLOT | Fiziksel yazıcıyla test edilmeden "sorunsuz" denmez |
| Müşteri ekranı | **Evet** | `/customer-display` | PİLOT | Kısa B-roll |
| Stok | **Kısmen** | Stok miktarı, minimum stok, giriş/çıkış/fire hareketleri, negatif stok engeli | PİLOT | "Fire ve zayi kaydı" anlatılabilir |
| Reçete yönetimi | **Hayır** | Ürün başına tek maliyet alanı var (`costPrice`), malzeme bazlı reçete yok | GELİŞTİRMEDE | Vaat edilmez |
| Kâr / maliyet görünürlüğü | **Kısmen** | Sipariş başına kâr hesabı (satış fiyatı eksi maliyet) | PİLOT | "Ürün başına kâr" demo edilebilir |
| Raporlama | **Evet** | Günlük/haftalık/aylık, ürün bazlı, kategori bazlı, ödeme tipi, saatlik yoğunluk, CSV dışa aktarım | PİLOT | Veri sahipliği mesajı (CSV) |
| Personel yönetimi | **Kısmen** | Kullanıcı, rol, PIN; yetki listesi 5 alan (pos, products, reports, settings, staff) | PİLOT | Vardiya, prim, puantaj yok; vaat edilmez |
| Garson uygulaması | **Belirsiz** | Ayrı mobil uygulama yok; web arayüzü tablette açılabilir | Doğrulanmalı | "Tabletten sipariş" denebilir, "garson uygulaması" denmez |
| Denetim kaydı (iptal/ikram takibi) | **Kısmen** | Giriş, ödeme, ürün ve stok değişikliği loglanıyor; **sipariş kalemi silme ve indirim loglanmıyor** | GELİŞTİRMEDE | "Silinen ürünü görürsünüz" mesajı bu açık kapanmadan kullanılmaz |
| Müşteri, puan, borç (cari) | **Kısmen** | Müşteri kaydı, puan ve borç alanları | PİLOT | Tahsilat takibi diye sunulmaz |
| Kampanya (paket menü, kupon) | **Kısmen** | Kampanya kayıtları (paket, menü, kupon) | PİLOT | — |
| Çoklu cihaz, lisans | **Evet** | Cihaz listesi, lisans doğrulama, yedekleme | PİLOT | — |
| Yerel çalışma (internet bağımsızlığı) | **Muhtemelen** | Yerel Node sunucusu + Electron masaüstü, veri yerel dosyada | Doğrulanmalı | Kesinti testi yapılmadan iddia edilmez; ayrıca slogan robotPOS'a ait |
| **Patron Yapay Zekâsı** | **Hayır** | Kodda AI çağrısı yok | GELİŞTİRMEDE | Yapım günlüğü + erken erişim listesi |
| **Bas-Konuş sesli sipariş** | **Hayır** | Ses tanıma kodu yok | GELİŞTİRMEDE | Yapım günlüğü; demo videosu ancak çalışan sürümle |
| **Eğlence modülü / TUFAZ Play** | **Hayır** | Oyun, okey, süreli masa yok | GELİŞTİRMEDE | Önce segment araştırması (anket) |
| TUFAZ Pro / Patron / Tedarik / Olay | **Hayır** | Kodda yok | PLAN | Anlatılmaz |
| Rezervasyon ve ön ödeme | **Hayır** | Masa durumunda "Rezerve" var, rezervasyon modülü yok | PLAN | Anlatılmaz |
| Yemek platformu entegrasyonları | **Hayır** | Yemeksepeti, Getir, Trendyol, WhatsApp kayıtları "disconnected" yer tutucu | PLAN | Anlaşma imzalanmadan logo kullanılmaz |
| Fiziksel POS / ÖKC entegrasyonu | **Hayır** | Kodda yok | PLAN | Anlatılmaz |
| E-fatura / e-arşiv / e-adisyon | **Hayır** | Kodda yok | PLAN | Anlatılmaz. Rakiplerin hepsinde var, bu bir satış itirazı olarak hazırlıklı olunmalı |

## 4. Entegrasyonlar için özel kural

Üç ayrı durum var ve dilde birbirine karışmaz:

1. **Anlaşma imzalandı**: "X ile entegrasyon çalışması başladı." Logo kullanılmaz, iş ortağının yazılı izni olmadan isim de kullanılmaz.
2. **Geliştirme bitti, test ediliyor**: "X entegrasyonunu pilot işletmede deniyoruz."
3. **Aktif**: "X siparişleriniz TUFAZ ekranına düşer." Logo, iş ortağının marka kurallarına göre kullanılır.

## 5. Pazarlamayı doğrudan etkileyen açıklar

1. **E-fatura / e-adisyon yok.** Türk rakiplerin hepsinde var (Adisyo, NarPOS, SambaPOS, robotPOS, RestoPOS). Yasal zorunluluk kapsamındaki işletmeye bugün satış yapılamaz. Hedef segment buna göre seçilmeli (bkz. 03).
2. **Yemek platformu entegrasyonu yok.** Paket servis ağırlıklı işletme bu yüzden ilk dalga hedefte değil.
3. **Kalem silme ve indirim logu yok.** "Kayıp kaçak" ana mesajımızın en güçlü kanıtı bu. Geliştirme önceliği 1 olmalı; küçük iş, büyük pazarlama değeri.
4. **Patron AI ve Bas-Konuş yok.** En farklılaştırıcı iki özellik henüz kodda değil. Strateji bunları "yapım günlüğü" olarak anlatıp gerçek bir erken erişim listesi toplamak üzerine kuruldu.

## 6. Sizden gereken onaylar

- [ ] PYOVEX = TUFAZ mı? (Varsayım A)
- [ ] TUFAZ'ın güncel kaynak kodu veya çalışan sürümüne erişim
- [ ] Gerçek logo dosyaları ve varsa renk kodları
- [ ] Fiyatlar ve paket adları
- [ ] Sahada çalışan işletme var mı, kaç tane, kaç gündür
- [ ] Patron AI ve Bas-Konuş için gerçekçi tarih
- [ ] Destek saatleri ve kanalları (vaat edeceğimiz şey bu)
- [ ] Şirket unvanı, KEP/vergi bilgisi (reklam hesabı ve WhatsApp Business doğrulaması için)
