# 01 · KUZGUN Denetim Raporu (Flarum 2.0.2 · FreeFlarum)

Site: https://siberkuzgun.freeflarum.com · Sürüm: Flarum 2.0.2 (Türkçe, koyu şema varsayılan)
Kapsam: Özel CSS (LESS), Özel Üstbilgi, Özel Altbilgi. Sunucu, Composer, PHP ve veritabanı erişimi yok.

## 1. Yöntem

1. **Canlı site (salt okunur):** Ana sayfa HTML'i, `forum.js`, `forum.css`, açılış verisi ve `/api` belgesi yalnızca GET ile indirildi. Canlıya hiçbir şey yazılmadı, giriş yapılmadı.
2. **Yerel ikiz:** Aynı Flarum 2.0.2 sürümü, canlıdaki eklentiler ve ayarlar (fof/categories, fof/rich-text, fof/upload, fof/gamification, fof/masquerade, fof/follow-tags, ianm/follow-users, ramon/chat ve diğerleri) kuruldu. Ayarlar, canlıdaki forum öznitelikleriyle tek tek karşılaştırılıp eşitlendi.
3. **Gerçek tarayıcı:** Playwright ve Chromium kullanıldı. Genişlikler: 320, 360, 375, 390, 412, 768, 1024, 1366 ve 1920. Mobilde dokunmatik emülasyonu açıktı. Sonuçlar için `07_KUZGUN_TEST_REPORT.md`.
4. **Canlıda tarayıcı içi deneme:** Canlı sayfa açılırken eski altbilgi ve CSS, yalnızca test tarayıcısının belleğinde yenisiyle değiştirildi. Sunucuya hiçbir şey gönderilmedi.

### Canlıda etkin eklentiler (`forum.js` içindeki `flarum.extensions[...]` kayıtlarından)

| Grup | Eklentiler |
|---|---|
| Çekirdek | flarum/tags, sticky, emoji, markdown. flarum/bbcode da etkin: biçimlendiricide B, I, URL, IMG, CODE, QUOTE, LIST BBCode'ları var. |
| FoF | categories, rich-text, upload, gamification, masquerade, follow-tags, signature, badges, pages, terms, socialprofile, user-bio, user-directory, username-request, forum-widgets-core, forum-statistics-widget, online-users-widget. Biçimlendiricide MediaEmbed ve PipeTables eklentileri de açık. |
| Diğer | ianm/follow-users, ramon/chat, justoverclock/hot-discussions, linkrobins/html-widget, askvortsov/auto-moderator, flectar/turnstile, forumaker/profile-cover |

**Etkin olmayanlar:**
- flarum/likes, flarum/mentions, flarum/messages, flarum/subscriptions ve flarum/flags. Bu yüzden beğeni, alıntılı yanıt, özel mesaj, konu takibi ve şikâyet düğmeleri **eklenmedi**; sahte düğme yok.
- Latest Replies, Usercard Stats ve Profile Messages da yok. Yeni kod bunların hiçbirine ihtiyaç duymuyor.

## 2. Bildirilen hatalar: kök nedenler

