/* Buvard · Bölüm 6 verisi */
/* ===================== CONTENT: Bölüm 6 ===================== */
const CATS6=["Meyve ve sebze","Temel yiyecekler","Miktarlar","Yemek yapmak","Restoranda","Yemeğin tadı"];
const VOCAB6=[
["un légume","sebze","Mange tes légumes d'abord.","Önce sebzelerini ye.",0],
["un fruit","meyve","Ce fruit n'est pas encore mûr.","Bu meyve henüz olgun değil.",0],
["une pomme de terre","patates","On épluche les pommes de terre.","Patatesleri soyuyoruz.",0],
["un oignon","soğan","Les oignons me font pleurer.","Soğan beni ağlatıyor.",0],
["l'ail (m.)","sarımsak","Tu as mis trop d'ail !","Çok sarımsak koymuşsun!",0],
["une courgette","kabak","Ma grand-mère farcit les courgettes.","Büyükannem kabak dolması yapar.",0],
["une aubergine","patlıcan","L'aubergine absorbe l'huile.","Patlıcan yağı çeker.",0],
["un poivron","dolmalık biber","Je préfère les poivrons rouges.","Kırmızı biberi tercih ederim.",0],
["une fraise","çilek","Les fraises d'avril n'ont pas de goût.","Nisan çileğinin tadı olmaz.",0],
["une cerise","kiraz","Il a mangé un kilo de cerises.","Bir kilo kiraz yedi.",0],
["une pêche","şeftali","Cette pêche est pleine de jus.","Bu şeftali çok sulu.",0],

["la farine","un","Il n'y a plus de farine.","Un kalmamış.",1],
["le riz","pirinç, pilav","Rince le riz trois fois.","Pirinci üç kez yıka.",1],
["les pâtes (f.)","makarna","Les pâtes sont trop cuites.","Makarna fazla pişmiş.",1],
["les lentilles (f.)","mercimek","Sa soupe de lentilles est célèbre.","Mercimek çorbası meşhurdur.",1],
["un œuf / des œufs","yumurta","Il faut quatre œufs pour ce gâteau.","Bu kek için dört yumurta gerekiyor.",1],
["le beurre","tereyağı","Sors le beurre du frigo.","Tereyağını buzdolabından çıkar.",1],
["l'huile (f.)","yağ (sıvı)","Fais chauffer l'huile.","Yağı ısıt.",1],
["le sel","tuz","La soupe manque de sel.","Çorbanın tuzu eksik.",1],
["le miel","bal","Ce miel vient de Muğla.","Bu bal Muğla'dan geliyor.",1],
["la viande","et","Je ne mange pas de viande.","Et yemiyorum.",1],
["le poisson","balık (yemek)","Le poisson est frais ce matin.","Balık bu sabah taze.",1],

["une tranche de","bir dilim","Coupe-moi une tranche de pain.","Bana bir dilim ekmek kes.",2],
["un morceau de","bir parça","Il reste un morceau de fromage.","Bir parça peynir kaldı.",2],
["une cuillère de","bir kaşık","Ajoute une cuillère de yaourt.","Bir kaşık yoğurt ekle.",2],
["une douzaine de","bir düzine","On a acheté une douzaine d'huîtres.","Bir düzine istiridye aldık.",2],
["une boîte de","bir kutu","Ouvre une boîte de tomates.","Bir kutu domates aç.",2],
["un peu de","biraz","Je prendrais bien un peu de sauce.","Biraz sos alırdım.",2],
["trop de","çok fazla","Il y a trop de sucre dans ce café.","Bu kahvede çok fazla şeker var.",2],
["assez de","yeterince","Tu as assez de place ?","Yeterince yerin var mı?",2],

["une recette","tarif","C'est la recette de mon père.","Bu, babamın tarifi.",3],
["éplucher","soymak","Je déteste éplucher les carottes.","Havuç soymaktan nefret ederim.",3],
["couper","kesmek","Coupe les tomates en quatre.","Domatesleri dörde böl.",3],
["mélanger","karıştırmak","Mélange doucement avec une fourchette.","Çatalla yavaşça karıştır.",3],
["ajouter","eklemek","Ajoutez le citron à la fin.","Limonu en son ekleyin.",3],
["cuire","pişmek, pişirmek","Laisse cuire vingt minutes.","Yirmi dakika pişmeye bırak.",3],
["un four","fırın","Le gâteau est au four.","Kek fırında.",3],
["une casserole","tencere","La casserole est brûlante.","Tencere çok sıcak.",3],
["les restes (m.)","artan yemek","Demain, on finit les restes.","Yarın artanları bitiriyoruz.",3],
["gaspiller","israf etmek","Chez nous, on ne gaspille rien.","Bizde hiçbir şey israf edilmez.",3],

["une entrée","başlangıç yemeği","Comme entrée, je prends la salade.","Başlangıç olarak salata alıyorum.",4],
["le plat du jour","günün yemeği","Quel est le plat du jour ?","Günün yemeği nedir?",4],
["un dessert","tatlı","Tu partages un dessert avec moi ?","Benimle bir tatlı paylaşır mısın?",4],
["commander","sipariş etmek","Vous avez déjà commandé ?","Sipariş verdiniz mi?",4],
["l'addition (f.)","hesap","L'addition, s'il vous plaît !","Hesap lütfen!",4],
["un pourboire","bahşiş","Il laisse toujours un bon pourboire.","Hep iyi bahşiş bırakır.",4],
["une carafe d'eau","sürahi su","Une carafe d'eau, c'est gratuit.","Bir sürahi su ücretsizdir.",4],
["réserver","rezervasyon yapmak","J'ai réservé une table pour quatre.","Dört kişilik masa ayırttım.",4],

["délicieux / délicieuse","nefis","Ta tarte est délicieuse.","Turtan nefis olmuş.",5],
["salé(e)","tuzlu","Le fromage est un peu salé.","Peynir biraz tuzlu.",5],
["sucré(e)","şekerli, tatlı","Je n'aime pas le thé sucré.","Şekerli çay sevmem.",5],
["épicé(e)","baharatlı, acı","C'est trop épicé pour les enfants.","Çocuklar için fazla acı.",5],
["frais / fraîche","taze; serin","Du pain frais, quelle odeur !","Taze ekmek, ne koku!",5],
["cru(e)","çiğ","Au milieu, le poulet est encore cru.","Tavuğun ortası hâlâ çiğ.",5],
["cuit(e)","pişmiş","Le riz n'est pas assez cuit.","Pirinç yeterince pişmemiş.",5],
["dégoûtant(e)","iğrenç","Ce café froid est dégoûtant.","Bu soğuk kahve iğrenç.",5]
].map(a=>({fr:a[0],tr:a[1],ex:a[2],exTr:a[3],cat:a[4]}));

