/* Buvard · bölümleri bir araya getirir */
const UNITS=[
 {n:1,title:"Portreler ve boş zaman",g:"şimdiki ve geçmiş zaman, olumsuz cümle, zaman ifadeleri",goal:"Bir hayat hikâyesini ve geçen hafta sonunu anlatan metinleri anlarsın.",cats:CATS1,vocab:VOCAB1,grammar:GRAMMAR1,texts:TEXTS1,pool:TESTPOOL1},
 {n:2,title:"Anılar ve tatiller",g:"geçmişte alışkanlık, {y} ve {en}, sıfatın yeri",goal:"Çocukluk anılarını ve tatil kartpostallarını okursun.",cats:CATS2,vocab:VOCAB2,grammar:GRAMMAR2,texts:TEXTS2,pool:TESTPOOL2},
 {n:3,title:"Ev ve mahalle",g:"cümle bağlama, karşılaştırma, benimki ve seninki",goal:"Ev ilanlarını karşılaştırır, bir yerin nasıl anlatıldığını takip edersin.",cats:CATS3,vocab:VOCAB3,grammar:GRAMMAR3,texts:TEXTS3,pool:TESTPOOL3},
 {n:4,title:"Yarın ve teknoloji",g:"gelecek zaman, {si} ve {quand}, {on}",goal:"Tahminleri, planları ve teknoloji haberlerini anlarsın.",cats:CATS4,vocab:VOCAB4,grammar:GRAMMAR4,texts:TEXTS4,pool:TESTPOOL4},
 {n:5,title:"Beden ve sağlık",g:"zorunluluk ve yasak, emir kipi, {subjonctif}",goal:"Kuralları, ilaç kullanım talimatlarını ve sağlık önerilerini okursun.",cats:CATS5,vocab:VOCAB5,grammar:GRAMMAR5,texts:TEXTS5,pool:TESTPOOL5},
 {n:6,title:"Sofra ve mutfak",g:"sadece ({ne … que}), en iyi ve en büyük, {-ment} zarfları",goal:"Menüleri, tarifleri ve restoran yorumlarını okursun.",cats:CATS6,vocab:VOCAB6,grammar:GRAMMAR6,texts:TEXTS6,pool:TESTPOOL6}
];
/* Giriş: sıfırdan başlayanlar için. UNITS sınavların bölümleridir, Giriş onlara karışmaz */
const GIRIS={n:0,title:"Sıfırdan başla",g:"{être} ve {avoir}, eril ve dişil isimler, soru sorma, sayılar ve saat",goal:"Kendini tanıtmayı, sipariş vermeyi, günleri ve saati söylemeyi öğrenirsin.",cats:CATS0,vocab:VOCAB0,grammar:GRAMMAR0,texts:TEXTS0,pool:TESTPOOL0};
const ALLU=[GIRIS].concat(UNITS),unitOf=n=>ALLU.find(u=>u.n===n),uName=n=>n?"Bölüm "+n:"Giriş";
ALLU.forEach(u=>u.vocab.forEach(v=>{v.cn=u.cats[v.cat];v.u=u.n;}));
const ALLV=ALLU.flatMap(u=>u.vocab);
