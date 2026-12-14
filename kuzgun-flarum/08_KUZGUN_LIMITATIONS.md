# 08 · KUZGUN v5 Sınırlamalar ve Sınıflandırma

Sınıflar:
- **A:** FreeFlarum 2.0.2'de bugün, yalnızca Özel CSS / Üstbilgi / Altbilgi ile yapıldı.
- **B:** Bir eklentinin (resmî ya da FreeFlarum listesindeki) açılması gerekir.
- **C:** Yalnızca kendi sunucusunda (self-hosted) Flarum ile mümkün: PHP, Composer ya da veritabanı erişimi gerekir.

C sınıfı hiçbir özellik taklit edilmedi; sahte düğme, sahte rütbe ya da uydurma sayı yok.

## 1. Özellik durumu

| Özellik (master prompt bölümü) | Sınıf | Durum / not |
|---|---|---|
| Üst gezinme: Ana Sayfa, Kategoriler, Yeni Mesajlar, Yeni Konular (07) | A | Yapıldı. Gerçek rotalar: `/`, `/tags`, `/all?sort=latest`, `/all?sort=newest`. |
| Üyeler, Sohbet (07) | A | Yapıldı. **Yalnızca yetkisi olana** görünür (`canViewUserDirectory`, `canUseChat`). Misafirde gizli. |
| Arama, Bildirimler, Giriş/Kayıt (07) | A | Flarum'un kendi bileşenleri korundu, yeniden yazılmadı. |
| Hesap menüsü: Profilim, Hesap ayarlarım, İmza, Takip edilen kullanıcılar, Bildirim tercihleri, Güvenlik, Yönetim (yetkiliye), Çıkış (07) | A | Yapıldı. Hepsi gerçek rota; test [4]'te HTTP 200 doğrulandı. |
| Hesap menüsü: **Takip edilen konular** (konu aboneliği) (07) | **B** | **flarum/subscriptions** etkin değil (canlıda `/following` sunucuda 404). Menüde onun yerine fof/follow-tags'in **Takip edilen kategoriler** sayfası var; site içinden çalışıyor. flarum/subscriptions açılırsa `/following` sunucu rotası da tanımlanır. |
| Son Aktiviteler: 4 sekme, gerçek API, önbellek, hata/boş durum (08) | A | Yapıldı. "Popüler" = **tüm zamanların** en çok yanıt alan konuları (API'de zaman aralıklı popülerlik sıralaması yok). |
| XF kategori ağacı (09) | A | Mevcut KUZGUN kategori tasarımı korundu. Son konu sütunu taşmaya karşı düzeltildi. Okunmamış durumu ve yetkiler Flarum'un kendi verisi. |
| Konu listesi: başlatan, son yazan/zaman, yanıt, sabit, okunmamış (10) | A | Yapıldı. |
| Konu listesinde **kilitli** işareti (10) | **B** | flarum/lock etkin değil. Etkinleşirse Flarum'un kendi kilit rozeti listede ve konuda kendiliğinden görünür; ek kod gerekmez. |
| Konu listesinde **görüntülenme sayısı** (10) | **B** | Flarum çekirdeğinde görüntülenme sayacı yok. Bir görüntülenme eklentisi (ör. FoF Discussion Views, 2.0 uyumlu sürümü FreeFlarum'da varsa) gerekir. Gösterilmiyor; sahte sayı yok. |
| Konu **önekleri** (10) | **B** | Gerçek bir önek özelliği kurulu değil; master prompt gereği gösterilmiyor. Kategori etiketi önek yerine kullanılıyor. |
| Konu sayfası: yol, başlatan/tarih, XF sol panel, #numara, paylaş, alt yanıt düğmesi, mobil yatay panel (11) | A | Yapıldı. |
| **Beğeni** (11) | **B** | flarum/likes kurulu değil. fof/gamification oyu var ve test edildi, ama düğme yalnızca **oy verme yetkisi** olan grupta görünür (yetki ayarı). |
| **Gönderi şikâyeti** (11) | **B** | flarum/flags etkin değil, düğme eklenmedi. Moderasyon araçları (düzenle, gizle, sil, sabitle) Flarum'un kendi gönderi ve konu menülerinde, aynen korundu. |
| **Alıntılayarak yanıt / @bahsetme** (11) | **B** | flarum/mentions kurulu değil. Gönderi altındaki "Yanıtla" konuya yanıt açar. |
| Üye kartı: tek kart, dokun/üstüne gel, ekranda kalma, ESC/dış dokunuş/kaydırma/döndürme/klavye ile kapanma (12) | A | Yapıldı. Flarum'un kendi kartı kapatıldı, çift kart yok. |
| Kart içeriği: avatar, ad, kapak, grup, katılım, son görülme, çevrimiçi, mesaj, konu, puan, takipçi, profil bağlantısı, takip et (12) | A | Gerçek veriyle. Son görülme yalnızca kullanıcı izin veriyorsa görünür. Değer yoksa alan gizlenir. Takip düğmesi ianm/follow-users'tan. |
| Kartta **özel mesaj** (12, 13) | **B** | flarum/messages kurulu değil (ramon/chat'in DM sağlayıcısı `messages` olarak ayarlı ama eklenti yok). Düğme eklenmedi. |
| Kartta ve profilde **özel unvan** (12) | **B** | Özel unvan eklentisi yok. Grup ve gerçek gamification rütbeleri gösteriliyor. |
| Profil: kapak, avatar, grup/rütbe, biyografi, katılım, son görülme, istatistik, takip, tek sekme seti (13) | A | Yapıldı. Kapak forumaker/profile-cover'dan, biyografi fof/user-bio'dan. |
| Editör: kalın, italik, üstü çizili, başlıklar, listeler, bağlantı, görsel, satır içi kod, kod bloğu, alıntı, spoiler (14) | A | fof/rich-text'in kendi araçları. Bozulmadan korundu. |
| Editör: altı çizili, yazı rengi (8), yazı boyutu (4), ortala, YouTube videosu, geri al/yinele, biçimi temizle (14) | A | KUZGUN menüsüyle eklendi. Gerçek BBCode olarak **sunucuda kaydediliyor** (test: `<u>`, `color:#E05252`, `font-size:20px`, `data-s9e-mediaembed`). |
| Editör: dosya/görsel yükleme (14) | A | fof/upload'un kendi düğmesi. Test [10]'da gerçek dosya yüklendi. |
| Editör: emoji (14) | A | flarum/emoji: `:` yazınca otomatik tamamlama. Ayrı bir emoji paneli yok. |
| Editör: kaynak/markdown modu ↔ zengin mod (14) | A | fof/rich-text'in değiştirme düğmesi. Geçişte içerik kaybı yok (test). |
| Editör: **tablo** (14) | A / **B** | Markdown modunda KUZGUN menüsünden tablo şablonu eklenir ve sunucuda gerçek `<table>` olur (PipeTables açık). **Zengin modda tablo düzenleme** fof/rich-text'in Tiptap yapılandırmasında yok (B: eklentinin tablo desteği eklemesi gerekir). Zengin mod tabloyu metin olarak korur, bozmaz. |
| Editör: **yazı tipi (font)** seçimi (14) | **B / C** | Sunucu biçimlendiricisinde FONT BBCode tanımlı değil. Özel BBCode tanımlamaya izin veren bir eklenti gerekir; yoksa C. Yalnızca görünüşte çalışan sahte bir font menüsü **eklenmedi**: kayıtta kaybolurdu. |
| Editör: **sola/sağa hizalama** (14) | **B / C** | Yalnızca CENTER BBCode var; aynı neden. |
| Editör: önizleme (14) | A | Zengin mod zaten WYSIWYG; markdown modunda Flarum'un kendi önizlemesi var. |
| `document.execCommand` ile sahte editör | — | **Kullanılmadı.** Tüm eklemeler sürücü (`insertAt`, Tiptap `chain()`) üzerinden. |
| Diğer ekranlar (giriş, kayıt, ayarlar, arama, bildirimler, üye dizini) (15) | A | Koyu kimlikle uyumlu. Yönetim paneline dokunulmadı. |
| Özel CSS alanının 65.535 bayt sınırını kaldırmak | **C** | Veritabanı sütun tipi değişikliği gerekir. Çözüm olarak sıkıştırılmış CSS kullanıldı (60.437 bayt). |
| `/following` adresine doğrudan girişte 404 | **B** | fof/follow-tags sunucu rotası tanımlamıyor. flarum/subscriptions açılırsa çözülmesi beklenir (yerelde denenmedi). Site içi gezinmede sorun yok. |

## 2. Test edilemeyenler (dürüst liste)

- **Gerçek iOS/Android klavyesi:** Chromium'da görünür alan 360 px'e düşürülerek benzetildi. Gerçek cihazda klavye davranışı ayrıca kontrol edilmeli.
- **Gerçek iPhone Safari ve Samsung Internet:** Testler Chromium'da (mobil emülasyon: dokunma, mobil UA, 320–412 px) yapıldı. WebKit motoru test edilmedi.
- **FreeFlarum'un kaydetme doğrulaması:** Canlı alana yazılmadı. LESS, Flarum 2.0.2'nin kendi derleyicisi ve ayarlarıyla yerelde derlendi ve kaydedildi. Alan boyutu MySQL `TEXT` sınırına göre hesaplandı.
- **Turnstile (bot doğrulama):** Yerelde Cloudflare anahtarı yok. Giriş/kayıt pencerelerinin görünümü test edildi, doğrulamanın kendisi edilmedi.
- **askvortsov/auto-moderator ve justoverclock/hot-discussions:** Yerelde kurulu değil. Sıcak Konular widget'ının bozulmadığı canlıda, tarayıcı içi denemeyle doğrulandı.
- **Canlıda üye olarak test:** Canlıya giriş yapılmadı (oturum bilgisi istenmedi). Üye senaryoları yerel ikizde test edildi.

## 3. Bilinen küçük davranışlar

- Masaüstünde üye kartı imleç isim üstünde 0,45 sn durunca açılır. ESC ile kapattıktan sonra tekrar açmak için imleci isimden çıkarıp geri getirmek gerekir (bilinçli: ESC "kapat" demektir).
- Son Aktiviteler aynı sekme için 60 saniye önbellek kullanır. Yeni gönderi en geç 60 sn sonra ya da sayfa yenilenince görünür. Sürekli sorgu (polling) yapılmaz.
- Telefonda Son Aktiviteler 8, masaüstünde 10 satır gösterir.
