/* Buvard · Le Petit Belle-Rive: çözülen dosya ertesi gün kasabanın gazetesine haber olur.
   Aynı kelimeler başka bir metinde yeniden karşına çıkar. id = dosyanın kimliği */
const GAZ0={title:"Bienvenue à Belle-Rive",s:[
 {fr:"Belle-Rive est une petite ville [au bord de|kıyısında] la Rive.",tr:"Belle-Rive, Rive nehrinin kıyısında küçük bir şehir."},
 {fr:"Ici, tout le monde [se connaît|birbirini tanıyor].",tr:"Burada herkes birbirini tanır."},
 {fr:"Mais parfois, une clé [disparaît|kayboluyor], un violon change de place, un voisin fait trop de [bruit|gürültü]…",tr:"Ama bazen bir anahtar kaybolur, bir keman yer değiştirir, bir komşu çok gürültü yapar…"},
 {fr:"[Résolvez|çözün] un dossier, et notre journal raconte l'histoire.",tr:"Siz bir dosyayı çözün, gazetemiz de olayı anlatsın."}]};
const GAZ=[
{id:"cle",title:"Le musée ouvre à l'heure… ou presque",sub:"kayıp anahtar",
 s:[
 {fr:"Lundi, le musée de Belle-Rive a ouvert à 10 h, [comme d'habitude|her zamanki gibi]. Mais une heure avant, personne ne trouvait la clé !",tr:"Pazartesi günü Belle-Rive Müzesi her zamanki gibi 10.00'da açıldı. Ama bir saat önce anahtarı kimse bulamıyordu!"},
 {fr:"La [gardienne|görevli], Camille Bernard, l'a [perdue|kaybetti] dimanche au Café des Lilas.",tr:"Müze görevlisi Camille Bernard onu pazar günü Café des Lilas'da kaybetti."},
 {fr:"Une [serveuse|garson] l'a trouvée [par terre|yerde], et la clé a passé la nuit à la mairie.",tr:"Bir garson onu yerde buldu, anahtar da geceyi belediyede geçirdi."},
 {fr:"« Maintenant, j'ai deux clés », dit Camille [en souriant|gülümseyerek].",tr:"“Artık iki anahtarım var” diyor Camille gülümseyerek."},
 {fr:"Sa fille porte un joli [ruban|kurdele] rouge dans [les cheveux|saçlar].",tr:"Kızının saçında güzel bir kırmızı kurdele var."}],
 q:[DQ("Qu'est-ce que Camille a fait après cette histoire ?","Elle a pris une deuxième clé.|Elle a changé de travail.|Elle a acheté un ruban.","« Maintenant, j'ai deux clés »: yedek bir anahtar yaptırmış."),DQ("Où était la clé dimanche soir ?","À la mairie|Au musée|Chez Camille","« La clé a passé la nuit à la mairie »: geceyi belediyede geçirmiş.")],
 ad:["Perdu : un parapluie noir, bus 12. Il pleut, merci !","Kayıp: siyah bir şemsiye, 12 numaralı otobüs. Yağmur yağıyor, teşekkürler!"]},
{id:"sacs",title:"Deux sacs, une amitié",sub:"istasyonda karışan çantalar",
 s:[
 {fr:"La semaine dernière, à la gare, Léa Morel et Inès Robert ont [échangé|değiş tokuş etti] leurs sacs [par erreur|yanlışlıkla].",tr:"Geçen hafta istasyonda Léa Morel ile Inès Robert'in çantaları yanlışlıkla karıştı."},
 {fr:"Les deux sacs étaient rouges et ils étaient sous la même table.",tr:"İki çanta da kırmızıydı ve aynı masanın altındaydı."},
 {fr:"Léa [a couru|koştu] jusqu'à la [voie|hat, peron] 5 et elle a retrouvé Inès [juste avant|tam … -den önce] le départ.",tr:"Léa 5. perona kadar koştu ve Inès'i kalkıştan hemen önce buldu."},
 {fr:"Depuis, les deux [étudiantes|kız öğrenciler] prennent souvent un café ensemble. Samedi, Léa va photographier [le spectacle|gösteri] de danse d'Inès.",tr:"O günden beri iki öğrenci sık sık birlikte kahve içiyor. Cumartesi Léa, Inès'in dans gösterisini fotoğraflayacak."},
 {fr:"« Cette fois, [j'ai mis|koydum] mon nom sur mon sac », dit-elle.",tr:"“Bu sefer çantama adımı yazdım” diyor."}],
 q:[DQ("Que va faire Léa samedi ?","Prendre des photos d'un spectacle|Prendre le train pour Tours|Acheter un nouveau sac","« Léa va photographier le spectacle de danse d'Inès. »"),DQ("Pourquoi Léa a-t-elle mis son nom sur son sac ?","Pour ne plus le confondre|Pour le vendre|Pour l'offrir à Inès","« Cette fois »: çantalar bir daha karışmasın diye.")],
 ad:["Café des Lilas : regardez sous la table avant de partir !","Café des Lilas: çıkmadan önce masanın altına bakın!"]},
{id:"violon",title:"Un concert avec une demi-heure de retard",sub:"kış konseri",
 s:[
 {fr:"Samedi soir, [le public|seyirci] a attendu Nora Belkacem [pendant|boyunca] une demi-heure. Son violon n'était plus dans la loge !",tr:"Cumartesi akşamı seyirci Nora Belkacem'i yarım saat bekledi. Kemanı artık kulis odasında değildi!"},
 {fr:"[En réalité|Aslında], une [corde|tel] était cassée, et un ami a apporté le violon chez [le luthier|keman ustası].",tr:"Aslında bir tel kopmuştu, bir arkadaşı da kemanı keman ustasına götürdü."},
 {fr:"Nora a commencé à jouer à 20 h 45.",tr:"Nora 20.45'te çalmaya başladı."},
 {fr:"« [J'avais peur|Korkuyordum], mais c'était mon plus beau concert », raconte-t-elle.",tr:"“Korkuyordum ama en güzel konserimdi” diye anlatıyor."},
 {fr:"Son ami est très timide : il ne veut pas voir son nom dans le journal.",tr:"Arkadaşı çok çekingen: adını gazetede görmek istemiyor."}],
 q:[DQ("Pourquoi le concert a-t-il commencé en retard ?","Le violon n'était pas là.|Nora était malade.|Le public était en retard.","« Son violon n'était plus dans la loge. »"),DQ("Le journal ne donne pas le nom de l'ami. Mais toi, tu le connais : qui est-ce ?","Hugo|Samir|Monsieur Blanc","Dosyayı sen çözdün: kemanı götüren Hugo'ydu.")],
 ad:["Monsieur Blanc, luthier : je répare aussi les guitares.","Keman ustası Bay Blanc: gitar da tamir ederim."]},
{id:"voisin",title:"Qui fait notre pain ?",sub:"görünmez komşu",
 s:[
 {fr:"Toutes les nuits, à 3 h 30, Karim Diallo commence son travail à la Boulangerie Martin. Quand la ville [se réveille|uyanıyor], le pain est déjà chaud.",tr:"Karim Diallo her gece 3.30'da Martin Fırını'nda işe başlıyor. Kasaba uyandığında ekmek çoktan sıcak oluyor."},
 {fr:"« Je ne voyais jamais mes voisins », explique le jeune boulanger.",tr:"“Komşularımı hiç görmüyordum” diye anlatıyor genç fırıncı."},
 {fr:"Mais [depuis|-den beri] l'histoire du [paquet|koli], tout le monde le connaît.",tr:"Ama koli olayından beri herkes onu tanıyor."},
 {fr:"Claire Simon, qui habite au troisième étage, lui [laisse|bırakıyor] des petits mots sur sa porte.",tr:"Üçüncü katta oturan Claire Simon, kapısına küçük notlar bırakıyor."},
 {fr:"Et à midi, Émile Rousseau ne lui dit plus « Bonjour » : il lui dit « Bonne nuit » !",tr:"Émile Rousseau da öğlenleri artık ona “İyi günler” değil, “İyi geceler” diyor!"}],
 q:[DQ("Que fait Claire ?","Elle écrit des petits mots à Karim.|Elle fait le pain avec lui.|Elle ne le voit jamais.","« Elle lui laisse des petits mots sur sa porte. »"),DQ("Pourquoi Émile dit-il « Bonne nuit » à midi ?","Parce que Karim va dormir|Parce qu'Émile est fatigué|Parce qu'il fait nuit","Karim gece çalışıyor, öğlen uyumaya gidiyor.")],
 ad:["Résidence du Pont : petit-déjeuner entre voisins, dimanche à 10 h. Karim apporte les croissants.","Résidence du Pont: pazar 10.00'da komşularla kahvaltı. Kruvasanlar Karim'den."]},
{id:"demain",title:"1985 : une femme à la tête de la gare",sub:"eski bir fotoğraf",
 s:[
 {fr:"Sur cette photo de 1985, on voit Jeanne Simon, la première femme [chef de gare|istasyon şefi] de Belle-Rive.",tr:"1985'teki bu fotoğrafta Belle-Rive'in ilk kadın istasyon şefi Jeanne Simon görülüyor."},
 {fr:"Émile Rousseau travaillait avec elle. « Elle connaissait tous les horaires [par cœur|ezbere] », dit-il.",tr:"Émile Rousseau onunla çalışıyordu. “Bütün saatleri ezbere bilirdi” diyor."},
 {fr:"Il a gardé la photo pendant quarante ans.",tr:"Fotoğrafı kırk yıl sakladı."},
 {fr:"Samedi, il l'a donnée à [la petite-fille|torun] de Jeanne, Claire.",tr:"Cumartesi günü onu Jeanne'ın torunu Claire'e verdi."},
 {fr:"[À partir du|-den itibaren] 1er décembre, la photo sera à la bibliothèque, dans une exposition sur les trains d'[autrefois|eskiden].",tr:"1 Aralık'tan itibaren fotoğraf, kütüphanede eski zaman trenleri sergisinde olacak."}],
 q:[DQ("Qui est Jeanne pour Claire ?","Sa grand-mère|Sa mère|Sa collègue","« La petite-fille de Jeanne, Claire »: Claire torunu, yani Jeanne büyükannesi."),DQ("Où sera la photo en décembre ?","À la bibliothèque|À la gare|Chez Émile","« La photo sera à la bibliothèque »: futur simple, henüz olmadı.")],
 ad:["Bibliothèque : vous avez oublié quelque chose dans un livre ? Demandez à Sophie.","Kütüphane: bir kitabın içinde bir şey mi unuttunuz? Sophie'ye sorun."]},
{id:"chef",title:"La tarte est de nouveau sucrée !",sub:"Chez Marcel",
 s:[
 {fr:"Bonne nouvelle : la tarte aux pommes de Marcel est [de nouveau|yeniden] délicieuse !",tr:"İyi haber: Marcel'in elmalı tartı yeniden nefis!"},
 {fr:"La semaine dernière, des clients ont mangé une tarte très salée. [Le livreur|Teslimatçı] a apporté du sel [à la place du|-in yerine] sucre, et personne ne l'a vu.",tr:"Geçen hafta müşteriler çok tuzlu bir tart yedi. Teslimatçı şeker yerine tuz getirdi, bunu da kimse fark etmedi."},
 {fr:"Marcel a demandé pardon à son [apprenti|çırak], Jules, [devant|önünde] tout le monde.",tr:"Marcel, çırağı Jules'den herkesin önünde özür diledi."},
 {fr:"Vendredi, Jules va préparer son premier dessert [tout seul|tek başına].",tr:"Cuma günü Jules ilk tatlısını tek başına hazırlayacak."},
 {fr:"Ce sera une tarte, [bien sûr|elbette].",tr:"Bu bir tart olacak, elbette."}],
 q:[DQ("Qu'est-ce que le livreur a apporté ?","Du sel|Du sucre|Des pommes","« Du sel à la place du sucre »: şeker yerine tuz."),DQ("Que va faire Jules vendredi ?","Un dessert, sans aide|Une livraison|Un repas pour Marcel","« Tout seul » = tek başına.")],
 ad:["Chez Marcel cherche des étiquettes : très grandes, très claires.","Chez Marcel etiket arıyor: çok büyük, çok okunaklı."]},
{id:"tableau",title:"Le tableau de la salle 3 est de retour !",sub:"müzedeki karışıklık",
 s:[
 {fr:"Dimanche matin, un petit tableau a quitté le musée [par erreur|yanlışlıkla].",tr:"Pazar sabahı küçük bir tablo yanlışlıkla müzeden çıktı."},
 {fr:"[Le transporteur|Nakliyeci] a pris le tableau de la salle 3, mais la directrice parlait de la salle 8. À 13 h 30, le tableau était [déjà de retour|çoktan geri gelmiş].",tr:"Nakliyeci 3 numaralı salondaki tabloyu aldı, oysa müdür 8 numaralı salondan söz ediyordu. Tablo 13.30'da çoktan geri gelmişti."},
 {fr:"Personne n'a menti, personne n'a [volé|çaldı].",tr:"Kimse yalan söylemedi, kimse bir şey çalmadı."},
 {fr:"Mais dans la nuit, nous avons changé d'heure, et une montre avait une heure [d'avance|ileri].",tr:"Ama gece saatler değişti ve bir kol saati bir saat ileriydi."},
 {fr:"Notre [conseil|tavsiye] : lisez le journal du samedi !",tr:"Tavsiyemiz: cumartesi gazetesini okuyun!"}],
 q:[DQ("Quel tableau le transporteur devait-il prendre ?","Celui de la salle 8|Celui de la salle 3|Les deux","« La directrice parlait de la salle 8. » « Celui de » = -deki, -ninki."),DQ("Pourquoi une montre avait-elle une heure d'avance ?","On a oublié de changer l'heure.|Elle était neuve.|Elle était cassée.","Saatler bir saat geri alındı, değiştirilmeyen saat ileride kaldı.")],
 ad:["À vendre : montre, presque à l'heure. Demander Camille, au musée.","Satılık: neredeyse doğru giden kol saati. Müzede Camille'e sorun."]}
];
GAZ.forEach(g=>{g.s.forEach((x,i)=>{x.i=i;});g.q.forEach(x=>{x.k="lec";x.from="g:"+g.id;});});
/* aynı düşünce, yeni olay: ilk soru haberle birlikte, ikincisi dosya çözüldükten bir hafta sonra açılır.
   c = kısa metin, ct = Türkçesi, b = ölçtüğü beceri (SKILLS), k = gramer konusu, h = küçük not */
