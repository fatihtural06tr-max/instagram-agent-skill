# TUFAZ_SOCIAL_MEDIA

TUFAZ POS için Instagram, dijital pazarlama, marka ve satış operasyonu çalışması (26 Kasım 2026). Önce **`20_YONETICI_OZETI.md`**, sonra **`21_URUN_DOGRULAMA_MATRISI.md`**.

## Dosyalar

| Dosya | İçerik |
| --- | --- |
| `00_ARACLAR_VE_EKLENTILER.md` | Kurulu araçlar, eksikler, skill paketinin Türkçe testi |
| `01_INSTAGRAM_ARASTIRMASI.md` | Algoritma (resmi / ikincil / söylenti ayrımı), SEO, saatler, B2B |
| `02_RAKIP_ANALIZI.md` | 22 şirket, 37 gerçek mesaj analizi, Reklam Kütüphanesi protokolü |
| `03_HEDEF_MUSTERI_ANALIZI.md` | 13 segment, 5 persona, şikâyet temaları, saha görüşme soruları |
| `04_REKLAM_VE_SATIS_PSIKOLOJISI.md` | 19 yöntem TUFAZ örnekleriyle, modül modül özellik → fayda |
| `05_MARKA_KIMLIGI.md` | Renk, tipografi, grid, şablonlar (öneri) |
| `06_INSTAGRAM_PROFIL_TASARIMI.md` | Kullanıcı adı, ad alanı, öne çıkanlar, sabit 3, ızgara, profil puanı |
| `07_BIYOGRAFI_ALTERNATIFLERI.md` | 15 biyografi, ölçülmüş karakter, puanlama, en iyi 3 |
| `08_ILK_12_GONDERI.md` | 12 gönderi, tüm alanlar, açıklamalar ve kontrol sonuçları |
| `09_REELS_STRATEJISI.md` | Seriler, müzik hakları, 50 fikir |
| `10_REELS_SENARYOLARI.md` | 20 tam senaryo, puanlı hook'lar, saniye saniye |
| `11_CAROUSEL_ICERIKLERI.md` | 20 carousel, sayfa sayfa |
| `12_STORY_STRATEJISI.md` | Günlük akış, haftalık ritim, 50 fikir, öne çıkan içerikleri |
| `13_META_ADS_PLANI.md` | Resmi kurallar, kapılar, 4 bütçe × 3 senaryo, durdurma kuralları |
| `14_SATIS_HUNISI.md` | Huni, nitelendirme, demo akışı, ilk 30 gün |
| `15_DM_VE_WHATSAPP_SABLONLARI.md` | 20 şablon, WhatsApp Business kurulumu |
| `16_30_GUNLUK_ICERIK_TAKVIMI.csv` | Gün gün takvim (Excel'de açılır) |
| `17_60_90_GUNLUK_BUYUME_PLANI.md` | 60-90 gün, içerik oranı, yeniden kullanım |
| `18_KPI_VE_PERFORMANS.md` | Metrik sistemi, rapor şablonları, devam/düzelt/durdur kuralları |
| `19_KAYNAKLAR.md` | Bütün kaynaklar, tarih ve sınıf |
| `20_YONETICI_OZETI.md` | Özet, kararlar, riskler |
| `21_URUN_DOGRULAMA_MATRISI.md` | Hangi özellik var, hangisi yok (pazarlamanın emniyet kemeri) |
| `voice.md` | Marka sesi (skill'lerin okuduğu biçimde) |
| `assets/profil_onizleme.html` | Mobil profil önizlemesi (tarayıcıda açın, `assets/` klasörüyle birlikte) |
| `assets/profil_onizleme_tek_dosya.html` | Aynı önizleme, görseller gömülü; tek başına telefonda açılır |
| `assets/` | logos, posts, carousels, reels, stories, highlights, ads, templates, reference |
| `drafts/` | Ham araştırma notları |
| `tools/` | Kontrol araçları, veri dosyaları ve üretim script'leri |

## Yeniden üretmek

```bash
cd TUFAZ_SOCIAL_MEDIA
python3 tools/build_08.py            # posts.json -> 08 (açıklamalar yeniden kontrol edilir)
python3 tools/build_10.py            # reels.json -> 10 (hook puanı ve zamanlama yeniden ölçülür)
python3 tools/build_16.py 2026-12-07 # takvimi istenen tarihten başlat
python3 tools/reklam_modeli.py --fiyat 1500 --mesaj 60
node tools/render_assets.js          # bütün görseller + PDF
python3 tools/build_onizleme.py      # profil önizlemesi
python3 tools/tr_kontrol.py metin.txt --tur caption
```

Skill'lerin marka sesini okuması için: `cp voice.md ~/.claude/instagram/voice.md`
