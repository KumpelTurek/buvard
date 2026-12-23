/* Buvard · Bölüm 2 verisi */
/* ===================== CONTENT: Bölüm 2 ===================== */
const CATS2=["Hatırlamak ve anlatmak","Çocukluk ve eski günler","Duygular ve yorumlar","Beş duyu","Deniz ve plaj","Dağ ve kır","Hava durumu","Karıştırılan küçük kelimeler"];
const VOCAB2=[
["un souvenir","anı; hatıra eşyası","J'ai un bon souvenir de ce voyage.","Bu yolculuktan güzel bir anım var.",0],
["se souvenir de","-i hatırlamak","Je me souviens de mon école.","Okulumu hatırlıyorum.",0],
["se rappeler","hatırlamak","Je me rappelle son prénom.","Adını hatırlıyorum.",0],
["oublier","unutmak","J'ai oublié mes clés.","Anahtarlarımı unuttum.",0],
["la mémoire","hafıza, bellek","Elle a une bonne mémoire.","Hafızası iyidir.",0],
["raconter","anlatmak","Raconte-moi ton voyage.","Bana yolculuğunu anlat.",0],
["l'enfance (f.)","çocukluk","J'ai passé mon enfance à Bursa.","Çocukluğumu Bursa'da geçirdim.",1],
["la jeunesse","gençlik","Dans sa jeunesse, il voyageait beaucoup.","Gençliğinde çok seyahat ederdi.",1],
["l'adolescence (f.)","ergenlik","Il parle peu de son adolescence.","Ergenliğinden pek söz etmez.",1],
["une époque","dönem, devir","À cette époque, on n'avait pas de portable.","O dönemde cep telefonumuz yoktu.",1],
["autrefois","eskiden","Autrefois, la vie était plus simple.","Eskiden hayat daha basitti.",1],
["un anniversaire","doğum günü; yıl dönümü","C'est l'anniversaire de ma mère.","Annemin doğum günü.",1],
["un jouet","oyuncak","C'était mon jouet préféré.","En sevdiğim oyuncaktı.",1],
["les vacances (f.)","tatil","Nous partions en vacances en août.","Ağustosta tatile giderdik.",4],

["nostalgique","nostaljik, özlem dolu","Je suis nostalgique de cette époque.","O dönemi özlemle anıyorum.",0],
["inoubliable","unutulmaz","C'était un voyage inoubliable.","Unutulmaz bir yolculuktu.",2],
["agréable","hoş, keyifli","Nous avons passé une soirée agréable.","Keyifli bir akşam geçirdik.",2],
["drôle","komik, eğlenceli","Mon oncle était très drôle.","Amcam çok komikti.",2],
["heureux / heureuse","mutlu","Elle était heureuse à la campagne.","Kırsalda mutluydu.",2],
["joyeux / joyeuse","neşeli","C'était une fête joyeuse.","Neşeli bir kutlamaydı.",2],
["triste","üzgün, hüzünlü","Il était triste de partir.","Ayrılacağı için üzgündü.",2],
["horrible","berbat, korkunç","Le temps était horrible.","Hava berbattı.",2],
["mauvais(e)","kötü","J'ai un mauvais souvenir de cet hôtel.","O otelden kötü bir anım var.",2],
["magnifique","muhteşem","Le paysage est magnifique.","Manzara muhteşem.",2],
["ancien / ancienne","eski: isimden önce “önceki”, sonra “antika”","C'est mon ancienne école.","Burası benim eski okulum.",7],
["propre","isimden önce “kendi”, sonra “temiz”","J'ai ma propre chambre.","Kendi odam var.",7],

["le goût","tat","J'adore le goût de ce gâteau.","Bu pastanın tadına bayılıyorum.",3],
["l'odorat (m.)","koku alma duyusu","Le chien a un très bon odorat.","Köpeğin koku alma duyusu çok iyidir.",3],
["l'ouïe (f.)","işitme duyusu","Il a perdu l'ouïe.","İşitme duyusunu kaybetti.",3],
["le toucher","dokunma duyusu","Le toucher est important pour les bébés.","Dokunma bebekler için önemlidir.",3],
["la vue","görme duyusu; manzara","Il y a une belle vue sur la mer.","Güzel bir deniz manzarası var.",3],
["une odeur","koku","J'aime l'odeur du café.","Kahve kokusunu severim.",3],
["le bruit","ses, gürültü","J'entends le bruit de la pluie.","Yağmurun sesini duyuyorum.",3],
["sentir","koklamak; kokmak; hissetmek","Ça sent bon !","Güzel kokuyor!",3],
["goûter","tadına bakmak","Tu veux goûter ma soupe ?","Çorbamın tadına bakmak ister misin?",3],
["entendre","duymak","Je n'entends rien.","Hiçbir şey duymuyorum.",3],

["la plage","plaj","Les enfants jouent sur la plage.","Çocuklar plajda oynuyor.",4],
["le sable","kum","Le sable est très chaud.","Kum çok sıcak.",4],
["la vague","dalga","Les vagues sont énormes.","Dalgalar kocaman.",4],
["la côte","kıyı, sahil","Nous avons visité la côte ouest.","Batı kıyısını gezdik.",4],
["une île","ada","La Corse est une île.","Korsika bir adadır.",4],
["le coquillage","deniz kabuğu","Elle ramasse des coquillages.","Deniz kabuğu topluyor.",4],
["le rocher","kaya","Il est monté sur un rocher.","Bir kayanın üstüne çıktı.",4],
["la mouette","martı","Les mouettes volent au-dessus du port.","Martılar limanın üstünde uçuyor.",4],
["se baigner","denize girmek, yüzmek","On se baigne tous les matins.","Her sabah denize giriyoruz.",4],
["le bord de la mer","deniz kenarı","Ils ont une maison au bord de la mer.","Deniz kenarında bir evleri var.",4],

["le champ","tarla","Il travaille dans les champs.","Tarlalarda çalışıyor.",5],
["la ferme","çiftlik","Mes grands-parents avaient une ferme.","Büyükannemlerin bir çiftliği vardı.",5],
["la forêt","orman","Nous marchions dans la forêt.","Ormanda yürürdük.",5],
["le ruisseau","dere","Les enfants jouent près du ruisseau.","Çocuklar derenin yanında oynuyor.",5],
["le lac","göl","On peut se baigner dans le lac.","Gölde yüzülebilir.",5],
["le sommet","zirve","Le sommet est sous la neige.","Zirve karla kaplı.",5],
["le chalet","dağ evi","Nous avons loué un chalet.","Bir dağ evi kiraladık.",5],
["la piste de ski","kayak pisti","Le chalet est près des pistes de ski.","Dağ evi kayak pistlerinin yakınında.",5],
["le paysage","manzara, doğa görünümü","Les paysages sont magnifiques.","Manzaralar muhteşem.",5],

["la pluie","yağmur","Je n'aime pas la pluie.","Yağmuru sevmem.",6],
["la neige","kar","Il y avait beaucoup de neige.","Çok kar vardı.",6],
["un orage","gök gürültülü fırtına","Un orage a éclaté cette nuit.","Bu gece fırtına patladı.",6],
["le brouillard","sis","Il y a du brouillard ce matin.","Bu sabah sis var.",6],
["la chaleur","sıcak, sıcaklık","Quelle chaleur !","Ne sıcak!",6],
["le vent","rüzgâr","Le vent souffle fort.","Rüzgâr sert esiyor.",6],
["la tempête","şiddetli fırtına","La tempête a duré deux jours.","Fırtına iki gün sürdü.",6],
["un éclair","şimşek","J'ai vu un éclair.","Bir şimşek gördüm.",6],
["un arc-en-ciel","gökkuşağı","Regarde, un arc-en-ciel !","Bak, gökkuşağı!",6],
["le verglas","gizli buzlanma","Attention au verglas sur la route.","Yoldaki buzlanmaya dikkat.",6],
["il pleut","yağmur yağıyor","Il pleut depuis ce matin.","Sabahtan beri yağmur yağıyor.",6],
["il fait beau","hava güzel","Il faisait beau hier.","Dün hava güzeldi.",6],

["y","oraya, orada (à, dans, sur, chez + yer)","La plage ? J'y vais chaque été.","Plaj mı? Her yaz oraya giderim.",7],
["en","oradan (de + yer)","Paris ? J'en reviens.","Paris mi? Oradan dönüyorum.",7],
["là-bas","orada, oraya (uzakta)","Qu'est-ce que tu fais là-bas ?","Orada ne yapıyorsun?",7],
["ici","burada, buraya","Viens ici !","Buraya gel!",7],
["chaque (+ isim)","her","Chaque dimanche, on allait au marché.","Her pazar pazara giderdik.",1],
["tous les jours","her gün","Je marchais tous les jours.","Her gün yürürdüm.",1],
["d'habitude","genellikle, normalde","D'habitude, je me lève tôt.","Normalde erken kalkarım.",1],
["tout le temps","sürekli, hep","Il pleuvait tout le temps.","Sürekli yağmur yağardı.",1],
["quand j'étais petit(e)","ben küçükken","Quand j'étais petit, j'avais un chien.","Ben küçükken bir köpeğim vardı.",1]
].map(a=>({fr:a[0],tr:a[1],ex:a[2],exTr:a[3],cat:a[4]}));