| # | Hata | Kök neden (kanıtıyla) | Çözüm | Durum |
|---|---|---|---|---|
| 1 | Mobil menü çakışması | **Çekirdek CSS:** başlık kontrolü (`.App-titleControl`) sabit 200 px genişlikte ve ortalanmış. 320 px'te geri ve çekmece düğmelerinin (0–81 px) üstüne biniyor. **fof/follow-tags:** etiket sayfasında üyeye ikinci bir birincil kontrol (yıldız) ekliyor. Çekirdek bu durumda kapsayan `<ul>`'yi `position:absolute` yapıyor; başlık 102 px'lik bu kutuya göre konumlanıp **"Konu başlat" düğmesinin üstüne** oturuyor ve dokunuşu yutuyor. Canlıda eski kodla 320 px'te 5 sayfanın 4'ünde çakışma ölçüldü. | CSS V5-02b: başlık iki yanda 88 px boşluk bırakan, en fazla 200 px'lik alana alınıyor. İki birincil kontrol varsa başlık onların soluna sabitleniyor. | Düzeltildi. Canlıda 0/10, yerelde 0/90 çakışma (misafir + üye, 6 telefon/tablet genişliği). |
| 2 | Hesap düğmesi ekstra satır açıyor | Eski altbilgi betiği `#content` içine `#kz5-accountbar` adlı ayrı bir çubuk ekliyordu. | Hesap öğeleri Flarum'un kendi menüsüne (`SessionDropdown.items`) eklendi. Fazladan DOM yok. | Düzeltildi. Test [4]: ekstra satır yok. |
| 3 | Kategoriler bazen görünmüyor | Yerelde ve canlıda **yeniden üretilemedi**. Eski kod Mithril'in yönettiği düğümleri MutationObserver ile değiştiriyordu. Mithril yeniden çizimde bu düğümleri kendi sanal ağacına göre geri alır; ara sıra kaybolma bu sınıf yarışların tipik belirtisi. | Yeni kod Mithril dışında hiçbir DOM değişikliği yapmıyor; tüm eklemeler `extend`/`override` API'siyle. | Test [2], [14], [16]: API hatasında bile 30 kategori duruyor. |
| 4 | Kapanmamış style etiketi | Gönderilen `kuzgun_ozelaltbilgi.txt` dosyasında 178–249. satırlar, **kapanmamış** bir `@media(max-width:767px){` içinde ikinci kez yer alıyor. **Canlıdaki altbilgide bu yok**; sorun yalnızca dosyada. | Yeni altbilgide `<style>` hiç yok; tüm CSS Özel CSS alanında. | Giderildi. |
| 5 | Çift profil sekmeleri | Eski betik `kz5-tabs` adlı ikinci bir sekme seti üretiyordu. | Kaldırıldı. Flarum'un kendi sekmeleri masaüstünde yatay XF düzenine çevrildi (CSS V5-09). | Test [5]: tek sekme seti. |
| 6 | Profil API 404 | Yerelde ve canlıda **yeniden üretilemedi**. Profil ve alt sayfalarında 0 adet 404 var. Tek 404, `/following` adresine doğrudan girişte çıkıyor: fof/follow-tags sunucu rotası tanımlamıyor (canlıda da 404). Site içi tıklamayla çalışıyor. | Yeni kod kullanıcıyı yalnızca çekirdeğin desteklediği `bySlug` sorgusuyla ve kimlikle çekiyor. | Test [5]: 404=0. `/following` için bkz. 08 (B). |
| 7 | Masquerade zorla yönlendirme | fof/masquerade "profil tamamlamayı zorunlu kıl" ayarı açıkken ara katman, profili eksik üyeyi her sayfada masquerade sayfasına yönlendirir. Canlıda bu ayar şu an **kapalı** (`''`). | Tema meselesi değil, bir ayar. Kapalı kalması önerilir (bkz. 05). | Bilgi |
| 8 | Avatar–isim boşluğu, tutarsız kimlik kartı, dar mesaj kutuları, XF olmayan yazar paneli | Eski "DISCUSSION V2" CSS'i grid ve sabit genişlikleri çekirdek düzenin üstüne zorla yazıyordu. | Yazar paneli gerçek verilerle `sideItems`/`headerItems` üzerinden kuruldu: grup, rütbe, katılım, mesaj, puan. Masaüstünde 168 px sol panel, telefonda yatay satır (CSS V5-07). | Düzeltildi |
| 9 | Son Aktiviteler ana sayfada yok | Eski betik paneli `.TagsPage`/`.IndexPage` içinde arıyordu. Ana sayfa ise fof/categories'in `.CategoriesPage` sayfası (`defaultRoute=/categories`). | Panel `CategoriesPage.contentItems` ile kategorilerin **üstüne** eklendi. 4 sekme, gerçek API, 60 sn önbellek, tekrar deneme. | Test [20], [20.1], [16], [16.1] |
| 10 | Editör araç çubuğu taşıyor, yanlış diziliyor, yazı alanını kapatıyor | Eski "EDITOR V3" CSS'i araç çubuğunu `order:1` ve `flex-wrap` ile esnek alana taşıyordu. Çekirdeğin `Composer.updateHeight` hesabı `.Composer-footer` yüksekliğini düşüyor; kayan çubuk bu yüzden **iki kez** düşülüyordu. 390 px'te ölçüm: araç çubuğu 260 px, yazı alanı **10 px**. | `TextEditor.view` override'ı araç çubuğunu yazı alanının **üstüne**, ayrı bir satıra koyuyor (yükseklik bir kez sayılır). Telefonda tek satır yatay kaydırma, 40 px dokunma alanı ve sabit konumlu açılır menüler var. | Test editor.js: 20/20 × 2 genişlik |
| 11 | Seçici çakışmaları | Altbilgideki `<style>` ile Özel CSS bölümleri aynı öğeleri `!important` ile birbirine karşı yazıyordu. Örneğin mobildeki `#app.App{padding-bottom:0!important}` çekirdeğin `--app-bottom-padding` değişkenini etkisiz bırakıp editörün içeriği örtmesine yol açıyordu. | Altbilgideki `<style>` ve bu kurallar kaldırıldı. Yeni kurallar `#app` ve `kz-` önekiyle kapsamlı; genel sıfırlama yok. | Düzeltildi |
| 12 | Düşük kontrast | Bazı bölümlerde koyu zemin üstünde koyu gri metin kullanılıyordu. | Renk değişkenleri (V5-01) WCAG AA'ya göre seçildi. Örnek oranlar: ana metin #F2F4F6 / #0D1117 = 17,2:1; ikincil #B8C4D0 / #111820 = 10,1:1; bağlantı #00A3E0 / #111820 = 6,2:1; düğme #F2F4F6 / #005B87 = 6,7:1. | Düzeltildi |
| 13 | Mobil klavye düzeni | Bkz. madde 10. Klavye açılınca küçülen alanı araç çubuğu kaplıyordu. | Araç çubuğu tek satır, menüler görünür alana sığacak biçimde sabit konumlu. Klavye açıkken kart kapanıyor. | Test [12]: 360 px yükseklikte araç çubuğu 57–102, yazı alanı 106–301 px |
| 14 | Eski MutationObserver/DOM kodu | Yaklaşık 1.000 satırlık betik, `body` altındaki tüm değişiklikleri izleyip DOM'u elle değiştiriyordu. Bu, Mithril yeniden çizimleriyle sonsuz döngü ve çift öğe riski taşıyor. | Yeni betik yalnızca Flarum'un uzantı API'sini (`extend`/`override`) kullanıyor. Tek bir gözlemci var: açılışta `app` hazır olunca kayıt yapıp **kendini kapatıyor**. | Test [14]: 3 tur ileri-geri gezinmede çoğalma yok |

