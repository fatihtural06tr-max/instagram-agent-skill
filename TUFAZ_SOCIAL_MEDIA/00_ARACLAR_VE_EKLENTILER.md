# 00 · Araçlar ve Eklentiler

Kontrol tarihi: 26 Kasım 2026. Bu liste, bu çalışmanın yapıldığı bulut oturumunda gerçekten ne olduğunu gösterir. Kurulu olmayan hiçbir şey kuruluymuş gibi yazılmadı.

## 1. Instagram Agent Skill (13 beceri)

Kaynak: `fatihtural06tr-max/instagram-agent-skill` (Jakeschincariol/instagram-agent-skill çatalı, v1.0.0, MIT). Beceriler hem `skills/` hem `.claude/skills/` altında birebir aynı (diff ile doğrulandı).

| Beceri | Durum | Bu projede nerede kullanıldı | Not |
| --- | --- | --- | --- |
| `/ig-profile` | Çalışıyor | 06, 07. 12 maddelik 100 puanlık `rubric.json` ile profil taslağı puanlandı | — |
| `/ig-audit` | Çalışıyor, **veri yok** | 18'de denetim şablonu olarak | Hesap yeni, analiz edilecek gönderi yok. 30 gönderiden sonra çalıştırılmalı |
| `/ig-reel` | Çalışıyor | 09, 10. 26 hook formülü (`hooks.json`), `hookscore.py`, `beats.py` | Türkçe sınırlaması aşağıda |
| `/ig-viral` | Kısmen | 02'de hesap listesi ve yakalama şablonu | Instagram'ı okumak için kullanıcının kendi oturumu gerekiyor. Bot kimliğiyle sayfa çekme bu oturumda engellendi; doğru olan da bu |
| `/ig-caption` | Çalışıyor | 08, 10, 11. `caption.py` ile ilk 125 karakter, hashtag sınırı, anahtar kelime | Türkçe metinde düzgün çalışıyor. Çağrı (CTA) tespiti İngilizce kalıplara bakıyor |
| `/ig-carousel` | Çalışıyor | 11 ve `assets/carousels/` | 1080x1350 dosyalar HTML'den üretildi |
| `/ig-story` | Çalışıyor | 12 | — |
| `/ig-plan` | Çalışıyor | 16, 17 | — |
| `/ig-human` | Kısmen | Tüm metinler | Tipografi temizliği (uzun tire, görünmez karakter) dil bağımsız çalışıyor. Klişe sözlüğü ve VOICE kontrolü İngilizce olduğu için Türkçe klişeleri yakalamıyor |
| `/ig-comment` | Çalışıyor | 15'te yorum kuralları | — |
| `/ig-reply` | Çalışıyor | 15'te yorum yanıt şablonları | — |
| `/ig-dm` | Çalışıyor | 15 | — |
| `/ig-repurpose` | Çalışıyor | 17'de tek içerikten çoklu format planı | — |

### Python araçlarının Türkçe testi (gerçekten çalıştırıldı)

| Araç | Türkçe sonucu | Karar |
| --- | --- | --- |
| `beats.py` | **Hata bulundu:** kelimeleri `[A-Za-z0-9]` ile sayıyor; Türkçe harfli kelimeler bölünüyor ("müdavime" → "m" + "davime", "çay" → "ay"). Süreler ve "somut kelime" tespiti kayıyor | `tools/tr_hook_araclari.py` katmanıyla çalıştırıldı (Unicode kelime sayımı, Türkçe sayı kelimeleri), `--wpm 140` |
| `hookscore.py` | Aynı kelime hatası + gerilim, hitap, selamlama sözlükleri İngilizce. Ham hâliyle iyi Türkçe hook 47, "Merhaba arkadaşlar" 28,6 alıyordu | Aynı katmanla: iyi hook 66, "Merhaba arkadaşlar" 11,8 + selamlama cezası. Türkçe ek yapısı yüzünden yine de **sıralama** için kullanılıyor |
| `caption.py` | Uzunluk, ilk satır, hashtag sınırı (5), link, emoji ve anahtar kelime kontrolleri doğru | Kullanılıyor |
| `humanize.py` | Uzun tire ve görünmez karakter temizliği doğru | Kullanılıyor |
| `detect.py` | SLOP ve VOICE kontrolleri İngilizceye göre, Türkçe metinde anlamsız puan veriyor | **Kullanılmıyor**, yerine aşağıdaki araç |

