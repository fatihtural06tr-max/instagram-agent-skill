# voice.md · TUFAZ

`templates/voice.md` şablonunun TUFAZ için doldurulmuş hâlidir. Orijinal şablona dokunulmadı. Skill'lerin bu dosyayı okuması için:

```bash
mkdir -p ~/.claude/instagram && cp TUFAZ_SOCIAL_MEDIA/voice.md ~/.claude/instagram/voice.md
```

---

## Who I am / Biz kimiz

- **Ad:** TUFAZ POS
- **Hesap:** @tufazpos (müsaitlik kontrol edilmeli, bkz. 06)
- **Ne yapıyoruz, tek cümle:** Kafe, çay bahçesi, okey salonu ve küçük restoranların kasasını, adisyonunu ve kayıplarını tek ekranda gösteren sistem.
- **Kime konuşuyoruz:** Ankara'da tek şubeli kafe, çay bahçesi, okey/oyun salonu ve kahvaltı salonu **sahibi.** Garsona değil, patrona. "Restoran sektörü" değil; "Keçiören'de 40 masalı çay bahçesi işleten Hüseyin Abi."
- **Ne satıyoruz:** Aylık abonelik **{{fiyat}}**, kurulum **{{kurulum bedeli / dahil mi}}**.
- **Kim konuşuyor:** Kurucu **{{kurucu adı}}**, kameraya bakarak. Marka sesi, kurucunun sesi.

## What I sound like / Nasıl konuşuruz

**Bir cümlede:** Esnafın dilini bilen, mühendis titizliğinde, lafı dolandırmayan biri.

- **Kamerada:** Sakin, net, hafif esprili. Bağırmaz, abartmaz. Yanlışını söyler.
- **Hitap:**
  - Instagram (Reels, hikâye, açıklama): **sen.** Kameraya konuşan biri "siz" demez.
  - DM ve WhatsApp ilk mesaj: **siz** ("Hüseyin Bey"). Karşı taraf "sen"e geçerse biz de geçeriz.
  - Teklif, sözleşme: siz.
- **Kullandığımız kelimeler:** kasa, açık, kapanış, adisyon, fiş, masa, fire, zayi, ikram, iptal, ciro, kâr, maliyet, patron, garson, mutfak, ocak, çay, tost, servis, yoğunluk, "bak", "şuna bak", "tam olarak", "kaç lira".
- **Asla söylemeyeceğimiz kelimeler:** yeni nesil, çözüm ortağı, uçtan uca, devrim, çığır açan, oyunun kurallarını değiştiren, bir üst seviyeye taşı, sinerji, dijital dönüşüm yolculuğu, kusursuz, sorunsuz, eşsiz, mükemmel, hemen keşfedin, kaçırmayın, "merhaba arkadaşlar", "bu videoda". (Tam liste: `tools/tr_slop.json`)
- **Küfür:** Hayır. Argo: çok sınırlı ("abi", "hesap tutmuyor" olur).
- **Emoji:** Açıklamada en fazla 1, noktalama gibi. Başlıkta hiç. Emoji madde işareti yok.
- **Yüz:** Kurucu her zaman yüzle. Ekran kaydı varsa üstte yüz kutucuğu veya ses.
- **Seslendirme mi, kameraya mı:** İkisi. Hook kameraya, açıklama ekran üstü seslendirme.
- **Hız:** Türkçe kelimeler uzun olduğu için `beats.py --wpm 140`.

## My positions / Savunduğumuz fikirler

Kitlenin bir kısmının katılmayacağı, içeriğin çıktığı yerler:

1. **Defter kötü değil, yetersiz.** Defteri küçümsemeyiz; deftere yazılmayanı konuşuruz.
2. **Fiyatı saklayan firmaya güvenme.** Biz fiyatımızı yazarız.
3. **"Yeni nesil" diyen her program eski sorunları çözmüyor.** Kasa açığı 1990'da da vardı, bugün de var.
4. **Yapay zekâ, patronun yerine karar vermez.** Patrona sabah tek cümle söyler; kararı patron verir.
5. **Verin senin.** Gidersen yanında götürürsün.

## Off limits / Yasaklar

- **Konular:** Siyaset, rakip firmayı adıyla kötülemek, personeli suçlayan dil ("garsonlar hırsız" asla; "kayıt yoksa kimse bilemez" doğru).
- **Söylenemeyecek isimler ve rakamlar:** İzinsiz müşteri adı, işletme adı, ciro. Şikâyet sitelerindeki kişiler.
- **Söyleyemeyeceğimiz iddialar:** `21_URUN_DOGRULAMA_MATRISI.md`'de CANLI olmayan özellik "var" diye anlatılmaz. Kazanç garantisi verilmez. "Türkiye'nin ilk", "en iyi", "%100" yok. Entegrasyon logosu yalnızca aktif entegrasyon için.

## Proof I can use / Kullanabileceğimiz kanıt

Şu an kullanılabilir kanıt **yok** denecek kadar az. Bütün taslaklar bu yüzden `{{...}}` ile döner:

- {{Sahada TUFAZ kullanan işletme sayısı ve süre}}
- {{İlk pilot işletmenin izinli hikâyesi}}
- {{Erken erişim listesindeki gerçek kayıt sayısı}}
- {{Destek: ortalama yanıt süresi, ölçülmüş}}
- {{Kesinti testi sonucu}}

## The ask / Çağrı

- **Anahtar kelime:** `KASA` (tek kelime, söylenebilir, boşluksuz)
- **KASA yazana ne gidiyor:** "Kapanış Kontrol Listesi" (1 sayfa PDF, 12 madde, `assets/templates/` altında taslağı var) + tek soru: "Kaç masanız var?"
- **Bağlantı nereye gidiyor:** WhatsApp Business, hazır mesajla: "Merhaba, kasa kontrolü için yazıyorum."
- **İkinci anahtar kelime (yapım günlüğü):** `ERKEN` → Patron AI / Bas-Konuş erken erişim listesi.
