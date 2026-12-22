/* Buvard · okuma verisi: gerçek belge tarzı metinler ve alibi vakaları */
/* ===================== READING: metinler, belgeler, alibi ===================== */
const DQ=(q,o,e)=>({t:"m",k:"lec",q,o:o.split("|"),a:0,e});
const DOCS=[
{id:"fete",kind:"affiche",title:"Fête du quartier",sub:"Afiş · tarih, saat, fiyat",
 s:[
 {c:"h",fr:"Fête du quartier",tr:"Mahalle şenliği"},
 {c:"b",fr:"Samedi 14 juin, de 14 h à 23 h · [place du Marché|Pazar Meydanı]",tr:"14 Haziran Cumartesi, 14.00–23.00 · Pazar Meydanı"},
 {c:"k",fr:"[Au programme|Programda]",tr:"Programda"},
 {fr:"14 h 30 : [concours|yarışma] de pétanque. [Inscription|Kayıt] [gratuite|ücretsiz] [avant|-den önce] 13 h.",tr:"14.30: petank yarışması. Kayıt ücretsiz, 13.00'ten önce."},
 {fr:"16 h : [spectacle|gösteri] [pour les enfants|çocuklar için].",tr:"16.00: çocuklar için gösteri."},
 {fr:"20 h 30 : concert du groupe Les Mouettes.",tr:"20.30: Les Mouettes grubunun konseri."},
 {fr:"[Repas|Yemek] : 8 €. Gratuit pour [les moins de 6 ans|6 yaşından küçükler].",tr:"Yemek: 8 €. 6 yaşından küçüklere ücretsiz."},
 {c:"s",fr:"[En cas de pluie|Yağmur yağarsa], la fête [a lieu|yapılır] dans [la salle des sports|spor salonu].",tr:"Yağmur yağarsa şenlik spor salonunda yapılır."}
 ],
 q:[
 DQ("À quelle heure commence le concert ?","À 20 h 30|À 16 h|À 14 h 30|À 23 h","« 20 h 30 : concert »."),
 DQ("Vous voulez jouer à la pétanque. Que devez-vous faire ?","Vous inscrire avant 13 h|Payer 8 €|Venir à 16 h|Aller à la salle des sports","« Inscription gratuite avant 13 h »."),
 DQ("Combien paie un enfant de 5 ans pour le repas ?","Rien|8 €|6 €|4 €","« Gratuit pour les moins de 6 ans »."),
 DQ("Il pleut samedi. Où est la fête ?","Dans la salle des sports|Sur la place du Marché|Elle est annulée|Au théâtre","« En cas de pluie … dans la salle des sports ».")
 ]},
{id:"sms",kind:"sms",title:"Changement de programme",sub:"Mesajlaşma · buluşma",
 s:[
 {sp:"Chloé",fr:"[Coucou|Selam] ! [Désolée|Üzgünüm], mon train [est en retard|rötarlı]. Je [n'arrive pas avant|-den önce varamam] 19 h.",tr:"Selam! Üzgünüm, trenim rötarlı. 19.00'dan önce varamam."},
 {sp:"Max",me:1,fr:"[Pas de problème|Sorun değil]. On [se retrouve|buluşuyoruz] [directement|doğrudan] au restaurant ?",tr:"Sorun değil. Doğrudan restoranda buluşalım mı?"},
 {sp:"Chloé",fr:"[Ça marche|Olur]. [C'est où, déjà ?|Neredeydi orası?]",tr:"Olur. Neredeydi orası?"},
 {sp:"Max",me:1,fr:"12, rue des Lilas, [en face de|karşısında] la pharmacie. [J'ai réservé|Rezervasyon yaptım] pour 19 h 30.",tr:"Lilas Sokağı 12, eczanenin karşısı. 19.30 için rezervasyon yaptım."},
 {sp:"Chloé",fr:"Parfait. Je [n'ai rien mangé|hiçbir şey yemedim] [depuis ce matin|bu sabahtan beri] !",tr:"Harika. Bu sabahtan beri hiçbir şey yemedim!"}
 ],
 q:[
 DQ("Pourquoi Chloé arrive-t-elle tard ?","Son train est en retard|Elle a oublié le rendez-vous|Elle travaille|Elle est malade","« mon train est en retard »."),
 DQ("Où est-ce qu'ils se retrouvent ?","Au restaurant|À la gare|À la pharmacie|Chez Max","« On se retrouve directement au restaurant »."),
 DQ("La réservation est à quelle heure ?","À 19 h 30|À 19 h|À 12 h|À 18 h","« J'ai réservé pour 19 h 30 »."),
 DQ("« Je n'ai rien mangé depuis ce matin » veut dire :","Elle a très faim|Elle a déjà dîné|Elle ne mange jamais le matin|Elle n'aime pas ce restaurant","Sabahtan beri hiçbir şey yemedi, yani çok aç.")
 ]},
{id:"billet",kind:"billet",title:"Billet de train",sub:"Bilet · saat, koltuk, koşullar",
 s:[
 {c:"h",fr:"Paris Gare de Lyon → Marseille Saint-Charles",tr:"Paris Gare de Lyon → Marsilya Saint-Charles"},
 {c:"b",fr:"[Départ|Kalkış] 08 h 07 · [Arrivée|Varış] 11 h 26",tr:"Kalkış 08.07 · Varış 11.26"},
 {fr:"[Voiture|Vagon] 12 · [Place|Koltuk] 45 ([fenêtre|pencere kenarı]) · [2de classe|2. sınıf]",tr:"Vagon 12 · Koltuk 45 (pencere kenarı) · 2. sınıf"},
 {fr:"[Tarif jeune|Genç tarifesi] : 39 €",tr:"Genç tarifesi: 39 €"},
 {c:"s",fr:"[Billet|Bilet] [non échangeable|değiştirilemez], [non remboursable|iade edilemez].",tr:"Bilet değiştirilemez, iade edilemez."},
 {c:"s",fr:"[Présentez-vous|Hazır bulunun] [sur le quai|peronda] 20 minutes [avant le départ|kalkıştan önce].",tr:"Kalkıştan 20 dakika önce peronda hazır bulunun."}
 ],
 q:[
 DQ("Où va ce train ?","À Marseille|À Paris|À Lyon|À Nice","Ok yönüne bak: Marseille. « Gare de Lyon » Paris'teki bir garın adı."),
 DQ("Le voyage dure environ :","3 heures 20|2 heures|4 heures 30|1 heure 20","08 h 07 → 11 h 26."),
 DQ("Vous ne pouvez plus voyager ce jour-là. Que se passe-t-il ?","Vous perdez les 39 €|On vous rembourse|Vous changez la date gratuitement|Vous payez 20 € de plus","« non échangeable, non remboursable »."),
 DQ("À quelle heure devez-vous être sur le quai ?","À 7 h 47|À 8 h 07|À 8 h 27|À 7 h 07","Kalkıştan 20 dakika önce: 08 h 07 − 20 min.")
 ]},
{id:"chalet",kind:"annonce",title:"Chalet à louer",sub:"İlan · kiralık tatil evi",
 s:[
 {c:"h",fr:"À louer : chalet à la montagne",tr:"Kiralık: dağ evi"},
 {fr:"[Petit chalet|Küçük dağ evi] [près d'un lac|bir gölün yakınında]. 2 chambres, 4 personnes [maximum|en fazla].",tr:"Bir gölün yakınında küçük dağ evi. 2 oda, en fazla 4 kişi."},
 {fr:"[Vue magnifique|Muhteşem manzara] sur [le sommet|zirve]. [À 5 minutes|5 dakika uzaklıkta] des [pistes de ski|kayak pistleri].",tr:"Zirveye karşı muhteşem manzara. Kayak pistlerine 5 dakika."},
 {fr:"[Animaux non acceptés|Hayvan kabul edilmez].",tr:"Hayvan kabul edilmez."},
 {c:"b",fr:"450 € [la semaine|haftalığı]. [Libre|Müsait] du 3 au 17 février.",tr:"Haftalığı 450 €. 3–17 Şubat arası müsait."},
 {c:"s",fr:"Contact : Mme Roche, [après 18 h|18.00'den sonra].",tr:"İletişim: Bayan Roche, 18.00'den sonra."}
 ],
 q:[
 DQ("Combien de personnes peuvent dormir dans le chalet ?","Quatre|Deux|Cinq|Six","« 4 personnes maximum »."),
 DQ("Vous avez un chien. Pouvez-vous louer ce chalet ?","Non, les animaux ne sont pas acceptés|Oui, sans problème|Oui, pour 450 € de plus|Oui, mais après 18 h","« Animaux non acceptés »."),
 DQ("Vous restez deux semaines. Combien payez-vous ?","900 €|450 €|225 €|1 350 €","« 450 € la semaine »: haftalığı 450, iki hafta 900."),
 DQ("Quand faut-il téléphoner à Mme Roche ?","Le soir, après 18 h|Le matin|Avant 18 h|En février seulement","« après 18 h ».")
 ]},
{id:"mot",kind:"mot",title:"Mot dans l'ascenseur",sub:"Apartman notu · arıza",
 s:[
 {c:"k",fr:"[Chers voisins|Sevgili komşular],",tr:"Sevgili komşular,"},
 {fr:"[L'ascenseur|Asansör] [est en panne|arızalı] depuis lundi.",tr:"Asansör pazartesiden beri arızalı."},
 {fr:"[Le technicien|Teknisyen] [est passé|uğradı] hier, mais il [n'a rien pu faire|hiçbir şey yapamadı] : [il manque une pièce|bir parça eksik].",tr:"Teknisyen dün uğradı ama hiçbir şey yapamadı: bir parça eksik."},
 {fr:"Il [revient|geri geliyor] jeudi matin.",tr:"Perşembe sabahı geri geliyor."},
 {fr:"[En attendant|Bu arada], [merci de ne pas laisser|lütfen bırakmayın] de vélos [dans l'escalier|merdivende].",tr:"Bu arada lütfen merdivene bisiklet bırakmayın."},
 {c:"s",fr:"[Le gardien|Kapıcı]",tr:"Kapıcı"}
 ],
 q:[
 DQ("Depuis quand l'ascenseur ne marche-t-il plus ?","Depuis lundi|Depuis hier|Depuis jeudi|Depuis une semaine","« en panne depuis lundi »."),
 DQ("Le technicien a-t-il réparé l'ascenseur ?","Non, il manque une pièce|Oui, hier|Oui, lundi|Non, il n'est jamais venu","« il n'a rien pu faire : il manque une pièce ». Geldi ama yapamadı."),
 DQ("Quand le technicien revient-il ?","Jeudi matin|Demain soir|Lundi|Il ne revient plus","« Il revient jeudi matin »."),
 DQ("Que demande le gardien ?","De ne pas mettre de vélos dans l'escalier|De ne plus prendre l'escalier|De payer la réparation|D'appeler le technicien","« merci de ne pas laisser de vélos dans l'escalier ».")
 ]},
{id:"meteo",kind:"meteo",title:"Météo du week-end",sub:"Hava durumu · bölgeler",
 s:[
 {c:"h",fr:"Météo du week-end",tr:"Hafta sonu hava durumu"},
 {c:"k",fr:"Samedi",tr:"Cumartesi"},
 {fr:"[Dans le nord|Kuzeyde], [du brouillard|sis] le matin, puis [du soleil|güneş].",tr:"Kuzeyde sabah sis, sonra güneş."},
 {fr:"[Dans le sud|Güneyde], [de la pluie|yağmur] [toute la journée|bütün gün] et [des orages|gök gürültülü fırtınalar] le soir.",tr:"Güneyde bütün gün yağmur, akşam fırtına."},
 {c:"k",fr:"Dimanche",tr:"Pazar"},
 {fr:"[Beau temps|Güzel hava] [partout|her yerde], mais [attention au vent|rüzgâra dikkat] [sur la côte|kıyıda].",tr:"Her yerde güzel hava ama kıyıda rüzgâra dikkat."},
 {fr:"[Températures|Sıcaklıklar] : 8 [degrés|derece] à Lille, 17 à Marseille.",tr:"Sıcaklıklar: Lille'de 8 derece, Marsilya'da 17."},
 {c:"s",fr:"[En montagne|Dağlarda], [neige|kar] [au-dessus de|üzerinde] 1 500 mètres.",tr:"Dağlarda 1500 metrenin üzerinde kar."}
 ],
 q:[
 DQ("Samedi matin, quel temps fait-il dans le nord ?","Il y a du brouillard|Il pleut|Il neige|Il fait très chaud","« Dans le nord, du brouillard le matin »."),
 DQ("Vous voulez pique-niquer dans le sud. Quel jour choisir ?","Dimanche|Samedi|Aucun des deux|Les deux jours sont pareils","Cumartesi güneyde bütün gün yağmur; pazar her yerde güzel hava."),
 DQ("Dimanche, où faut-il faire attention au vent ?","Sur la côte|En montagne|Dans le nord seulement|Partout","« attention au vent sur la côte »."),
 DQ("Où fait-il le plus froid ?","À Lille|À Marseille|Sur la côte|Dans le sud","Lille 8 derece, Marseille 17.")
 ]}
];
const CASES=[
{id:"gateau",lv:1,proof:1,title:"Qui a mangé le gâteau ?",sub:"Hava durumu her şeyi anlatır",
 intro:[
 {fr:"Dimanche, Mamie [a préparé|hazırladı] [un gâteau au chocolat|çikolatalı bir pasta] pour [l'anniversaire|doğum günü] de Léa.",tr:"Pazar günü büyükanne, Léa'nın doğum günü için çikolatalı bir pasta hazırladı."},
 {fr:"À 16 h, [surprise|sürpriz] : [l'assiette|tabak] [est vide|boş] !",tr:"16.00'da sürpriz: tabak boş!"}],
 facts:[
 {fr:"À 15 h, le gâteau [était encore|hâlâ … idi] sur la table de la cuisine.",tr:"15.00'te pasta hâlâ mutfak masasındaydı."},
 {fr:"[Il a plu|Yağmur yağdı] [sans arrêt|durmadan] de 15 h à 16 h.",tr:"15.00'ten 16.00'ya kadar durmadan yağmur yağdı."}],
 sus:[
 {n:"Hugo",liar:1,key:1,s:[
  {fr:"À 15 h, [je suis sorti|dışarı çıktım] [faire une promenade|yürüyüş yapmaya] dans le parc.",tr:"15.00'te parkta yürüyüş yapmaya çıktım."},
  {fr:"[Il faisait beau|Hava güzeldi], alors je [n'ai pas pris|almadım] de [parapluie|şemsiye].",tr:"Hava güzeldi, o yüzden şemsiye almadım."},
  {fr:"[Je suis rentré|Döndüm] à 16 h.",tr:"16.00'da döndüm."}]},
 {n:"Léa",s:[
  {fr:"[J'étais|-deydim] dans ma chambre et [je lisais|kitap okuyordum].",tr:"Odamdaydım, kitap okuyordum."},
  {fr:"Je [n'ai rien entendu|hiçbir şey duymadım].",tr:"Hiçbir şey duymadım."}]},
 {n:"Karim",s:[
  {fr:"[Je dormais|Uyuyordum] sur le canapé [depuis|-den beri] 14 h.",tr:"14.00'ten beri kanepede uyuyordum."},
  {fr:"[Je me suis réveillé|Uyandım] quand Mamie [a crié|bağırdı].",tr:"Büyükanne bağırınca uyandım."}]}],
 why:"Hugo <em>Il faisait beau</em> diyor, ama 15.00 ile 16.00 arasında durmadan yağmur yağdığı kesin. <em>faisait</em> imparfait: o saatteki havayı tasvir ediyor, yani tam yağmurun yağdığı zamanı. Yürüyüşe hiç çıkmadı."},
{id:"vase",lv:2,proof:[0,1],title:"Qui a cassé le vase ?",sub:"O anda ne yapıyordun?",
 intro:[
 {fr:"Samedi soir, il y a [une fête|bir parti] chez Inès.",tr:"Cumartesi akşamı Inès'in evinde parti var."},
 {fr:"À 21 h, [un grand bruit|büyük bir gürültü] dans le salon : [le vase|vazo] de sa grand-mère [est cassé|kırılmış].",tr:"21.00'de salonda büyük bir gürültü: büyükannesinin vazosu kırılmış."}],
 facts:[
 {fr:"À 21 h, [il y a eu|oldu] [une coupure de courant|elektrik kesintisi] dans [tout l'immeuble|bütün apartman].",tr:"21.00'de bütün apartmanda elektrik kesildi."},
 {fr:"[Pendant dix minutes|On dakika boyunca], [rien ne marchait|hiçbir şey çalışmıyordu] : [ni la lumière ni la télé|ne ışık ne televizyon].",tr:"On dakika boyunca hiçbir şey çalışmıyordu: ne ışık ne televizyon."}],
 sus:[
 {n:"Tom",s:[
  {fr:"À 21 h, [j'étais au téléphone|telefondaydım] avec ma mère, [sur le balcon|balkonda].",tr:"21.00'de balkonda annemle telefondaydım."},
  {fr:"Quand la lumière [s'est éteinte|söndü], je [n'ai plus rien vu|artık hiçbir şey göremedim].",tr:"Işık sönünce artık hiçbir şey göremedim."}]},
 {n:"Sarah",liar:1,key:0,s:[
  {fr:"À 21 h, [je regardais|izliyordum] un film à la télé, [dans la chambre|yatak odasında].",tr:"21.00'de yatak odasında televizyonda film izliyordum."},
  {fr:"Je [n'ai rien entendu|hiçbir şey duymadım].",tr:"Hiçbir şey duymadım."}]},
 {n:"Mme Petit",s:[
  {fr:"[Je dormais déjà|Çoktan uyuyordum] : [je me couche|yatarım] toujours à 20 h 30.",tr:"Çoktan uyuyordum: hep 20.30'da yatarım."},
  {fr:"Je [n'ai vu personne|kimseyi görmedim].",tr:"Kimseyi görmedim."}]}],
 why:"Elektrik 21.00'de kesildi ve on dakika boyunca televizyon çalışmadı. Sarah ise tam o saatte film izlediğini söylüyor. <em>je regardais</em> imparfait: o anda süren eylem. O anda televizyon izlemek mümkün değildi."},
{id:"velo",lv:3,proof:1,title:"Le vélo de Nadia",sub:"y ve en kimi aklar, kimi yakar",
 intro:[
 {fr:"Samedi matin, Nadia [a laissé|bıraktı] son vélo [devant la boulangerie|fırının önünde].",tr:"Cumartesi sabahı Nadia bisikletini fırının önüne bıraktı."},
 {fr:"[Une heure plus tard|Bir saat sonra], le vélo [n'était plus là|artık orada değildi].",tr:"Bir saat sonra bisiklet artık orada değildi."}],
 facts:[
 {fr:"Le vélo [a disparu|kayboldu] samedi, [entre|arasında] 10 h et 11 h.",tr:"Bisiklet cumartesi günü 10.00 ile 11.00 arasında kayboldu."},
 {fr:"La boulangerie [est fermée|kapalı] [depuis un mois|bir aydır] [pour travaux|tadilat nedeniyle].",tr:"Fırın tadilat nedeniyle bir aydır kapalı."}],
 sus:[
 {n:"Paul",liar:1,key:1,s:[
  {fr:"Samedi à 10 h, [je suis passé|geçtim] [dans cette rue|bu sokaktan].",tr:"Cumartesi 10.00'da bu sokaktan geçtim."},
  {fr:"Je suis entré dans [la boulangerie|fırın] et [j'y ai acheté|oradan aldım] du pain, [comme tous les samedis|her cumartesi gibi].",tr:"Fırına girdim ve her cumartesi gibi oradan ekmek aldım."},
  {fr:"Je [n'ai vu aucun|hiç görmedim] vélo.",tr:"Hiç bisiklet görmedim."}]},
 {n:"Julie",s:[
  {fr:"Je [ne suis pas sortie|çıkmadım] samedi matin.",tr:"Cumartesi sabahı dışarı çıkmadım."},
  {fr:"Je travaille [à la maison|evde] depuis deux ans.",tr:"İki yıldır evden çalışıyorum."}]},
 {n:"Marc",s:[
  {fr:"[Je suis parti|Gittim] à la montagne vendredi soir.",tr:"Cuma akşamı dağa gittim."},
  {fr:"[J'en suis revenu|Oradan döndüm] dimanche.",tr:"Oradan pazar günü döndüm."}]}],
 why:"Fırın bir aydır kapalı. Paul ise cumartesi içeri girip ekmek aldığını söylüyor: <em>j'y ai acheté</em>, yani <em>dans la boulangerie</em>. Üstelik “her cumartesi gibi” diyor; bir aydır bu mümkün değil. Marc'ı aklayan da bir zamir: <em>J'en suis revenu dimanche</em>, yani cumartesi dağdaydı."},
{id:"fenetre",lv:3,proof:1,title:"La fenêtre de l'école",sub:"ne … plus: eskiden öyleydi",
 intro:[
 {fr:"Mercredi, à 16 h, [un ballon de foot|bir futbol topu] [a cassé|kırdı] [une fenêtre|bir pencere] de l'école.",tr:"Çarşamba 16.00'da bir futbol topu okulun bir penceresini kırdı."},
 {fr:"[Personne n'a vu|Kimse görmedi] le joueur.",tr:"Oyuncuyu kimse görmedi."}],
 facts:[
 {fr:"La fenêtre [a été cassée|kırıldı] mercredi à 16 h.",tr:"Pencere çarşamba 16.00'da kırıldı."},
 {fr:"Le club de foot [ne s'entraîne plus|artık antrenman yapmıyor] le mercredi depuis septembre : [maintenant|artık], c'est le jeudi.",tr:"Futbol kulübü eylülden beri çarşambaları antrenman yapmıyor: artık perşembe günü."}],
 sus:[
 {n:"Emma",s:[
  {fr:"Je [ne joue jamais|hiç oynamam] au foot.",tr:"Ben hiç futbol oynamam."},
  {fr:"Mercredi après-midi, [je faisais mes devoirs|ödevlerimi yapıyordum] [à la bibliothèque|kütüphanede].",tr:"Çarşamba öğleden sonra kütüphanede ödev yapıyordum."}]},
 {n:"Léo",liar:1,key:1,s:[
  {fr:"Mercredi à 16 h, [je n'étais pas|değildim] [dans la cour|bahçede].",tr:"Çarşamba 16.00'da bahçede değildim."},
  {fr:"J'étais [à l'entraînement|antrenmanda] avec le club de foot, [comme tous les mercredis|her çarşamba gibi].",tr:"Her çarşamba gibi futbol kulübüyle antrenmandaydım."}]},
 {n:"Sami",s:[
  {fr:"[J'ai joué|Oynadım] au foot mercredi, mais [le matin|sabah], [pendant une heure|bir saat boyunca].",tr:"Çarşamba futbol oynadım ama sabah, bir saat boyunca."},
  {fr:"[L'après-midi|Öğleden sonra], j'étais [chez le dentiste|dişçide].",tr:"Öğleden sonra dişçideydim."}]}],
 why:"Kulüp eylülden beri çarşambaları antrenman yapmıyor: <em>ne … plus</em>, yani eskiden yapıyordu, artık yapmıyor. Léo ise “her çarşamba gibi antrenmandaydım” diyor. Sami futbol oynadığını kabul ediyor ama <em>le matin, pendant une heure</em>: sabah, süresi belli ve bitmiş bir eylem."}
];
CASES.forEach(c=>{c.s=[];[c.intro,c.facts].concat(c.sus.map(x=>x.s)).forEach(a=>a.forEach(x=>{x.i=c.s.length;c.s.push(x);}));});

