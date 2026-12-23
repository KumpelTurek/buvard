/* Buvard · Bölüm 3 verisi */
/* ===================== CONTENT: Bölüm 3 ===================== */
const CATS3=["Ev, apartman, komşu","Evin bölümleri","Ev eşyaları","Ev ilanı kelimeleri","Mahalle ve sokak","Karşılaştırma kelimeleri"];
const VOCAB3=[
["un appartement","daire","Notre appartement est au troisième étage.","Dairemiz üçüncü katta.",0],
["un immeuble","apartman, bina","Il y a dix familles dans cet immeuble.","Bu binada on aile var.",0],
["une maison","ev, müstakil ev","Ils ont une maison avec un jardin.","Bahçeli bir evleri var.",0],
["un studio","stüdyo daire","Mon premier studio était minuscule.","İlk stüdyo dairem minicikti.",0],
["une colocation","ev arkadaşlığı, paylaşılan ev","Je vis en colocation avec deux amis.","İki arkadaşımla aynı evi paylaşıyorum.",0],
["un voisin / une voisine","komşu","Ma voisine joue du piano le soir.","Komşum akşamları piyano çalıyor.",0],
["un étage","kat","À quel étage habites-tu ?","Kaçıncı katta oturuyorsun?",0],
["le rez-de-chaussée","zemin kat","La boulangerie est au rez-de-chaussée.","Fırın zemin katta.",0],
["emménager","(yeni eve) taşınmak, yerleşmek","Nous emménageons samedi prochain.","Önümüzdeki cumartesi yerleşiyoruz.",0],
["un locataire / une locataire","kiracı","Le nouveau locataire est très calme.","Yeni kiracı çok sakin.",0],
["un propriétaire / une propriétaire","ev sahibi","La propriétaire habite au-dessus.","Ev sahibi üst katta oturuyor.",0],

["une pièce","oda (evin bölümü)","C'est la pièce la plus claire.","Burası en aydınlık oda.",1],
["une chambre","yatak odası","Ma chambre donne sur la rue.","Odam sokağa bakıyor.",1],
["le salon","oturma odası","On regarde des films dans le salon.","Salonda film izliyoruz.",1],
["la cuisine","mutfak","La cuisine sent le café.","Mutfak kahve kokuyor.",1],
["la salle de bains","banyo","La salle de bains n'a pas de fenêtre.","Banyonun penceresi yok.",1],
["les toilettes (f.)","tuvalet","Les toilettes sont au bout du couloir.","Tuvalet koridorun sonunda.",1],
["le couloir","koridor","Il a laissé son vélo dans le couloir.","Bisikletini koridorda bırakmış.",1],
["un balcon","balkon","Je prends mon thé sur le balcon.","Çayımı balkonda içiyorum.",1],
["l'escalier (m.)","merdiven","L'escalier est vieux mais solide.","Merdiven eski ama sağlam.",1],
["un ascenseur","asansör","L'ascenseur est encore en panne.","Asansör yine bozuk.",1],

["un meuble","mobilya","Ce meuble vient de chez ma tante.","Bu mobilya halamdan geldi.",2],
["un lit","yatak","Le chat dort sur mon lit.","Kedi yatağımda uyuyor.",2],
["une table","masa","La table est trop grande pour nous.","Masa bizim için fazla büyük.",2],
["une chaise","sandalye","Il manque une chaise.","Bir sandalye eksik.",2],
["un canapé","kanepe","Tu peux dormir sur le canapé.","Kanepede uyuyabilirsin.",2],
["une armoire","gardırop, dolap","Mes manteaux sont dans l'armoire.","Paltolarım dolapta.",2],
["une étagère","raf","Pose le livre sur l'étagère.","Kitabı rafa koy.",2],
["un tapis","halı","Ma mère a choisi ce tapis.","Bu halıyı annem seçti.",2],
["une lampe","lamba","La lampe du bureau ne marche plus.","Masa lambası artık çalışmıyor.",2],
["un frigo","buzdolabı","Il n'y a rien dans le frigo.","Buzdolabında hiçbir şey yok.",2],
["une machine à laver","çamaşır makinesi","La machine à laver fait du bruit.","Çamaşır makinesi ses yapıyor.",2],

["une annonce","ilan","J'ai trouvé l'annonce sur internet.","İlanı internette buldum.",3],
["louer","kiralamak; kiraya vermek","Elle loue une chambre à un étudiant.","Bir öğrenciye oda kiraya veriyor.",3],
["le loyer","kira (bedeli)","Le loyer augmente chaque année.","Kira her yıl artıyor.",3],
["les charges (f.)","aidat, yan giderler","Les charges ne sont pas comprises.","Yan giderler dahil değil.",3],
["meublé(e)","eşyalı","Je cherche un studio meublé.","Eşyalı bir stüdyo arıyorum.",3],
["vide","boş, eşyasız","L'appartement est vide depuis juin.","Daire hazirandan beri boş.",3],
["lumineux / lumineuse","aydınlık","Le salon est très lumineux.","Salon çok aydınlık.",3],
["sombre","karanlık, loş","L'entrée est un peu sombre.","Giriş biraz loş.",3],
["calme","sakin, sessiz","C'est une rue calme.","Sakin bir sokak.",3],
["bruyant(e)","gürültülü","Le boulevard est bruyant la nuit.","Bulvar geceleri gürültülü.",3],
["en bon état","iyi durumda","Les fenêtres sont en bon état.","Pencereler iyi durumda.",3],
["libre à partir de","-den itibaren boş","La chambre est libre à partir du 1er mars.","Oda 1 Marttan itibaren boş.",3],

["un quartier","mahalle, semt","Mon quartier change vite.","Mahallem hızla değişiyor.",4],
["une rue","sokak","Notre rue est très étroite.","Sokağımız çok dar.",4],
["une place","meydan","Le marché est sur la place.","Pazar meydanda.",4],
["un trottoir","kaldırım","Le trottoir est plein de feuilles.","Kaldırım yaprak dolu.",4],
["un pont","köprü","On traverse le pont à pied.","Köprüyü yürüyerek geçiyoruz.",4],
["une mairie","belediye binası","La mairie ferme à dix-sept heures.","Belediye saat beşte kapanıyor.",4],
["une bibliothèque","kütüphane","Je travaille mieux à la bibliothèque.","Kütüphanede daha iyi çalışıyorum.",4],
["un commerce","dükkân, işletme","Il y a peu de commerces ici.","Burada az dükkân var.",4],
["les transports (m.)","ulaşım, toplu taşıma","Les transports sont gratuits le dimanche.","Pazar günleri ulaşım ücretsiz.",4],
["un espace vert","yeşil alan","Les enfants ont besoin d'espaces verts.","Çocukların yeşil alana ihtiyacı var.",4],

["plus … que","-den daha","Le bus est plus lent que le métro.","Otobüs metrodan daha yavaş.",5],
["moins … que","-den daha az","Ici, les loyers sont moins élevés qu'au centre.","Burada kiralar merkezdekinden daha düşük.",5],
["aussi … que","-kadar (sıfatla)","Ma chambre est aussi grande que la tienne.","Odam seninki kadar büyük.",5],
["autant de … que","-kadar (isimle)","Il y a autant de cafés que de restaurants.","Restoran kadar kafe var.",5],
["meilleur(e)","daha iyi (isim için)","Ce boulanger fait un meilleur pain.","Bu fırıncı daha iyi ekmek yapıyor.",5],
["mieux","daha iyi (fiil için)","On dort mieux à la campagne.","Kırsalda daha iyi uyunuyor.",5],
["pire","daha kötü","Le bruit est pire en été.","Gürültü yazın daha kötü.",5],
["pareil / pareille","aynı, benzer","Nos deux cuisines sont pareilles.","İki mutfağımız da aynı.",5],
["presque","neredeyse","Le salon est presque vide.","Salon neredeyse boş.",5]
].map(a=>({fr:a[0],tr:a[1],ex:a[2],exTr:a[3],cat:a[4]}));

