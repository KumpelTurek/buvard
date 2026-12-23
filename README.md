# Buvard

Fransızca öğrenenler için Türkçe açıklamalı çalışma defteri: kelime, okuma, gramer ve dedektif dosyaları. Sıfırdan başlar, A2 konularına kadar gelir.

**Aç:** https://kumpelturek.github.io/buvard/

- Giriş ve 6 bölüm, 497 kelime kartı; her kartta okunuş, eril ya da dişil rengi, fiilse çekimi. Aralıklı tekrar: bildiğin kart 2, 4, 8, 16 ve 32 gün sonra geri gelir; bir kelime ancak farklı günlerde üç kez hatırlanınca öğrenildi sayılır
- 29 kısa gramer dersi: Türkçe anlatım, sesli örnekler, fosforlu ekler, araya giren sorular
- “Fransızca nasıl okunur?”: Türkçe anlatılan okunuş kuralları
- Okuma: dokununca çevirisi çıkan 21 metin, 10 gündelik belge, 7 kısa vaka
- Belle-Rive: kurgusal bir kasabada geçen 7 belgeli dosya; haritası, kişileri, kanıt defteri ve üç aşamalı ipuçları var; çözülen dosya kasabanın gazetesinde haber olur, ertesi gün ve bir hafta sonra aynı düşünce yeni bir olayda sorulur; haritadaki 15 yerin her birinde her gün başka bir küçük olay okunur
- Kırmızı Kalem: Türkçe düşünürken yapılan 42 hatayı bir öğrencinin defterinde bulup düzeltme, üç zorlukta
- Zaman kartı, 34 fiilin ve karttaki bütün fiillerin çekimi, arama, cümle kurma, un / une turu, emin olup yanıldıklarının takibi; hızlı alıştırmalar varsayılan olarak yalnızca çalışılan bölümlerden sorar
- Metni dinlerken okunan cümle işaretlenir
- 60 soruluk vize ve final provası, 30 dakikalık okuma provası, konu karnesi, hafta hafta doğru oranı, cümle tamamlama
- İsteğe bağlı "önce tahmin et": kelimenin anlamını göstermeden sorar
- Telefona kurulur, internetsiz de çalışır; bilgisayarda metin ve sorular yan yana
- Hesap, reklam ve izleme yok; ilerleme yalnızca senin tarayıcında durur. Yedek indirilebilir; yüklemeden önce iki kayıt karşılaştırılır, yanlış yükleme geri alınabilir

## Teknik

Saf HTML, CSS ve JavaScript. Derleme adımı yok: `index.html` dosyasını açmak yeterli.

## Yapı

- `css/buvard.css` renkler ve bileşenler, `css/defter.css` defterin kendisi (kâğıt, kapak, ayraçlar, sayfa çevirme), `css/belle-rive.css` dosyalar
- `js/data/unit0.js` Giriş, `unit1.js`–`unit6.js` bölümler. Yeni kelime eklenince okunuşu `js/data/okunus.js` dosyasına yazılır, test eksik bırakmaz

## Yeni dosya eklemek

1. `js/data/enquetes.js` içindeki `DOSSIERS` listesine yeni bir kayıt ekle. Başka koda dokunmak gerekmez.
2. `docs` belgeleri, `steps` görevleri tutar. Belge türleri: `sms`, `temoin`, `affiche`, `annonce`, `billet`, `ticket`, `panneau`, `journal`, `mot`, `vocal`. Görev türleri dosyanın başında açıklanır.
3. Fransızca satırda ipucu `[kelime|Türkçesi]` diye yazılır. `after: 3`, belgenin üçüncü görevden sonra açılacağını söyler.
4. Kişiler ve yerler `js/data/belle-rive.js` dosyasından gelir. Yön tarifi yazarken haritaya bak.
5. Her göreve üç ipucu yaz: önce dikkat, sonra dil, en son bağlantı. `b` görevin ölçtüğü okuma becerisidir (`SKILLS`), `no` her yanlış şıkkın neden yanlış olduğunu, `cl` kararı değiştiren satırı söyler. Biri yalan söyledi diye suçlu sayma; kanıtın gösterdiğinden fazlasını sorma.
6. Gazetedeki haberini `js/data/gazete.js` dosyasına, aynı kimlikle yaz. Aynı dosyadaki `TF` listesine iki yeni olay sorusu ekle: ilki ertesi gün, ikincisi bir hafta sonra sorulur. Kişi başka dosyalarda da geçiyorsa `js/data/belle-rive.js` içindeki `MEM` listesine bu dosyadan ne hatırlanacağını yaz. Haritadaki günlük olaylar `js/data/gunluk.js` dosyasındadır.
7. `node test/icerik.test.js` çalıştır, `sw.js` içindeki `VERSION` ile `js/outils.js` içindeki `SURUM` değerini artır, `hakkinda.html` sayfasına ne değiştiğini yaz. Davranış denetimi (kayıt, yedek, tekrar takvimi, gazete, arama, 32.100 sınav üretimi): `node test/davranis.test.js`. Yayımlanmış bir sorunun metni değişirse `js/data/bank2.js` içindeki `ESKI` listesine, yeni soru eklenirse `test/soru-anahtarlari.json` dosyasına bir satır yazılır.

## Haklar

İçerik ve kod için tüm hakları saklıdır. Yazı tipleri (Bricolage Grotesque, Literata, Playwrite France) SIL Open Font License 1.1 ile dağıtılır, lisans metinleri `fonts/` klasöründedir. Buvard bağımsız bir öğrenci projesidir, hiçbir yayıneviyle bağlantısı yoktur.
