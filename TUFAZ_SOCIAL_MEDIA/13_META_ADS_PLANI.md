# 13 · Meta Reklam Planı

> **Bu dosyada hiçbir rakam gerçekleşmiş sonuç değildir.** Türkiye için güncel, kamuya açık ve doğrulanabilir bir Meta mesaj/lead maliyeti bulunamadı (superads.ai sayfası yüklendi ama rakamlar tarayıcıda çiziliyor; WordStream 403). Bütün maliyetler **varsayım** olarak üç senaryoda modellendi. Model: `tools/reklam_modeli.py`. İlk 7 günün gerçek verisi geldiğinde komut satırından yeniden çalıştırılır.
>
> **Hiçbir kampanya sizin açık onayınız olmadan başlatılmaz, para harcanmaz.**

## 1. Resmi kaynaklardan doğrulanan kurallar

Meta Business yardım sayfaları gerçek tarayıcıyla okundu (26 Kasım 2026):

- **6 kampanya hedefi:** Bilinirlik (Awareness), Trafik (Traffic), Etkileşim (Engagement), Potansiyel Müşteri (Leads), Uygulama Tanıtımı (App promotion), Satış (Sales).
- **WhatsApp'a tıklama reklamları:** WhatsApp Business uygulaması veya API gerekli; numara Facebook Sayfasına veya işletme portföyüne bağlı olmalı. Bilinirlik, trafik, etkileşim, potansiyel müşteri ve satış hedefleriyle kurulabiliyor.
- **Potansiyel müşteri reklamları:** Üç tür: arama, anlık form, mesaja tıklama (Messenger, Instagram, WhatsApp).
- **Öğrenme aşaması:** Reklam seti, son önemli düzenlemeden sonraki bir hafta içinde **yaklaşık 50 sonuç** aldığında öğrenme aşamasından çıkar. Öğrenme sırasında düzenleme yapmamak, çok sayıda reklam seti açmamak ve gerçekçi bütçe kullanmak öneriliyor.
- **Conversions API:** Sunucu, web sitesi, CRM, mesajlaşma ve mağaza içi olayları Meta'ya doğrudan iletir. Offline Conversions API Mayıs 2025'te kapatıldı; çevrimdışı olaylar artık Conversions API ile gönderiliyor.
- **Özel Reklam Kategorisi:** B2B yazılım; konut, istihdam, kredi veya siyaset kategorisine girmiyor.

## 2. Reklam başlamadan önceki kapılar

Bu beşi tamamlanmadan tek lira harcanmaz:

1. **10 saha görüşmesi** yapıldı (bkz. 03 §6), mesaj dili işletme sahibinin kelimeleriyle güncellendi.
2. Reklamda gösterilecek özellikler **en az bir işletmede 30 gün** çalıştı (21: PİLOT → CANLI).
3. **Fiyat** belli ve yazılı.
4. **WhatsApp Business** kurulu; karşılama mesajı, hazır yanıtlar, etiketler (bkz. 15). Mesajlara **mesai içinde 15 dakikada** dönülebiliyor. Dönülemeyecekse reklam para yakar.
5. Organikte en az 3 Reels'in erişim başına gönderim ve 3 saniye tutma oranı ölçüldü; reklama en iyi 2-3'ü alınır.

## 3. Kampanya yapısı

**Ana kampanya:** Etkileşim veya Potansiyel Müşteri hedefi, dönüşüm yeri **WhatsApp.** Neden:

- Türk esnafı form doldurmaz, WhatsApp'tan yazar.
- Web sitesi henüz yok; Pixel'in ölçeceği bir yer yok.
- Konuşma, nitelendirmenin kendisi.

| Katman | Kitle | Kreatif | Bütçe payı |
| --- | --- | --- | --- |
| **Soğuk** | Ankara, 25-60 yaş, geniş (Advantage+ kitle), dil Türkçe | R02, R18, R03 (organikte kazananlar) | %60-70 |
| **Sıcak** | Son 30 gün videoyu %50+ izleyenler, profil etkileşimi 90 gün, WhatsApp'ı açıp yazmayanlar | R07 (demo), R16 (veri), R01 (kurucu) | %25-30 |
| **Test** | Türkiye geneli veya ikinci şehir, yalnızca uzaktan demo kabul eden segment | En iyi soğuk kreatif | %0-15 |

**Neden ilgi alanı hedeflemesi değil:** "Restoran sahibi" gibi ilgi alanları güvenilir değil; işletme sahibini garsondan, müşteriden ayıramaz. Hedeflemeyi kreatif yapar: video "kasa açığı", "kahvaltı salonu", "çay bahçesi" diye seslendiği kişiyi kendisi seçer. Bu yüzden her reklamın ilk 2 saniyesi segmenti adlandırır.

