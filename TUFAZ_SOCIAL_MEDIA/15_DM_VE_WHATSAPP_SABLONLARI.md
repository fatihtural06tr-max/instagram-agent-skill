# 15 · DM ve WhatsApp Şablonları

## Kurallar (`/ig-dm`, `/ig-reply`)

1. **Önce onlar yazar.** Yorum, anket, hikâye yanıtı, DM, WhatsApp. Biz soğuk mesajla başlamayız.
2. **2-4 cümle.** Bir ekran dolusu yazı silinir.
3. **Önce ver, sonra iste.** Bilgi, liste, cevap. Sonra tek küçük soru.
4. **İlk mesajda takvim bağlantısı yok.** Anahtar kelime teslimatı hariç (orada söz verilen şey ilk mesajda gider).
5. **Takip en fazla 2:** +4 gün (yeni bir şey ekleyerek) ve +10 gün (konuyu kapatan mesaj). Üçüncüsü yok.
6. **İlk mesajda "siz".** Kişi "sen"e geçerse biz de geçeriz. Ad biliniyorsa "Hüseyin Bey", "Selin Hanım".
7. **Toplu, otomatik, izinsiz mesaj yok.** Otomasyon yalnızca anahtar kelime yanıtı için ve Instagram'ın kendi aracı veya onaylı iş ortağı üzerinden (kişi yorum yazdıktan sonra tetiklenir).
8. **Rakip kötülenmez.** Rakip adı biz açmayız; kişi açarsa "neye kızıyorsunuz" diye sorulur.
9. **Olmayan özellik vaat edilmez.** Bkz. `21_URUN_DOGRULAMA_MATRISI.md`.

Bütün şablonlar `python3 tools/tr_kontrol.py 15_DM_VE_WHATSAPP_SABLONLARI.md --bolum --tur dm` ile kontrol edildi. `{{...}}` yerler gönderilmeden doldurulur.

## WhatsApp Business kurulumu

- **Karşılama mesajı** (ilk kez yazana otomatik): "Merhaba, TUFAZ'a yazdığınız için teşekkürler. Mesai saatlerinde ({{saatler}}) 15 dakika içinde döneceğim. Bu arada işletmenizin türünü ve masa sayınızı yazarsanız hazırlıklı gelirim. {{kurucu adı}}"
- **Uzakta mesajı** (mesai dışı): "Şu an mesai dışındayız. Sabah {{saat}}'te ilk iş size döneceğim. Acil bir kurulum sorunuysa {{destek numarası}}."
- **Hızlı yanıtlar:** `/fiyat`, `/demo`, `/internet`, `/eadisyon`, `/gecis`, `/liste` (aşağıdaki şablonlardan).
- **Etiketler:** `organik`, `reklam`, `nitelikli`, `demo-planlandı`, `demo-yapıldı`, `teklif`, `kazanıldı`, `kaybedildi`, `bekleme-eadisyon`, `bekleme-paket`, `bekleme-zincir`, `erken-erisim`.

---

## A. Huninin başı

### A1 · KASA yorumu yazana (anahtar kelime teslimatı)

> {{ad}}, söz verdiğim liste burada: {{Kapanış Kontrol Listesi PDF bağlantısı}}
>
> En çok işe yarayan madde 8: fireyi her akşam aynı saatte yazmak.
>
> Kaç masanız var?

Not: Liste **ilk mesajda, şartsız** gider. "Önce ne iş yaptığınızı söyleyin" diye kapı tutulmaz.

### A2 · ERKEN yorumu yazana (erken erişim)

> {{ad}}, erken erişim listesine ekledim. Patron AI'yı yapıyoruz, henüz yok; hazır olduğunda ilk denemeyi bu listeyle yapacağız.
>
> Yorumdaki sorunuzu ("{{sabah sorusu}}") not aldım. İşletmeniz ne tür bir yer?

### A3 · Anket "Evet" diyen (örnek: "Bu ay kasada açık çıktı mı?")

> {{ad}}, anketten gördüm, bu ay açık çıkmış. Genelde üç yerden çıkıyor: ikram, fire ya da kart/nakit karışması.
>
> Sizde hangisine benziyor?

### A4 · Hikâyeye yanıt veren

> Yanıtınız için teşekkürler {{ad}}. "{{yanıtının özeti}}" dediniz; bunu duyan ilk siz değilsiniz.
>
> {{tek cümlelik somut öneri}}. Bu sizde nasıl işliyor?

