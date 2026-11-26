# 17 · 60 ve 90 Günlük Büyüme Planı

İlk 30 gün: `16_30_GUNLUK_ICERIK_TAKVIMI.csv` (başlangıç tarihi `python3 tools/build_16.py YYYY-AA-GG` ile değişir).

## 1. İçerik oranı ve gerekçesi

| Amaç | Hedef pay | İlk 30 gündeki gerçek pay (19 gönderi) | Neden bu oran |
| --- | --- | --- | --- |
| **Eğitim** (kasa, fire, maliyet, kapanış) | %35 | %37 (7) | Yeni ve tanınmayan markada güvenin en ucuz yolu işe yarar bilgi. Kaydetme ve gönderim getirir; gönderim takipçi olmayana ulaşmada ağır basan sinyal (Mosseri, 2025) |
| **Ürün tanıtımı** (gerçek ekran) | %25 | %26 (5) | Eğitimin "peki nasıl?" sorusuna cevap. Organik içerikte PİLOT ekran gösterilebilir |
| **Güven** (kurucu, yapım günlüğü, araştırma) | %20 | %21 (4) | Sosyal kanıt yok; yerine yüz, açıklık ve "henüz yok" dürüstlüğü |
| **Satış** (fiyat, demo daveti) | %10-15 | %11 (2) | `/ig-plan`: teklif 2 haftada 1. Fazlası hesabı katalog gibi okutur |
| **Bilinirlik / fikir / mizah** | %5-10 | %5 (1) | `/ig-plan` "Opinion" yuvası; takipçi kaybettirebilecek bir görüş haftada en fazla 1 |

