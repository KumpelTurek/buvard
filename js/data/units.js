/* Buvard · bölümleri bir araya getirir */
const UNITS=[
 {n:1,title:"Portreler ve boş zaman",g:"présent tekrar, passé composé, olumsuzluk, zaman belirteçleri",cats:CATS1,vocab:VOCAB1,grammar:GRAMMAR1,texts:TEXTS1,pool:TESTPOOL1},
 {n:2,title:"Anılar ve tatiller",g:"imparfait, y ve en, sıfatın yeri",cats:CATS2,vocab:VOCAB2,grammar:GRAMMAR2,texts:TEXTS2,pool:TESTPOOL2},
 {n:3,title:"Ev ve mahalle",g:"qui, que, où, karşılaştırma, iyelik zamirleri",cats:CATS3,vocab:VOCAB3,grammar:GRAMMAR3,texts:TEXTS3,pool:TESTPOOL3}
];
UNITS.forEach(u=>u.vocab.forEach(v=>{v.cn=u.cats[v.cat];v.u=u.n;}));
const ALLV=UNITS.flatMap(u=>u.vocab);
