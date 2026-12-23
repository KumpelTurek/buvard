/* Buvard · Belle-Rive: bütün dosyaların geçtiği kurgusal kasaba.
   x, y haritadaki yer (720 × 566). Kuzey yukarıda; nehir kasabayı ikiye böler, tek köprü Pont des Arts.
   Yer değiştirmeden önce dosyalardaki yön tariflerini kontrol et. */
const PLACES=[
{id:"gare",n:"Gare de Belle-Rive",tr:"Tren istasyonu",x:92,y:78,g:"gare",fr:"C'est ici que les voyageurs arrivent. Le café est juste à côté.",ftr:"Yolcular buraya gelir. Kafe hemen yanında."},
{id:"cafe",n:"Café des Lilas",tr:"Mahalle kafesi",x:92,y:222,g:"cafe",fr:"On y attend le train avec un café chaud.",ftr:"İnsanlar burada sıcak bir kahveyle treni bekler."},
{id:"pharmacie",n:"Pharmacie Centrale",tr:"Eczane",x:222,y:102,g:"croix",fr:"Elle est ouverte tous les jours, sauf le dimanche.",ftr:"Pazar hariç her gün açık."},
{id:"boulangerie",n:"Boulangerie Martin",tr:"Fırın",x:222,y:258,g:"pain",fr:"Le pain est prêt à 7 h. Toute la rue sent bon.",ftr:"Ekmek 7.00'de hazır. Bütün sokak güzel kokar."},
{id:"mairie",n:"Hôtel de Ville",tr:"Belediye binası",x:358,y:88,g:"mairie",fr:"C'est la mairie. Dans la salle des fêtes, il y a souvent des concerts.",ftr:"Belediye binası. Etkinlik salonunda sık sık konser olur."},
{id:"marche",n:"Place du Marché",tr:"Pazar meydanı",x:358,y:170,g:"place",fr:"Le mercredi et le samedi, tout le monde s'y retrouve.",ftr:"Çarşamba ve cumartesi herkes burada buluşur."},
{id:"marcel",n:"Chez Marcel",tr:"Restoran",x:358,y:270,g:"marcel",fr:"Le restaurant de Marcel, en face de l'Hôtel de Ville.",ftr:"Marcel'in restoranı, belediyenin karşısında."},
{id:"journal",n:"Le Petit Belle-Rive",tr:"Yerel gazete",x:492,y:102,g:"presse",fr:"Noé y écrit des articles. Le journal sort le samedi.",ftr:"Noé burada haber yazar. Gazete cumartesileri çıkar."},
{id:"cinema",n:"Cinéma Lumière",tr:"Sinema",x:492,y:258,g:"cine",fr:"Un petit cinéma avec une seule salle.",ftr:"Tek salonlu küçük bir sinema."},
{id:"musee",n:"Musée de Belle-Rive",tr:"Yerel müze",x:628,y:78,g:"musee",fr:"Huit salles, un jardin et beaucoup de petits secrets.",ftr:"Sekiz salon, bir bahçe ve bir sürü küçük sır."},
{id:"biblio",n:"Bibliothèque municipale",tr:"Belediye kütüphanesi",x:628,y:222,g:"livre",fr:"Elle est fermée le dimanche et le lundi.",ftr:"Pazar ve pazartesi kapalı."},
{id:"pont",n:"Pont des Arts",tr:"Nehrin üstündeki köprü",x:358,y:384,g:"pont",fr:"Le seul pont de la ville. On le traverse à pied.",ftr:"Kasabanın tek köprüsü. Yürüyerek geçilir."},
{id:"parc",n:"Parc des Tilleuls",tr:"Şehir parkı",x:190,y:506,g:"parc",fr:"De vieux arbres et des bancs au bord de l'eau.",ftr:"Yaşlı ağaçlar ve su kenarında banklar."},
{id:"residence",n:"Résidence du Pont",tr:"Apartman",x:468,y:512,g:"immeuble",fr:"Quatre étages. On y connaît presque tous ses voisins.",ftr:"Dört kat. Burada hemen hemen bütün komşular tanınır."},
{id:"univ",n:"Université de Belle-Rive",tr:"Üniversite",x:626,y:506,g:"univ",fr:"Léa et Inès y étudient.",ftr:"Léa ve Inès burada okuyor."}
];
/* q: tanışmadan önce görünen ipucu (yoksa mesleği)
   p: portre (saç, saç rengi, ten, ek) · her dosya kişileri "who" listesinden bulur */
