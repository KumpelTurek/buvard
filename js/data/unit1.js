/* Buvard · Bölüm 1 verisi: kategoriler, kelimeler, gramer, metinler, test havuzu */
/* ===================== CONTENT: Bölüm 1 ===================== */
const CATS1=["Buluşma ve planlar","Hobiler ve ilgi alanları","Spor","Kültür ve sanat","Kariyer ve yarışma","Hayat olayları","Medeni hal, yaşanan yer","Zaman ifadeleri","Sıklık ve olumsuzluk"];
// [fr, tr, örnek, örnek tr, kategori]
const VOCAB1=[
["naître","doğmak","Je suis né à Izmir.","İzmir'de doğdum.",5],
["la naissance","doğum","Ils fêtent la naissance de leur fille.","Kızlarının doğumunu kutluyorlar.",5],
["grandir","büyümek","J'ai grandi à la campagne.","Kırsalda büyüdüm.",5],
["déménager","taşınmak","Nous avons déménagé en 2020.","2020'de taşındık.",5],
["s'installer","yerleşmek","Elle s'est installée à Lyon.","Lyon'a yerleşti.",5],
["se marier (avec)","(biriyle) evlenmek","Ils se sont mariés en mai.","Mayısta evlendiler.",5],
["se séparer","ayrılmak","Ses parents se sont séparés.","Anne babası ayrıldı.",5],
["célibataire","bekâr","Mon frère est célibataire.","Erkek kardeşim bekâr.",6],
["être en couple","ilişkisi olmak","Elle est en couple depuis un an.","Bir yıldır ilişkisi var.",6],
["avoir des enfants","çocuk sahibi olmak","Ils ont trois enfants.","Üç çocukları var.",5],
["un citadin / une citadine","şehirli","C'est un vrai citadin.","Tam bir şehirli.",6],
["la banlieue","banliyö, şehrin çevresi","Il habite en banlieue.","Banliyöde oturuyor.",6],
["la campagne","kırsal, köy","J'aime la vie à la campagne.","Kırsaldaki hayatı severim.",6],
["mourir","ölmek","Son grand-père est mort en 1990.","Dedesi 1990'da öldü.",5],

["débuter","(kariyere) başlamak","Il a débuté à la radio.","Kariyerine radyoda başladı.",4],
["un débutant / une débutante","acemi, yeni başlayan","Je suis encore débutant.","Hâlâ acemiyim.",4],
["la carrière","kariyer","Elle a fait une belle carrière.","Güzel bir kariyer yaptı.",4],
["réussir","başarmak","Elle a réussi son examen.","Sınavını başardı.",4],
["s'associer à","(biriyle) ortak olmak","Il s'est associé à un ami.","Bir arkadaşıyla ortak oldu.",4],
["faire la connaissance de","(biriyle) tanışmak","J'ai fait la connaissance de Paul à Paris.","Paul'le Paris'te tanıştım.",0],
["un comédien / une comédienne","oyuncu, aktör (komedyen değil!)","Ce comédien joue au théâtre.","Bu oyuncu tiyatroda oynuyor.",3],
["un humoriste","komedyen","Cet humoriste est très drôle.","Bu komedyen çok komik.",3],
["une émission","(TV / radyo) programı","Je regarde cette émission le soir.","Bu programı akşamları izlerim.",3],
["devenir","olmak, hâline gelmek","Il est devenu célèbre.","Ünlü oldu.",5],
["célèbre","ünlü","C'est une actrice célèbre.","Ünlü bir aktris.",3],

["le loisir","boş zaman uğraşı","Quels sont tes loisirs ?","Boş zaman uğraşların neler?",1],
["le temps libre","boş zaman","Je n'ai pas de temps libre.","Boş zamanım yok.",1],
["une passion","tutku","La musique est sa passion.","Müzik onun tutkusu.",1],
["être passionné(e) de","-e tutkun olmak","Il est passionné de cinéma.","Sinemaya tutkun.",1],
["un amateur / une amatrice","amatör; meraklı","Je suis amateur de jazz.","Caz meraklısıyım.",1],
["s'intéresser à","-e ilgi duymak","Je m'intéresse à l'histoire.","Tarihe ilgi duyuyorum.",1],
["jouer de (+ enstrüman)","(enstrüman) çalmak","Elle joue de la guitare.","Gitar çalıyor.",1],
["jouer à (+ oyun / spor)","(oyun, spor) oynamak","On joue aux cartes.","Kart oynuyoruz.",1],
["le chant","şarkı söyleme, şan","Elle prend des cours de chant.","Şan dersi alıyor.",3],
["la peinture","resim (boya ile)","Il fait de la peinture.","Resim yapıyor.",1],

["une sortie","dışarı çıkma, gezme","On fait une sortie ce soir ?","Bu akşam dışarı çıkalım mı?",0],
["une exposition (une expo)","sergi","J'ai visité une expo de photos.","Bir fotoğraf sergisi gezdim.",3],
["une pièce de théâtre","tiyatro oyunu","Nous avons vu une pièce de théâtre.","Bir tiyatro oyunu izledik.",3],
["un spectacle","gösteri","Le spectacle commence à 20 h.","Gösteri 20'de başlıyor.",3],
["un salon","fuar (ayrıca: salon)","Il y a un salon du livre à Paris.","Paris'te kitap fuarı var.",3],
["assister à","izlemek, katılmak (yardım etmek değil!)","J'ai assisté à un concert.","Bir konser izledim.",3],
["un rendez-vous","buluşma, randevu","Rendez-vous à 15 heures.","Saat 15'te buluşalım.",0],
["se retrouver","buluşmak","Retrouvons-nous à la gare vers huit heures.","Sekiz gibi garda buluşalım.",0],
["avoir envie de","canı istemek","Tu as envie d'aller au cinéma ?","Canın sinemaya gitmek istiyor mu?",0],
["être libre","müsait olmak","Tu es libre jeudi soir ?","Perşembe akşamı müsait misin?",0],
["Ça marche !","Olur, tamam!","— À midi ? — Ça marche !","— Öğlen mi? — Olur!",0],
["Ça ne me dit rien.","İçimden gelmiyor.","Le musée ? Ça ne me dit rien.","Müze mi? Hiç içimden gelmiyor.",0],
["un billet","bilet","J'ai acheté deux billets.","İki bilet aldım.",0],
["gratuit","ücretsiz","L'entrée est gratuite.","Giriş ücretsiz.",0],

["l'escalade (f.)","tırmanış","Je fais de l'escalade.","Tırmanış yapıyorum.",2],
["l'équitation (f.)","binicilik","Elle adore l'équitation.","Biniciliğe bayılır.",2],
["le tir à l'arc","okçuluk","Il pratique le tir à l'arc.","Okçuluk yapıyor.",2],
["la course","yarış; koşu","Elle a gagné la course.","Yarışı kazandı.",2],
["un concours","yarışma","Il participe à un concours.","Bir yarışmaya katılıyor.",4],
["gagner","kazanmak","Notre équipe a gagné.","Takımımız kazandı.",4],
["perdre","kaybetmek","Ils ont perdu le match.","Maçı kaybettiler.",4],
["le vainqueur","galip, kazanan","Le vainqueur reçoit un prix.","Kazanan bir ödül alır.",4],
["un joueur / une joueuse","oyuncu (spor, oyun)","C'est une bonne joueuse.","İyi bir oyuncu.",2],
["une équipe","takım","Il joue dans une équipe.","Bir takımda oynuyor.",2],
["s'entraîner","antrenman yapmak","Je m'entraîne le lundi.","Pazartesileri antrenman yaparım.",2],
["le jeu de société","kutu oyunu","On joue à un jeu de société.","Kutu oyunu oynuyoruz.",1],
["les échecs (m.)","satranç","Tu joues aux échecs ?","Satranç oynar mısın?",1],
["un licencié","lisanslı sporcu","Le club a deux cents licenciés.","Kulübün iki yüz lisanslı sporcusu var.",2],

["depuis","-den beri, -dir (hâlâ sürüyor)","J'habite ici depuis 2020.","2020'den beri burada oturuyorum.",7],
["il y a (+ süre)","… önce","Il est parti il y a une heure.","Bir saat önce gitti.",7],
["pendant","boyunca, süresince","J'ai dormi pendant dix heures.","On saat boyunca uyudum.",7],
["déjà","zaten; (soruda) hiç","Tu as déjà vu ce film ?","Bu filmi hiç izledin mi?",7],
["encore","hâlâ; yine","Il travaille encore.","Hâlâ çalışıyor.",7],
["souvent","sık sık","Je vais souvent au cinéma.","Sık sık sinemaya giderim.",8],
["parfois","bazen","Parfois, je sors le soir.","Bazen akşamları çıkarım.",8],
["ne … jamais","hiç, asla","Je ne sors jamais le lundi.","Pazartesileri asla çıkmam.",8],
["ne … plus","artık … değil","Il ne fume plus.","Artık sigara içmiyor.",8],
["ne … rien","hiçbir şey","Je n'ai rien compris.","Hiçbir şey anlamadım.",8],
["ne … personne","hiç kimse","Je ne connais personne ici.","Burada kimseyi tanımıyorum.",8]
].map(a=>({fr:a[0],tr:a[1],ex:a[2],exTr:a[3],cat:a[4]}));

