/* Buvard · soru bankası, ek ders içerikleri, présent tekrarı, tuzaklar, son gün özeti */
/* ===================== SORU BANKASI (Bölüm 1 + 2) ===================== */
const TOPICS={tuzak:"Türkçe tuzakları",genre:"un / une",ordre:"Cümle kurma",dictee:"Dinleme",oku:"Okunuş",pc:"Geçmiş zaman (passé composé)",neg:"Olumsuz cümle",temps:"depuis / il y a / pendant",imp:"Geçmişte alışkanlık (imparfait)",yen:"Oraya, oradan (y, en)",adj:"Sıfatın yeri",voc0:"Kelime · Giriş",etre:"Olmak (être)",avoir:"Var ve yaş (avoir)",art:"Eril, dişil (un, une)",erv:"Günlük fiiller (-er)",pas:"Olumsuz (ne … pas)",quest:"Soru sormak",mon:"Benim, senin (mon, ma)",num:"Sayılar ve saat",voc1:"Kelime · Bölüm 1",voc2:"Kelime · Bölüm 2",rel:"Cümle bağlama (qui, que, où)",comp:"Karşılaştırma",poss:"Benimki, seninki (le mien)",voc3:"Kelime · Bölüm 3",lec:"Okuma",verbe:"Fiil tanıma"};
const PASS={
 p1:"Nadia est née à Lille en 1990. Quand elle était petite, elle passait toutes ses vacances chez son oncle, dans une ferme. Elle y a découvert l'équitation. En 2012, elle s'est installée à Bordeaux pour ses études. Elle n'a jamais arrêté le cheval : elle s'entraîne encore deux fois par semaine.",
 p2:"Salut Emma ! Samedi, je vais au salon du jeu vidéo avec Karim. Ça te dit de venir ? L'entrée coûte dix euros, mais c'est gratuit pour les étudiants. On se retrouve devant la gare à 13 heures. Dimanche, je ne suis pas libre : je joue un match de foot. Réponds-moi vite ! Lucas",
 p3:"Il y a trente ans, mon village était très calme. Il y avait une seule épicerie et personne n'avait de voiture. Les enfants jouaient dans les champs jusqu'au soir. Depuis 2010, tout a changé : on a construit une grande route et beaucoup de familles sont parties. Aujourd'hui, l'école n'existe plus.",
 p4:"L'été dernier, nous sommes partis une semaine en Bretagne. Quelle catastrophe ! Il a plu pendant cinq jours et il y avait du vent tout le temps. Nous ne nous sommes jamais baignés. Les enfants s'ennuyaient à l'hôtel. Le dernier jour, enfin, il faisait beau : nous sommes allés à la plage et nous y sommes restés jusqu'au soir."
};
const B=(k,q,o,e,ctx)=>({t:"m",k,q,o:o.split("|"),a:0,e,ctx,tr:/ne demek|ne diyor/.test(q)});
const BANK=[
// --- passé composé
B("pc","Hier soir, nous ___ au restaurant.","sommes allés|avons allé|sommes allé|avons allés","aller, être alır; nous için participe çoğul: allés."),
B("pc","Elle ___ son premier roman en 2010.","a écrit|est écrit|a écrivé|a écri","écrire → écrit, avoir ile."),
B("pc","Mes parents ___ en 1985.","se sont mariés|se sont marié|s'ont mariés|se mariés","Dönüşlü fiil: être + özneyle uyum (mariés)."),
B("pc","Tu ___ ce film ?","as vu|es vu|as voir|a vu","voir → vu, avoir ile; tu → as."),
B("pc","Marie et Julie sont ___ à Paris.","nées|nés|né|née","être ile uyum: dişil çoğul → nées."),
B("pc","Ils ___ un appartement à Lyon.","ont acheté|sont acheté|ont achetés|ont acheter","acheter, avoir alır; avoir ile özneye uyum yok."),
B("pc","Je ___ à huit heures ce matin.","me suis levé|m'ai levé|me suis lever|suis me levé","se lever dönüşlü: je me suis levé."),
B("pc","Qu'est-ce que vous ___ hier ?","avez fait|êtes fait|avez faire|avez fais","faire → fait."),
B("pc","Le train ___ à midi.","est parti|a parti|est partis|a partie","partir, être alır; le train eril tekil."),
B("pc","Elle n'a pas ___ répondre.","pu|pouvu|peut|pouvé","pouvoir → pu."),
B("pc","Nous ___ une lettre de Paul.","avons reçu|sommes reçus|avons recevu|avons reçoit","recevoir → reçu, avoir ile."),
B("pc","Les enfants ___ dans le jardin.","ont joué|sont joués|ont jouer|ont joués","jouer, avoir alır; uyum yok."),
B("pc","Elle ___ dans cette maison pendant vingt ans.","a vécu|est vécue|a vivu|a vivé","vivre → vécu, avoir ile."),
B("pc","Paul ___ à la maison toute la journée.","est resté|a resté|est rester|a restée","rester, être alır."),
B("pc","Sophie ___ célèbre en 2015.","est devenue|a devenu|est devenu|a devenue","devenir, être alır; Sophie dişil → devenue."),
B("pc","J'___ la porte et je suis entré.","ai ouvert|ai ouvri|suis ouvert|ai ouvré","ouvrir → ouvert."),
// --- négation
B("neg","— Tu connais quelqu'un ici ? — Non, je ne connais ___.","personne|rien|jamais|plus","quelqu'un → ne … personne."),
B("neg","— Vous avez mangé quelque chose ? — Non, nous n'avons ___ mangé.","rien|personne|plus|aucun","quelque chose → ne … rien."),
B("neg","— Il habite encore à Lyon ? — Non, il n'y habite ___.","plus|jamais|rien|personne","encore → ne … plus."),
B("neg","— Vous mangez parfois au restaurant ? — Non, nous n'y mangeons ___.","jamais|rien|personne|pas de","parfois → ne … jamais."),
B("neg","___ ne comprend ce texte.","Personne|Quelqu'un|Rien|Jamais","Özne: Personne ne … = hiç kimse."),
B("neg","Ce week-end, je n'ai rencontré ___.","personne|rien|jamais|pas","Participe'den sonra gelen olumsuzluk: personne."),
B("neg","Il n'a ___ dit pendant le dîner.","rien|personne|quelque chose|pas rien","rien, yardımcı fiil ile participe arasına girer."),
B("neg","Nous n'avons pas ___ voiture.","de|une|des|du","Olumsuzda une → de."),
B("neg","Elle ne boit ___ de café : le médecin a dit non.","plus|rien|personne|encore","Eskiden içiyordu, artık içmiyor → ne … plus."),
B("neg","— Tu as déjà visité le Louvre ? — Non, je ne l'ai ___ visité.","jamais|rien|personne|déjà","déjà → ne … jamais."),
B("neg","— Qu'est-ce qui se passe ? — ___ ne se passe.","Rien|Personne|Jamais|Quelque chose","Özne: Rien ne … = hiçbir şey."),
B("neg","Quelle phrase est correcte ?","Je n'ai vu personne.|Je n'ai personne vu.|Je n'ai pas vu personne.|J'ai ne vu personne.","personne participe'den sonra gelir, pas ile kullanılmaz."),
B("neg","Quelle phrase est correcte ?","Il n'a jamais voyagé.|Il n'a voyagé jamais.|Il a ne jamais voyagé.|Il n'a pas jamais voyagé.","jamais, yardımcı fiil ile participe arasına girer."),
B("neg","Le contraire de « Il fume toujours » :","Il ne fume jamais.|Il ne fume rien.|Il ne fume personne.|Il fume encore.","toujours ↔ ne … jamais."),
// --- indicateurs de temps
B("temps","Je connais Marc ___ dix ans.","depuis|il y a|pendant|dans","Hâlâ tanıyorum (présent) → depuis."),
B("temps","Nous avons déménagé ___ deux mois.","il y a|depuis|pendant|dans","Tek seferlik, bitmiş olay → il y a."),
B("temps","Hier, j'ai travaillé ___ huit heures sans pause.","pendant|depuis|il y a|dans","Sınırlı süre → pendant."),
B("temps","Elle apprend le piano ___ l'âge de six ans.","depuis|il y a|pendant|dans","Bir başlangıç noktasından bugüne → depuis."),
B("temps","___ une semaine, il a perdu son portefeuille.","Il y a|Depuis|Pendant|Dans","Bir hafta önce → il y a."),
B("temps","Ils sont mariés ___ 2010.","depuis|il y a|pendant|dans","Tarih + hâlâ sürüyor → depuis."),
B("temps","L'été dernier, nous sommes restés à Nice ___ quinze jours.","pendant|depuis|il y a|dans","Başı sonu belli süre → pendant."),
B("temps","Je l'ai vue pour la dernière fois ___ trois ans.","il y a|depuis|pendant|dans","Üç yıl önce → il y a."),
B("temps","Il ne fume plus ___ six mois.","depuis|il y a|pendant|dans","Altı aydır içmiyor, durum sürüyor → depuis."),
B("temps","« J'habite ici depuis 2019. » Cela veut dire :","J'habite encore ici.|Je n'habite plus ici.|J'ai habité ici en 2019 seulement.|Je vais habiter ici en 2019.","depuis + présent: eylem hâlâ sürüyor."),
B("temps","« Il a vécu à Rome pendant trois ans. » Cela veut dire :","Il n'habite plus à Rome.|Il habite encore à Rome.|Il est arrivé à Rome il y a trois ans.|Il va vivre à Rome.","pendant + passé composé: süre bitmiş."),
B("temps","Je t'attends ___ une heure ! Où es-tu ?","depuis|il y a|pendant|dans","Bir saattir bekliyorum, hâlâ bekliyorum → depuis."),
// --- imparfait
B("imp","Quand j'___ dix ans, j'habitais à Ankara.","avais|ai eu|étais|ai","Yaş avoir ile söylenir; geçmişte durum → j'avais."),
B("imp","Autrefois, les gens ___ des lettres.","écrivaient|écrivait|écriront|écrivent","autrefois + alışkanlık → imparfait; les gens çoğul → -aient."),
B("imp","Quand j'étais petit, tous les dimanches, nous ___ chez ma tante.","mangions|mangeions|mangeons|mangiez","nous mangions: i'den önce e gerekmez."),
B("imp","Il ___ très beau ce jour-là.","faisait|fesait|faisais|a faisé","Hava tasviri: il faisait."),
B("imp","À cette époque, vous ___ à Izmir ?","habitiez|habitez|habitaient|habitions","vous → -iez."),
B("imp","Mon grand-père ___ toujours des histoires drôles.","racontait|racontais|racontaient|raconté","il → -ait."),
B("imp","Avant, je ___ beaucoup de romans.","lisais|lirais|lisait|lu","nous lis-ons → je lisais."),
B("imp","Quand ils étaient petits, mes frères ___ peur de l'orage.","avaient|avait|étaient|ont","avoir peur; mes frères, yani onlar → avaient."),
B("imp","Quand nous ___ jeunes, nous sortions tous les soirs.","étions|étiez|avions|sommes","être → nous étions."),
B("imp","Elle ___ le bus tous les matins à sept heures.","prenait|prendait|prenais|prennait","nous pren-ons → elle prenait."),
B("imp","Tu ___ souvent au tennis quand tu étais étudiant ?","jouais|jouait|as joué|joues","Geçmişte alışkanlık, tu → -ais."),
B("imp","L'infinitif de « nous buvions » est :","boire|buver|bouger|voir","boire: nous buvons → nous buvions."),
B("imp","Quand j'étais à l'université, je ___ toujours à minuit.","me couchais|me suis couché|me coucherai|me coucher","toujours + geçmiş dönem → imparfait."),
B("imp","L'année dernière, nous ___ à neuf heures chaque jour.","commencions|commençions|commencons|commenceions","i'den önce ç gerekmez: commencions."),
B("imp","Il y ___ beaucoup de monde à la plage.","avait|avais|était|avaient","il y a → il y avait."),
// --- y / en
B("yen","— Tu vas au marché ? — Oui, j'___ vais.","y|en|le|lui","à + yer → y."),
B("yen","— Vous venez de Lyon ? — Oui, nous ___ venons.","en|y|le|là","de + yer → en."),
B("yen","— Elle habite à Rome ? — Oui, elle ___ habite depuis un an.","y|en|la|lui","à Rome → y."),
B("yen","— Tu es allé chez le médecin ? — Non, je n'___ suis pas allé.","y|en|le|lui","chez + kişi bir yerdir → y."),
B("yen","Il est entré dans le café à midi et il ___ est sorti à deux heures.","en|y|le|lui","sortir de → en."),
B("yen","Quelle phrase est correcte ?","Nous y allons demain.|Nous allons y demain.|Y nous allons demain.|Nous allons demain y.","y çekimli fiilin hemen önünde."),
B("yen","Quelle phrase est correcte ?","Je ne veux pas y aller.|Je n'y veux pas aller.|Je ne veux y pas aller.|Je ne veux pas aller y.","İki fiil varsa y mastarın önünde."),
B("yen","— Tu rentres du marché ? — Oui, j'___ rentre.","en|y|la|lui","du marché (de + le) → en."),
B("yen","La Bretagne ? Nous ___ passons toutes nos vacances.","y|en|la|les","en Bretagne (nerede?) → y."),
B("yen","« J'en viens. » peut remplacer :","Je viens de la bibliothèque.|Je vais à la bibliothèque.|Je viens à la bibliothèque.|Je reste à la bibliothèque.","en = de + yer."),
B("yen","« Elle y travaille. » peut remplacer :","Elle travaille dans une banque.|Elle travaille de Paris.|Elle travaille avec Paul.|Elle travaille beaucoup.","y = dans / à + yer."),
B("yen","— Ils sont restés en Corse ? — Oui, ils ___ sont restés deux semaines.","y|en|la|leur","en Corse (nerede?) → y."),
B("yen","Ce restaurant est excellent. On ___ mange très bien.","y|en|le|lui","dans ce restaurant → y."),
// --- place de l'adjectif
B("adj","Quelle phrase est correcte ?","J'ai acheté une voiture noire.|J'ai acheté une noire voiture.|J'ai acheté une voiture noir.|J'ai acheté un noire voiture.","Renk isimden sonra ve dişil: noire."),
B("adj","C'est un ___.","bon restaurant|restaurant bon|bonne restaurant|restaurant bonne","bon isimden önce; restaurant eril."),
B("adj","Elle porte une ___.","jolie robe rouge|rouge jolie robe|robe jolie rouge|jolie rouge robe","joli önce, renk sonra."),
B("adj","Il y a ___ grands arbres dans le jardin.","de|des|du|un","Çoğul isimden önce sıfat: des → de."),
B("adj","J'habite dans un ___ appartement.","bel|beau|belle|beaux","Sesli harfle başlayan eril isim: beau → bel."),
B("adj","C'est mon ___ ami Pierre.","vieil|vieux|vieille|vieils","Sesli harfle başlayan eril isim: vieux → vieil."),
B("adj","Ils ont visité un ___.","musée intéressant|intéressant musée|musée intéressante|intéressante musée","Uzun sıfat isimden sonra; musée eril."),
B("adj","« Mon ancien appartement » veut dire :","l'appartement où j'habitais avant|un appartement très vieux|un appartement sale|mon nouvel appartement","ancien isimden önce: önceki."),
B("adj","« Elle a sa propre entreprise » veut dire :","l'entreprise est à elle|l'entreprise n'est pas sale|l'entreprise est petite|l'entreprise est nouvelle","propre isimden önce: kendi."),
B("adj","C'est une ___ de Madrid.","étudiante espagnole|espagnole étudiante|étudiante espagnol|espagnol étudiante","Milliyet isimden sonra ve dişil."),
B("adj","Nous avons passé de ___ à la mer.","belles vacances|vacances belles|beaux vacances|bel vacances","beau isimden önce; vacances dişil çoğul."),
B("adj","Regarde ce ___ chien noir !","petit|petite|petits|noir","petit isimden önce; chien eril tekil."),
B("adj","Dans la cuisine, il y a une ___.","table ronde|ronde table|table rond|rond table","Biçim sıfatı isimden sonra ve dişil."),
B("adj","Un ___ hôtel vient d'ouvrir dans ma rue.","nouvel|nouveau|nouvelle|nouveaux","Sessiz h ile başlayan eril isim: nouveau → nouvel."),
// --- kelime soruları · bölüm 1
B("voc1","Mon oncle vit seul, il ne s'est jamais marié : il est ___.","célibataire|citadin|débutant|amateur","célibataire = bekâr."),
B("voc1","Ce ___ ne supporte pas le silence de la campagne : il lui faut du bruit et des magasins.","citadin|vainqueur|licencié|humoriste","un citadin = şehirli."),
B("voc1","Nous avons ___ : maintenant, nous habitons à Lyon.","déménagé|débuté|gagné|assisté","déménager = taşınmak."),
B("voc1","J'ai ___ à un très beau concert hier soir.","assisté|visité|entendu|sorti","assister à = izlemek, katılmak."),
B("voc1","Notre équipe a ___ le match 3 à 0 : quelle joie !","gagné|perdu|raté|oublié","gagner = kazanmak."),
B("voc1","Elle joue ___ piano depuis l'enfance.","du|au|le|de la","Enstrüman: jouer de → du piano."),
B("voc1","Le week-end, on joue ___ cartes avec des amis.","aux|des|les|du","Oyun: jouer à → aux cartes."),
B("voc1","— On va au cinéma ce soir ? — ___ ! À quelle heure ?","Ça marche|Ça ne me dit rien|Je ne suis pas libre|Désolé","Ça marche = olur. Ardından saat sorduğu için kabul ediyor."),
B("voc1","Je ne suis pas ___ mardi, j'ai un rendez-vous.","libre|gratuit|célèbre|amateur","être libre = müsait olmak."),
B("voc1","Ce concert est ___ : on ne paie rien.","gratuit|complet|cher|célèbre","gratuit = ücretsiz."),
B("voc1","Il fait du judo depuis un mois : il est encore ___.","débutant|vainqueur|professionnel|célèbre","un débutant = acemi."),
B("voc1","Le ___ de la course a reçu une médaille.","vainqueur|perdant|débutant|billet","le vainqueur = kazanan."),
B("voc1","Je m'___ beaucoup à l'histoire de France.","intéresse|installe|entraîne|associe","s'intéresser à = ilgi duymak."),
B("voc1","Clara a ___ la connaissance de Marc au travail.","fait|pris|eu|mis","faire la connaissance de = tanışmak."),
B("voc1","On ___ devant le cinéma à 20 heures ?","se retrouve|se sépare|se marie|s'installe","se retrouver = buluşmak."),
B("voc1","Un « comédien » est :","un acteur|un médecin|un chanteur|un spectateur","comédien = oyuncu. Komedyen = humoriste."),
// --- kelime soruları · bölüm 2
B("voc2","Je me ___ très bien de mon premier jour d'école.","souviens|rappelle|oublie|raconte","se souvenir DE. se rappeler de'siz kullanılır."),
B("voc2","Il a une très bonne ___ : il n'oublie jamais rien.","mémoire|enfance|époque|vue","la mémoire = hafıza."),
B("voc2","C'était un voyage ___ : je pense encore à ces beaux moments.","inoubliable|horrible|triste|mauvais","inoubliable = unutulmaz."),
B("voc2","On ne voit rien sur la route : il y a du ___.","brouillard|vent|soleil|sable","le brouillard = sis."),
B("voc2","Les enfants ramassent des ___ sur la plage.","coquillages|sommets|champs|orages","un coquillage = deniz kabuğu."),
B("voc2","En hiver, attention au ___ sur les routes !","verglas|sable|chalet|ruisseau","le verglas = gizli buzlanma."),
B("voc2","Après la pluie, on a vu un bel ___ de toutes les couleurs dans le ciel.","arc-en-ciel|orage|éclair|brouillard","un arc-en-ciel = gökkuşağı."),
B("voc2","L'odorat est le sens qui permet de ___ les odeurs.","sentir|goûter|entendre|toucher","sentir = koklamak."),
B("voc2","Quel sens utilise-t-on pour écouter de la musique ?","l'ouïe|l'odorat|le goût|le toucher","l'ouïe = işitme."),
B("voc2","La Corse est une ___ de la mer Méditerranée.","île|côte|plage|vague","une île = ada."),
B("voc2","Nous avons loué un ___ à la montagne, près des pistes de ski.","chalet|rocher|sommet|champ","un chalet = dağ evi."),
B("voc2","Mes grands-parents avaient des vaches et des poules dans leur ___.","ferme|forêt|plage|piste","la ferme = çiftlik."),
B("voc2","___, les gens n'avaient pas de téléphone portable.","Autrefois|Demain|Bientôt|Ici","autrefois = eskiden."),
B("voc2","Je suis ___ de mon enfance : cette époque me manque.","nostalgique|drôle|joyeux|propre","nostalgique = özlem dolu."),
B("voc2","Il fait 40 degrés : quelle ___ !","chaleur|neige|tempête|pluie","la chaleur = sıcak."),
B("voc2","Le contraire de « se souvenir » est :","oublier|raconter|se rappeler|sentir","oublier = unutmak."),
// --- lecture (parça üstte gösterilir)
B("lec","Où Nadia a-t-elle découvert l'équitation ?","Dans la ferme de son oncle|À Bordeaux|À Lille, à l'école|Dans un club de sport","« Elle y a découvert »: y = çiftlik.","p1"),
B("lec","Pourquoi Nadia est-elle allée à Bordeaux ?","Pour faire ses études|Pour travailler dans une ferme|Pour voir son oncle|Pour un concours d'équitation","« pour ses études ».","p1"),
B("lec","Aujourd'hui, Nadia…","fait encore du cheval.|ne fait plus de cheval.|n'a jamais fait de cheval.|habite dans une ferme.","« Elle n'a jamais arrêté »: hiç bırakmadı, hâlâ yapıyor.","p1"),
B("lec","Lucas propose à Emma…","d'aller à un salon.|de jouer au foot.|d'aller au cinéma.|de prendre le train.","« je vais au salon du jeu vidéo… Ça te dit de venir ? »","p2"),
B("lec","Combien paie un étudiant pour entrer ?","Rien|Dix euros|Treize euros|Cinq euros","« c'est gratuit pour les étudiants ».","p2"),
B("lec","Que fait Lucas dimanche ?","Il joue un match de foot.|Il va au salon.|Il est libre.|Il retrouve Emma à la gare.","« Dimanche, je ne suis pas libre : je joue un match de foot. »","p2"),
B("lec","Autrefois, dans ce village…","les habitants n'avaient pas de voiture.|il y avait beaucoup de magasins.|il y avait une grande route.|les enfants ne jouaient jamais dehors.","« personne n'avait de voiture ».","p3"),
B("lec","Qu'est-ce qui s'est passé depuis 2010 ?","Des familles ont quitté le village.|On a ouvert une école.|Le village est devenu plus calme.|Personne n'est parti.","« beaucoup de familles sont parties ».","p3"),
B("lec","« L'école n'existe plus » veut dire :","Avant il y avait une école, maintenant non.|Il n'y a jamais eu d'école.|L'école est toujours là.|On va construire une école.","ne … plus: eskiden vardı, artık yok.","p3"),
B("lec","Quel temps faisait-il les premiers jours ?","Il pleuvait et il y avait du vent.|Il faisait très chaud.|Il neigeait.|Il faisait beau.","« Il a plu pendant cinq jours et il y avait du vent ».","p4"),
B("lec","Pendant les jours de pluie, les enfants…","s'ennuyaient à l'hôtel.|se baignaient tous les jours.|jouaient sur la plage.|visitaient des musées.","« Les enfants s'ennuyaient à l'hôtel. »","p4"),
B("lec","« Nous y sommes restés jusqu'au soir » : y remplace…","à la plage|à l'hôtel|en Bretagne|à la maison","y, hemen önce geçen yeri karşılar: la plage.","p4")
];
const INF={"naître":"doğmak","avoir":"sahip olmak","être":"olmak","faire":"yapmak","prendre":"almak","mourir":"ölmek","devenir":"olmak, hâline gelmek","recevoir":"almak, teslim almak","vivre":"yaşamak","ouvrir":"açmak","lire":"okumak","voir":"görmek","savoir":"bilmek","pouvoir":"-ebilmek","devoir":"zorunda olmak","boire":"içmek","mettre":"koymak","écrire":"yazmak","dire":"söylemek","venir":"gelmek","vouloir":"istemek","croire":"inanmak, sanmak","connaître":"tanımak","offrir":"hediye etmek","tenir":"tutmak","perdre":"kaybetmek","courir":"koşmak","apprendre":"öğrenmek","comprendre":"anlamak","aller":"gitmek","pleuvoir":"yağmur yağmak","finir":"bitirmek"};
const FORMS=[["né","naître"],["eu","avoir"],["été","être"],["fait","faire"],["pris","prendre"],["mort","mourir"],["devenu","devenir"],["reçu","recevoir"],["vécu","vivre"],["ouvert","ouvrir"],["lu","lire"],["vu","voir"],["su","savoir"],["pu","pouvoir"],["dû","devoir"],["bu","boire"],["mis","mettre"],["écrit","écrire"],["dit","dire"],["venu","venir"],["voulu","vouloir"],["cru","croire"],["connu","connaître"],["offert","offrir"],["tenu","tenir"],["perdu","perdre"],["couru","courir"],["appris","apprendre"],["compris","comprendre"]].map(f=>[f[0],f[1],"participe passé"]).concat(
 [["j'étais","être"],["il faisait","faire"],["nous allions","aller"],["ils avaient","avoir"],["je buvais","boire"],["elle prenait","prendre"],["nous lisions","lire"],["vous disiez","dire"],["ils voyaient","voir"],["je savais","savoir"],["tu pouvais","pouvoir"],["il voulait","vouloir"],["nous écrivions","écrire"],["elle connaissait","connaître"],["ils venaient","venir"],["il pleuvait","pleuvoir"],["je devais","devoir"],["nous finissions","finir"],["tu mettais","mettre"],["ils croyaient","croire"]].map(f=>[f[0],f[1],"imparfait"]));