## 3. Ek bulgular (bildirilmemişti)

| Bulgu | Önemi | Ne yapıldı |
|---|---|---|
| **Özel CSS boyut sınırı:** Flarum ayarları MySQL'de `TEXT` sütununda tutar (en fazla 65.535 **bayt**). Mevcut CSS bu sınıra yakındı, okunur yeni sürüm ise 80.900 bayt. | Kritik. Sınırı aşan kayıt ya hata verir ya da sessizce kesilip CSS'i bozar. | Alana yorumsuz ve boşluksuz sürüm konuyor: **60.437 bayt**. Flarum'un kendi derleyicisiyle (`less.php`, `compress=true`, `strictMath=false`) derlenen çıktı, okunur sürümün çıktısıyla aynı. Okunur kaynak `kaynak/` klasöründe. |
| Mobil kartın 300 ms sonra kendiliğinden kapanması (yeni kodun canlı denemesinde bulundu) | Orta | Dokunuştan sonra tarayıcının ürettiği sahte `mouseout` olayı kapatma zamanlayıcısını tetikliyordu. Artık gerçek işaretçi türüne (`pointerType`) bakılıyor. Canlıda doğrulandı. |
| Gönderi HTML'inde `cdn.jsdelivr.net` üzerinden highlight.js yükleyen bir s9e betiği var | Bilgi | Bizim kodumuz değil. flarum/bbcode'un `CODE` tanımından geliyor (çekirdek davranışı). Dokunulmadı. |
| Tema seçici açık (`showThemeSelector=true`), ama kimlik koyu ve sabit | Düşük | Yeni CSS koyu kimliği her şemada uygular. Seçicinin kapatılması önerilir (bkz. 05). |
| ramon/chat özel mesaj sağlayıcısı `messages` olarak ayarlı, ama flarum/messages kurulu değil | Bilgi | Kartta ve profilde özel mesaj düğmesi **eklenmedi** (bkz. 08, B). |