### A5 · Reklamdan WhatsApp'a gelen (ilk yanıt, insan yazar)

> Merhaba {{ad}}, ben {{kurucu adı}}, TUFAZ'ı Ankara'da yapıyoruz. Videodaki {{konu}} için yazdınız sanırım.
>
> İşletmeniz ne tür bir yer ve kaç masanız var? Ona göre kısa anlatayım.

---

## B. Brief'teki 13 durum

### B1 · Fiyat soran

> {{ad}}, aylık {{fiyat}} TL, KDV hariç. Masa, adisyon, QR menü, mutfak yazıcısı, stok ve rapor dahil; kurulum {{kurulum}}.
>
> e-Adisyon, e-Fatura ve yemek platformu bağlantısı henüz yok, planlıyoruz.
>
> Kaç masanız var, paket servis ağırlıklı mı?

Not: Fiyat **ilk cevapta** verilir. "Önce demo görelim" diye saklanmaz (rakip konumlandırması, bkz. 02).

### B2 · Demo isteyen

> Memnuniyetle {{ad}}. Demoyu sizin menünüzle yapıyorum: menünün fotoğrafını buraya atmanız yeterli, 15 dakika sürüyor.
>
> Ankara'daysanız yerinde de gelebilirim. Hangi gün size uygun?

### B3 · Rakip yazılım kullanan

> Anladım {{ad}}, şu an bir program kullanıyorsunuz. Değiştirmek zahmetli, o yüzden önce şunu sorayım: kullandığınız programda sizi en çok ne zorluyor?
>
> Cevabınıza göre size uyup uymadığımızı dürüstçe söylerim.

Takip (cevap gelince): "{{acı}} konusunda bizde şöyle çalışıyor: {{kısa açıklama}}. Verinizi eski programdan nasıl alacağımızı da demoda konuşuruz. {{doğrula: içe aktarım}}"

### B4 · Yazılımı pahalı bulan

> Haklısınız {{ad}}, her ay ödenen bir şey. Bir hesap önereyim: geçen ay kapanışlarda toplam ne kadar fark çıktı, kabaca?
>
> TUFAZ ayda {{fiyat}} TL. O farkın bir kısmını görünür yapmazsa size pahalıdır, yaparsa değil. Kararı sizin rakamınız versin.

Not: Kazanç garantisi verilmez. Fiyat düşürülmez; gerekiyorsa taahhütsüz deneme konuşulur {{doğrula}}.

### B5 · Yeni restoran / kafe açan

> Hayırlı olsun {{ad}}! Açılışa ne kadar kaldı?
>
> Açılıştan önce kasada üç şeyi hazırlamanızı öneririm: her ürünün maliyeti, kimin neye yetkisi olduğu, kapanışı kimin yapacağı. Listesini isterseniz göndereyim.

### B6 · Eğlence işletmesi sahibi (okey / oyun salonu, kahvehane)

> {{ad}}, okey salonları için masa süresi ve oyun ücretiyle içecek hesabını tek yerde tutan bölümü geliştiriyoruz, henüz yok. Masa adisyonu, ürün ve kapanış bugün çalışıyor.
>
> Siz şu an masa saatini nasıl tutuyorsunuz? Cevabınız tasarımı doğrudan etkiler.

### B7 · Birden fazla şubesi olan

> {{ad}}, kaç şubeniz var? Açık söyleyeyim: şubeleri tek merkezden yönetme bölümü henüz yok, planlıyoruz.
>
> Bugün her şube kendi başına kullanabilir. Bu sizin için yeterli mi, yoksa merkezi raporsuz olmaz mı?

### B8 · Entegrasyon soran

> {{ad}}, hangi entegrasyonu soruyorsunuz? Bugünkü durum:
>
> Yemeksepeti, Getir, Trendyol, yazarkasa POS, e-Fatura ve e-Adisyon bağlantıları henüz yok, planlıyoruz. Tarih netleşince yazılı bildireceğim.
>
> Paket servis cironuzun yarısından fazlasıysa bugün size uygun değiliz, bunu baştan söylemek istedim.

### B9 · Cevap vermeyen müşteri

**+4 gün** (yeni bir şey ekleyerek; "sadece hatırlatıyorum" yasak):

> {{ad}}, geçen hafta {{konu}} demiştiniz. Bu hafta {{yeni ve gerçek bir şey: yeni video / bir işletmede gördüğümüz çözüm / sürüm notu}}. İşinize yarar diye düşündüm.

**+10 gün** (konuyu kapatan):