const GRAMMAR6=[
{id:"neque",tt:"Sadece",title:"ne … que",sub:"Olumsuz gibi görünür ama yalnızca demektir.",
 html:`<p><em>ne … que</em> <b>“sadece, yalnızca”</b> demektir, <em>seulement</em> ile aynı anlam. İçinde <em>ne</em> var ama cümle olumsuz <b>değildir</b>.</p>
 <div class="tw"><table><tr><th>Cümle</th><th>Anlamı</th></tr>
 <tr><td class="fr">Je <b>ne</b> bois <b>pas</b> de thé.</td><td>Çay içmem.</td></tr>
 <tr><td class="fr">Je <b>ne</b> bois <b>que</b> du thé.</td><td>Sadece çay içerim.</td></tr>
 <tr><td class="fr">Je <b>ne</b> bois <b>plus</b> de thé.</td><td>Artık çay içmiyorum.</td></tr></table></div>
 <ul><li><em>ne</em> fiilin önünde, <em>que</em> <b>sınırladığı şeyin</b> hemen önünde: <em>Il <b>ne</b> mange à midi <b>qu'</b>une pomme.</em> Öğlen yediği tek şey elma. <em>Il <b>ne</b> mange une pomme <b>qu'</b>à midi.</em> Elmayı yalnızca öğlen yiyor.</li>
 <li>Artikel <b>değişmez</b>, <em>de</em> olmaz: <em>Elle ne mange que <b>des</b> légumes.</em></li>
 <li>Passé composé: <em>Je n'ai dormi <b>que</b> deux heures.</em> <em>que</em> participe'den sonra gelir.</li></ul>
 <p class="tip"><b>Okuma ipucu:</b> <em>ne</em> gördün diye cümleyi hemen olumsuz sanma. Devamına bak: <em>pas, plus, jamais, rien</em> varsa olumsuz, <em>que</em> varsa “sadece”.</p>`,
 ex:[
 {t:"m",tr:1,q:"« Il ne reste que deux œufs. » ne demek?",o:["Sadece iki yumurta kaldı.","İki yumurta kalmadı.","Artık yumurta yok."],a:0,e:"ne … que = sadece."},
 {t:"m",tr:1,q:"« Elle ne parle que le turc. » ne demek?",o:["Sadece Türkçe konuşuyor.","Türkçe konuşmuyor.","Türkçeyi artık konuşmuyor."],a:0,e:"Konuştuğu tek dil Türkçe."},
 {t:"m",q:"J'ai seulement dix euros. = Je n'ai ___ dix euros.",o:["que","pas","plus"],a:0,e:"seulement = ne … que."},
 {t:"m",q:"Mon chat ne mange que ___ poisson.",o:["du","de","pas de"],a:0,e:"ne … que olumsuz değildir, artikel değişmez: du."},
 {t:"m",q:"Hangisi doğru?",o:["Je n'ai mangé qu'une pomme.","Je n'ai que mangé une pomme.","Je n'ai mangé une que pomme."],a:0,e:"que, sınırladığı şeyin önünde: qu'une pomme."},
 {t:"m",q:"Le magasin est ouvert seulement le matin. =",o:["Il n'est ouvert que le matin.","Il n'est pas ouvert le matin.","Il n'est que le matin ouvert."],a:0,e:"que, le matin'in önüne gelir."},
 {t:"w",q:"Tamamla: On ne sert le déjeuner ___ jusqu'à 14 heures.",a:["que"],e:"Sadece saat 14'e kadar: ne … que."},
 {t:"m",tr:1,q:"« Je n'ai plus que cinq minutes. » ne demek?",o:["Sadece beş dakikam kaldı.","Artık hiç vaktim yok.","Beş dakikadan fazla vaktim var."],a:0,e:"ne … plus que: artık sadece, geriye kalan sadece."}
 ]},
{id:"sup",tt:"En büyük, en iyi",title:"le superlatif",sub:"En ucuz lokanta, şehrin en iyi tatlısı.",
 html:`<p>Bir şeyi bütün gruptan ayırır: <b>en …</b> Karşılaştırmadaki <em>plus / moins</em>'in önüne artikel koyarsın, grubu <em>de</em> ile söylersin.</p>
 <div class="tw"><table><tr><th></th><th>Kalıp</th><th>Örnek</th></tr>
 <tr><td>Sıfat</td><td class="fr">le, la, les + plus / moins + sıfat</td><td class="fr">la rue <b>la plus</b> calme <b>de</b> la ville</td></tr>
 <tr><td>Zarf, fiil</td><td class="fr">le plus / le moins (değişmez)</td><td class="fr">c'est elle qui court <b>le plus</b> vite</td></tr>
 <tr><td>İsim</td><td class="fr">le plus de / le moins de</td><td class="fr">qui a <b>le plus de</b> patience ?</td></tr></table></div>
 <h3>İstisnalar yine aynı ikili</h3>
 <ul><li><em>bon</em> → <em>le meilleur, la meilleure, les meilleur(e)s</em></li>
 <li><em>bien</em> → <em>le mieux</em></li>
 <li><em>mauvais</em> → <em>le pire</em> ya da <em>le plus mauvais</em></li></ul>
 <h3>Sıfatın yeri</h3>
 <ul><li>Önce gelen sıfat: <em><b>le plus petit</b> marché</em> (bir artikel).</li>
 <li>Sonra gelen sıfat: <em><b>le</b> marché <b>le plus</b> cher</em> (artikel iki kez).</li>
 <li>“-deki” Türkçede <em>de</em> ile söylenir: <em>le meilleur <b>du</b> quartier</em> = mahalledeki en iyi.</li></ul>
 <p class="tip"><b>Okuma ipucu:</b> <em>plus</em>'nün önünde artikel var mı? <em>plus cher</em> = daha pahalı, <em><b>le</b> plus cher</em> = en pahalı.</p>`,
 ex:[
 {t:"m",q:"C'est ___ boulangerie du quartier. (bon)",o:["la meilleure","la mieux","la plus bonne"],a:0,e:"bon → meilleur; boulangerie dişil → la meilleure."},
 {t:"m",q:"Le Mont Ararat est la montagne ___ haute de Turquie.",o:["la plus","le plus","plus"],a:0,e:"montagne dişil, sıfat sonda → artikel tekrar: la plus."},
 {t:"m",q:"C'est le plus vieux café ___ la ville.",o:["de","que","dans"],a:0,e:"En üstünlükte grup de ile söylenir."},
 {t:"m",q:"De nous trois, c'est Ayşe qui cuisine ___. (bien)",o:["le mieux","la meilleure","le meilleur"],a:0,e:"Fiili (cuisine) niteliyor → le mieux."},
 {t:"m",tr:1,q:"« le plat le moins cher de la carte » ne demek?",o:["menüdeki en ucuz yemek","menüdeki en pahalı yemek","daha ucuz bir menü"],a:0,e:"le moins cher = en az pahalı = en ucuz."},
 {t:"m",q:"C'est le ___ film de l'année : j'ai dormi ! (mauvais)",o:["pire","mieux","moins"],a:0,e:"mauvais → le pire."},
 {t:"w",q:"Tamamla (−): Janvier est le mois le ___ chaud.",a:["moins"],e:"En az sıcak → le moins chaud."},
 {t:"m",q:"Qui a mangé ___ cerises ?",o:["le plus de","les plus","la plus de"],a:0,e:"İsimle: le plus de + isim, le değişmez."},
 {t:"m",tr:1,q:"« C'est plus cher. » ile « C'est le plus cher. » farkı ne?",o:["daha pahalı / en pahalı","en pahalı / daha pahalı","artık pahalı değil / en pahalı"],a:0,e:"Artikel varsa en, yoksa daha."},
 {t:"w",q:"Tamamla (bon): Ce sont les ___ pêches du marché.",a:["meilleures"],e:"pêches dişil çoğul → les meilleures."}
 ]},
{id:"ment",tt:"Yavaşça, kolayca",title:"les adverbes en -ment",sub:"Bir işin nasıl yapıldığını söylemek: yavaşça, sık sık, gerçekten.",
 html:`<p>Sıfattan zarf yapar, Türkçedeki <b>-ce / -ca</b> gibi: <em>facile</em> (kolay) → <em>facilement</em> (kolayca). Zarf <b>hiç değişmez</b>.</p>
 <div class="tw"><table><tr><th>Sıfat</th><th>Ne yap?</th><th>Örnek</th></tr>
 <tr><td>çoğu</td><td>dişil biçim + ment</td><td class="fr">lent → lente → lente<b>ment</b><br>doux → douce → douce<b>ment</b></td></tr>
 <tr><td>sesliyle biten</td><td>eril + ment</td><td class="fr">vrai → vrai<b>ment</b><br>absolu → absolu<b>ment</b></td></tr>
 <tr><td class="fr">-ent</td><td class="fr">-emment</td><td class="fr">récent → réc<b>emment</b></td></tr>
 <tr><td class="fr">-ant</td><td class="fr">-amment</td><td class="fr">courant → cour<b>amment</b></td></tr></table></div>
 <ul><li><em>-emment</em> ile <em>-amment</em> aynı okunur: [amã].</li>
 <li><b>Kural dışı:</b> <em>bon → bien, mauvais → mal, rapide → vite</em> (ya da <em>rapidement</em>), <em>gentil → gentiment</em>.</li>
 <li><b>Yeri:</b> çekimli fiilden sonra: <em>Il mange lentement.</em> Kısa zarflar passé composé'de araya girer: <em>J'ai <b>bien</b> dormi.</em></li></ul>
 <h3>Tuzak anlamlar</h3>
 <ul><li><em>actuellement</em> = şu anda (“aslında” değil; o <em>en fait</em>)</li>
 <li><em>évidemment</em> = elbette, <em>heureusement</em> = neyse ki, <em>malheureusement</em> = ne yazık ki, <em>seulement</em> = sadece</li></ul>
 <p class="tip"><b>Okuma ipucu:</b> <em>-ment</em>'i kapat, altındaki sıfatı gör: <em>tranquille</em>ment. Ama her <em>-ment</em> zarf değildir: <em>un appartement, un médicament</em> isimdir.</p>`,
 ex:[
 {t:"m",q:"Il parle trop ___, je ne comprends rien.",o:["rapidement","rapide","rapides"],a:0,e:"Fiili (parle) niteliyor → zarf."},
 {t:"m",q:"doux → ___",o:["doucement","douxment","douxement"],a:0,e:"Dişil douce + ment."},
 {t:"m",q:"récent → ___",o:["récemment","récentement","récamment"],a:0,e:"-ent → -emment."},
 {t:"m",q:"C'est une question ___.",o:["facile","facilement","facilment"],a:0,e:"İsmi niteliyor → sıfat."},
 {t:"w",q:"Zarf yap: lent → ___",a:["lentement"],e:"Dişil lente + ment."},
 {t:"w",q:"Zarf yap: vrai → ___",a:["vraiment"],e:"Sesliyle bitiyor → doğrudan + ment."},
 {t:"m",tr:1,q:"« Elle habite actuellement à Lyon. » ne demek?",o:["Şu anda Lyon'da oturuyor.","Aslında Lyon'da oturuyor.","Eskiden Lyon'da oturuyordu."],a:0,e:"actuellement = şu anda."},
 {t:"m",tr:1,q:"« Heureusement, il y avait du pain. » ne demek?",o:["Neyse ki ekmek vardı.","Mutlu mutlu ekmek vardı.","Ne yazık ki ekmek vardı."],a:0,e:"Cümle başında heureusement = neyse ki."},
 {t:"m",q:"J'ai ___ mangé, merci !",o:["bien","bon","bonne"],a:0,e:"bon → zarfı bien; araya girer."},
 {t:"m",q:"Hangisi zarf değildir?",o:["un logement","simplement","calmement"],a:0,e:"Önünde artikel var: un logement = konut, isim."}
 ]}
];

