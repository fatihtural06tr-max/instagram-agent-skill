# 07 · KUZGUN v5 Test Raporu

Tüm testler **gerçek tarayıcıda** (Playwright 1.x + Chromium, başsız) çalıştırıldı. Sözdizimi denetimi (`node --check`, LESS derleme) ayrıca yapıldı ve aşağıda **ayrı** gösteriliyor; işlevsel test yerine sayılmadı.

- Telefon genişlikleri (320–412 px) dokunmatik ve mobil kullanıcı aracısıyla emüle edildi.
- 768 px ve üstü fareyle test edildi.
- Betikler: `testler/` klasörü.

## 0. Ortamlar

| Ortam | Ne | Sınır |
|---|---|---|
| **Yerel ikiz** | Flarum 2.0.2, canlıdaki eklentiler ve ayarlar. Kullanıcılar: yönetici, Yönetici grubu (Fatiht06), moderatör, 4 üye, misafir. Yeni Özel CSS, üstbilgi ve altbilgi gerçekten kaydedilip derlendi. | SQLite (canlı MySQL/MariaDB). Turnstile, auto-moderator ve hot-discussions yok. |
| **Canlı, misafir** | https://siberkuzgun.freeflarum.com, yalnızca GET, oturumsuz. Eski altbilgi ve CSS **yalnızca test tarayıcısının belleğinde** yenisiyle değiştirildi. | Canlıya hiçbir şey yazılmadı. Üye ve yönetici senaryoları canlıda değil, yerelde. |

## 1. Sözdizimi ve derleme (işlevsel test değil)

| Kontrol | Sonuç |
|---|---|
| 4 JS modülü `node --check` | Geçti |
| `02` CSS, Flarum 2.0.2 derleyicisiyle (`less.php`, `compress=true`, `strictMath=false`) | Geçti. 58.208 bayt derlenmiş CSS. |
| Sıkıştırılmış CSS ile okunur kaynağın derlenmiş çıktısı | **Aynı** (yalnızca virgül ve `>` çevresindeki anlamsız boşluk farkı) |
| 8 CSS modülünün her biri tek başına derleniyor | Geçti (8/8) |
| Alan boyutları (MySQL `TEXT` sınırı 65.535 bayt) | CSS 60.437 · Altbilgi 42.178 · Üstbilgi 973 bayt |
| Eski CSS yedeği, canlı `forum.css` özel bloğu ile | Derlenmiş çıktı bayt bayt aynı (39.431 bayt) |

## 2. Master prompt 18. bölüm: 20 senaryo (yerel ikiz)

Sütunlar genişlik (px). ✅ geçti · ⏭️ o genişlikte anlamsız (yalnızca telefon).

