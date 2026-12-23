/* Buvard · Bölüm 4 verisi */
/* ===================== CONTENT: Bölüm 4 ===================== */
const CATS4=["Gelecek zaman ifadeleri","Bilgisayar","Telefon","İnternet","İş ve teknoloji","Plan ve karar"];
const VOCAB4=[
["demain","yarın","Demain, je me lève tôt.","Yarın erken kalkıyorum.",0],
["après-demain","öbür gün","Le colis arrive après-demain.","Koli öbür gün geliyor.",0],
["bientôt","yakında","Les vacances arrivent bientôt.","Tatil yakında geliyor.",0],
["un jour","bir gün","Un jour, je verrai la Norvège.","Bir gün Norveç'i göreceğim.",0],
["l'avenir (m.)","gelecek","Elle pense souvent à l'avenir.","Sık sık geleceği düşünür.",0],
["dans dix ans","on yıl sonra","Où serez-vous dans dix ans ?","On yıl sonra nerede olacaksınız?",0],
["prochain(e)","önümüzdeki, bir sonraki","On part la semaine prochaine.","Önümüzdeki hafta yola çıkıyoruz.",0],
["tôt ou tard","er ya da geç","Tôt ou tard, il comprendra.","Er ya da geç anlayacak.",0],

["un ordinateur","bilgisayar","Mon ordinateur est trop lent.","Bilgisayarım çok yavaş.",1],
["un écran","ekran","Baisse la lumière de ton écran.","Ekranının ışığını kıs.",1],
["un clavier","klavye","J'ai renversé du thé sur le clavier.","Klavyenin üstüne çay döktüm.",1],
["une souris","fare","La souris n'a plus de pile.","Farenin pili bitmiş.",1],
["un logiciel","yazılım, program","Ce logiciel corrige les fautes.","Bu program hataları düzeltiyor.",1],
["un fichier","dosya","Le fichier est trop lourd.","Dosya çok büyük.",1],
["enregistrer","kaydetmek","N'oublie pas d'enregistrer ton travail.","Çalışmanı kaydetmeyi unutma.",1],
["imprimer","yazdırmak","Tu peux imprimer mon billet ?","Biletimi yazdırabilir misin?",1],
["en panne","bozuk, arızalı","L'imprimante est en panne.","Yazıcı bozuk.",1],

["un portable","cep telefonu","J'ai laissé mon portable dans le bus.","Cep telefonumu otobüste unuttum.",2],
["un appel","arama, çağrı","J'ai trois appels de ma mère.","Annemden üç arama var.",2],
["appeler","aramak","Appelle-moi en arrivant.","Varınca beni ara.",2],
["rappeler","geri aramak; hatırlatmak","Je te rappelle dans cinq minutes.","Seni beş dakika sonra geri arıyorum.",2],
["raccrocher","telefonu kapatmak","Il a raccroché sans dire au revoir.","Hoşça kal demeden kapattı.",2],
["un chargeur","şarj aleti","Qui a pris mon chargeur ?","Şarj aletimi kim aldı?",2],
["la batterie","pil, batarya","Il me reste 4 % de batterie.","Yüzde 4 şarjım kaldı.",2],
["allumer","açmak (cihaz, ışık)","Allume la radio, s'il te plaît.","Radyoyu açar mısın.",2],
["éteindre","kapatmak (cihaz, ışık)","Éteins ton téléphone au cinéma.","Sinemada telefonunu kapat.",2],
["un message vocal","sesli mesaj","Elle m'a laissé un message vocal de dix minutes.","Bana on dakikalık sesli mesaj bıraktı.",2],

["un réseau social","sosyal ağ","Je passe trop de temps sur les réseaux sociaux.","Sosyal ağlarda çok fazla vakit geçiriyorum.",3],
["un lien","bağlantı, link","Ne clique pas sur ce lien.","Bu bağlantıya tıklama.",3],
["un mot de passe","parola","Il a encore oublié son mot de passe.","Yine parolasını unuttu.",3],
["télécharger","indirmek","On peut télécharger le film.","Filmi indirebiliriz.",3],
["envoyer","göndermek","J'envoie les photos ce soir.","Fotoğrafları bu akşam gönderiyorum.",3],
["recevoir","almak (gelen bir şeyi)","Tu as reçu mon courriel ?","E-postamı aldın mı?",3],
["une pièce jointe","ek (e-posta)","La pièce jointe ne s'ouvre pas.","Ek açılmıyor.",3],
["en ligne","çevrimiçi","Elle fait ses courses en ligne.","Alışverişini internetten yapıyor.",3],
["la vie privée","özel hayat, mahremiyet","Il protège sa vie privée.","Özel hayatını koruyor.",3],

["un métier","meslek","Quel métier fais-tu ?","Ne iş yapıyorsun?",4],
["un outil","alet, araç","C'est un outil très pratique.","Çok kullanışlı bir araç.",4],
["une machine","makine","La machine travaille jour et nuit.","Makine gece gündüz çalışıyor.",4],
["remplacer","yerini almak","Rien ne remplace un bon professeur.","İyi bir öğretmenin yerini hiçbir şey tutamaz.",4],
["disparaître","kaybolmak, yok olmak","Les cabines téléphoniques ont disparu.","Telefon kulübeleri yok oldu.",4],
["apparaître","ortaya çıkmak","De nouveaux mots apparaissent chaque année.","Her yıl yeni kelimeler ortaya çıkıyor.",4],
["inventer","icat etmek","Qui a inventé la roue ?","Tekerleği kim icat etti?",4],
["utile","yararlı","Merci, c'est un conseil utile.","Teşekkürler, yararlı bir tavsiye.",4],
["inutile","gereksiz, yararsız","Cette réunion était inutile.","Bu toplantı gereksizdi.",4],

["si","eğer","Si tu veux, on y va ensemble.","İstersen beraber gidelim.",5],
["quand","-diği zaman, -ince","Quand tu arriveras, le repas sera prêt.","Sen vardığında yemek hazır olacak.",5],
["un projet","plan, tasarı","Tu as des projets pour l'été ?","Yaz için planların var mı?",5],
["décider de","-e karar vermek","J'ai décidé d'apprendre le chinois.","Çince öğrenmeye karar verdim.",5],
["arrêter de","-i bırakmak","Il a arrêté de fumer.","Sigarayı bıraktı.",5],
["promettre","söz vermek","Je te promets de faire attention.","Dikkat edeceğime söz veriyorum.",5],
["peut-être","belki","Il viendra peut-être plus tard.","Belki daha sonra gelir.",5],
["sûrement","mutlaka, büyük ihtimalle","Ils sont sûrement déjà partis.","Büyük ihtimalle çoktan gitmişlerdir.",5]
].map(a=>({fr:a[0],tr:a[1],ex:a[2],exTr:a[3],cat:a[4]}));

