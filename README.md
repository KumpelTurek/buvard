# Buvard

Türkçe konuşanlar için Fransızca A2 okuma ve kelime defteri.

**Aç:** https://kumpelturek.github.io/buvard/

- 6 bölüm, 375 kelime kartı: 2, 4, 8, 16 ve 32 gün sonra geri gelen aralıklı tekrar; bir kelime ancak farklı günlerde üç kez hatırlanınca öğrenildi sayılır
- Kısa, Türkçe anlatımlı gramer dersleri ve alıştırmalar
- Okuma: dokununca çevirisi çıkan 18 metin, 10 gündelik belge, 7 kısa Alibi vakası
- Belle-Rive: kurgusal bir kasabada geçen 7 belgeli dosya; haritası, kişileri, kanıt defteri ve üç aşamalı ipuçları var
- Kırmızı Kalem: Türkçe düşünürken yapılan 42 hatayı bir öğrencinin defterinde bulup düzeltme
- Zaman kartı, 34 fiilin çekimi, arama, cümle kurma, un / une turu, kör nokta takibi
- Metni dinlerken okunan cümle işaretlenir
- 60 soruluk vize ve final provası, 30 dakikalık okuma provası, konu karnesi, cümle tamamlama
- İsteğe bağlı "önce tahmin et": kelimenin anlamını göstermeden sorar
- Telefona kurulur, internetsiz de çalışır; bilgisayarda metin ve sorular yan yana
- Hesap, reklam ve izleme yok; ilerleme yalnızca senin tarayıcında durur

## Teknik

Saf HTML, CSS ve JavaScript. Derleme adımı yok: `index.html` dosyasını açmak yeterli.

## Yeni dosya eklemek

1. `js/data/enquetes.js` içindeki `DOSSIERS` listesine yeni bir kayıt ekle. Başka koda dokunmak gerekmez.
2. `docs` belgeleri, `steps` görevleri tutar. Belge türleri: `sms`, `temoin`, `affiche`, `annonce`, `billet`, `ticket`, `panneau`, `journal`, `mot`, `vocal`. Görev türleri dosyanın başında açıklanır.
3. Fransızca satırda ipucu `[kelime|Türkçesi]` diye yazılır. `after: 3`, belgenin üçüncü görevden sonra açılacağını söyler.
4. Kişiler ve yerler `js/data/belle-rive.js` dosyasından gelir. Yön tarifi yazarken haritaya bak.
5. Her göreve üç ipucu yaz: önce dikkat, sonra dil, en son bağlantı. Biri yalan söyledi diye suçlu sayma; kanıtın gösterdiğinden fazlasını sorma.
6. `node test/icerik.test.js` çalıştır, `sw.js` içindeki `VERSION` değerini artır.

## Haklar

İçerik ve kod için tüm hakları saklıdır. Yazı tipleri (Bricolage Grotesque, Literata) SIL Open Font License 1.1 ile dağıtılır, lisans metinleri `fonts/` klasöründedir. Buvard bağımsız bir öğrenci projesidir, hiçbir yayıneviyle bağlantısı yoktur.