| # | Senaryo | 320 | 390 | 768 | 1366 | Ölçülen kanıt |
|---|---|---|---|---|---|---|
| 1 | Ana sayfa açılıyor, JS hatası yok | ✅ | ✅ | ✅ | ✅ | Sayfa hatası 0 |
| 2 | Kategoriler kalıcı | ✅ | ✅ | ✅ | ✅ | 30/30 görünür |
| 3 | Misafir konu okuyabiliyor | ✅ | ✅ | ✅ | ✅ | 7 gönderi |
| 4 | Hesap menüsü (gerçek rotalar, mobilde ekstra satır yok) | ✅ | ✅ | ✅ | ✅ | Tüm bağlantılar 200. `/following` site içinden çalışıyor (doğrudan girişte 404: eklenti sorunu, bkz. 08) |
| 5 | Profil: tek sekme seti, 404 yok, lacivert başlık | ✅ | ✅ | ✅ | ✅ | navs=1, 404=0, `rgb(18,51,77)` |
| 6 | Üye kartı aç/kapat | ✅ | ✅ | ✅ | ✅ | 1 kart, yerel kart 0, ekranda, 1,2 sn sonra hâlâ açık. ESC, dış dokunuş ve kaydırma kapatıyor. |
| 7 | Konu oluşturma | ✅ | ✅ | ✅ | ✅ | Yayınlandı. Yol: Ana Sayfa › SİBER GÜVENLİK › Kriptografi |
| 8 | Yanıt | ✅ | ✅ | ✅ | ✅ | Senaryo 10'da ve editör testinde gerçek yanıt gönderildi |
| 9 | Düzenleme | — | ✅ | — | ✅ | Editör testi: içerik BBCode'uyla yükleniyor, kaydediliyor, biçim korunuyor |
| 10 | Dosya yükleme (fof/upload) | ✅ | ✅ | ✅ | ✅ | Gerçek PNG yüklendi, `[upl-image-preview …]` ile gönderildi |
| 11 | Editör modları | — | ✅ | — | ✅ | Zengin ↔ Markdown, içerik ve tablo korunuyor |
| 12 | Mobil klavye (benzetim) | ✅ | ✅ | ⏭️ | ⏭️ | Görünür alan 360 px: araç çubuğu 57–102, yazı alanı 106–301 px |
| 13 | Takip (ianm/follow-users) | ✅ | ✅ | ✅ | ✅ | Profilde gerçek takip düğmesi |
| 13.1 | Beğeni (gamification oyu, yetkili hesap) | ✅ | ✅ | ✅ | ✅ | Oy verildi (1) ve geri alındı (0) |
| 14 | Gezinmede çoğalma yok | ✅ | ✅ | ✅ | ✅ | 3 tur ileri-geri: 1 panel, 1 kart katmanı, eski `kz5` öğesi 0 |
| 15 | Geri/ileri | ✅ | ✅ | ✅ | ✅ | |
| 16 | API hatası | ✅ | ✅ | ✅ | ✅ | Aktivite API'si 500: hata durumu ve "Tekrar dene" görünüyor, 30 kategori duruyor, uyarı penceresi 0 |
| 16.1 | Gereksiz istek yok | ✅ | ✅ | ✅ | ✅ | Gezinip dönünce aktivite isteği 1 (60 sn önbellek) |
| 17 | Uzun metin, kod, URL, tablo, görsel | ✅ | ✅ | ✅ | ✅ | Yatay taşma yok |
| 18 | Yetkiler (misafir) | ✅ | ✅ | ✅ | ✅ | Hesap menüsü yok, giriş/kayıt var. Üyeler ve Sohbet yetkisiz kişide gizli. |
| 18.1 | Yetkiler (yönetici) | ✅ | ✅ | ✅ | ✅ | Hesap menüsünde "Yönetim" var; üyede yok |
| 19 | Banner ve altbilgi bozulmadı | ✅ | ✅ | ✅ | ✅ | Banner hareketli. Logo yüklendi, bağlantılar ve 5651 metni yerinde. |
| 20 | Son Aktiviteler gerçek veri | ✅ | ✅ | ✅ | ✅ | Satır sırası API ile aynı; 8 (telefon) / 10 (masaüstü) satır |
| 20.1 | Sekme sıralamaları | ✅ | ✅ | ✅ | ✅ | Yeni Konular, Popüler ve Yanıtsız doğru |

**Toplam:** 320 px 21/21 · 390 px 21/21 · 768 px 20/20 (+1 atlandı) · 1366 px 20/20 (+1 atlandı).
Konsoldaki tek hata: `/following` adresine sayfa içinden yapılan kontrol isteğinin beklenen 404'ü.

## 3. Editör testi (20 kontrol × 2 genişlik)

390 px: **20/20** · 1366 px: **20/20**

| Kontrol | Sonuç |
|---|---|
| Araç çubuğu yazı alanının **üstünde**, alt çubuk altında, alt çubuk editörün içinde | ✅ 390 px: araç çubuğu 57–102, yazı alanı 106–301 (yükseklik 195 px). Eski kodla ölçülen: çubuk 260 px, yazı alanı **10 px**. |
| KUZGUN menüsü tamamen ekranda (her açılışta yön yeniden hesaplanıyor) | ✅ |
| Zengin modda altı çizili, renk ve boyut sarma; geri al/yinele | ✅ |
| Zengin → Markdown → Zengin geçişinde BBCode ve tablo korunuyor | ✅ |
| Tablo şablonu (markdown), YouTube satırı | ✅ |
| **Sunucu çıktısı** | ✅ `<u><span style="color:#E05252"><span style="font-size:20px">kelime</span></span></u>`, gerçek `<table>`, `data-s9e-mediaembed` (YouTube) |
| Düzenleme: içerik yükleniyor, araç çubuğu örtmüyor, kayıt biçimi koruyor | ✅ |

