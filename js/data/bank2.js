/* Buvard · Bölüm 3-6 soru bankası, fiil biçimleri, final parçaları ve özetleri */
(function(){
  Object.assign(TOPICS,{fut:"Gelecek zaman (futur simple)",si:"Olursa, olduğunda (si, quand)",on:"Biz ve insanlar (on)",oblig:"Gerek, şart, yasak",impe:"Emir ve tavsiye (impératif)",subj:"Gelmen gerek (subjonctif)",
    neque:"Sadece (ne … que)",sup:"En büyük, en iyi (superlatif)",ment:"Yavaşça, kolayca (-ment)",voc4:"Kelime · Bölüm 4",voc5:"Kelime · Bölüm 5",voc6:"Kelime · Bölüm 6"});

  BANK.push(
  // --- qui, que, où
  B("rel","La fille ___ parle au téléphone est ma cousine.","qui|que|où|qu'","parle fiilinin öznesi → qui."),
  B("rel","Le gâteau ___ tu as fait était délicieux.","que|qui|où|quand","Yapılan şey (nesne), özne tu → que."),
  B("rel","Voilà l'école ___ mon père a étudié.","où|que|qui|qu'","Yer: orada okudu → où."),
  B("rel","Je cherche un livre ___ explique bien la grammaire.","qui|que|où|qu'","explique fiilinin öznesi → qui."),
  B("rel","La chanson ___ elle chante est turque.","qu'|qui|où|que","Nesne, sesli harften önce → qu'."),
  B("rel","2015, c'est l'année ___ nous nous sommes rencontrés.","où|quand|que|qui","Zaman isminden sonra où."),
  B("rel","Hangi cümle doğru?","C'est un film qui dure trois heures.|C'est un film que dure trois heures.|C'est un film où dure trois heures.|C'est un film qu'il dure trois heures.","dure fiilinin öznesi film → qui."),
  B("rel","« le train que j'attends » ne demek?","beklediğim tren|beni bekleyen tren|beklediğim yerdeki tren|bekleyen tren","que: tren beklenen şey (nesne)."),
  // --- karşılaştırma
  B("comp","Le lion est ___ rapide que le guépard. (−)","moins|plus|aussi|autant","Aslan çitadan daha yavaş → moins."),
  B("comp","Il y a ___ monde qu'hier. (+)","plus de|plus|plus que|aussi de","İsimle: plus de + isim."),
  B("comp","Mes notes sont ___ que l'an dernier. (bon, +)","meilleures|mieux|plus bonnes|meilleurs","notes dişil çoğul → meilleures."),
  B("comp","Depuis hier, je me sens ___. (bien, +)","mieux|meilleur|plus bien|le meilleur","Fiili niteliyor → mieux."),
  B("comp","Il mange ___ que son père. (=)","autant|aussi|autant de|tant","Fiil + eşitlik → autant que."),
  B("comp","Elle est ___ patiente que moi. (=)","aussi|autant|autant de|si","Sıfat + eşitlik → aussi."),
  B("comp","Tu cours plus vite que ___. (il)","lui|il|le|son","que'den sonra vurgulu zamir: lui."),
  B("comp","« Il gagne moins qu'avant. » ne demek?","Eskisinden az kazanıyor.|Eskisi kadar kazanıyor.|Eskiden az kazanıyordu.|Artık kazanmıyor.","moins que = -den az."),
  // --- iyelik zamirleri
  B("poss","Mon café est froid. ___ est encore chaud ? (ton café)","Le tien|La tienne|Le ton|Les tiens","café eril tekil → le tien."),
  B("poss","Leurs enfants sont calmes, ___ courent partout ! (nos enfants)","les nôtres|le nôtre|les notres|nos","Çoğul ve şapkalı: les nôtres."),
  B("poss","Cette veste est à Anne ? — Oui, c'est ___.","la sienne|le sien|la leur|sa","veste dişil tekil → la sienne."),
  B("poss","J'ai mis mes lunettes ; mets ___ ! (tes lunettes)","les tiennes|les tiens|la tienne|le tien","lunettes dişil çoğul → les tiennes."),
  B("poss","Notre voiture est en panne, ils nous prêtent ___.","la leur|le leur|leur|les leurs","voiture dişil tekil, onların → la leur."),
  B("poss","« Ce n'est pas mon problème, c'est le vôtre. » ne demek?","Bu benim değil, sizin sorununuz.|Bu bizim sorunumuz.|Bu onların sorunu.|Bu senin değil, benim sorunum.","le vôtre = sizinki."),
  // --- kelime 3
  B("voc3","L'ascenseur est en panne, il faut prendre ___.","l'escalier|le couloir|le balcon|l'étage","Asansör bozuksa merdiven."),
  B("voc3","Chaque mois, je paie ___ à mon propriétaire.","le loyer|la mairie|l'annonce|le quartier","Ev sahibine kira ödenir."),
  B("voc3","Un appartement ___ a beaucoup de soleil.","lumineux|sombre|bruyant|vide","Bol güneş alan → aydınlık."),
  B("voc3","Je range mes vêtements dans ___.","l'armoire|le frigo|le tapis|la lampe","Giysi dolaba konur."),
  B("voc3","Il habite au ___ : il n'a pas d'escalier à monter.","rez-de-chaussée|cinquième étage|couloir|trottoir","Zemin kat."),
  // --- futur
  B("fut","L'année prochaine, je ___ le permis de conduire.","passerai|passera|passerez|passais","je → -ai: passerai."),
  B("fut","Vous ___ la vérité un jour.","saurez|savrez|saviez|serez","savoir → saur-."),
  B("fut","Ce soir, il ___ froid, mets un manteau.","fera|faira|sera|faisait","Hava: faire → il fera froid."),
  B("fut","Nous ___ vous voir dimanche.","viendrons|venirons|viendront|viendrez","venir → viendr-; nous → -ons."),
  B("fut","Ils ___ une solution.","trouveront|trouverons|trouvera|trouverez","ils → -ont."),
  B("fut","« tu iras » hangi fiil?","aller|avoir|lire|rire","aller → ir-."),
  B("fut","« je pourrai » hangi fiil?","pouvoir|pourrir|porter|prendre","pouvoir → pourr-."),
  B("fut","« il faudra » hangi fiil?","falloir|faire|finir|fermer","il faut → il faudra."),
  B("fut","Hangi cümle geleceği anlatıyor?","Nous gagnerons.|Nous gagnions.|Nous gagnons.|Nous avons gagné.","r + ons: futur."),
  B("fut","« Elle ne dira rien. » ne demek?","Hiçbir şey söylemeyecek.|Hiçbir şey söylemedi.|Hiçbir şey söylemiyor.|Her şeyi söyleyecek.","dire → dir-: dira = söyleyecek."),
  // --- si / quand
  B("si","Si tu ___ ce bouton, la porte s'ouvrira.","touches|toucheras|touchais|touchera","si + présent."),
  B("si","Si j'ai le temps, je ___ te voir.","passerai|passais|passera|passer","Diğer tarafta futur, je → -ai."),
  B("si","Quand vous ___ cette lettre, je serai loin.","lirez|lisiez|lirai|liront","quand + futur."),
  B("si","___ elles sont prêtes, nous partirons.","Si|S'|Qu'|Que","si yalnızca il / ils önünde kısalır."),
  B("si","Hangi cümle yanlış?","Si elle viendra, je partirai.|Si elle vient, je partirai.|Quand elle viendra, je partirai.|Je partirai si elle vient.","si'den sonra futur olmaz."),
  B("si","« Demande-lui s'il vient. » ne demek?","Gelip gelmeyeceğini ona sor.|Gelirse ona sor.|Geldiğinde ona sor.|Gelmesini iste.","demander si = -ip -mediğini sormak."),
  B("si","S'il n'y a plus de pain, ___ du riz ! (acheter, tu)","achète|achètes|achèteras|acheté","si + présent, ardından emir: -er fiilinde s düşer."),
  // --- on
  B("on","Mes amis et moi, on ___ du sport le jeudi.","fait|faisons|font|faites","on + 3. tekil: fait."),
  B("on","« En France, on conduit à droite. » Burada on:","les gens|quelqu'un|toi et moi|mes amis","Genel kural: insanlar."),
  B("on","« On a oublié un parapluie dans le bus. » Burada on:","quelqu'un|tout le monde|les Français|vous","Kim olduğu bilinmiyor: biri."),
  B("on","Lucas et moi, on est ___ en retard.","arrivés|arrivé|arrivons|arriver","on = biz: participe çoğul."),
  B("on","« On ne sait jamais. » ne demek?","Belli olmaz.|Biz asla bilmeyiz.|Kimse bilmiyordu.|Biri bilmiyor.","Hazır kalıp: hiç belli olmaz."),
  // --- kelime 4
  B("voc4","Mon téléphone n'a plus de batterie : tu as ___ ?","un chargeur|un clavier|un lien|un écran","Şarj aleti."),
  B("voc4","« en panne » ne demek?","bozuk|çevrimiçi|ücretsiz|gizli","en panne = arızalı."),
  B("voc4","Avec cette machine, dix ouvriers ont perdu leur travail : elle les a ___.","remplacés|inventés|envoyés|imprimés","remplacer = yerini almak."),
  B("voc4","Ne ___ pas ce fichier, c'est peut-être un virus.","télécharge|raccroche|promets|allume","télécharger = indirmek."),
  B("voc4","Il a dit « au revoir » et il a ___.","raccroché|appelé|décidé|reçu","raccrocher = telefonu kapatmak."),
  // --- zorunluluk
  B("oblig","À la bibliothèque, il ___ parler fort.","ne faut pas|faut|est obligatoire de|n'est pas nécessaire","Yasak: il ne faut pas + mastar."),
  B("oblig","« Tenue de sport obligatoire » ne demek?","Spor kıyafeti şart.|Spor kıyafeti yasak.|Spor kıyafeti tavsiye edilir.|Spor kıyafeti satılır.","obligatoire = zorunlu."),
  B("oblig","L'entrée est gratuite : vous n'avez pas ___ payer.","besoin de|le droit de|interdit de|mal à","pas besoin de = gerek yok."),
  B("oblig","Je te ___ de prendre un parapluie, il va pleuvoir.","conseille|dois|faut|interdis","conseiller à quelqu'un de = tavsiye etmek."),
  B("oblig","« Baignade interdite » tabelası ne diyor?","Yüzmek yasak.|Yüzmek serbest.|Havuz kapalı.|Dikkat, derin su.","interdit(e) = yasak."),
  B("oblig","Ici, on a ___ prendre des photos, mais sans flash.","le droit de|l'interdiction de|défense de|besoin","avoir le droit de = izinli olmak."),
  // --- emir
  B("impe","___ la porte, il fait froid ! (fermer, tu)","Ferme|Fermes|Fermer|Fermé","-er: tu biçiminin s'si düşer."),
  B("impe","___ gentils avec votre petite sœur. (être, vous)","Soyez|Êtes|Serez|Sois","être → soyez."),
  B("impe","Tu as froid ? ___ ton manteau. (mettre)","Mets|Met|Mettes|Mettez","tu mets → mets; -er değil, s kalır."),
  B("impe","Olumsuzu hangisi? « Regarde-moi ! »","Ne me regarde pas !|Ne regarde-moi pas !|Ne moi regarde pas !|Ne regarde pas moi !","Zamir öne döner, moi → me."),
  B("impe","Les enfants, ___ les mains !","lavez-vous|vous lavez|lavez-toi|lave-vous","vous biçimi + -vous."),
  B("impe","___ une pause, je suis fatigué. (faire, nous)","Faisons|Fassions|Ferons|Faites","nous faisons → faisons !"),
  B("impe","« N'oublie pas tes clés. » kime söyleniyor?","tu|vous|nous|ils","-e ile bitiyor: tek kişi, sen."),
  // --- subjonctif
  B("subj","Il faut que je ___ avant minuit.","rentre|rentrerai|rentrais|suis rentré","-er fiilinde je biçimi présent gibi."),
  B("subj","Il faut que tu ___ plus tôt.","viennes|viens|viendras|venais","ils vienn-ent → que tu viennes."),
  B("subj","Je veux que vous me ___ la vérité.","disiez|dites|direz|avez dit","dire: vous biçimi imparfait gibi → disiez."),
  B("subj","Il est nécessaire qu'il ___ une carte.","ait|a|aura|avait","avoir → qu'il ait."),
  B("subj","Il vaut mieux que nous ___ à pied.","allions|allons|irons|aillons","aller, nous: allions."),
  B("subj","Pour réussir, il faut ___.","travailler|que travailler|travailles|travaillez","Kişi yok, que yok → mastar."),
  B("subj","« qu'elle fasse » hangi fiil?","faire|fermer|falloir|finir","faire → fasse."),
  B("subj","« que tu ailles » hangi fiil?","aller|avoir|aimer|ouvrir","aller → aille."),
  B("subj","« Je voudrais qu'il parte. » ne demek?","Gitmesini isterdim.|Gitmek isterdim.|Gittiğini biliyorum.|Gitmesin diye uğraştım.","Özneler farklı: ben isterim, o gider."),
  // --- kelime 5
  B("voc5","J'ai ___ : 39 degrés !","de la fièvre|un pansement|du sommeil|une goutte","39 derece → ateş."),
  B("voc5","Tu saignes ! Tu veux ___ ?","un pansement|un sirop|une oreille|un rhume","Kanayan yere yara bandı."),
  B("voc5","On marche avec ___ et on écrit avec ___.","les pieds … la main|les bras … la tête|le dos … l'œil|la gorge … le doigt","Ayakla yürünür, elle yazılır."),
  B("voc5","« se reposer » ne demek?","dinlenmek|yaralanmak|öksürmek|acele etmek","se reposer = dinlenmek."),
  B("voc5","C'est la nuit et il ne peut plus respirer : allez vite ___ !","aux urgences|à la pharmacie|à la piscine|au lit","Acil durum → acil servis."),
  // --- ne … que
  B("neque","Mon chat refuse tout le reste : il ne mange ___ poisson.","que du|pas de|plus de|jamais de","Sadece balık: ne … que + du."),
  B("neque","Je ne travaille que le matin. = Je travaille ___ le matin.","seulement|jamais|souvent|encore","ne … que = seulement."),
  B("neque","« Ce n'est qu'un enfant. » ne demek?","O sadece bir çocuk.|O çocuk değil.|O artık çocuk değil.|O hiç çocuk olmadı.","ne … que = sadece."),
  B("neque","Nous n'avons visité ___ le musée : tout le reste était fermé.","que|pas|plus|rien","Sadece müze açıkmış."),
  B("neque","Hangi cümle « sadece » anlamı taşıyor?","Elle n'aime que toi.|Elle ne t'aime pas.|Elle ne t'aime plus.|Elle n'aime personne.","ne … que toi = sadece seni."),
  // --- en üstünlük
  B("sup","C'est la chaise ___ confortable de la maison. (−)","la moins|la plus|le moins|moins","− işareti, chaise dişil → la moins."),
  B("sup","Quel est ___ moyen d'apprendre ? (bon)","le meilleur|le mieux|le plus bon|la meilleure","bon → le meilleur; moyen eril."),
  B("sup","C'est le jour ___ long de l'année.","le plus|plus|la plus|le mieux","Sıfat sonda → artikel tekrar: le jour le plus long."),
  B("sup","Istanbul est la plus grande ville ___ pays.","du|de|que le|dans","de + le pays → du."),
  B("sup","Celui qui parle ___ n'a pas toujours raison.","le plus|la plus|les plus|plus de","Fiille: le plus."),
  B("sup","« la pire idée du monde » ne demek?","dünyanın en kötü fikri|dünyadan daha kötü bir fikir|dünyanın en iyi fikri|dünya hakkında kötü bir fikir","le/la pire = en kötü."),
  // --- -ment
  B("ment","sérieux → ___","sérieusement|sérieuxment|sérieuxement|sérieument","Dişil sérieuse + ment."),
  B("ment","Il conduit ___.","prudemment|prudent|prudentement|prudente","prudent → prudemment; fiili niteliyor."),
  B("ment","Son accent est ___.","léger|légèrement|légère|légerment","être'den sonra ismi niteliyor → sıfat, accent eril."),
  B("ment","« Il est complètement perdu. » Burada zarf hangisi?","complètement|perdu|est|il","complet → complète → complètement."),
  B("ment","« actuellement » ne demek?","şu anda|aslında|gerçekten|yakında","Sahte dost: “aslında” en fait'tir."),
  B("ment","Hangisi zarf değildir?","un vêtement|gentiment|absolument|simplement","un vêtement = giysi, isim."),
  // --- kelime 6
  B("voc6","Pour faire une omelette, il faut des ___.","œufs|cerises|lentilles|pêches","Omlet → yumurta."),
  B("voc6","La viande est encore rouge : elle n'est pas assez ___.","cuite|salée|crue|fraîche","cuit(e) = pişmiş."),
  B("voc6","J'ai bien mangé et le serveur était gentil : je laisse ___.","un pourboire|une addition|une casserole|une entrée","un pourboire = bahşiş."),
  B("voc6","« gaspiller » ne demek?","israf etmek|karıştırmak|soymak|sipariş etmek","gaspiller = israf etmek."),
  B("voc6","Ce plat me brûle la bouche, il est trop ___ !","épicé|sucré|froid|frais","épicé = baharatlı, acı.")
  );

  /* ---- final provası okuma parçaları ---- */
  Object.assign(PASS,{
   f1:"Bonjour, je m'appelle Selin et je cherche une colocation à Grenoble à partir de septembre. Je suis étudiante, je ne fume pas et je n'ai qu'un petit chat, très calme. Je peux payer 400 euros par mois, charges comprises. Le quartier n'est pas important pour moi, mais il faut que l'appartement soit près d'un arrêt de tram. Si votre chambre est encore libre, appelez-moi après 18 heures !",
   f2:"Notre cantine change ! Dès lundi, il y aura un repas sans viande chaque mardi. Vous choisirez aussi la taille de votre assiette : petite ou grande. L'an dernier, nous avons jeté trois tonnes de nourriture, et nous voulons faire mieux. Le pain, lui, sera coupé en tranches plus fines. Une boîte à idées vous attend à l'entrée : écrivez-nous !",
   f3:"Hier, Théo est tombé de vélo devant la mairie. Il ne portait pas de casque. Heureusement, il ne s'est blessé qu'au genou. Une pharmacienne qui passait par là lui a mis un pansement et lui a dit : « Il vaut mieux que tu voies un médecin. » Théo a promis d'y aller. Ce matin, il a acheté un casque, le plus jaune du magasin.",
   f4:"Vous partez en randonnée ? Vérifiez la météo la veille et prenez deux litres d'eau par personne. Mettez des chaussures que vous avez déjà portées. Il est interdit d'allumer un feu et de camper près du lac. S'il y a un orage, ne restez pas sous un arbre. Le refuge n'est ouvert que de juin à septembre."
  });
  BANK.push(
  B("lec","Selin cherche une chambre…","près d'un arrêt de tram|dans un quartier calme|sans animaux|avec un jardin","« il faut que l'appartement soit près d'un arrêt de tram ».","f1"),
  B("lec","Quand peut-on appeler Selin ?","Le soir|Le matin|À midi|En septembre","« appelez-moi après 18 heures ».","f1"),
  B("lec","Selin a…","un chat|un chat et un chien|deux chats|aucun animal","« je n'ai qu'un petit chat »: sadece bir kedi.","f1"),
  B("lec","Pourquoi la cantine change-t-elle ?","Pour jeter moins de nourriture|Pour servir plus de viande|Pour gagner de l'argent|Pour fermer le mardi","« nous avons jeté trois tonnes … nous voulons faire mieux ».","f2"),
  B("lec","Que se passera-t-il le mardi ?","On ne servira pas de viande|Il n'y aura pas de pain|La cantine sera fermée|Le repas sera gratuit","« un repas sans viande chaque mardi ».","f2"),
  B("lec","Qu'est-ce que les gens pourront choisir ?","La taille de l'assiette|L'heure du repas|Le prix|Leur table","« la taille de votre assiette ».","f2"),
  B("lec","Où Théo s'est-il fait mal ?","Au genou|À la tête|Au bras|Au dos","« il ne s'est blessé qu'au genou »: sadece dizi.","f3"),
  B("lec","Que lui a conseillé la pharmacienne ?","De voir un médecin|D'acheter un casque|De rentrer à pied|De se reposer","« Il vaut mieux que tu voies un médecin ».","f3"),
  B("lec","Qu'a fait Théo ce matin ?","Il a acheté un casque|Il est allé à la mairie|Il a vendu son vélo|Il est retourné à la pharmacie","« il a acheté un casque ».","f3"),
  B("lec","Quelles chaussures faut-il mettre ?","Des chaussures déjà utilisées|Des chaussures neuves|Des chaussures légères|Des chaussures de ville","« des chaussures que vous avez déjà portées ».","f4"),
  B("lec","Qu'est-ce qui est interdit ?","Camper près du lac|Marcher sous la pluie|Boire l'eau du lac|Dormir au refuge","« Il est interdit … de camper près du lac ».","f4"),
  B("lec","En octobre, le refuge est…","fermé|ouvert|gratuit|complet","« n'est ouvert que de juin à septembre »: ekimde kapalı.","f4")
  );

  /* ---- fiil tanıma: futur ve subjonctif (4. alan: hangi bölümden itibaren sorulur) ---- */
  Object.assign(INF,{"envoyer":"göndermek","falloir":"gerekmek","pleuvoir":"yağmur yağmak","aller":"gitmek","partir":"gitmek, ayrılmak","suivre":"takip etmek","s'asseoir":"oturmak"});
  [["je serai","être"],["tu auras","avoir"],["il ira","aller"],["nous ferons","faire"],["vous verrez","voir"],["ils pourront","pouvoir"],["je voudrai","vouloir"],["elle devra","devoir"],["nous saurons","savoir"],["ils viendront","venir"],["j'enverrai","envoyer"],["il faudra","falloir"],["il pleuvra","pleuvoir"],["tu recevras","recevoir"],["elle tiendra","tenir"],["nous mourrons","mourir"],["vous courrez","courir"]].forEach(f=>FORMS.push([f[0],f[1],"futur simple",4]));
  [["que je sois","être"],["que tu aies","avoir"],["qu'il aille","aller"],["qu'elle fasse","faire"],["que je puisse","pouvoir"],["que tu saches","savoir"],["qu'il veuille","vouloir"],["que je prenne","prendre"],["qu'elle vienne","venir"],["que tu boives","boire"],["que je doive","devoir"],["qu'il reçoive","recevoir"],["qu'il faille","falloir"]].forEach(f=>FORMS.push([f[0],f[1],"subjonctif",5]));
  [["sois","être"],["ayez","avoir"],["sachez","savoir"],["asseyez-vous","s'asseoir"]].forEach(f=>FORMS.push([f[0],f[1],"impératif",5]));

  /* ---- özetler ---- */
  OZET.forEach(o=>{o[2]=2;});
  OZET.unshift(
  ["être ve avoir",`<div class="tw"><table><tr><th></th><th>être (olmak)</th><th>avoir (sahip olmak)</th></tr>
<tr><td class="fr">je / j'</td><td class="fr">suis</td><td class="fr">ai</td></tr><tr><td class="fr">tu</td><td class="fr">es</td><td class="fr">as</td></tr><tr><td class="fr">il, elle, on</td><td class="fr">est</td><td class="fr">a</td></tr>
<tr><td class="fr">nous</td><td class="fr">sommes</td><td class="fr">avons</td></tr><tr><td class="fr">vous</td><td class="fr">êtes</td><td class="fr">avez</td></tr><tr><td class="fr">ils, elles</td><td class="fr">sont</td><td class="fr">ont</td></tr></table></div>
<ul><li>Yaş <em>avoir</em> ile: <em>J'<b>ai</b> vingt ans.</em> Açlık, susuzluk, korku da: <em>j'ai faim, j'ai soif, j'ai peur</em></li><li>Meslekte tanımlık yok: <em>Je suis étudiant.</em></li><li><em>il y a</em> = var. <em>Il y a un café dans la rue.</em></li></ul>`,0],
  ["un, une, le, la, les",`<div class="tw"><table><tr><th></th><th>herhangi bir</th><th>belli olan</th></tr><tr><td>eril</td><td class="fr">un café</td><td class="fr">le café, l'hôtel</td></tr><tr><td>dişil</td><td class="fr">une rue</td><td class="fr">la rue, l'école</td></tr><tr><td>çoğul</td><td class="fr">des rues</td><td class="fr">les rues</td></tr></table></div>
<ul><li><em>mon père, ma mère, mes parents</em>: isme uyar. Sesliyle başlayan dişilde <em><b>mon</b> amie</em></li></ul>`,0],
  ["-er fiilleri, olumsuz, soru",`<ul><li><em>je parl<b>e</b>, tu parl<b>es</b>, il parl<b>e</b>, nous parl<b>ons</b>, vous parl<b>ez</b>, ils parl<b>ent</b></em>. Sondaki <em>-e, -es, -ent</em> okunmaz.</li><li>Olumsuz: <em>Je <b>ne</b> parle <b>pas</b>.</em> Sesliden önce <em>n'</em>. <em>un, une, des</em> olumsuzda <em>de</em> olur: <em>Je n'ai pas <b>de</b> voiture.</em></li><li>Soru: <em><b>Est-ce que</b> tu viens ?</em> Soru kelimeleri: <em>où</em> nerede, <em>quand</em> ne zaman, <em>comment</em> nasıl, <em>combien</em> kaç, <em>pourquoi</em> neden</li></ul>`,0],
  ["Sayılar ve saat",`<ul><li><em>soixante-dix</em> = 60 + 10 (70), <em>quatre-vingts</em> = 4 × 20 (80), <em>quatre-vingt-dix</em> = 80 + 10 (90)</li><li><em>Il est huit heures <b>et quart</b></em> (8.15), <em><b>et demie</b></em> (8.30), <em>neuf heures <b>moins le quart</b></em> (8.45)</li><li><em>midi</em> = öğlen 12, <em>minuit</em> = gece 12. <em><b>à</b> huit heures</em> = saat sekizde</li></ul>`,0]
  );
  OZET.push(
  ["qui, que, où",`<ul><li><b>qui</b> + fiil: <em>l'ami <b>qui</b> arrive</em> (gelen)</li><li><b>que / qu'</b> + özne: <em>l'ami <b>que</b> j'attends</em> (beklediğim)</li><li><b>où</b> yer ve zaman: <em>la ville <b>où</b> je vis, le jour <b>où</b>…</em></li><li>qui kısalmaz, que kısalır.</li></ul>`,3],
  ["Karşılaştırma ve en üstünlük",`<div class="tw"><table><tr><th></th><th>sıfat</th><th>isim</th><th>fiil</th></tr><tr><td>+</td><td class="fr">plus … que</td><td class="fr">plus de … que</td><td class="fr">plus que</td></tr><tr><td>−</td><td class="fr">moins … que</td><td class="fr">moins de … que</td><td class="fr">moins que</td></tr><tr><td>=</td><td class="fr">aussi … que</td><td class="fr">autant de … que</td><td class="fr">autant que</td></tr></table></div><ul><li><em>bon → meilleur → <b>le</b> meilleur</em>; <em>bien → mieux → <b>le</b> mieux</em></li><li>en …: <em>la rue <b>la plus</b> calme <b>de</b> la ville</em></li></ul>`,3],
  ["Benimki, seninki",`<p><em>le mien, le tien, le sien, le nôtre, le vôtre, le leur</em>. Dişil: <em>la mienne, la tienne, la sienne</em>. <b>Eşyaya</b> uyar, sahibine değil: <em>la clé de Marc → la sienne</em>.</p>`,3],
  ["Futur simple",`<p><b>Mastar + ai, as, a, ons, ez, ont.</b> <em>-re</em>'de son e düşer: <em>prendrai</em>.</p><p><em>être ser-, avoir aur-, aller ir-, faire fer-, venir viendr-, voir verr-, pouvoir pourr-, vouloir voudr-, devoir devr-, savoir saur-, envoyer enverr-; il faudra, il pleuvra</em></p>`,4],
  ["si, quand, on",`<ul><li><b>si + présent</b>, futur: <em>S'il pleut, je resterai.</em> si'den sonra futur yok.</li><li><b>quand + futur</b>, futur: <em>Quand tu viendras, je serai prêt.</em></li><li><em>s'il, s'ils</em> ama <em>si elle, si on</em></li><li><b>on</b> = biz / insanlar / biri; fiil hep 3. tekil.</li></ul>`,4],
  ["Zorunluluk, yasak, emir",`<ul><li><em>il ne faut pas</em> = yasak. <em>pas nécessaire, pas obligé</em> = gerekmez.</li><li><em>il est interdit de, défense de, il est obligatoire de</em> + mastar</li><li>Emir: <em>mange !</em> (s yok), <em>va !, sois, aie, sache</em></li><li><em>Lève-<b>toi</b> !</em> ama <em>Ne <b>te</b> lève pas !</em></li></ul>`,5],
  ["Subjonctif",`<p><em>il faut que, je veux que, il vaut mieux que</em> + subjonctif. Kök: <em>ils</em> çekimi − <em>ent</em> + <b>e, es, e, ent</b>; nous / vous imparfait gibi.</p><p><em>sois, aie, aille, fasse, puisse, sache</em></p><p>Kişi yoksa mastar: <em>il faut dormir</em>.</p>`,5],
  ["ne … que, -ment",`<ul><li><b>ne … que</b> = sadece. Artikel değişmez: <em>Je ne bois que <b>du</b> thé.</em></li><li>Dişil + ment: <em>lentement, doucement</em>; sesliyle biten: <em>vraiment, poliment</em></li><li><em>-ent → -emment, -ant → -amment</em></li><li><em>actuellement</em> = şu anda</li></ul>`,6]
  );
})();
/* derslerin kitaplarda ve sınıfta geçen adı: Fransızcası | Türkçesi | aramada bulunması için başka adlar */
const DERSADI={
 etre:"le verbe être|olmak fiili|",avoir:"le verbe avoir|avoir fiili|",art:"les articles, le genre|tanımlıklar, cinsiyet|article défini indéfini masculin féminin belirli belirsiz",
 erv:"les verbes du premier groupe|birinci grup fiiller|conjugaison",pas:"la négation|olumsuzluk|",quest:"l'interrogation|soru cümlesi|les questions inversion",
 mon:"les adjectifs possessifs|iyelik sıfatları|",num:"les nombres, l'heure|sayılar, saat|chiffres",pres:"le présent de l'indicatif|şimdiki ve geniş zaman|",
 pc:"le passé composé|geçmiş zaman|auxiliaire participe passé accord verbes pronominaux",neg:"la négation|olumsuzluk|",temps:"les expressions de temps|zaman ifadeleri|indicateurs durée",
 imp:"l'imparfait|geçmişte alışkanlık|",pcimp:"passé composé ou imparfait|iki geçmiş zamanın farkı|",yen:"les pronoms y et en|yer zamirleri|pronom y pronom en compléments",
 enq:"le pronom en, la quantité|miktar zamiri|partitif quantité",adj:"la place de l'adjectif|sıfatın yeri|adjectif qualificatif",rel:"les pronoms relatifs|ilgi zamirleri|",
 comp:"le comparatif|karşılaştırma|la comparaison",poss:"les pronoms possessifs|iyelik zamirleri|",fut:"le futur simple|gelecek zaman|",si:"l'hypothèse avec si|koşul cümlesi|la condition",
 on:"le pronom on|on zamiri|",oblig:"l'obligation, l'interdiction|gereklilik ve yasak|",impe:"l'impératif|emir kipi|",subj:"le subjonctif présent|dilek ve gereklilik kipi|",
 neque:"la restriction|sınırlama|",sup:"le superlatif|en üstünlük derecesi|",ment:"les adverbes en -ment|-ment zarfları|"};