const GRAMMAR1=[
{id:"pc",tt:"Geçmiş zaman: oldu, bitti",title:"le passé composé",sub:"Dün ya da geçen hafta olanları anlatmak: gittim, yedim, gördüm.",
 html:`<p>Geçmişte olup <b>bitmiş</b> olayları anlatır; ne zaman olduğu söylenmese de olur: <em>J'ai perdu mes clés.</em> Biyografilerin, haberlerin ana zamanıdır. Süren durum ve alışkanlıklar içinse imparfait gerekir (Bölüm 2): <em>Hier, il <b>faisait</b> froid et j'<b>ai mis</b> un manteau.</em></p>
 <div class="tw"><table><tr><th>avoir / être (présent)</th><th>+ participe passé</th></tr>
 <tr><td class="fr">Il <b>a</b></td><td class="fr">jou<b>é</b></td></tr><tr><td class="fr">Elle <b>est</b></td><td class="fr">all<b>ée</b></td></tr></table></div>
 <h3>Participe passé nasıl yapılır?</h3>
 <div class="tw"><table><tr><th>Fiil</th><th>Ek</th><th>Örnek</th></tr>
 <tr><td>-er</td><td>-é</td><td class="fr">jouer → joué</td></tr>
 <tr><td>-ir</td><td>-i</td><td class="fr">finir → fini</td></tr>
 <tr><td>-re, -oir</td><td>-u</td><td class="fr">perdre → perdu, voir → vu</td></tr></table></div>
 <p><b>Düzensizler</b> (okurken en çok bunlar çıkar): <em>avoir → eu, être → été, faire → fait, prendre → pris, naître → né, mourir → mort, devenir → devenu, recevoir → reçu, vivre → vécu, ouvrir → ouvert, lire → lu, tenir → tenu</em></p>
 <h3>Hangi fiiller être alır?</h3>
 <ul><li>Bütün dönüşlü fiiller: <em>il s'est installé, elle s'est mariée</em></li>
 <li>Hareket ve durum değişimi: <em>aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, passer, retourner, devenir</em></li></ul>
 <p><b>Uyum:</b> être ile participe özneye uyar: <em>elle est allé<b>e</b>, ils sont parti<b>s</b>, elles sont arrivé<b>es</b></em>. avoir ile uymaz: <em>elles ont joué</em>.</p>
 <p class="tip"><b>Okuma ipucu:</b> Metinde <em>a / est / ont / sont</em> ve hemen ardından <em>-é, -i, -u</em> ile biten bir kelime görürsen bu geçmiş zamandır. Çeviriyi hep ikinci kelimeden kur: <em>elle a reçu</em> = aldı.</p>`,
 ex:[
 {t:"m",q:"Elle ___ née en 1995.",o:["est","a","es"],a:0,e:"naître, être ile çekilir. Özne elle olduğu için née."},
 {t:"m",q:"Nous ___ regardé un film.",o:["avons","sommes","avez"],a:0,e:"regarder, avoir ile çekilir."},
 {t:"m",q:"prendre fiilinin participe passé'si hangisi?",o:["pris","prendu","prené"],a:0,e:"prendre → pris (düzensiz). apprendre → appris, comprendre → compris aynı kalıp."},
 {t:"w",q:"Ils (arriver) ___ hier soir.",a:["sont arrivés"],e:"arriver, être alır; özne ils olduğu için -s gelir."},
 {t:"m",q:"Marie s'___ installée à Nice.",o:["est","a","es"],a:0,e:"Dönüşlü fiiller (s'installer) her zaman être alır."},
 {t:"w",q:"J'___ du judo pendant deux ans. (faire)",a:["ai fait"],e:"faire → fait, avoir ile."},
 {t:"m",q:"Elles sont ___ au théâtre.",o:["allées","allé","allés"],a:0,e:"être ile uyum: dişil çoğul → -ées."},
 {t:"m",q:"Il a ___ une lettre.",o:["reçu","recevu","reçoit"],a:0,e:"recevoir → reçu."},
 {t:"w",q:"Tu (devenir) ___ très populaire !",a:["es devenu","es devenue"],e:"devenir, être alır: tu es devenu(e)."},
 {t:"m",q:"Mon grand-père ___ en 1990.",o:["est mort","a mort","a mouru"],a:0,e:"mourir → mort, être ile."},
 {t:"m",q:"Nous avons ___ dix ans à Ankara.",o:["vécu","vivé","vivu"],a:0,e:"vivre → vécu."},
 {t:"w",q:"Elle (se marier) ___ en 2015.",a:["s'est mariée"],e:"Dönüşlü fiil: être + özneyle uyum (mariée)."}
 ]},
{id:"neg",tt:"Olumsuz cümle",title:"ne … pas, rien, jamais",sub:"Hiçbir şey, hiç kimse, asla, artık değil diyebilmek.",
 html:`<p><em>ne … pas</em> düz olumsuzluktur. Diğerleri daha kesin bir şey söyler ve <em>pas</em>'nın yerine geçer.</p>
 <div class="tw"><table><tr><th>Olumlu</th><th>Olumsuz</th><th>Anlam</th></tr>
 <tr><td class="fr">quelque chose</td><td class="fr">ne … rien</td><td>hiçbir şey</td></tr>
 <tr><td class="fr">quelqu'un, tout le monde</td><td class="fr">ne … personne</td><td>hiç kimse</td></tr>
 <tr><td class="fr">toujours, souvent, parfois, déjà</td><td class="fr">ne … jamais</td><td>hiç, asla</td></tr>
 <tr><td class="fr">encore, toujours</td><td class="fr">ne … plus</td><td>artık … değil</td></tr></table></div>
 <h3>Cümlede yeri</h3>
 <ul><li>Présent: fiili sarar. <em>Il <b>ne</b> dit <b>rien</b>.</em></li>
 <li>Passé composé: yardımcı fiili sarar. <em>Il <b>n'</b>a <b>rien</b> dit. Nous <b>n'</b>avons <b>jamais</b> pris l'avion.</em></li>
 <li>İstisna: <em>personne</em> participe'den sonra gelir. <em>Nous <b>n'</b>avons invité <b>personne</b>.</em></li>
 <li>Özne olabilirler, <em>ne</em> yine kalır: <em><b>Personne ne</b> répond. <b>Rien ne</b> change.</em></li></ul>
 <p><b>pas de:</b> olumsuzda <em>un, une, des, du, de la</em> yerine <em>de</em> gelir: <em>Il n'y a plus <b>de</b> billets.</em></p>
 <p class="tip"><b>Okuma ipucu:</b> Bir cümlede <em>ne</em> ya da <em>n'</em> görünce dur ve ikinci parçayı ara. Anlamı o belirler: <em>plus</em> ise bir şey değişmiş, <em>jamais</em> ise hiç olmamış.</p>`,
 ex:[
 {t:"m",q:"— Tu attends quelqu'un ? — Non, je n'attends ___.",o:["personne","rien","jamais"],a:0,e:"quelqu'un (biri) → ne … personne."},
 {t:"m",q:"— Tu cherches quelque chose ? — Non, je ne cherche ___.",o:["rien","personne","plus"],a:0,e:"quelque chose (bir şey) → ne … rien."},
 {t:"m",q:"— Il joue encore au foot ? — Non, il ne joue ___ au foot.",o:["plus","rien","personne"],a:0,e:"encore (hâlâ) → ne … plus: artık oynamıyor."},
 {t:"m",q:"— Tu es déjà allé à Paris ? — Non, je ne suis ___ allé à Paris.",o:["jamais","plus","rien"],a:0,e:"déjà (hiç … mi?) → ne … jamais."},
 {t:"m",q:"Hangisi doğru?",o:["Je n'ai rien vu.","Je n'ai vu rien.","Je n'ai pas rien vu."],a:0,e:"rien yardımcı fiilden hemen sonra gelir ve pas ile birlikte kullanılmaz."},
 {t:"m",q:"Hangisi doğru?",o:["Je n'ai vu personne.","Je n'ai personne vu.","Je n'ai pas vu personne."],a:0,e:"personne participe'den sonra gelir, pas ile birlikte kullanılmaz."},
 {t:"m",q:"___ n'est venu à la fête.",o:["Personne","Rien","Jamais"],a:0,e:"Özne olarak: Personne ne … = Hiç kimse …"},
 {t:"m",q:"Je n'ai pas ___ vélo.",o:["de","un","du"],a:0,e:"Olumsuzda un → de."},
 {t:"w",q:"Olumsuz yap (jamais ile): Elle sort souvent.",a:["elle ne sort jamais"],e:"souvent → ne … jamais."},
 {t:"m",tr:1,q:"« Il n'y a plus de billets. » ne demek?",o:["Artık bilet yok.","Hiç bilet olmadı.","Henüz bilet yok."],a:0,e:"ne … plus = artık yok. Eskiden vardı, bitti."},
 {t:"m",tr:1,q:"« Rien ne l'intéresse. » ne demek?",o:["Hiçbir şey ilgisini çekmiyor.","Hiç kimse onunla ilgilenmiyor.","Artık ilgilenmiyor."],a:0,e:"Rien ne … = Hiçbir şey …"},
 {t:"w",q:"Olumsuz yap (plus ile): Il y a encore du café.",a:["il n'y a plus de café"],e:"encore → ne … plus, du → de."}
 ]},
{id:"temps",tt:"Ne zamandır, ne kadar önce?",title:"depuis, il y a, pendant",sub:"Üç yıldır, iki gün önce ve iki saat boyunca arasındaki fark.",
 html:`<p>Üçü de süreyle kullanılır ama cümlenin zamanını değiştirir. Okurken hangisini gördüğün, olayın bitip bitmediğini söyler.</p>
 <div class="tw"><table><tr><th></th><th>Ne anlatır?</th><th>Örnek</th></tr>
 <tr><td class="fr"><b>il y a</b></td><td>Bitti. “… önce”</td><td class="fr">Il y a deux ans, j'ai déménagé.</td></tr>
 <tr><td class="fr"><b>depuis</b></td><td>Hâlâ sürüyor. “-den beri, -dir”</td><td class="fr">J'habite ici depuis 2020.</td></tr>
 <tr><td class="fr"><b>pendant</b></td><td>Başı sonu belli süre. “boyunca”</td><td class="fr">J'ai vécu à Lyon pendant cinq ans.</td></tr></table></div>
 <ul><li><em>il y a</em> + passé composé gelir.</li>
 <li><em>depuis</em> çoğunlukla présent ile gelir: Türkçede “iki yıldır çalışıyorum” dediğin her yerde.</li>
 <li>Olumsuz geçmişte de <em>depuis</em> olur: <em>Je n'ai pas vu Léa depuis un an.</em> (Bir yıldır görmedim.)</li>
 <li><em>pendant</em> bazen atılır: <em>J'ai vécu à Lyon cinq ans.</em></li></ul>
 <p class="tip"><b>Dikkat:</b> <em>il y a</em> “var” anlamına da gelir. Ardından süre geliyorsa (<em>il y a trois jours</em>) “önce” demektir.</p>`,
 ex:[
 {t:"m",q:"J'apprends le français ___ six mois.",o:["depuis","il y a","pendant"],a:0,e:"Hâlâ öğreniyorum (présent) → depuis: altı aydır."},
 {t:"m",q:"___ trois ans, j'ai déménagé à Lyon.",o:["Il y a","Depuis","Pendant"],a:0,e:"Bitmiş, tek seferlik olay → il y a: üç yıl önce."},
 {t:"m",q:"Elle a habité à Rome ___ deux ans : de 2015 à 2017.",o:["pendant","depuis","il y a"],a:0,e:"Başı sonu belli süre → pendant."},
 {t:"m",q:"Il fait du judo ___ 2019.",o:["depuis","il y a","pendant"],a:0,e:"Bir tarihten bugüne, hâlâ sürüyor → depuis."},
 {t:"m",q:"J'ai rencontré Paul ___ trois ans.",o:["il y a","depuis","pendant"],a:0,e:"Tanışma tek bir andır ve bitti → il y a."},
 {t:"m",q:"Nous avons dansé ___ toute la nuit.",o:["pendant","depuis","il y a"],a:0,e:"Bütün gece boyunca → pendant."},
 {t:"m",tr:1,q:"« Je travaille ici depuis un an. » ne demek?",o:["Bir yıldır burada çalışıyorum.","Bir yıl önce burada çalıştım.","Burada bir yıl çalışıp ayrıldım."],a:0,e:"depuis + présent: eylem hâlâ sürüyor."},
 {t:"m",q:"Je n'ai pas vu Léa ___ longtemps.",o:["depuis","il y a","pendant que"],a:0,e:"Uzun zamandır görmedim → depuis."},
 {t:"m",q:"Ma sœur m'a appelé ___ dix minutes.",o:["il y a","depuis","pendant"],a:0,e:"On dakika önce aradı → il y a."},
 {t:"m",id:"temps:1gdhf3l",q:"Le concert a duré ___ trois heures.",o:["pendant","depuis","il y a"],a:0,e:"Başı sonu belli bir süre → pendant. durer fiilinde atılabilir de: a duré trois heures."}
 ]}
];