**Ölçüm:**

- WhatsApp Business'ta etiketler: `reklam`, `nitelikli`, `demo-planlandı`, `demo-yapıldı`, `teklif`, `kazanıldı`, `kaybedildi`.
- Haftalık olarak demo ve satış olayları Meta'ya Conversions API (mesajlaşma/CRM olayları) ile iletilir. Bunun için bir CRM veya basit bir entegrasyon gerekir; başlangıçta elle Excel takibi yeterli, ölçek büyüyünce CAPI.
- Web sitesi açılınca: Pixel + CAPI birlikte, "fiyat sayfası görüntüleme" ve "WhatsApp tıklaması" olayları.

## 4. Bütçe senaryoları

Girdi varsayımları (`reklam_modeli.py`):

| | İyimser | Orta | Kötümser |
| --- | --- | --- | --- |
| WhatsApp konuşması başına maliyet | ₺40 | ₺75 | ₺150 |
| Konuşma → nitelikli aday (karar verici, uygun segment) | %30 | %25 | %15 |
| Nitelikli → yapılan demo | %50 | %40 | %30 |
| Demo → satış | %30 | %20 | %12 |
| **Konuşmadan satışa toplam** | **%4,5** | **%2** | **%0,54** |

Birim ekonomi varsayımı: aylık fiyat **₺1.500** (KDV hariç; Adisyo Lite ₺1.250 ile Standart ₺1.850 arası, NarPOS Cloud ₺1.200), brüt marj %80, aylık kayıp %4. Buna göre müşteri başına aylık katkı ₺1.200, ömür boyu katkı ₺30.000. **6 ayda geri dönüş için en fazla CAC ₺7.200.**

#### ₺5.000 · 14 gün · günlük ₺357

| Senaryo | Mesaj başı | Konuşma | Nitelikli aday | Nitelikli aday başı | Demo | Haftalık demo | Demo başı | Satış | CAC | Başabaş (ay) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| İyimser | ₺40 | 125 | 38 | ₺133 | 18.8 | 9.4 | ₺267 | 5.6 | ₺889 | 0.7 |
| Orta | ₺75 | 67 | 17 | ₺300 | 6.7 | 3.3 | ₺750 | 1.3 | ₺3.750 | 3.1 |
| Kötümser | ₺150 | 33 | 5 | ₺1.000 | 1.5 | 0.8 | ₺3.333 | 0.2 | ₺27.778 | 23.1 |

#### ₺10.000 · 21 gün · günlük ₺476

| Senaryo | Mesaj başı | Konuşma | Nitelikli aday | Nitelikli aday başı | Demo | Haftalık demo | Demo başı | Satış | CAC | Başabaş (ay) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| İyimser | ₺40 | 250 | 75 | ₺133 | 37.5 | 12.5 | ₺267 | 11.2 | ₺889 | 0.7 |
| Orta | ₺75 | 133 | 33 | ₺300 | 13.3 | 4.4 | ₺750 | 2.7 | ₺3.750 | 3.1 |
| Kötümser | ₺150 | 67 | 10 | ₺1.000 | 3.0 | 1.0 | ₺3.333 | 0.4 | ₺27.778 | 23.1 |

#### ₺20.000 · 30 gün · günlük ₺667

| Senaryo | Mesaj başı | Konuşma | Nitelikli aday | Nitelikli aday başı | Demo | Haftalık demo | Demo başı | Satış | CAC | Başabaş (ay) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| İyimser | ₺40 | 500 | 150 | ₺133 | 75.0 | 17.5 | ₺267 | 22.5 | ₺889 | 0.7 |
| Orta | ₺75 | 267 | 67 | ₺300 | 26.7 | 6.2 | ₺750 | 5.3 | ₺3.750 | 3.1 |
| Kötümser | ₺150 | 133 | 20 | ₺1.000 | 6.0 | 1.4 | ₺3.333 | 0.7 | ₺27.778 | 23.1 |

#### ₺30.000 · 30 gün · günlük ₺1.000

| Senaryo | Mesaj başı | Konuşma | Nitelikli aday | Nitelikli aday başı | Demo | Haftalık demo | Demo başı | Satış | CAC | Başabaş (ay) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| İyimser | ₺40 | 750 | 225 | ₺133 | 112.5 | 26.2 | ₺267 | 33.8 | ₺889 | 0.7 |
| Orta | ₺75 | 400 | 100 | ₺300 | 40.0 | 9.3 | ₺750 | 8.0 | ₺3.750 | 3.1 |
| Kötümser | ₺150 | 200 | 30 | ₺1.000 | 9.0 | 2.1 | ₺3.333 | 1.1 | ₺27.778 | 23.1 |