Bu oranlar ilk 30 günün sonunda `/ig-audit` ile yeniden hesaplanır: hangi amaç **demo** getirdiyse (CRM'deki `icerik_kodu` sütunu) payı artar.

## 2. Gün 31-60: "Kanıt" dönemi

**Hedef:** İlk pilot işletmeden gerçek kanıt; reklamın ilk basamağı.

| Hafta | Organik (3 Reels + 1-2 carousel) | Hikâye | Reklam | Saha |
| --- | --- | --- | --- | --- |
| 5 | R12, R10, C07, R19 | Haftalık ritim | Kapılar (13 §2) kontrol edilir | 10 saha görüşmesinin sonuncuları |
| 6 | R11, R15, C14, R13 | + soru kutusu cevapları Reels'e | **₺5.000 test** başlar (14 gün) | İlk pilot kurulum (izinli) |
| 7 | R16, R20 (kesinti testi yapıldıysa), C12 | + pilot işletmeden hikâye (izinli) | Test sürüyor | Pilot 1. hafta kontrolü |
| 8 | R04/R06/R17 sonuçları: C11, C18, Patron AI yapım günlüğü 2 | Yapım günlüğü | Test biter → §5 kurallarıyla karar | Pilot 2. hafta |

**Gün 60 kontrol listesi:**

- [ ] En az 1 işletme 30 gündür kullanıyor (CANLI etiketi için)
- [ ] Mesaj başı maliyet gerçek rakamla ölçüldü, model güncellendi
- [ ] İlk 30 günün `/ig-audit` raporu çıkarıldı
- [ ] Erken erişim listesindeki gerçek kayıt sayısı (Patron AI, Bas-Konuş, Play)
- [ ] KASA anahtar kelimesiyle gelen kişi sayısı, bunlardan demoya dönen

## 3. Gün 61-90: "Ölçek" dönemi

| Hafta | Organik | Reklam | Yeni |
| --- | --- | --- | --- |
| 9-10 | En iyi 3 formatın devamı (audit sonucu); **SAHADAN** serisi başlar (izinli) | ₺10.000 (21 gün): soğuk + sıcak | İlk ortak (collab) gönderi: Ankara'da ekipmancı veya mali müşavir |
| 11-12 | C19, C16, C20; ilk müşterinin 30. gün videosu (#50, izinli) | Sonuçlar iyiyse ₺15.000-20.000 basamağı | Web sitesi fiyat sayfası; Pixel + CAPI |
| 13 | 90 günlük rapor | Karar: Ankara'da ölçek mi, ikinci şehir testi mi | "Sahadan" öne çıkanı açılır |

**Gün 90 hedefleri** (hedef, tahmin değil; bkz. 14 §7): 350 konuşma, 90 nitelikli aday, 36 demo, 8 satış, 9-10 aktif abone.

## 4. Yeniden kullanım: tek içerikten çok format (`/ig-repurpose`)

Kural: her parça **tek başına** durur. "Geçen videoda dediğim gibi" yasak. Aynı haftada aynı hook şekli iki kez yok.

### Örnek: tek bir saha ziyareti (izinli, 40 dk çekim)

| Çıkan | Format | Kanal |
| --- | --- | --- |
| İşletme sahibinin "kasa her akşam 200 lira tutmuyordu" cümlesi (birebir, izinli) | Reels (#21 Mid-Sentence) | Instagram |
| Kurulumun 5 adımı | Carousel | Instagram |
| Sahibinin en iyi tek cümlesi | Hikâye karesi | Instagram |
| 30 sn özet | Reklam kreatifi (sıcak kitle) | Meta Ads |
| Kurulum süreci yazısı | Blog yazısı ("Ankara'da bir kafede kurulum günü") | Web sitesi (SEO) |
| Aynı video, yatay kesim | YouTube Shorts / LinkedIn | Diğer |
| Ses kaydı | WhatsApp'ta yeni gelen adaya "şöyle bir işletme" örneği (izinli) | Satış |

### Örnek: tek bir carousel (G04 "Kasadan kaçan 7 kalem")

| Çıkan | Format |
| --- | --- |
| 7 maddenin her biri | 7 ayrı hikâye günü (pazartesi "haftanın rakamı") |
| En çok kaydedilen madde (içgörülerden) | Ayrı Reels |
| Özet fiş | Kapanış Kontrol Listesi PDF'inin bir sayfası |
| Tam metin | Blog yazısı: "Kafelerde kasa açığının 7 nedeni" (Google araması için) |
| Başlık | Reklam başlığı A/B testi |

### Diğer platformlar (öncelik sırasıyla)

1. **WhatsApp Durum (Status):** Mevcut müşteri ve adaylar için; hikâyelerin aynısı.
2. **Google İşletme Profili:** Ankara'da "adisyon programı" araması için; gönderi olarak haftalık carousel kapakları.
3. **YouTube Shorts:** Reels'in aynısı (Ses Koleksiyonu müziği kullanılmadan).
4. **LinkedIn:** Yalnızca zincir/franchise dalgası başladığında.
5. **TikTok:** Kitle büyük ama karar verici yoğunluğu belirsiz; 90 günden sonra test.

## 5. Haftalık çalışma düzeni

| Gün | İş | Süre | Beceri |
| --- | --- | --- | --- |
| Pazartesi | Haftalık plan + geçen haftanın KPI tablosu | 45 dk | `/ig-plan`, `/ig-audit` |
| Salı | Toplu çekim (3-4 Reels) | 2 saat | `/ig-reel` |
| Çarşamba | Kurgu + kapak + açıklama | 2 saat | `/ig-caption`, `/ig-human`, `tr_kontrol.py` |
| Perşembe | Carousel tasarımı + hikâye kareleri | 1,5 saat | `/ig-carousel`, `/ig-story` |
| Her gün | 20 dk etkileşim turu: 5 erişim hesabı, 3 akran, 2 alıcı | 20 dk | `/ig-comment` |
| Her gün | Yorum ve DM yanıtları (ilk saat öncelikli) | 30-60 dk | `/ig-reply`, `/ig-dm` |
| Cuma | Demo günü (öncelikli takvim) | — | 14 §4 |

**Etkileşim turu kuralı:** Yorumlar `/ig-comment` dokuz tipinden biriyle, 1-3 cümle, satış yok. Ankara'daki kafe, barista, ekipman, mali müşavir hesapları. Aynı 3 hesaba her gün yorum yazılmaz.
