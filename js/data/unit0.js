/* Buvard · Giriş verisi: hiç Fransızca bilmeyenler için ilk kelimeler, ilk dersler, üç kolay metin.
   Vize ve final provasına girmez, Bölüm 1 ve sonrasında çalışanın alıştırmalarına karışmaz. */
const CATS0=["Selamlaşma","Kendini tanıtma","Aile ve insanlar","Günler ve zaman","Eşyalar ve yerler","Temel fiiller","Temel sıfatlar","Soru kelimeleri ve bağlaçlar"];
const VOCAB0=[
["bonjour","merhaba, günaydın","Bonjour, madame !","Merhaba hanımefendi!",0],
["bonsoir","iyi akşamlar","Bonsoir, Léa !","İyi akşamlar Léa!",0],
["salut","selam","Salut, tu viens ?","Selam, geliyor musun?",0],
["Ça va ?","nasılsın?","Ça va ? Oui, et toi ?","Nasılsın? İyiyim, ya sen?",0],
["merci","teşekkürler","Merci beaucoup !","Çok teşekkürler!",0],
["de rien","rica ederim","De rien, c'est normal.","Rica ederim, lafı olmaz.",0],
["s'il vous plaît","lütfen","Un café, s'il vous plaît.","Bir kahve lütfen.",0],
["pardon","pardon, özür dilerim","Pardon, où est la gare ?","Pardon, gar nerede?",0],
["oui","evet","Oui, je comprends.","Evet, anlıyorum.",0],
["non","hayır","Non, je ne sais pas.","Hayır, bilmiyorum.",0],
["d'accord","tamam","D'accord, à demain.","Tamam, yarın görüşürüz.",0],
["madame","hanımefendi","Bonjour, madame Martin.","Merhaba Martin Hanım.",0],
["monsieur","beyefendi","Merci, monsieur.","Teşekkürler beyefendi.",0],
["au revoir","hoşça kal, güle güle","Au revoir et merci !","Hoşça kalın, teşekkürler!",0],
["à bientôt","yakında görüşürüz","Je pars, à bientôt !","Ben gidiyorum, yakında görüşürüz!",0],

["je m'appelle","benim adım","Bonjour, je m'appelle Deniz.","Merhaba, benim adım Deniz.",1],
["un prénom","ad","Quel est ton prénom ?","Adın ne?",1],
["un nom","soyadı, isim","Quel est votre nom ?","Soyadınız ne?",1],
["avoir … ans","… yaşında olmak","J'ai vingt ans.","Yirmi yaşındayım.",1],
["un pays","ülke","La Turquie est un grand pays.","Türkiye büyük bir ülke.",1],
["une ville","şehir","Lyon est une grande ville.","Lyon büyük bir şehir.",1],
["la Turquie","Türkiye","J'habite en Turquie.","Türkiye'de yaşıyorum.",1],
["la France","Fransa","Paris est en France.","Paris Fransa'da.",1],
["turc / turque","Türk, Türkçe","Mon mari est turc.","Kocam Türk.",1],
["français / française","Fransız, Fransızca","Claire est française.","Claire Fransız.",1],
["une langue","dil","Elle parle trois langues.","Üç dil konuşuyor.",1],
["un étudiant / une étudiante","üniversite öğrencisi","Je suis étudiant à Izmir.","İzmir'de üniversite öğrencisiyim.",1],
["un travail","iş","J'aime mon travail.","İşimi seviyorum.",1],

["un homme","adam, erkek","Cet homme est grand.","Bu adam uzun boylu.",2],
["une femme","kadın, eş","Cette femme est médecin.","Bu kadın doktor.",2],
["un garçon","erkek çocuk","Le garçon a dix ans.","Oğlan on yaşında.",2],
["une fille","kız, kız çocuk","Ils ont une fille.","Bir kızları var.",2],
["un enfant","çocuk","Un enfant joue dans la rue.","Sokakta bir çocuk oynuyor.",2],
["le père","baba","Mon père travaille ici.","Babam burada çalışıyor.",2],
["la mère","anne","Ma mère parle français.","Annem Fransızca konuşuyor.",2],
["les parents (m.)","anne baba","Mes parents habitent à Ankara.","Annemle babam Ankara'da oturuyor.",2],
["un frère","erkek kardeş","J'ai un petit frère.","Küçük bir erkek kardeşim var.",2],
["une sœur","kız kardeş","Ma sœur a quinze ans.","Kız kardeşim on beş yaşında.",2],
["un fils","oğul","Leur fils a cinq ans.","Oğulları beş yaşında.",2],
["un mari","koca","Son mari est très gentil.","Kocası çok kibar.",2],
["un ami / une amie","arkadaş","C'est une amie de Léa.","O, Léa'nın bir arkadaşı.",2],
["les gens (m.)","insanlar","Les gens sont sympas ici.","Buradaki insanlar cana yakın.",2],

["lundi","pazartesi","Je travaille le lundi.","Pazartesileri çalışıyorum.",3],
["mardi","salı","Aujourd'hui, on est mardi.","Bugün günlerden salı.",3],
["mercredi","çarşamba","Le mercredi, elle va à la piscine.","Çarşambaları yüzmeye gidiyor.",3],
["jeudi","perşembe","Le cours est jeudi soir.","Ders perşembe akşamı.",3],
["vendredi","cuma","Vendredi, je vais au cinéma.","Cuma günü sinemaya gidiyorum.",3],
["samedi","cumartesi","Samedi, il y a un marché.","Cumartesi günü pazar var.",3],
["dimanche","pazar","Le dimanche, je dors beaucoup.","Pazarları çok uyurum.",3],
["aujourd'hui","bugün","Aujourd'hui, il fait chaud.","Bugün hava sıcak.",3],
["hier","dün","Hier, c'était lundi.","Dün pazartesiydi.",3],
["maintenant","şimdi","Je pars maintenant.","Şimdi çıkıyorum.",3],
["le matin","sabah","Le matin, je bois un café.","Sabahları bir kahve içerim.",3],
["le soir","akşam","Le soir, je lis un peu.","Akşamları biraz kitap okurum.",3],
["une heure","saat","Il est une heure.","Saat bir.",3],
["une semaine","hafta","Une semaine a sept jours.","Bir haftada yedi gün vardır.",3],
["un mois","ay","Un mois, c'est long.","Bir ay uzun bir süre.",3],
["une année","yıl","Bonne année à tous !","Herkese mutlu yıllar!",3],

["un livre","kitap","Je lis un livre.","Bir kitap okuyorum.",4],
["un stylo","kalem","Tu as un stylo ?","Kalemin var mı?",4],
["un cahier","defter","Mon cahier est bleu.","Defterim mavi.",4],
["un sac","çanta","Mon sac est lourd.","Çantam ağır.",4],
["une clé","anahtar","Où est ma clé ?","Anahtarım nerede?",4],
["un téléphone","telefon","Ton téléphone est sur la table.","Telefonun masanın üstünde.",4],
["une voiture","araba","La voiture est rouge.","Araba kırmızı.",4],
["l'eau (f.)","su","Je voudrais de l'eau.","Su istiyorum.",4],
["le pain","ekmek","Le pain est encore chaud.","Ekmek hâlâ sıcak.",4],
["un café","kahve, kafe","On prend un café ?","Bir kahve içelim mi?",4],
["le lait","süt","Il boit du lait le matin.","Sabahları süt içiyor.",4],
["le fromage","peynir","Il aime beaucoup le fromage.","Peyniri çok sever.",4],
["l'argent (m.)","para","Je n'ai pas d'argent.","Param yok.",4],
["une école","okul","L'école est près d'ici.","Okul buraya yakın.",4],
["une gare","gar, tren istasyonu","La gare est loin d'ici.","Gar buraya uzak.",4],
["un magasin","mağaza, dükkân","Le magasin ouvre à dix heures.","Mağaza saat onda açılıyor.",4],

["être","olmak","Je suis en retard.","Geç kaldım.",5],
["avoir","sahip olmak","J'ai deux sœurs.","İki kız kardeşim var.",5],
["aller","gitmek","Je vais à l'école.","Okula gidiyorum.",5],
["venir","gelmek","Tu viens avec nous ?","Bizimle geliyor musun?",5],
["faire","yapmak","Qu'est-ce que tu fais ?","Ne yapıyorsun?",5],
["parler","konuşmak","Je parle un peu français.","Biraz Fransızca konuşuyorum.",5],
["habiter","oturmak, yaşamak","Nous habitons à Izmir.","İzmir'de oturuyoruz.",5],
["travailler","çalışmak","Elle travaille dans un hôpital.","Bir hastanede çalışıyor.",5],
["aimer","sevmek","J'aime la musique.","Müziği severim.",5],
["manger","yemek yemek","On mange à midi.","Öğlen yemek yiyoruz.",5],
["boire","içmek","Tu veux boire un thé ?","Çay içmek ister misin?",5],
["lire","okumak","J'aime lire le soir.","Akşamları okumayı severim.",5],
["écrire","yazmak","Elle écrit une lettre.","Bir mektup yazıyor.",5],
["comprendre","anlamak","Je ne comprends pas.","Anlamıyorum.",5],
["savoir","bilmek","Je ne sais pas nager.","Yüzmeyi bilmiyorum.",5],
["pouvoir","-ebilmek","Je peux entrer ?","Girebilir miyim?",5],
["vouloir","istemek","Tu veux un thé ?","Çay ister misin?",5],
["acheter","satın almak","J'achète du pain.","Ekmek alıyorum.",5],
["regarder","bakmak, izlemek","Ils regardent un film.","Film izliyorlar.",5],
["écouter","dinlemek","J'écoute la radio.","Radyo dinliyorum.",5],

["grand / grande","büyük, uzun boylu","Mon frère est très grand.","Erkek kardeşim çok uzun boylu.",6],
["petit / petite","küçük, kısa boylu","J'ai une petite chambre.","Küçük bir odam var.",6],
["bon / bonne","iyi, lezzetli","Ce gâteau est très bon.","Bu pasta çok lezzetli.",6],
["beau / belle","güzel, yakışıklı","Quelle belle maison !","Ne güzel ev!",6],
["nouveau / nouvelle","yeni","J'ai un nouveau téléphone.","Yeni bir telefonum var.",6],
["jeune","genç","Notre médecin est jeune.","Doktorumuz genç.",6],
["vieux / vieille","yaşlı, eski","C'est un vieux film.","Bu eski bir film.",6],
["content / contente","memnun, mutlu","Je suis content de te voir.","Seni gördüğüme sevindim.",6],
["facile","kolay","Cet exercice est facile.","Bu alıştırma kolay.",6],
["difficile","zor","Ce n'est pas difficile.","Bu zor değil.",6],
["chaud / chaude","sıcak","Attention, c'est chaud !","Dikkat, sıcak!",6],
["froid / froide","soğuk","L'eau est froide.","Su soğuk.",6],

["qui ?","kim?","Qui est-ce ?","Kim o?",7],
["quoi ?","ne?","C'est quoi ?","Bu ne?",7],
["où ?","nerede? nereye?","Où habites-tu ?","Nerede oturuyorsun?",7],
["quand ?","ne zaman?","Quand est-ce que tu pars ?","Ne zaman gidiyorsun?",7],
["comment ?","nasıl?","Comment tu t'appelles ?","Adın ne?",7],
["pourquoi ?","neden?","Pourquoi tu ris ?","Neden gülüyorsun?",7],
["combien ?","ne kadar? kaç?","C'est combien ?","Ne kadar?",7],
["avec","ile, birlikte","Je viens avec toi.","Seninle geliyorum.",7],
["sans","-siz, olmadan","Un café sans sucre.","Şekersiz bir kahve.",7],
["dans","içinde","La clé est dans le sac.","Anahtar çantanın içinde.",7],
["sur","üstünde","Le livre est sur la table.","Kitap masanın üstünde.",7],
["sous","altında","Le chat est sous la chaise.","Kedi sandalyenin altında.",7],
["mais","ama","C'est petit, mais joli.","Küçük ama hoş.",7],
["très","çok","Elle est très contente.","Çok memnun.",7],
["aussi","de, da","Moi aussi, j'aime le café.","Ben de kahve severim.",7],
["beaucoup","çok","Il travaille beaucoup.","Çok çalışıyor.",7]
].map(a=>({fr:a[0],tr:a[1],ex:a[2],exTr:a[3],cat:a[4]}));