const TF={
cle:[
 {b:"cikar",c:"Vendredi à 17 h, Sophie [ferme|kapatıyor] la bibliothèque, son téléphone à la main. Samedi matin, elle dit : « Je ne trouve plus mon téléphone ! »",ct:"Cuma 17.00'de Sophie, telefonu elinde, kütüphaneyi kapatıyor. Cumartesi sabahı “Telefonumu artık bulamıyorum!” diyor.",
  q:"Quand Sophie a-t-elle perdu son téléphone ?",o:"Entre vendredi soir et samedi matin|Vendredi, avant 17 h|Samedi, l'après-midi",e:"Cuma 17.00'de elindeydi, cumartesi sabahı “je ne trouve plus” diyor. Aradığın zaman ikisinin arası."},
 {b:"kanit",c:"Paul a perdu un petit sac bleu avec une [étiquette|etiket]. À la gare, il y a un grand sac bleu avec une étiquette. Au cinéma, il y a un petit sac bleu [sans|-siz] étiquette… et une étiquette [par terre|yerde].",ct:"Paul etiketli, küçük mavi bir çanta kaybetti. İstasyonda etiketli, büyük mavi bir çanta var. Sinemada etiketsiz, küçük mavi bir çanta var… yerde de bir etiket.",
  q:"Quel sac est probablement celui de Paul ?",o:"Celui du cinéma|Celui de la gare|Aucun des deux",e:"Boyutu tutan tek çanta sinemadaki, etiketi de kopup yere düşmüş. Kurdelesiz anahtarı hatırladın mı?"}],
sacs:[
 {b:"zamir",c:"Inès écrit à Léa : « Il y a deux [parapluies|şemsiyeler] dans l'entrée. Le mien est noir, le tien est [à fleurs|çiçekli]. »",ct:"Inès, Léa'ya yazıyor: “Girişte iki şemsiye var. Benimki siyah, seninki çiçekli.”",
  q:"À qui est le parapluie noir ?",o:"À Inès|À Léa|On ne sait pas",e:"Yazan Inès: “le mien” onunki. “Le tien” ise okuyana, yani Léa'ya ait."},
 {b:"yeni",c:"Le cours de danse était [prévu|planlanmış] mardi à 18 h. Il [aura finalement lieu|son durumda … yapılacak] jeudi à 18 h 30.",ct:"Dans dersi salı 18.00'e planlanmıştı. Son durumda perşembe 18.30'da yapılacak.",
  q:"Quand est le cours ?",o:"Jeudi à 18 h 30|Mardi à 18 h|Jeudi à 18 h",e:"“Prévu” ilk planı, “finalement” son kararı söyler. Hem gün hem saat değişmiş."}],
violon:[
 {b:"karsi",c:"Paul dit : « Hier soir, j'étais au cinéma, à la [séance|seans] de 20 h. » Mais sur la porte du cinéma, on lit : « La séance de 20 h est [annulée|iptal]. » Et son ticket est pour 22 h.",ct:"Paul “Dün akşam sinemadaydım, 20.00 seansında” diyor. Ama sinemanın kapısında “20.00 seansı iptal” yazıyor. Bileti de 22.00 için.",
  q:"Est-ce que Paul dit la vérité ?",o:"Non, il n'y avait pas de film à 20 h.|Oui, il a un ticket.|Oui, il a vu le film de 20 h.",e:"Bilet var ama saati tutmuyor, 20.00 seansı da iptal. Hugo'nun treninde olduğu gibi belgedeki saate bak."},
 {b:"sira",c:"Le concert a commencé à 20 h. Nora est arrivée à 20 h 30, et Samir dix minutes avant elle.",ct:"Konser 20.00'de başladı. Nora 20.30'da geldi, Samir ondan on dakika önce.",
  q:"Qui a vu le début du concert ?",h:"ni … ni … = ne … ne …",o:"Ni Nora ni Samir|Seulement Samir|Nora et Samir",e:"Samir 20.20'de, Nora 20.30'da geldi. Konser ikisinden de önce başlamıştı."}],
voisin:[
 {b:"cikar",c:"Ma voisine part tous les soirs à 21 h avec une [blouse|iş önlüğü] blanche dans son sac. Elle rentre à 7 h, très [fatiguée|yorgun].",ct:"Komşum her akşam 21.00'de çantasında beyaz bir önlükle çıkıyor. Sabah 7.00'de çok yorgun dönüyor.",
  q:"Que fait-elle probablement ?",o:"Elle travaille la nuit à l'hôpital.|Elle travaille le jour dans un bureau.|Elle est en vacances.",e:"Her akşam 21.00'de çıkış, beyaz önlük, sabah yorgun dönüş: üç ipucu aynı yeri gösteriyor."},
 {b:"yol",c:"Sortez de la gare et [tournez à droite|sağa dönün]. Allez [tout droit|dümdüz] jusqu'au [feu|trafik ışığı]. La pharmacie est juste après, en face de la banque.",ct:"İstasyondan çıkın ve sağa dönün. Trafik ışığına kadar dümdüz gidin. Eczane hemen sonrasında, bankanın karşısında.",
  q:"Où est la pharmacie ?",o:"Après le feu, en face de la banque|Avant le feu, en face de la banque|Après le feu, à côté de la banque",e:"“Juste après” hemen sonrası, “en face de” karşısı demek. Yanında olsaydı “à côté de” yazardı."}],
demain:[
 {b:"cikar",c:"Samedi, Léa [laisse|bırakıyor] un mot sur la porte de Noé : « Demain, je fais un gâteau. Viens à 16 h ! » Noé lit le mot lundi matin.",ct:"Cumartesi Léa, Noé'nin kapısına bir not bırakıyor: “Yarın kek yapıyorum. 16.00'da gel!” Noé notu pazartesi sabahı okuyor.",
  q:"Quel jour Léa a-t-elle fait le gâteau ?",o:"Dimanche|Samedi|Mardi",e:"“Yarın” yazıldığı güne göre sayılır: cumartesinin yarını pazar. Noé okuduğunda kek çoktan bitmiş."},
 {b:"cikar",c:"Nous sommes mercredi. « La [piscine|havuz] est ouverte tous les jours, mais elle sera [fermée|kapalı] demain et après-demain. »",ct:"Bugün çarşamba. “Havuz her gün açık, ama yarın ve öbür gün kapalı olacak.”",
  q:"Quel jour peut-on aller nager ?",o:"Samedi|Jeudi|Vendredi",e:"“Demain” perşembe, “après-demain” cuma. Cumartesi yeniden açık."}],
chef:[
 {k:"neque",c:"Sur la porte de la boulangerie : « Aujourd'hui, nous n'avons que des baguettes. [Désolés|Üzgünüz] ! »",ct:"Fırının kapısında: “Bugün yalnızca bagetimiz var. Üzgünüz!”",
  q:"Est-ce qu'on peut acheter un croissant ?",o:"Non, il y a seulement des baguettes.|Oui, mais il n'y a pas de baguettes.|Oui, il y a de tout.",e:"“Nous n'avons que des baguettes” = yalnızca baget var. Émile de tartın yalnızca hamurunu yemişti."},
 {b:"karsi",c:"[Commande|Sipariş] : deux pizzas et trois salades. [Livraison|Teslimat] : trois pizzas et deux salades.",ct:"Sipariş: iki pizza, üç salata. Teslimat: üç pizza, iki salata.",
  q:"Qu'est-ce qui manque ?",h:"manquer = eksik olmak",o:"Une salade|Une pizza|Deux salades",e:"Üç salata istenmiş, iki gelmiş: bir salata eksik. Pizza ise bir tane fazla."}],
tableau:[
 {b:"cikar",c:"Ma [montre|kol saati] [avance|ileri gidiyor] de dix minutes. Elle indique 8 h 30.",ct:"Kol saatim on dakika ileri gidiyor. 8.30'u gösteriyor.",
  q:"Quelle heure est-il vraiment ?",o:"8 h 20|8 h 30|8 h 40",e:"Saat on dakika ileri, o yüzden 8.30'dan on dakika çıkar. Camille'in saati de bir saat ilerideydi."},
 {b:"karsi",c:"Sur la liste de l'hôtel : « [Chambre|Oda] 16 : un petit-déjeuner. » Le serveur apporte le petit-déjeuner à la chambre 19. La dame dit : « Mais je n'ai rien commandé ! »",ct:"Otelin listesinde: “16 numaralı oda: bir kahvaltı.” Garson kahvaltıyı 19 numaralı odaya götürüyor. Kadın “Ama ben bir şey sipariş etmedim!” diyor.",
  q:"Que s'est-il passé ?",h:"se tromper de = yanlış olana gitmek, yanlışını almak",o:"Le serveur s'est trompé de chambre.|La dame a menti.|La cuisine était fermée.",e:"Listede 16, kapıda 19 yazıyor. Kimse yalan söylemiyor, yalnızca bir rakam karışmış."}]
};