const GRAMMAR2=[
{id:"imp",tt:"Geçmişte alışkanlık ve tasvir",title:"l'imparfait",sub:"Küçükken ne yapardın, hava nasıldı: yapardım, vardı, güzeldi.",
 html:`<p>Geçmişteki alışkanlıkları, süren durumları ve tasvirleri (hava, yer, kişi, duygu) anlatır. Türkçede çoğunlukla <b>-rdi</b> ya da <b>-yordu</b> olur. Anı metinlerinin ana zamanıdır.</p>
 <h3>Nasıl yapılır?</h3>
 <p>Présent'taki <em>nous</em> çekiminden <em>-ons</em> atılır, şu ekler gelir:</p>
 <div class="tw"><table><tr><th></th><th>parler<br><small>nous parl-ons</small></th><th>finir<br><small>nous finiss-ons</small></th><th>avoir<br><small>nous av-ons</small></th><th>être<br><small>istisna</small></th></tr>
 <tr><td>je</td><td class="fr">parl<b>ais</b></td><td class="fr">finiss<b>ais</b></td><td class="fr">av<b>ais</b></td><td class="fr">ét<b>ais</b></td></tr>
 <tr><td>tu</td><td class="fr">parl<b>ais</b></td><td class="fr">finiss<b>ais</b></td><td class="fr">av<b>ais</b></td><td class="fr">ét<b>ais</b></td></tr>
 <tr><td>il / elle</td><td class="fr">parl<b>ait</b></td><td class="fr">finiss<b>ait</b></td><td class="fr">av<b>ait</b></td><td class="fr">ét<b>ait</b></td></tr>
 <tr><td>nous</td><td class="fr">parl<b>ions</b></td><td class="fr">finiss<b>ions</b></td><td class="fr">av<b>ions</b></td><td class="fr">ét<b>ions</b></td></tr>
 <tr><td>vous</td><td class="fr">parl<b>iez</b></td><td class="fr">finiss<b>iez</b></td><td class="fr">av<b>iez</b></td><td class="fr">ét<b>iez</b></td></tr>
 <tr><td>ils / elles</td><td class="fr">parl<b>aient</b></td><td class="fr">finiss<b>aient</b></td><td class="fr">av<b>aient</b></td><td class="fr">ét<b>aient</b></td></tr></table></div>
 <ul><li>Tek düzensiz kök <em>être → ét-</em>. Gerisi kurala uyar: <em>faire → nous faisons → je faisais</em>, <em>prendre → nous prenons → je prenais</em>.</li>
 <li><em>-ger</em> fiilleri: <em>je mang<b>e</b>ais</em> ama <em>nous mangions</em>.</li>
 <li><em>-cer</em> fiilleri: <em>je commen<b>ç</b>ais</em> ama <em>nous commencions</em>.</li>
 <li>Hava çoğunlukla arka plandır, ama her zaman değil. <em>Il <b>neigeait</b> quand le train est parti</em> (sürüyordu), <em>Il <b>a neigé</b> toute la nuit</em> (belli bir sürede olup bitti).</li>
 <li>Sık gelen işaretler: <em>autrefois, quand j'étais petit, chaque été, tous les jours, d'habitude, souvent</em>.</li></ul>
 <p class="tip"><b>Okuma ipucu:</b> <em>-ais, -ait, -aient</em> görürsen sahnenin dekoru anlatılıyor: nasıl bir yerdi, ne yapılırdı. Passé composé ise tek tek olayları verir. İkisinin birlikte kullanımı bir sonraki derste.</p>`,
 ex:[
 {t:"m",q:"Quand j'étais petit, je ___ au foot tous les jours.",o:["jouais","ai joué","joue"],a:0,e:"tous les jours: geçmişte alışkanlık → imparfait. Her gün oynardım."},
 {t:"m",q:"nous finissons → je ___",o:["finissais","finisais","finirais"],a:0,e:"Kök finiss- + ais."},
 {t:"w",q:"Autrefois, nous (habiter) ___ à la campagne.",a:["habitions"],e:"nous habit-ons → habit + ions."},
 {t:"m",q:"Hier, j'___ très fatigué.",o:["étais","étés","été"],a:0,e:"être → ét-: j'étais. Durum tasviri."},
 {t:"m",q:"Elle ___ beaucoup quand elle était étudiante.",o:["voyageait","voyagait","voyagé"],a:0,e:"-ger fiillerinde a'dan önce e kalır: voyageait."},
 {t:"w",q:"Il (faire) ___ très froid ce jour-là.",a:["faisait"],e:"nous fais-ons → il faisait. O günkü hava arka plan → imparfait. Süresi söylenseydi passé composé olurdu: Il a fait froid pendant trois jours."},
 {t:"m",q:"Mes grands-parents ___ une ferme.",o:["avaient","avait","avions"],a:0,e:"ils → -aient."},
 {t:"m",q:"Nous ___ toujours à huit heures.",o:["commencions","commençions","commencons"],a:0,e:"i'den önce ç gerekmez: commencions."},
 {t:"w",q:"Tu (prendre) ___ le bus tous les matins ?",a:["prenais"],e:"nous pren-ons → tu prenais."},
 {t:"m",tr:1,q:"« Chaque été, nous allions à la mer. » ne demek?",o:["Her yaz denize giderdik.","Bu yaz denize gittik.","Her yaz denize gideceğiz."],a:0,e:"chaque été + imparfait: tekrarlanan geçmiş alışkanlık."},
 {t:"m",q:"Avant, vous ___ souvent au cinéma ?",o:["alliez","allez","êtes allés"],a:0,e:"avant + souvent: eski alışkanlık → imparfait, vous alliez."},
 {t:"w",q:"Il y (avoir) ___ beaucoup de neige.",a:["avait"],e:"il y a → il y avait: vardı."}
 ]},
{id:"yen",tt:"Oraya, oradan",title:"y, en",sub:"Yer adını tekrar etmemek: oraya gidiyorum, oradan geliyorum.",
 html:`<p>Daha önce söylenmiş bir yeri tekrar etmemek için kullanılır.</p>
 <div class="tw"><table><tr><th></th><th>Neyin yerine?</th><th>Soru</th><th>Örnek</th></tr>
 <tr><td class="fr"><b>y</b></td><td><em>à, dans, sur, sous, chez, en</em> + yer</td><td>nereye? nerede?</td><td class="fr">Tu vas à la plage ? Oui, j'<b>y</b> vais.</td></tr>
 <tr><td class="fr"><b>en</b></td><td><em>de</em> + yer</td><td>nereden?</td><td class="fr">Tu reviens de Paris ? Oui, j'<b>en</b> reviens.</td></tr></table></div>
 <h3>Cümlede yeri</h3>
 <ul><li>Çekimli fiilin hemen önünde: <em>J'<b>y</b> habite. Elle <b>en</b> sort.</em></li>
 <li>Passé composé'de yardımcı fiilin önünde: <em>Nous <b>y</b> sommes allés. Elle <b>en</b> est revenue hier.</em></li>
 <li>Olumsuzda <em>ne</em> ile fiil arasında: <em>Je n'<b>y</b> vais pas.</em></li>
 <li>İki fiil varsa mastarın önünde: <em>Je veux <b>y</b> aller. Il ne veut plus <b>en</b> sortir.</em></li></ul>
 <p><em>ici</em> (burada) ve <em>là-bas</em> (orada) da yer adının yerini tutabilir: <em>J'y retourne chaque été = Je retourne là-bas chaque été.</em></p>
 <p class="tip"><b>Okuma ipucu:</b> Fiilin önünde tek başına <em>y</em> ya da <em>en</em> görünce geriye bak ve en son geçen yeri bul. Not: <em>il y a</em> kalıbındaki <em>y</em> bununla ilgili değil, o hazır bir kalıp.</p>`,
 ex:[
 {t:"m",q:"— Tu vas à la plage ? — Oui, j'___ vais.",o:["y","en","le"],a:0,e:"à + yer → y."},
 {t:"m",q:"— Tu reviens de Paris ? — Oui, j'___ reviens.",o:["en","y","le"],a:0,e:"de + yer → en."},
 {t:"m",q:"Hangisi doğru?",o:["Je n'y vais pas.","Je ne vais y pas.","Je n'y pas vais."],a:0,e:"y, ne ile fiil arasına girer."},
 {t:"m",q:"— Vous êtes allés en Corse ? — Oui, nous ___ sommes allés.",o:["y","en","la"],a:0,e:"en Corse (nereye?) → y. Passé composé'de yardımcı fiilin önünde."},
 {t:"m",q:"Elle sort du bureau à 18 h. → Elle ___ sort à 18 h.",o:["en","y","le"],a:0,e:"du = de + le → en."},
 {t:"m",q:"Hangisi doğru?",o:["Je veux y aller.","J'y veux aller.","Je veux aller y."],a:0,e:"İki fiil varsa y mastarın (aller) önüne gelir."},
 {t:"w",q:"y ile yeniden yaz: Il habite à Lyon.",a:["il y habite"],e:"à Lyon → y, fiilin önünde."},
 {t:"w",q:"en ile yeniden yaz: Je viens de la montagne.",a:["j'en viens"],e:"de la montagne → en. je + en = j'en."},
 {t:"m",q:"« Nice ? J'y ai vécu pendant deux ans. » Burada y neyin yerini tutuyor?",o:["à Nice","pendant deux ans","je"],a:0,e:"y = à Nice: Orada iki yıl yaşadım."},
 {t:"m",q:"— Tu es resté chez tes parents ? — Oui, j'___ suis resté une semaine.",o:["y","en","les"],a:0,e:"chez + kişi de bir yerdir → y."},
 {t:"m",tr:1,q:"« Il ne veut plus en sortir. » ne demek?",o:["Artık oradan çıkmak istemiyor.","Artık oraya girmek istemiyor.","Oradan hiç çıkmadı."],a:0,e:"en = oradan, ne … plus = artık … değil."}
 ]},
{id:"adj",tt:"Sıfatın yeri",title:"la place de l'adjectif",sub:"Küçük ev, kırmızı ev: sıfat isimden önce mi gelir, sonra mı?",
 html:`<p>Türkçenin tersine, Fransızcada sıfat çoğunlukla isimden <b>sonra</b> gelir. Okurken en çok kafa karıştıran şeylerden biri budur.</p>
 <div class="tw"><table><tr><th>Yer</th><th>Hangi sıfatlar?</th><th>Örnek</th></tr>
 <tr><td>Sonra (genel kural)</td><td>renk, milliyet, biçim ve uzun sıfatların çoğu</td><td class="fr">une maison blanche, un film français, une table ronde</td></tr>
 <tr><td>Önce</td><td>kısa ve sık kullanılanlar: <em>beau, bon, grand, gros, jeune, joli, mauvais, nouveau, petit, vieux</em></td><td class="fr">un petit village, une belle plage</td></tr></table></div>
 <ul><li>Çoğul bir ismin önüne sıfat gelirse <em>des</em> yerine <em>de</em> kullanılır: <em><b>de</b> petits villages, <b>d'</b>anciennes photos</em>.</li>
 <li>Sesli harften önce: <em>beau → bel, nouveau → nouvel, vieux → vieil</em>. <em>un vieil ami, un bel hôtel</em>.</li></ul>
 <h3>Yeri değişince anlamı değişenler</h3>
 <div class="tw"><table><tr><th></th><th>Önce</th><th>Sonra</th></tr>
 <tr><td class="fr">ancien</td><td><em>mon ancienne école</em>: eski, önceki okulum</td><td><em>une maison ancienne</em>: antika, çok eski ev</td></tr>
 <tr><td class="fr">propre</td><td><em>ma propre chambre</em>: kendi odam</td><td><em>une chambre propre</em>: temiz oda</td></tr>
 <tr><td class="fr">grand</td><td><em>un grand homme</em>: büyük, önemli adam</td><td><em>un homme grand</em>: uzun boylu adam</td></tr>
 <tr><td class="fr">pauvre</td><td><em>le pauvre garçon</em>: zavallı çocuk</td><td><em>un garçon pauvre</em>: yoksul çocuk</td></tr></table></div>
 <p class="tip"><b>Okuma ipucu:</b> İsimden sonra gelen sıfatı Türkçeye çevirirken başa al: <em>une eau transparente</em> = berrak bir su.</p>`,
 ex:[
 {t:"m",q:"Hangisi doğru?",o:["une voiture rouge","une rouge voiture","une voiture de rouge"],a:0,e:"Renk sıfatları isimden sonra gelir."},
 {t:"m",q:"Hangisi doğru?",o:["un petit village","un village petit","un petite village"],a:0,e:"petit kısa ve sık bir sıfat: isimden önce. village eril."},
 {t:"m",q:"Hangisi doğru?",o:["un film italien","un italien film","un film d'italien"],a:0,e:"Milliyet sıfatları isimden sonra gelir."},
 {t:"m",q:"Il y a ___ belles plages ici.",o:["de","des","du"],a:0,e:"Çoğul isimden önce sıfat varsa des → de."},
 {t:"m",tr:1,q:"« mon ancien professeur » ne demek?",o:["eski (önceki) öğretmenim","yaşlı öğretmenim","deneyimli öğretmenim"],a:0,e:"ancien isimden önce: önceki, artık öyle olmayan."},
 {t:"m",tr:1,q:"« une chambre propre » ne demek?",o:["temiz bir oda","kendi odam","özel bir oda"],a:0,e:"propre isimden sonra: temiz."},
 {t:"m",q:"C'est un ___ ami de mon père.",o:["vieil","vieux","vieille"],a:0,e:"Sesli harfle başlayan eril isimden önce vieux → vieil."},
 {t:"m",q:"Hangisi doğru?",o:["une jolie robe bleue","une bleue jolie robe","une robe jolie bleue"],a:0,e:"joli önce, renk sonra."},
 {t:"w",q:"Sıfatı yerine koy: (bon) un restaurant",a:["un bon restaurant"],e:"bon isimden önce gelir."},
 {t:"w",q:"Sıfatı yerine koy: (japonais) un restaurant",a:["un restaurant japonais"],e:"Milliyet isimden sonra gelir."},
 {t:"m",tr:1,q:"« J'ai ma propre voiture. » ne demek?",o:["Kendi arabam var.","Arabam temiz.","Uygun bir arabam var."],a:0,e:"propre isimden önce: kendi."}
 ]}
];