### Bu proje için yazılan araçlar (`tools/`)

| Araç | Ne yapar |
| --- | --- |
| `tr_kontrol.py` + `tr_slop.json` | Türkçe klişe, yasaklı iddia, durum etiketi, somutluk, hashtag, bio uzunluğu kontrolü |
| `tr_hook_araclari.py` | `beats.py` ve `hookscore.py`'yi orijinal dosyalara dokunmadan Türkçe uyumlu çalıştırır |
| `posts.json` → `build_08.py` | İlk 12 gönderinin tek kaynağı; 08 dokümanını lint sonuçlarıyla üretir |
| `reels.json` → `build_10.py` | 20 Reels senaryosu; hook puanı ve zamanlama gerçek çalıştırmayla |
| `build_16.py` | 30 günlük takvim CSV'si (başlangıç tarihi parametre) |
| `reklam_modeli.py` | Meta bütçe senaryoları; gerçek veriyle yeniden çalıştırılır |
| `render_assets.js` | 95 PNG + kontrol listesi PDF'i (Playwright) |
| `build_onizleme.py` | Mobil profil önizlemesi HTML |

**Skill paketine geri bildirim:** `beats.py`, `hookscore.py` ve `detect.py`'deki ASCII kelime kalıbı (`[A-Za-z...]`) Latin alfabesi dışındaki harfleri olan bütün dillerde aynı hatayı verir. Upstream'e `re.compile(r"[\w$%'’-]+", re.UNICODE)` önerisiyle bir issue açılabilir (sizin onayınızla).

`tr_kontrol.py` ayrıntısı. Orijinal skill dosyalarına dokunmadan Türkçe tamamlayıcı:

- Türkçe reklam klişeleri (45 kalıp: "bir üst seviyeye taşıyın", "oyunun kurallarını değiştiren", "sorunsuz", "kaçırmayın"...)
- Yasaklı iddialar ("garanti", "%100", "en iyi", "binlerce işletme", "son 3 kontenjan"...)
- **Durum etiketi kontrolü:** "Patron AI", "Bas-Konuş", "e-fatura", "Yemeksepeti" gibi henüz kodda olmayan bir özellik, aynı satırda "geliştiriyoruz / erken erişim / pilot" gibi bir etiket yoksa metni durdurur
- Somutluk (rakam, ₺, Türkçe sayı kelimeleri), `{{yer tutucu}}` sayımı, cümle ritmi, hashtag sınırı, bio 150 karakter

```bash
python3 tools/tr_kontrol.py metin.txt --tur caption
python3 tools/tr_kontrol.py 10_REELS_SENARYOLARI.md --bolum
```

## 2. MCP bağlantıları ve konektörler