const GRAMMAR0=[
{id:"etre",tt:"Ben öğrenciyim",title:"être",sub:"Kim olduğunu, nereli olduğunu ve nasıl biri olduğunu söylemek.",
 html:`<p>Türkçede “yorgunum” derken olmak fiilini eke gizleriz. Fransızcada ayrı bir kelimedir ve hiç düşmez: <em>Je <b>suis</b> fatigué.</em></p>
 <div class="tw"><table><tr><th>Kişi</th><th>être</th><th>Türkçesi</th></tr>
 <tr><td>ben</td><td class="fr">je <b>suis</b></td><td>-im</td></tr>
 <tr><td>sen</td><td class="fr">tu <b>es</b></td><td>-sin</td></tr>
 <tr><td>o</td><td class="fr">il / elle <b>est</b></td><td>-dir</td></tr>
 <tr><td>biz</td><td class="fr">nous <b>sommes</b></td><td>-iz</td></tr>
 <tr><td>siz</td><td class="fr">vous <b>êtes</b></td><td>-siniz</td></tr>
 <tr><td>onlar</td><td class="fr">ils / elles <b>sont</b></td><td>-dirler</td></tr></table></div>
 <h3>Ne için kullanılır?</h3>
 <ul><li>Meslek ve kimlik: <em>Je <b>suis</b> étudiant.</em> Meslekten önce <em>un, une</em> gelmez.</li>
 <li>Nereli: <em>Elle <b>est</b> turque.</em> Kadınsa kelimenin sonuna çoğu zaman <em>-e</em> eklenir.</li>
 <li>Nasıl, nerede: <em>Nous <b>sommes</b> contents.</em> <em>Ils <b>sont</b> à Paris.</em></li></ul>
 <h3>tu mu, vous mu?</h3>
 <p><em>tu</em> arkadaş, aile ve çocuk için. <em>vous</em> hem “siz” hem de birden çok kişi. Tanımadığın birine <em>vous</em> de.</p>
 <p class="tip"><b>Dikkat:</b> <em>il</em> erkek, <em>elle</em> kadın içindir ama eşyalar da ikiye ayrılır: <em>La clé ? Elle <b>est</b> ici.</em></p>`,
 ex:[
 {t:"m",q:"Je ___ turc.",o:["suis","es","est"],a:0,e:"je ile suis gelir."},
 {t:"m",q:"Vous ___ français ?",o:["êtes","es","sont"],a:0,e:"vous ile êtes gelir."},
 {t:"m",q:"Léa et Noé ___ à Paris.",o:["sont","est","sommes"],a:0,e:"İki kişi, yani onlar: sont."},
 {t:"m",q:"Nous ___ étudiants.",o:["sommes","sont","êtes"],a:0,e:"nous ile sommes gelir."},
 {t:"m",q:"Camille ___ fatiguée.",o:["est","es","a"],a:0,e:"Nasıl olduğunu être söyler: elle est fatiguée."},
 {t:"w",q:"Tamamla: Tu ___ en retard.",a:["es"],e:"tu ile es gelir."},
 {t:"w",q:"Fransızca yaz: Ben öğrenciyim. (erkek)",a:["Je suis étudiant."],e:"Meslekten önce un gelmez."},
 {t:"m",q:"Hangisi doğru: O (kadın) doktor.",o:["Elle est médecin.","Elle est une médecin.","Elle a médecin."],a:0,e:"Meslek être ile ve tanımlıksız söylenir."}]},
{id:"avoir",tt:"Kardeşim var",title:"avoir",sub:"Yaşını ve nelere sahip olduğunu söylemek.",
 html:`<p>Türkçede “kardeşim var” deriz. Fransızcada “bir kardeşe sahibim” denir: <em>J'<b>ai</b> un frère.</em></p>
 <div class="tw"><table><tr><th>Kişi</th><th>avoir</th><th>Örnek</th></tr>
 <tr><td>ben</td><td class="fr">j'<b>ai</b></td><td class="fr">j'ai un chat</td></tr>
 <tr><td>sen</td><td class="fr">tu <b>as</b></td><td class="fr">tu as un stylo</td></tr>
 <tr><td>o</td><td class="fr">il / elle <b>a</b></td><td class="fr">elle a une sœur</td></tr>
 <tr><td>biz</td><td class="fr">nous <b>avons</b></td><td class="fr">nous avons le temps</td></tr>
 <tr><td>siz</td><td class="fr">vous <b>avez</b></td><td class="fr">vous avez une chambre</td></tr>
 <tr><td>onlar</td><td class="fr">ils / elles <b>ont</b></td><td class="fr">ils ont deux enfants</td></tr></table></div>
 <h3>Türkçeden farklı olanlar</h3>
 <ul><li>Yaş: <em>J'<b>ai</b> vingt ans.</em> <em>Je suis vingt ans</em> olmaz.</li>
 <li>Acıktım, susadım, üşüyorum: <em>J'<b>ai</b> faim.</em> <em>J'<b>ai</b> soif.</em> <em>J'<b>ai</b> froid.</em></li></ul>
 <h3>Bir yerde bir şey var</h3>
 <p><em>il y <b>a</b></em> hiç değişmez: <em>Il y <b>a</b> un chat.</em> <em>Il y <b>a</b> deux chats.</em></p>
 <p class="tip"><b>Karıştırma:</b> <em>ils <b>ont</b></em> (var) “ilzõ”, <em>ils <b>sont</b></em> (-dirler) “ilsõ” okunur.</p>`,
 ex:[
 {t:"m",q:"J'___ une sœur.",o:["ai","as","a"],a:0,e:"j' ile ai gelir."},
 {t:"m",q:"Elle ___ trente ans.",o:["a","est","as"],a:0,e:"Yaş avoir ile söylenir: elle a trente ans."},
 {t:"m",q:"Nous ___ deux enfants.",o:["avons","avez","sommes"],a:0,e:"nous ile avons gelir."},
 {t:"m",q:"Ils ___ une voiture.",o:["ont","sont","a"],a:0,e:"Arabaları var: ils ont."},
 {t:"m",q:"___ trois chambres dans la maison.",o:["Il y a","Il est","Il a y"],a:0,e:"Bir yerde bir şeyin bulunması: il y a."},
 {t:"m",q:"J'ai ___ ! On mange ?",o:["faim","froid","soif"],a:0,e:"Yemekten söz ediyor: acıktım, j'ai faim."},
 {t:"w",q:"Tamamla: Vous ___ un stylo ?",a:["avez"],e:"vous ile avez gelir."},
 {t:"w",q:"Fransızca yaz: On sekiz yaşındayım.",a:["J'ai dix-huit ans.","J'ai 18 ans."],e:"Yaş avoir ile: j'ai … ans."}]},
{id:"art",tt:"Eril mi, dişil mi?",title:"un, une, le, la, les",sub:"Her ismin bir cinsiyeti vardır, önündeki kelime ona göre değişir.",
 html:`<p>Fransızcada her isim ya eril ya dişildir. Masa dişil, kitap erildir, bir sebebi yoktur. O yüzden kelimeyi baştan <em>un</em> ya da <em>une</em> ile ezberle.</p>
 <div class="tw"><table><tr><th></th><th>Eril</th><th>Dişil</th><th>Çoğul</th></tr>
 <tr><td>herhangi biri</td><td class="fr"><b>un</b> livre</td><td class="fr"><b>une</b> table</td><td class="fr"><b>des</b> livres</td></tr>
 <tr><td>belli olan</td><td class="fr"><b>le</b> livre</td><td class="fr"><b>la</b> table</td><td class="fr"><b>les</b> livres</td></tr>
 <tr><td>ünlüden önce</td><td class="fr"><b>l'</b>hôtel</td><td class="fr"><b>l'</b>école</td><td class="fr"><b>les</b> écoles</td></tr></table></div>
 <h3>un mü, le mi?</h3>
 <ul><li>Hangisi olduğu önemli değilse <em>un, une</em>: <em>Je cherche <b>un</b> hôtel.</em></li>
 <li>Hangisi olduğu belliyse <em>le, la</em>: <em><b>La</b> gare est ici.</em></li>
 <li>Bir şeyi genel olarak severken de <em>le, la</em>: <em>J'aime <b>le</b> café.</em></li></ul>
 <h3>Kelimenin sonu ipucu verir</h3>
 <ul><li>Çoğu zaman dişil: <em>-tion, -té, -ure</em>. <em>la voiture, la liberté</em></li>
 <li>Çoğu zaman eril: <em>-age, -ment, -eau</em>. <em>le fromage, le bureau</em></li></ul>
 <p class="tip"><b>İpucu:</b> Kelime kartlarında mavi eril, pembe dişildir.</p>`,
 ex:[
 {t:"m",q:"C'est ___ livre.",o:["un","une","des"],a:0,e:"livre eril ve tek: un livre."},
 {t:"m",q:"Où est ___ clé de la maison ?",o:["la","le","les"],a:0,e:"clé dişil, hangi anahtar olduğu belli: la clé."},
 {t:"m",q:"___ école est fermée.",o:["L'","La","Le"],a:0,e:"Ünlüden önce le de la da l' olur."},
 {t:"m",q:"J'ai ___ livres dans mon sac.",o:["des","un","une"],a:0,e:"Birden çok ve hangileri olduğu belirsiz: des."},
 {t:"m",q:"J'aime ___ musique.",o:["la","une","un"],a:0,e:"Müziği genel olarak seviyorsun: la musique."},
 {t:"m",q:"C'est ___ grande ville.",o:["une","un","des"],a:0,e:"ville dişil: une ville."},
 {t:"w",q:"Tamamla: Tu as ___ frère ? (herhangi biri)",a:["un"],e:"frère eril: un frère."},
 {t:"w",q:"Tamamla: J'aime ___ fromage. (peyniri)",a:["le"],e:"fromage eril, genel konuşuyorsun: le fromage."}]},
{id:"erv",tt:"Günlük fiiller",title:"les verbes en -er",sub:"Konuşuyorum, çalışıyorum, seviyorum: fiillerin çoğu aynı kalıba uyar.",
 html:`<p>Fransızca fiillerin çok büyük kısmı <em>-er</em> ile biter ve aynı kalıba uyar: <em>-er</em> düşer, yerine kişinin eki gelir.</p>
 <div class="tw"><table><tr><th>Kişi</th><th>parler</th><th>aimer</th></tr>
 <tr><td>ben</td><td class="fr">je parl<b>e</b></td><td class="fr">j'aim<b>e</b></td></tr>
 <tr><td>sen</td><td class="fr">tu parl<b>es</b></td><td class="fr">tu aim<b>es</b></td></tr>
 <tr><td>o</td><td class="fr">il parl<b>e</b></td><td class="fr">elle aim<b>e</b></td></tr>
 <tr><td>biz</td><td class="fr">nous parl<b>ons</b></td><td class="fr">nous aim<b>ons</b></td></tr>
 <tr><td>siz</td><td class="fr">vous parl<b>ez</b></td><td class="fr">vous aim<b>ez</b></td></tr>
 <tr><td>onlar</td><td class="fr">ils parl<b>ent</b></td><td class="fr">elles aim<b>ent</b></td></tr></table></div>
 <h3>Yazılır ama duyulmaz</h3>
 <p><em>-e, -es, -ent</em> okunmaz: <em>parle, parles, parlent</em> üçü de “parl”. Bu yüzden <em>je, tu, ils</em> cümleden atılmaz, Türkçedeki gibi ekten anlaşılmaz.</p>
 <h3>Küçük değişiklikler</h3>
 <ul><li>Fiil ünlüyle ya da okunmayan h ile başlarsa <em>je</em> kısalır: <em><b>J'</b>habite à Izmir.</em></li>
 <li><em>aimer</em>'den sonraki fiil değişmez: <em>J'aime <b>lire</b> le soir.</em> Akşamları okumayı severim.</li>
 <li><em>on</em> günlük dilde “biz” demektir ama <em>il</em> gibi çekilir: <em>On mang<b>e</b> à midi.</em></li></ul>
 <p class="tip"><b>Unutma:</b> <em>je travaille</em> hem “çalışıyorum” hem “çalışırım” demektir.</p>`,
 ex:[
 {t:"m",q:"Je ___ français.",o:["parle","parles","parler"],a:0,e:"je ile -e: je parle."},
 {t:"m",q:"Nous ___ à Lyon.",o:["habitons","habitez","habitent"],a:0,e:"nous ile -ons."},
 {t:"m",q:"Vous ___ la musique ?",o:["aimez","aimer","aime"],a:0,e:"vous ile -ez. Sesi aimer ile aynı, yazılışı farklı."},
 {t:"m",q:"Ils ___ un film.",o:["regardent","regardes","regarde"],a:0,e:"ils ile -ent. Okunmaz ama yazılır."},
 {t:"m",q:"Tu ___ où ?",o:["travailles","travaille","travaillez"],a:0,e:"tu ile -es."},
 {t:"m",q:"J'aime ___ le soir.",o:["lire","lis","lit"],a:0,e:"aimer'den sonraki fiil değişmeden kalır."},
 {t:"w",q:"Tamamla: Elle ___ la radio. (écouter)",a:["écoute"],e:"elle ile -e: elle écoute."},
 {t:"w",q:"Tamamla: On ___ à midi. (manger)",a:["mange"],e:"on, il gibi çekilir: on mange."}]},
{id:"pas",tt:"Değil, yok, yapmıyorum",title:"ne … pas",sub:"Bir cümleyi olumsuza çevirmek.",
 html:`<p>Olumsuz cümlede fiil iki kelimenin arasına girer: <em>ne</em>, fiil, <em>pas</em>.</p>
 <div class="tw"><table><tr><th>Olumlu</th><th>Olumsuz</th></tr>
 <tr><td class="fr">Je parle.</td><td class="fr">Je <b>ne</b> parle <b>pas</b>.</td></tr>
 <tr><td class="fr">C'est facile.</td><td class="fr">Ce <b>n'</b>est <b>pas</b> facile.</td></tr>
 <tr><td class="fr">Il comprend.</td><td class="fr">Il <b>ne</b> comprend <b>pas</b>.</td></tr>
 <tr><td class="fr">J'aime le café.</td><td class="fr">Je <b>n'</b>aime <b>pas</b> le café.</td></tr></table></div>
 <h3>Ne zaman n' olur?</h3>
 <p>Fiil ünlüyle ya da okunmayan h ile başlarsa: <em>Il <b>n'</b>habite pas ici.</em></p>
 <h3>Yok demek</h3>
 <ul><li><em>pas</em>'tan sonra <em>un, une, des</em> kaybolur, yerine <em>de</em> gelir: <em>J'ai un chat.</em> <em>Je n'ai pas <b>de</b> chat.</em></li>
 <li><em>le, la, les</em> değişmez: <em>Je n'aime pas <b>la</b> pluie.</em></li></ul>
 <p class="tip"><b>Kulağın için:</b> Konuşurken <em>ne</em> çoğu zaman düşer: <em>Je sais pas.</em> Yazarken ikisi de durur.</p>`,
 ex:[
 {t:"m",q:"Je ___ comprends pas.",o:["ne","n'","non"],a:0,e:"Fiil ünsüzle başlıyor: ne."},
 {t:"m",q:"Il ___ habite pas ici.",o:["n'","ne","pas"],a:0,e:"habite okunmayan h ile başlar: n'."},
 {t:"m",q:"Je n'ai pas ___ voiture.",o:["de","une","des"],a:0,e:"Yok derken une, de olur."},
 {t:"m",q:"Elle n'aime pas ___ fromage.",o:["le","de","du"],a:0,e:"le, la, les olumsuzda değişmez."},
 {t:"m",q:"Ce n'est ___ difficile.",o:["pas","ne","non"],a:0,e:"Cümlenin içinde pas kullanılır. non tek başına hayır demektir."},
 {t:"m",q:"Param yok. Hangisi doğru?",o:["Je n'ai pas d'argent.","Je n'ai pas un argent.","Je ne suis pas d'argent."],a:0,e:"avoir ile kurulur, de ünlüden önce d' olur."},
 {t:"w",q:"Tamamla: Nous ne travaillons ___ le dimanche.",a:["pas"],e:"ne ile başlayan cümle pas ister."},
 {t:"w",q:"Fransızca yaz: Bilmiyorum. (savoir)",a:["Je ne sais pas.","Je sais pas."],e:"je sais, olumsuzu je ne sais pas."}]},
{id:"quest",tt:"Soru sormak",title:"est-ce que, où, quand, comment",sub:"Nerede oturuyorsun, bu ne kadar, geliyor musun?",
 html:`<p>En kolay yol: cümleyi değiştirme, sonunda sesini yükselt. <em>Tu viens avec nous ?</em> Bizimle geliyor musun?</p>
 <div class="tw"><table><tr><th>Nasıl</th><th>Örnek</th><th>Nerede</th></tr>
 <tr><td>sesini yükselt</td><td class="fr">Tu parles français ?</td><td>arkadaşla</td></tr>
 <tr><td>başa ekle</td><td class="fr"><b>Est-ce que</b> tu parles français ?</td><td>her yerde</td></tr>
 <tr><td>fiili öne al</td><td class="fr"><b>Parles-tu</b> français ?</td><td>yazıda</td></tr></table></div>
 <h3>Soru kelimeleri</h3>
 <div class="tw"><table><tr><th>Türkçesi</th><th>Örnek</th></tr>
 <tr><td>ne?</td><td class="fr"><b>Qu'est-ce que</b> tu fais ?</td></tr>
 <tr><td>kim?</td><td class="fr"><b>Qui</b> est-ce ?</td></tr>
 <tr><td>nerede, nereye?</td><td class="fr"><b>Où</b> habites-tu ?</td></tr>
 <tr><td>ne zaman?</td><td class="fr"><b>Quand</b> est-ce que tu pars ?</td></tr>
 <tr><td>nasıl?</td><td class="fr"><b>Comment</b> ça va ?</td></tr>
 <tr><td>neden?</td><td class="fr"><b>Pourquoi</b> tu ris ?</td></tr>
 <tr><td>ne kadar, kaç?</td><td class="fr"><b>Combien</b> ça coûte ?</td></tr>
 <tr><td>hangi, kaç?</td><td class="fr"><b>Quel</b> âge as-tu ?</td></tr></table></div>
 <p class="tip"><b>Cevap:</b> <em>Pourquoi</em> sorusunun cevabı <em>parce que</em> ile başlar: <em>Parce que je suis fatigué.</em></p>`,
 ex:[
 {t:"m",q:"___ habites-tu ? À Izmir.",o:["Où","Quand","Qui"],a:0,e:"Cevap bir yer: où."},
 {t:"m",q:"___ tu fais ? Je lis un livre.",o:["Qu'est-ce que","Est-ce que","Qui"],a:0,e:"Cevap bir iş, soru “ne”: qu'est-ce que."},
 {t:"m",q:"___ ça coûte ? Dix euros.",o:["Combien","Comment","Quand"],a:0,e:"Cevap bir fiyat: combien."},
 {t:"m",q:"___ est-ce que tu pars ? Samedi.",o:["Quand","Où","Qui"],a:0,e:"Cevap bir gün: quand."},
 {t:"m",q:"___ tu aimes le café ? Oui.",o:["Est-ce que","Qu'est-ce que","Où"],a:0,e:"Cevap evet ya da hayır: est-ce que."},
 {t:"m",q:"___ est-ce ? C'est mon frère.",o:["Qui","Où","Combien"],a:0,e:"Cevap bir kişi: qui."},
 {t:"m",q:"___ tu ne viens pas ? Parce que je suis malade.",o:["Pourquoi","Combien","Qui"],a:0,e:"Cevap parce que ile başlıyor: pourquoi."},
 {t:"w",q:"Tamamla: ___ ça va ? (nasıl)",a:["Comment"],e:"Comment ça va ? Nasılsın?"}]},
{id:"mon",tt:"Benim, senin, onun",title:"mon, ma, mes",sub:"Bir şeyin kime ait olduğunu söylemek: annem, senin çantan, onların evi.",
 html:`<p>Türkçede “annem” derken sona ek getiririz. Fransızcada isimden önce ayrı bir kelime gelir ve <b>sahibine değil, isme</b> uyar.</p>
 <div class="tw"><table><tr><th></th><th>Eril</th><th>Dişil</th><th>Çoğul</th></tr>
 <tr><td>benim</td><td class="fr"><b>mon</b> père</td><td class="fr"><b>ma</b> mère</td><td class="fr"><b>mes</b> parents</td></tr>
 <tr><td>senin</td><td class="fr"><b>ton</b> père</td><td class="fr"><b>ta</b> mère</td><td class="fr"><b>tes</b> parents</td></tr>
 <tr><td>onun</td><td class="fr"><b>son</b> père</td><td class="fr"><b>sa</b> mère</td><td class="fr"><b>ses</b> parents</td></tr>
 <tr><td>bizim</td><td class="fr"><b>notre</b> père</td><td class="fr"><b>notre</b> mère</td><td class="fr"><b>nos</b> parents</td></tr>
 <tr><td>sizin</td><td class="fr"><b>votre</b> père</td><td class="fr"><b>votre</b> mère</td><td class="fr"><b>vos</b> parents</td></tr>
 <tr><td>onların</td><td class="fr"><b>leur</b> père</td><td class="fr"><b>leur</b> mère</td><td class="fr"><b>leurs</b> parents</td></tr></table></div>
 <h3>Onun annesi: son mu, sa mı?</h3>
 <p>Sahibinin kadın ya da erkek olması önemli değildir. <em>mère</em> dişil olduğu için hep <em><b>sa</b> mère</em> denir: Noé'nin annesi de, Léa'nın annesi de.</p>
 <h3>Ünlüden önce</h3>
 <p>Dişil isim ünlüyle başlarsa söylemesi kolay olsun diye <em>mon, ton, son</em> gelir: <em>C'est <b>mon</b> amie Léa.</em></p>`,
 ex:[
 {t:"m",q:"C'est ___ mère. (benim)",o:["ma","mon","mes"],a:0,e:"mère dişil: ma mère."},
 {t:"m",q:"Où sont ___ clés ? (senin)",o:["tes","ta","ton"],a:0,e:"clés çoğul: tes clés."},
 {t:"m",q:"Noé cherche ___ sœur. (onun)",o:["sa","son","ses"],a:0,e:"sœur dişil. Noé'nin erkek olması bir şeyi değiştirmez: sa sœur."},
 {t:"m",q:"Marie aime ___ travail. (onun)",o:["son","sa","ses"],a:0,e:"travail eril: son travail."},
 {t:"m",q:"C'est ___ amie Léa. (benim)",o:["mon","ma","mes"],a:0,e:"amie dişil ama ünlüyle başlıyor: mon amie."},
 {t:"m",q:"Nous aimons ___ ville. (bizim)",o:["notre","nos","leur"],a:0,e:"Tek şehir ve bizim: notre ville."},
 {t:"w",q:"Tamamla: Ils habitent chez ___ parents. (onların)",a:["leurs"],e:"parents çoğul: leurs parents."},
 {t:"w",q:"Fransızca yaz: Babam burada.",a:["Mon père est ici.","Mon père est là."],e:"père eril: mon père. Nerede olduğunu être söyler."}]},
{id:"num",tt:"Sayılar ve saat",title:"les nombres, l'heure",sub:"Kaç yaşındasın, ne kadar, saat kaç?",
 html:`<p>İlk yirmi sayı ezberdir, gerisi onlardan kurulur.</p>
 <div class="tw"><table><tr><th>0–10</th><th>11–20</th><th>21–1000</th></tr>
 <tr><td class="fr">1 un</td><td class="fr">11 onze</td><td class="fr">21 vingt et un</td></tr>
 <tr><td class="fr">2 deux</td><td class="fr">12 douze</td><td class="fr">30 trente</td></tr>
 <tr><td class="fr">3 trois</td><td class="fr">13 treize</td><td class="fr">40 quarante</td></tr>
 <tr><td class="fr">4 quatre</td><td class="fr">14 quatorze</td><td class="fr">50 cinquante</td></tr>
 <tr><td class="fr">5 cinq</td><td class="fr">15 quinze</td><td class="fr">60 soixante</td></tr>
 <tr><td class="fr">6 six</td><td class="fr">16 seize</td><td class="fr">70 soixante-dix</td></tr>
 <tr><td class="fr">7 sept</td><td class="fr">17 dix-sept</td><td class="fr">80 quatre-vingts</td></tr>
 <tr><td class="fr">8 huit</td><td class="fr">18 dix-huit</td><td class="fr">90 quatre-vingt-dix</td></tr>
 <tr><td class="fr">9 neuf</td><td class="fr">19 dix-neuf</td><td class="fr">100 cent</td></tr>
 <tr><td class="fr">10 dix</td><td class="fr">20 vingt</td><td class="fr">1000 mille</td></tr></table></div>
 <h3>70'ten sonrası hesap ister</h3>
 <ul><li>70 = 60 + 10: <em>soixante-dix</em>. 75 = 60 + 15: <em>soixante-quinze</em>.</li>
 <li>80 = 4 × 20: <em>quatre-vingts</em>.</li>
 <li>90 = 4 × 20 + 10: <em>quatre-vingt-dix</em>.</li></ul>
 <h3>Saat</h3>
 <ul><li><em>Il est trois heures.</em> Saat üç.</li>
 <li><em>Il est trois heures <b>et quart</b>.</em> Üçü çeyrek geçiyor.</li>
 <li><em>Il est trois heures <b>et demie</b>.</em> Üç buçuk.</li>
 <li><em>Il est quatre heures <b>moins le quart</b>.</em> Dörde çeyrek var.</li>
 <li><em>midi</em> öğlen on iki, <em>minuit</em> gece on iki.</li></ul>
 <p class="tip"><b>Yazıda:</b> 15.30, <em>15 h 30</em> diye yazılır. Bilet ve tarifelerde 24 saat kullanılır.</p>`,
 ex:[
 {t:"m",tr:1,q:"« douze » hangi sayı?",o:["12","2","10"],a:0,e:"deux 2, douze 12."},
 {t:"m",tr:1,q:"« quatre-vingts » hangi sayı?",o:["80","24","90"],a:0,e:"4 × 20 = 80."},
 {t:"m",tr:1,q:"« soixante-quinze » hangi sayı?",o:["75","65","95"],a:0,e:"60 + 15 = 75."},
 {t:"m",tr:1,q:"« Il est dix heures et demie. » hangi saat?",o:["10.30","10.15","9.30"],a:0,e:"et demie, buçuk demek."},
 {t:"m",tr:1,q:"« Il est midi moins le quart. » hangi saat?",o:["11.45","12.15","11.15"],a:0,e:"moins le quart, çeyrek var demek."},
 {t:"m",tr:1,q:"« trente-deux euros » hangi fiyat?",o:["32 €","22 €","42 €"],a:0,e:"trente 30, deux 2."},
 {t:"w",q:"Yazıyla yaz: 15",a:["quinze"],e:"14 quatorze, 15 quinze, 16 seize."},
 {t:"w",q:"Yazıyla yaz: 21",a:["vingt et un","vingt-et-un"],e:"21, 31, 41 gibi sayılarda araya et girer."}]}
];