const TEXTS6=[
{id:"frigo",title:"Le frigo de la rue Pasteur",sub:"Haber · israf, ne … que, miktarlar",
 s:[
 {fr:"Rue Pasteur, [entre|arasında] la poste et [le coiffeur|kuaför], il y a un frigo [sur le trottoir|kaldırımda].",tr:"Pasteur Sokağı'nda, postaneyle kuaförün arasında, kaldırımda bir buzdolabı var."},
 {fr:"Il [n'appartient à personne|kimseye ait değil], ou [plutôt|daha doğrusu], il appartient [à tout le monde|herkese].",tr:"Kimseye ait değil ya da daha doğrusu herkese ait."},
 {fr:"La règle [tient|sığıyor] en une phrase, [collée|yapıştırılmış] sur la porte : « [Prenez ce qu'il vous faut|İhtiyacınız olanı alın], laissez ce que vous pouvez. »",tr:"Kural, kapıya yapıştırılmış tek cümleye sığıyor: “İhtiyacınız olanı alın, bırakabildiğinizi bırakın.”"},
 {fr:"[Chaque matin|Her sabah], Samir, [le boulanger|fırıncı], y met le pain [de la veille|bir gün öncesinin].",tr:"Her sabah fırıncı Samir oraya bir gün öncesinin ekmeğini koyuyor.",br:1},
 {fr:"« [Avant|Eskiden], [je jetais|atıyordum] [dix kilos|on kilo] de pain [par semaine|haftada]. Maintenant, [je ne jette que|sadece … atıyorum] [les miettes|kırıntılar]. »",tr:"“Eskiden haftada on kilo ekmek atıyordum. Şimdi sadece kırıntıları atıyorum.”"},
 {fr:"[On y trouve|Orada bulunur] [des yaourts|yoğurt], des [carottes|havuç] [tordues|eğri büğrü], une moitié de [tarte|turta], et parfois [des surprises|sürprizler].",tr:"Orada yoğurt, eğri büğrü havuç, yarım turta ve bazen de sürprizler bulunuyor."},
 {fr:"La semaine dernière, [quelqu'un|biri] a laissé [douze pots|on iki kavanoz] de [confiture de figues|incir reçeli], [sans un mot|tek kelime etmeden].",tr:"Geçen hafta biri tek kelime etmeden on iki kavanoz incir reçeli bırakmış.",br:1},
 {fr:"Il n'y a que trois [interdits|yasak] : pas de viande, pas de poisson, pas d'alcool.",tr:"Sadece üç yasak var: et yok, balık yok, alkol yok."},
 {fr:"Jeanne, 78 ans, [nettoie|temizliyor] le frigo [tous les lundis|her pazartesi]. « On me demande [qui en profite|bundan kim yararlanıyor]. [Je réponds|Cevap veriyorum] : [ceux qui ont faim|acıkanlar]. [Ça suffit|Bu yeter]. »",tr:"78 yaşındaki Jeanne her pazartesi buzdolabını temizliyor. “Bana bundan kimin yararlandığını soruyorlar. Acıkanlar, diyorum. Bu yeter.”",br:1}
 ],
 q:[
 {t:"m",q:"À qui est le frigo ?",o:["À tous les habitants","À Samir","Au coiffeur"],a:0,e:"« il appartient à tout le monde »."},
 {t:"m",q:"Qu'est-ce que Samir jette maintenant ?",o:["Seulement les miettes","Dix kilos de pain","Le pain de la veille"],a:0,e:"« je ne jette que les miettes »: ne … que = sadece."},
 {t:"m",q:"Qu'est-ce qu'on ne peut pas laisser dans le frigo ?",o:["Du poisson","De la confiture","Des yaourts"],a:0,e:"« pas de viande, pas de poisson, pas d'alcool »."},
 {t:"m",q:"Que fait Jeanne le lundi ?",o:["Elle nettoie le frigo","Elle apporte du pain","Elle fait de la confiture"],a:0,e:"« nettoie le frigo tous les lundis »."},
 {t:"m",tr:1,q:"Jeanne'ın cevabı ne demek istiyor?",o:["Kimin aldığını sorgulamıyoruz","Buzdolabı yeterince büyük","Kimse aç değil"],a:0,e:"“Acıkanlar. Bu yeter”: aç olmak yeterli sebep."},
 {t:"m",fix:1,q:"Vrai ou faux ? On sait qui a apporté la confiture de figues.",o:["Vrai","Faux"],a:1,e:"« quelqu'un … sans un mot »: kim olduğu bilinmiyor."}
 ]},
{id:"mamie",title:"La recette impossible",sub:"Diyalog · tarif, miktar, -ment",chat:1,
 s:[
 {sp:"Emre",fr:"Mamie, [je voudrais|istiyorum] faire [ta soupe|çorban] ce soir. [Tu mets combien de|Ne kadar … koyuyorsun] [lentilles|mercimek] ?",tr:"Büyükanne, bu akşam senin çorbanı yapmak istiyorum. Ne kadar mercimek koyuyorsun?"},
 {sp:"Mamie",fr:"[Une bonne quantité|Epeyce].",tr:"Epeyce."},
 {sp:"Emre",fr:"[Deux cents grammes|iki yüz gram] ? Trois cents ?",tr:"İki yüz gram mı? Üç yüz mü?"},
 {sp:"Mamie",fr:"[Je ne pèse pas|Tartmam] les lentilles, Emre, [je les regarde|onlara bakarım]. Quand il y en a [assez|yeterince], [j'arrête|dururum].",tr:"Mercimeği tartmam Emre, bakarım. Yeterince olunca dururum."},
 {sp:"Emre",fr:"D'accord… Et [ensuite|sonra] ?",tr:"Tamam… Peki sonra?"},
 {sp:"Mamie",fr:"Tu [épluches|soyarsın] un oignon et tu le coupes [finement|ince ince]. Tu le fais [dorer|kavurmak (altın renk)] [lentement|yavaşça], [sans le quitter des yeux|gözünü ayırmadan].",tr:"Bir soğan soyar, ince ince doğrarsın. Gözünü ayırmadan yavaşça kavurursun."},
 {sp:"Emre",fr:"[Pendant combien de temps|Ne kadar süre] ?",tr:"Ne kadar süre?"},
 {sp:"Mamie",fr:"[Le temps d'|… sürecek kadar] une chanson. [Une longue|Uzun bir tane].",tr:"Bir şarkı süresince. Uzun bir şarkı."},
 {sp:"Emre",fr:"Mamie…",tr:"Büyükanne…"},
 {sp:"Mamie",fr:"Tu ajoutes les lentilles, l'eau, un peu de [cumin|kimyon], et [tu laisses cuire|pişmeye bırakırsın]. Quand la voisine [demande|sorar] [ce que c'est|ne olduğunu], c'est [prêt|hazır].",tr:"Mercimeği, suyu, biraz kimyonu ekler, pişmeye bırakırsın. Komşu ne olduğunu sorunca hazırdır."},
 {sp:"Emre",fr:"[Je n'ai pas de voisine|Komşum yok], [j'habite|oturuyorum] au dernier étage, seul.",tr:"Komşum yok, en üst katta tek başıma oturuyorum."},
 {sp:"Mamie",fr:"Alors [viens|gel] chez moi, c'est [plus simple|daha basit]. Elle est déjà sur le feu.",tr:"O zaman bana gel, daha kolay. Zaten ocakta."}
 ],
 q:[
 {t:"m",q:"Que veut faire Emre ?",o:["Cuisiner la soupe de sa grand-mère","Inviter sa voisine","Acheter des lentilles"],a:0,e:"« je voudrais faire ta soupe ce soir »."},
 {t:"m",q:"Pourquoi la recette est-elle difficile à suivre ?",o:["Il n'y a pas de quantités précises","Il y a trop d'ingrédients","Mamie a oublié la recette"],a:0,e:"« Je ne pèse pas les lentilles »: her şey göz kararı."},
 {t:"m",q:"Comment faut-il couper l'oignon ?",o:["Finement","En quatre","Rapidement"],a:0,e:"« tu le coupes finement »."},
 {t:"m",tr:1,q:"« Quand la voisine demande ce que c'est, c'est prêt. » ne anlatıyor?",o:["Kokusu yayılınca olmuştur","Komşu tarifi biliyor","Komşuya sormak gerekir"],a:0,e:"Koku komşuya ulaşınca çorba pişmiş demektir."},
 {t:"m",q:"« Quand il y en a assez » : en = ?",o:["des lentilles","des oignons","des grammes"],a:0,e:"en, miktarı konuşulan şeyin yerine geçer: mercimek."},
 {t:"m",tr:1,q:"Büyükanne sonunda ne istiyor?",o:["Emre'nin yemeğe gelmesini","Emre'nin taşınmasını","Tarifi yazmasını"],a:0,e:"« viens chez moi … Elle est déjà sur le feu »."}
 ]},
{id:"critique",title:"Trois avis sur Chez Margot",sub:"Yorumlar · superlatif, restoran",
 s:[
 {fr:"★★★★★ Les [meilleurs|en iyi] [raviolis|mantı] du quartier ! [La pâte|Hamur] est [fine|ince], [la farce|iç harç] est [fondante|ağızda dağılan], et le patron [chante|şarkı söylüyor] en cuisine.",tr:"★★★★★ Mahallenin en iyi mantısı! Hamuru ince, içi ağızda dağılıyor ve patron mutfakta şarkı söylüyor."},
 {fr:"[Réservez|Rezervasyon yapın], il n'y a que huit tables. — Nora",tr:"Rezervasyon yapın, sadece sekiz masa var. — Nora"},
 {fr:"★☆☆☆☆ [Très déçu|Çok hayal kırıklığına uğradım]. [J'ai attendu|bekledim] [quarante|kırk] minutes [une carafe d'eau|bir sürahi su].",tr:"★☆☆☆☆ Çok hayal kırıklığına uğradım. Bir sürahi su için kırk dakika bekledim.",br:1},
 {fr:"[Le serveur|garson] a oublié mon dessert, et [le bruit|gürültü] est [insupportable|dayanılmaz] : quelqu'un [hurlait|avaz avaz bağırıyordu] dans la cuisine !",tr:"Garson tatlımı unuttu, gürültü de dayanılmaz: mutfakta biri avaz avaz bağırıyordu!"},
 {fr:"[Le pire|En kötü] repas de mes vacances. [Seul point positif|Tek olumlu nokta] : l'addition [n'était pas élevée|yüksek değildi]. — Gérard",tr:"Tatilimin en kötü yemeği. Tek olumlu nokta: hesap yüksek değildi. — Gérard"},
 {fr:"★★★★☆ [On mange bien|Yemekler iyi], et [vraiment|gerçekten] pour pas cher.",tr:"★★★★☆ Yemekler iyi ve gerçekten ucuz.",br:1},
 {fr:"Le service est [lent|yavaş], [c'est vrai|doğru], mais Margot fait tout [elle-même|kendisi], avec son mari.",tr:"Servis yavaş, doğru, ama Margot her şeyi kocasıyla birlikte kendisi yapıyor."},
 {fr:"[N'y allez pas|Oraya gitmeyin] si vous êtes [pressé|acelesi olan]. Allez-y si vous avez [une soirée entière|bütün bir akşam] et quelqu'un [à qui parler|konuşacak].",tr:"Aceleniz varsa gitmeyin. Bütün bir akşamınız ve konuşacak biri varsa gidin."},
 {fr:"[Une étoile en moins|Bir yıldız eksik] pour [les chansons|şarkılar] du mari : il ne connaît que deux [airs|ezgi]. — Yanis",tr:"Kocasının şarkıları için bir yıldız eksik: sadece iki ezgi biliyor. — Yanis"}
 ],
 q:[
 {t:"m",q:"Sur quel point Gérard et Yanis sont-ils d'accord ?",o:["Ce n'est pas cher","Le service est rapide","Le dessert est excellent"],a:0,e:"Gérard: « l'addition n'était pas élevée », Yanis: « pour pas cher »."},
 {t:"m",tr:1,q:"Gérard'ın duyduğu “bağıran kişi” aslında kim?",o:["Şarkı söyleyen patron","Kızgın bir müşteri","Garson"],a:0,e:"Nora: « le patron chante en cuisine ». Yanis de kocanın şarkılarından söz ediyor."},
 {t:"m",q:"Pourquoi le service est-il lent, selon Yanis ?",o:["Ils ne sont que deux","Il y a trop de tables","Le serveur est paresseux"],a:0,e:"« Margot fait tout elle-même, avec son mari »."},
 {t:"m",q:"Pourquoi faut-il réserver ?",o:["Le restaurant est petit","Le restaurant est cher","Le restaurant ferme tôt"],a:0,e:"« il n'y a que huit tables »."},
 {t:"m",q:"À qui Yanis déconseille-t-il ce restaurant ?",o:["Aux gens pressés","Aux végétariens","Aux familles"],a:0,e:"« N'y allez pas si vous êtes pressé »."},
 {t:"m",fix:1,q:"Vrai ou faux ? Yanis adore les chansons du mari.",o:["Vrai","Faux"],a:1,e:"Şarkılar yüzünden bir yıldız kırıyor."}
 ]}
];