## 4. Yeni mimari (özet)

- **Altbilgi = işaretleme + 4 bağımsız `<script>` modülü:**
  - **1/4 çekirdek:** kayıt, ortak yardımcılar, özellik kuyruğu.
  - **2/4:** üst gezinme, hesap menüsü, Son Aktiviteler.
  - **3/4:** konu listesi, konu başlığı, XF gönderi paneli, üye kartı, profil.
  - **4/4:** editör.
  - Çekirdek yoksa diğerleri sessizce durur. Bir modül eksikse ya da hata verirse diğerleri çalışmaya devam eder (`try/catch` ile).
- **Kayıt:** Altbilgi, `forum.js`'den önce çalışır. Betik, `app` ve `flarum.reg` hazır olunca `app.initializers.add('kuzgun-theme', …, -100)` ile kaydolur. Tüm değişiklikler `flarum/common/extend` üzerinden yapılır:
  - `HeaderPrimary.items`, `SessionDropdown.items`
  - `CategoriesPage.contentItems`
  - `DiscussionListItem.infoItems/statsItems`, `DiscussionHero.items`
  - `CommentPost.sideItems/headerItems/actionItems`
  - `UserCard.contentItems`, `TextEditor.view/toolbarItems`
- **Veri:** Yalnızca Flarum'un kendi deposu (`app.store`) ve herkese açık API kullanılıyor. Yetkiler sunucuda uygulandığı için kullanıcı göremeyeceği kategori ya da konuyu panelde de göremez.
- **Güvenlik:**
  - Dış kaynaktan JavaScript yok, takip kodu yok.
  - HTML enjeksiyonu yok: tüm metinler Mithril ile kaçışlanarak basılıyor.
  - Oturum ve CSRF Flarum'un `app.request` katmanında, olduğu gibi.
  - Yönetim paneli bu kodları yüklemez: Özel CSS ve üst/altbilgi yalnızca forum arayüzüne eklenir.

## 5. Korunanlar (kontrol edildi)

- Hareketli KUZGUN banner'ı ve Özel Üstbilgi: **değişmedi.**
- Altbilgi logosu (https://i.hizliresim.com/kw0sqpun.png), bağlantılar, 5651 metni ve telif satırı: **aynen** (test [19]).
- Kategori adları, hiyerarşisi, ikonları, SVG ana kategori ikonları ve hareketli başlıklar korundu. Bu bölümler eski CSS'ten aynen alındı.
- Giriş ve kayıt pencereleri (AUTH V3) ile Turnstile korundu.
- Üyelik, yetkiler, sohbet (KUZGUN Meydanı), widget'lar (Sabit Konular, Sıcak Konular, İstatistikler, Çevrimiçi Üyeler) ve mevcut içerik korundu.
- Sahte rütbe, madalya ya da sıfır değer yok. Değer yoksa alan hiç gösterilmez.