const TEXTS0=[
{id:"deniz",title:"Je m'appelle Deniz",sub:"Kendini tanıtma",
 s:[
 {fr:"Bonjour ! Je [m'appelle|benim adım] Deniz.",tr:"Merhaba! Benim adım Deniz."},
 {fr:"[J'ai vingt ans|yirmi yaşındayım] et j'[habite|oturuyorum] à Izmir, en Turquie.",tr:"Yirmi yaşındayım ve Türkiye'de, İzmir'de oturuyorum."},
 {fr:"Je suis [étudiant|üniversite öğrencisi].",tr:"Üniversite öğrencisiyim."},
 {fr:"J'aime la musique, le cinéma et le café [sans sucre|şekersiz].",tr:"Müziği, sinemayı ve şekersiz kahveyi severim."},
 {fr:"J'ai une [petite sœur|küçük kız kardeş].",tr:"Küçük bir kız kardeşim var.",br:1},
 {fr:"Elle s'appelle Elif et elle a quinze ans.",tr:"Adı Elif ve on beş yaşında."},
 {fr:"Je parle turc, anglais et [un peu|biraz] français.",tr:"Türkçe, İngilizce ve biraz Fransızca konuşuyorum.",br:1},
 {fr:"Et toi, [comment tu t'appelles|adın ne] ?",tr:"Ya sen, senin adın ne?"}],
 q:[
 {t:"m",tr:1,q:"Deniz kaç yaşında?",o:["20","15","12"],a:0,e:"« J'ai vingt ans »: vingt 20. On beş yaşında olan Elif."},
 {t:"m",tr:1,q:"Elif Deniz'in nesi oluyor?",o:["Kız kardeşi","Arkadaşı","Annesi"],a:0,e:"« J'ai une petite sœur »: sœur kız kardeş."},
 {t:"m",tr:1,q:"Deniz hangi dili az konuşuyor?",o:["Fransızca","İngilizce","Türkçe"],a:0,e:"« un peu français »: biraz Fransızca."}]},
{id:"aucafe",title:"Un café, s'il vous plaît",sub:"Kafede sipariş",chat:1,
 s:[
 {sp:"La serveuse",fr:"Bonjour, monsieur. Vous [désirez|istersiniz] ?",tr:"Merhaba beyefendi. Ne istersiniz?"},
 {sp:"Marc",fr:"Bonjour. Un café et un [verre d'eau|bir bardak su], s'il vous plaît.",tr:"Merhaba. Bir kahve ve bir bardak su lütfen."},
 {sp:"La serveuse",fr:"Avec du [sucre|şeker] ?",tr:"Şekerli mi?"},
 {sp:"Marc",fr:"Non merci, [sans|-siz, olmadan] sucre. Qu'est-ce qu'[il y a|var] à manger ?",tr:"Hayır, teşekkürler, şekersiz. Yiyecek ne var?"},
 {sp:"La serveuse",fr:"Il y a des croissants et une [tarte aux pommes|elmalı turta].",tr:"Kruvasan ve elmalı turta var."},
 {sp:"Marc",fr:"[Alors|O zaman], un croissant. [C'est combien|Ne kadar] ?",tr:"O zaman bir kruvasan. Ne kadar?"},
 {sp:"La serveuse",fr:"Quatre euros cinquante.",tr:"Dört euro elli sent."}],
 q:[
 {t:"m",tr:1,q:"Marc kahvesini nasıl istiyor?",o:["Şekersiz","Şekerli","Sütlü"],a:0,e:"« sans sucre »: sans, -siz demek."},
 {t:"m",tr:1,q:"Marc ne yiyor?",o:["Kruvasan","Elmalı turta","Hiçbir şey"],a:0,e:"« Alors, un croissant ». Turta da vardı ama onu seçmedi."},
 {t:"m",tr:1,q:"Ne kadar ödüyor?",o:["4,50 €","4,15 €","5,50 €"],a:0,e:"quatre 4, cinquante 50."}]},
{id:"sofia",title:"La semaine de Sofia",sub:"Haftanın günleri",
 s:[
 {fr:"Le lundi et le mardi, Sofia [travaille|çalışıyor] dans une [librairie|kitapçı].",tr:"Pazartesi ve salı Sofia bir kitapçıda çalışıyor."},
 {fr:"Le mercredi, elle [va|gidiyor] à la piscine [avec son fils|oğluyla].",tr:"Çarşamba günü oğluyla havuza gidiyor."},
 {fr:"Le jeudi soir, elle a un [cours|ders] de turc à dix-neuf heures.",tr:"Perşembe akşamı saat on dokuzda Türkçe dersi var."},
 {fr:"Le vendredi, elle [fait les courses|alışveriş yapıyor] au marché.",tr:"Cuma günü pazarda alışveriş yapıyor.",br:1},
 {fr:"Le samedi, ses amis [viennent|geliyorlar] manger à la maison.",tr:"Cumartesi arkadaşları eve yemeğe geliyor."},
 {fr:"Et le dimanche ? Le dimanche, elle [ne fait rien|hiçbir şey yapmıyor] : elle [dort|uyuyor] !",tr:"Ya pazar? Pazar günü hiçbir şey yapmıyor: uyuyor!"}],
 q:[
 {t:"m",tr:1,q:"Sofia nerede çalışıyor?",o:["Kitapçıda","Kütüphanede","Pazarda"],a:0,e:"librairie kitapçıdır. Kütüphane bibliothèque demek: sık karıştırılır."},
 {t:"m",tr:1,q:"Türkçe dersi ne zaman?",o:["Perşembe, 19.00","Perşembe, 9.00","Cuma, 19.00"],a:0,e:"jeudi perşembe, dix-neuf 19."},
 {t:"m",tr:1,q:"Pazar günü ne yapıyor?",o:["Dinleniyor","Yemek pişiriyor","Yüzüyor"],a:0,e:"« elle ne fait rien : elle dort »: hiçbir şey yapmıyor, uyuyor."}]}
];

