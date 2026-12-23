/* Buvard · bölümleri bir araya getirir */
const UNITS=[
 {n:1,title:"Portreler ve boş zaman",g:"{présent} tekrar, {passé composé}, olumsuzluk, zaman belirteçleri",goal:"Bir hayat hikâyesini ve geçen hafta sonunu anlatan metinleri anlarsın.",cats:CATS1,vocab:VOCAB1,grammar:GRAMMAR1,texts:TEXTS1,pool:TESTPOOL1},
 {n:2,title:"Anılar ve tatiller",g:"{imparfait}, {y} ve {en}, sıfatın yeri",goal:"Çocukluk anılarını ve tatil kartpostallarını okursun.",cats:CATS2,vocab:VOCAB2,grammar:GRAMMAR2,texts:TEXTS2,pool:TESTPOOL2},
 {n:3,title:"Ev ve mahalle",g:"{qui}, {que}, {où}, karşılaştırma, iyelik zamirleri",goal:"Ev ilanlarını karşılaştırır, tasvirleri takip edersin.",cats:CATS3,vocab:VOCAB3,grammar:GRAMMAR3,texts:TEXTS3,pool:TESTPOOL3},
 {n:4,title:"Yarın ve teknoloji",g:"{futur simple}, {si} ve {quand}, {on}",goal:"Tahminleri, planları ve teknoloji haberlerini anlarsın.",cats:CATS4,vocab:VOCAB4,grammar:GRAMMAR4,texts:TEXTS4,pool:TESTPOOL4},
 {n:5,title:"Beden ve sağlık",g:"zorunluluk ve yasak, emir, {subjonctif}",goal:"Yönetmelikleri, ilaç kâğıtlarını ve tavsiyeleri okursun.",cats:CATS5,vocab:VOCAB5,grammar:GRAMMAR5,texts:TEXTS5,pool:TESTPOOL5},
 {n:6,title:"Sofra ve mutfak",g:"{ne … que}, en üstünlük, {-ment} zarfları",goal:"Menüleri, tarifleri ve restoran yorumlarını okursun.",cats:CATS6,vocab:VOCAB6,grammar:GRAMMAR6,texts:TEXTS6,pool:TESTPOOL6}
];
UNITS.forEach(u=>u.vocab.forEach(v=>{v.cn=u.cats[v.cat];v.u=u.n;}));
const ALLV=UNITS.flatMap(u=>u.vocab);