/* Okuma metinleri: [kelime|çeviri] dokunulabilir. Hepsi bu app için yazıldı. */
const TEXTS1=[
{id:"lea",title:"Léa, de la campagne à la scène",sub:"Portre · passé composé",
 s:[
 {fr:"Léa Fournier est [une comédienne|bir tiyatro oyuncusu] française.",tr:"Léa Fournier Fransız bir tiyatro oyuncusudur."},
 {fr:"Elle [est née|doğdu] en 1994 dans un petit village, [à la campagne|kırsalda], [près de|yakınında] Toulouse.",tr:"1994'te Toulouse yakınlarında, kırsalda küçük bir köyde doğdu."},
 {fr:"Elle [a grandi|büyüdü] [là-bas|orada] avec ses parents et ses deux frères.",tr:"Orada anne babası ve iki erkek kardeşiyle büyüdü."},
 {fr:"[Très jeune|Çok genç yaşta], elle [s'est intéressée au|-e ilgi duydu] théâtre : à dix ans, elle [s'est inscrite|kaydoldu] dans le club de son école.",tr:"Çok genç yaşta tiyatroya ilgi duydu: on yaşında okulunun kulübüne kaydoldu.",br:1},
 {fr:"En 2012, elle [a déménagé|taşındı] à Paris pour [faire des études|öğrenim görmek] de théâtre.",tr:"2012'de tiyatro öğrenimi görmek için Paris'e taşındı."},
 {fr:"[Au début|Başlangıçta], la vie [en ville|şehirde] [n'a pas été|olmadı] facile : [pendant six mois|altı ay boyunca], elle [n'a rencontré personne|kimseyle tanışmadı].",tr:"Başlangıçta şehir hayatı kolay olmadı: altı ay boyunca kimseyle tanışmadı."},
 {fr:"Puis elle [a fait la connaissance de|ile tanıştı] Hugo, [un jeune musicien|genç bir müzisyen].",tr:"Sonra genç bir müzisyen olan Hugo ile tanıştı.",br:1},
 {fr:"[Deux mois plus tard|İki ay sonra], ils [ont monté|sahneye koydular] [un spectacle|bir gösteri] [ensemble|birlikte].",tr:"İki ay sonra birlikte bir gösteri sahneye koydular."},
 {fr:"Le spectacle [est devenu|oldu, hâline geldi] très populaire et Léa [a reçu|aldı] [un prix|bir ödül] en 2019.",tr:"Gösteri çok popüler oldu ve Léa 2019'da bir ödül aldı."},
 {fr:"[Aujourd'hui|Bugün], elle [ne vit plus|artık yaşamıyor] à Paris : elle [s'est installée|yerleşti] à Marseille [il y a deux ans|iki yıl önce].",tr:"Bugün artık Paris'te yaşamıyor: iki yıl önce Marsilya'ya yerleşti.",br:1},
 {fr:"Ses passions ? Elle [joue du piano|piyano çalıyor] [depuis l'enfance|çocukluğundan beri] et elle est [amatrice de|meraklısı] [randonnée|doğa yürüyüşü].",tr:"Tutkuları mı? Çocukluğundan beri piyano çalıyor ve doğa yürüyüşü meraklısı."},
 {fr:"Mais elle [n'a jamais oublié|hiç unutmadı] son village : elle [y retourne|oraya geri dönüyor] [chaque été|her yaz].",tr:"Ama köyünü hiç unutmadı: her yaz oraya geri dönüyor."}
 ],
 q:[
 {t:"m",q:"Où Léa a-t-elle grandi ?",o:["À la campagne, près de Toulouse","À Paris","À Marseille"],a:0,e:"« Elle a grandi là-bas »: là-bas = Toulouse yakınındaki köy."},
 {t:"m",fix:1,q:"Vrai ou faux ? Au début, Léa a rencontré beaucoup de gens à Paris.",o:["Vrai","Faux"],a:1,e:"« Elle n'a rencontré personne »: kimseyle tanışmadı."},
 {t:"m",q:"Qui est Hugo ?",o:["Un musicien","Son frère","Un professeur de théâtre"],a:0,e:"« Hugo, un jeune musicien »."},
 {t:"m",q:"Où habite Léa aujourd'hui ?",o:["À Marseille","À Paris","Dans son village"],a:0,e:"« Elle ne vit plus à Paris »: artık Paris'te değil, Marsilya'ya yerleşti."},
 {t:"m",q:"Depuis quand joue-t-elle du piano ?",o:["Depuis l'enfance","Depuis 2012","Depuis deux ans"],a:0,e:"« depuis l'enfance »: çocukluğundan beri, hâlâ çalıyor."}
 ]},
{id:"sortie",title:"On sort ce week-end ?",sub:"Mesajlaşma · teklif, kabul, ret",chat:1,
 s:[
 {sp:"Inès",fr:"Salut Tom ! [Tu es libre|Müsait misin] samedi ? [Ça te dit|Ne dersin, ister misin] d'aller voir [une expo|bir sergi] avec moi ?",tr:"Selam Tom! Cumartesi müsait misin? Benimle bir sergiye gitmeye ne dersin?"},
 {sp:"Tom",fr:"Salut ! Une expo [de quoi|neyin] ?",tr:"Selam! Neyin sergisi?"},
 {sp:"Inès",fr:"De [photos anciennes|eski fotoğraflar] de Paris. [L'entrée|Giriş] [coûte|tutuyor] huit euros.",tr:"Paris'in eski fotoğraflarının. Giriş sekiz avro."},
 {sp:"Tom",fr:"Hmm… [ça ne me dit rien|hiç içimden gelmiyor], [désolé|üzgünüm]. Je [ne suis jamais allé|hiç gitmedim] dans ce musée, mais les photos, [ce n'est pas mon truc|bana göre değil].",tr:"Hmm… hiç içimden gelmiyor, üzgünüm. O müzeye hiç gitmedim ama fotoğraf bana göre değil."},
 {sp:"Inès",fr:"[D'accord|Tamam]. [Alors|O zaman] [une pièce de théâtre|bir tiyatro oyunu] ? Il y a une comédie au théâtre [du quartier|mahallenin] samedi à 20 heures.",tr:"Tamam. O zaman bir tiyatro oyunu? Cumartesi 20'de mahalle tiyatrosunda bir komedi var."},
 {sp:"Tom",fr:"Samedi soir, [je ne peux pas|gelemem] : je joue un match de basket avec [mon équipe|takımım]. On [n'a rien gagné|hiçbir şey kazanamadık] [cette année|bu yıl], alors [on s'entraîne|antrenman yapıyoruz] beaucoup !",tr:"Cumartesi akşamı gelemem: takımımla basket maçım var. Bu yıl hiçbir şey kazanamadık, o yüzden çok antrenman yapıyoruz!"},
 {sp:"Inès",fr:"[Et dimanche|Peki ya pazar] ? Il y a [un salon|bir fuar] des [jeux de société|kutu oyunları] : on peut [tester|denemek] cent jeux et [c'est gratuit|ücretsiz].",tr:"Peki ya pazar? Kutu oyunları fuarı var: yüz oyun denenebiliyor ve ücretsiz."},
 {sp:"Tom",fr:"Ah, [ça marche|olur] ! [J'adore|Bayılırım] les jeux. On [se retrouve|buluşuyoruz] [à quelle heure|saat kaçta] ?",tr:"Ha, bu olur! Oyunlara bayılırım. Saat kaçta buluşuyoruz?"},
 {sp:"Inès",fr:"[Rendez-vous|Buluşma] à 14 heures [devant|önünde] l'entrée. Et [ne sois pas en retard|geç kalma] !",tr:"14'te girişin önünde buluşalım. Ve geç kalma!"},
 {sp:"Tom",fr:"[Promis|Söz] ! [À dimanche|Pazar görüşürüz] !",tr:"Söz! Pazar görüşürüz!"}
 ],
 q:[
 {t:"m",q:"Combien de sorties Inès propose-t-elle ?",o:["Trois","Deux","Quatre"],a:0,e:"Sergi, tiyatro oyunu ve oyun fuarı."},
 {t:"m",q:"Pourquoi Tom refuse-t-il le théâtre ?",o:["Il a un match de basket","Il n'aime pas les comédies","C'est trop cher"],a:0,e:"« Je ne peux pas : je joue un match de basket. »"},
 {t:"m",fix:1,q:"Vrai ou faux ? L'équipe de Tom a beaucoup gagné cette année.",o:["Vrai","Faux"],a:1,e:"« On n'a rien gagné »: hiçbir şey kazanamadılar."},
 {t:"m",tr:1,q:"« Ça ne me dit rien » burada ne demek?",o:["Canım istemiyor.","Anlamıyorum.","Hiçbir şey duymuyorum."],a:0,e:"Bir teklifi kibarca reddetmenin yolu."},
 {t:"m",q:"Qu'est-ce qu'ils décident ?",o:["Aller au salon des jeux dimanche à 14 h","Aller au théâtre samedi soir","Visiter l'expo dimanche"],a:0,e:"« Ça marche ! » ile Tom pazar planını kabul ediyor."}
 ]},
{id:"karim",title:"Karim et l'escalade",sub:"Hikâye · depuis, il y a, pendant",
 s:[
 {fr:"Karim a trente-deux ans et il [habite|oturuyor] à Grenoble [depuis|-den beri] 2018.",tr:"Karim otuz iki yaşında ve 2018'den beri Grenoble'da oturuyor."},
 {fr:"[Pendant longtemps|Uzun süre boyunca], il [n'a jamais fait de sport|hiç spor yapmadı] : il [a travaillé|çalıştı] [dans un bureau|bir ofiste] [pendant huit ans|sekiz yıl boyunca], [sans bouger|hareket etmeden].",tr:"Uzun süre hiç spor yapmadı: sekiz yıl boyunca hareket etmeden bir ofiste çalıştı."},
 {fr:"[Il y a trois ans|Üç yıl önce], [un collègue|bir iş arkadaşı] [l'a invité|onu davet etti] dans [une salle d'escalade|bir tırmanış salonu].",tr:"Üç yıl önce bir iş arkadaşı onu bir tırmanış salonuna davet etti.",br:1},
 {fr:"Karim [a essayé|denedi]… et il [a adoré|bayıldı] !",tr:"Karim denedi… ve bayıldı!"},
 {fr:"[Depuis ce jour|O günden beri], il [grimpe|tırmanıyor] trois fois [par semaine|haftada].",tr:"O günden beri haftada üç kez tırmanıyor."},
 {fr:"[Au début|Başlangıçta], il [est souvent tombé|sık sık düştü] et il [n'a rien gagné|hiçbir şey kazanamadı] [aux concours|yarışmalarda].",tr:"Başlangıçta sık sık düştü ve yarışmalarda hiçbir şey kazanamadı.",br:1},
 {fr:"Mais il [a continué|devam etti]. [L'année dernière|Geçen yıl], il [a participé à|-e katıldı] [une compétition|bir müsabaka] régionale et il [a fini|bitirdi] [troisième|üçüncü].",tr:"Ama devam etti. Geçen yıl bölgesel bir müsabakaya katıldı ve üçüncü oldu."},
 {fr:"Aujourd'hui, Karim [n'est plus|artık değil] [un débutant|bir acemi] : [il donne des cours|ders veriyor] aux enfants [le mercredi|çarşambaları].",tr:"Bugün Karim artık acemi değil: çarşambaları çocuklara ders veriyor.",br:1},
 {fr:"Il [ne travaille plus|artık çalışmıyor] dans son [ancien|eski] bureau : il [a changé de métier|meslek değiştirdi] [il y a six mois|altı ay önce].",tr:"Artık eski ofisinde çalışmıyor: altı ay önce meslek değiştirdi."},
 {fr:"« [Personne ne|Hiç kimse] [naît|doğmaz] sportif, [dit-il|diyor]. [Il faut|Gerekir] [seulement|sadece] [commencer|başlamak]. »",tr:"“Kimse sporcu doğmaz,” diyor. “Sadece başlamak gerekir.”"}
 ],
 q:[
 {t:"m",q:"Depuis quand Karim habite-t-il à Grenoble ?",o:["Depuis 2018","Depuis trois ans","Depuis six mois"],a:0,e:"« il habite à Grenoble depuis 2018 »."},
 {t:"m",q:"Quand a-t-il découvert l'escalade ?",o:["Il y a trois ans","Il y a huit ans","L'année dernière"],a:0,e:"« Il y a trois ans, un collègue l'a invité »."},
 {t:"m",fix:1,q:"Vrai ou faux ? Au début, Karim a gagné beaucoup de concours.",o:["Vrai","Faux"],a:1,e:"« il n'a rien gagné »."},
 {t:"m",q:"Que fait Karim le mercredi ?",o:["Il donne des cours aux enfants","Il travaille dans un bureau","Il participe à des compétitions"],a:0,e:"« il donne des cours aux enfants le mercredi »."},
 {t:"m",fix:1,q:"Vrai ou faux ? Karim travaille encore dans son ancien bureau.",o:["Vrai","Faux"],a:1,e:"« Il ne travaille plus »: artık çalışmıyor. encore ↔ ne … plus."}
 ]}
];

