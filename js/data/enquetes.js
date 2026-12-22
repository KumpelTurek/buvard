/* Buvard · Enquêtes: Belle-Rive dosyaları.
   docs: belgeler (after: kaçıncı görevden sonra açılır), steps: görevler
   ask = soru (ilk seçenek doğru), mark = iki satırı işaretle (pair: "belge.satır"), order = sıraya koy,
   match = eşleştir, map = haritada bul, fill = boşluk doldur, build = kelimelerden cümle kur
   k = görev bir gramer konusunu ölçüyorsa karnedeki anahtarı; yoksa okuma sayılır
   v = sürüm: yayındaki bir dosyanın görevleri ya da satırları değişirse artır, yarım kalanlar baştan başlar
   h = üç aşamalı ipucu: dikkat, dil, bağlantı. Aynı kişiler dosyadan dosyaya geri gelir. */
const DOSSIERS=[
{id:"cle",lv:1,min:5,title:"La clé de Camille",tr:"Camille'in anahtarı",topics:["temps","imp"],who:["camille","noe","lise"],loc:["musee","marche","cafe","mairie"],
 time:[["samedi, 18 h","Camille ferme le musée avec sa clé."],["dimanche matin","Camille et sa fille vont au marché."],["dimanche midi","La petite fille détache le ruban et joue sous la table."],["dimanche soir","Lise trouve la clé par terre."],["lundi, 9 h 05","Camille récupère sa clé à la mairie."]],
 intro:[
 {fr:"Lundi matin, à Belle-Rive. Camille est [gardienne|görevli] au musée. Elle cherche [partout|her yerde] la clé de la porte.",tr:"Belle-Rive'de pazartesi sabahı. Camille müzede görevli. Kapının anahtarını her yerde arıyor."},
 {fr:"Le musée ouvre à 10 h. Aide-la !",tr:"Müze 10.00'da açılıyor. Ona yardım et!"}],
 docs:[
 {id:"sms",kind:"sms",t:"Mesajlar",w:"Camille ve Noé",s:[
  {sp:"Camille · lundi, 8 h 40",fr:"Noé, [je ne trouve plus|artık bulamıyorum] la clé du musée !",tr:"Noé, müzenin anahtarını bulamıyorum!"},
  {sp:"Noé · 8 h 41",me:1,fr:"[Du calme|Sakin ol]. [Quand est-ce que|Ne zaman] tu l'avais encore ?",tr:"Sakin ol. En son ne zaman sendeydi?"},
  {sp:"Camille · 8 h 42",fr:"Samedi. [J'ai fermé|kapattım] le musée à 18 h avec cette clé.",tr:"Cumartesi. Müzeyi 18.00'de bu anahtarla kapattım."},
  {sp:"Noé · 8 h 42",me:1,fr:"Et hier, tu es allée où ?",tr:"Peki dün nereye gittin?"},
  {sp:"Camille · 8 h 43",fr:"[Le matin|Sabah], au marché avec ma fille. À midi, nous avons mangé au Café des Lilas. Après, nous [sommes rentrées|eve döndük] [à pied|yürüyerek].",tr:"Sabah kızımla pazara. Öğlen Café des Lilas'da yemek yedik. Sonra eve yürüyerek döndük."},
  {sp:"Camille · 8 h 44",fr:"C'est une petite clé avec [un ruban|kurdele] rouge.",tr:"Kırmızı kurdeleli, küçük bir anahtar."}]},
 {id:"liste",kind:"annonce",t:"Kayıp eşya listesi",w:"belediye",s:[
  {c:"h",fr:"[Objets trouvés|Kayıp eşya]",tr:"Kayıp eşya (bulunanlar)"},
  {c:"b",fr:"[Mairie|Belediye] de Belle-Rive · dimanche",tr:"Belle-Rive Belediyesi · pazar"},
  {fr:"Au marché : une grande clé avec un ruban rouge.",tr:"Pazarda: kırmızı kurdeleli büyük bir anahtar."},
  {fr:"Dans le bus 12 : [un parapluie|şemsiye] noir.",tr:"12 numaralı otobüste: siyah bir şemsiye."},
  {fr:"Au Café des Lilas : une petite clé, [sans|-siz] ruban.",tr:"Café des Lilas'da: küçük bir anahtar, kurdelesiz."},
  {c:"s",fr:"Le bureau ouvre à 9 h.",tr:"Büro 9.00'da açılıyor."}]},
 {id:"lise",kind:"temoin",after:3,t:"Lise'in ifadesi",w:"garson",n:"Lise Fabre",r:"serveuse au Café des Lilas",s:[
  {fr:"Dimanche à midi, il y avait [beaucoup de monde|çok insan].",tr:"Pazar öğlen çok kalabalıktı."},
  {fr:"Une petite fille [jouait|oynuyordu] [sous la table|masanın altında] avec un ruban rouge. Sa mère parlait au téléphone.",tr:"Küçük bir kız masanın altında kırmızı bir kurdeleyle oynuyordu. Annesi telefonda konuşuyordu."},
  {fr:"Le soir, j'ai trouvé quelque chose [par terre|yerde], [près de|-in yanında] leur table.",tr:"Akşam, masalarının yanında yerde bir şey buldum."}]}],
 steps:[
 {t:"ask",q:"Quand Camille a-t-elle perdu sa clé ?",o:"Entre samedi soir et lundi matin|Samedi, avant 18 h|Lundi, après 10 h",
  e:"Cumartesi 18.00'de müzeyi bu anahtarla kapatmış, pazartesi sabahı ise <em>je ne trouve plus</em> diyor: artık bulamıyor.",
  h:["Camille anahtarı en son ne zaman kullandığını yazmış. Mesajlarda bul.","<em>Ne … plus</em> = artık değil. <em>Je ne trouve plus</em>: önceden vardı, şimdi yok.","« J'ai fermé le musée » mesajının gününü ilk mesajın günüyle yan yana koy."]},
 {t:"ask",q:"Dimanche, où est-ce que Camille n'est pas allée ?",o:"Dans le bus|Au marché|Au café",
  no:{"Au marché":"Pazara sabah kızıyla gitmiş.","Au café":"Öğlen orada yemek yemişler."},
  e:"<em>Nous sommes rentrées à pied</em>: eve yürüyerek dönmüşler. Yani otobüste bulunan şey ona ait değil.",
  h:["Camille pazar gününü tek bir mesajda anlatıyor.","<em>À pied</em> = yürüyerek. <em>En bus</em> olsaydı otobüsle olurdu.","Listedeki üç yeri tek tek Camille'in gününde ara."]},
 {t:"ask",q:"Pourquoi la clé du marché n'est-elle pas la bonne ?",o:"Elle est trop grande.|Elle n'a pas de ruban.|Elle est noire.",
  no:{"Elle n'a pas de ruban.":"Pazardaki anahtarın kurdelesi var: <em>avec un ruban rouge</em>."},
  e:"Camille'in anahtarı küçük (<em>une petite clé</em>), pazardaki büyük (<em>une grande clé</em>). Geriye kafedeki kalıyor. Ama onun da kurdelesi yok…",
  h:["Camille anahtarını son mesajında tarif ediyor.","<em>Trop grande</em> = fazla büyük.","Son mesajı listedeki pazar satırıyla karşılaştır: hangi kelime farklı?"]},
 {t:"mark",stamp:"KANIT",q:"Kafedeki anahtarın kurdelesi neden yok? Bunu birlikte açıklayan iki satırı işaretle: biri listede, biri Lise'in ifadesinde.",pair:["liste.4","lise.1"],
  no:{"liste.2":"Pazardaki anahtar büyüktü, onu elemiştik.","lise.2":"Lise'in yerde bir şey bulduğu doğru, ama bu satır kurdeleyi açıklamıyor.","lise.0":"Bu satır yalnızca kafenin kalabalık olduğunu söylüyor."},
  e:"Kız masanın altında kurdeleyle oynuyormuş: kurdele anahtardan çıkmış. <em>Jouait, parlait</em> imparfait, çünkü o sırada sürüp giden şeyler.",
  h:["Lise'in ifadesinde kırmızı bir şey geçiyor.","<em>Sans ruban</em> = kurdelesiz. <em>Jouait avec un ruban</em> = kurdeleyle oynuyordu.","Kafede bulunan anahtarın satırı ile küçük kızın satırını işaretle."]},
 {t:"order",q:"Olayları sıraya koy.",o:"Camille ferme le musée.|Camille et sa fille vont au marché.|La petite fille joue avec le ruban.|Lise trouve quelque chose par terre.",
  e:"Cumartesi akşamı, pazar sabahı, pazar öğlen, pazar akşamı.",
  h:["Her olayın bir günü ya da saati var.","<em>Le matin</em> sabah, <em>à midi</em> öğlen, <em>le soir</em> akşam.","Müze cumartesi kapanıyor, gerisi pazar günü oluyor."]}],
 end:[
 {fr:"À 9 h 05, Camille était à la mairie. À 10 h, le musée [a ouvert|açıldı] normalement.",tr:"Camille 9.05'te belediyedeydi. Müze 10.00'da her zamanki gibi açıldı."},
 {fr:"Sa fille [a gardé|kendine sakladı] le ruban.",tr:"Kurdele kızında kaldı."}],
 words:[["un ruban","kurdele","Une petite clé avec un ruban rouge.","Kırmızı kurdeleli küçük bir anahtar."],["une mairie","belediye binası","La mairie ouvre à 9 h.","Belediye 9.00'da açılıyor."],["par terre","yerde","J'ai trouvé une clé par terre.","Yerde bir anahtar buldum."],["partout","her yerde","Elle cherche partout.","Her yerde arıyor."],["une serveuse","kadın garson","La serveuse a trouvé la clé.","Garson anahtarı buldu."]]},

{id:"sacs",lv:1,min:6,title:"Les deux sacs rouges",tr:"İki kırmızı çanta",topics:["poss","fut"],who:["lea","noe","lise","ines"],loc:["gare","cafe"],
 time:[["16 h 58","Noé envoie la photo du café."],["17 h 05","Inès part avec le sac de Léa."],["17 h 12","Le panneau indique la voie 2."],["17 h 13","L'annonce : le train partira voie 5."],["17 h 18","Léa retrouve Inès sur le quai."]],
 intro:[
 {fr:"Gare de Belle-Rive, 17 h 14. Léa sort du Café des Lilas avec son sac rouge.",tr:"Belle-Rive istasyonu, 17.14. Léa kırmızı çantasıyla Café des Lilas'dan çıkıyor."},
 {fr:"Mais dans le sac, il n'y a pas son [appareil photo|fotoğraf makinesi] : il y a [des chaussons de danse|bale ayakkabısı] ! Quelqu'un a pris le mauvais sac.",tr:"Ama çantada fotoğraf makinesi yok: bale ayakkabısı var! Biri yanlış çantayı almış."}],
 docs:[
 {id:"noe",kind:"sms",t:"Noé'nin mesajı",w:"16.58",s:[
  {sp:"Noé · 16 h 58",fr:"Léa, regarde la photo du café : il y a deux sacs rouges [sous la table|masanın altında].",tr:"Léa, kafenin fotoğrafına bak: masanın altında iki kırmızı çanta var."},
  {sp:"Noé · 16 h 58",fr:"[Le tien|Seninki] a [un ruban|kurdele] jaune.",tr:"Seninkinde sarı bir kurdele var."}]},
 {id:"lise",kind:"temoin",t:"Lise'in ifadesi",w:"garson",n:"Lise Fabre",r:"serveuse au Café des Lilas",s:[
  {fr:"La dame au [manteau|manto] jaune va à Nantes. Elle a [une valise|bavul] noire.",tr:"Sarı mantolu kadın Nantes'a gidiyor. Siyah bir bavulu var."},
  {fr:"[La jeune fille|Genç kız] avec le sac au ruban jaune m'a dit : « Je prends le premier train pour Tours. »",tr:"Sarı kurdeleli çantayı taşıyan genç kız bana “Tours'a giden ilk trene bineceğim” dedi."},
  {fr:"Elle est déjà sur [le quai|peron].",tr:"Şimdiden peronda."}]},
 {id:"panneau",kind:"panneau",t:"Kalkış panosu",w:"17.12",s:[
  {c:"h",fr:"[Départs|Kalkışlar]",tr:"Kalkışlar"},
  {fr:"17 h 18 | Nantes | train 428 | voie 3",tr:"17.18, Nantes, 428 numaralı tren, 3. peron"},
  {fr:"17 h 20 | Tours | train 482 | voie 2",tr:"17.20, Tours, 482 numaralı tren, 2. peron"},
  {fr:"17 h 38 | Tours | train 846 | voie 7",tr:"17.38, Tours, 846 numaralı tren, 7. peron"}]},
 {id:"annonce",kind:"vocal",after:3,t:"İstasyon anonsu",w:"17.13",n:"Gare de Belle-Rive",r:"annonce, 17 h 13",s:[
  {fr:"Attention, [changement de voie|peron değişikliği] !",tr:"Dikkat, peron değişikliği!"},
  {fr:"Le train numéro 482, [prévu|planlanan] voie 2, partira [finalement|son durumda] voie 5.",tr:"2. perondan kalkması planlanan 482 numaralı tren 5. perondan kalkacak."},
  {fr:"Le train numéro 428 partira [bien|(değişmeden)] voie 3.",tr:"428 numaralı tren yine 3. perondan kalkacak."}]}],
 steps:[
 {t:"ask",k:"poss",q:"Comment est le sac de Léa ?",o:"Il a un ruban jaune.|Il a un ruban rouge.|Il n'a pas de ruban.",
  no:{"Il a un ruban rouge.":"Kırmızı olan çantanın kendisi. Kurdelenin rengine bak."},
  e:"<em>Le tien a un ruban jaune.</em> Noé, Léa'ya yazıyor: <em>le tien</em> = seninki, yani Léa'nınki.",
  h:["Noé iki çantadan birini tarif ediyor.","<em>Le tien</em> = seninki. <em>Le mien</em> = benimki.","Mesajı yazan Noé, okuyan Léa. O zaman « le tien » kimin çantası?"]},
 {t:"ask",q:"Qui a le sac de Léa ?",o:"La jeune fille qui va à Tours|La dame qui va à Nantes|Noé",
  no:{"La dame qui va à Nantes":"Sarı olan onun mantosu, elinde de siyah bir bavul var."},
  e:"Lise sarı kurdeleli çantayı genç kızda görmüş: <em>avec le sac au ruban jaune</em>.",
  h:["Lise iki yolcudan söz ediyor. İkisinde de sarı bir şey var.","<em>Au manteau jaune</em> = sarı mantolu. <em>Au ruban jaune</em> = sarı kurdeleli.","Noé'nin tarif ettiği kurdeleyi Lise'in ifadesinde ara."]},
 {t:"ask",q:"Quel train va-t-elle prendre ?",o:"Le 482, à 17 h 20|Le 846, à 17 h 38|Le 428, à 17 h 18",
  no:{"Le 846, à 17 h 38":"Bu da Tours'a gidiyor ama ilk tren değil.","Le 428, à 17 h 18":"En erken kalkan bu, ama Nantes'a gidiyor."},
  e:"<em>Le premier train pour Tours</em>: Tours'a giden iki trenden erken olanı. Tam o sırada istasyonda bir anons duyuluyor…",
  h:["Genç kız trenini Lise'e söylemiş.","<em>Le premier train pour Tours</em> = Tours'a giden ilk tren.","Panoda önce Tours satırlarını bul, sonra saatlerini karşılaştır."]},
 {t:"ask",q:"Sur quelle voie faut-il aller ?",o:"Voie 5|Voie 2|Voie 3|Voie 7",
  no:{"Voie 2":"Panoda öyle yazıyordu. Anons ne diyor?","Voie 3":"O, Nantes treninin peronu."},
  e:"<em>Prévu voie 2, partira finalement voie 5</em>: plan 2. perondu, son durum 5.",
  h:["Panodan sonra gelen anonsu dinle ya da oku.","<em>Prévu</em> ilk planı, <em>finalement</em> son durumu anlatır.","482 numaralı trenin panodaki peronu ile anonstaki son peronunu karşılaştır."]},
 {t:"mark",stamp:"ÇELİŞKİ",q:"Peronun değiştiğini kanıtla: eski bilgiyi ve yeni bilgiyi işaretle.",pair:["panneau.2","annonce.1"],
  no:{"annonce.0":"Bu satır bir değişiklik olduğunu söylüyor ama hangi tren olduğunu söylemiyor.","annonce.2":"Bu tren değişmiyor: <em>partira bien voie 3</em>.","panneau.3":"Bu, sonraki Tours treni."},
  e:"Pano 17.12'de 2. peronu gösteriyordu, 17.13'teki anons 5'e çevirdi. İki bilgi çelişirse sonrakine bak.",
  h:["Biri panoda, öteki anonsta.","<em>Voie</em> = peron, hat.","İkisinde de 482 geçen satırları işaretle."]},
 {t:"ask",k:"poss",q:"Que dit Léa à la jeune fille ?",o:"Excusez-moi, je crois qu'on a échangé nos sacs. Le mien a un ruban jaune.|Excusez-moi, je crois qu'on a échangé nos sacs. Le vôtre a un ruban jaune.|Bonjour, je voudrais acheter un sac rouge avec un ruban jaune.",
  no:{"Excusez-moi, je crois qu'on a échangé nos sacs. Le vôtre a un ruban jaune.":"<em>Le vôtre</em> = sizinki. Sarı kurdeleli çanta kimin?"},
  e:"<em>Le mien</em> = benimki. Tanımadığı biri olduğu için <em>excusez-moi</em> ve <em>vous</em>.",
  h:["Konuşan Léa. Sarı kurdeleli çanta onun.","<em>Le mien</em> benimki, <em>le vôtre</em> sizinki. <em>Échanger</em> = değiş tokuş etmek.","Léa kendi çantasını tarif ediyor: hangi zamir?"]},
 {t:"build",k:"poss",q:"Genç kız ne cevap veriyor? “İşte sizin fotoğraf makineniz!”",a:"Voilà votre appareil photo !",
  e:"<em>Votre</em> isimden önce gelir: <em>votre appareil</em>. İsim yoksa <em>le vôtre</em> olur.",
  h:["Cümle “işte” ile başlıyor.","<em>Voilà</em> = işte. <em>Votre</em> = sizin.","Voilà + votre + isim."]}],
 end:[
 {fr:"« Oh, [mes chaussons|bale ayakkabılarım] ! Merci beaucoup ! » Inès a retrouvé ses affaires, et Léa son appareil photo.",tr:"“Ah, bale ayakkabılarım! Çok teşekkürler!” Inès eşyasına kavuştu, Léa da fotoğraf makinesine."},
 {fr:"Le train est parti à 17 h 20, voie 5.",tr:"Tren 17.20'de 5. perondan kalktı."}],
 words:[["un quai","peron","Elle est sur le quai.","Peronda."],["une voie","hat, peron numarası","Le train partira voie 5.","Tren 5. perondan kalkacak."],["échanger","değiş tokuş etmek","On a échangé nos sacs.","Çantalarımız karışmış."],["prévu","planlanan","Le train est prévu voie 2.","Trenin 2. perondan kalkması planlanıyor."],["finalement","sonunda, son durumda","Il partira finalement voie 5.","Son durumda 5. perondan kalkacak."],["un appareil photo","fotoğraf makinesi","Voilà votre appareil photo.","İşte fotoğraf makineniz."]]},

{id:"violon",lv:2,min:8,title:"Le violon de Nora",tr:"Nora'nın kemanı",topics:["pcimp","temps"],who:["nora","samir","lise","hugo"],loc:["mairie","marcel","gare"],
 time:[["19 h 15","Le violon est encore dans la loge."],["19 h 20","Le train de Hugo arrive."],["19 h 30","Hugo voit la corde cassée et prend le violon."],["19 h 50","Samir paie ses crêpes."],["19 h 55","Nora ne trouve plus son violon."],["20 h 25","Hugo laisse un message."],["20 h 45","Nora joue enfin."]],
 intro:[
 {fr:"Samedi soir, [le violon|keman] de Nora a disparu de [la loge|kulis odası] pendant [le concert d'hiver|kış konseri] de Belle-Rive.",tr:"Cumartesi akşamı, Belle-Rive kış konseri sırasında Nora'nın kemanı kulis odasından kayboldu."},
 {fr:"Trois personnes [connaissaient|biliyordu] la loge. [L'une d'elles|İçlerinden biri] ne dit pas la vérité.",tr:"Kulis odasını üç kişi biliyordu. İçlerinden biri doğruyu söylemiyor."}],
 docs:[
 {id:"sms",kind:"sms",t:"Mesajlar",w:"Nora ve Samir",s:[
  {sp:"Nora · 19 h 15",fr:"Je suis [prête|hazır]. Mon violon est dans la loge, tout va bien !",tr:"Hazırım. Kemanım kulis odasında, her şey yolunda!"},
  {sp:"Samir · 19 h 16",me:1,fr:"[Bon courage|Kolay gelsin] ! Je suis dans la salle.",tr:"Kolay gelsin! Ben salondayım."},
  {sp:"Nora · 19 h 55",fr:"Samir, mon violon [n'est plus|artık … değil] dans la loge !!",tr:"Samir, kemanım artık kulis odasında değil!!"},
  {sp:"Samir · 19 h 56",me:1,fr:"[Quoi ?!|Ne?!] Je suis Chez Marcel, [j'arrive|geliyorum].",tr:"Ne?! Chez Marcel'deyim, geliyorum."}]},
 {id:"prog",kind:"affiche",t:"Konser programı",w:"afiş",s:[
  {c:"h",fr:"Concert d'hiver",tr:"Kış konseri"},
  {c:"b",fr:"Hôtel de Ville, [salle des fêtes|etkinlik salonu]",tr:"Belediye binası, etkinlik salonu"},
  {fr:"19 h – 19 h 45 : [la chorale|koro]",tr:"19.00–19.45: koro"},
  {fr:"19 h 45 – 20 h 15 : [pause|ara]",tr:"19.45–20.15: ara"},
  {fr:"20 h 15 : Nora Belkacem, violon",tr:"20.15: Nora Belkacem, keman"}]},
 {id:"samir",kind:"temoin",t:"Samir'in ifadesi",w:"Nora'nın arkadaşı",n:"Samir Benali",r:"ami de Nora",s:[
  {fr:"Pendant [la première partie|ilk bölüm], j'étais dans la salle.",tr:"İlk bölümde salondaydım."},
  {fr:"Pendant la pause, je suis allé [en face|karşıya], Chez Marcel, avec ma sœur. On a mangé des crêpes.",tr:"Arada kız kardeşimle karşıya, Chez Marcel'e gittim. Krep yedik."}]},
 {id:"lise",kind:"temoin",t:"Lise'in ifadesi",w:"koroda",n:"Lise Fabre",r:"chanteuse dans la chorale",s:[
  {fr:"[J'étais sur scène|Sahnedeydim] avec la chorale [jusqu'à|-e kadar] la pause.",tr:"Araya kadar koroyla sahnedeydim."},
  {fr:"[Vers|-e doğru] 20 h, je suis allée voir Nora. La porte de la loge était ouverte et Nora [pleurait|ağlıyordu].",tr:"Saat 20'ye doğru Nora'nın yanına gittim. Kulis odasının kapısı açıktı, Nora ağlıyordu."}]},
 {id:"hugo",kind:"temoin",t:"Hugo'nun ifadesi",w:"fotoğrafçı",n:"Hugo Martin",r:"photographe",s:[
  {fr:"Je travaillais à Tours. [Je suis rentré|döndüm] pour le concert, avec le train de 18 h 05.",tr:"Tours'da çalışıyordum. Konser için 18.05 treniyle döndüm."},
  {fr:"Mais mon train avait une heure [de retard|gecikme] : je suis arrivé [à la gare|gara] à 20 h 10.",tr:"Ama trenim bir saat gecikti: gara 20.10'da vardım."},
  {fr:"[À cette heure-là|O saatte], le violon n'était déjà plus dans la loge.",tr:"O saatte keman çoktan kulis odasında değildi."}]},
 {id:"billet",kind:"billet",t:"Tren bileti",w:"Hugo'nun",s:[
  {c:"h",fr:"Tours → Belle-Rive",tr:"Tours → Belle-Rive"},
  {fr:"Samedi · train 4127 · [2e classe|2. sınıf]",tr:"Cumartesi · 4127 numaralı tren · 2. sınıf"},
  {fr:"[Départ|Kalkış] : 18 h 05",tr:"Kalkış: 18.05"},
  {fr:"[Arrivée|Varış] : 19 h 10",tr:"Varış: 19.10"}]},
 {id:"trafic",kind:"annonce",t:"Tren duyuruları",w:"cumartesi akşamı",s:[
  {c:"h",fr:"[Info trafic|Sefer bilgisi]",tr:"Sefer bilgisi"},
  {fr:"Train 4127 : [arrivé avec|… ile vardı] 10 minutes de retard.",tr:"4127 numaralı tren: 10 dakika gecikmeyle vardı."},
  {fr:"Train 4131 : une heure de retard [à cause de|yüzünden] la neige.",tr:"4131 numaralı tren: kar yüzünden bir saat gecikme."},
  {fr:"Train 4135 : [supprimé|iptal].",tr:"4135 numaralı tren: iptal."}]},
 {id:"ticket",kind:"ticket",t:"Restoran fişi",w:"Chez Marcel",s:[
  {c:"h",fr:"Chez Marcel",tr:"Chez Marcel"},
  {fr:"Samedi, 19 h 50 · table 4",tr:"Cumartesi, 19.50 · masa 4"},
  {fr:"2 crêpes au citron",p:"9,00 €",tr:"2 limonlu krep: 9 €"},
  {fr:"2 cafés",p:"4,00 €",tr:"2 kahve: 4 €"},
  {fr:"[Payé par carte|Kartla ödendi] : S. Benali",p:"13,00 €",tr:"Kartla ödendi: S. Benali, 13 €"}]},
 {id:"vocal",kind:"vocal",after:5,t:"Sesli mesaj",w:"Hugo, 20 h 25",n:"Hugo",r:"message pour Nora, 20 h 25",s:[
  {fr:"Nora, c'est Hugo. Excuse-moi, je n'ai pas dit la vérité.",tr:"Nora, ben Hugo. Özür dilerim, doğruyu söylemedim."},
  {fr:"À 19 h 30, je suis passé dans la loge. Ton violon avait [une corde cassée|kopuk bir tel].",tr:"19.30'da kulis odasına uğradım. Kemanının bir teli kopuktu."},
  {fr:"Je l'ai apporté chez monsieur Blanc, [le luthier|keman ustası]. Il habite [à côté|hemen yanda].",tr:"Onu keman ustası Bay Blanc'a götürdüm. Hemen yanda oturuyor."},
  {fr:"Je voulais te faire une surprise, [alors|o yüzden] [j'ai menti|yalan söyledim]. Le violon est prêt : il arrive dans cinq minutes !",tr:"Sana sürpriz yapmak istiyordum, o yüzden yalan söyledim. Keman hazır: beş dakikaya geliyor!"}]}],
 steps:[
 {t:"ask",q:"Quand le violon a-t-il disparu ?",o:"Entre 19 h 15 et 19 h 55|Avant 19 h|Entre 18 h 05 et 19 h 10|Après 20 h 15",
  e:"19.15'te Nora <em>mon violon est dans la loge</em> yazıyor, 19.55'te ise <em>n'est plus dans la loge</em>.",
  h:["Nora iki kez kemanından söz ediyor.","<em>N'est plus</em> = artık değil. O saatte keman gitmişti.","Nora'nın iki mesajının saatine bak: arası, aradığın zaman."]},
 {t:"ask",q:"Qui ne dit pas la vérité ?",o:"Hugo|Samir|Lise",
  no:{"Samir":"Samir arada Chez Marcel'deymiş, fiş de 19.50'yi gösteriyor. Söylediği tutuyor.","Lise":"Programa göre koro araya kadar sahnede. Lise'in söylediği tutuyor."},
  e:"Hugo saat 20.10'da vardığını söylüyor. Şimdi bunu kanıtlaman gerek.",
  h:["Her ifadeyi kontrol edecek bir belge var: program, fiş, tren.","<em>Une heure de retard</em> = bir saat gecikme. <em>10 minutes de retard</em> = on dakika gecikme.","Hugo'nun tren numarasını biletten bul, sonra duyurularda o numarayı ara."]},
 {t:"mark",stamp:"ÇELİŞKİ",q:"Hugo'nun yalan cümlesini ve onu çürüten satırı işaretle.",pair:["hugo.1","trafic.1"],
  no:{"billet.3":"Bilet yalnızca planlanan saati gösterir. Hugo zaten trenin geciktiğini söylüyor. Gerçek gecikmeyi nereden öğrenirsin?","trafic.2":"Bir saat geciken tren 4131. Hugo'nun treni hangisiydi? Bilete bak.","hugo.2":"Bu cümle doğru: keman o saatte gerçekten yoktu.","hugo.0":"18.05 trenine gerçekten binmiş, bileti var."},
  e:"Biletteki tren 4127. Duyuruya göre bu tren yalnızca 10 dakika gecikti, yani 19.20'de vardı. Bir saat geciken tren 4131, başka bir tren.",
  h:["Biri Hugo'nun ifadesinde, öteki tren duyurularında.","<em>Arrivé avec 10 minutes de retard</em> = 10 dakika gecikmeyle vardı.","Bilet sana tren numarasını verir: 4127. O numaranın duyurusunu işaretle."]},
 {t:"order",q:"Olayları sıraya koy.",o:"Hugo arrive à la gare.|La pause commence.|Samir paie Chez Marcel.|Nora cherche son violon.",
  e:"19.20 Hugo, 19.45 ara, 19.50 fiş, 19.55 Nora'nın mesajı.",
  h:["Her olayın saati bir belgede yazıyor.","<em>Paie</em> = öder. Fişin üstündeki saate bak.","Hugo'nun gerçek varış saati: biletteki saat artı on dakika."]},
 {t:"ask",q:"Peut-on dire que Hugo a volé le violon ?",o:"Non, on sait seulement qu'il n'a pas dit la vérité.|Oui, c'est certain.|Non, c'est Samir le voleur.",
  e:"Yalan söylediği kesin, ama kemanı çaldığını gösteren tek satır yok. Kanıtın gösterdiğinden fazlasını söyleme. Şimdi yeni bir belge geldi…",
  h:["Belgelerde Hugo'yu kemanla gören biri var mı?","<em>On sait seulement que…</em> = yalnızca şunu biliyoruz: …","Elinde Hugo'nun saatiyle ilgili kanıt var, kemanla ilgili yok."]},
 {t:"ask",q:"Pourquoi Hugo a-t-il menti ?",o:"Il préparait une surprise.|Il voulait vendre le violon.|Il n'aimait pas la musique.",
  e:"<em>Je voulais te faire une surprise.</em> Tel kopmuştu, Hugo da onu tamire götürmüş.",
  h:["Cevap yeni gelen sesli mesajda.","<em>Une corde cassée</em> = kopuk bir tel. <em>Je voulais</em> = istiyordum.","Mesajın son cümlesini oku."]}],
 end:[
 {fr:"Nora a joué à 20 h 45. [Tout le monde|Herkes] [a applaudi|alkışladı], et Hugo aussi.",tr:"Nora 20.45'te çaldı. Herkes alkışladı, Hugo da."},
 {fr:"Depuis ce soir-là, Hugo demande toujours [avant de|-meden önce] faire une surprise.",tr:"O akşamdan beri Hugo sürpriz yapmadan önce hep soruyor."}],
 words:[["un violon","keman","Mon violon est dans la loge.","Kemanım kulis odasında."],["une chorale","koro","Elle chante dans une chorale.","Bir koroda şarkı söylüyor."],["mentir","yalan söylemek","Je voulais te faire une surprise, alors j'ai menti.","Sana sürpriz yapmak istiyordum, o yüzden yalan söyledim."],["la vérité","doğru, gerçek","Il ne dit pas la vérité.","Doğruyu söylemiyor."],["pleurer","ağlamak","Nora pleurait.","Nora ağlıyordu."],["applaudir","alkışlamak","Tout le monde a applaudi.","Herkes alkışladı."]]},

{id:"voisin",lv:2,min:8,title:"Le voisin invisible",tr:"Görünmez komşu",topics:["rel","imp"],who:["claire","emile","karim"],loc:["residence","boulangerie","pont"],
 time:[["3 h","Karim sort de la résidence."],["3 h 30","Il commence à faire le pain."],["midi","Il rentre et croise Émile."],["lundi, 14 h 10","Le livreur sonne, mais Karim dort."],["jeudi, 8 h","Claire apporte le paquet à la boulangerie."]],
 intro:[
 {fr:"Un gros [paquet|koli] attend [depuis trois jours|üç gündür] dans l'entrée de la Résidence du Pont. Il est pour K. Diallo.",tr:"Résidence du Pont'un girişinde üç gündür büyük bir koli bekliyor. K. Diallo adına."},
 {fr:"Mais personne ne connaît K. Diallo. Qui est ce voisin que personne ne voit ?",tr:"Ama K. Diallo'yu kimse tanımıyor. Kimsenin görmediği bu komşu kim?"}],
 docs:[
 {id:"avis",kind:"billet",t:"Teslimat kâğıdı",w:"kolinin üstünde",s:[
  {c:"h",fr:"[Avis de passage|Uğradık, yoktunuz]",tr:"Teslimat bildirimi"},
  {fr:"Lundi, 14 h 10",tr:"Pazartesi, 14.10"},
  {fr:"Pour : K. Diallo, 4e étage",tr:"Alıcı: K. Diallo, 4. kat"},
  {fr:"[Personne n'a ouvert|Kimse açmadı] la porte. Paquet [laissé|bırakıldı] dans l'entrée.",tr:"Kapıyı kimse açmadı. Koli girişe bırakıldı."}]},
 {id:"claire",kind:"temoin",t:"Claire'in ifadesi",w:"komşu",n:"Claire Simon",r:"professeure, habite au 3e étage",s:[
  {fr:"Le voisin qui habite [au-dessus de|üstünde] chez moi ? C'est quelqu'un que je n'ai jamais vu !",tr:"Üst katımda oturan komşu mu? Hiç görmediğim biri!"},
  {fr:"Mais la nuit, vers 3 h, j'entends [des pas|ayak sesleri] et une porte qui [se ferme|kapanıyor].",tr:"Ama geceleri saat 3'e doğru ayak sesleri ve kapanan bir kapı duyuyorum."}]},
 {id:"emile",kind:"temoin",t:"Émile'in ifadesi",w:"komşu",n:"Émile Rousseau",r:"retraité, habite au 1er étage",s:[
  {fr:"À midi, [je croise|karşılaşıyorum] souvent un jeune homme dans l'escalier.",tr:"Öğlenleri merdivende sık sık genç bir adamla karşılaşıyorum."},
  {fr:"Il porte un sac qui [sent|kokuyor] le pain chaud.",tr:"Sıcak ekmek kokan bir çanta taşıyor."},
  {fr:"Il me dit : « Bonne nuit ! » Bonne nuit, à midi ?!",tr:"Bana “İyi geceler!” diyor. Öğle vakti iyi geceler mi?!"}]},
 {id:"pain",kind:"affiche",t:"Vitrindeki yazı",w:"Boulangerie Martin",s:[
  {c:"h",fr:"Boulangerie Martin",tr:"Martin Fırını"},
  {fr:"Ouvert de 7 h à 19 h",tr:"7.00–19.00 arası açık"},
  {fr:"Notre boulanger commence à 3 h 30 : à 7 h, le pain est chaud !",tr:"Fırıncımız 3.30'da başlıyor: 7.00'de ekmek sıcacık!"},
  {c:"s",fr:"[Fermé|Kapalı] le dimanche",tr:"Pazar günleri kapalı"}]},
 {id:"mot",kind:"mot",after:3,t:"Asansördeki not",w:"bugün asılmış",s:[
  {c:"k",fr:"[Chers voisins|Sevgili komşular],",tr:"Sevgili komşular,"},
  {fr:"Je travaille la nuit et je dors l'après-midi. Vous avez un paquet pour moi ? Apportez-le à mon travail, s'il vous plaît.",tr:"Gece çalışıyorum, öğleden sonra uyuyorum. Bana koli mi geldi? Lütfen iş yerime getirin."},
  {fr:"[Traversez|Geçin] le pont et allez [tout droit|dümdüz] jusqu'au restaurant. Là, [tournez à gauche|sola dönün] : c'est le premier magasin.",tr:"Köprüyü geçin, restorana kadar dümdüz gidin. Orada sola dönün: ilk dükkân."},
  {c:"s",fr:"Karim, 4e étage",tr:"Karim, 4. kat"}]}],
 steps:[
 {t:"match",q:"Kim hangi katta oturuyor?",a:[["Émile","1er étage"],["Claire","3e étage"],["K. Diallo","4e étage"]],
  e:"Claire üçüncü katta ve komşusu <em>au-dessus</em>, yani üstünde. Teslimat kâğıdı da 4. kat diyor.",
  h:["Katlar iki ifadede ve teslimat kâğıdında yazıyor.","<em>1er</em> = premier, <em>3e</em> = troisième, <em>4e</em> = quatrième.","İfadelerin üstündeki isim satırlarına bak."]},
 {t:"ask",k:"imp",q:"Lundi à 14 h 10, pourquoi n'a-t-il pas ouvert la porte ?",o:"Il dormait.|Il était en vacances.|Il travaillait.",
  no:{"Il était en vacances.":"Émile onunla sık sık merdivende karşılaşıyor.","Il travaillait.":"Öğlen eve dönüyor ve “iyi geceler” diyor. İşi o saatte bitmiş."},
  e:"Öğlen <em>« Bonne nuit ! »</em> diyen biri 14.10'da uyuyordur. <em>Dormait</em> imparfait: o sırada süren bir durum.",
  h:["Émile'in tuhaf bulduğu bir şey var.","<em>Bonne nuit</em> = iyi geceler. Uyumaya giden söyler.","Öğlen “iyi geceler” diyen biri iki saat sonra ne yapıyordur?"]},
 {t:"mark",stamp:"KANIT",q:"Gece 3'te kapanan kapının sebebini bul: kapı sesini duyan satırı ve onu açıklayan satırı işaretle.",pair:["claire.1","pain.2"],
  no:{"emile.1":"Ekmek kokusu iyi bir ipucu! Ama soru gece 3'teki kapı.","pain.1":"Dükkânın açılış saati bu. Fırıncının saatini ara."},
  e:"3.00'te kapı kapanıyor, 3.30'da fırıncı işe başlıyor. Émile'in söz ettiği <em>pain chaud</em> kokusu da yerine oturdu.",
  h:["Biri Claire'in ifadesinde, öteki bir vitrinde.","<em>Une porte qui se ferme</em> = kapanan bir kapı. <em>Commence à 3 h 30</em> = 3.30'da başlıyor.","Saat 3'e yakın başlayan bir iş ara."]},
 {t:"map",q:"Koliyi nereye götüreceksin? Karim'in tarifini izle, yeri haritada seç.",a:"boulangerie",from:"residence",
  no:{"marcel":"Restorana kadar geldin, güzel. Şimdi sola dön.","cinema":"Kuzeye yürürken sol, haritada batı yani sol taraf. Sen sağa döndün.","cafe":"Çok uzağa gittin: <em>le premier magasin</em>, ilk dükkân.","parc":"Önce köprüyü geçmen gerekiyor."},
  e:"Köprü, dümdüz restoran, sola: Boulangerie Martin. Karim oranın fırıncısı.",
  h:["Tarif Résidence du Pont'dan başlıyor.","<em>Traversez</em> geçin, <em>tout droit</em> dümdüz, <em>tournez à gauche</em> sola dönün.","Köprüden kuzeye çık, Chez Marcel'e gel, soldaki ilk yeri seç."]},
 {t:"fill",k:"rel",q:"Karim est le voisin ___ travaille la nuit.",qt:"qui, que ya da où",a:["qui"],
  e:"<em>travaille</em> fiilinin öznesi komşu: <b>qui</b>. Nesne olsaydı <em>que</em>: <em>le voisin <b>que</b> je n'ai jamais vu</em>.",
  h:["Boşluktan sonra hemen bir fiil geliyor.","<em>qui</em> öznenin, <em>que</em> nesnenin yerini tutar, <em>où</em> yer ve zaman için.","Kim çalışıyor? Komşu. Yani özne."]}],
 end:[
 {fr:"Jeudi, à 8 h, Claire a apporté le paquet à la boulangerie. Dedans, il y avait [un tablier|önlük], un cadeau de la mère de Karim.",tr:"Perşembe 8.00'de Claire koliyi fırına götürdü. İçinde bir önlük vardı, Karim'in annesinin hediyesi."},
 {fr:"[Depuis|O günden beri], toute la résidence mange du pain chaud.",tr:"O günden beri bütün apartman sıcak ekmek yiyor."}],
 words:[["un paquet","koli, paket","Un gros paquet attend dans l'entrée.","Girişte büyük bir koli bekliyor."],["au-dessus de","-in üstünde","Il habite au-dessus de chez moi.","Üst katımda oturuyor."],["traverser","karşıya geçmek","Traversez le pont.","Köprüyü geçin."],["tout droit","dümdüz","Allez tout droit jusqu'au restaurant.","Restorana kadar dümdüz gidin."],["croiser","karşılaşmak","Je croise souvent un jeune homme.","Sık sık genç bir adamla karşılaşıyorum."],["un tablier","önlük","Le boulanger porte un tablier.","Fırıncı önlük takıyor."]]},

{id:"demain",lv:2,min:8,title:"Le message de demain",tr:"Yarının mesajı",topics:["fut","si"],who:["sophie","emile","claire"],loc:["biblio","marche","pont"],
 time:[["vendredi 13","Émile écrit le message et rend le livre."],["samedi 14, 9 h 30","Sophie trouve le message."],["10 h","Claire rejoint Émile sur le pont."],["dimanche 15","La bibliothèque est fermée."]],
 intro:[
 {fr:"Samedi 14 novembre, 9 h 30. À la bibliothèque, Sophie ouvre un livre et trouve un message [sans date|tarihsiz].",tr:"14 Kasım Cumartesi, 9.30. Kütüphanede Sophie bir kitabı açıyor ve tarihsiz bir mesaj buluyor."},
 {fr:"Quelqu'un attend quelqu'un « demain ». Mais demain, c'est quand ?",tr:"Biri birini “yarın” bekliyor. Ama yarın ne zaman?"}],
 docs:[
 {id:"mot",kind:"mot",t:"Kitaptaki mesaj",w:"tarih yok",s:[
  {fr:"Demain, [il y aura|olacak] le marché. À 10 h, je serai au-dessus de l'eau, entre le restaurant et le parc.",tr:"Yarın pazar kurulacak. Saat 10'da suyun üstünde, restoranla park arasında olacağım."},
  {fr:"[Après-demain|Öbür gün], la bibliothèque sera fermée, alors n'attends pas !",tr:"Öbür gün kütüphane kapalı olacak, o yüzden bekleme!"},
  {fr:"Si tu viens, je te donnerai la photo de 1985.",tr:"Gelirsen sana 1985'teki fotoğrafı vereceğim."},
  {c:"s",fr:"É.",tr:"É."}]},
 {id:"fiche",kind:"billet",t:"Kitabın fişi",w:"kütüphane",s:[
  {c:"h",fr:"Les trains d'autrefois",tr:"Eski zaman trenleri"},
  {fr:"[Rendu|İade edildi] vendredi 13 novembre par Émile Rousseau",tr:"13 Kasım Cuma günü Émile Rousseau tarafından iade edildi"},
  {fr:"[Réservé|Ayırtıldı] par Claire Simon, [à partir du|-den itibaren] 14 novembre",tr:"14 Kasım'dan itibaren Claire Simon'a ayrıldı"}]},
 {id:"horaires",kind:"annonce",t:"Kütüphane saatleri",w:"kapıda",s:[
  {c:"h",fr:"Bibliothèque municipale",tr:"Belediye kütüphanesi"},
  {fr:"Ouverte du mardi au samedi, de 9 h à 18 h",tr:"Salıdan cumartesiye 9.00–18.00 açık"},
  {fr:"Fermée le dimanche et le lundi",tr:"Pazar ve pazartesi kapalı"}]},
 {id:"marche",kind:"affiche",t:"Pazar afişi",w:"meydan",s:[
  {c:"h",fr:"Marché de Belle-Rive",tr:"Belle-Rive pazarı"},
  {fr:"[Tous les|Her] mercredis et tous les samedis",tr:"Her çarşamba ve her cumartesi"},
  {fr:"De 8 h à 13 h, Place du Marché",tr:"8.00–13.00, Place du Marché"}]}],
 steps:[
 {t:"match",q:"Kitapla kim ne yaptı?",a:[["Émile","a rendu le livre"],["Claire","a réservé le livre"],["Sophie","a trouvé le message"]],
  e:"Kitabı bırakan Émile, sıradaki okuyucu Claire. Mesajın altındaki <em>É.</em> de yerine oturuyor: Émile, Claire'e yazmış.",
  h:["Kitabın fişinde iki isim var.","<em>Rendre</em> geri vermek, <em>réserver</em> ayırtmak.","Sophie'yi giriş yazısında bulabilirsin."]},
 {t:"ask",q:"Quels jours est-ce qu'il y a le marché ?",o:"Le mercredi et le samedi|Le samedi et le dimanche|Tous les jours",
  e:"<em>Tous les mercredis</em> = her çarşamba. Demek ki “yarın” ya çarşamba ya cumartesi.",
  h:["Afişe bak.","<em>Tous les samedis</em> = her cumartesi.","“Yarın pazar kurulacak” diyorsa yarın bu günlerden biri."]},
 {t:"mark",stamp:"KANIT",q:"“Yarın”ın çarşamba olamayacağını kanıtla: mesajdan bir satır, kapıdaki yazıdan bir satır.",pair:["mot.1","horaires.2"],
  no:{"horaires.1":"Bu satır açık günleri söylüyor. Mesaj kapalı bir günden söz ediyor.","mot.0":"Bu satır iki gün bırakıyor: çarşamba ve cumartesi. Birini eleyecek satırı ara."},
  e:"Öbür gün kütüphane kapalı: pazar ya da pazartesi. Yarın çarşamba olsaydı öbür gün perşembe olurdu, perşembe ise açık.",
  h:["Mesajda kütüphaneyle ilgili bir cümle var.","<em>Après-demain</em> = öbür gün. <em>Sera fermée</em> = kapalı olacak.","Kapalı günler hangileri? Bir gün geriye git."]},
 {t:"ask",q:"Alors, « demain », c'est quel jour ?",o:"Samedi 14 novembre|Mercredi 18 novembre|Dimanche 15 novembre",
  no:{"Mercredi 18 novembre":"O zaman öbür gün perşembe olur, kütüphane perşembe açık.","Dimanche 15 novembre":"Pazar günü pazar kurulmuyor."},
  e:"Yarın cumartesi, öbür gün pazar: ikisi de tutuyor. Mesaj cuma yazılmış, yani “yarın” <b>bugün</b>! Saat 9.30, yarım saat var.",
  h:["Yarın pazar kuruluyor, öbür gün kütüphane kapalı.","<em>Demain</em> yazıldığı güne göre yarın, okunduğu güne göre değil.","Émile kitabı cuma günü bırakmış. Cumanın yarını?"]},
 {t:"map",q:"Émile nerede bekliyor? Tarifi oku, haritada seç.",a:"pont",from:"biblio",
  no:{"marcel":"Restoran tarifin bir ucu. Suyun üstünde olması gerekiyor.","parc":"Park tarifin öteki ucu. Suyun üstünde olması gerekiyor."},
  e:"<em>Au-dessus de l'eau, entre le restaurant et le parc</em>: restoranla park arasında, suyun üstünde tek bir yer var.",
  h:["Tarif mesajın ilk satırında.","<em>Au-dessus de l'eau</em> = suyun üstünde. <em>Entre … et …</em> = … ile … arasında.","Nehrin üstünden nasıl geçilir?"]},
 {t:"build",k:"si",q:"Cümleyi kur: “Claire geldiğinde Émile köprüde olacak.”",a:"Quand Claire arrivera, Émile sera sur le pont.",
  e:"<em>Quand</em>'dan sonra gelecek anlatılıyorsa iki yarıda da futur: <em>quand elle arriv<b>era</b>, il <b>sera</b></em>. <em>Si</em> olsaydı ilk yarı présent olurdu.",
  h:["Cümle <em>Quand</em> ile başlıyor.","<em>Arrivera</em> = gelecek, <em>sera</em> = olacak.","Quand + Claire + fiil, sonra Émile + fiil + yer."]}],
 end:[
 {fr:"À 10 h, Claire était sur le pont. Sur la photo de 1985, on voit [sa grand-mère|büyükannesi], la première femme [chef de gare|istasyon şefi] de Belle-Rive.",tr:"Claire 10.00'da köprüdeydi. 1985'teki fotoğrafta büyükannesi var: Belle-Rive'in ilk kadın istasyon şefi."},
 {fr:"Émile [gardait|saklıyordu] cette photo depuis quarante ans.",tr:"Émile bu fotoğrafı kırk yıldır saklıyordu."}],
 words:[["après-demain","öbür gün","Après-demain, la bibliothèque sera fermée.","Öbür gün kütüphane kapalı olacak."],["rendre","geri vermek","Émile a rendu le livre.","Émile kitabı geri verdi."],["réserver","ayırtmak","Claire a réservé le livre.","Claire kitabı ayırttı."],["au-dessus de","-in üstünde","Je serai au-dessus de l'eau.","Suyun üstünde olacağım."],["entre","arasında","Entre le restaurant et le parc.","Restoranla park arasında."],["autrefois","eskiden","Les trains d'autrefois étaient lents.","Eskiden trenler yavaştı."]]},

{id:"chef",lv:2,min:8,title:"Le secret du chef",tr:"Şefin sırrı",topics:["neque","impe"],who:["marcel","jules","emile","mathilde"],loc:["marcel"],
 time:[["lundi","Marcel commande 5 kg de sucre."],["mardi, 8 h","Le livreur apporte 5 kg de sel."],["mardi midi","La tarte est encore délicieuse."],["mardi soir","L'ancien sac de sucre est vide."],["mercredi matin","Jules ouvre le nouveau sac."],["mercredi midi","Émile goûte une tarte salée."]],
 intro:[
 {fr:"Mercredi, Chez Marcel. Un client [repousse|itiyor] son assiette : la tarte aux pommes est [salée|tuzlu] !",tr:"Çarşamba, Chez Marcel. Bir müşteri tabağını itiyor: elmalı tart tuzlu!"},
 {fr:"Marcel regarde Jules, son [apprenti|çırak]. Jules est tout rouge. Est-ce vraiment sa faute ?",tr:"Marcel çırağı Jules'e bakıyor. Jules kıpkırmızı. Gerçekten onun suçu mu?"}],
 docs:[
 {id:"recette",kind:"mot",t:"Tarif",w:"Marcel'in el yazısı",s:[
  {c:"k",fr:"Tarte aux pommes",tr:"Elmalı tart"},
  {fr:"[Épluchez|Soyun] cinq pommes et coupez-les [finement|ince ince].",tr:"Beş elmayı soyun ve ince ince kesin."},
  {fr:"Ajoutez [doucement|yavaşça] 100 g de sucre.",tr:"Yavaşça 100 g şeker ekleyin."},
  {fr:"N'ajoutez qu'[une pincée|bir tutam] de sel.",tr:"Yalnızca bir tutam tuz ekleyin."},
  {fr:"[Faites cuire|Pişirin] pendant 40 minutes.",tr:"40 dakika pişirin."}]},
 {id:"avis",kind:"journal",t:"Müşteri yorumları",w:"bu hafta",n:"Chez Marcel",r:"les avis de la semaine",s:[
  {fr:"Mardi midi, Mathilde : La tarte était [vraiment|gerçekten] délicieuse, comme toujours.",tr:"Salı öğle, Mathilde: Tart gerçekten nefisti, her zamanki gibi."},
  {fr:"Mercredi midi, Émile : La tarte était [terriblement|korkunç] salée. Je n'ai mangé que [la pâte|hamur] !",tr:"Çarşamba öğle, Émile: Tart korkunç tuzluydu. Yalnızca hamurunu yedim!"}]},
 {id:"jules",kind:"temoin",t:"Jules'ün ifadesi",w:"çırak",n:"Jules Caron",r:"apprenti cuisinier",s:[
  {fr:"J'ai suivi [exactement|tam olarak] la recette : 100 g de sucre et une pincée de sel.",tr:"Tarife tam olarak uydum: 100 g şeker ve bir tutam tuz."},
  {fr:"L'ancien sac de sucre était vide mardi soir.",tr:"Eski şeker çuvalı salı akşamı boştu."},
  {fr:"Mercredi matin, j'ai ouvert le nouveau sac blanc, près de la porte.",tr:"Çarşamba sabahı kapının yanındaki yeni beyaz çuvalı açtım."}]},
 {id:"commande",kind:"billet",t:"Sipariş",w:"pazartesi",s:[
  {c:"h",fr:"[Commande|Sipariş] · Chez Marcel · lundi",tr:"Sipariş · Chez Marcel · pazartesi"},
  {fr:"10 kg de [farine|un]",tr:"10 kg un"},
  {fr:"5 kg de sucre",tr:"5 kg şeker"},
  {fr:"2 kg de [beurre|tereyağı]",tr:"2 kg tereyağı"}]},
 {id:"livraison",kind:"ticket",t:"Teslimat fişi",w:"salı, 8.00",s:[
  {c:"h",fr:"[Livraison|Teslimat] · mardi, 8 h",tr:"Teslimat · salı, 8.00"},
  {fr:"farine",p:"10 kg",tr:"un: 10 kg"},
  {fr:"[sel|tuz]",p:"5 kg",tr:"tuz: 5 kg"},
  {fr:"beurre",p:"2 kg",tr:"tereyağı: 2 kg"}]}],
 steps:[
 {t:"ask",q:"Quand est-ce que le problème a commencé ?",o:"Entre mardi midi et mercredi midi|Avant mardi midi|Lundi",
  e:"Salı öğlen tart <em>délicieuse</em>, çarşamba öğlen <em>terriblement salée</em>. Bir şey bu iki öğün arasında değişmiş.",
  h:["Müşteri yorumlarının gününe bak.","<em>Délicieuse</em> = nefis. <em>Salée</em> = tuzlu.","Son iyi tart hangi gün, ilk kötü tart hangi gün?"]},
 {t:"ask",k:"neque",q:"Qu'est-ce qu'Émile a mangé ?",o:"Seulement la pâte|Tout, sauf la pâte|Rien du tout",
  no:{"Tout, sauf la pâte":"Tam tersi. <em>Ne … que</em> = yalnızca.","Rien du tout":"<em>Ne … rien</em> olsaydı öyle olurdu. Burada <em>ne … que</em> var."},
  e:"<em>Je n'ai mangé <b>que</b> la pâte</em> = yalnızca hamurunu yedim. <em>Ne … que</em> olumsuz değildir.",
  h:["Émile'in yorumunun son cümlesine bak.","<em>Ne … que</em> = yalnızca. Tarifte de geçiyor: <em>N'ajoutez qu'une pincée</em>.","<em>Je n'ai mangé que X</em> = X'ten başka bir şey yemedim."]},
 {t:"mark",stamp:"ÇELİŞKİ",q:"İstenen ile gelen aynı değil. Farkı gösteren iki satırı işaretle.",pair:["commande.2","livraison.2"],
  no:{"commande.1":"Un doğru gelmiş: 10 kg.","livraison.1":"Un doğru gelmiş: 10 kg.","recette.3":"Tarifte bir sorun yok."},
  e:"Marcel 5 kg <em>sucre</em> istemiş, 5 kg <em>sel</em> gelmiş.",
  h:["Sipariş ile teslimat fişini satır satır karşılaştır.","<em>Sucre</em> = şeker, <em>sel</em> = tuz.","Miktarı aynı, adı farklı olan satırı bul."]},
 {t:"ask",q:"Qu'est-ce qu'il y avait dans le nouveau sac blanc ?",o:"Du sel|Du sucre|De la farine",
  no:{"Du sucre":"Jules öyle sanmış. Salı sabahı aslında ne geldi?","De la farine":"Unla yapılmış bir tart tuzlu olmazdı."},
  e:"Jules 100 g şeker koyduğunu sandı, aslında 100 g tuz koydu. Tarife uydu, yalan da söylemedi.",
  h:["Jules'ün açtığı çuval yeniydi. Ne zaman geldi?","<em>Nouveau</em> = yeni. <em>L'ancien sac</em> = eski çuval.","Yeni çuval salı günkü teslimattan. O fişte 5 kg ne var?"]},
 {t:"order",q:"Olayları sıraya koy.",o:"Marcel commande du sucre.|On livre cinq kilos de sel.|L'ancien sac est vide.|Jules ouvre le nouveau sac.|Émile goûte la tarte.",
  e:"Pazartesi, salı sabah, salı akşam, çarşamba sabah, çarşamba öğle.",
  h:["Her olayın günü bir belgede yazıyor.","<em>Livrer</em> = teslim etmek. <em>Goûter</em> = tadına bakmak.","Sipariş pazartesi, teslimat salı 8.00, boş çuval salı akşamı."]},
 {t:"build",k:"impe",q:"Marcel'in yeni kuralını kur: “Şekerin tadına hep bakın!”",a:"Goûtez toujours le sucre !",
  e:"Emirde özne yazılmaz: <em>Goûtez !</em> Zarf fiilden hemen sonra gelir: <em>goûtez <b>toujours</b></em>.",
  h:["Emir cümlesi fiille başlar.","<em>Goûtez</em> = tadına bakın. <em>Toujours</em> = hep.","Fiil + toujours + nesne."]}],
 end:[
 {fr:"Marcel a demandé pardon à Jules. Maintenant, il écrit « SEL » et « SUCRE » très [clairement|açıkça] sur les sacs.",tr:"Marcel Jules'den özür diledi. Artık çuvalların üstüne kocaman TUZ ve ŞEKER yazıyor."},
 {fr:"Et le secret du chef ? Il goûte tout [avant de|-meden önce] servir.",tr:"Peki şefin sırrı? Servis etmeden önce her şeyin tadına bakıyor."}],
 words:[["salé","tuzlu","La tarte est salée !","Tart tuzlu!"],["une pincée","bir tutam","N'ajoutez qu'une pincée de sel.","Yalnızca bir tutam tuz ekleyin."],["goûter","tadına bakmak","Émile goûte la tarte.","Émile tartın tadına bakıyor."],["livrer","teslim etmek","On livre du sel.","Tuz teslim ediyorlar."],["une commande","sipariş","Marcel fait une commande.","Marcel sipariş veriyor."],["un apprenti","çırak","Jules est apprenti.","Jules çırak."]]},

{id:"tableau",lv:3,min:12,title:"Le tableau de la salle 3",tr:"3 numaralı salondaki tablo",topics:["pcimp","temps"],who:["camille","mathilde","hugo","noe"],loc:["musee","journal"],
 time:[["3 h → 2 h","On change d'heure."],["9 h","Camille voit le tableau. Sa montre indique 10 h."],["9 h 30","Le transporteur prend le mauvais tableau."],["9 h 45","Mathilde entre par le jardin."],["10 h","Mathilde voit le mur vide."],["13 h 30","Le tableau est de retour."]],
 intro:[
 {fr:"Dimanche 25 octobre, un petit [tableau|tablo] n'est plus dans la salle 3 du musée de Belle-Rive.",tr:"25 Ekim Pazar, Belle-Rive Müzesi'nin 3 numaralı salonundaki küçük bir tablo yerinde yok."},
 {fr:"Le musée ouvre à 14 h. Madame Faure, la directrice, veut comprendre [avant l'ouverture|açılıştan önce].",tr:"Müze 14.00'te açılıyor. Müdür Bayan Faure açılıştan önce ne olduğunu anlamak istiyor."}],
 docs:[
 {id:"camille",kind:"temoin",t:"Camille'in ifadesi",w:"müze görevlisi",n:"Camille Bernard",r:"gardienne du musée",s:[
  {fr:"Dimanche, je suis arrivée très tôt et [j'ai fait le tour|dolaştım] des salles.",tr:"Pazar günü çok erken geldim ve salonları dolaştım."},
  {fr:"À 10 h, j'ai regardé [ma montre|saatime] : le tableau était encore là, dans la salle 3.",tr:"Saat 10'da saatime baktım: tablo hâlâ oradaydı, 3 numaralı salonda."},
  {fr:"[Ensuite|Sonra], j'ai rangé des livres [au sous-sol|bodrumda]. [Là-bas|Orada], on n'entend rien.",tr:"Sonra bodrumda kitapları düzenledim. Orada hiçbir şey duyulmaz."}]},
 {id:"mathilde",kind:"temoin",t:"Mathilde'in ifadesi",w:"restoratör",n:"Mathilde Laurent",r:"restauratrice de tableaux",s:[
  {fr:"Je suis entrée par le jardin à 9 h 45. J'ai vu [l'heure|saat] sur mon téléphone.",tr:"9.45'te bahçeden girdim. Saati telefonumda gördüm."},
  {fr:"À 10 h, [je suis passée|uğradım] dans la salle 3 : [le mur|duvar] était vide.",tr:"Saat 10'da 3 numaralı salona uğradım: duvar boştu."},
  {fr:"J'ai pensé que le tableau était [en réparation|tamirde].",tr:"Tablonun tamirde olduğunu düşündüm."}]},
 {id:"hugo",kind:"temoin",t:"Hugo'nun ifadesi",w:"fotoğrafçı",n:"Hugo Martin",r:"photographe",s:[
  {fr:"Dimanche matin, je prenais des photos devant le musée avec mon téléphone.",tr:"Pazar sabahı müzenin önünde telefonumla fotoğraf çekiyordum."},
  {fr:"À 9 h 30, un homme est sorti du musée avec [un carton plat|yassı bir koli].",tr:"9.30'da müzeden elinde yassı bir koliyle bir adam çıktı."},
  {fr:"Il est monté dans [une camionnette|kamyonet] blanche.",tr:"Beyaz bir kamyonete bindi."}]},
 {id:"journal",kind:"journal",t:"Gazete",w:"cumartesi",n:"Le Petit Belle-Rive",r:"samedi 24 octobre",s:[
  {c:"h",fr:"Cette nuit, [on change d'heure|saatler değişiyor] !",tr:"Bu gece saatler değişiyor!"},
  {fr:"Dans la nuit de samedi à dimanche, à 3 h, il sera 2 h.",tr:"Cumartesiyi pazara bağlayan gece, saat 3 olunca 2 olacak."},
  {fr:"[Vous dormirez|uyuyacaksınız] une heure [de plus|fazla].",tr:"Bir saat fazla uyuyacaksınız."},
  {fr:"Les téléphones changent d'heure [tout seuls|kendiliğinden], mais [n'oubliez pas|unutmayın] vos montres !",tr:"Telefonlar saati kendiliğinden değiştirir ama kol saatlerinizi unutmayın!"},
  {c:"s",fr:"Noé Dubois, [stagiaire|stajyer]",tr:"Noé Dubois, stajyer"}]},
 {id:"sms",kind:"sms",after:2,t:"Mesajlar",w:"Noé ve Camille",s:[
  {sp:"Noé · dimanche, 11 h 05",me:1,fr:"Camille, [tu as changé|değiştirdin mi] l'heure de ta montre cette nuit ?",tr:"Camille, bu gece kol saatinin saatini değiştirdin mi?"},
  {sp:"Camille · 11 h 06",fr:"Ma montre ? Non… Pourquoi ?",tr:"Kol saatim mi? Hayır… Neden?"},
  {sp:"Noé · 11 h 07",me:1,fr:"[Tu n'as pas lu|okumadın mı] mon article ?!",tr:"Yazımı okumadın mı?!"}]},
 {id:"bon",kind:"billet",after:4,t:"Nakliye fişi",w:"kamyonetten",s:[
  {c:"h",fr:"Transports Rapido",tr:"Transports Rapido"},
  {fr:"Dimanche 25 octobre, 9 h 30",tr:"25 Ekim Pazar, 9.30"},
  {fr:"[À prendre|Alınacak] : un petit tableau, salle 3",tr:"Alınacak: küçük bir tablo, salon 3"},
  {fr:"[Destination|Gideceği yer] : [atelier de restauration|restorasyon atölyesi], Tours",tr:"Gideceği yer: restorasyon atölyesi, Tours"}]},
 {id:"note",kind:"mot",after:4,t:"Müdürün notu",w:"cuma",s:[
  {c:"k",fr:"Vendredi, pour les Transports Rapido",tr:"Cuma, Transports Rapido için"},
  {fr:"Dimanche matin, [merci de prendre|lütfen alın] le petit tableau de la salle 8. Il est [abîmé|hasarlı].",tr:"Pazar sabahı lütfen 8 numaralı salondaki küçük tabloyu alın. Hasarlı."},
  {fr:"[Ne touchez pas|Dokunmayın] aux autres tableaux.",tr:"Öteki tablolara dokunmayın."},
  {c:"s",fr:"Madame Faure, directrice",tr:"Bayan Faure, müdür"}]}],
 steps:[
 {t:"mark",stamp:"ÇELİŞKİ",q:"İki ifade birbirini tutmuyor. Aynı saat için farklı şey söyleyen iki satırı işaretle.",pair:["camille.1","mathilde.1"],
  no:{"hugo.1":"Hugo 9.30'dan söz ediyor. Aynı saatten söz eden iki kişi var.","mathilde.0":"Bu satırın saati 9.45. Bir sonraki satıra bak."},
  e:"İkisi de saat 10 diyor. Camille'e göre tablo oradaydı, Mathilde'e göre duvar boştu.",
  h:["Üç ifadedeki saatlere bak: hangisi iki kez geçiyor?","<em>Était encore là</em> = hâlâ oradaydı. <em>Le mur était vide</em> = duvar boştu.","Camille'in ve Mathilde'in « À 10 h » ile başlayan satırlarını işaretle."]},
 {t:"ask",q:"Qui a menti ?",o:"Peut-être personne : une montre n'était pas à l'heure.|Camille, c'est sûr.|Mathilde, c'est sûr.",
  no:{"Camille, c'est sûr.":"O kadar emin olma. Saatini nereden okuduğuna bak, sonra gazeteye.","Mathilde, c'est sûr.":"Mathilde saati telefonundan okumuş. Gazete telefonlar için ne diyor?"},
  e:"Gazeteye göre o gece saatler değişti. Telefon kendiliğinden doğru saate geçer, kol saati geçmez. Noé hemen Camille'e yazdı.",
  h:["Camille ve Mathilde saate nereden bakmış?","<em>Une montre</em> kol saati, <em>un téléphone</em> telefon. <em>À l'heure</em> = saati doğru.","İki ifadeyi gazetenin son cümlesiyle birlikte oku."]},
 {t:"ask",q:"Camille a regardé sa montre. Quelle heure était-il vraiment ?",o:"9 h|10 h|11 h",
  no:{"11 h":"Saatler ileri değil geri alındı: 3 h → 2 h.","10 h":"Kol saati 10'u gösteriyordu, ama saati değiştirmemişti."},
  e:"<em>À 3 h, il sera 2 h</em>: saatler bir saat geri alındı. Değişmeyen saat 10'u gösterirken gerçek saat 9'du.",
  h:["Camille mesajda saatini değiştirmediğini söylüyor.","<em>À 3 h, il sera 2 h</em> = saat 3 iken 2 olacak.","Kol saati bir saat ileride kalmış. 10'dan bir saat çıkar."]},
 {t:"ask",q:"Quand le tableau a-t-il disparu ?",o:"Entre 9 h et 10 h|Entre 10 h et 11 h|Avant 9 h",
  e:"9.00'da tablo yerindeydi (Camille), 10.00'da duvar boştu (Mathilde). Hugo'nun gördüğü adam da tam arada, 9.30'da çıkmış. Kamyoneti bulduk, iki yeni belge geldi.",
  h:["Tabloyu en son gören kim, yokluğunu ilk gören kim?","<em>Encore là</em> = hâlâ orada. <em>Vide</em> = boş.","Camille'in gerçek saati ile Mathilde'in saatinin arası."]},
 {t:"mark",stamp:"ÇELİŞKİ",q:"Müdürün istediği ile nakliyecinin yaptığı aynı değil. Farkı gösteren iki satırı işaretle.",pair:["note.1","bon.2"],
  no:{"note.2":"Bu da önemli ama farkı gösteren satır bir önceki.","bon.3":"Gidilecek yerde bir sorun yok.","bon.1":"Gün doğru: pazar sabahı."},
  e:"Not <em>salle 8</em> diyor, fişte <em>salle 3</em> yazıyor. Biri 8'i 3 okumuş.",
  h:["Notta ve fişte birer salon numarası var.","<em>À prendre</em> = alınacak. <em>Merci de prendre</em> = lütfen alın.","Notun ilk cümlesi ile fişin « À prendre » satırı."]},
 {t:"order",q:"Gerçek saatlere göre sıraya koy.",o:"Camille voit le tableau.|Un homme sort avec un carton.|Mathilde entre par le jardin.|Mathilde voit le mur vide.",
  e:"9.00, 9.30, 9.45, 10.00.",
  h:["Camille'in saatini düzeltmeyi unutma.","<em>Sort</em> = çıkıyor, <em>entre</em> = giriyor.","Camille'in 10'u aslında 9. Ötekilerin saati doğru."]},
 {t:"ask",q:"Peut-on parler d'un vol ?",o:"Non, on a pris le mauvais tableau par erreur.|Oui, l'homme au carton est un voleur.|Oui, et Mathilde l'a aidé.",
  e:"<em>Par erreur</em> = yanlışlıkla. Kimse yalan söylemedi, kimse bir şey çalmadı: bir unutulan saat, bir de yanlış okunan rakam.",
  h:["Adam oraya kimin isteğiyle gelmiş?","<em>Un vol</em> = hırsızlık. <em>Le mauvais tableau</em> = yanlış tablo.","Notu ve nakliye fişini yan yana düşün."]}],
 end:[
 {fr:"Madame Faure [a téléphoné|telefon etti] aux Transports Rapido. À 13 h 30, le petit tableau était de nouveau dans la salle 3.",tr:"Bayan Faure, Transports Rapido'ya telefon etti. 13.30'da küçük tablo yeniden 3 numaralı salondaydı."},
 {fr:"Et Camille a changé l'heure de sa montre.",tr:"Camille de saatini düzeltti."}],
 words:[["une montre","kol saati","Ma montre n'est pas à l'heure.","Saatim doğru değil."],["un mur","duvar","Le mur était vide.","Duvar boştu."],["vide","boş","La salle est vide.","Salon boş."],["un sous-sol","bodrum","Les livres sont au sous-sol.","Kitaplar bodrumda."],["oublier","unutmak","N'oubliez pas vos montres !","Saatlerinizi unutmayın!"],["par erreur","yanlışlıkla","J'ai pris ton sac par erreur.","Çantanı yanlışlıkla aldım."]]}
];
/* satırlara sıra numarası: dokununca açılan çeviri cümleyi buradan bulur */
DOSSIERS.forEach(d=>{d.s=[];[d.intro].concat(d.docs.map(x=>x.s),[d.end]).forEach(a=>a.forEach(x=>{x.i=d.s.length;d.s.push(x);}));});