| Araç | Durum | Ne kaybediyoruz | Çözüm |
| --- | --- | --- | --- |
| **Metricool** | **Kurulu değil** | Instagram istatistikleri, en iyi paylaşım saati, rakip takibi, planlı paylaşım | claude.ai konektör ayarlarından eklenebilir. Hesap açılıp 2-3 hafta veri biriktikten sonra anlamlı |
| **Canva** | Konektör var, **bağlantı kopmuş** (`needs_reconnect`) | Şablonları Canva'ya aktarma, ekipçe düzenleme | claude.ai konektör ayarlarından yeniden bağlanmalı. Bu çalışmada görseller HTML'den üretildi |
| Figma, Notion, Slack, Airtable, Atlassian, Linear, Intercom | Eklenti var, **yetkilendirilmemiş** | Tasarım devri, içerik takvimini Notion/Airtable'da tutma | İsterseniz yetkilendirin; şu an zorunlu değil |
| Asana | **Bağlantı hatası** | Görev takibi | Şart değil |
| Desktop Commander | Bağlı | — | Bu iş için gerekmedi |
| Twilio Docs | Bağlı (sadece dokümantasyon) | — | WhatsApp Business API'ye ileride geçilirse referans |
| Strava | Konektör var, ilgisiz | — | — |
| Claude Docs | Bağlı | — | Yönetici özeti istenirse paylaşılabilir doküman olarak açılabilir |
| Instagram Graph API / Meta Business | **Yok** | Otomatik yayın, istatistik çekme | Bilinçli olarak yok. Skill paketi de yayın yapmaz; her şey onayınızla elle paylaşılır |

## 3. Diğer araçlar

| Araç | Durum | Kullanım |
| --- | --- | --- |
| Playwright + Chromium | Kurulu | PYOVEX prototipini çalıştırıp 17 ekran görüntüsü aldı; Meta yardım sayfalarını (JavaScript ile yüklenen) okudu; bütün görselleri (1080x1350, 1080x1920) HTML'den PNG'ye bastı; profil önizlemesini test etti |
| Web araması | Var | Instagram, rakip, pazar araştırması |
| Sayfa okuyucu (web-fetch) | Var | 30+ rakip ve resmi kaynak sayfası |
| Inter, Inter Display, JetBrains Mono fontları | Kurulu | Marka tipografisi (üçü de SIL Open Font License, ticari kullanım serbest) |
| Python 3 + Pillow, Node 22 | Kurulu | Hesaplamalar, CSV, görsel sıkıştırma |
| `frontend-design` becerisi | **Bu oturumda yok** | Yerine `artifact-design` ve `design:*` beceri ailesi var |
| Yapay zekâ görsel üretimi (Midjourney, DALL-E vb.) | **Yok** | Görsel promptları 08'de hazır; üretim sizin tarafınızda veya bir araç bağlanınca |
| Video üretim / kurgu aracı | **Yok** | Reels'ler senaryo + çekim planı olarak teslim edildi. CapCut veya Instagram Edits ile kurgulanmalı |
| Meta Reklam Kütüphanesi | **Oturum gerekiyor** | Oturumsuz aramada "Trendyol" için bile sonuç dönmüyor. Rakip reklamları için 02'de manuel tarama protokolü var |

## 4. Erişilemeyen kaynaklar (dürüst liste)

- TUFAZ kaynak kodu, web sitesi, logosu, fiyatları (bkz. 21)
- Instagram profil sayfaları (oturum duvarı): rakip takipçi sayıları doğrulanamadı
- Ekşi Sözlük, G2, Capterra (403)
- Toast fiyat sayfası, Oracle, Popmenu, Clover restoran sayfası
- Türkiye için kamuya açık güncel Meta CPM/CPC/CPL rakamı

## 5. Eklenmesi faydalı olacaklar (öncelik sırasıyla)

1. **TUFAZ'ın çalışan sürümü veya kaynak kodu.** Bu olmadan ürün ekranı içerikleri prototip görüntülerine dayanıyor.
2. **Metricool** (hesap açıldıktan sonra). 18'deki KPI sistemi elle de çalışır ama haftada 1 saat kazandırır.
3. **Canva yeniden bağlantısı.** Şablonların ekipçe düzenlenmesi için.
4. **WhatsApp Business uygulaması** (ücretsiz). Satış hunisinin merkezi; Click-to-WhatsApp reklamları için zorunlu.
5. **Bir CRM** (Airtable eklentisi zaten var, yetkilendirmek yeterli). Lead takibi için 14'teki tablo yapısı hazır.
