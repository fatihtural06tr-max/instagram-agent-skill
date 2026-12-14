# 05 · KUZGUN v5 Kurulum Rehberi (telefondan, FreeFlarum yönetim paneli)

Süre: yaklaşık 10 dakika. Sunucu erişimi gerekmez. Üç alan var; yalnızca **ikisi** değişiyor.

| Admin alanı | Yapılacak | Dosya |
|---|---|---|
| Görünüm → **Özel CSS’i Düzenle** | Tamamen değiştir | `02_KUZGUN_CUSTOM_CSS.txt` (8 modül) |
| Görünüm → **Özel Başlığı Düzenle** (üstbilgi) | **Değişiklik yok** | `03_KUZGUN_CUSTOM_HEADER.txt` (mevcut kodun aynısı) |
| Görünüm → **Özel Altbilgiyi Düzenle** | Tamamen değiştir | `04_KUZGUN_CUSTOM_FOOTER.txt` (Blok A + B1–B4) |

Admin adresi: `https://siberkuzgun.freeflarum.com/admin#/appearance`

Kolay yol: sohbette verilen **KUZGUN v5 kurulum kodları** sayfasında her modülün yanında **Kopyala** düğmesi ve "yapıştırdım" işareti var. Telefonda dosya indirmeden kurulum yapılabilir.

---

## Adım 0 · Yedek al (atlama)

1. Admin'de **Görünüm** sayfasını aç.
2. **Özel CSS’i Düzenle** penceresini aç. Metin kutusuna uzun bas, **Tümünü seç**, **Kopyala** de. Telefonun not uygulamasına "KUZGUN eski CSS" adıyla yapıştır. Pencereyi **kaydetmeden** kapat.
3. Aynısını **Özel Altbilgiyi Düzenle** için yap ("KUZGUN eski altbilgi").
4. Ek güvence: aynı eski kodlar repoda da duruyor: `yedek/eski_ozel_css.less`, `yedek/eski_ozel_altbilgi_canli.html`, `yedek/ozel_ustbilgi.html`. Bu dosyalar 14.12.2026'da canlı siteyle bayt bayt karşılaştırıldı.

## Adım 1 · Özel CSS (önce bu)

1. **Görünüm → Özel CSS’i Düzenle** penceresini aç.
2. Metin kutusuna uzun bas, **Tümünü seç**, ardından **Sil**. Kutu tamamen boş olmalı.
3. `02_KUZGUN_CUSTOM_CSS.txt` içeriğini yapıştır. Sohbetten kopyalıyorsan şu sırayla, her birinin sonuna alt alta ekleyerek yapıştır:
   - Dosyanın ilk satırı (başlık yorumu; isteğe bağlı)
   - **KZ-CSS 1/8** · Banner
   - **KZ-CSS 2/8** · Kurumsal sistem / kategori ağacı
   - **KZ-CSS 3/8** · Widget'lar / yerleşim
   - **KZ-CSS 4/8** · Koyu arayüz / tipografi / ikonlar
   - **KZ-CSS 5/8** · Hareketli başlıklar / giriş-kayıt
   - **KZ-CSS 6/8** · v5 renkler, gezinme, mobil çubuk, Son Aktiviteler
   - **KZ-CSS 7/8** · v5 konu listesi, konu başlığı, gönderiler
   - **KZ-CSS 8/8** · v5 üye kartı, profil, editör
4. **Kaydet**.
   - Hata mesajı çıkarsa Flarum **hiçbir şeyi kaydetmez**, site bozulmaz. En sık neden, bir modülün yarım kopyalanması. Kutuyu temizleyip baştan yapıştır.
   - Her modül kendi başına derlenebilir ve parantezleri kapalıdır. Yine de **8'inin de, sırayla** olması gerekir.

> Neden sıkıştırılmış? Flarum bu alanı veritabanında en fazla **65.535 bayt** tutabilen bir sütunda saklıyor. Yeni CSS sıkıştırılmış haliyle 60.437 bayt, yani alanın yaklaşık %92'si dolu. Bu alana **5 KB'tan fazla** ek kod koyma. Düzenlemeyi `kaynak/KUZGUN_CUSTOM_CSS_kaynak.less` (yorumlu, okunur sürüm) üzerinde yap.

**Eski CSS'ten ne kaldı, ne silindi?**
- **Kaldı (modül 1–5 içinde aynen):** banner, kategori ağacı, ikonlar, sayaçlar, widget'lar, sabit konular, koyu arayüz, tipografi, SVG ana kategori ikonları, hareketli kategori başlıkları, giriş/kayıt pencereleri (AUTH V3).
- **Silindi:** `#app.App{padding-bottom:0}` mobil bloğu, `DISCUSSION V2`, `EDITOR V3`. Bunlar editör ve mobil çakışma hatalarının kaynağıydı.

## Adım 2 · Özel Üstbilgi

**Hiçbir şey yapma.** Hareketli banner kodu (`.kg-v4`) aynen kalıyor. `03_KUZGUN_CUSTOM_HEADER.txt` yalnızca kayıt amaçlı, mevcut kodun birebir aynısı.