const TESTPOOL1=[
 {t:"m",q:"Hier, nous ___ allés au cinéma.",o:["sommes","avons","êtes"],a:0,e:"aller, être alır."},
 {t:"m",q:"Elle a ___ un prix en 2019.",o:["reçu","recevu","reçoit"],a:0,e:"recevoir → reçu."},
 {t:"m",q:"Ils se ___ mariés il y a dix ans.",o:["sont","ont","sommes"],a:0,e:"Dönüşlü fiil → être."},
 {t:"m",q:"Je n'ai ___ compris. (hiçbir şey)",o:["rien","personne","plus"],a:0,e:"hiçbir şey → ne … rien."},
 {t:"m",q:"___ ne m'a téléphoné.",o:["Personne","Rien","Jamais"],a:0,e:"Hiç kimse aramadı → Personne ne …"},
 {t:"m",q:"Elle ne fume ___ : elle a arrêté en janvier.",o:["plus","rien","personne"],a:0,e:"Bıraktı, yani artık içmiyor → ne … plus."},
 {t:"m",q:"J'habite à Izmir ___ 2015.",o:["depuis","il y a","pendant"],a:0,e:"Hâlâ sürüyor → depuis."},
 {t:"m",q:"J'ai acheté ce vélo ___ deux ans.",o:["il y a","depuis","pendant"],a:0,e:"Tek seferlik, bitmiş → il y a: iki yıl önce."},
 {t:"m",q:"Hier, nous avons attendu le bus ___ vingt minutes.",o:["pendant","depuis","il y a"],a:0,e:"Sınırlı süre → pendant."},
 {t:"m",q:"Je n'ai vu ___ dans la rue.",o:["personne","rien","jamais"],a:0,e:"Participe'den sonra gelebilen tek olumsuzluk: personne."},
 {t:"m",q:"vivre fiilinin participe passé'si hangisi?",o:["vécu","vivu","vivé"],a:0,e:"vivre → vécu."},
 {t:"m",q:"Les filles sont ___ à 8 heures.",o:["arrivées","arrivés","arrivé"],a:0,e:"être ile uyum: dişil çoğul."},
 {t:"m",q:"— Tu as déjà fait de l'escalade ? — Non, je n'ai ___ fait d'escalade.",o:["jamais","rien","personne"],a:0,e:"déjà → ne … jamais."},
 {t:"m",tr:1,q:"« assister à un concert » ne demek?",o:["Bir konseri izlemek","Bir konsere yardım etmek","Konser vermek"],a:0,e:"assister à = katılmak, izlemek. Yalancı eşdeğer!"},
 {t:"m",tr:1,q:"« un comédien » kimdir?",o:["Oyuncu, aktör","Komedyen","Yönetmen"],a:0,e:"Komedyen = un humoriste."},
 {t:"m",tr:1,q:"« Il y a trois jours » ne demek?",o:["Üç gün önce","Üç gündür","Üç gün var"],a:0,e:"il y a + süre = … önce."}
];