#### Fiyat duyarlılığı (Orta senaryo, CAC sabit)

Orta senaryoda CAC ≈ ₺3.750 (bütçeden bağımsız, oranlar sabitken).

| Aylık fiyat | Aylık katkı | CAC'yi geri ödeme süresi |
| --- | --- | --- |
| ₺1.200 | ₺960 | 3.9 ay |
| ₺1.500 | ₺1.200 | 3.1 ay |
| ₺2.000 | ₺1.600 | 2.3 ay |
| ₺2.500 | ₺2.000 | 1.9 ay |

**Not:** Tablodaki CAC yalnızca reklam harcamasıdır. Gerçek (tam yüklü) CAC'ye demo saati, kurulum, ulaşım ve araç maliyeti eklenir; kabaca reklam CAC'sinin 1,3-1,8 katı varsayılabilir {{doğrula: gerçek demo ve kurulum süresi ölçülünce}}.

### Senaryo ayrıntıları

| | ₺5.000 test | ₺10.000 | ₺20.000 | ₺30.000 |
| --- | --- | --- | --- | --- |
| Süre | 14 gün | 21 gün | 30 gün | 30 gün |
| Günlük | ~₺357 | ~₺476 | ~₺667 | ~₺1.000 |
| Kampanya hedefi | Etkileşim → WhatsApp | Etkileşim → WhatsApp | Potansiyel müşteri → WhatsApp | Potansiyel müşteri → WhatsApp + anlık form testi |
| Reklam setleri | 1 (Ankara soğuk) | 2 (soğuk + sıcak) | 3 (soğuk, sıcak, segment testi) | 3 + coğrafya testi |
| Kreatif sayısı | 3 | 5 | 6-8 | 8-10 |
| A/B testi | Yok (öğrenme için tek set) | Hook A/B (aynı video, farklı ilk 3 sn) | Segment: kahvaltı vs kafe vs çay bahçesi | WhatsApp vs anlık form; Ankara vs ikinci şehir |
| Haftalık demo (orta senaryo) | 3,3 | 6,7 | 9,3 | 14 |
| Amaç | Mesaj maliyetini ve nitelikli oranı **ölçmek** | İlk satışlar, kreatif seçimi | Ölçek, segment kararı | Ölçek + coğrafya kararı |

**Kapasite uyarısı:** ₺30.000 orta senaryoda haftada ~14 demo düşüyor. Demoyu kurucu yapıyorsa bu tam zamanlı bir iş. Demo kapasitesi bütçeden önce planlanmalı; aksi hâlde sıcak aday soğur.

## 5. Durdurma ve artırma kuralları

**Reklamı durdur:**

- Bir reklam ₺1.500 harcadı ve **hiç nitelikli aday** getirmedi.
- Konuşma başına maliyet 7 gün boyunca **₺150'nin üzerinde** (kötümser eşik).
- 7 günlük sıklık **3,5'i geçti** (Ankara kitlesi küçük; aynı kişi bıkar). Kreatif yenilenir.
- Gelen konuşmaların **%70'inden fazlası** nitelik dışı (müşteri, iş arayan, öğrenci). Kreatifin ilk 2 saniyesi segmenti yeterince net söylemiyor.

**Kampanyayı durdur ve yeniden düşün:**

- ₺10.000 harcandı, **5'ten az demo** yapıldı.
- Demo → satış oranı 10 demoda **%10'un altında** (sorun reklamda değil, üründe veya teklifte).

**Bütçeyi artır:**

