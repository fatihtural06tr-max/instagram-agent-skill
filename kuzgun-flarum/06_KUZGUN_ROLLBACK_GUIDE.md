# 06 · KUZGUN v5 Geri Dönüş Rehberi

**İlk bilinmesi gereken:** Yönetim paneli Özel CSS'i ve üst/altbilgiyi **yüklemez**. Bu kodlar yalnızca forum arayüzüne eklenir. Forum nasıl görünürse görünsün `…/admin#/appearance` açılır, geri dönüş her zaman mümkündür.

## A · Tam geri dönüş (eski haline, 3 dakika)

1. **Görünüm → Özel CSS’i Düzenle**: Tümünü seç → Sil. Eski CSS'i yapıştır: Adım 0'da aldığın not ya da repodaki `yedek/eski_ozel_css.less`. **Kaydet.**
2. **Görünüm → Özel Altbilgiyi Düzenle**: Tümünü seç → Sil. Eski altbilgiyi yapıştır: not ya da `yedek/eski_ozel_altbilgi_canli.html`. **Kaydet.**
3. **Özel Üstbilgi**: değişmediği için dokunma. Gerekirse `yedek/ozel_ustbilgi.html`.
4. Sayfayı yenile. Gerekirse **Gösterge Paneli → Araçlar → Önbelleği Temizle**.

> Uyarı: Altbilgi için sana gönderilmiş `kuzgun_ozelaltbilgi.txt` dosyasını **kullanma**. O dosyanın 178–249. satırları kapanmamış bir `@media(max-width:767px){` içinde tekrar ediyor. Doğru eski altbilgi `yedek/eski_ozel_altbilgi_canli.html`: canlıdan alındı, bayt bayt aynı.

Yedeklerin doğruluğu (14.12.2026'da kontrol edildi):
- `yedek/eski_ozel_css.less`: gönderdiğin `kuzgun_css.txt` ile aynı. Flarum'un derleyicisiyle derlenince canlı `forum.css` içindeki özel blokla **bayt bayt aynı** çıktı (39.431 bayt).
- `yedek/eski_ozel_altbilgi_canli.html`: canlı sayfadaki altbilgiyle aynı (42.773 bayt).
- `yedek/ozel_ustbilgi.html`: canlıdaki üstbilgiyle aynı.

## B · Kısmi geri dönüş (tek özelliği kapatmak)

Altbilgideki betikler bağımsız modüller. Bir modülü (`<!-- KUZGUN v5 BETIK n/4 … -->` yorumundan `</script>`'e kadar) silip kaydedersen yalnızca o özellik kapanır, diğerleri çalışmaya devam eder.

| Kapatılacak | Altbilgiden sil | Sonuç |
|---|---|---|
| Editör eklemeleri (KUZGUN menüsü, araç çubuğunun yeri) | **B4** | Flarum/fof-rich-text'in kendi editörü döner. CSS V5-10 zararsızdır, kalabilir. |
| Üye kartı, XF gönderi paneli, konu yolu, konu listesi sütunları | **B3** | Flarum'un kendi kartı ve gönderi görünümü döner. **Not:** CSS 7/8'deki masaüstü gönderi ızgarası sol paneli bekler; B3'ü uzun süre kapalı tutacaksan tam geri dönüş (A) daha temizdir. |
| Son Aktiviteler, üst gezinme, hesap menüsü eklemeleri | **B2** | Bu bölümler Flarum'un varsayılanına döner. Kategoriler etkilenmez. |
| **Tüm** v5 betikleri | **B1** (çekirdek) | B2–B4 çekirdeği bulamaz ve sessizce hiçbir şey yapmaz. CSS kalır; v5 görünümü JS olmadan yarım kalacağı için bu durumda **A** önerilir. |

**B1'i bırakıp B2–B4'ün sırasını bozma.** Çekirdek her zaman ilk betik olmalı.

## C · Acil durum belirtileri

| Belirti | Hızlı çözüm |
|---|---|
| Forum beyaz sayfa ya da JS hatası (çok düşük olasılık: modüller `try/catch` içinde) | Altbilgiden B1–B4'ü sil, kaydet. Forum çekirdek Flarum davranışına döner. Sonra A'yı uygula. |
| CSS kaydı reddedildi | Flarum geçersiz LESS'i kaydetmez, eski CSS yerinde kalır. Bir şey yapmana gerek yok. |
| CSS kaydı "çok uzun" hatası verdi | Alan sınırı 65.535 bayt. Kayıt yapılmadıysa eski CSS yerinde. Yalnızca `02` dosyasını, ek kod olmadan yapıştır. |
| Yalnızca editör sorunlu | Yalnızca B4'ü sil (bkz. B). |

## D · Yeniden kurulum

Geri döndükten sonra tekrar kurmak için `05_KUZGUN_INSTALLATION_GUIDE.md` Adım 1 ve Adım 3'ü uygula.
