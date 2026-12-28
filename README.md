# O.E. Simulator

O.E. Simulator 1.3.0 için Türkçe GitHub Pages sitesi. HTML, CSS, JavaScript, görseller ve yazı tipleri bu pakette. Derleme veya sunucu kurulumu gerekmez. Çıkardığın klasördeki `index.html` dosyasını tarayıcıyla açarak önizleyebilirsin.

## GitHub Pages ile yayımlama

1. ZIP’i bilgisayarında çıkar. [GitHub’da yeni depo oluştur](https://github.com/new). Örnek depo adı `OE-Simulator`. Sitenin kendi deposu olursa diğer oyun siteleri değişmez.
2. Deponun ana sayfasında **Add file → Upload files** yolunu kullan. Çıkardığın dosya ve klasörleri birlikte yükle. ZIP’i veya üst klasörü yükleme. `index.html`, `site.js`, `stil.css` ve `galeri`, `resim`, `yazi` klasörlerini doğrudan deponun kökünde görmelisin. **Commit changes** ile kaydet.
3. **Settings → Pages → Build and deployment** altında **Deploy from a branch** seç. Dalı `main`, klasörü `/(root)` olarak ayarla ve **Save** ile kaydet. Dalın adı farklıysa dosyaları yüklediğin dalı seç.
4. Yayımlama tamamlandığında **Visit site** ile aç. Yayımlanan adresi kullanarak menüleri, görselleri ve demoyu kontrol et.

`3legacy13` hesabı ve örnek depo adıyla otomatik adresler aşağıdaki gibi olur. Kullanıcı veya depo adını değiştirirsen adresleri de güncelle. Bağlantıları Play Console’a eklemeden önce oturum açmadan çalıştıklarını doğrula.

| Kullanım | Örnek adres |
| --- | --- |
| Web sitesi | `https://3legacy13.github.io/OE-Simulator/` |
| Gizlilik politikası | `https://3legacy13.github.io/OE-Simulator/gizlilik.html` |
| Destek | `https://3legacy13.github.io/OE-Simulator/destek.html` |
| Veri silme | `https://3legacy13.github.io/OE-Simulator/veri-silme.html` |

## AdMob

Bu paket, oyunun yayıncı kaydını taşıyan `app-ads.txt` dosyasını içerir. AdMob, dosyayı mağazada verdiğin geliştirici sitesinin alan adı kökünde arar. Alt dizindeki oyun sitesine koymak tek başına yeterli olmaz.

`3legacy13.github.io` ile devam edeceksen `https://3legacy13.github.io/app-ads.txt` adresinde yayıncı kaydını kontrol et. Eksikse sadece bu dosyayı `3legacy13.github.io` adlı kullanıcı sitesi deposunun yayın köküne de ekle. Mevcut diğer oyunların satırlarını koru. Aynı satır zaten varsa tekrar ekleme. Özel alan adı kullanıyorsan dosyayı o alan adının köküne yerleştir.

## Mağaza bağlantısı ve iletişim

- Oyun herkese açıldığında `site.js` dosyasının başındaki `PLAY_URL` değerine doğrulanmış Google Play adresini gir. Örneğin paket kimliği değişmediyse `https://play.google.com/store/apps/details?id=com.durumstudio.oesimulator` biçiminde olmalı. Boş bıraktığında site “Yakında” bilgisini gösterir.
- Destek adresi `sunumai21@gmail.com`, geliştirici adı `umutKd` olarak ayarlandı. Yayımlamadan önce bu bilgileri ve gizlilik metnini son Android sürümünün gerçek veri işlemleri, izinleri ve destek yazışmalarını saklama uygulamanla karşılaştır.
- Sosyal ağlar için tam bir görsel adresi istersen dört HTML dosyasındaki `og:image` değerini yayımlanmış site adresine `resim/kapak.jpg` ekleyerek mutlak HTTPS bağlantısına dönüştür.
- Tarayıcı demosunda üç başlangıç olayı ve dokuz devam olayı vardır. `olaylar.js` dosyası yalnızca bu örnekleri içerir. Para ve puan değişimleri sahnenin temel değerleridir. Tam oyundaki karakter ve ekonomi çarpanları uygulanmaz. Kayıt tutulmaz.
- Galeride oyunun çizimleri ve yerleşim verileriyle oluşturulmuş Türkçe önizlemeler bulunur. Yazı tipi lisansları `yazi` klasöründedir.

## Resmî belgeler

- [GitHub Pages yayın kaynağını seçme](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Google AdMob app-ads.txt kurulumu](https://support.google.com/admob/answer/9363762?hl=tr)
- [Google Mobile Ads Unity veri açıklaması](https://developers.google.com/admob/unity/privacy/play-data-disclosure?hl=tr)