- Son 7 günün CAC'si **₺7.200'ün altında** (6 ay geri dönüş) ve demo kapasitesi var.
- Artış en fazla **%20**, en az **3-4 günde bir** (öğrenme aşamasını sıfırlamamak için; Meta'nın önerisi büyük ve sık bütçe değişikliğinden kaçınmak).

## 6. Ankara mı, Türkiye geneli mi?

| | Ankara ile başlamak | Türkiye geneli |
| --- | --- | --- |
| Demo | Yerinde, yüz yüze (Türk esnafında güveni hızlı kurar) | Uzaktan; dönüşüm muhtemelen düşer |
| Kurulum ve destek | Aynı gün gidilebilir | Uzaktan; destek kapasitesi gerekir |
| Kitle büyüklüğü | Küçük; sıklık hızla artar, kreatif yenileme şart | Büyük; öğrenme aşaması kolay |
| Maliyet | Dar kitle genelde daha pahalı | Geniş kitle genelde daha ucuz (varsayım) |
| Sosyal kanıt | "Ankara'da X işletme" diyebilmek | Dağınık |
| Risk | Düşük | Kapasite ve destek riski yüksek |

**Karar:** İlk 60 gün **yalnızca Ankara.** Uzaktan demo → satış oranı ölçülene kadar Türkiye geneline çıkılmaz. Türkiye geneli ilk adım: uzaktan kurulumu en kolay segment (tek şubeli kafe) ve yalnızca test payıyla (%10-15).

## 7. Toplam yatırım: ₺50.000 ve ₺100.000 senaryolarında sürdürülebilirlik

Reklam tek gider değil. Rakamlar **varsayım**; teklif alınarak güncellenecek.

| Kalem | ₺50.000 (3 ay) | ₺100.000 (4 ay) |
| --- | --- | --- |
| Çekim ekipmanı (yaka mikrofonu, ışık, tripod) | {{teklif}} ~₺5.000 | ~₺8.000 |
| Kurgu / tasarım desteği (serbest çalışan) | Kurucu ve ekip yapar: ₺0 | {{teklif}} ~₺12.000 |
| Metricool veya benzeri analiz aracı | {{güncel fiyat}} ~₺3.000 | ~₺4.000 |
| Web sitesi (alan adı, basit fiyat sayfası) | ~₺2.000 | ~₺6.000 |
| Saha: ulaşım, demo, baskı (QR stand örnekleri, PDF) | ~₺4.000 | ~₺8.000 |
| **Reklam** | **₺30.000** (Ay 1: ₺5.000 test · Ay 2: ₺10.000 · Ay 3: ₺15.000) | **₺50.000** (₺5.000 · ₺10.000 · ₺15.000 · ₺20.000) |
| Yedek (kapılar geçilemezse harcanmaz) | ₺6.000 | ₺12.000 |

**Sürdürülebilirlik testi:** Reklam harcamasının kalıcı hâle gelmesi için, kazanılan müşterilerin aylık katkısının reklamı finanse etmeye başlaması gerekir.

- **₺50.000, orta senaryo:** ₺30.000 reklam → ~8 müşteri → ayda ~₺9.600 katkı. 4. aydan itibaren aylık ~₺10.000 reklamı **kendi gelirinden** karşılayabilir. Sürdürülebilir, ama büyüme yavaş.
- **₺100.000, orta senaryo:** ₺50.000 reklam → ~13 müşteri → ayda ~₺16.000 katkı. 5. ayda aylık ₺15.000 reklam kendi gelirinden döner.
- **Kötümser senaryoda ikisi de sürdürülemez** (CAC ~₺27.800, geri dönüş 23 ay). Bu yüzden her ayın sonunda §5'teki kurallar uygulanır; Ay 1 testi kötümser çıkarsa Ay 2-3 reklam bütçesi harcanmaz, yedekle birlikte ürün ve teklife döner.

**Brief'teki başlangıç bütçesi (₺20.000-30.000):** Tek seferde değil, **5.000 → 10.000 → 15.000** basamaklarıyla ve her basamakta durdurma kuralıyla harcanır. Ölçülmeden tamamı harcanmaz.

## 8. Reklam metinleri (ilk set)

Her biri `tools/tr_kontrol.py`'den geçecek. Reklam metninde yalnızca CANLI özellik anlatılır.

| Kod | Kreatif | Birincil metin (ilk satır) | Başlık | Buton |
| --- | --- | --- | --- | --- |
| A1 | R02 video | Kasa kapanışında açık çıkıyorsa çoğu zaman sebep hırsızlık değil, kayıtsızlık. | Kasa neden tutmuyor? | WhatsApp ile mesaj gönder |
| A2 | R18 video | Pazar sabahı 30 masa doluyken hangisinin ödediğini kapanışta öğrenme. | Kahvaltı salonları için adisyon | WhatsApp ile mesaj gönder |
| A3 | R03 video | Müşteri masadaki QR'dan garson çağırıyor, hesap istiyor. Garson boşa yürümüyor. | Çay bahçeleri için | WhatsApp ile mesaj gönder |
| A4 | R07 video (sıcak) | 15 dakikalık demo, senin menünle. Ankara'daysan yerinde. | Menünü gönder, demoyu hazırlayalım | WhatsApp ile mesaj gönder |
| A5 | G11 carousel (sıcak) | Fiyatımız ayda {{fiyat}} TL. İçinde ne var, ne yok, kime uygun değiliz. | Açık fiyat | WhatsApp ile mesaj gönder |

**WhatsApp karşılama mesajı (reklamdan gelen):** 15'teki "Reklamdan ilk mesaj" şablonu.

Reklam görselleri: `assets/ads/`.