> {{ad}}, sizi daha fazla meşgul etmeyeyim. İleride kasa tarafında bir şeye ihtiyacınız olursa buradayım. İyi çalışmalar.

Sonra **durulur.** Üçüncü mesaj yok.

### B10 · Kararsız müşteri

> {{ad}}, karar vermeden önce sizi en çok ne düşündürüyor: fiyat mı, personelin alışması mı, yoksa geçiş zahmeti mi?
>
> Hangisiyse onu birlikte netleştirelim.

Cevaba göre: fiyat → B4, personel → "Garsonun ilk 10 dakikası" carousel'i (C08) ve fikir #30, geçiş → B3 takibi.

### B11 · Demo sonrası dönüş yapmayan

**+2 gün:**

> {{ad}}, demoda {{ürün/masa}} örneğine bakmıştık. Aklınızda kalan bir soru varsa yazın, yoksa teklifi tekrar göndermem gerekmiyor.

**+7 gün (kapatan):**

> {{ad}}, teklif açık duruyor, acele yok. Sezon veya personel tarafında bir değişiklik olursa yazmanız yeterli.

### B12 · Olumsuz yorum yapan

**Yorumlara (herkese açık), `/ig-reply` kuralı: önce haklı kısmı kabul et, sonra tek cevap, bir daha cevap yok:**

> {{ad}}, haklısınız, {{haklı olduğu kısım}}. {{Kısa ve somut düzeltme veya açıklama}}. Detayını DM'den konuşabilirsek sevinirim.

**DM:**

> {{ad}}, yorumunuzu gördüm. Ne olduğunu tam anlamak istiyorum: {{tek soru}}? Sorun bizdeyse düzelteceğiz ve size haber vereceğim.

Hakaret / küfür içeren yorum: yanıt verilmez, gizlenir. Yanıt erişim demektir.

### B13 · Teknik sorun yaşayan

> {{ad}}, hemen bakıyorum. Sorun şu an satışınızı durduruyor mu?
>
> Ekranın fotoğrafını ve ne zaman başladığını yazarsanız {{X}} dakika içinde dönüyorum.

Çözüldüğünde:

> {{ad}}, sorun {{kısa açıklama}} kaynaklıydı ve düzeldi. Tekrar olursa doğrudan bu numaraya yazın. Kusura bakmayın.

Not: Destek yanıt süresi ölçülür (bkz. 18). "{{X}} dakika" ancak ölçülmüş süreyle doldurulur.

---

## C. Diğer

### C1 · Bekleme listesindekine özellik hazır olunca (tek mesaj)

> {{ad}}, {{tarih}}'te {{özellik}} sormuştunuz ve "hazır olunca yazın" demiştiniz. Bugün itibarıyla {{özellik}} çalışıyor. Bakmak isterseniz 15 dakikalık bir demo yapabilirim.

### C2 · Collab teklifi (Ankara'daki kafe ekipmancısı, mali müşavir vb.)

`/ig-dm` dört satır kuralı:

> {{ad}}, {{hesap}} sayfanızdaki {{belirli bir gönderi}} işletme açanlara gerçekten yol gösteriyor.
>
> Fikrim: "Kafe açarken kasa" üzerine ortak bir carousel; ekipman tarafını siz, kasa tarafını biz yazalım.
>
> İki hesapta birden yayınlanır, ikimizin takipçisi de görür.
>
> Taslağı ben hazırlarım; sizden yalnızca kendi bölümünüzü kontrol etmeniz gerekir. Uygun mu?

---

## D. Yorum yanıtları (`/ig-reply` triyajı)

| Kova | Örnek yorum | Yanıt |
| --- | --- | --- |
| KEYWORD | "KASA" | "Gönderdim {{ad}}, DM'e bakın." (Her birine farklı kısa cümle, kopyala-yapıştır değil) |
| LEAD | "Bizde de her akşam açık çıkıyor" | "En sık sebep ikram ve fire oluyor; ikisini 1 hafta yazmayı deneyin. Bakmamı isterseniz DM'den yazın." |
| SUBSTANCE | "Fire yazmak personelle mümkün değil" | Uzun ve saygılı cevap; haklı kısmı kabul, bir yöntem |
| QUESTION | "İnternet gidince ne oluyor?" (30+ beğeni) | Kısa cevap + **Reels ile yanıt** (R20, test sonrası) |
| SUPPORT | "👏" | Beğeni, en fazla 3-8 kelime |
| NOISE | Reklam, spam | Yanıt yok, gerekirse gizle |
