/* Buvard · Bölüm 3-6 düzeyinde belgeler ve alibi vakaları */
DOCS.push(
{id:"menu",kind:"affiche",title:"Menu du midi",sub:"Menü · fiyat, seçim, kurallar",
 s:[
 {c:"h",fr:"Le Petit Four",tr:"Le Petit Four"},
 {c:"b",fr:"Menu du midi · du mardi au vendredi",tr:"Öğle menüsü · salıdan cumaya"},
 {fr:"[Entrée|Başlangıç] + [plat|ana yemek] : 14 €",tr:"Başlangıç + ana yemek: 14 €"},
 {fr:"Plat + [dessert|tatlı] : 15 €",tr:"Ana yemek + tatlı: 15 €"},
 {fr:"Entrée + plat + dessert : 18 €",tr:"Başlangıç + ana yemek + tatlı: 18 €"},
 {c:"k",fr:"[Au choix|Seçenekler]",tr:"Seçenekler"},
 {fr:"[Soupe de courgettes|kabak çorbası] ou œuf [mayonnaise|mayonezli].",tr:"Kabak çorbası ya da mayonezli yumurta."},
 {fr:"Poisson du jour ou lentilles aux légumes [(plat végétarien)|(vejetaryen)].",tr:"Günün balığı ya da sebzeli mercimek (vejetaryen)."},
 {fr:"[Tarte aux pêches|şeftalili turta] ou [fromage|peynir] ([supplément|ek ücret] 2 €).",tr:"Şeftalili turta ya da peynir (2 € ek ücret)."},
 {c:"s",fr:"Le menu n'est [servi|servis edilir] que [jusqu'à|-e kadar] 14 h. [Pain et carafe d'eau|Ekmek ve sürahi su] [compris|dahil].",tr:"Menü yalnızca saat 14'e kadar servis edilir. Ekmek ve sürahi su dahildir."}
 ],
 q:[
 DQ("Vous prenez une entrée, un plat et le fromage. Combien payez-vous ?","20 €|18 €|16 €|14 €","18 € + peynir için 2 € ek ücret."),
 DQ("Vous ne mangez ni viande ni poisson. Quel plat choisissez-vous ?","Les lentilles|Le poisson du jour|La tarte|L'œuf mayonnaise","Ana yemeklerden vejetaryen olanı."),
 DQ("À quel moment ne peut-on pas avoir ce menu ?","Le lundi à midi|Le mardi à 13 h|Le jeudi à 12 h|Le vendredi à 13 h 30","« du mardi au vendredi »: pazartesi yok."),
 DQ("Faut-il payer l'eau en carafe ?","Non, elle est comprise|Oui, 2 €|Oui, sauf le mardi|On ne sait pas","« Pain et carafe d'eau compris ».")
 ]},
{id:"piscine",kind:"annonce",title:"Règlement de la piscine",sub:"Yönetmelik · zorunlu, yasak, izinli",
 s:[
 {c:"h",fr:"Piscine [municipale|belediyeye ait] : [le règlement|kurallar]",tr:"Belediye havuzu: kurallar"},
 {fr:"[La douche|Duş] est [obligatoire|zorunlu] avant d'entrer dans l'eau.",tr:"Suya girmeden önce duş zorunludur."},
 {fr:"[Le bonnet|Bone] est obligatoire pour [tous|herkes]. [Les lunettes|Gözlük] sont [conseillées|tavsiye edilir].",tr:"Bone herkes için zorunludur. Gözlük tavsiye edilir."},
 {fr:"Il est interdit de courir, de [plonger|dalmak, atlamak] dans le petit [bassin|havuz] et de manger au bord de l'eau.",tr:"Koşmak, küçük havuza atlamak ve su kenarında yemek yemek yasaktır."},
 {fr:"Les enfants [de moins de huit ans|sekiz yaşından küçük] doivent être [accompagnés|refakat edilmiş] d'un adulte [en maillot|mayolu].",tr:"Sekiz yaşından küçük çocukların yanında mayolu bir yetişkin olmalıdır."},
 {fr:"Vous avez le droit d'[apporter|getirmek] [une bouteille d'eau|su şişesi] [en plastique|plastik], mais pas de verre.",tr:"Plastik su şişesi getirebilirsiniz ama cam yasak."},
 {c:"s",fr:"[La caisse|Gişe] ferme une heure avant la piscine. Le dimanche, la piscine ferme à 18 h.",tr:"Gişe, havuzdan bir saat önce kapanır. Pazar günleri havuz 18.00'de kapanır."}
 ],
 q:[
 DQ("Qu'est-ce qui n'est pas obligatoire ?","Les lunettes|Le bonnet|La douche|Un adulte pour un enfant de six ans","« conseillées » = tavsiye edilir, zorunlu değil."),
 DQ("Un enfant de sept ans vient seul. Peut-il entrer ?","Non, il faut un adulte avec lui|Oui, avec un bonnet|Oui, le dimanche|Oui, dans le petit bassin","« moins de huit ans … accompagnés d'un adulte »."),
 DQ("Dimanche, jusqu'à quelle heure peut-on acheter un billet ?","17 h|18 h|19 h|16 h","Havuz 18.00'de kapanıyor, gişe bir saat önce."),
 DQ("Que peut-on apporter au bord de l'eau ?","Une bouteille en plastique|Un sandwich|Un verre|Une glace","« une bouteille d'eau en plastique, mais pas de verre »; yemek yasak.")
 ]},
{id:"notice",kind:"meteo",title:"Notice d'un sirop",sub:"Prospektüs · doz, uyarı (uydurma ilaç)",
 s:[
 {c:"h",fr:"Toussil, sirop pour [la toux|öksürük]",tr:"Toussil, öksürük şurubu"},
 {c:"s",fr:"[Médicament imaginaire|Hayalî ilaç], pour lire seulement.",tr:"Hayalî ilaç, sadece okuma için."},
 {c:"k",fr:"[Comment le prendre ?|Nasıl kullanılır?]",tr:"Nasıl kullanılır?"},
 {fr:"[Adultes|yetişkinler] : une [cuillère à soupe|yemek kaşığı], trois fois [par jour|günde], après les repas.",tr:"Yetişkinler: yemeklerden sonra günde üç kez bir yemek kaşığı."},
 {fr:"[Agitez|Çalkalayın] [la bouteille|şişe] avant chaque [utilisation|kullanım].",tr:"Her kullanımdan önce şişeyi çalkalayın."},
 {c:"k",fr:"[Attention|Dikkat]",tr:"Dikkat"},
 {fr:"Ce sirop [peut donner sommeil|uyku yapabilir] : ne [conduisez|araba kullanın] pas après l'avoir pris.",tr:"Bu şurup uyku yapabilir: aldıktan sonra araba kullanmayın."},
 {fr:"[Ne donnez pas|vermeyin] ce sirop à un enfant [sans l'avis d'|görüşü olmadan] un médecin.",tr:"Bu şurubu doktora danışmadan çocuklara vermeyin."},
 {fr:"Si la toux [dure|sürerse] plus de cinq jours, il faut que vous [consultiez|danışasınız] un médecin.",tr:"Öksürük beş günden fazla sürerse doktora görünmeniz gerekir."},
 {c:"s",fr:"[À conserver|Saklanmalı] au frais, [une fois ouvert|açıldıktan sonra].",tr:"Açıldıktan sonra serin yerde saklanmalıdır."}
 ],
 q:[
 DQ("Quand faut-il prendre ce sirop ?","Après les repas|Avant de conduire|Seulement le soir|Avant les repas","« trois fois par jour, après les repas »."),
 DQ("Que faut-il faire avant chaque utilisation ?","Agiter la bouteille|Manger une cuillère de miel|Appeler un médecin|Chauffer le sirop","« Agitez la bouteille »."),
 DQ("Pourquoi ne faut-il pas conduire ?","On peut avoir sommeil|On peut avoir de la fièvre|On tousse trop|C'est interdit aux adultes","« peut donner sommeil »."),
 DQ("Vous toussez depuis une semaine. Que dit la notice ?","Allez voir un médecin|Prenez plus de sirop|Arrêtez de manger|Attendez cinq jours de plus","Beş günden fazla → doktora danışın.")
 ]},
{id:"mail",kind:"annonce",title:"Un problème de commande",sub:"E-posta · şikâyet, istek, futur",
 s:[
 {c:"b",fr:"[Objet|Konu] : ma [commande|sipariş] n° 4471",tr:"Konu: 4471 numaralı siparişim"},
 {fr:"Bonjour,",tr:"Merhaba,"},
 {fr:"Le 3 mai, [j'ai commandé|sipariş ettim] sur votre site une lampe verte et deux chaises.",tr:"3 Mayıs'ta sitenizden yeşil bir lamba ve iki sandalye sipariş ettim."},
 {fr:"Hier, [j'ai enfin reçu|nihayet aldım] [un colis|bir koli], mais il n'y avait que les chaises.",tr:"Dün nihayet bir koli aldım ama içinde sadece sandalyeler vardı."},
 {fr:"[De plus|Üstelik], une des deux est [abîmée|hasarlı] : [vous trouverez|bulacaksınız] une photo [en pièce jointe|ekte].",tr:"Üstelik ikisinden biri hasarlı: ekte bir fotoğraf bulacaksınız."},
 {fr:"Je voudrais que vous m'[envoyiez|göndermenizi] la lampe et que vous [remplaciez|değiştirmenizi] la chaise.",tr:"Lambayı göndermenizi ve sandalyeyi değiştirmenizi rica ediyorum."},
 {fr:"Si ce n'est pas possible [avant la fin du mois|ay sonundan önce], [je demanderai|isteyeceğim] [un remboursement|para iadesi].",tr:"Ay sonundan önce mümkün olmazsa para iadesi isteyeceğim."},
 {fr:"[Cordialement|Saygılarımla], Sibel Aydın",tr:"Saygılarımla, Sibel Aydın"}
 ],
 q:[
 DQ("Qu'est-ce qui manque dans le colis ?","La lampe|Une chaise|Les deux chaises|La photo","« il n'y avait que les chaises »: lamba yok."),
 DQ("Pourquoi Sibel envoie-t-elle une photo ?","Pour montrer la chaise abîmée|Pour choisir une couleur|Pour vendre sa lampe|Pour prouver son adresse","« une des deux est abîmée : … une photo »."),
 DQ("Que veut-elle d'abord ?","La lampe et une autre chaise|Son argent|Trois chaises|Une réduction","« que vous m'envoyiez la lampe et que vous remplaciez la chaise »."),
 DQ("Quand demandera-t-elle un remboursement ?","S'il n'y a pas de solution ce mois-ci|Tout de suite|Le 3 mai|Si la lampe est verte","« Si ce n'est pas possible avant la fin du mois ».")
 ]}
);
CASES.push(
{id:"ascenseur",lv:1,proof:0,title:"Le colis du troisième étage",sub:"ne … que: sadece ne zaman?",
 intro:[
 {fr:"Vendredi, [vers|-e doğru] 22 h, un colis [a disparu|kayboldu] devant la porte de madame Aksoy, [au troisième étage|üçüncü katta].",tr:"Cuma günü saat 22'ye doğru, üçüncü katta Bayan Aksoy'un kapısının önünden bir koli kayboldu."},
 {fr:"[Trois voisins|Üç komşu] [étaient dans l'immeuble|binadaydı].",tr:"Binada üç komşu vardı."}],
 facts:[
 {fr:"L'ascenseur ne marche que [de 8 h à 20 h|8'den 20'ye].",tr:"Asansör yalnızca 8.00–20.00 arası çalışıyor."},
 {fr:"[La lumière de l'escalier|Merdiven ışığı] est en panne [depuis jeudi|perşembeden beri].",tr:"Merdiven ışığı perşembeden beri bozuk."}],
 sus:[
 {n:"M. Colin",s:[
  {fr:"[Je suis rentré|döndüm] à 21 h 45, [à pied|yürüyerek], par l'escalier.",tr:"21.45'te merdivenden yürüyerek döndüm."},
  {fr:"Je n'ai rien vu : [il faisait noir|karanlıktı].",tr:"Hiçbir şey görmedim: karanlıktı."}]},
 {n:"Élodie",liar:1,key:1,s:[
  {fr:"[J'habite|oturuyorum] [au cinquième|beşinci katta]. Vendredi soir, je suis allée [chercher du pain|ekmek almaya].",tr:"Beşinci katta oturuyorum. Cuma akşamı ekmek almaya gittim."},
  {fr:"À 22 h, [je suis remontée|yukarı çıktım] [directement|doğrudan] chez moi par l'ascenseur.",tr:"22.00'de asansörle doğrudan evime çıktım."},
  {fr:"Je [ne me suis pas arrêtée|durmadım] au troisième.",tr:"Üçüncü katta durmadım."}]},
 {n:"Bastien",s:[
  {fr:"[J'ai pris|Bindim] l'ascenseur [avant le dîner|akşam yemeğinden önce], à 19 h.",tr:"Akşam yemeğinden önce, 19.00'da asansöre bindim."},
  {fr:"Après, [je ne suis plus sorti|artık dışarı çıkmadım].",tr:"Sonra bir daha dışarı çıkmadım."}]}],
 why:"Asansör <em>ne marche que de 8 h à 20 h</em>: yalnızca saat 20'ye kadar çalışıyor. Élodie ise 22.00'de asansöre bindiğini söylüyor. Bastien de asansörden söz ediyor ama 19.00'da, yani mümkün."},
{id:"chocolat",lv:2,proof:1,title:"Le chocolat en haut de l'armoire",sub:"depuis ve en üstünlük",
 intro:[
 {fr:"Lundi, papa [a caché|sakladı] [une boîte de chocolats|bir kutu çikolata] [en haut de|-in üstüne] la grande armoire de la cuisine.",tr:"Pazartesi baba, mutfaktaki büyük dolabın üstüne bir kutu çikolata sakladı."},
 {fr:"Mercredi matin, [la boîte était vide|kutu boştu].",tr:"Çarşamba sabahı kutu boştu."}],
 facts:[
 {fr:"Paul est [le plus grand|en uzun] de la famille. Il est [le seul|tek kişi] qui peut toucher la boîte [sans monter sur|üstüne çıkmadan] quelque chose.",tr:"Paul ailenin en uzunu. Bir şeyin üstüne çıkmadan kutuya uzanabilen tek kişi o."},
 {fr:"La seule chaise de la cuisine est [cassée|kırık] depuis dimanche : [personne ne peut|kimse … -emez] l'utiliser.",tr:"Mutfaktaki tek sandalye pazardan beri kırık: kimse kullanamıyor."}],
 sus:[
 {n:"Paul",s:[
  {fr:"C'est vrai, je suis le plus grand. Mais mardi, [je suis rentré|döndüm] [après minuit|gece yarısından sonra] et je [me suis couché|yattım] [tout de suite|hemen].",tr:"Doğru, en uzun benim. Ama salı günü gece yarısından sonra döndüm ve hemen yattım."},
  {fr:"Je préfère [les gâteaux salés|tuzlu kurabiyeler].",tr:"Ben tuzlu kurabiyeleri tercih ederim."}]},
 {n:"Rose",liar:1,key:0,s:[
  {fr:"Mardi soir, j'ai lu dans la cuisine, [assise|oturarak] sur la chaise, [jusqu'à|-e kadar] 23 h.",tr:"Salı akşamı mutfakta sandalyede oturup 23.00'e kadar kitap okudum."},
  {fr:"Je n'ai vu personne près de l'armoire.",tr:"Dolabın yanında kimseyi görmedim."}]},
 {n:"Malik",s:[
  {fr:"Je suis [plus petit que|-den daha kısa] Rose : [même avec|… ile bile] une chaise, je ne touche pas la boîte.",tr:"Rose'dan daha kısayım: sandalyeyle bile kutuya uzanamam."},
  {fr:"Mardi, je [n'ai mangé qu'|sadece … yedim] une pomme.",tr:"Salı günü sadece bir elma yedim."}]}],
 why:"Tek sandalye <em>depuis dimanche</em> kırık, kimse kullanamıyor. Rose ise salı akşamı o sandalyede oturduğunu söylüyor. Paul'ün en uzun olması onu şüpheli yapar ama ifadesi hiçbir bilinenle çelişmiyor. Rose mutfakta ne yaptığını saklıyor."},
{id:"malade",lv:2,proof:1,title:"Qui n'est pas malade ?",sub:"Günleri say: hier, avant-hier",
 intro:[
 {fr:"[Aujourd'hui|Bugün], c'est jeudi, et trois employés [sont absents|yok] : ils disent tous qu'ils sont malades.",tr:"Bugün perşembe ve üç çalışan yok: hepsi hasta olduğunu söylüyor."},
 {fr:"[La directrice|müdür (kadın)] [est sûre|emin] que [l'un d'eux|içlerinden biri] est [à la plage|plajda].",tr:"Müdür, içlerinden birinin plajda olduğundan emin."}],
 facts:[
 {fr:"Il n'y a qu'un médecin [dans le village|köyde] : le docteur Blanc.",tr:"Köyde tek bir doktor var: Doktor Blanc."},
 {fr:"Son cabinet est fermé [le mercredi|çarşambaları], et le docteur ne fait [jamais|asla] de [visites à domicile|ev ziyareti].",tr:"Muayenehanesi çarşambaları kapalı ve doktor asla ev ziyareti yapmıyor."}],
 sus:[
 {n:"Mme Girard",s:[
  {fr:"[J'ai de la fièvre|Ateşim var] depuis mardi. Avant-hier, le docteur Blanc m'a donné [des comprimés|tablet].",tr:"Salıdan beri ateşim var. Önceki gün Doktor Blanc bana tablet verdi."},
  {fr:"Il faut [que je dorme|uyumam].",tr:"Uyumam gerek."}]},
 {n:"Yann",liar:1,key:1,s:[
  {fr:"J'ai très mal à la gorge et [je n'ai presque plus de voix|neredeyse hiç sesim kalmadı].",tr:"Boğazım çok ağrıyor ve neredeyse hiç sesim kalmadı."},
  {fr:"Hier, le docteur Blanc m'a dit : « Il faut que vous [restiez|kalmanız] au lit. »",tr:"Dün Doktor Blanc bana “Yatakta kalmanız gerekiyor” dedi."}]},
 {n:"Sofia",s:[
  {fr:"[Je me suis blessée|Yaralandım] au pied hier soir, dans l'escalier.",tr:"Dün akşam merdivende ayağımı incittim."},
  {fr:"[J'irai|gideceğim] chez le docteur [cet après-midi|bugün öğleden sonra].",tr:"Bugün öğleden sonra doktora gideceğim."}]}],
 why:"Bugün perşembe, yani <em>hier</em> çarşambaydı. Muayenehane çarşambaları kapalı ve doktor eve gitmiyor: Yann dün doktorla görüşmüş olamaz. Mme Girard <em>avant-hier</em> diyor, yani salı: o gün açık."}
);
CASES.forEach(c=>{if(c.s)return;c.s=[];[c.intro,c.facts].concat(c.sus.map(x=>x.s)).forEach(a=>a.forEach(x=>{x.i=c.s.length;c.s.push(x);}));});