ALLU.forEach(u=>u.grammar.forEach(l=>{l.ad=(DERSADI[l.id]||"").split("|");}));
/* metni sonradan değişen sorular: [eski metin, yeni metin, doğru cevap]. Yanlışlarım'daki eski kayıt güncel soruya buradan bağlanır.
   Yayımlanmış bir sorunun metni ya da cevabı değişirse buraya bir satır eklenir, test/davranis.test.js eksik bırakmaz */
const ESKI={};[["Les enfants ___ peur de l'orage.", "Quand ils étaient petits, mes frères ___ peur de l'orage.", "avaient"],
 ["À l'université, je ___ toujours à minuit.", "Quand j'étais à l'université, je ___ toujours à minuit.", "me couchais"],
 ["Quand nous sommes arrivés, il ___.", "Quand nous sommes arrivés, il ___ déjà.", "pleuvait"],
 ["Il ___ très froid ce matin-là, alors j'ai mis mon manteau.", "Quand je suis sorti ce matin-là, il ___ très froid.", "faisait"],
 ["Ce jour-là, il ___ beau et les oiseaux ___.", "Quand je me suis réveillé, il ___ beau et les oiseaux ___.", "faisait … chantaient"],
 ["— Je n'aime pas le brouillard. — ___", "— Je n'aime pas le brouillard. — ___ (aynı fikirde)", "Moi non plus."],
 ["J'ai travaillé dans cette entreprise ___ cinq ans, puis j'ai changé de métier.", "J'ai travaillé dans cette entreprise ___ cinq ans, de 2015 à 2020.", "pendant"],
 ["Je vais à la bibliothèque à 9 h et j'___ reviens à midi.", "J'arrive à la bibliothèque à 9 h et j'___ sors à midi.", "en"],
 ["— Je ne veux pas y aller. — ___", "— Je ne veux pas y aller. — ___ (aynı fikirde)", "Moi non plus."],
 ["Le festival dure ___ cinq jours.", "Le concert a duré ___ trois heures.", "pendant"],
 ["Il ___ beau, alors nous sommes sortis.", "Quand nous sommes sortis, il ___ beau.", "faisait"],
 ["Quand tu (arriver) ___ à la gare, envoie-moi un message.", "Quand tu (arriver, futur) ___ à la gare, envoie-moi un message.", "arriveras"]].forEach(x=>{ESKI[x[0]+"\t"+x[2]]=x[1]+"\t"+(x[3]||x[2]);});
