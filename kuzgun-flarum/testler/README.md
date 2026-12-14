# Test betikleri (Playwright + Chromium)

`07_KUZGUN_TEST_REPORT.md` içindeki sonuçları üreten betikler bunlardır. Şeffaflık ve tekrar üretilebilirlik için konuldu.

- `kz.js`: ortak yardımcılar (tarayıcı, mobil dokunmatik emülasyonu, giriş, ekran görüntüsü).
- `scenarios.js <genişlik>`: master prompt 18. bölümdeki 20 senaryo (yerel ikizde, misafir + üye + yönetici).
- `editor.js <genişlik>`: editörün 20 kontrolü (araç çubuğu yeri, biçimlendirme, mod geçişi, sunucu çıktısı, düzenleme).
- `matrix.js`: 9 genişlik × 10 sayfa: yatay taşma, banner, altbilgi, gezinme çakışması, JS hatası.
- `navoverlap.js`: mobil üst çubukta geri, başlık ve "Konu başlat" kontrollerinin çakışması (misafir + üye).
- `live_test.js`, `live_nav.js`: **canlı** sitede, yalnızca GET ve oturumsuz. Yeni altbilgi ve CSS yalnızca test tarayıcısının belleğinde eskisinin yerine konur; sunucuya hiçbir şey yazılmaz.

Not: Betiklerdeki yollar (`/tmp/...`, `http://127.0.0.1:8080`) test ortamına aittir. Yerel ikiz, canlıdaki eklenti ve ayarlarla kurulmuş bir Flarum 2.0.2'dir. Betiklerdeki kullanıcı adları ve parolalar yalnızca bu yerel test kurulumuna aittir; canlı siteyle ilgisi yoktur.