const GRAMMAR4=[
{id:"fut",tt:"Gelecek zaman",title:"le futur simple",sub:"Tahmin, söz ve planlar: yapacağım, gelecek, olacak.",
 html:`<p>Gelecekte olacak şeyi anlatır: tahmin, söz, uzak plan. Türkçede <b>-ecek / -acak</b>.</p>
 <h3>Nasıl yapılır?</h3>
 <p><b>Mastar + ek.</b> Mastar <em>-re</em> ile bitiyorsa sondaki <em>e</em> düşer. Ekler <em>avoir</em> fiilinin présent çekimine benzer.</p>
 <div class="tw"><table><tr><th></th><th>parler</th><th>finir</th><th>prendre</th></tr>
 <tr><td>je</td><td class="fr">parler<b>ai</b></td><td class="fr">finir<b>ai</b></td><td class="fr">prendr<b>ai</b></td></tr>
 <tr><td>tu</td><td class="fr">parler<b>as</b></td><td class="fr">finir<b>as</b></td><td class="fr">prendr<b>as</b></td></tr>
 <tr><td>il / elle / on</td><td class="fr">parler<b>a</b></td><td class="fr">finir<b>a</b></td><td class="fr">prendr<b>a</b></td></tr>
 <tr><td>nous</td><td class="fr">parler<b>ons</b></td><td class="fr">finir<b>ons</b></td><td class="fr">prendr<b>ons</b></td></tr>
 <tr><td>vous</td><td class="fr">parler<b>ez</b></td><td class="fr">finir<b>ez</b></td><td class="fr">prendr<b>ez</b></td></tr>
 <tr><td>ils / elles</td><td class="fr">parler<b>ont</b></td><td class="fr">finir<b>ont</b></td><td class="fr">prendr<b>ont</b></td></tr></table></div>
 <h3>Kökü değişenler</h3>
 <div class="tw"><table><tr><th>Fiil</th><th>je</th><th>Fiil</th><th>je</th></tr>
 <tr><td class="fr">être</td><td class="fr"><b>ser</b>ai</td><td class="fr">voir</td><td class="fr"><b>verr</b>ai</td></tr>
 <tr><td class="fr">avoir</td><td class="fr"><b>aur</b>ai</td><td class="fr">pouvoir</td><td class="fr"><b>pourr</b>ai</td></tr>
 <tr><td class="fr">aller</td><td class="fr"><b>ir</b>ai</td><td class="fr">vouloir</td><td class="fr"><b>voudr</b>ai</td></tr>
 <tr><td class="fr">faire</td><td class="fr"><b>fer</b>ai</td><td class="fr">devoir</td><td class="fr"><b>devr</b>ai</td></tr>
 <tr><td class="fr">venir</td><td class="fr"><b>viendr</b>ai</td><td class="fr">savoir</td><td class="fr"><b>saur</b>ai</td></tr>
 <tr><td class="fr">envoyer</td><td class="fr"><b>enverr</b>ai</td><td class="fr">il faut / il pleut</td><td class="fr">il <b>faudr</b>a / il <b>pleuvr</b>a</td></tr></table></div>
 <ul><li><em>acheter → j'ach<b>è</b>terai</em>, <em>appeler → j'appe<b>ll</b>erai</em>.</li>
 <li>Yakın ve kesin planda çoğu zaman <em>aller + mastar</em> duyarsın: <em>Je vais partir.</em></li></ul>
 <p class="tip"><b>Okuma ipucu:</b> Ekten hemen önce hep <b>r</b> vardır: <em>nous mang<u>er</u>ons</em> (yiyeceğiz), <em>nous mangeons</em> (yiyoruz). <em>r</em>'yi gör, geleceği anla.</p>`,
 ex:[
 {t:"m",q:"Demain, nous ___ le train de huit heures.",o:["prendrons","prendront","prenderons"],a:0,e:"prendre: sondaki e düşer → prendr + ons. demain geleceği gösteriyor; prenderons diye bir biçim yok."},
 {t:"m",q:"Un jour, elle ___ médecin.",o:["sera","seras","seront"],a:0,e:"être → ser-; elle → -a."},
 {t:"m",q:"Vous ___ une réponse vendredi prochain.",o:["aurez","avrez","aviez"],a:0,e:"avoir → aur-; vous → -ez."},
 {t:"w",q:"Je t' (appeler) ___ ce soir.",a:["appellerai"],e:"appeler → appeller- (çift l) + ai."},
 {t:"m",q:"S'il fait beau, on ___ à la mer.",o:["ira","allera","irons"],a:0,e:"aller → ir-; on → -a."},
 {t:"w",q:"Ils (venir) ___ nous voir en avril.",a:["viendront"],e:"venir → viendr-; ils → -ont."},
 {t:"m",q:"Tu ___ la tour depuis la fenêtre.",o:["verras","voiras","verra"],a:0,e:"voir → verr- (çift r)."},
 {t:"m",q:"Il ___ toute la semaine, prends un parapluie.",o:["pleuvra","pleuvait","pleura"],a:0,e:"pleuvoir → il pleuvra. pleurer = ağlamak (il pleurera)."},
 {t:"m",tr:1,q:"« Nous finirons ce soir. » ne demek?",o:["Bu akşam bitireceğiz.","Bu akşam bitirdik.","Her akşam bitiririz."],a:0,e:"finir + ons: futur. finissons olsaydı présent olurdu."},
 {t:"w",q:"Il (falloir) ___ partir avant midi.",a:["faudra"],e:"il faut → il faudra."},
 {t:"m",q:"Mes enfants ___ peut-être sur une autre planète.",o:["vivront","viveront","vivrons"],a:0,e:"vivre: e düşer → vivr + ont."},
 {t:"m",q:"Hangisi gelecek zaman?",o:["nous donnerons","nous donnons","nous donnions"],a:0,e:"Ekten önceki r: donner + ons."}
 ]},
{id:"si",tt:"Olursa, olduğunda",title:"si, quand",sub:"Yağmur yağarsa evde kalırım, gelince ararım.",
 html:`<p><em>si</em> bir koşul koyar: olabilir de olmayabilir de. <em>quand</em> ise kesin beklenen bir anı söyler.</p>
 <div class="tw"><table><tr><th></th><th>Kendi tarafı</th><th>Diğer taraf</th><th>Örnek</th></tr>
 <tr><td class="fr"><b>si</b></td><td>présent</td><td>futur, présent ya da emir</td><td class="fr">Si tu <b>viens</b>, je <b>ferai</b> un gâteau.</td></tr>
 <tr><td class="fr"><b>quand</b></td><td>futur</td><td>futur ya da emir</td><td class="fr">Quand tu <b>viendras</b>, je <b>ferai</b> un gâteau.</td></tr></table></div>
 <ul><li><b>si'den sonra futur olmaz.</b> <em>Si tu viendras</em> yanlış, <em>si tu viens</em> doğru.</li>
 <li><em>si + il(s)</em> → <em>s'il, s'ils</em>. Ama <em>si elle, si on</em> kısalmaz.</li>
 <li>Sıra değişebilir: <em>Je resterai à la maison s'il pleut.</em></li>
 <li>Genel gerçekler için iki taraf da présent: <em>Si on chauffe la glace, elle fond.</em></li></ul>
 <p class="tip"><b>Okuma ipucu:</b> <em>si</em> her zaman “eğer” değildir. <em>Je ne sais pas <b>si</b> elle vient</em> = gelip gelmediğini bilmiyorum. <em>Il est <b>si</b> gentil</em> = o kadar nazik. <em>— Tu n'aimes pas ça ? — <b>Si</b> !</em> = Yo, seviyorum!</p>`,
 ex:[
 {t:"m",q:"Si tu ___ faim, il y a de la soupe.",o:["as","auras","avais"],a:0,e:"si'den sonra présent."},
 {t:"m",q:"Si nous partons maintenant, nous ___ à l'heure.",o:["arriverons","arrivions","sommes arrivés"],a:0,e:"si + présent, öbür tarafta futur."},
 {t:"m",q:"Quand je ___ grand, je serai pilote.",o:["serai","suis","étais"],a:0,e:"quand ile gelecek: iki taraf da futur."},
 {t:"m",q:"___ pleut, le match sera annulé.",o:["S'il","Si il","S'elle"],a:0,e:"si + il → s'il. Hava için hep il: il pleut."},
 {t:"m",q:"___ elle téléphone, dis-lui que je dors.",o:["Si","S'","Que"],a:0,e:"si yalnızca il / ils önünde kısalır."},
 {t:"w",q:"Si vous (vouloir) ___, on peut manger dehors.",a:["voulez"],e:"si'den sonra présent: vous voulez."},
 {t:"w",id:"si:1u5i1rh",q:"Quand tu (arriver, futur) ___ à la gare, envoie-moi un message.",a:["arriveras"],e:"Gelecekteki kesin an: quand + futur."},
 {t:"m",tr:1,q:"« Je ne sais pas si le magasin est ouvert. » ne demek?",o:["Dükkân açık mı bilmiyorum.","Dükkân açıksa bilmiyorum.","Dükkân o kadar açık ki bilmiyorum."],a:0,e:"savoir + si = -ip -mediğini bilmek."},
 {t:"m",q:"— Tu n'as pas compris ? — ___, j'ai tout compris !",o:["Si","Oui","Non"],a:0,e:"Olumsuz soruya olumlu cevap: si."},
 {t:"m",q:"Hangisi doğru?",o:["Si tu perds ta clé, appelle-moi.","Si tu perdras ta clé, appelle-moi.","Si tu perdras ta clé, appelles-moi."],a:0,e:"si + présent, sonra emir."}
 ]},
{id:"on",tt:"Biz mi, insanlar mı?",title:"on",sub:"Günlük konuşmada biz yerine geçen küçük kelime.",
 html:`<p><em>on</em> konuşmada her yerdedir ve üç ayrı anlama gelir. Fiil <b>hep</b> <em>il / elle</em> gibi çekilir.</p>
 <div class="tw"><table><tr><th>on =</th><th>Ne zaman?</th><th>Örnek</th></tr>
 <tr><td><b>biz</b></td><td>günlük konuşmada nous yerine</td><td class="fr">Ce soir, on dîne chez Léo.</td></tr>
 <tr><td><b>insanlar, herkes</b></td><td>genel alışkanlık, kural</td><td class="fr">En Espagne, on dîne tard.</td></tr>
 <tr><td><b>biri</b></td><td>kim olduğu bilinmiyor</td><td class="fr">On a sonné à la porte.</td></tr></table></div>
 <ul><li><em>on</em> “biz” demekse sıfat ve participe genelde çoğul yazılır: <em>On est parti<b>s</b> à six heures.</em></li>
 <li>Türkçeye çoğu zaman edilgenle çevrilir: <em>Ici, on parle anglais</em> = Burada İngilizce konuşulur. <em>On a volé mon vélo</em> = Bisikletim çalındı.</li>
 <li>Kısa yasaklar: <em>On ne court pas dans le couloir !</em> = Koridorda koşulmaz!</li></ul>
 <p class="tip"><b>Okuma ipucu:</b> Önceki cümleye bak. Bir grup varsa “biz”, bir ülke ya da yer varsa “insanlar”, ansızın bir olay varsa “biri”.</p>`,
 ex:[
 {t:"m",tr:1,q:"« On a frappé à la porte. » Burada on = ?",o:["biri","biz","herkes"],a:0,e:"Kim olduğu bilinmiyor: Kapı çalındı."},
 {t:"m",tr:1,q:"« Léa et moi, on adore ce film. » Burada on = ?",o:["biz","biri","insanlar"],a:0,e:"Léa et moi = biz."},
 {t:"m",tr:1,q:"« Au Japon, on enlève ses chaussures à l'entrée. » Burada on = ?",o:["insanlar","biri","Léa ve ben"],a:0,e:"Bir ülkedeki genel alışkanlık."},
 {t:"m",q:"On ___ au marché tous les dimanches.",o:["va","allons","vont"],a:0,e:"on, il / elle gibi çekilir: on va."},
 {t:"m",q:"Nous finissons à midi. = On ___ à midi.",o:["finit","finissons","finissent"],a:0,e:"on + 3. tekil: finit."},
 {t:"w",q:"on ile yaz: Nous avons gagné ! → On ___ gagné !",a:["a"],e:"avoir, 3. tekil: on a."},
 {t:"m",tr:1,q:"« On m'a volé mon sac. » ne demek?",o:["Çantam çalındı.","Çantamı çaldık.","Çanta çaldım."],a:0,e:"on = biri; Türkçede edilgen çevrilir."},
 {t:"m",q:"Mes sœurs et moi, on est ___ hier soir.",o:["rentrées","rentrée","rentrons"],a:0,e:"on = biz (kız kardeşler): participe çoğul."},
 {t:"w",q:"on ile yaz: Les gens mangent tard ici. → On ___ tard ici.",a:["mange"],e:"on + 3. tekil: mange."}
 ]}
];