const TEXTS2=[
{id:"ferme",title:"Les étés chez ma grand-mère",sub:"Anı · imparfait, duyular",
 s:[
 {fr:"Quand [j'étais petite|ben küçükken], [je passais|geçirirdim] [tous les étés|bütün yazları] chez ma grand-mère, dans [une vieille ferme|eski bir çiftlik] en Bretagne.",tr:"Ben küçükken bütün yazları büyükannemin yanında, Bretanya'daki eski bir çiftlikte geçirirdim."},
 {fr:"La maison [était|idi] petite, mais il y avait [un grand jardin|büyük bir bahçe] et, [derrière|arkasında], [des champs|tarlalar] [jusqu'à|-e kadar] la forêt.",tr:"Ev küçüktü ama büyük bir bahçe ve arkasında ormana kadar uzanan tarlalar vardı."},
 {fr:"[Chaque matin|Her sabah], [je me réveillais|uyanırdım] avec [l'odeur|koku] du pain chaud.",tr:"Her sabah sıcak ekmek kokusuyla uyanırdım.",br:1},
 {fr:"Ma grand-mère [se levait|kalkardı] très tôt et elle [préparait|hazırlardı] le petit-déjeuner pour toute la famille.",tr:"Büyükannem çok erken kalkar ve bütün aileye kahvaltı hazırlardı."},
 {fr:"[L'après-midi|Öğleden sonraları], mes cousins et moi, [nous allions|giderdik] [au ruisseau|dereye]. Nous [y restions|orada kalırdık] [pendant des heures|saatlerce].",tr:"Öğleden sonraları kuzenlerimle dereye giderdik. Orada saatlerce kalırdık."},
 {fr:"Nous [n'avions pas|yoktu] de téléphone, pas de télévision, et nous [ne nous ennuyions jamais|hiç sıkılmazdık].",tr:"Telefonumuz yoktu, televizyon yoktu ve hiç sıkılmazdık.",br:1},
 {fr:"[Le soir|Akşamları], quand [il pleuvait|yağmur yağdığında], ma grand-mère [racontait|anlatırdı] des histoires de [sa jeunesse|gençliği].",tr:"Akşamları yağmur yağdığında büyükannem gençliğinden hikâyeler anlatırdı."},
 {fr:"[J'adorais|Bayılırdım] écouter [le bruit|ses] de la pluie [sur le toit|çatıda].",tr:"Çatıdaki yağmur sesini dinlemeye bayılırdım."},
 {fr:"[Aujourd'hui|Bugün], la ferme [n'existe plus|artık yok].",tr:"Bugün çiftlik artık yok.",br:1},
 {fr:"Mais [je me souviens de|hatırlıyorum] tout : les odeurs, les bruits, les couleurs.",tr:"Ama her şeyi hatırlıyorum: kokuları, sesleri, renkleri."},
 {fr:"[C'était|-di] [une époque|bir dönem] [heureuse|mutlu], et je suis encore [un peu|biraz] [nostalgique|özlem dolu].",tr:"Mutlu bir dönemdi ve hâlâ biraz özlem duyuyorum."}
 ],
 q:[
 {t:"m",q:"Où la narratrice passait-elle ses étés ?",o:["Dans une ferme en Bretagne","Au bord de la mer","À Paris"],a:0,e:"« dans une vieille ferme en Bretagne »."},
 {t:"m",fix:1,q:"Vrai ou faux ? La maison de la grand-mère était grande.",o:["Vrai","Faux"],a:1,e:"Ev küçüktü (petite). Büyük olan bahçeydi: un grand jardin."},
 {t:"m",q:"« Nous y restions pendant des heures. » Burada y = ?",o:["au ruisseau","à la ferme","dans la forêt"],a:0,e:"Bir önceki cümlede geçen yer: le ruisseau, yani dere."},
 {t:"m",q:"Que faisait la grand-mère quand il pleuvait ?",o:["Elle racontait des histoires","Elle préparait du pain","Elle regardait la télévision"],a:0,e:"« elle racontait des histoires de sa jeunesse »."},
 {t:"m",fix:1,q:"Vrai ou faux ? Les enfants s'ennuyaient souvent.",o:["Vrai","Faux"],a:1,e:"« nous ne nous ennuyions jamais »: hiç sıkılmazlardı."}
 ]},
{id:"corse",title:"Un petit bonjour de Corse",sub:"Kartpostal · y, en, hava ve deniz",
 s:[
 {fr:"[Chère|Sevgili] Julie, [un petit bonjour|küçük bir selam] de Corse !",tr:"Sevgili Julie, Korsika'dan küçük bir selam!"},
 {fr:"Nous [y sommes arrivés|oraya vardık] [samedi dernier|geçen cumartesi] et, [franchement|açıkçası], je [n'ai plus envie d'en partir|artık buradan ayrılmak içimden gelmiyor].",tr:"Buraya geçen cumartesi vardık ve açıkçası artık buradan ayrılmak istemiyorum."},
 {fr:"[L'île|Ada] est magnifique : de [belles plages|güzel plajlar] de [sable blanc|beyaz kum], [une eau transparente|berrak bir su] et de [petits villages|küçük köyler] [dans la montagne|dağda].",tr:"Ada muhteşem: beyaz kumlu güzel plajlar, berrak bir su ve dağda küçük köyler."},
 {fr:"[Le matin|Sabahları], [on se baigne|denize giriyoruz] et les enfants [ramassent|topluyorlar] [des coquillages|deniz kabukları].",tr:"Sabahları denize giriyoruz, çocuklar da deniz kabuğu topluyor.",br:1},
 {fr:"Hier, [nous sommes montés|çıktık] jusqu'à [un lac|bir göl], à 1 700 mètres. [Là-haut|Yukarıda], [il faisait froid|hava soğuktu] et il y avait [du brouillard|sis] !",tr:"Dün 1700 metredeki bir göle kadar çıktık. Yukarıda hava soğuktu ve sis vardı!"},
 {fr:"Nous [en sommes redescendus|oradan geri indik] [vers midi|öğlene doğru], [sous le soleil|güneşin altında].",tr:"Öğlene doğru güneşin altında oradan geri indik."},
 {fr:"[Seul|Tek] problème : [avant-hier|evvelsi gün], [un gros orage|büyük bir fırtına] [a éclaté|patladı] [pendant la nuit|gece boyunca]. [Le vent|Rüzgâr] [soufflait|esiyordu] très fort et Léo [avait peur|korkuyordu].",tr:"Tek sorun: evvelsi gün gece büyük bir fırtına patladı. Rüzgâr çok sert esiyordu ve Léo korkuyordu.",br:1},
 {fr:"[Et toi|Peki sen] ? Tu es toujours à Lille, [sous la pluie|yağmurun altında] ?",tr:"Peki sen? Hâlâ Lille'de, yağmurun altında mısın?",br:1},
 {fr:"[Je pense à toi|Seni düşünüyorum]. [Grosses bises|Kocaman öpücükler], Camille",tr:"Seni düşünüyorum. Kocaman öpücükler, Camille"}
 ],
 q:[
 {t:"m",q:"Où est Camille ?",o:["En Corse","À Lille","En Bretagne"],a:0,e:"« un petit bonjour de Corse ». Lille'de olan Julie."},
 {t:"m",tr:1,q:"« Je n'ai plus envie d'en partir » ne demek?",o:["Artık buradan ayrılmak istemiyorum.","Artık buraya gelmek istemiyorum.","Buradan hemen ayrılmak istiyorum."],a:0,e:"en = de Corse (oradan), ne … plus = artık istemiyorum."},
 {t:"m",fix:1,q:"Vrai ou faux ? Au lac, il faisait chaud.",o:["Vrai","Faux"],a:1,e:"« Là-haut, il faisait froid et il y avait du brouillard »."},
 {t:"m",q:"Qu'est-ce qui s'est passé avant-hier ?",o:["Un orage a éclaté pendant la nuit","Léo est tombé dans le lac","Ils sont arrivés en Corse"],a:0,e:"« un gros orage a éclaté pendant la nuit »."},
 {t:"m",q:"« Nous en sommes redescendus. » Burada en = ?",o:["du lac","de la plage","de Lille"],a:0,e:"Göle çıktılar, oradan indiler: en = du lac."}
 ]},
{id:"quartier",title:"Mon quartier, avant",sub:"Eskiden ve şimdi · imparfait, sıfatın yeri",
 s:[
 {fr:"J'habite [le même quartier|aynı mahalle] depuis [quarante ans|kırk yıl], et [tout a changé|her şey değişti].",tr:"Kırk yıldır aynı mahallede oturuyorum ve her şey değişti."},
 {fr:"[Autrefois|Eskiden], il y avait [une petite boulangerie|küçük bir fırın] [au coin de la rue|sokağın köşesinde]. [Le boulanger|Fırıncı], [un vieil homme|yaşlı bir adam] très drôle, [connaissait|tanırdı] tous les enfants.",tr:"Eskiden sokağın köşesinde küçük bir fırın vardı. Fırıncı, çok komik yaşlı bir adam, bütün çocukları tanırdı.",br:1},
 {fr:"[On y allait|Oraya giderdik] [chaque jour|her gün] [après l'école|okuldan sonra] et il nous [donnait|verirdi] [un morceau de|bir parça] pain chaud.",tr:"Her gün okuldan sonra oraya giderdik ve bize bir parça sıcak ekmek verirdi."},
 {fr:"[En face|Karşıda], il y avait un cinéma avec [des fauteuils rouges|kırmızı koltuklar]. [Le dimanche|Pazarları], [toute la rue|bütün sokak] [s'y retrouvait|orada buluşurdu].",tr:"Karşıda kırmızı koltuklu bir sinema vardı. Pazarları bütün sokak orada buluşurdu.",br:1},
 {fr:"Les voitures [étaient rares|nadirdi] : nous [jouions|oynardık] au ballon [au milieu de|ortasında] la rue.",tr:"Arabalar nadirdi: sokağın ortasında top oynardık."},
 {fr:"Aujourd'hui, [la boulangerie|fırın] est [une banque|bir banka] et [l'ancien cinéma|eski sinema] est devenu [un grand supermarché|büyük bir süpermarket].",tr:"Bugün fırın bir banka, eski sinema da büyük bir süpermarket oldu.",br:1},
 {fr:"Les enfants [ne jouent plus|artık oynamıyorlar] [dehors|dışarıda].",tr:"Çocuklar artık dışarıda oynamıyor."},
 {fr:"Mais [mon propre fils|kendi oğlum] me dit : « Papa, tu es [trop|fazla] nostalgique ! Le quartier est [plus propre|daha temiz] et [plus calme|daha sakin] [maintenant|şimdi]. »",tr:"Ama kendi oğlum bana şöyle diyor: “Baba, fazla nostaljiksin! Mahalle şimdi daha temiz ve daha sakin.”",br:1},
 {fr:"[Il a peut-être raison|Belki haklı]. Mais l'odeur du pain chaud, elle, [me manque|özlüyorum].",tr:"Belki haklı. Ama sıcak ekmek kokusunu, onu özlüyorum."}
 ],
 q:[
 {t:"m",q:"Depuis combien de temps le narrateur habite-t-il le quartier ?",o:["Depuis quarante ans","Depuis dix ans","Depuis l'année dernière"],a:0,e:"« depuis quarante ans »."},
 {t:"m",q:"Où les enfants allaient-ils après l'école ?",o:["À la boulangerie","Au cinéma","Au supermarché"],a:0,e:"« On y allait chaque jour »: y = à la boulangerie."},
 {t:"m",fix:1,q:"Vrai ou faux ? Autrefois, il y avait beaucoup de voitures dans la rue.",o:["Vrai","Faux"],a:1,e:"« Les voitures étaient rares »: arabalar nadirdi."},
 {t:"m",tr:1,q:"« l'ancien cinéma » ne demek?",o:["eskiden sinema olan yer","çok eski, antika sinema","yeni sinema"],a:0,e:"ancien isimden önce: önceki, artık öyle olmayan."},
 {t:"m",q:"Que pense le fils ?",o:["Le quartier est mieux maintenant","Le quartier était mieux avant","Il faut déménager"],a:0,e:"Oğul mahallenin şimdi daha temiz ve sakin olduğunu söylüyor."}
 ]}
];