const TESTPOOL0=[
 {t:"m",k:"etre",q:"Mes parents ___ à la maison.",o:["sont","ont","est","êtes"],a:0,e:"Annemle babam, yani onlar: sont."},
 {t:"m",k:"etre",q:"Tu ___ content ?",o:["es","est","as","suis"],a:0,e:"tu ile es gelir."},
 {t:"m",k:"avoir",q:"Tu ___ quel âge ?",o:["as","es","a","ai"],a:0,e:"Yaş avoir ile sorulur: tu as."},
 {t:"m",k:"avoir",q:"Dans la rue, ___ un café et une école.",o:["il y a","il est","il a y"],a:0,e:"Bir yerde bir şeyin bulunması: il y a."},
 {t:"m",k:"art",q:"___ voiture est rouge.",o:["La","Le","Les","Un"],a:0,e:"voiture dişil ve tek: la voiture."},
 {t:"m",k:"art",q:"C'est ___ école.",o:["une","un","des","la"],a:0,e:"école dişil. la, ünlüden önce l' olurdu."},
 {t:"m",k:"erv",q:"Mes amis ___ à Ankara.",o:["habitent","habite","habitons","habitez"],a:0,e:"Arkadaşlarım, yani onlar: -ent."},
 {t:"m",k:"erv",q:"Nous ___ beaucoup.",o:["travaillons","travaillez","travaillent","travailler"],a:0,e:"nous ile -ons."},
 {t:"m",k:"pas",q:"Elle n'a pas ___ frère.",o:["de","un","le","des"],a:0,e:"Yok derken un, de olur."},
 {t:"m",k:"pas",q:"Je ___ ai pas froid.",o:["n'","ne","pas","non"],a:0,e:"ai ünlüyle başlıyor: n'."},
 {t:"m",k:"quest",q:"___ est la gare ? Là-bas.",o:["Où","Quand","Qui","Combien"],a:0,e:"Cevap bir yer: où."},
 {t:"m",k:"quest",q:"___ est-ce que tu travailles ? Le lundi.",o:["Quand","Où","Qui","Combien"],a:0,e:"Cevap bir gün: quand."},
 {t:"m",k:"mon",q:"Léa aime ___ père. (onun)",o:["son","sa","ses","leurs"],a:0,e:"père eril: son père. Léa'nın kadın olması önemli değil."},
 {t:"m",k:"mon",q:"Voici ___ voiture. (bizim)",o:["notre","nos","nous","leur"],a:0,e:"Tek araba ve bizim: notre voiture."},
 {t:"m",tr:1,k:"num",q:"« soixante-dix » hangi sayı?",o:["70","60","16","80"],a:0,e:"60 + 10 = 70."},
 {t:"m",tr:1,k:"num",q:"« Il est une heure et quart. » hangi saat?",o:["1.15","1.30","12.45","1.45"],a:0,e:"et quart, çeyrek geçiyor demek."}
];