const TEXTS4=[
{id:"capsule",title:"La lettre à ouvrir en 2040",sub:"Mektup · futur simple",
 s:[
 {fr:"Chère Zoé [de 2040|2040'taki], [j'écris|yazıyorum] cette lettre dans la classe de monsieur Vidal, et [il est interdit de|yasak] rire.",tr:"2040'taki sevgili Zoé, bu mektubu Bay Vidal'in sınıfında yazıyorum ve gülmek yasak."},
 {fr:"On va [mettre|koymak] toutes nos lettres dans [une boîte|bir kutu] et [l'enterrer|onu gömmek] sous [le vieil arbre|yaşlı ağaç] de la cour.",tr:"Bütün mektuplarımızı bir kutuya koyup avludaki yaşlı ağacın altına gömeceğiz."},
 {fr:"Aujourd'hui, j'ai [douze ans|on iki yaş]. [Quand tu liras|Okuduğunda] ces lignes, [tu en auras|(o yaşta) olacaksın] vingt-six.",tr:"Bugün on iki yaşındayım. Sen bu satırları okuduğunda yirmi altı yaşında olacaksın.",br:1},
 {fr:"[Tu habiteras|Oturacaksın] [sûrement|büyük ihtimalle] dans une grande ville, et [tu n'auras plus peur|artık korkmayacaksın] des chiens.",tr:"Büyük ihtimalle büyük bir şehirde oturacaksın ve artık köpeklerden korkmayacaksın."},
 {fr:"[Les voitures|Arabalar] [voleront|uçacak], et personne [ne fera plus|artık yapmayacak] [la vaisselle|bulaşık] : ça, [j'en suis certaine|bundan eminim].",tr:"Arabalar uçacak ve artık kimse bulaşık yıkamayacak: işte bundan eminim."},
 {fr:"Mamie dit que [les choses importantes|önemli şeyler] [ne changeront pas|değişmeyecek] : [on mangera|yiyeceğiz] toujours ensemble le dimanche.",tr:"Büyükannem önemli şeylerin değişmeyeceğini söylüyor: pazar günleri yine hep birlikte yiyeceğiz.",br:1},
 {fr:"Si tu es encore [amie avec|ile arkadaş] Inès, [appelle-la|onu ara] ce soir. [Sinon|Yoksa], appelle-la [quand même|yine de].",tr:"Inès'le hâlâ arkadaşsan bu akşam onu ara. Değilsen de yine de ara."},
 {fr:"[Une dernière chose|Son bir şey] : [j'ai caché|sakladım] dix euros dans le livre de cuisine de Mamie, [page 40|40. sayfada].",tr:"Son bir şey: büyükannemin yemek kitabının 40. sayfasına on avro sakladım.",br:1},
 {fr:"Avec ça, [tu achèteras|satın alacaksın] une maison ou, [au moins|en azından], une glace.",tr:"Onunla bir ev alırsın ya da en azından bir dondurma."}
 ],
 q:[
 {t:"m",q:"Quel âge aura Zoé en 2040 ?",o:["Vingt-six ans","Douze ans","Quarante ans"],a:0,e:"« tu en auras vingt-six »."},
 {t:"m",q:"Où sera la lettre ?",o:["Sous un arbre","Dans un livre de cuisine","Chez monsieur Vidal"],a:0,e:"« l'enterrer sous le vieil arbre ». Kitapta olan on avro."},
 {t:"m",fix:1,q:"Vrai ou faux ? La petite Zoé a peur des chiens.",o:["Vrai","Faux"],a:0,e:"« tu n'auras plus peur des chiens »: artık korkmayacaksın, demek ki şimdi korkuyor."},
 {t:"m",q:"Selon la grand-mère, qu'est-ce qui ne changera pas ?",o:["Le repas du dimanche","Le travail à la maison","Les voitures"],a:0,e:"« on mangera toujours ensemble le dimanche »."},
 {t:"m",tr:1,q:"Zoé, Inès konusunda ne istiyor?",o:["Her durumda onu aramasını","Arkadaş değillerse aramamasını","Ondan on avro almasını"],a:0,e:"« Sinon, appelle-la quand même »: yine de ara."},
 {t:"m",tr:1,q:"Son cümle neden komik?",o:["On avroyla ev alınmaz","Evler dondurma gibi erir","Zoé dondurma sevmez"],a:0,e:"Çocuk, on avronun 2040'ta ev alacağını düşünüyor; “en azından” bir dondurma."}
 ]},
{id:"sansportable",title:"Vingt-quatre heures sans téléphone",sub:"Günlük · geçmiş zaman, on, teknoloji",
 s:[
 {fr:"[Samedi dernier|Geçen cumartesi], ma sœur et moi, [on a fait un pari|iddiaya girdik] : [une journée entière|tam bir gün] [sans portable|telefonsuz].",tr:"Geçen cumartesi kız kardeşimle iddiaya girdik: telefonsuz tam bir gün."},
 {fr:"[Celui qui perd|Kaybeden] [fait la vaisselle|bulaşık yıkar] pendant un mois.",tr:"Kaybeden bir ay bulaşık yıkayacak."},
 {fr:"À 9 h, on a mis les deux téléphones dans [le congélateur|dondurucu], [à côté des|-in yanına] [petits pois|bezelyeler].",tr:"Saat 9'da iki telefonu dondurucuya, bezelyelerin yanına koyduk.",br:1},
 {fr:"À 9 h 10, [je voulais déjà|şimdiden istiyordum] [connaître|öğrenmek] la météo. [J'ai ouvert|Açtım] [la fenêtre|pencere] : [il pleuvait|yağmur yağıyordu].",tr:"9.10'da şimdiden hava durumunu öğrenmek istiyordum. Pencereyi açtım: yağmur yağıyordu."},
 {fr:"L'après-midi, on est allées chez [notre oncle|amcamız], mais on [ne connaissait pas|bilmiyorduk] [le chemin|yol] sans l'application.",tr:"Öğleden sonra amcamıza gittik ama uygulama olmadan yolu bilmiyorduk."},
 {fr:"On [a demandé|sorduk] à [un monsieur|bir bey] qui [promenait|gezdiriyordu] son chat. [Il nous a accompagnées|Bize eşlik etti] [jusqu'à|-e kadar] la porte.",tr:"Kedisini gezdiren bir beye sorduk. Bize kapıya kadar eşlik etti.",br:1},
 {fr:"Le soir, on a joué aux cartes et on a ri [comme avant|eskisi gibi].",tr:"Akşam kâğıt oynadık ve eskisi gibi güldük."},
 {fr:"[Vers|-e doğru] 22 h, [quelqu'un a sonné|biri zili çaldı] : c'était notre mère, [furieuse|öfkeli] et [inquiète|endişeli].",tr:"Saat 22'ye doğru zil çaldı: annemizdi, öfkeli ve endişeliydi.",br:1},
 {fr:"« [Je vous ai appelées|Sizi aradım] [trente et une fois|otuz bir kez] ! [Pourquoi|Neden] vous [ne répondez pas|cevap vermiyorsunuz] ? »",tr:"“Sizi otuz bir kez aradım! Neden cevap vermiyorsunuz?”"},
 {fr:"Personne n'a perdu le pari. [Pourtant|Yine de], c'est nous deux qui [faisons la vaisselle|bulaşık yıkıyoruz].",tr:"İddiayı kimse kaybetmedi. Yine de bulaşığı ikimiz yıkıyoruz."}
 ],
 q:[
 {t:"m",q:"Où étaient les téléphones ?",o:["Dans le congélateur","Chez l'oncle","Dans la voiture"],a:0,e:"« dans le congélateur, à côté des petits pois »."},
 {t:"m",q:"Comment ont-elles trouvé la maison de l'oncle ?",o:["Un passant les a aidées","Elles ont utilisé l'application","Leur mère les a accompagnées"],a:0,e:"« On a demandé à un monsieur … Il nous a accompagnées »."},
 {t:"m",q:"Pourquoi la mère est-elle venue ?",o:["Elle était inquiète","Elle voulait jouer aux cartes","Elle avait perdu le pari"],a:0,e:"Otuz bir kez aramış, cevap yok: inquiète."},
 {t:"m",fix:1,q:"Vrai ou faux ? Une des deux sœurs a repris son téléphone pendant la journée.",o:["Vrai","Faux"],a:1,e:"« Personne n'a perdu le pari »: ikisi de dayanmış."},
 {t:"m",tr:1,q:"Bulaşığı neden ikisi birden yıkıyor?",o:["Anneleri ceza verdiği için","İddiayı ikisi de kazandığı için","Bulaşık makinesi bozulduğu için"],a:0,e:"Metin açıkça söylemez, sezdirir: öfkeli anne, sonra bulaşık."},
 {t:"m",tr:1,q:"« on est allées » neden -es ile bitiyor?",o:["on = iki kız kardeş","on = herkes","allées bir isim"],a:0,e:"on “biz” demek ve ikisi de kadın: dişil çoğul."}
 ]},
{id:"robot",title:"Le robot qui disait merci",sub:"Haber · meslekler, si, futur",
 s:[
 {fr:"À Limoges, [un petit restaurant|küçük bir restoran] [a engagé|işe aldı] [un serveur|garson] [un peu spécial|biraz özel] : il s'appelle Bip et il a [quatre roues|dört tekerlek].",tr:"Limoges'da küçük bir restoran biraz özel bir garson işe aldı: adı Bip ve dört tekerleği var."},
 {fr:"Il [porte|taşır] [les assiettes|tabaklar], [évite|kaçınır] les chaises et dit « merci » [à tout le monde|herkese], même au [radiateur|kalorifer].",tr:"Tabakları taşıyor, sandalyelerden kaçınıyor ve herkese, kalorifere bile “teşekkürler” diyor."},
 {fr:"« Il ne [remplacera|yerini alacak] personne », [explique|açıklıyor] [la patronne|patron (kadın)], Carole Lemoine.",tr:"Patron Carole Lemoine “Kimsenin yerini almayacak” diye açıklıyor.",br:1},
 {fr:"« [Je cherche|Arıyorum] un deuxième serveur [depuis|-den beri] un an, et [je ne trouve personne|kimseyi bulamıyorum]. »",tr:"“Bir yıldır ikinci bir garson arıyorum ve kimseyi bulamıyorum.”"},
 {fr:"Karim, serveur depuis [quinze ans|on beş yıl], était [méfiant|kuşkulu] au début.",tr:"On beş yıldır garson olan Karim başta kuşkuluydu.",br:1},
 {fr:"« Maintenant, [mon dos|sırtım] va mieux. Bip fait les kilomètres, et moi, [je parle avec|ile konuşuyorum] les clients. »",tr:"“Şimdi sırtım daha iyi. Kilometreleri Bip yapıyor, ben de müşterilerle konuşuyorum.”"},
 {fr:"Les clients, [eux|onlar ise], [sont partagés|ikiye bölünmüş durumda]. Certains [filment|videoya çekiyor], d'autres [refusent|reddediyor] de lui parler.",tr:"Müşteriler ise ikiye bölünmüş durumda. Bazıları videoya çekiyor, bazıları onunla konuşmayı reddediyor.",br:1},
 {fr:"Si [l'expérience|deneme] marche, la patronne [achètera|satın alacak] un deuxième robot [l'année prochaine|gelecek yıl].",tr:"Deneme işe yararsa patron gelecek yıl ikinci bir robot alacak."},
 {fr:"Mais il y a [un problème|bir sorun] que [personne n'avait prévu|kimse öngörmemişti] : les enfants [laissent|bırakıyor] [des pourboires|bahşişler] à Bip, et [plus rien|artık hiçbir şey] à Karim.",tr:"Ama kimsenin öngörmediği bir sorun var: çocuklar Bip'e bahşiş bırakıyor, Karim'e artık hiçbir şey."}
 ],
 q:[
 {t:"m",q:"Pourquoi la patronne a-t-elle pris un robot ?",o:["Elle ne trouve pas de serveur","Elle veut renvoyer Karim","Les clients l'ont demandé"],a:0,e:"« Je cherche un deuxième serveur depuis un an, et je ne trouve personne »."},
 {t:"m",q:"Qu'est-ce qui a changé pour Karim ?",o:["Il a moins mal au dos","Il marche plus","Il parle moins aux clients"],a:0,e:"« mon dos va mieux »."},
 {t:"m",fix:1,q:"Vrai ou faux ? Tous les clients aiment Bip.",o:["Vrai","Faux"],a:1,e:"« sont partagés »: bazıları onunla konuşmayı reddediyor."},
 {t:"m",q:"La patronne achètera un deuxième robot…",o:["si l'expérience marche","si Karim part","si les enfants sont contents"],a:0,e:"« Si l'expérience marche … »."},
 {t:"m",q:"Quel est le problème à la fin ?",o:["Karim ne reçoit plus de pourboires des enfants","Bip casse des assiettes","Bip ne dit plus merci"],a:0,e:"« … à Bip, et plus rien à Karim »."},
 {t:"m",tr:1,q:"« même au radiateur » bize ne anlatıyor?",o:["Robot insanla eşyayı ayırt edemiyor","Kalorifer çalışmıyor","Restoran çok soğuk"],a:0,e:"même = bile: kalorifere bile teşekkür ediyor."}
 ]}
];

