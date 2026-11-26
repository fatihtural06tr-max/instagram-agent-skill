# 18 · KPI ve Performans Ölçüm Sistemi

## 1. Üç katman

```
KATMAN 3 · PARA        Satış · CAC · ROAS · Aylık tekrarlayan gelir (MRR) · Kayıp (churn)
KATMAN 2 · HUNİ        Profil ziyareti · Bağlantı/WhatsApp tıklaması · Konuşma · Nitelikli aday · Demo
KATMAN 1 · İÇERİK      Erişim · Gösterim · İzlenme süresi · 3 sn tutma · Kaydetme · Gönderim
---------------------------------------------------------------------------------------------
GÖSTERİŞ (izlenir, hedeflenmez)   Beğeni · Takipçi sayısı · Toplam görüntülenme
```

**Kural:** Bir içerik kararı (devam/düzelt/durdur) Katman 1'e göre, bir bütçe kararı Katman 2-3'e göre verilir. Beğeni ve takipçi sayısı hiçbir kararın gerekçesi olamaz.

## 2. Metrik sözlüğü

| Metrik | Tanım | Kaynak | Neden önemli |
| --- | --- | --- | --- |
| Erişim | İçeriği gören tekil hesap | Instagram içgörüleri | Taban |
| Takipçi olmayan erişim % | Erişimin takip etmeyenlerden gelen kısmı | İçgörüler | İçerik dışarı taşındı mı |
| Gösterim | Toplam görünme | İçgörüler | Sıklık |
| **3 sn tutma** | 3. saniyede izlemeye devam edenler / başlayanlar | Reels tutma grafiği | Hook'un notu. Meta Explore sıralamasında "3 sn+ izleme" tahmini var |
| Ortalama izlenme süresi | — | İçgörüler | Mosseri'nin ilk sinyali |
| Tamamlanma oranı | Sonuna kadar izleyen % | Tutma grafiği | Meta "%95+ izleme" tahmini |
| Kaydetme / erişim | — | İçgörüler | Carousel'in asıl metriği |
| **Gönderim / erişim** | DM ile paylaşım / erişim | İçgörüler | Takipçi olmayana ulaşmada ağır sinyal; B2B'de "ortağına gönderdi" |
| Profil ziyareti / erişim | — | İçgörüler | İçerik merak uyandırdı mı |
| Takip / profil ziyareti | — | İçgörüler | Profil ikna ediyor mu (`/ig-profile`) |
| Bağlantı tıklaması / profil ziyareti | Bio bağlantısı | İçgörüler | Satış niyeti |
| WhatsApp tıklaması | Profil WhatsApp butonu + bağlantı | İçgörüler + WhatsApp etiket | — |
| Gelen mesaj | DM + WhatsApp konuşma sayısı | Gelen kutuları | Huninin girişi |
| **Nitelikli aday** | 14 §2 tanımı | CRM | Gerçek fırsat |
| Demo talebi / gerçekleşen demo | — | CRM | — |
| Satış | Ödeme alınan yeni abone | CRM | — |
| **CAC** | (Reklam + araç + satış emeği) / yeni müşteri | CRM + muhasebe | Sürdürülebilirlik |
| ROAS | Reklamdan gelen müşterilerin ilk 12 ay katkısı / reklam harcaması | CRM | Reklamın kârlılığı (abonelikte tek ay geliriyle ölçülmez) |
| **MRR** | Aktif abone × aylık bedel | Faturalama | Şirketin nabzı |
| Kayıp (churn) | Ay içinde iptal eden / ay başı abone | Faturalama | Ürün ve destek kalitesi |
| Destek yanıt süresi | Mesajdan ilk insan yanıtına (mesai içi) | WhatsApp | Rakip şikâyetlerinin 1 numarası; ölçmeden vaat edilmez |

## 3. Haftalık rapor şablonu

Dosya: `assets/templates/haftalik_kpi.csv`. Her pazartesi, 45 dakika.

```
HAFTALIK RAPOR · {{tarih aralığı}}

İÇERİK (bu hafta yayınlanan)
  Kod  Format  Erişim  Takipçi dışı%  3sn tutma  Ort. izlenme  Kaydet/erişim  Gönder/erişim  Profil ziy.
  ...

HESAP
  Takipçi: {{}} (+{{}})        Profil ziyareti: {{}}        Bağlantı tıklaması: {{}}
  Hikâye: ort. izleyen {{}}, çıkartma yanıtı {{}}, hikâyeden DM {{}}

HUNİ
  Konuşma {{}} → nitelikli {{}} → demo {{}} → teklif {{}} → satış {{}}
  En çok demo getiren içerik kodu: {{}}
  Ortalama ilk yanıt süresi (mesai içi): {{}} dk

REKLAM (varsa)
  Harcama {{}} · konuşma başı {{}} · nitelikli başı {{}} · demo başı {{}} · sıklık {{}}

KARARLAR (en fazla 3)
  DEVAM:   {{}}
  DÜZELT:  {{}}
  DURDUR:  {{}}
```