const PEOPLE=[
{id:"lea",n:"Léa Morel",a:22,j:"étudiante",jt:"üniversite öğrencisi",at:"univ",fr:"Elle adore la photo. Elle est curieuse et un peu distraite.",tr:"Fotoğrafa bayılır. Meraklı, biraz da dalgındır.",rel:"Noé'nin arkadaşı",p:["long","#8a4b2a","#f3d3bd","cam"]},
{id:"noe",n:"Noé Dubois",a:23,j:"stagiaire au journal",jt:"gazetede stajyer",at:"journal",fr:"Il pose des questions à tout le monde. C'est son travail.",tr:"Herkese soru sorar. İşi bu.",rel:"Camille ve Léa'nın arkadaşı",p:["court","#3a2a22","#e9bf9f","pen"]},
{id:"camille",n:"Camille Bernard",a:31,j:"gardienne au musée",jt:"müze görevlisi",at:"musee",fr:"Elle est très organisée, mais elle perd quand même ses clés.",tr:"Çok düzenlidir ama yine de anahtarlarını kaybeder.",rel:"Küçük bir kızı var",p:["bun","#c98a3d","#f5dcc8",""]},
{id:"hugo",n:"Hugo Martin",a:28,j:"photographe",jt:"fotoğrafçı",at:"musee",fr:"Il est timide. Il parle mieux avec ses photos.",tr:"Çekingendir. Fotoğraflarıyla daha iyi konuşur.",rel:"Nora'nın arkadaşı, müzeye fotoğraf çeker",p:["curl","#22252e","#d9a47e","glass"]},
{id:"mathilde",n:"Mathilde Laurent",a:36,j:"restauratrice de tableaux",jt:"tablo restoratörü",at:"musee",fr:"Elle répare les vieux tableaux. Elle voit tous les détails.",tr:"Eski tabloları onarır. Her ayrıntıyı görür.",rel:"Camille'in iş arkadaşı",p:["carre","#5b3b2e","#f3d3bd","glass"]},
{id:"ines",n:"Inès Robert",a:24,j:"étudiante en danse",jt:"dans öğrencisi",at:"univ",fr:"Elle prend souvent le train avec ses chaussons dans son sac.",tr:"Çantasında bale ayakkabılarıyla sık sık trene biner.",rel:"Léa ile istasyonda tanıştı",p:["bun","#1f1a1c","#c98f6b",""]},
{id:"nora",n:"Nora Belkacem",a:26,j:"violoniste",jt:"kemancı",at:"mairie",fr:"Elle joue du violon depuis l'âge de six ans.",tr:"Altı yaşından beri keman çalar.",rel:"Samir ve Hugo'nun arkadaşı",p:["long","#2a1f1d","#d9a47e",""]},
{id:"samir",n:"Samir Benali",a:27,j:"infirmier",jt:"hemşire",at:"pharmacie",fr:"Il est toujours là quand ses amis ont besoin de lui.",tr:"Arkadaşlarının ona ihtiyacı olduğunda hep oradadır.",rel:"Nora'nın arkadaşı",p:["barbe","#2a2220","#cf9a74",""]},
{id:"lise",n:"Lise Fabre",a:29,j:"serveuse",jt:"garson",at:"cafe",fr:"Elle travaille au café et elle chante dans la chorale.",tr:"Kafede çalışır, koroda şarkı söyler.",rel:"Herkesin siparişini ezbere bilir",p:["carre","#c4552d","#f7e0d0",""]},
{id:"claire",n:"Claire Simon",a:34,j:"professeure de français",jt:"Fransızca öğretmeni",at:"univ",fr:"Elle habite au troisième étage de la Résidence du Pont.",tr:"Résidence du Pont'un üçüncü katında oturur.",rel:"Émile ve Karim'in komşusu",p:["long","#d8b26a","#f7e0d0","glass"]},
{id:"emile",n:"Émile Rousseau",a:67,j:"retraité des trains",jt:"emekli tren görevlisi",at:"residence",fr:"Il connaît toute l'histoire de Belle-Rive.",tr:"Belle-Rive'in bütün geçmişini bilir.",rel:"Claire'in komşusu",p:["chauve","#d9dbe2","#f0cdb4","mous"]},
{id:"karim",q:"kimsenin görmediği bir komşu",n:"Karim Diallo",a:25,j:"boulanger",jt:"fırıncı",at:"boulangerie",fr:"Il travaille la nuit et il dort l'après-midi.",tr:"Gece çalışır, öğleden sonra uyur.",rel:"Claire'in üst kat komşusu",p:["court","#15151a","#8a5a3c","toque"]},
{id:"sophie",n:"Sophie Garnier",a:41,j:"bibliothécaire",jt:"kütüphaneci",at:"biblio",fr:"Elle trouve toujours quelque chose dans les livres rendus.",tr:"Geri gelen kitapların arasında hep bir şey bulur.",rel:"Émile'e kitap ayırır",p:["carre","#6b6f7d","#f3d3bd","glass"]},
{id:"marcel",n:"Marcel Petit",a:52,j:"chef et patron",jt:"şef ve restoran sahibi",at:"marcel",fr:"Il parle fort, il rit beaucoup et il goûte tout.",tr:"Yüksek sesle konuşur, çok güler, her şeyin tadına bakar.",rel:"Jules'ün ustası",p:["court","#8d8f99","#f0c3a8","mous"]},
{id:"jules",n:"Jules Caron",a:19,j:"apprenti cuisinier",jt:"çırak aşçı",at:"marcel",fr:"Il apprend le métier chez Marcel. Il suit les recettes à la lettre.",tr:"Mesleği Marcel'in yanında öğreniyor. Tariflere harfi harfine uyar.",rel:"Marcel'in çırağı",p:["curl","#b5702f","#f7e0d0","toque"]}
];
/* birden çok dosyada geçenler: o dosyada ne yaptığı. Yalnızca çözülmüş dosyalarınki gösterilir */
const MEM={
noe:{cle:"Camille'e anahtarını sakince aratan arkadaş",sacs:"kafenin fotoğrafını gönderip kurdeleyi fark eden arkadaş",tableau:"saat değişikliğini gazeteye yazan stajyer"},
camille:{cle:"müzenin anahtarını kaybeden görevli",tableau:"kol saati bir saat ileride kalan görevli"},
hugo:{violon:"sürpriz yapmak için yalan söyleyen fotoğrafçı",tableau:"yassı kolili adamı gören fotoğrafçı"},
mathilde:{chef:"salı günkü tartı çok beğenen müşteri",tableau:"boş duvarı ilk gören restoratör"},
lise:{cle:"anahtarı masanın yanında bulan garson",sacs:"sarı kurdeleli çantayı hatırlayan garson",violon:"aradan sonra Nora'yı ağlarken bulan koro üyesi"},
claire:{voisin:"gece 3'te kapı sesi duyan komşu",demain:"Émile'in köprüde beklediği kişi"},
emile:{voisin:"öğle vakti “iyi geceler” duyan komşu",demain:"kitabın içine tarihsiz mesaj bırakan emekli",chef:"tuzlu tartın ilk kurbanı"}
};
