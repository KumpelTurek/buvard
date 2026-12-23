/* Buvard · Le Petit Belle-Rive: çözülen dosya ertesi gün kasabanın gazetesine haber olur.
   Aynı kelimeler başka bir metinde yeniden karşına çıkar. id = dosyanın kimliği */
const GAZ=[
{id:"cle",title:"Le musée ouvre à l'heure… ou presque",sub:"kayıp anahtar",
 s:[
 {fr:"Lundi, le musée de Belle-Rive a ouvert à 10 h, [comme d'habitude|her zamanki gibi]. Mais une heure avant, personne ne trouvait la clé !",tr:"Pazartesi günü Belle-Rive Müzesi her zamanki gibi 10.00'da açıldı. Ama bir saat önce anahtarı kimse bulamıyordu!"},
 {fr:"La [gardienne|görevli], Camille Bernard, l'a [perdue|kaybetti] dimanche au Café des Lilas.",tr:"Müze görevlisi Camille Bernard onu pazar günü Café des Lilas'da kaybetti."},
 {fr:"Une [serveuse|garson] l'a trouvée [par terre|yerde], et la clé a passé la nuit à la mairie.",tr:"Bir garson onu yerde buldu, anahtar da geceyi belediyede geçirdi."},
 {fr:"« Maintenant, j'ai deux clés », dit Camille [en souriant|gülümseyerek].",tr:"“Artık iki anahtarım var” diyor Camille gülümseyerek."},
 {fr:"Sa fille porte un joli [ruban|kurdele] rouge dans [les cheveux|saçlar].",tr:"Kızının saçında güzel bir kırmızı kurdele var."}],
 q:[DQ("Qu'est-ce que Camille a fait après cette histoire ?","Elle a pris une deuxième clé.|Elle a changé de travail.|Elle a acheté un ruban.","<em>Maintenant, j'ai deux clés</em>: yedek bir anahtar yaptırmış."),DQ("Où était la clé dimanche soir ?","À la mairie|Au musée|Chez Camille","<em>La clé a passé la nuit à la mairie</em>: geceyi belediyede geçirmiş.")],
 ad:["Perdu : un parapluie noir, bus 12. Il pleut, merci !","Kayıp: siyah bir şemsiye, 12 numaralı otobüs. Yağmur yağıyor, teşekkürler!"]},
{id:"sacs",title:"Deux sacs, une amitié",sub:"istasyonda karışan çantalar",
 s:[
 {fr:"La semaine dernière, à la gare, Léa Morel et Inès Robert ont [échangé|değiş tokuş etti] leurs sacs [par erreur|yanlışlıkla].",tr:"Geçen hafta istasyonda Léa Morel ile Inès Robert'in çantaları yanlışlıkla karıştı."},
 {fr:"Les deux sacs étaient rouges et ils étaient sous la même table.",tr:"İki çanta da kırmızıydı ve aynı masanın altındaydı."},
 {fr:"Léa [a couru|koştu] jusqu'à la [voie|hat, peron] 5 et elle a retrouvé Inès [juste avant|tam … -den önce] le départ.",tr:"Léa 5. perona kadar koştu ve Inès'i kalkıştan hemen önce buldu."},
 {fr:"Depuis, les deux [étudiantes|kız öğrenciler] prennent souvent un café ensemble. Samedi, Léa va photographier [le spectacle|gösteri] de danse d'Inès.",tr:"O günden beri iki öğrenci sık sık birlikte kahve içiyor. Cumartesi Léa, Inès'in dans gösterisini fotoğraflayacak."},
 {fr:"« Cette fois, [j'ai mis|koydum] mon nom sur mon sac », dit-elle.",tr:"“Bu sefer çantama adımı yazdım” diyor."}],
 q:[DQ("Que va faire Léa samedi ?","Prendre des photos d'un spectacle|Prendre le train pour Tours|Acheter un nouveau sac","<em>Léa va photographier le spectacle de danse d'Inès.</em>"),DQ("Pourquoi Léa a-t-elle mis son nom sur son sac ?","Pour ne plus le confondre|Pour le vendre|Pour l'offrir à Inès","<em>Cette fois</em>: çantalar bir daha karışmasın diye.")],
 ad:["Café des Lilas : regardez sous la table avant de partir !","Café des Lilas: çıkmadan önce masanın altına bakın!"]},
{id:"violon",title:"Un concert avec une demi-heure de retard",sub:"kış konseri",
 s:[
 {fr:"Samedi soir, [le public|seyirci] a attendu Nora Belkacem [pendant|boyunca] une demi-heure. Son violon n'était plus dans la loge !",tr:"Cumartesi akşamı seyirci Nora Belkacem'i yarım saat bekledi. Kemanı artık kulis odasında değildi!"},
 {fr:"[En réalité|Aslında], une [corde|tel] était cassée, et un ami a apporté le violon chez [le luthier|keman ustası].",tr:"Aslında bir tel kopmuştu, bir arkadaşı da kemanı keman ustasına götürdü."},
 {fr:"Nora a commencé à jouer à 20 h 45.",tr:"Nora 20.45'te çalmaya başladı."},
 {fr:"« [J'avais peur|Korkuyordum], mais c'était mon plus beau concert », raconte-t-elle.",tr:"“Korkuyordum ama en güzel konserimdi” diye anlatıyor."},
 {fr:"Son ami est très timide : il ne veut pas voir son nom dans le journal.",tr:"Arkadaşı çok çekingen: adını gazetede görmek istemiyor."}],
 q:[DQ("Pourquoi le concert a-t-il commencé en retard ?","Le violon n'était pas là.|Nora était malade.|Le public était en retard.","<em>Son violon n'était plus dans la loge.</em>"),DQ("Le journal ne donne pas le nom de l'ami. Mais toi, tu le connais : qui est-ce ?","Hugo|Samir|Monsieur Blanc","Dosyayı sen çözdün: kemanı götüren Hugo'ydu.")],
 ad:["Monsieur Blanc, luthier : je répare aussi les guitares.","Keman ustası Bay Blanc: gitar da tamir ederim."]},
{id:"voisin",title:"Qui fait notre pain ?",sub:"görünmez komşu",
 s:[
 {fr:"Toutes les nuits, à 3 h 30, Karim Diallo commence son travail à la Boulangerie Martin. Quand la ville [se réveille|uyanıyor], le pain est déjà chaud.",tr:"Karim Diallo her gece 3.30'da Martin Fırını'nda işe başlıyor. Kasaba uyandığında ekmek çoktan sıcak oluyor."},
 {fr:"« Je ne voyais jamais mes voisins », explique le jeune boulanger.",tr:"“Komşularımı hiç görmüyordum” diye anlatıyor genç fırıncı."},
 {fr:"Mais [depuis|-den beri] l'histoire du [paquet|koli], tout le monde le connaît.",tr:"Ama koli olayından beri herkes onu tanıyor."},
 {fr:"Claire Simon, qui habite au troisième étage, lui [laisse|bırakıyor] des petits mots sur sa porte.",tr:"Üçüncü katta oturan Claire Simon, kapısına küçük notlar bırakıyor."},
 {fr:"Et à midi, Émile Rousseau ne lui dit plus « Bonjour » : il lui dit « Bonne nuit » !",tr:"Émile Rousseau da öğlenleri artık ona “İyi günler” değil, “İyi geceler” diyor!"}],
 q:[DQ("Que fait Claire ?","Elle écrit des petits mots à Karim.|Elle fait le pain avec lui.|Elle ne le voit jamais.","<em>Elle lui laisse des petits mots sur sa porte.</em>"),DQ("Pourquoi Émile dit-il « Bonne nuit » à midi ?","Parce que Karim va dormir|Parce qu'Émile est fatigué|Parce qu'il fait nuit","Karim gece çalışıyor, öğlen uyumaya gidiyor.")],
 ad:["Résidence du Pont : petit-déjeuner entre voisins, dimanche à 10 h. Karim apporte les croissants.","Résidence du Pont: pazar 10.00'da komşularla kahvaltı. Kruvasanlar Karim'den."]},
{id:"demain",title:"1985 : une femme à la tête de la gare",sub:"eski bir fotoğraf",
 s:[
 {fr:"Sur cette photo de 1985, on voit Jeanne Simon, la première femme [chef de gare|istasyon şefi] de Belle-Rive.",tr:"1985'teki bu fotoğrafta Belle-Rive'in ilk kadın istasyon şefi Jeanne Simon görülüyor."},
 {fr:"Émile Rousseau travaillait avec elle. « Elle connaissait tous les horaires [par cœur|ezbere] », dit-il.",tr:"Émile Rousseau onunla çalışıyordu. “Bütün saatleri ezbere bilirdi” diyor."},
 {fr:"Il a gardé la photo pendant quarante ans.",tr:"Fotoğrafı kırk yıl sakladı."},
 {fr:"Samedi, il l'a donnée à [la petite-fille|torun] de Jeanne, Claire.",tr:"Cumartesi günü onu Jeanne'ın torunu Claire'e verdi."},
 {fr:"[À partir du|-den itibaren] 1er décembre, la photo sera à la bibliothèque, dans une exposition sur les trains d'[autrefois|eskiden].",tr:"1 Aralık'tan itibaren fotoğraf, kütüphanede eski zaman trenleri sergisinde olacak."}],
 q:[DQ("Qui est Jeanne pour Claire ?","Sa grand-mère|Sa mère|Sa collègue","<em>La petite-fille de Jeanne, Claire</em>: Claire torunu, yani Jeanne büyükannesi."),DQ("Où sera la photo en décembre ?","À la bibliothèque|À la gare|Chez Émile","<em>La photo sera à la bibliothèque</em>: futur simple, henüz olmadı.")],
 ad:["Bibliothèque : vous avez oublié quelque chose dans un livre ? Demandez à Sophie.","Kütüphane: bir kitabın içinde bir şey mi unuttunuz? Sophie'ye sorun."]},
{id:"chef",title:"La tarte est de nouveau sucrée !",sub:"Chez Marcel",
 s:[
 {fr:"Bonne nouvelle : la tarte aux pommes de Marcel est [de nouveau|yeniden] délicieuse !",tr:"İyi haber: Marcel'in elmalı tartı yeniden nefis!"},
 {fr:"La semaine dernière, des clients ont mangé une tarte très salée. [Le livreur|Teslimatçı] a apporté du sel [à la place du|-in yerine] sucre, et personne ne l'a vu.",tr:"Geçen hafta müşteriler çok tuzlu bir tart yedi. Teslimatçı şeker yerine tuz getirdi, bunu da kimse fark etmedi."},
 {fr:"Marcel a demandé pardon à son [apprenti|çırak], Jules, [devant|önünde] tout le monde.",tr:"Marcel, çırağı Jules'den herkesin önünde özür diledi."},
 {fr:"Vendredi, Jules va préparer son premier dessert [tout seul|tek başına].",tr:"Cuma günü Jules ilk tatlısını tek başına hazırlayacak."},
 {fr:"Ce sera une tarte, [bien sûr|elbette].",tr:"Bu bir tart olacak, elbette."}],
 q:[DQ("Qu'est-ce que le livreur a apporté ?","Du sel|Du sucre|Des pommes","<em>Du sel à la place du sucre</em>: şeker yerine tuz."),DQ("Que va faire Jules vendredi ?","Un dessert, sans aide|Une livraison|Un repas pour Marcel","<em>Tout seul</em> = tek başına.")],
 ad:["Chez Marcel cherche des étiquettes : très grandes, très claires.","Chez Marcel etiket arıyor: çok büyük, çok okunaklı."]},
{id:"tableau",title:"Le tableau de la salle 3 est de retour !",sub:"müzedeki karışıklık",
 s:[
 {fr:"Dimanche matin, un petit tableau a quitté le musée [par erreur|yanlışlıkla].",tr:"Pazar sabahı küçük bir tablo yanlışlıkla müzeden çıktı."},
 {fr:"[Le transporteur|Nakliyeci] a pris le tableau de la salle 3, mais la directrice parlait de la salle 8. À 13 h 30, le tableau était [déjà de retour|çoktan geri gelmiş].",tr:"Nakliyeci 3 numaralı salondaki tabloyu aldı, oysa müdür 8 numaralı salondan söz ediyordu. Tablo 13.30'da çoktan geri gelmişti."},
 {fr:"Personne n'a menti, personne n'a [volé|çaldı].",tr:"Kimse yalan söylemedi, kimse bir şey çalmadı."},
 {fr:"Mais dans la nuit, nous avons changé d'heure, et une montre avait une heure [d'avance|ileri].",tr:"Ama gece saatler değişti ve bir kol saati bir saat ileriydi."},
 {fr:"Notre [conseil|tavsiye] : lisez le journal du samedi !",tr:"Tavsiyemiz: cumartesi gazetesini okuyun!"}],
 q:[DQ("Quel tableau le transporteur devait-il prendre ?","Celui de la salle 8|Celui de la salle 3|Les deux","<em>La directrice parlait de la salle 8.</em> <em>Celui de</em> = -deki, -ninki."),DQ("Pourquoi une montre avait-elle une heure d'avance ?","On a oublié de changer l'heure.|Elle était neuve.|Elle était cassée.","Saatler bir saat geri alındı, değiştirilmeyen saat ileride kaldı.")],
 ad:["À vendre : montre, presque à l'heure. Demander Camille, au musée.","Satılık: neredeyse doğru giden kol saati. Müzede Camille'e sorun."]}
];
GAZ.forEach(g=>{g.s.forEach((x,i)=>{x.i=i;});g.q.forEach(x=>{x.k="lec";x.from="g:"+g.id;});});