const TESTPOOL2=[
 {t:"m",q:"Quand j'étais enfant, nous ___ à la mer chaque été.",o:["allions","sommes allés","allons"],a:0,e:"chaque été: geçmişte alışkanlık → imparfait."},
 {t:"m",q:"Il ___ beau et les enfants jouaient dehors.",o:["faisait","fait","fera"],a:0,e:"Geçmişte hava tasviri → imparfait."},
 {t:"m",q:"Autrefois, je ___ beaucoup de viande.",o:["mangeais","mangais","mangé"],a:0,e:"-ger fiilleri: mangeais, e kalır."},
 {t:"m",q:"Ils ___ une petite maison à la campagne.",o:["avaient","avait","avions"],a:0,e:"ils → -aient."},
 {t:"m",q:"Chaque matin, elle ___ à six heures.",o:["se levait","s'est levée","se lever"],a:0,e:"chaque matin: alışkanlık → imparfait."},
 {t:"m",q:"— Tu vas souvent à Izmir ? — Oui, j'___ vais chaque été.",o:["y","en","le"],a:0,e:"à + yer → y."},
 {t:"m",q:"— Elle revient de la montagne ? — Oui, elle ___ revient ce soir.",o:["en","y","la"],a:0,e:"de + yer → en."},
 {t:"m",q:"Hangisi doğru?",o:["Nous y sommes restés deux jours.","Nous sommes y restés deux jours.","Nous sommes restés y deux jours."],a:0,e:"y, yardımcı fiilin önüne gelir."},
 {t:"m",q:"Hangisi doğru?",o:["une table ronde","une ronde table","une table de ronde"],a:0,e:"Biçim sıfatları isimden sonra."},
 {t:"m",q:"Elle a acheté ___ jolies fleurs.",o:["de","des","du"],a:0,e:"Çoğul isimden önce sıfat: des → de."},
 {t:"m",tr:1,q:"« un vieil ami » ne demek?",o:["eski, uzun yıllık bir arkadaş","yaşlı bir arkadaşlık","önceki arkadaş"],a:0,e:"vieil = vieux'nün sesli önündeki biçimi."},
 {t:"m",tr:1,q:"« Je me souviens de cette époque. » ne demek?",o:["O dönemi hatırlıyorum.","O dönemi unuttum.","O dönemi anlatıyorum."],a:0,e:"se souvenir de = hatırlamak."},
 {t:"m",tr:1,q:"« Il y avait du brouillard. » ne demek?",o:["Sis vardı.","Yağmur yağıyordu.","Rüzgâr esiyordu."],a:0,e:"il y avait = vardı, le brouillard = sis."},
 {t:"m",tr:1,q:"« ma propre maison » ne demek?",o:["kendi evim","temiz evim","eski evim"],a:0,e:"propre isimden önce: kendi."}
];