## Adım 3 · Özel Altbilgi

1. **Görünüm → Özel Altbilgiyi Düzenle** penceresini aç.
2. **Tümünü seç**, ardından **Sil**.
3. Sırayla yapıştır:
   - **Blok A** · altbilgi işaretlemesi: logo, bağlantılar, 5651 metni. Eski altbilginin ilk 16 satırıyla aynı.
   - **Blok B1** · `<script id="kuzgun-v5-cekirdek">` (çekirdek; **mutlaka ilk betik**)
   - **Blok B2** · `<script id="kuzgun-v5-gezinme-aktivite">`
   - **Blok B3** · `<script id="kuzgun-v5-konu-gonderi-kart">`
   - **Blok B4** · `<script id="kuzgun-v5-editor">` ve en sondaki `<!-- KUZGUN UNIFIED THEME END -->`
4. **Kaydet**.

**Eski altbilgiden ne silindi?** `<style id="kuzgun-unified-css">` bloğu ve eski büyük `<script>` (MutationObserver/DOM kodu, `kz5-accountbar`, `kz5-tabs`, `kz5-dialog`). Yalnızca altbilgi işaretlemesi (Blok A) korundu.

## Adım 4 · Kontrol (2 dakika)

Gizli sekmede (misafir) ve kendi hesabınla, telefonda ve masaüstünde bak:

- [ ] Banner hareketli; altbilgi logosu, bağlantılar ve 5651 metni yerinde.
- [ ] Ana sayfada kategorilerin **üstünde** "Son Aktiviteler" paneli ve 4 sekme (Yeni Mesajlar / Yeni Konular / Popüler / Cevaplanmamış).
- [ ] Kategorilerin tamamı görünüyor.
- [ ] Masaüstü üst gezinmede Ana Sayfa, Kategoriler, Yeni Mesajlar, Yeni Konular, Üyeler ve Sohbet var. Telefonda fazladan satır yok.
- [ ] Hesap menüsünde Profilim, Hesap ayarlarım, İmza, Takip edilen kullanıcılar, Takip edilen kategoriler, Bildirim tercihleri, Güvenlik, (yöneticide) Yönetim ve Çıkış var.
- [ ] Bir konuda başlığın üstünde yol (Ana Sayfa › … › kategori), altında "Başlatan …" satırı var. Masaüstünde solda kullanıcı paneli var.
- [ ] Kullanıcı adına dokununca (telefon) veya üstüne gelince (masaüstü) **tek** üye kartı açılıyor. ESC, dışarı dokunma ya da kaydırma ile kapanıyor.
- [ ] Yanıt yazarken araç çubuğu yazı alanının **üstünde**. Palet simgesindeki KUZGUN menüsünde renk, boyut, altı çizili, ortala ve video var.

Değişiklik görünmüyorsa sayfayı yenile. Hâlâ yoksa Admin → **Gösterge Paneli → Araçlar → Önbelleği Temizle** yap.

## Adım 5 · Önerilen ayarlar

| Ayar | Öneri | Neden |
|---|---|---|
| Görünüm → **Tema seçiciyi göster** | Kapat | v5 koyu kimliği her şemada uygular. Seçici görünür bir fark yaratmaz. |
| Görünüm → **Kullanıcıların kendi renk düzenlerini seçmelerine izin ver** | Kapat | Aynı neden. |
| fof/masquerade → **Kullanıcıyı profilini tamamlamaya zorla** | Kapalı kalsın (şu an kapalı) | Açılırsa eksik profilli her üye her sayfada profil formuna yönlendirilir (bildirilen "zorla yönlendirme" hatası). |
| fof/rich-text → **Düzenleyicide zengin metin modu değiştirme düğmesini göster** | Açık kalsın (şu an açık) | Zengin ↔ Markdown geçişi, tablo ve kaynak modu için gerekli. |
| Yetkiler → fof/gamification **oy verme** | İhtiyaca göre | Beğeni (oy) düğmesi yalnızca bu yetkisi olan gruplarda görünür. flarum/likes kurulu değil. |

## Sorun giderme

| Belirti | Neden | Çözüm |
|---|---|---|
| CSS kaydederken "çok uzun" ya da veritabanı hatası | 65.535 bayt sınırı aşıldı (alana ek kod konmuş) | Yalnızca `02` dosyasını yapıştır. Ek kodu 5 KB'ın altında tut. |
| CSS kaydederken LESS hatası | Yarım ya da eksik modül | Kutuyu temizle, 1–8'i sırayla yeniden yapıştır. |
| Son Aktiviteler ya da kart yok | Blok B1 eksik ya da sırası yanlış | B1'in ilk betik olduğundan emin ol. |
| Editörde KUZGUN (palet) menüsü yok | Blok B4 eksik | B4'ü ekle. |
| Konu yazarken sayfa garip | Tarayıcı eski CSS'i önbellekte tutuyor | Sayfayı yenile ya da önbelleği temizle. |

Geri almak için: `06_KUZGUN_ROLLBACK_GUIDE.md`.