/* ===================== EK DERS İÇERİKLERİ ===================== */
(function(){
  const L=id=>UNITS.flatMap(u=>u.grammar).find(l=>l.id===id);
  const add=(id,html,ex)=>{const l=L(id);l.html=l.html.replace('<p class="tip">',html+'<p class="tip">');ex.forEach(x=>l.ex.push(x));};
  Object.assign(TOPICS,{pcimp:"-di mi, -iyordu mu?",enq:"Miktar anlatan (en)"});

  add("pc",`<h3>Bunlar da sorulur</h3>
 <ul><li><b>-indre fiilleri → -int:</b> <em>peindre → peint, craindre → craint, joindre → joint, éteindre → éteint, atteindre → atteint</em></li>
 <li><b>Diğer düzensizler:</b> <em>offrir → offert, découvrir → découvert, conduire → conduit, mettre → mis, écrire → écrit, dire → dit, savoir → su, pouvoir → pu, boire → bu, devoir → dû, croire → cru, courir → couru, venir → venu, vouloir → voulu, rire → ri, pleuvoir → plu, falloir → fallu, acquérir → acquis</em></li>
 <li><b>Olumsuz:</b> <em>Je <b>n'</b>ai <b>pas</b> vu.</em> Dönüşlüde: <em>Je <b>ne</b> me suis <b>pas</b> levé(e).</em></li>
 <li><b>avoir ile uyum:</b> nesne zamiri (<em>le, la, les</em>) fiilden önce geliyorsa participe ona uyar. <em>J'ai vu la pièce → Je <b>l'</b>ai vu<b>e</b>. J'ai lu les lettres → Je <b>les</b> ai lu<b>es</b>.</em></li>
 <li><b>Zaman işaretleri:</b> <em>hier, avant-hier, la semaine dernière, le mois dernier, l'année dernière</em></li>
 <li><b>Bağlaçlar:</b> <em>dès que, aussitôt que</em> (-er -mez), <em>quand, lorsque</em> (-diğinde): <em>Dès qu'il est rentré, il s'est couché.</em></li></ul>`,
 [
 {t:"m",q:"Elle a ___ les murs en blanc.",o:["peint","peindu","peigné"],a:0,e:"-indre fiilleri: peindre → peint."},
 {t:"m",q:"— Tu as aimé la chanson ? — Oui, je l'ai ___.",o:["aimée","aimé","aimés"],a:0,e:"l' = la chanson, fiilden önce → participe dişil: aimée."},
 {t:"m",q:"— Tu as lu les lettres ? — Oui, je les ai ___.",o:["lues","lu","lus"],a:0,e:"les = les lettres (dişil çoğul) → lues."},
 {t:"m",q:"___ avons trouvé un petit hôtel.",o:["Nous","Vous","Ils"],a:0,e:"avons → nous."},
 {t:"m",q:"___ sont arrivées hier soir.",o:["Elles","Ils","Elle"],a:0,e:"sont + arrivées (dişil çoğul) → elles."},
 {t:"m",q:"« Je me suis levé tôt. » cümlesinin olumsuzu hangisi?",o:["Je ne me suis pas levé tôt.","Je me ne suis pas levé tôt.","Je ne me suis levé pas tôt."],a:0,e:"ne + me suis + pas + levé."},
 {t:"m",q:"Elle a ___ partir avant la fin.",o:["dû","devu","doit"],a:0,e:"devoir → dû."},
 {t:"w",q:"Elle (offrir) ___ un cadeau à sa mère.",a:["a offert"],e:"offrir → offert, avoir ile."},
 {t:"m",q:"Dès qu'il ___, il s'est couché.",o:["est rentré","a rentré","rentrer"],a:0,e:"rentrer, être alır. dès que + passé composé."},
 {t:"m",q:"Ils ont ___ pendant tout le film.",o:["ri","rit","rié"],a:0,e:"rire → ri."},
 {t:"m",q:"se promener hangi yardımcı fiille çekilir?",o:["être","avoir","ikisiyle de"],a:0,tr:1,fix:1,e:"Bütün dönüşlü fiiller être alır: je me suis promené(e)."},
 {t:"w",q:"Nous (mettre) ___ nos manteaux.",a:["avons mis"],e:"mettre → mis."}
 ]);

  add("neg",`<h3>Diğer olumsuzluklar</h3>
 <div class="tw"><table><tr><th>Olumlu</th><th>Olumsuz</th><th>Anlam</th></tr>
 <tr><td class="fr">quelque part, partout</td><td class="fr">ne … nulle part</td><td>hiçbir yerde</td></tr>
 <tr><td class="fr">un, des, tous les</td><td class="fr">ne … aucun(e)</td><td>hiçbir</td></tr>
 <tr><td class="fr">et, ou</td><td class="fr">ne … ni … ni</td><td>ne … ne</td></tr>
 <tr><td class="fr">déjà</td><td class="fr">ne … pas encore</td><td>henüz değil</td></tr>
 <tr><td class="fr"></td><td class="fr">ne … pas du tout</td><td>hiç, kesinlikle değil</td></tr>
 <tr><td class="fr"></td><td class="fr">ne … guère</td><td>pek değil (edebi)</td></tr></table></div>
 <ul><li><em>nulle part</em> ve <em>aucun</em> da <em>personne</em> gibi participe'den sonra gelir: <em>Je ne l'ai trouvé <b>nulle part</b>. Nous n'avons fini <b>aucun</b> exercice.</em></li>
 <li>Özne olarak: <em><b>Aucun</b> de mes amis <b>n'</b>habite ici. <b>Aucune</b> boutique <b>n'</b>est ouverte.</em></li>
 <li><em>Elle n'aime <b>ni</b> le vin <b>ni</b> la bière.</em></li>
 <li><em>déjà</em>'nın iki olumsuzu var: <em>jamais</em> (hiç, bir kez bile) ve <em>pas encore</em> (henüz değil).</li>
 <li>Kısa cevap: <em>— Je ne veux pas y aller. — <b>Moi non plus.</b></em> (Ben de istemiyorum.)</li></ul>
 <p><b>Sık yapılan hatalar:</b> <em>“je n'ai pas vu rien”</em>, <em>“personne pleure”</em>, <em>“elles avaient rien caché”</em>. Üçü de yanlış: <em>rien / personne</em> ile <em>pas</em> kullanılmaz ve <em>ne</em> düşmez.</p>`,
 [
 {t:"m",q:"— Tu vas quelque part ce week-end ? — Non, je ne vais ___.",o:["nulle part","rien","personne"],a:0,e:"quelque part → ne … nulle part."},
 {t:"m",q:"— Tu as déjà déjeuné ? — Non, je n'ai ___ déjeuné.",o:["pas encore","plus","rien"],a:0,e:"déjà → pas encore: henüz yemedim."},
 {t:"m",q:"Elle n'aime ___ le vin ___ la bière.",o:["ni … ni","pas … pas","ne … ne"],a:0,e:"ne … ni … ni = ne … ne."},
 {t:"m",q:"Je n'ai ___ idée.",o:["aucune","aucun","rien"],a:0,e:"idée dişil → aucune."},
 {t:"m",q:"___ de mes cousins n'habite à Lyon.",o:["Aucun","Personne","Rien"],a:0,e:"Aucun de + isim: hiçbiri."},
 {t:"m",q:"J'ai cherché partout, mais je n'ai trouvé mes clés ___.",o:["nulle part","jamais","personne"],a:0,e:"partout ↔ nulle part."},
 {t:"m",id:"neg:18694i7",q:"— Je ne veux pas y aller. — ___ (aynı fikirde)",o:["Moi non plus.","Moi aussi.","Moi oui."],a:0,e:"Olumsuz cümleye katılmak: moi non plus."},
 {t:"m",tr:1,q:"« Je n'aime pas du tout ce film. » ne demek?",o:["Bu filmi hiç sevmiyorum.","Bu filmi henüz sevmedim.","Bu filmi artık sevmiyorum."],a:0,e:"pas du tout = hiç, kesinlikle."},
 {t:"w",q:"Olumsuz yap (aucun ile): Il y a trois chats dans la cour.",a:["il n'y a aucun chat dans la cour"],e:"aucun + tekil isim."},
 {t:"m",q:"Hangisi doğru?",o:["Personne ne m'a rien dit.","Personne m'a rien dit.","Personne ne m'a pas rien dit."],a:0,e:"ne kalır, pas gelmez. İki olumsuzluk birlikte olabilir: kimse bana bir şey söylemedi."}
 ]);

  add("temps",`<p><em>il y a … que</em> kalıbı <em>depuis</em> ile aynı anlama gelir. <em>Il y a deux ans <b>que</b> je n'ai pas vu Paul = Je n'ai pas vu Paul <b>depuis</b> deux ans.</em> (İki yıldır görmedim.)</p>`,
 [
 {t:"m",tr:1,q:"« Il y a deux ans que je n'ai pas vu Paul. » ne demek?",o:["İki yıldır Paul'ü görmedim.","İki yıl önce Paul'ü gördüm.","İki yıl boyunca Paul'ü gördüm."],a:0,e:"il y a … que = depuis."},
 {t:"m",q:"Il y a trois mois ___ j'apprends le français.",o:["que","depuis","pendant"],a:0,e:"il y a + süre + que."}
 ]);

  add("imp",`<h3>Imparfait nerelerde kullanılır?</h3>
 <ul><li>Geçmişte uzun süren durum: <em>À cette époque, les gens vivaient sans électricité.</em></li>
 <li>Alışkanlık ve sıklık kelimeleri: <em>toujours, souvent, parfois, de temps en temps, tous les jours, chaque fois que</em></li>
 <li>Tasvir, <em>être</em> + sıfat: <em>La maison était grande. Hier, j'étais fatigué.</em></li>
 <li><em>autrefois, jadis, auparavant</em> (eskiden)</li>
 <li><em>pendant que</em> (-irken), <em>au moment où</em> (tam … sırada): <em>Je lisais <b>pendant que</b> mon frère cuisinait.</em></li>
 <li>Tarih, hava, saat: <em>C'était un lundi de janvier, il neigeait, il était huit heures.</em></li>
 <li><em>si</em> + imparfait → conditionnel: <em>Si j'avais le temps, je voyagerais.</em> (Şimdilik sadece tanı.)</li></ul>`,
 [
 {t:"m",q:"___ que je préparais le dîner, il mettait la table.",o:["Pendant","Depuis","Il y a"],a:0,e:"pendant que + imparfait: -irken."},
 {t:"m",q:"L'année dernière, j'___ un peu chaque jour dans mon travail.",o:["avançais","avancais","avanceais"],a:0,e:"-cer fiilleri: a'dan önce ç."},
 {t:"m",tr:1,q:"« jadis » ne demek?",o:["eskiden","yakında","az önce"],a:0,e:"jadis = autrefois = auparavant."},
 {t:"m",q:"C'___ en 1995 et il ___ très froid.",o:["était … faisait","est … fait","sera … fera"],a:0,e:"Tarih ve hava tasviri → imparfait."},
 {t:"m",q:"Si j'___ riche, j'achèterais une maison.",o:["étais","suis","ai été"],a:0,e:"si + imparfait, ardından conditionnel."}
 ]);

  const pcimp={id:"pcimp",tt:"-di mi, -iyordu mu?",title:"passé composé ou imparfait ?",sub:"Duş alıyordum, telefon çaldı: hangi fiil hangi zamanda?",
 html:`<p>Geçmişi anlatan metinlerde ikisi birlikte kullanılır. <b>Passé composé olayı</b> verir: bir kez oldu, bitti. <b>Imparfait dekoru</b> verir: o sırada durum neydi, ne olmaktaydı, eskiden ne yapılırdı.</p>
 <div class="tw"><table><tr><th>Imparfait</th><th>Passé composé</th></tr>
 <tr><td>Alışkanlık<br><em>Avant, je prenais le bus.</em></td><td>Tek seferlik olay<br><em>Hier, j'ai pris le métro.</em></td></tr>
 <tr><td>Süren eylem<br><em>Je prenais ma douche…</em></td><td>Araya giren olay<br><em>…quand le téléphone a sonné.</em></td></tr>
 <tr><td>Tasvir, hava, duygu<br><em>Il faisait beau. J'étais fatigué.</em></td><td>Süresi belli, bitmiş eylem<br><em>Il a plu pendant deux heures.</em></td></tr></table></div>
 <h3>İşaret kelimeleri</h3>
 <ul><li><b>Imparfait:</b> <em>autrefois, avant, d'habitude, en général, chaque…, tous les…, souvent, pendant que</em></li>
 <li><b>Passé composé:</b> <em>hier, un jour, soudain, tout à coup, il y a + süre, pendant + süre, l'année dernière, en 2012</em></li></ul>
 <h3>En sık çıkan kalıplar</h3>
 <ul><li><em>Quand je suis arrivé, tout le monde <b>dormait</b>.</em> (Vardığımda herkes uyuyordu.)</li>
 <li><em>Quand j'<b>étais</b> petit, je me suis cassé le bras.</em> (Küçükken kolumu kırdım.)</li>
 <li><em>D'habitude, elle <b>se lève</b> à 7 h, mais hier, elle <b>s'est levée</b> à 9 h.</em></li>
 <li><em>Avant, je <b>prenais</b>… Un jour, j'<b>ai pris</b>… Maintenant, je <b>prends</b>…</em></li></ul>
 <p class="tip"><b>Kendine sor:</b> “Ne oldu?” sorusunun cevabıysa passé composé. “O sırada ortam nasıldı, ne yapıyordu?” sorusunun cevabıysa imparfait. <em>pendant</em> + süre görürsen eylem bitmiş demektir: passé composé.</p>`,
 ex:[
 {t:"m",q:"Je prenais ma douche quand le téléphone ___.",o:["a sonné","sonnait","sonne"],a:0,e:"Süren eylemin arasına giren olay → passé composé."},
 {t:"m",q:"Quand je suis arrivé, tout le monde ___.",o:["dormait","a dormi","dort"],a:0,e:"O sırada süren durum → imparfait: uyuyordu."},
 {t:"m",q:"D'habitude, elle se lève à 7 heures, mais hier, elle ___ à 9 heures.",o:["s'est levée","se levait","se lève"],a:0,e:"hier: tek seferlik olay → passé composé."},
 {t:"m",q:"Avant, nous ___ le bus. Un jour, nous avons pris le métro.",o:["prenions","avons pris","prendrons"],a:0,e:"avant: eski alışkanlık → imparfait."},
 {t:"m",q:"Quand j'___ petit, je me suis cassé le bras.",o:["étais","ai été","suis"],a:0,e:"Dönem, arka plan → imparfait."},
 {t:"m",id:"pcimp:17d8usd",q:"Quand nous sommes sortis, il ___ beau.",o:["faisait","a fait","fera"],a:0,e:"Dışarı çıktığımız andaki hava, yani dekor → imparfait."},
 {t:"m",q:"Hier, il ___ pendant deux heures.",o:["a plu","pleuvait","pleut"],a:0,e:"pendant + süre: bitmiş, süresi belli → passé composé."},
 {t:"m",q:"Soudain, quelqu'un ___ à la porte.",o:["a frappé","frappait","frappe"],a:0,e:"soudain: ani olay → passé composé."},
 {t:"m",q:"Autrefois, je ___ du thé. Maintenant, je bois du café.",o:["buvais","ai bu","bois"],a:0,e:"autrefois → imparfait."},
 {t:"m",q:"Nous attendions le bus quand nous ___ Paul.",o:["avons vu","voyions","voyons"],a:0,e:"Beklerken olan tek olay → passé composé."},
 {t:"m",q:"Qu'est-ce que tu ___ quand je suis entré ?",o:["faisais","as fait","fais"],a:0,e:"Girdiğimde süren eylem → imparfait."},
 {t:"w",q:"Hier, j'(rencontrer) ___ ma voisine au marché.",a:["ai rencontré"],e:"hier, tek olay → passé composé."},
 {t:"w",q:"Quand il était jeune, il (jouer) ___ au foot tous les jours.",a:["jouait"],e:"tous les jours: alışkanlık → imparfait."},
 {t:"m",tr:1,q:"« Quand il est arrivé, nous dînions. » ne demek?",o:["O geldiğinde yemek yiyorduk.","O gelince yemek yedik.","O gelmeden yemeği bitirmiştik."],a:0,e:"dînions imparfait: o geldiği sırada yemek sürüyordu."}
 ]};

  const enq={id:"enq",tt:"Bir tane var, ondan istiyorum",title:"en",sub:"Miktarı ve de ile gelen fiilleri kısaltmak: üç tane var, ondan söz ediyorum.",
 html:`<p><em>en</em> yalnızca “oradan” demek değil. İki kullanımı daha var.</p>
 <h3>1. Miktar</h3>
 <p><em>un, une, des, du, de la, de l'</em> ya da bir miktar sözüyle gelen ismin yerini tutar. Sayı ya da miktar cümlenin sonunda kalır.</p>
 <div class="tw"><table><tr><th>Soru</th><th>Cevap</th></tr>
 <tr><td class="fr">Tu as <b>un</b> stylo ?</td><td class="fr">Oui, j'<b>en</b> ai <b>un</b>. / Non, je n'<b>en</b> ai pas.</td></tr>
 <tr><td class="fr">Vous regardez <b>des</b> séries ?</td><td class="fr">Oui, j'<b>en</b> regarde beaucoup.</td></tr>
 <tr><td class="fr">Tu veux <b>du</b> thé ?</td><td class="fr">Oui, j'<b>en</b> veux.</td></tr>
 <tr><td class="fr">Elle a <b>plusieurs</b> chats ?</td><td class="fr">Oui, elle <b>en</b> a plusieurs.</td></tr>
 <tr><td class="fr">Vous voulez <b>une bouteille d'</b>eau ?</td><td class="fr">Oui, j'<b>en</b> veux une bouteille.</td></tr>
 <tr><td class="fr">Il y a combien de chaises ?</td><td class="fr">Il y <b>en</b> a six.</td></tr></table></div>
 <p>Olumsuzda sayı düşer: <em>Je n'en ai pas.</em> Passé composé'de yardımcı fiilin önünde: <em>J'en ai bu.</em></p>
 <h3>2. de alan fiiller</h3>
 <p>Fiil <em>de</em> ile kullanılıyorsa ve söz konusu şey cansızsa <em>en</em> gelir: <em>parler de, avoir peur de, avoir besoin de, avoir envie de, profiter de, se souvenir de, s'occuper de, être content de</em>.</p>
 <ul><li><em>Vous parlez de vos vacances ? Oui, nous <b>en</b> parlons.</em></li>
 <li><em>Tu as peur de l'orage ? Non, je n'<b>en</b> ai pas peur.</em></li></ul>
 <p class="tip"><b>Okuma ipucu:</b> Fiilin önünde <em>en</em> görünce geriye bak: bir yer mi (oradan), bir miktar mı (ondan, onlardan), yoksa <em>de</em>'li bir fiilin nesnesi mi (ondan, o konuda)?</p>`,
 ex:[
 {t:"m",q:"— Tu as un stylo ? — Oui, j'___ ai un.",o:["en","y","le"],a:0,e:"un + isim → en, sayı sonda kalır."},
 {t:"m",q:"— Tu veux du thé ? — Oui, j'___ veux.",o:["en","le","y"],a:0,e:"du + isim → en."},
 {t:"m",q:"— Vous avez des questions ? — Non, je n'___ ai pas.",o:["en","les","y"],a:0,e:"des + isim → en."},
 {t:"m",q:"— Tu as une voiture ? Hangisi doğru cevap?",o:["Oui, j'en ai une.","Oui, j'ai en une.","Oui, j'y ai une."],a:0,e:"en fiilin önünde, une sonda."},
 {t:"m",q:"— Il y a combien de chaises ? — Il y ___ a six.",o:["en","y","les"],a:0,e:"il y en a + sayı."},
 {t:"m",q:"— Tu bois beaucoup de café ? — Oui, j'en bois ___.",o:["beaucoup","beaucoup de","très"],a:0,e:"en zaten “de café”nin yerini tuttu, de tekrar edilmez."},
 {t:"m",q:"— Vous parlez de vos vacances ? — Oui, nous ___ parlons.",o:["en","y","la"],a:0,e:"parler de → en."},
 {t:"m",q:"— Tu as peur de l'orage ? — Non, je n'___ ai pas peur.",o:["en","y","la"],a:0,e:"avoir peur de → en."},
 {t:"m",q:"— Vous avez pris du dessert ? — Oui, j'___ ai pris.",o:["en","y","les"],a:0,e:"du dessert → en, yardımcı fiilin önünde."},
 {t:"w",q:"en ile cevapla: — Tu veux un café ? — Oui, …",a:["oui, j'en veux un","j'en veux un","oui j'en veux un"],e:"J'en veux un."},
 {t:"m",q:"— Tu as besoin de ton ordinateur ? — Oui, j'___ ai besoin.",o:["en","y","le"],a:0,e:"avoir besoin de → en."},
 {t:"m",q:"« Des séries ? J'en regarde beaucoup. » Burada en neyin yerini tutuyor?",o:["des séries","beaucoup","je"],a:0,e:"en = des séries."},
 {t:"m",q:"— Tu te souviens de ce voyage ? — Oui, je m'___ souviens très bien.",o:["en","y","le"],a:0,e:"se souvenir de → en."}
 ]};
  GRAMMAR2.splice(GRAMMAR2.findIndex(l=>l.id==="imp")+1,0,pcimp);
  GRAMMAR2.splice(GRAMMAR2.findIndex(l=>l.id==="yen")+1,0,enq);
  const y=L("yen");y.html=y.html.replace('<p class="tip">','<p><em>en</em>\'in miktar ve <em>de</em>\'li fiillerle kullanımı bir sonraki derste.</p><p class="tip">');

  [
  // passé composé / imparfait
  B("pcimp","Je ___ un film quand la lumière s'est éteinte.","regardais|ai regardé|regarde|regarderai","Süren eylem → imparfait."),
  B("pcimp","Quand nous sommes arrivés, il ___ déjà.","pleuvait|a plu|pleut|pleuvra","Vardığımızda süren durum → imparfait."),
  B("pcimp","D'habitude, elle prenait le bus, mais hier, elle ___ un taxi.","a pris|prenait|prend|prendra","hier: tek olay → passé composé."),
  B("pcimp","Quand j'étais enfant, je ___ tous les étés chez mes grands-parents.","passais|ai passé|passe|suis passé","tous les étés: alışkanlık → imparfait."),
  B("pcimp","Tout à coup, quelqu'un ___ à la porte.","a frappé|frappait|frappe|frappera","tout à coup: ani olay → passé composé."),
  B("pcimp","Quand je suis sorti ce matin-là, il ___ très froid.","faisait|a fait|fait|fera","Hava tasviri → imparfait."),
  B("pcimp","Hier, nous ___ pendant trois heures.","avons marché|marchions|marchons|marcherons","pendant + süre: bitmiş eylem → passé composé."),
  B("pcimp","Pendant que je ___, mon frère faisait ses devoirs.","cuisinais|ai cuisiné|cuisine|cuisinerai","pendant que + imparfait: iki eylem aynı anda sürüyor."),
  B("pcimp","L'année dernière, il ___ de changer de métier.","a décidé|décidait|décide|décidera","Tek seferlik karar → passé composé."),
  B("pcimp","Avant, je ___ du café. Un jour, j'ai goûté le thé. Maintenant, je bois du thé.","buvais|ai bu|bois|boirai","avant: eski alışkanlık → imparfait."),
  B("pcimp","Nous ___ dans le parc quand nous avons vu Paul.","marchions|avons marché|marchons|marcherons","Arka planda süren eylem → imparfait."),
  B("pcimp","Quand elle ___ jeune, elle a habité deux ans à Londres.","était|a été|est|sera","Dönem, arka plan → imparfait."),
  B("pcimp","« Quand il est entré, tout le monde parlait. » Cela veut dire :","Les gens parlaient déjà avant son arrivée.|Les gens ont commencé à parler après son arrivée.|Personne ne parlait.|Il parlait à tout le monde.","parlait imparfait: o girdiğinde konuşma zaten sürüyordu."),
  B("pcimp","Quand je me suis réveillé, il ___ beau et les oiseaux ___.","faisait … chantaient|a fait … ont chanté|fait … chantent|fera … chanteront","Uyandığın anda süren sahne: ikisi de imparfait."),
  // en: quantité, de
  B("enq","— Tu as des frères ? — Oui, j'___ ai deux.","en|y|les|le","des + isim → en, sayı sonda."),
  B("enq","— Vous voulez du café ? — Non merci, je n'___ veux pas.","en|y|le|lui","du + isim → en."),
  B("enq","— Il y a encore du pain ? — Non, il n'y ___ a plus.","en|le|les|lui","il n'y en a plus: artık yok."),
  B("enq","— Tu manges beaucoup de fruits ? — Oui, j'en mange ___.","beaucoup|beaucoup de|des|les","en varken de tekrar edilmez."),
  B("enq","— Elle a une voiture ? — Oui, elle ___.","en a une|a en une|y a une|la a une","en fiilin önünde, une sonda."),
  B("enq","— Vous parlez souvent de votre travail ? — Oui, nous ___ parlons souvent.","en|y|le|lui","parler de → en."),
  B("enq","— Tu as besoin de ce livre ? — Non, je n'___ ai pas besoin.","en|y|le|lui","avoir besoin de → en."),
  B("enq","« J'en ai acheté trois. » peut répondre à :","Tu as acheté des billets ?|Tu es allé au cinéma ?|Tu habites à Paris ?|Tu penses à Marie ?","en = des billets, trois sayısı sonda."),
  B("enq","— Tu as peur des chiens ? — Oui, j'___ ai peur.","en|y|les|leur","avoir peur de → en."),
  B("enq","— Combien de langues parlez-vous ? — J'___ parle trois.","en|y|les|le","combien de … → en + sayı."),
  B("enq","Quelle phrase est correcte ?","Je n'en ai pas.|Je n'ai en pas.|Je n'ai pas en.|J'en n'ai pas.","ne + en + fiil + pas."),
  B("neg","— Vous allez quelque part cet été ? — Non, nous n'allons ___.","nulle part|rien|personne|aucun","quelque part → nulle part."),
  B("neg","Elle ne mange ___ viande ___ poisson.","ni … ni|pas … pas|ne … ne|ni … pas","ne … ni … ni."),
  B("neg","Je n'ai ___ ami dans cette ville.","aucun|aucune|rien|personne","ami eril → aucun."),
  B("neg","— Tu as déjà fini ? — Non, je n'ai ___ fini.","pas encore|plus|personne|nulle part","déjà → pas encore: henüz değil."),
  B("neg","___ étudiant n'a réussi l'examen.","Aucun|Personne|Rien|Jamais","Aucun + isim + ne: hiçbir öğrenci."),
  B("neg","— Je n'aime pas le brouillard. — ___ (aynı fikirde)","Moi non plus.|Moi aussi.|Moi oui.|Moi pas.","Olumsuz cümleye katılmak: moi non plus."),
  B("neg","J'ai cherché mon portefeuille partout, mais je ne l'ai trouvé ___.","nulle part|personne|rien|aucun","partout ↔ nulle part."),
  B("neg","Je ne veux pas ___ sortir ce soir : je suis trop fatigué.","du tout|de tout|rien|aucun","ne … pas du tout = kesinlikle değil."),
  B("pc","— Tu as vu Marie ? — Oui, je l'ai ___ hier.","vue|vu|vus|vues","l' = Marie, fiilden önce → vue."),
  B("pc","— Vous avez lu ces livres ? — Oui, nous les avons ___.","lus|lu|lues|lue","les = ces livres (eril çoğul) → lus."),
  B("pc","___ ai accueilli mes amis à la gare.","J'|Tu|Il|Nous","ai → je."),
  B("pc","___ êtes arrivés en retard ?","Vous|Nous|Ils|Tu","êtes → vous."),
  B("pc","Quel verbe se conjugue avec « être » au passé composé ?","tomber|regarder|boire|écouter","tomber: je suis tombé(e)."),
  B("pc","Quel verbe se conjugue avec « avoir » au passé composé ?","courir|venir|naître|rester","courir: j'ai couru. Diğerleri être alır."),
  B("pc","Il a ___ la lumière avant de sortir.","éteint|éteindu|éteigné|éteindre","-indre → -int: éteint."),
  B("pc","Elle ne ___ pas réveillée à l'heure.","s'est|s'a|est se|a se","Dönüşlü olumsuz: elle ne s'est pas réveillée."),
  B("pc","Nous avons ___ un bon restaurant près d'ici.","découvert|découvri|découvré|découvru","découvrir → découvert."),
  B("pc","Aussitôt qu'il ___ la veste, il l'a achetée.","a vu|a voir|est vu|a vue","voir → vu, avoir ile; nesne fiilden sonra olduğu için uyum yok."),
  B("imp","___ je lisais, les enfants jouaient dans le jardin.","Pendant que|Il y a|Depuis|Pendant","pendant que + imparfait: -irken."),
  B("imp","Ce jour-là, nous ___ lentement à cause de la neige.","avancions|avançions|avancons|avanceons","i'den önce ç gerekmez: avancions."),
  B("imp","« Jadis » est un synonyme de :","autrefois|demain|bientôt|maintenant","jadis = autrefois = eskiden."),
  B("imp","C'___ en hiver et il ___ très froid.","était … faisait|est … fera|sera … faisait|a été … fait","Tarih ve hava tasviri → imparfait.")
  ].forEach(x=>BANK.push(x));

  Object.assign(INF,{"peindre":"boyamak, resim yapmak","craindre":"korkmak","éteindre":"söndürmek, kapatmak","conduire":"araba sürmek","découvrir":"keşfetmek","rire":"gülmek","acquérir":"edinmek","falloir":"gerekmek"});
  [["peint","peindre"],["craint","craindre"],["éteint","éteindre"],["conduit","conduire"],["découvert","découvrir"],["ri","rire"],["acquis","acquérir"],["fallu","falloir"]].forEach(f=>FORMS.push([f[0],f[1],"participe passé"]));
})();