const GRAMMAR3=[
{id:"rel",tt:"İki cümleyi bağlamak",title:"qui, que, où",sub:"Yanımda oturan adam, aldığım kitap, yaşadığım sokak demek.",
 html:`<p>İki cümleyi tek cümlede birleştirir, aynı ismi iki kez söylemekten kurtarır. Türkçede çoğunlukla <b>-en, -diği</b> ekleriyle karşılanır.</p>
 <div class="tw"><table><tr><th></th><th>Görevi</th><th>Arkasından gelen</th><th>Örnek</th></tr>
 <tr><td class="fr"><b>qui</b></td><td>özne</td><td>fiil</td><td class="fr">la voisine <b>qui</b> chante</td></tr>
 <tr><td class="fr"><b>que / qu'</b></td><td>nesne</td><td>özne + fiil</td><td class="fr">le film <b>que</b> tu regardes</td></tr>
 <tr><td class="fr"><b>où</b></td><td>yer ya da zaman</td><td>özne + fiil</td><td class="fr">la ville <b>où</b> je vis, le jour <b>où</b> il est parti</td></tr></table></div>
 <ul><li><em>que</em> sesli harften önce <em>qu'</em> olur: <em>le pull qu'elle porte</em>. <em>qui</em> <b>hiç</b> kısalmaz: <em>l'ami qui arrive</em>.</li>
 <li>İsim insan da olabilir eşya da, fark etmez. Seçimi görev belirler.</li>
 <li>Zamanda da <em>où</em> gelir, <em>quand</em> değil: <em>l'année <b>où</b> je suis né</em>.</li></ul>
 <h3>Hızlı test</h3>
 <p>Boşluktan hemen sonra fiil mi var? <em>qui</em>. Yeni bir özne mi var? <em>que</em> ya da <em>où</em>. Yer veya zaman söylüyorsa <em>où</em>.</p>
 <p class="tip"><b>Okuma ipucu:</b> Türkçeye çevirirken bağlacın sağındaki parçayı ismin önüne al: <em>le bus que je prends</em> = bindiğim otobüs.</p>`,
 ex:[
 {t:"m",q:"J'ai un voisin ___ joue du violon.",o:["qui","que","où"],a:0,e:"Arkasında fiil (joue) var → özne → qui."},
 {t:"m",q:"C'est la lampe ___ j'ai achetée hier.",o:["que","qui","où"],a:0,e:"Arkasında yeni özne (j') var, lamba nesne → que."},
 {t:"m",q:"Voilà le café ___ nous déjeunons le lundi.",o:["où","que","qui"],a:0,e:"Yer: orada öğle yemeği yiyoruz → où."},
 {t:"m",q:"Le tapis ___ elle a choisi est rouge.",o:["qu'","qui","où"],a:0,e:"Nesne, sesli harften önce: qu'elle."},
 {t:"m",q:"Je me souviens du jour ___ il a neigé.",o:["où","quand","que"],a:0,e:"Zaman isminden (jour) sonra où gelir."},
 {t:"m",q:"Les étudiants ___ habitent ici sont sympas.",o:["qui","qu'","où"],a:0,e:"habitent fiilinin öznesi → qui. qui kısalmaz."},
 {t:"w",q:"Tamamla: La rue ___ je gare ma voiture est étroite.",a:["où"],e:"Arabayı orada park ediyorum: yer → où."},
 {t:"w",q:"Birleştir: J'ai un chat. Ce chat dort toute la journée. → J'ai un chat ___ dort toute la journée.",a:["qui"],e:"Kedi, dort fiilinin öznesi → qui."},
 {t:"w",q:"Birleştir: C'est un gâteau. Tu adores ce gâteau. → C'est un gâteau ___ tu adores.",a:["que"],e:"Kek nesne, özne tu → que."},
 {t:"m",tr:1,q:"« la maison que mes parents ont vendue » ne demek?",o:["anne babamın sattığı ev","anne babamı satan ev","anne babamın oturduğu ev"],a:0,e:"que: ev, satılan şey (nesne)."},
 {t:"m",tr:1,q:"« l'ami qui m'attend » ne demek?",o:["beni bekleyen arkadaş","beklediğim arkadaş","beklediğim yerdeki arkadaş"],a:0,e:"qui: bekleyen kişi arkadaş (özne)."},
 {t:"m",q:"Hangisi doğru?",o:["le livre que je lis","le livre qui je lis","le livre où je lis"],a:0,e:"Kitap nesne, özne je → que."}
 ]},
{id:"comp",tt:"Karşılaştırma",title:"plus, moins, aussi … que",sub:"Daha büyük, daha az gürültülü, onun kadar pahalı.",
 html:`<p>İki şeyi karşılaştırırken neyi karşılaştırdığına bak: sıfat mı, isim mi, fiil mi?</p>
 <div class="tw"><table><tr><th></th><th>Sıfat / zarf</th><th>İsim</th><th>Fiil</th></tr>
 <tr><td>+ daha</td><td class="fr"><b>plus</b> calme <b>que</b></td><td class="fr"><b>plus de</b> bruit <b>que</b></td><td class="fr">il dort <b>plus que</b> moi</td></tr>
 <tr><td>− daha az</td><td class="fr"><b>moins</b> calme <b>que</b></td><td class="fr"><b>moins de</b> bruit <b>que</b></td><td class="fr">il dort <b>moins que</b> moi</td></tr>
 <tr><td>= kadar</td><td class="fr"><b>aussi</b> calme <b>que</b></td><td class="fr"><b>autant de</b> bruit <b>que</b></td><td class="fr">il dort <b>autant que</b> moi</td></tr></table></div>
 <h3>İki istisna</h3>
 <ul><li><em>bon</em> → <em>meilleur(e)(s)</em>. İsmi niteler, isme uyar: <em>une <b>meilleure</b> idée</em>.</li>
 <li><em>bien</em> → <em>mieux</em>. Fiili niteler, hiç değişmez: <em>elle cuisine <b>mieux</b></em>.</li></ul>
 <ul><li><em>plus bon</em> ve <em>plus bien</em> karşılaştırmada <b>kullanılmaz</b>.</li>
 <li><em>que</em>'den sonra kişi gelirse vurgulu zamir: <em>que <b>moi</b>, toi, lui, elle, nous, vous, eux, elles</em>.</li>
 <li><em>que</em> sesli harften önce <em>qu'</em>: <em>plus grand <b>qu'</b>avant</em>.</li></ul>
 <p class="tip"><b>Okuma ipucu:</b> <em>aussi</em> tek başına “de, da” demektir. Arkasında sıfat ve <em>que</em> varsa “kadar” olur: <em>aussi cher que</em> = kadar pahalı.</p>`,
 ex:[
 {t:"m",q:"Mon frère a 20 ans, j'ai 17 ans : il est ___ âgé que moi.",o:["plus","moins","autant"],a:0,e:"20 > 17 → plus âgé."},
 {t:"m",q:"Cette chaise coûte 30 €, l'autre aussi : elle est ___ chère que l'autre.",o:["aussi","autant","plus"],a:0,e:"Eşitlik + sıfat → aussi."},
 {t:"m",q:"Il y a ___ voitures le dimanche que le lundi. (−)",o:["moins de","moins","moins des"],a:0,e:"İsimle: moins de + isim."},
 {t:"m",q:"J'ai ___ livres que toi. (=)",o:["autant de","aussi de","autant"],a:0,e:"Eşitlik + isim → autant de."},
 {t:"m",q:"Ta soupe est ___ que ma soupe. (bon, +)",o:["meilleure","mieux","plus bonne"],a:0,e:"bon → meilleur; soupe dişil → meilleure."},
 {t:"m",q:"Tu chantes ___ que moi. (bien, +)",o:["mieux","meilleur","plus bien"],a:0,e:"Fiili niteliyor → mieux."},
 {t:"m",q:"Elle travaille ___ que son collègue. (=)",o:["autant","aussi","autant de"],a:0,e:"Eşitlik + fiil → autant que."},
 {t:"w",q:"Tamamla (−): Le train est ___ rapide que l'avion.",a:["moins"],e:"Tren uçaktan daha az hızlı → moins."},
 {t:"w",q:"Tamamla (=): Ce lit est ___ confortable que le canapé.",a:["aussi"],e:"Eşitlik + sıfat → aussi."},
 {t:"m",q:"Hangisi doğru?",o:["Il est plus grand que moi.","Il est plus grand que je.","Il est plus grand de moi."],a:0,e:"que'den sonra vurgulu zamir: moi."},
 {t:"m",tr:1,q:"« Il y a moins de bruit qu'avant. » ne demek?",o:["Eskisinden daha az gürültü var.","Eskisi kadar gürültü var.","Eskiden daha az gürültü vardı."],a:0,e:"moins de + isim + qu'avant."}
 ]},
{id:"poss",tt:"Benimki, seninki",title:"le mien, le tien",sub:"İsmi tekrar etmeden bir şeyin kimin olduğunu söylemek.",
 html:`<p><em>ma chambre</em> “odam” demek, <em>la mienne</em> “benimki”. İsmi tekrar etmemek için kullanılır ve <b>sahip olunan şeye</b> uyar, sahibine değil.</p>
 <div class="tw dar"><table><tr><th></th><th>eril tekil</th><th>dişil tekil</th><th>eril çoğul</th><th>dişil çoğul</th></tr>
 <tr><td>benim</td><td class="fr">le mien</td><td class="fr">la mienne</td><td class="fr">les miens</td><td class="fr">les miennes</td></tr>
 <tr><td>senin</td><td class="fr">le tien</td><td class="fr">la tienne</td><td class="fr">les tiens</td><td class="fr">les tiennes</td></tr>
 <tr><td>onun</td><td class="fr">le sien</td><td class="fr">la sienne</td><td class="fr">les siens</td><td class="fr">les siennes</td></tr>
 <tr><td>bizim</td><td class="fr">le nôtre</td><td class="fr">la nôtre</td><td class="fr" colspan="2">les nôtres</td></tr>
 <tr><td>sizin</td><td class="fr">le vôtre</td><td class="fr">la vôtre</td><td class="fr" colspan="2">les vôtres</td></tr>
 <tr><td>onların</td><td class="fr">le leur</td><td class="fr">la leur</td><td class="fr" colspan="2">les leurs</td></tr></table></div>
 <ul><li>Artikel hep başta: <em>Voici ton café, et voilà <b>le mien</b>.</em></li>
 <li><em>la clé de Marc</em> → <em>la <b>sienne</b></em>: Marc erkek ama <em>clé</em> dişil.</li>
 <li><em>notre, votre</em> şapkasız; <em>le nôtre, le vôtre</em> şapkalı.</li>
 <li><em>à</em> ve <em>de</em> ile artikel birleşir: <em>je pense <b>au tien</b>, on parle <b>du nôtre</b></em>.</li></ul>
 <p class="tip"><b>Okuma ipucu:</b> <em>le mien, la tienne</em> görünce geriye dön, aynı cinsiyetteki son ismi bul. Neyden bahsettiğini o söyler.</p>`,
 ex:[
 {t:"m",q:"Ta cuisine est grande, ___ est toute petite. (ma cuisine)",o:["la mienne","le mien","ma mienne"],a:0,e:"cuisine dişil tekil → la mienne."},
 {t:"m",q:"Voici mon vélo. Où est ___ ? (ton vélo)",o:["le tien","la tienne","ton"],a:0,e:"vélo eril tekil → le tien."},
 {t:"m",q:"Ces clés sont à Paul ? — Oui, ce sont ___.",o:["les siennes","les siens","la sienne"],a:0,e:"clés dişil çoğul → les siennes. Paul'ün erkek olması fark etmez."},
 {t:"m",q:"Notre balcon est au sud, et ___ ? (votre balcon)",o:["le vôtre","le votre","la vôtre"],a:0,e:"balcon eril; zamirde şapka var: le vôtre."},
 {t:"m",q:"Nos voisins ont un chien. Notre chien est petit, ___ est énorme.",o:["le leur","leur","les leurs"],a:0,e:"Onların köpeği: eril tekil → le leur."},
 {t:"w",q:"Zamirle yaz: mes chaussures → les ___",a:["miennes"],e:"chaussures dişil çoğul → les miennes."},
 {t:"w",q:"Zamirle yaz: ton ordinateur → le ___",a:["tien"],e:"ordinateur eril tekil → le tien."},
 {t:"m",tr:1,q:"« Ma chambre est plus claire que la sienne. » ne demek?",o:["Benim odam onunkinden daha aydınlık.","Onun odası benimkinden daha aydınlık.","Benim odam seninkinden daha aydınlık."],a:0,e:"la sienne = onunki."},
 {t:"m",q:"Mon téléphone ne marche plus. Je peux utiliser ___ ?",o:["le tien","la tienne","les tiens"],a:0,e:"téléphone eril tekil → le tien."}
 ]}
];