## 4. Genişlik matrisi (yerel, yönetici hesabı)

9 genişlik (320, 360, 375, 390, 412, 768, 1024, 1366, 1920) × 10 sayfa: ana sayfa, konu, liste, profil, kategoriler, bildirimler, ayarlar, arama, üye dizini, sıralama.
Her birinde yatay taşma, banner, altbilgi, gezinme–içerik çakışması ve JS hatası denetlendi.

**Sonuç: 90 / 90 geçti.** Yatay taşma 0, banner ve altbilgi her yerde var, çakışma 0, JS hatası 0. İki kez koşturuldu: okunur CSS ile ve teslim edilen sıkıştırılmış CSS ile.

## 5. Mobil üst çubuk çakışması

| Test | Düzeltmeden önce | Yeni kod |
|---|---|---|
| Yerel, misafir + üye, 6 genişlik (320, 360, 375, 390, 412, 767), 7–8 sayfa (çekirdek davranışı, V5-02b olmadan) | 23 çakışma. Üye etiket sayfasında "Konu başlat" dokunuşu başlık menüsüne gidiyordu (320–767 px'in tümünde). | **0 / 90** |
| **Canlı**, misafir, 320 ve 390 px, 5 sayfa (şu anki canlı kodla) | 320 px'te 4/5 sayfada çakışma | **0 / 10** |

## 6. Canlı site (misafir, tarayıcı içi deneme), 390 ve 1366 px

| Kontrol | 390 | 1366 |
|---|---|---|
| v5 etkin, eski `kz5` öğeleri yok | ✅ | ✅ |
| 30 kategori | ✅ | ✅ |
| Son Aktiviteler gerçek veri (canlıda 1 konu var → 1 satır) | ✅ | ✅ |
| Widget'lar: Sabit Konular, Sıcak Konular, İstatistikler, Çevrimiçi | ✅ 4/4 | ✅ 4/4 |
| Konu: yol (Ana Sayfa › KUZGUN \| ANA MERKEZ › Teşkilat Duyuruları), başlatan satırı, #numara, XF paneli | ✅ | ✅ |
| Üye kartı açılıyor, ekranda, yerel kart yok, ESC kapatıyor | ✅ | ✅ |
| Yatay taşma | 0 | 0 |
| JS hatası | 0 | 0 |

**Canlı denemede bulunup düzeltilen hata:** Telefonda kart açıldıktan 300 ms sonra kapanıyordu. Neden: dokunuştan sonra tarayıcının ürettiği sahte `mouseout`. Düzeltildi ve canlıda yeniden doğrulandı.

## 7. Teslim edilen dosyalarla son doğrulama

Teslim edilen `02`, `03` ve `04` dosyaları yerel ikize **olduğu gibi** kaydedildi ve Flarum tarafından derlendi (`custom_less_error` yok). Testler yeniden koşturuldu:

| Test | Sonuç |
|---|---|
| Editör, 390 px | 20/20 |
| 20 senaryo, 390 px | 21/21 |
| 20 senaryo, 1366 px | 20/20 (+1 telefon-özel atlandı) |
| Genişlik matrisi, 9 × 10 | 90/90 |
| Derlenmiş özel CSS, okunur kaynağın derlemesiyle | Eşdeğer |

Konsolda görülen iki satır bizim kodumuzdan değil:
1. `/following` için beklenen 404 (senaryo 4 bilerek istiyor).
2. 1366 px'te `compute-pressure` izin politikası uyarısı. Bu, gönderideki YouTube gömme çerçevesinin Chromium'a özgü uyarısı.

## 8. Yapılmayan ya da yapılamayan testler

- Gerçek iPhone/Android cihaz, gerçek ekran klavyesi, WebKit (Safari) motoru.
- Canlıda üye/yönetici oturumu (oturum bilgisi istenmedi). Canlıda kayıt, yayın, düzenleme.
- Turnstile doğrulaması, auto-moderator kuralları.
- FreeFlarum panelinde kaydetme. Boyut ve LESS uyumu yerelde aynı derleyiciyle doğrulandı.