/* ===================== PRÉSENT TEKRAR ===================== */
(function(){
  TOPICS.pres="Şimdiki zaman (présent)";
  GRAMMAR1.unshift({id:"pres",tt:"Şimdiki zaman",title:"le présent",sub:"Şu an yaptıklarını ve alışkanlıklarını anlatmak: çalışıyorum, her sabah kahve içerim.",
 html:`<p>Fransızcada “çalışıyorum” ile “çalışırım” aynı biçimdir: <em>je travaille</em>. Bu zamanla şu an yaptığını da, her zaman yaptığını da söylersin.</p>
 <h3>-er fiilleri</h3>
 <p><em>parler</em> (konuşmak): <em>je parl<b>e</b>, tu parl<b>es</b>, il parl<b>e</b>, nous parl<b>ons</b>, vous parl<b>ez</b>, ils parl<b>ent</b></em></p>
 <div class="tw"><table><tr><th>Tip</th><th>Ne değişir?</th><th>Örnek</th></tr>
 <tr><td>-ger</td><td><em>nous</em>'da e eklenir</td><td class="fr">nous mang<b>e</b>ons</td></tr>
 <tr><td>-cer</td><td><em>nous</em>'da ç olur</td><td class="fr">nous pla<b>ç</b>ons</td></tr>
 <tr><td>-yer</td><td>y → i (nous, vous hariç)</td><td class="fr">j'essa<b>i</b>e, nous essayons</td></tr>
 <tr><td>appeler, jeter</td><td>ünsüz çiftlenir (nous, vous hariç)</td><td class="fr">j'appe<b>ll</b>e, je je<b>tt</b>e, nous appelons</td></tr>
 <tr><td>acheter, préférer</td><td>e / é → è (nous, vous hariç)</td><td class="fr">j'ach<b>è</b>te, je préf<b>è</b>re, nous achetons</td></tr></table></div>
 <h3>-ir fiilleri (2. grup)</h3>
 <p><em>finir</em> (bitirmek): <em>je fin<b>is</b>, tu fin<b>is</b>, il fin<b>it</b>, nous fin<b>issons</b>, vous fin<b>issez</b>, ils fin<b>issent</b></em>. Aynı kalıp: <em>choisir, réussir, réfléchir, grandir</em>.</p>
 <h3>Düzensizler</h3>
 <div class="tw"><table><tr><th></th><th>je</th><th>nous</th><th>ils</th></tr>
 <tr><td class="fr">être</td><td class="fr">suis</td><td class="fr">sommes</td><td class="fr">sont</td></tr>
 <tr><td class="fr">avoir</td><td class="fr">ai</td><td class="fr">avons</td><td class="fr">ont</td></tr>
 <tr><td class="fr">aller</td><td class="fr">vais</td><td class="fr">allons</td><td class="fr">vont</td></tr>
 <tr><td class="fr">faire</td><td class="fr">fais</td><td class="fr">faisons</td><td class="fr">font</td></tr>
 <tr><td class="fr">prendre</td><td class="fr">prends</td><td class="fr">prenons</td><td class="fr">prennent</td></tr>
 <tr><td class="fr">pouvoir</td><td class="fr">peux</td><td class="fr">pouvons</td><td class="fr">peuvent</td></tr>
 <tr><td class="fr">vouloir</td><td class="fr">veux</td><td class="fr">voulons</td><td class="fr">veulent</td></tr>
 <tr><td class="fr">devoir</td><td class="fr">dois</td><td class="fr">devons</td><td class="fr">doivent</td></tr>
 <tr><td class="fr">savoir</td><td class="fr">sais</td><td class="fr">savons</td><td class="fr">savent</td></tr>
 <tr><td class="fr">connaître</td><td class="fr">connais</td><td class="fr">connaissons</td><td class="fr">connaissent</td></tr>
 <tr><td class="fr">boire</td><td class="fr">bois</td><td class="fr">buvons</td><td class="fr">boivent</td></tr>
 <tr><td class="fr">croire</td><td class="fr">crois</td><td class="fr">croyons</td><td class="fr">croient</td></tr>
 <tr><td class="fr">venir</td><td class="fr">viens</td><td class="fr">venons</td><td class="fr">viennent</td></tr>
 <tr><td class="fr">sortir, partir</td><td class="fr">sors, pars</td><td class="fr">sortons</td><td class="fr">sortent</td></tr>
 <tr><td class="fr">peindre</td><td class="fr">peins</td><td class="fr">peignons</td><td class="fr">peignent</td></tr></table></div>
 <p>Ezberden çıkmayan iki biçim: <em>vous <b>faites</b></em>, <em>vous <b>dites</b></em>.</p>
 <h3>Kalıplar</h3>
 <ul><li><em>pouvoir, vouloir, devoir, savoir</em> + mastar: <em>Je peux conduire. Vous devez étudier.</em></li>
 <li><em>savoir</em> bir bilgi ya da beceri içindir, <em>connaître</em> bir kişi ya da yer için: <em>Je sais nager. Je connais Paris.</em></li>
 <li><em>faire <b>de</b></em> + spor, enstrüman: <em>Il fait du judo.</em> <em>jouer <b>à</b></em> + spor, oyun; <em>jouer <b>de</b></em> + enstrüman.</li>
 <li><em>faire</em> + mastar = yaptırmak: <em>Elle fait réparer son vélo.</em></li>
 <li><em>depuis</em> + présent: <em>Nous habitons ici depuis trois ans.</em></li>
 <li><em>si</em> + présent → présent ya da emir: <em>Si tu es libre, on peut sortir. Si tu es fatigué, repose-toi.</em></li></ul>
 <p><b>Sık yapılan hata:</b> <em>“L'eau bouillit”</em> değil, <em>L'eau <b>bout</b> à 100 °C</em>.</p>
 <p class="tip"><b>Neden önemli?</b> Imparfait kökü <em>nous</em> çekiminden alınır: <em>nous buv-ons → je buvais, nous pren-ons → je prenais, nous finiss-ons → je finissais</em>. <em>nous</em> hâlini bilmezsen imparfait'yi de kuramazsın.</p>`,
 ex:[
 {t:"m",q:"Nous ___ des fruits tous les jours.",o:["mangeons","mangons","mangez"],a:0,e:"-ger: nous'da e eklenir."},
 {t:"m",q:"Nous ___ les livres sur la table.",o:["plaçons","placons","placeons"],a:0,e:"-cer: nous'da ç."},
 {t:"m",q:"J'___ un nouveau pull.",o:["essaie","essaies","essayons"],a:0,e:"-yer: j'essaie (essaye de olur)."},
 {t:"m",q:"Tu ___ ta mère ce soir ?",o:["appelles","appeles","appelez"],a:0,e:"appeler: tu appelles, çift l."},
 {t:"m",q:"Elle ___ du pain tous les matins.",o:["achète","achete","achéte"],a:0,e:"acheter: è."},
 {t:"m",q:"Vous ___ le thé ou le café ?",o:["préférez","préfèrez","préferez"],a:0,e:"nous ve vous'da é kalır: préférez."},
 {t:"m",q:"Les étudiants ___ leurs devoirs à 18 h.",o:["finissent","finient","finissons"],a:0,e:"2. grup: ils finissent."},
 {t:"m",q:"Qu'est-ce que vous ___ ?",o:["faites","faisez","faitez"],a:0,e:"vous faites, düzensiz."},
 {t:"m",q:"Ils ___ le bus chaque matin.",o:["prennent","prenent","prendent"],a:0,e:"ils prennent, çift n."},
 {t:"m",q:"Elles ne ___ pas venir ce soir.",o:["peuvent","peuves","pouvent"],a:0,e:"pouvoir: ils peuvent."},
 {t:"m",q:"Je ___ Julien depuis dix ans.",o:["connais","sais","connaît"],a:0,e:"Kişi → connaître."},
 {t:"m",q:"Elle ___ jouer du piano.",o:["sait","connaît","sais"],a:0,e:"Beceri + mastar → savoir."},
 {t:"m",q:"Nous ___ du thé le matin.",o:["buvons","boivons","boivent"],a:0,e:"boire: nous buvons."},
 {t:"w",q:"Ils (vouloir) ___ partir demain.",a:["veulent"],e:"vouloir: ils veulent."},
 {t:"w",q:"Vous (devoir) ___ étudier sérieusement.",a:["devez"],e:"devoir: vous devez."},
 {t:"m",q:"Lina fait ___ piano et joue ___ tennis.",o:["du … au","au … du","de … à"],a:0,e:"faire de + enstrüman; jouer à + spor."},
 {t:"m",q:"Si tu es fatigué, ___ un peu.",o:["dors","dort","dormir"],a:0,e:"si + présent → emir kipi: dors."},
 {t:"m",q:"Ils ___ les murs en bleu.",o:["peignent","peindent","peinent"],a:0,e:"peindre: ils peignent."},
 {t:"m",q:"nous buvons → imparfait: je ___",o:["buvais","boivais","buvois"],a:0,e:"Kök nous'dan: buv- + ais."}
 ]});
  [
  B("pres","Nous ___ à neuf heures.","commençons|commencons|commenceons|commençez","-cer: nous commençons."),
  B("pres","Nous ___ beaucoup en été.","voyageons|voyagons|voyagez|voyageont","-ger: nous voyageons."),
  B("pres","Tu ___ comment ?","t'appelles|t'appeles|t'appelez|t'appelle","s'appeler: tu t'appelles."),
  B("pres","Elle ___ un cadeau pour sa mère.","achète|achete|achéte|achètes","acheter: elle achète."),
  B("pres","Ils ___ toujours leur travail à l'heure.","finissent|finient|finissons|finisent","2. grup: ils finissent."),
  B("pres","Vous ___ du sport ?","faites|faisez|faitez|font","vous faites."),
  B("pres","Mes parents ___ le train.","prennent|prenent|prendent|prend","ils prennent."),
  B("pres","Je ne ___ pas venir demain.","peux|peut|peus|pouvoir","je peux."),
  B("pres","Ils ___ partir en vacances.","veulent|voulent|veuillent|veut","ils veulent."),
  B("pres","Tu ___ nager ?","sais|connais|sait|connaît","Beceri + mastar → savoir; tu sais."),
  B("pres","Je ___ bien cette ville.","connais|sais|connaît|sait","Yer → connaître; je connais."),
  B("pres","Vous ___ du café le matin ?","buvez|boivez|boivent|buvons","boire: vous buvez."),
  B("pres","Ils ___ que c'est vrai.","croient|croyent|croivent|croit","croire: ils croient."),
  B("pres","Elles ___ travailler ce week-end.","doivent|devent|doit|devoient","devoir: ils doivent."),
  B("pres","Elle joue ___ guitare.","de la|à la|la|du","Enstrüman: jouer de la guitare."),
  B("pres","Si tu ___, on peut sortir ce soir.","veux|voudras|voulais|vouloir","si + présent."),
  B("pres","J'___ le français depuis six mois.","apprends|ai appris|apprenais|apprendre","depuis + présent: hâlâ öğreniyorum.")
  ].forEach(x=>BANK.push(x));
  [["ils peuvent","pouvoir"],["ils veulent","vouloir"],["ils doivent","devoir"],["ils savent","savoir"],["ils font","faire"],["vous faites","faire"],["ils prennent","prendre"],["ils boivent","boire"],["nous buvons","boire"],["ils croient","croire"],["nous peignons","peindre"],["ils viennent","venir"],["ils vont","aller"],["je vais","aller"]].forEach(f=>FORMS.push([f[0],f[1],"présent"]));
})();