const TEXTS3=[
{id:"annonces",title:"Trois annonces pour Elif",sub:"İlan · karşılaştırma, ev kelimeleri",
 s:[
 {fr:"Elif [cherche|arıyor] [un logement|kalacak bir yer] à Nantes pour son année d'études, et elle [hésite entre|arasında kararsız] trois [annonces|ilanlar].",tr:"Elif, öğrenim yılı için Nantes'ta kalacak bir yer arıyor ve üç ilan arasında kararsız."},
 {fr:"La première est [un studio meublé|eşyalı bir stüdyo] de 18 m², [au cinquième étage|beşinci katta] [sans ascenseur|asansörsüz], près de l'université.",tr:"İlki, üniversitenin yakınında, asansörsüz beşinci katta 18 m²'lik eşyalı bir stüdyo.",br:1},
 {fr:"Il est petit mais très [lumineux|aydınlık], et [le loyer|kira] est de 480 euros.",tr:"Küçük ama çok aydınlık, kirası da 480 avro."},
 {fr:"La deuxième est une chambre [en colocation|ev paylaşımlı] dans une maison avec un jardin.",tr:"İkincisi, bahçeli bir evde paylaşımlı bir oda.",br:1},
 {fr:"Elle est [moins chère que|-den daha ucuz] le studio, 350 euros, mais [il faut|gerekiyor] [quarante minutes|kırk dakika] [de tram|tramvayla] [pour aller|gitmek için] en cours.",tr:"Stüdyodan daha ucuz, 350 avro, ama derse gitmek için tramvayla kırk dakika gerekiyor."},
 {fr:"La troisième est un appartement [vide|eşyasız] de deux [pièces|oda], plus grand que le studio, [en plein centre|tam merkezde].",tr:"Üçüncüsü, stüdyodan daha büyük, tam merkezde, iki odalı eşyasız bir daire.",br:1},
 {fr:"[Malheureusement|Ne yazık ki], il [coûte|tutuyor (fiyat)] 690 euros et la rue est très [bruyante|gürültülü] le week-end.",tr:"Ne yazık ki 690 avro ve sokak hafta sonları çok gürültülü."},
 {fr:"Elif n'a pas de [meubles|mobilya] et elle ne veut pas [dépenser|harcamak] plus de 500 euros.",tr:"Elif'in mobilyası yok ve 500 avrodan fazla harcamak istemiyor.",br:1},
 {fr:"Elle [se lève|kalkar] tard et elle [déteste|nefret eder] les longs [trajets|yolculuklar].",tr:"Geç kalkıyor ve uzun yolculuklardan nefret ediyor."},
 {fr:"[Finalement|Sonunda], elle [a choisi|seçti] l'annonce [qui|(-en, -an)] lui [ressemble|benziyor] le plus. Et les cinq étages ? « Ça [remplace|yerini tutar] la salle de sport ! »",tr:"Sonunda ona en çok benzeyen ilanı seçti. Peki ya beş kat? “Spor salonunun yerini tutar!”"}
 ],
 q:[
 {t:"m",q:"Quel logement Elif a-t-elle choisi ?",o:["Le studio","La chambre en colocation","L'appartement du centre"],a:0,e:"Eşyalı, 500 avronun altında, okula yakın ve beş kat: stüdyo."},
 {t:"m",q:"Pourquoi l'appartement du centre ne convient-il pas ?",o:["Il est vide et trop cher","Il est trop petit","Il est loin du centre"],a:0,e:"Elif'in mobilyası yok ve sınırı 500 avro; daire eşyasız ve 690 avro."},
 {t:"m",fix:1,q:"Vrai ou faux ? La chambre en colocation est plus chère que le studio.",o:["Vrai","Faux"],a:1,e:"« moins chère que le studio »: 350 < 480."},
 {t:"m",q:"Quel est le problème de la colocation pour Elif ?",o:["Le trajet est long","Il n'y a pas de jardin","Le loyer est de 500 euros"],a:0,e:"Kırk dakika tramvay; Elif uzun yolculuklardan nefret ediyor."},
 {t:"m",tr:1,q:"« Ça remplace la salle de sport ! » derken neyi kastediyor?",o:["Merdiven çıkmayı","Üniversitedeki spor salonunu","Tramvaya koşmayı"],a:0,e:"Asansörsüz beşinci kat: her gün spor."},
 {t:"m",q:"Le studio est ___",o:["petit et lumineux","grand et sombre","petit et bruyant"],a:0,e:"« Il est petit mais très lumineux »."}
 ]},
{id:"voisins",title:"Tu ne vas pas me croire",sub:"Mesaj · qui, que, où, iyelik zamirleri",
 s:[
 {fr:"[Salut|Selam] Kerem ! [Ça y est|Oldu işte], [j'ai emménagé|taşındım] samedi dans mon nouvel appartement.",tr:"Selam Kerem! Oldu işte, cumartesi yeni daireme taşındım."},
 {fr:"L'immeuble est vieux, mais les gens [qui|(-en, -an)] y habitent sont [adorables|çok tatlı].",tr:"Bina eski ama orada oturan insanlar çok tatlı."},
 {fr:"[Au rez-de-chaussée|Zemin katta], il y a madame Roche, une dame de 80 ans [qui court|koşan] [tous les matins|her sabah].",tr:"Zemin katta, her sabah koşan 80 yaşında bir hanım, madam Roche var.",br:1},
 {fr:"Elle est [plus sportive que|-den daha sportif] moi, [ce n'est pas difficile|zor değil], je sais.",tr:"Benden daha sportif, biliyorum, zor değil."},
 {fr:"[Au-dessus|Üstte], il y a [un musicien|bir müzisyen] [que|(-diği)] je n'ai jamais vu, mais que j'entends [tous les soirs|her akşam].",tr:"Üst katta hiç görmediğim ama her akşam duyduğum bir müzisyen var."},
 {fr:"Et [hier soir|dün akşam], [quelqu'un|biri] [a frappé|kapıyı çaldı] : c'était le voisin [d'en face|karşıdaki], avec [un colis|bir koli].",tr:"Dün akşam da biri kapıyı çaldı: elinde bir koliyle karşı komşuydu.",br:1},
 {fr:"« [Ce colis|bu koli] est à vous ? — Non, [le mien|benimki] est [déjà arrivé|çoktan geldi]. »",tr:"“Bu koli sizin mi?” “Hayır, benimki çoktan geldi.”"},
 {fr:"On [a regardé|baktık] le nom : c'était [le tien|seninki] ! Tu [as donné|vermişsin] mon adresse pour [ta commande|siparişin] ?",tr:"İsme baktık: seninkiydi! Siparişin için benim adresimi mi verdin?"},
 {fr:"[Bref|Neyse], le colis est dans l'entrée, [là où|orada, nerede ki] je pose [mes clés|anahtarlarım], et il est [presque aussi grand que|neredeyse … kadar büyük] mon frigo.",tr:"Neyse, koli girişte, anahtarlarımı koyduğum yerde ve neredeyse buzdolabım kadar büyük.",br:1},
 {fr:"[Viens le chercher|Gel al] vite, [sinon|yoksa] [je l'ouvre|açarım] ! [Bises|öpüyorum], Defne",tr:"Çabuk gel al, yoksa açarım! Öpüyorum, Defne"}
 ],
 q:[
 {t:"m",q:"Qui court tous les matins ?",o:["Madame Roche","Defne","Le musicien"],a:0,e:"« une dame de 80 ans qui court tous les matins »."},
 {t:"m",fix:1,q:"Vrai ou faux ? Defne a déjà rencontré le musicien.",o:["Vrai","Faux"],a:1,e:"« un musicien que je n'ai jamais vu »: hiç görmedi, sadece duyuyor."},
 {t:"m",q:"À qui est le colis ?",o:["À Kerem","À Defne","Au voisin d'en face"],a:0,e:"« c'était le tien ! »: mesaj Kerem'e yazılmış, koli onun."},
 {t:"m",q:"« le mien est déjà arrivé » : le mien = ?",o:["mon colis","mon voisin","mon nom"],a:0,e:"Hemen önceki eril isim: le colis."},
 {t:"m",q:"Où est le colis maintenant ?",o:["Dans l'entrée","Dans le frigo","Chez madame Roche"],a:0,e:"« le colis est dans l'entrée »."},
 {t:"m",tr:1,q:"« sinon je l'ouvre » ne demek?",o:["yoksa onu açarım","açtım bile","istersen açarım"],a:0,e:"sinon = yoksa; l' = le colis."}
 ]},
{id:"quartier3",title:"Le café qui a remplacé la banque",sub:"Yazı · eskiden ve şimdi, karşılaştırma",
 s:[
 {fr:"[Il y a dix ans|On yıl önce], personne ne [traversait|geçmezdi] la place des Tanneurs [après 18 heures|18'den sonra].",tr:"On yıl önce kimse saat 18'den sonra Tanneurs Meydanı'ndan geçmezdi."},
 {fr:"Il y avait une banque, [un parking|bir otopark] et [des trottoirs|kaldırımlar] vides.",tr:"Bir banka, bir otopark ve boş kaldırımlar vardı."},
 {fr:"[Aujourd'hui|bugün], [la banque|banka] est un café [où|(-diği yer)] les étudiants [travaillent|çalışıyor] [jusqu'à|-e kadar] [minuit|gece yarısı].",tr:"Bugün banka, öğrencilerin gece yarısına kadar çalıştığı bir kafe.",br:1},
 {fr:"[À la place du|-in yerinde] parking, la mairie [a créé|yaptı] un petit [espace vert|yeşil alan] que les familles [adorent|bayılıyor].",tr:"Otoparkın yerine belediye, ailelerin çok sevdiği küçük bir yeşil alan yaptı."},
 {fr:"Il y a [moins de|daha az] voitures et [beaucoup plus de|çok daha fazla] [vélos|bisiklet].",tr:"Daha az araba ve çok daha fazla bisiklet var."},
 {fr:"[Tout le monde|Herkes] [n'est pas|değil] content, [pourtant|yine de].",tr:"Yine de herkes memnun değil.",br:1},
 {fr:"« C'est [plus joli|daha güzel], [d'accord|tamam], mais [mon loyer|kiram] [a doublé|iki katına çıktı] », dit Hugo, qui habite ici [depuis|-den beri] 2009.",tr:"2009'dan beri burada oturan Hugo “Daha güzel, tamam, ama kiram iki katına çıktı” diyor."},
 {fr:"Sa voisine Inès [n'est pas de cet avis|aynı fikirde değil] : « Je [dors mieux|daha iyi uyuyorum], il y a moins de bruit la nuit. »",tr:"Komşusu Inès aynı fikirde değil: “Daha iyi uyuyorum, geceleri daha az gürültü var.”"},
 {fr:"Et le café ? [Les prix|Fiyatlar] sont [aussi élevés que|kadar yüksek] dans le centre, mais [le gâteau au citron|limonlu kek] est [meilleur|daha iyi].",tr:"Ya kafe? Fiyatlar merkezdeki kadar yüksek ama limonlu kek daha iyi.",br:1},
 {fr:"Dans [l'ancien coffre|eski kasa] de la banque, on [garde|saklıyor] maintenant [le chocolat|çikolata]. [La serrure|Kilit], [elle|o ise], [marche encore|hâlâ çalışıyor].",tr:"Bankanın eski kasasında şimdi çikolata saklanıyor. Kilit ise hâlâ çalışıyor."}
 ],
 q:[
 {t:"m",q:"Qu'est-ce qui a remplacé le parking ?",o:["Un espace vert","Un café","Une mairie"],a:0,e:"« À la place du parking … un petit espace vert ». Kafe bankanın yerinde."},
 {t:"m",q:"Pourquoi Hugo n'est-il pas content ?",o:["Il paie un loyer plus cher","Il dort mal","Il n'aime pas les vélos"],a:0,e:"« mon loyer a doublé »: kira iki katı."},
 {t:"m",fix:1,q:"Vrai ou faux ? Pour Inès, les nuits sont plus calmes qu'avant.",o:["Vrai","Faux"],a:0,e:"« il y a moins de bruit la nuit »."},
 {t:"m",q:"Au café, les prix sont ___ dans le centre.",o:["les mêmes que","plus bas que","plus élevés que"],a:0,e:"aussi élevés que = aynı seviyede."},
 {t:"m",q:"Que garde-t-on dans l'ancien coffre ?",o:["Du chocolat","De l'argent","Des gâteaux au citron"],a:0,e:"« on garde maintenant le chocolat »."},
 {t:"m",tr:1,q:"« l'ancien coffre de la banque » ne demek?",o:["bankanın eski (önceki) kasası","antika bir banka","bankanın yeni kasası"],a:0,e:"ancien isimden önce: önceki, artık o işte kullanılmayan."}
 ]}
];