## 4. Aylık rapor şablonu

```
AYLIK RAPOR · {{ay}}

1. PARA        Yeni abone {{}} · MRR {{}} (+{{}}) · kayıp {{}} · CAC {{}} · reklam ROAS (12 ay) {{}}
2. HUNİ        Konuşma {{}} · nitelikli % {{}} · demo % {{}} · kazanma % {{}}
3. İÇERİK      /ig-audit çıktısı: ilk 5 ve son 5 (outlier katsayısı ve gönderim/erişim ile)
4. FORMÜL      En iyi hook formülleri (log.md'den), en kötüleri
5. PROFİL      Profil ziyareti → takip %, → bağlantı %   (düşükse /ig-profile yeniden)
6. DESTEK      Ort. yanıt süresi, çözülme süresi, şikâyet sayısı
7. ÜRÜN        21'de durum değiştiren özellikler (PİLOT → CANLI)
8. ÖĞRENİLEN   3 madde
9. GELECEK AY  3 karar, bütçe
```

## 5. Devam / düzelt / durdur kuralları

Taban, **hesabın kendi medyanı** (`/ig-audit` mantığı). İlk 12 Reels'ten sonra medyan hesaplanır; öncesinde karar verilmez.

**Reels**

| Durum | Teşhis | Karar |
| --- | --- | --- |
| 3 sn tutma medyanın **altında** | Hook sorunu | Aynı konu, farklı formülle yeniden çek (Deneme Reels ile test) |
| 3 sn tutma iyi, ortalama izlenme düşük | Orta kısım sorunu | Vuruşları kısalt, kare değişimini artır (`beats.py`) |
| Görüntülenme yüksek, takip ve profil ziyareti düşük | **Profil sorunu**, video değil | `/ig-profile`, sabit 3 ve bio'yu gözden geçir |
| Görüntülenme yüksek, gönderim yüksek, demo yok | Konu ilgi çekiyor ama çağrı zayıf | CTA'yı değiştir (KASA → doğrudan WhatsApp) |
| Outlier katsayısı **3x+** ve gönderim/erişim medyanın 2 katı | Kazanan | Aynı formülle 2 varyasyon daha; reklam adayı |
| Üst üste 3 içerik **0,5x altında** aynı temada | Tema çalışmıyor | Temayı 4 hafta dinlendir |

**Carousel:** Kaydetme/erişim medyanın altında → kapak değişir. 2. sayfaya geçiş düşükse kapak + 2. sayfa sorunu.

**Hikâye:** İleri dokunma 2. karede %50'yi aşıyorsa açılış karesi değişir (yüz/el yok mu?).

**Reklam:** 13 §5.

**Paylaşım saati:** En son kontrol edilir. Hook'lar çalışmadan saat optimizasyonu yapılmaz (`/ig-plan`, `/ig-audit`).

## 6. Kayıt

- `~/.claude/instagram/log.md`: Her yayın için tarih, kod, hook formülü, ilk cümle (`/ig-reel` "yes" dendiğinde yazar). `/ig-audit` bunu okur.
- `assets/templates/crm_takip.csv`: huni ve para.
- `assets/templates/haftalik_kpi.csv`: haftalık tablo.
- Metricool bağlanırsa Katman 1 otomatik gelir; Katman 2-3 yine CRM'den.

## 7. 30, 60, 90. gün hedefleri

| | 30 | 60 | 90 |
| --- | --- | --- | --- |
| Yayınlanan Reels | 12 | 24 | 36 |
| Reels medyan 3 sn tutma | ölç | medyan +5 puan | medyan +10 puan |
| Gönderim/erişim (medyan) | ölç | +%20 | +%40 |
| Profil ziyareti → bağlantı tıklaması | ölç | %5+ | %8+ (varsayım) |
| Konuşma | 40 | 150 | 350 |
| Demo | 4 | 16 | 36 |
| Satış | 1 | 4 | 8 |
| Ort. ilk yanıt (mesai içi) | <15 dk | <15 dk | <15 dk |

Takipçi hedefi bilinçli olarak yok. 2.000 takipçili ve ayda 10 demo alan bir hesap, 20.000 takipçili ve demo almayan bir hesaptan iyidir.