const TESTPOOL4=[
 {t:"m",k:"fut",q:"Quand il ___ de l'argent, il achètera une moto.",o:["aura","a","avait","ait"],a:0,e:"quand + futur: avoir → aura."},
 {t:"m",k:"fut",q:"Je vous ___ le fichier demain matin.",o:["enverrai","envoierai","envoyais","enverra"],a:0,e:"envoyer → enverr-; je → -ai."},
 {t:"m",k:"fut",q:"Demain, vous ___ montrer votre carte à l'entrée.",o:["devrez","doiverez","devront","devrons"],a:0,e:"devoir → devr-; vous → -ez."},
 {t:"m",k:"fut",q:"Hangisi « ils feront » cümleciğinin mastarı?",o:["faire","fermer","falloir","finir"],a:0,e:"faire → fer-: ils feront."},
 {t:"m",k:"si",q:"Si ta batterie ___ vide, prends mon chargeur.",o:["est","sera","était","soit"],a:0,e:"si'den sonra présent."},
 {t:"m",k:"si",q:"Nous serons contents ___ réussissent.",o:["s'ils","si ils","s'il","s'elles"],a:0,e:"si + ils → s'ils. Fiil çoğul (réussissent), si elles ise kısalmaz."},
 {t:"m",k:"si",q:"___ tu auras ton permis, tu pourras conduire ma voiture.",o:["Quand","Si","S'","Pourquoi"],a:0,e:"Arkasında futur (auras) var → quand."},
 {t:"m",k:"on",q:"Chez nous, on ___ souvent aux cartes.",o:["joue","jouons","jouent","jouez"],a:0,e:"on + 3. tekil."},
 {t:"m",k:"on",q:"« Ici, on ne fume pas. » veut dire :",o:["Il est interdit de fumer.","Quelqu'un a fumé.","Nous avons arrêté de fumer.","Tu peux fumer."],a:0,e:"Genel kural: burada sigara içilmez."},
 {t:"m",k:"voc4",q:"Avant de partir, ___ ton ordinateur pour économiser l'énergie.",o:["éteins","allume","imprime","télécharge"],a:0,e:"éteindre = kapatmak."},
 {t:"m",k:"voc4",q:"Pour entrer sur le site, il faut taper son ___.",o:["mot de passe","chargeur","écran","clavier"],a:0,e:"un mot de passe = parola."},
 {t:"m",k:"voc4",tr:1,q:"« Je te rappelle ce soir. » ne demek?",o:["Bu akşam seni geri arıyorum.","Bu akşam seni hatırlıyorum.","Bu akşam beni ara.","Bu akşam telefonu kapatıyorum."],a:0,e:"rappeler quelqu'un = geri aramak."}
];