const TESTPOOL3=[
 {t:"m",k:"rel",q:"Le bus ___ passe devant chez moi est toujours en retard.",o:["qui","que","où","qu'"],a:0,e:"passe fiilinin öznesi → qui."},
 {t:"m",k:"rel",q:"Les photos ___ il a prises sont magnifiques.",o:["qu'","qui","où","quand"],a:0,e:"Nesne, sesli harften önce → qu'il."},
 {t:"m",k:"rel",q:"L'hiver ___ nous avons emménagé, il faisait très froid.",o:["où","que","qui","quand"],a:0,e:"Zaman ismi (l'hiver) → où."},
 {t:"m",k:"rel",q:"C'est un quartier ___ je ne connais pas.",o:["que","où","qui","dont"],a:0,e:"connaître bir nesne alır: mahalleyi tanımak → que."},
 {t:"m",k:"comp",q:"Il y a ___ commerces dans ma rue que dans la tienne. (=)",o:["autant de","aussi","autant","aussi de"],a:0,e:"Eşitlik + isim → autant de."},
 {t:"m",k:"comp",q:"Hier il pleuvait, et aujourd'hui, avec la tempête, c'est encore ___.",o:["pire","mieux","aussi","autant"],a:0,e:"Hava daha da kötü → pire."},
 {t:"m",k:"comp",q:"On voit ___ depuis le balcon.",o:["mieux","meilleur","meilleure","plus bon"],a:0,e:"Fiili (voit) niteliyor → mieux."},
 {t:"m",k:"comp",q:"C'est une ___ solution que la première. (+)",o:["meilleure","mieux","plus bonne","meilleur"],a:0,e:"solution dişil; bon → meilleure."},
 {t:"m",k:"poss",q:"J'ai mes clés, mais Julie a oublié ___.",o:["les siennes","les siens","la sienne","les leurs"],a:0,e:"clés dişil çoğul, tek kişinin → les siennes."},
 {t:"m",k:"poss",q:"Votre immeuble a un ascenseur, ___ n'en a pas. (notre immeuble)",o:["le nôtre","le notre","la nôtre","les nôtres"],a:0,e:"immeuble eril tekil; zamirde şapka → le nôtre."},
 {t:"m",k:"voc3",tr:1,q:"« un appartement meublé » ne demek?",o:["eşyalı daire","boş daire","aydınlık daire","paylaşımlı daire"],a:0,e:"meublé = eşyalı, vide = eşyasız."},
 {t:"m",k:"voc3",q:"La personne qui loue un appartement et paie le loyer est ___.",o:["le locataire","le propriétaire","le voisin","le salon"],a:0,e:"Kirayı ödeyen: le locataire (kiracı)."}
];