const TESTPOOL6=[
 {t:"m",k:"neque",tr:1,q:"« Ils ne mangent que le soir. » ne demek?",o:["Sadece akşamları yiyorlar.","Akşamları yemiyorlar.","Artık akşam yemiyorlar.","Akşama kadar yiyorlar."],a:0,e:"que, le soir'ı sınırlıyor: sadece akşam."},
 {t:"m",k:"neque",q:"Je ne prends que ___ eau, merci.",o:["de l'","d'","pas d'","des"],a:0,e:"Olumsuz değil: artikel değişmez → de l'eau."},
 {t:"m",k:"neque",q:"Hangi cümle olumsuz değil?",o:["Il ne lit que des romans.","Il ne lit pas de romans.","Il ne lit plus de romans.","Il ne lit jamais de romans."],a:0,e:"ne … que = sadece roman okuyor."},
 {t:"m",k:"sup",q:"C'est la recette ___ simple du livre.",o:["la plus","le plus","plus","la mieux"],a:0,e:"recette dişil, sıfat sonda → la plus simple."},
 {t:"m",k:"sup",q:"Ce sont les ___ tomates du marché. (bon)",o:["meilleures","mieux","plus bonnes","meilleurs"],a:0,e:"tomates dişil çoğul → meilleures."},
 {t:"m",k:"sup",q:"De toute la famille, c'est mon frère qui mange ___.",o:["le moins","la moins","les moins","moins de"],a:0,e:"Fiille: le moins, değişmez."},
 {t:"m",k:"ment",q:"évident → ___",o:["évidemment","évidentement","évidamment","évidentment"],a:0,e:"-ent → -emment."},
 {t:"m",k:"ment",q:"Elle a répondu ___ à toutes les questions.",o:["poliment","polie","polis","polimment"],a:0,e:"poli sesliyle biter → poliment."},
 {t:"m",k:"ment",tr:1,q:"« Malheureusement, c'est complet. » ne demek?",o:["Ne yazık ki dolu.","Neyse ki dolu.","Elbette dolu.","Sadece bugün dolu."],a:0,e:"malheureusement = ne yazık ki."},
 {t:"m",k:"voc6",q:"À la fin du repas, on demande ___ avant de partir.",o:["l'addition","l'entrée","la recette","la farine"],a:0,e:"l'addition = hesap."},
 {t:"m",k:"voc6",q:"Avant de manger une banane, il faut l'___.",o:["éplucher","ajouter","imprimer","enregistrer"],a:0,e:"éplucher = soymak."},
 {t:"m",k:"voc6",tr:1,q:"« une tranche de jambon » ne demek?",o:["bir dilim jambon","bir kutu jambon","bir kilo jambon","çok fazla jambon"],a:0,e:"une tranche = dilim."}
];