/* ===================== TUZAK SORULARI + SON GÜN ÖZETİ ===================== */
(function(){
  [
  B("temps","Je travaille dans cette entreprise ___ 2020, et j'aime toujours mon travail.","depuis|il y a|pendant|dans","Hâlâ çalışıyorum → depuis."),
  B("temps","J'ai travaillé dans cette entreprise ___ cinq ans, de 2015 à 2020.","pendant|depuis|il y a|dans","Bitti, süresi belli → pendant."),
  B("temps","J'ai commencé ce travail ___ cinq ans.","il y a|depuis|pendant|dans","Başlama anı, beş yıl önce → il y a."),
  B("temps","Dans « Il est parti il y a un an », « il y a » exprime :","un moment du passé|une chose qui existe|une action qui continue|un projet futur","il y a + süre = … önce. “Var” anlamındaki il y a ile karıştırma."),
  B("neg","Quelle phrase est correcte ?","Je n'ai rien entendu.|Je n'ai entendu rien.|Je n'ai pas rien entendu.|J'ai rien n'entendu.","rien, yardımcı fiil ile participe arasına girer."),
  B("neg","Quelle phrase est correcte ?","Je n'ai entendu personne.|Je n'ai personne entendu.|Je n'ai pas entendu personne.|J'ai personne n'entendu.","personne, rien'in tersine participe'den sonra gelir."),
  B("neg","— Tu as déjà mangé des escargots ? — Non, je n'en ai ___ mangé de ma vie.","jamais|pas encore|plus|rien","de ma vie (hayatımda): hiç, bir kez bile → jamais."),
  B("neg","— Le film a déjà commencé ? — Non, il n'a ___ commencé : il reste cinq minutes.","pas encore|jamais|plus|rien","Birazdan başlayacak → pas encore (henüz değil)."),
  B("neg","— Tu habites toujours à Izmir ? — Non, je n'y habite ___.","plus|jamais|pas encore|rien","Burada toujours = hâlâ. Olumsuzu ne … plus."),
  B("neg","« Il y a plus de monde aujourd'hui. » Ici, « plus » veut dire :","davantage|ne … plus|jamais|personne","ne yoksa plus = daha fazla. Olumsuzluk değil."),
  B("neg","« Une personne a téléphoné. » Cela veut dire :","Quelqu'un a téléphoné.|Personne n'a téléphoné.|Rien ne s'est passé.|Tout le monde a téléphoné.","une personne = bir kişi. Olumsuz olması için ne gerekir."),
  B("neg","Il n'y a pas ___ lait dans le frigo.","de|du|le|des","Olumsuzda du → de."),
  B("yen","J'arrive à la bibliothèque à 9 h et j'___ sors à midi.","en|y|la|lui","sortir DE la bibliothèque → en."),
  B("yen","La bibliothèque ? J'___ vais tous les samedis.","y|en|la|lui","aller À la bibliothèque → y."),
  B("enq","— Tu veux des pommes ? — Oui, j'___ veux deux.","en|y|les|des","des + isim → en, sayı sonda."),
  B("yen","— Tu veux aller au cinéma ? — Oui, je veux ___ aller.","y|en|le|lui","au cinéma → y, mastarın önünde."),
  B("pres","Je ___ que tu as raison.","sais|connais|sait|connaît","savoir que …: bir bilgiyi bilmek."),
  B("pres","Tu ___ le nouveau professeur ?","connais|sais|connaît|sait","Bir kişiyi tanımak → connaître."),
  B("adj","« Ma chambre est propre. » Cela veut dire :","Elle n'est pas sale.|Elle est à moi.|Elle est grande.|Elle est ancienne.","propre isimden sonra ya da être ile: temiz."),
  B("adj","« J'ai ma propre chambre. » Cela veut dire :","La chambre est à moi seul.|La chambre n'est pas sale.|La chambre est vieille.|La chambre est petite.","propre isimden önce: kendi."),
  B("adj","« Une maison ancienne » est :","une maison très vieille|une maison où j'habitais avant|une maison propre|une maison nouvelle","ancien isimden sonra: çok eski, antika."),
  B("adj","Il y a ___ jolies maisons et ___ maisons modernes dans ce quartier.","de … des|des … de|de … de|du … des","Sıfat isimden önceyse de, sonraysa des."),
  B("voc1","Il joue ___ foot et elle joue ___ violon.","au … du|du … au|au … au|du … du","Spor: jouer à. Enstrüman: jouer de."),
  B("voc1","« Assister à un match » veut dire :","regarder un match sur place|aider les joueurs|jouer un match|gagner un match","assister à = izlemek. Yardım etmek = aider."),
  B("voc1","Un « salon du livre » est :","une grande exposition de livres|une pièce de la maison|une bibliothèque|un magasin de meubles","un salon burada fuar demek."),
  B("voc1","Mardi, je suis ___ : on peut se voir. Et le musée est ___ ce jour-là, on ne paie pas.","libre … gratuit|gratuit … libre|libre … libre|gratuit … gratuit","libre = müsait, gratuit = ücretsiz."),
  B("voc2","Je me ___ son nom, mais je ne me ___ pas de son visage.","rappelle … souviens|souviens … rappelle|rappelle … rappelle|souviens … souviens","se rappeler + isim; se souvenir DE + isim."),
  B("pc","Elles sont ___ à Paris et elles ont ___ le Louvre.","allées … visité|allé … visité|allées … visitées|allé … visitées","être ile özneye uyum var, avoir ile yok."),
  B("pc","Elle ___ levée tôt et elle ___ pris le bus.","s'est … a|s'a … est|est … a|s'est … est","se lever dönüşlü → être; prendre → avoir."),
  B("pc","Marie ? Je l'ai ___ hier. Et j'ai ___ sa sœur aussi.","vue … vu|vu … vue|vue … vue|vu … vu","Nesne fiilden önceyse (l') uyum var, sonraysa (sa sœur) yok."),
  B("pcimp","Hier, il ___ toute la journée.","a plu|pleuvait|pleut|plu","toute la journée: süresi belli, bitmiş → passé composé."),
  B("pcimp","Je ___ quand tu as téléphoné : tu m'as réveillé !","dormais|ai dormi|dors|dormirai","Telefon geldiğinde süren durum → imparfait."),
  B("imp","À cette époque, nous ___ beaucoup et nous ___ tôt.","mangions … commencions|mangeions … commençions|mangions … commençions|mangeions … commencions","nous'da i'den önce ne e ne ç gerekir."),
  B("imp","Autrefois, je ___ beaucoup et je ___ tôt.","mangeais … commençais|mangais … commencais|mangeais … commencais|mangais … commençais","a'dan önce: mangeais (e), commençais (ç).")
  ].forEach(x=>{x.trap=1;BANK.push(x);});
})();
const OZET=[
["Présent: en çok sorulanlar",`<ul><li><em>nous mang<b>e</b>ons, nous pla<b>ç</b>ons</em></li><li><em>vous <b>faites</b>, vous <b>dites</b></em></li><li><em>ils prennent, peuvent, veulent, doivent, boivent, viennent, vont, font</em></li><li><em>savoir</em> + bilgi, mastar: <em>Je sais nager.</em> <em>connaître</em> + kişi, yer: <em>Je connais Paris.</em></li><li><em>jouer <b>à</b></em> + spor, oyun; <em>jouer <b>de</b></em> + enstrüman</li></ul>`],
["Passé composé",`<p><b>avoir / être (présent) + participe passé</b></p>
<p><b>être alanlar:</b> <em>aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, passer, retourner, devenir</em> ve <b>bütün dönüşlü fiiller</b>.</p>
<ul><li>être ile özneye uyum: <em>elle est allé<b>e</b>, ils sont parti<b>s</b>, elles sont né<b>es</b></em></li><li>avoir ile uyum yok: <em>elles ont joué</em>. Ama nesne zamiri öndeyse var: <em>je l'ai vu<b>e</b>, je les ai lu<b>s</b></em></li><li>Olumsuz: <em>je <b>n'</b>ai <b>pas</b> vu</em>, <em>je <b>ne</b> me suis <b>pas</b> levé</em></li><li>Ekler: <em>-er → é, -ir → i, -re / -oir → u, -indre → int</em></li></ul>
<div class="tw oz4"><table><tr><th colspan="4">Düzensiz participe'ler</th></tr>
<tr><td class="fr">avoir → <b>eu</b></td><td class="fr">être → <b>été</b></td><td class="fr">faire → <b>fait</b></td><td class="fr">dire → <b>dit</b></td></tr>
<tr><td class="fr">prendre → <b>pris</b></td><td class="fr">mettre → <b>mis</b></td><td class="fr">écrire → <b>écrit</b></td><td class="fr">conduire → <b>conduit</b></td></tr>
<tr><td class="fr">ouvrir → <b>ouvert</b></td><td class="fr">offrir → <b>offert</b></td><td class="fr">découvrir → <b>découvert</b></td><td class="fr">peindre → <b>peint</b></td></tr>
<tr><td class="fr">voir → <b>vu</b></td><td class="fr">lire → <b>lu</b></td><td class="fr">boire → <b>bu</b></td><td class="fr">croire → <b>cru</b></td></tr>
<tr><td class="fr">savoir → <b>su</b></td><td class="fr">pouvoir → <b>pu</b></td><td class="fr">devoir → <b>dû</b></td><td class="fr">vouloir → <b>voulu</b></td></tr>
<tr><td class="fr">recevoir → <b>reçu</b></td><td class="fr">vivre → <b>vécu</b></td><td class="fr">courir → <b>couru</b></td><td class="fr">tenir → <b>tenu</b></td></tr>
<tr><td class="fr">venir → <b>venu</b></td><td class="fr">devenir → <b>devenu</b></td><td class="fr">naître → <b>né</b></td><td class="fr">mourir → <b>mort</b></td></tr>
<tr><td class="fr">rire → <b>ri</b></td><td class="fr">pleuvoir → <b>plu</b></td><td class="fr">falloir → <b>fallu</b></td><td class="fr">éteindre → <b>éteint</b></td></tr></table></div>`],
["Olumsuzluk",`<div class="tw"><table><tr><th>Olumlu</th><th>Olumsuz</th><th>Anlam</th></tr>
<tr><td class="fr">quelque chose, tout</td><td class="fr">ne … rien</td><td>hiçbir şey</td></tr>
<tr><td class="fr">quelqu'un, tout le monde</td><td class="fr">ne … personne</td><td>hiç kimse</td></tr>
<tr><td class="fr">toujours, souvent, parfois, déjà</td><td class="fr">ne … jamais</td><td>hiç, asla</td></tr>
<tr><td class="fr">encore, toujours (hâlâ)</td><td class="fr">ne … plus</td><td>artık değil</td></tr>
<tr><td class="fr">déjà</td><td class="fr">ne … pas encore</td><td>henüz değil</td></tr>
<tr><td class="fr">quelque part, partout</td><td class="fr">ne … nulle part</td><td>hiçbir yerde</td></tr>
<tr><td class="fr">un, des, tous</td><td class="fr">ne … aucun(e)</td><td>hiçbir</td></tr>
<tr><td class="fr">et, ou</td><td class="fr">ne … ni … ni</td><td>ne … ne</td></tr></table></div>
<ul><li>Passé composé'de araya girenler: <em>je n'ai <b>rien</b> vu, je n'ai <b>jamais</b> vu, je n'ai <b>plus</b> vu</em></li><li>Participe'den sonra gelenler: <em>je n'ai vu <b>personne</b>, <b>nulle part</b>, <b>aucun</b> film</em></li><li>Özne olunca <em>ne</em> kalır: <em><b>Personne ne</b> vient. <b>Rien n'</b>est facile. <b>Aucun</b> ami <b>n'</b>est venu.</em></li><li><em>rien, personne, jamais, plus</em> ile <em>pas</em> kullanılmaz.</li><li>Olumsuzda <em>un, une, des, du, de la → <b>de</b></em>: <em>je n'ai pas de vélo</em></li></ul>`],
["depuis, il y a, pendant",`<div class="tw"><table><tr><th></th><th>Anlam</th><th>Zaman</th><th>Örnek</th></tr>
<tr><td class="fr"><b>depuis</b></td><td>-dir, -den beri; hâlâ sürüyor</td><td>présent</td><td class="fr">J'habite ici depuis 2020.</td></tr>
<tr><td class="fr"><b>il y a</b></td><td>… önce; bitti</td><td>passé composé</td><td class="fr">Je suis arrivé il y a un an.</td></tr>
<tr><td class="fr"><b>pendant</b></td><td>boyunca; süresi belli</td><td>çoğunlukla passé composé</td><td class="fr">J'ai dormi pendant dix heures.</td></tr>
<tr><td class="fr"><b>il y a … que</b></td><td>= depuis</td><td></td><td class="fr">Il y a un an que j'habite ici.</td></tr></table></div>`],
["Imparfait",`<p><b>présent'taki nous kökü + ais, ais, ait, ions, iez, aient</b></p>
<ul><li><em>nous finiss-ons → je finissais; nous pren-ons → je prenais; nous buv-ons → je buvais; nous fais-ons → je faisais</em></li><li>Tek istisna: <em>être → j'<b>ét</b>ais</em></li><li><em>je mang<b>e</b>ais</em> ama <em>nous mangions</em>; <em>je commen<b>ç</b>ais</em> ama <em>nous commencions</em></li><li><em>il y a → il y avait; il fait → il faisait; il pleut → il pleuvait</em></li><li>Kullanım: alışkanlık, tasvir, hava, yaş, duygu, süren durum</li></ul>`],
["Passé composé mi, imparfait mi?",`<div class="tw"><table><tr><th>Imparfait: dekor</th><th>Passé composé: olay</th></tr>
<tr><td>alışkanlık, tasvir, süren eylem</td><td>tek seferlik, bitmiş, süresi belli</td></tr>
<tr><td class="fr">autrefois, avant, d'habitude, chaque…, tous les…, souvent, pendant que</td><td class="fr">hier, un jour, soudain, tout à coup, il y a…, pendant + süre, en 2012</td></tr></table></div>
<ul><li><em>Je <b>prenais</b> ma douche quand le téléphone <b>a sonné</b>.</em></li><li><em>Quand je <b>suis arrivé</b>, tout le monde <b>dormait</b>.</em></li><li><em>Quand j'<b>étais</b> petit, je <b>me suis cassé</b> le bras.</em></li><li><em>Il <b>faisait</b> beau, alors nous <b>sommes sortis</b>.</em></li></ul>`],
["y ve en",`<div class="tw"><table><tr><th></th><th>Neyin yerine?</th><th>Örnek</th></tr>
<tr><td class="fr"><b>y</b></td><td>à, dans, sur, chez, en + yer</td><td class="fr">J'y vais. J'y habite.</td></tr>
<tr><td class="fr"><b>en</b></td><td>de + yer</td><td class="fr">J'en viens. Il en sort.</td></tr>
<tr><td class="fr"><b>en</b></td><td>un, une, des, du, de la + isim; miktar</td><td class="fr">J'en ai un. J'en veux. Je n'en ai pas.</td></tr>
<tr><td class="fr"><b>en</b></td><td>de alan fiil + cansız</td><td class="fr">J'en parle. J'en ai peur.</td></tr></table></div>
<ul><li>Yer: çekimli fiilin önünde. <em>J'y suis allé. Je n'y vais pas. Il y en a six.</em></li><li>İki fiil varsa mastarın önünde: <em>Je veux y aller.</em></li></ul>`],
["Sıfatın yeri",`<ul><li>Genel kural: isimden <b>sonra</b>. Renk, milliyet, biçim hep sonra: <em>une voiture rouge, un film français</em></li><li><b>Önce</b> gelenler: <em>beau, bon, grand, gros, jeune, joli, mauvais, nouveau, petit, vieux</em></li><li>Çoğul isimden önce sıfat varsa <em>des → de</em>: <em>de belles plages</em></li><li>Sesli harften önce: <em>un <b>bel</b> hôtel, un <b>nouvel</b> ami, un <b>vieil</b> homme</em></li><li><em>mon ancienne école</em> (önceki) / <em>une maison ancienne</em> (çok eski)</li><li><em>ma propre chambre</em> (kendi) / <em>une chambre propre</em> (temiz)</li></ul>`],
["Karıştırılan kelimeler",`<ul><li><em>un comédien</em> = oyuncu. Komedyen = <em>un humoriste</em></li><li><em>assister à</em> = izlemek, katılmak. Yardım etmek = <em>aider</em></li><li><em>un salon</em> = fuar (ayrıca salon)</li><li><em>libre</em> = müsait, boş. <em>gratuit</em> = ücretsiz</li><li><em>se souvenir <b>de</b></em> + isim; <em>se rappeler</em> + isim (de'siz)</li><li><em>toujours</em> = her zaman ya da hâlâ. Olumsuzu duruma göre <em>jamais</em> ya da <em>plus</em></li><li><em>il y a</em> = var; <em>il y a</em> + süre = … önce</li><li><em>plus</em>: <em>ne</em> varsa “artık değil”, yoksa “daha fazla”</li><li><em>personne</em>: <em>ne</em> varsa “hiç kimse”, <em>une personne</em> “bir kişi”</li></ul>`],
["Çoktan seçmelide ne yapmalı?",`<ul><li>Önce boşluğun <b>önüne ve arkasına</b> bak: <em>ne</em> var mı, yardımcı fiil hangisi, özne tekil mi çoğul mu, eril mi dişil mi?</li><li>Cümledeki <b>zaman kelimesini</b> bul: <em>hier, depuis, autrefois, chaque…</em> Zamanı çoğu kez o belirler.</li><li>Şıklar <em>é / ée / és / ées</em> gibi yalnızca uyumda ayrılıyorsa: être mi avoir mı, özne kim?</li><li>Önce kesin yanlışları ele: var olmayan biçimler (<em>prendu, vivé, recevu</em>) hemen gider.</li><li>Okuma parçasında önce soruları oku, sonra metinde cevabın geçtiği cümleyi bul.</li></ul>`]
];
