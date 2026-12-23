/* Buvard · Bölüm 5 verisi */
/* ===================== CONTENT: Bölüm 5 ===================== */
const CATS5=["Vücudun bölümleri","Hastalık ve şikâyetler","Kaza ve yaralanma","Doktorda","Eczanede","Sağlıklı yaşam"];
const VOCAB5=[
["la tête","baş, kafa","J'ai mal à la tête depuis hier.","Dünden beri başım ağrıyor.",0],
["le visage","yüz","Elle a un visage rond.","Yuvarlak bir yüzü var.",0],
["un œil / des yeux","göz / gözler","Ferme les yeux et compte jusqu'à dix.","Gözlerini kapat ve ona kadar say.",0],
["une oreille","kulak","Le chien dresse les oreilles.","Köpek kulaklarını dikiyor.",0],
["la bouche","ağız","Ne parle pas la bouche pleine.","Ağzın doluyken konuşma.",0],
["une dent","diş","Le bébé a sa première dent.","Bebeğin ilk dişi çıktı.",0],
["la gorge","boğaz","Ma gorge me brûle.","Boğazım yanıyor.",0],
["le dos","sırt","Il dort sur le dos.","Sırtüstü uyur.",0],
["le bras","kol","Elle porte son fils dans ses bras.","Oğlunu kucağında taşıyor.",0],
["la main","el","Donne-moi la main.","Elini ver.",0],
["le doigt","parmak","Il compte sur ses doigts.","Parmaklarıyla sayıyor.",0],
["le ventre","karın","J'ai trop mangé, j'ai mal au ventre.","Çok yedim, karnım ağrıyor.",0],
["la jambe","bacak","Ses jambes sont longues.","Bacakları uzun.",0],
["le genou","diz","Je suis tombé sur le genou.","Dizimin üstüne düştüm.",0],
["le pied","ayak","J'ai les pieds froids.","Ayaklarım üşüyor.",0],

["malade","hasta","Toute la classe est malade.","Bütün sınıf hasta.",1],
["avoir mal à","-i ağrımak","J'ai mal aux dents.","Dişim ağrıyor.",1],
["avoir de la fièvre","ateşi olmak","Le petit a de la fièvre.","Ufaklığın ateşi var.",1],
["un rhume","nezle","Ce n'est qu'un rhume.","Sadece nezle.",1],
["la grippe","grip","La grippe dure une semaine.","Grip bir hafta sürer.",1],
["tousser","öksürmek","Il tousse surtout la nuit.","Özellikle geceleri öksürüyor.",1],
["éternuer","hapşırmak","Les chats me font éternuer.","Kediler beni hapşırtıyor.",1],
["fatigué(e)","yorgun","Je suis fatigué ce soir.","Bu akşam yorgunum.",1],
["enceinte","hamile","Ma sœur est enceinte de six mois.","Ablam altı aylık hamile.",1],

["se blesser","yaralanmak","Il s'est blessé au travail.","İşte yaralandı.",2],
["se brûler","yanmak, bir yerini yakmak","Attention, tu vas te brûler !","Dikkat et, bir yerini yakacaksın!",2],
["se couper","bir yerini kesmek","Je me suis coupé avec une feuille.","Kâğıtla elimi kestim.",2],
["se casser la jambe","bacağını kırmak","Elle s'est cassé la jambe au ski.","Kayakta bacağını kırdı.",2],
["tomber","düşmek","Mon père est tombé dans l'escalier.","Babam merdivende düştü.",2],
["saigner","kanamak","Ton nez saigne.","Burnun kanıyor.",2],
["le secours","yardım, imdat","Il a appelé au secours.","İmdat diye bağırdı.",2],

["un médecin","doktor","Le médecin arrive dans dix minutes.","Doktor on dakikaya geliyor.",3],
["un infirmier / une infirmière","hemşire","L'infirmière a été très douce.","Hemşire çok nazikti.",3],
["un cabinet","muayenehane","Le cabinet ouvre à neuf heures.","Muayenehane dokuzda açılıyor.",3],
["les urgences (f.)","acil servis","On a passé la nuit aux urgences.","Geceyi acilde geçirdik.",3],
["une ordonnance","reçete","Il faut une ordonnance pour ce sirop.","Bu şurup için reçete gerekiyor.",3],
["soigner","tedavi etmek","Elle soigne les animaux.","Hayvanları tedavi ediyor.",3],
["guérir","iyileşmek, iyileştirmek","Il a guéri en trois jours.","Üç günde iyileşti.",3],

["une pharmacie","eczane","La pharmacie de garde est loin.","Nöbetçi eczane uzakta.",4],
["un médicament","ilaç","Range les médicaments en haut.","İlaçları yukarıya kaldır.",4],
["un comprimé","tablet, hap","Avale le comprimé avec de l'eau.","Tableti suyla yut.",4],
["un sirop","şurup","Ce sirop a un goût horrible.","Bu şurubun tadı berbat.",4],
["une pommade","merhem","Mets un peu de pommade sur ton genou.","Dizine biraz merhem sür.",4],
["un pansement","yara bandı","Tu as un pansement dans ton sac ?","Çantanda yara bandı var mı?",4],
["une goutte","damla","Trois gouttes dans chaque œil.","Her göze üç damla.",4],

["la santé","sağlık","À ta santé !","Sağlığına!",5],
["le sommeil","uyku","Le sommeil aide la mémoire.","Uyku hafızaya iyi gelir.",5],
["se reposer","dinlenmek","Repose-toi un peu.","Biraz dinlen.",5],
["se détendre","gevşemek, rahatlamak","Elle lit pour se détendre.","Rahatlamak için kitap okur.",5],
["éviter","kaçınmak","J'évite le café après 16 heures.","Saat 16'dan sonra kahveden kaçınırım.",5],
["un conseil","tavsiye","Je n'ai pas suivi son conseil.","Tavsiyesine uymadım.",5],
["interdit(e)","yasak","Les chiens sont interdits ici.","Buraya köpek almak yasak.",5],
["être en forme","formda olmak","Tu es en forme aujourd'hui !","Bugün formundasın!",5]
].map(a=>({fr:a[0],tr:a[1],ex:a[2],exTr:a[3],cat:a[4]}));

const GRAMMAR5=[
{id:"oblig",tt:"Gerek, şart, yasak",title:"il faut, devoir, interdit",sub:"Tabelaları, kuralları ve doktorun söylediklerini anlamak.",
 html:`<p>Tabelalar, yönetmelikler ve doktor kâğıtları bu kalıplarla dolu. Hepsinden sonra <b>mastar</b> gelir.</p>
 <div class="tw"><table><tr><th>Gerekli</th><th>Yasak</th></tr>
 <tr><td class="fr"><b>il faut</b> attendre</td><td class="fr"><b>il ne faut pas</b> attendre</td></tr>
 <tr><td class="fr"><b>vous devez</b> attendre</td><td class="fr"><b>vous ne devez pas</b> attendre</td></tr>
 <tr><td class="fr"><b>il est obligatoire de</b> réserver</td><td class="fr"><b>il est interdit de</b> fumer</td></tr>
 <tr><td class="fr"><b>il est nécessaire de</b> réserver</td><td class="fr"><b>défense de</b> fumer (tabela)</td></tr></table></div>
 <h3>Üç ton, karıştırma</h3>
 <ul><li><b>Yasak:</b> <em>il ne faut pas</em> = yapma. “Gerekmez” demek <b>değil</b>.</li>
 <li><b>Gerekmez:</b> <em>ce n'est pas nécessaire de, vous n'êtes pas obligé(e) de, pas besoin de</em>.</li>
 <li><b>İzin var:</b> <em>on peut, il est permis de, vous avez le droit de</em>.</li>
 <li><b>Tavsiye:</b> <em>il vaut mieux</em> dormir, <em>je te conseille de</em> dormir, <em>tu devrais</em> dormir.</li></ul>
 <p class="tip"><b>Okuma ipucu:</b> <em>obligatoire, interdit, conseillé, facultatif</em> (isteğe bağlı): bir kâğıtta önce bu dört kelimeyi ara. Ne yapman gerektiğinin yarısını onlar söyler.</p>`,
 ex:[
 {t:"m",tr:1,q:"« Il ne faut pas ouvrir cette porte. » ne demek?",o:["Bu kapıyı açma.","Bu kapıyı açmana gerek yok.","Bu kapı açılmıyor."],a:0,e:"il ne faut pas = yasak, yapma."},
 {t:"m",tr:1,q:"« Vous n'êtes pas obligé de répondre. » ne demek?",o:["Cevap vermek zorunda değilsiniz.","Cevap vermeniz yasak.","Cevap vermelisiniz."],a:0,e:"pas obligé = zorunlu değil, serbestsin."},
 {t:"m",q:"Il est interdit ___ courir autour de la piscine.",o:["de","à","pour"],a:0,e:"il est interdit de + mastar."},
 {t:"m",q:"Il faut ___ les mains avant de manger.",o:["se laver","lavez","lavé"],a:0,e:"il faut + mastar."},
 {t:"m",q:"Une carte d'identité est ___ pour entrer : sans carte, on n'entre pas.",o:["obligatoire","facultative","interdite"],a:0,e:"Kartsız giriş yok → zorunlu."},
 {t:"m",q:"Hangisi bir yasak?",o:["Défense d'entrer","Entrée libre","Entrée conseillée"],a:0,e:"défense de = yasak."},
 {t:"w",q:"Tamamla (devoir, présent): Vous ___ éteindre votre téléphone.",a:["devez"],e:"vous devez + mastar."},
 {t:"m",q:"Tu es malade ? Il vaut ___ rester au lit.",o:["mieux","meilleur","bien"],a:0,e:"il vaut mieux = -sa daha iyi olur."},
 {t:"m",q:"Hangisi bir izin?",o:["Vous avez le droit de sortir.","Vous devez sortir.","Défense de sortir."],a:0,e:"avoir le droit de = hakkı olmak, izinli olmak."}
 ]},
{id:"impe",tt:"Emir ve tavsiye",title:"l'impératif",sub:"Yap, yapma, yapalım: tarifler, uyarılar, öneriler.",
 html:`<p>Emir, tavsiye ve tarif bu biçimle verilir. Özne söylenmez: <em>tu, nous, vous</em> çekimini al, özneyi at.</p>
 <div class="tw"><table><tr><th></th><th>regarder</th><th>prendre</th><th>se reposer</th></tr>
 <tr><td>tu</td><td class="fr">regard<b>e</b></td><td class="fr">prends</td><td class="fr">repose-<b>toi</b></td></tr>
 <tr><td>nous</td><td class="fr">regardons</td><td class="fr">prenons</td><td class="fr">reposons-<b>nous</b></td></tr>
 <tr><td>vous</td><td class="fr">regardez</td><td class="fr">prenez</td><td class="fr">reposez-<b>vous</b></td></tr></table></div>
 <ul><li><b>-er</b> fiillerinde <em>tu</em> biçiminin <b>s</b>'si düşer: <em>tu manges → mange !</em> Bir de <em>tu vas → va !</em></li>
 <li><b>Düzensiz üç fiil:</b> <em>être → sois, soyons, soyez</em>; <em>avoir → aie, ayons, ayez</em>; <em>savoir → sache, sachons, sachez</em>.</li></ul>
 <h3>Zamir nereye gider?</h3>
 <ul><li><b>Olumlu:</b> arkaya, çizgiyle: <em>Prends-<b>le</b> ! Regarde-<b>moi</b> ! Lève-<b>toi</b> !</em></li>
 <li><b>Olumsuz:</b> öne döner: <em>Ne <b>le</b> prends pas ! Ne <b>me</b> regarde pas ! Ne <b>te</b> lève pas !</em></li></ul>
 <p class="tip"><b>Okuma ipucu:</b> Cümle özne olmadan fiille başlıyorsa biri sana bir şey yaptırıyor. İlaç kutularında ve tariflerde aynı işi mastar da görür: <em>Agiter avant usage</em> = kullanmadan önce çalkalayın.</p>`,
 ex:[
 {t:"m",q:"___ plus lentement, tu vas être malade ! (manger, tu)",o:["Mange","Manges","Manger"],a:0,e:"-er fiilinde tu biçiminin s'si düşer."},
 {t:"m",q:"___ patient, le médecin arrive. (être, tu)",o:["Sois","Es","Soit"],a:0,e:"être → sois."},
 {t:"m",q:"N'___ pas peur, monsieur. (avoir, vous)",o:["ayez","avez","aurez"],a:0,e:"avoir → ayez."},
 {t:"m",q:"Olumsuzu hangisi? « Lève-toi ! »",o:["Ne te lève pas !","Ne lève-toi pas !","Ne toi lève pas !"],a:0,e:"Olumsuzda zamir öne döner ve toi, te olur."},
 {t:"m",q:"Ce sirop est bon pour toi : ___ !",o:["prends-le","le prends","prends-la"],a:0,e:"Olumlu emirde zamir arkaya; sirop eril → le."},
 {t:"w",q:"Emir yap (tu): aller au lit → ___ au lit !",a:["va"],e:"tu vas → va (s düşer)."},
 {t:"w",q:"Emir yap (vous): se reposer → Reposez-___ !",a:["vous"],e:"Dönüşlü fiil: zamir çizgiyle arkada."},
 {t:"m",q:"On est en retard, ___ ! (se dépêcher, nous)",o:["dépêchons-nous","nous dépêchons","dépêchez-nous"],a:0,e:"nous biçimi + -nous."},
 {t:"m",q:"___ que le cabinet est fermé lundi. (savoir, vous)",o:["Sachez","Savez","Saurez"],a:0,e:"savoir → sachez: bilginize."},
 {t:"m",tr:1,q:"İlaç kutusunda: « Conserver au frais. » ne demek?",o:["Serin yerde saklayın.","Taze tüketin.","Soğuk suyla için."],a:0,e:"Mastar burada emir yerine geçiyor; au frais = serin yerde."}
 ]},
{id:"subj",tt:"Gelmen gerek demek",title:"le subjonctif présent",sub:"Gelmen, yapman, gitmen gerek: il faut que sonrasında fiil değişir.",
 html:`<p>Bir gereklilik ya da istek <b>başka bir kişiye</b> yönelince <em>que</em> ve ardından subjonctif gelir. Türkçede <b>-mesi, -men gerek</b> gibi: <em>Il faut que tu dormes</em> = Uyuman gerek.</p>
 <h3>Ne zaman?</h3>
 <ul><li><em>il faut que, il est important que, il est nécessaire que, il vaut mieux que</em></li>
 <li><em>je veux que, je voudrais que, j'aimerais que</em></li>
 <li>Kişi belli değilse mastar yeter: <em>Il faut dormir.</em> (Uyumak gerek.)</li></ul>
 <h3>Nasıl yapılır?</h3>
 <p>Présent'ın <em>ils</em> çekiminden <em>-ent</em>'i at, <b>-e, -es, -e, -ent</b> ekle. <em>nous</em> ve <em>vous</em> biçimleri imparfait ile aynıdır.</p>
 <div class="tw"><table><tr><th></th><th>finir<br><small>ils finiss-ent</small></th><th>venir<br><small>ils vienn-ent</small></th></tr>
 <tr><td>que je</td><td class="fr">finiss<b>e</b></td><td class="fr">vienn<b>e</b></td></tr>
 <tr><td>que tu</td><td class="fr">finiss<b>es</b></td><td class="fr">vienn<b>es</b></td></tr>
 <tr><td>qu'il / elle</td><td class="fr">finiss<b>e</b></td><td class="fr">vienn<b>e</b></td></tr>
 <tr><td>que nous</td><td class="fr">finiss<b>ions</b></td><td class="fr">ven<b>ions</b></td></tr>
 <tr><td>que vous</td><td class="fr">finiss<b>iez</b></td><td class="fr">ven<b>iez</b></td></tr>
 <tr><td>qu'ils / elles</td><td class="fr">finiss<b>ent</b></td><td class="fr">vienn<b>ent</b></td></tr></table></div>
 <h3>Düzensizler</h3>
 <div class="tw dar"><table><tr><th></th><th>je</th><th>il</th><th>nous</th><th>ils</th></tr>
 <tr><td class="fr">être</td><td class="fr">sois</td><td class="fr">soit</td><td class="fr">soyons</td><td class="fr">soient</td></tr>
 <tr><td class="fr">avoir</td><td class="fr">aie</td><td class="fr">ait</td><td class="fr">ayons</td><td class="fr">aient</td></tr>
 <tr><td class="fr">aller</td><td class="fr">aille</td><td class="fr">aille</td><td class="fr">allions</td><td class="fr">aillent</td></tr>
 <tr><td class="fr">faire</td><td class="fr">fasse</td><td class="fr">fasse</td><td class="fr">fassions</td><td class="fr">fassent</td></tr>
 <tr><td class="fr">pouvoir</td><td class="fr">puisse</td><td class="fr">puisse</td><td class="fr">puissions</td><td class="fr">puissent</td></tr>
 <tr><td class="fr">savoir</td><td class="fr">sache</td><td class="fr">sache</td><td class="fr">sachions</td><td class="fr">sachent</td></tr></table></div>
 <p><em>-er</em> fiillerinde <em>je, tu, il, ils</em> biçimleri présent ile aynıdır: <em>il faut que tu parles</em>.</p>
 <p class="tip"><b>Okuma ipucu:</b> Okurken çekimi ezberden çıkarman gerekmez. <em>aille, fasse, puisse, soit, sache</em>'ı gördüğünde mastarını bul (<em>aller, faire, pouvoir, être, savoir</em>), gerisi <em>il faut que</em>'den belli.</p>`,
 ex:[
 {t:"m",q:"Il faut que tu ___ ce médicament ce soir.",o:["prennes","prends","prendras"],a:0,e:"ils prenn-ent → que tu prennes."},
 {t:"m",q:"Il est important que nous ___ assez.",o:["dormions","dormons","dormirons"],a:0,e:"nous biçimi imparfait gibi: dormions."},
 {t:"m",q:"Je veux qu'il ___ chez le dentiste.",o:["aille","va","ira"],a:0,e:"aller → qu'il aille."},
 {t:"m",q:"Il faut que vous ___ à l'heure.",o:["soyez","êtes","serez"],a:0,e:"être → que vous soyez."},
 {t:"m",q:"Il faut ___ beaucoup d'eau.",o:["boire","que boire","boives"],a:0,e:"Kişi belli değil, que yok → mastar."},
 {t:"w",q:"Il faut que je (faire) ___ des courses.",a:["fasse"],e:"faire → que je fasse."},
 {t:"w",q:"J'aimerais que tu (finir) ___ ta soupe.",a:["finisses"],e:"ils finiss-ent → que tu finisses."},
 {t:"m",q:"Il vaut mieux qu'elle ___ avant la nuit.",o:["parte","part","partira"],a:0,e:"ils part-ent → qu'elle parte."},
 {t:"m",q:"« que je puisse » hangi fiil?",o:["pouvoir","puiser","savoir"],a:0,e:"pouvoir → puisse."},
 {t:"m",q:"« qu'ils sachent » hangi fiil?",o:["savoir","sécher","suivre"],a:0,e:"savoir → sache."},
 {t:"m",tr:1,q:"« Il faut que tu viennes. » ne demek?",o:["Gelmen gerek.","Gelmek gerek.","Gelmemen gerek."],a:0,e:"que tu: gereklilik sana yönelik."},
 {t:"m",q:"Il faut que tu ___ du courage.",o:["aies","as","auras"],a:0,e:"avoir → que tu aies."}
 ]}
];

const TEXTS5=[
{id:"attente",title:"Dans la salle d'attente",sub:"Hikâye · vücut, geçmiş zamanlar",
 s:[
 {fr:"Il y avait six personnes [avant moi|benden önce] dans [la salle d'attente|bekleme odası] du docteur Morin.",tr:"Doktor Morin'in bekleme odasında benden önce altı kişi vardı."},
 {fr:"[En face de|Karşısında] moi, un homme très grand [tenait|tutuyordu] sa main dans [un torchon|mutfak bezi].",tr:"Karşımda çok uzun boylu bir adam elini bir mutfak bezinin içinde tutuyordu."},
 {fr:"« [Je me suis coupé|Elimi kestim] avec [une boîte de sardines|bir kutu sardalya] », [m'a-t-il expliqué|diye açıkladı]. « Et je n'aime même pas les [sardines|sardalya]. »",tr:"“Bir sardalya kutusuyla elimi kestim” diye açıkladı. “Üstelik sardalya sevmem bile.”",br:1},
 {fr:"[À côté de lui|Yanında], une petite fille [toussait|öksürüyordu] [chaque fois que|her … -dığında] sa mère [la regardait|ona bakıyordu].",tr:"Yanında küçük bir kız, annesi ona her baktığında öksürüyordu."},
 {fr:"Quand sa mère [lisait|okuyordu] son magazine, la petite [allait très bien|gayet iyiydi].",tr:"Annesi dergisini okurken ufaklık gayet iyiydi."},
 {fr:"[Je lui ai demandé|Ona sordum] : « [Tu as mal où ?|Neren ağrıyor?] » [Elle a réfléchi|düşündü]. « À l'école », [a-t-elle répondu|diye cevap verdi].",tr:"Ona sordum: “Neren ağrıyor?” Düşündü. “Okulum” diye cevap verdi.",br:1},
 {fr:"Une vieille dame [dormait|uyuyordu]. [Personne n'osait|Kimse cesaret edemiyordu] la [réveiller|uyandırmak], et [son tour|sırası] est passé deux fois.",tr:"Yaşlı bir hanım uyuyordu. Kimse onu uyandırmaya cesaret edemiyordu ve sırası iki kez geçti."},
 {fr:"[Après deux heures|İki saat sonra], le docteur [a enfin appelé|nihayet çağırdı] mon nom. « Alors, [qu'est-ce qui ne va pas ?|neyiniz var?] »",tr:"İki saat sonra doktor nihayet adımı çağırdı. “Evet, neyiniz var?”",br:1},
 {fr:"Mon mal de tête [avait disparu|geçmişti]. [Par contre|Buna karşılık], [j'avais très mal au dos|sırtım çok ağrıyordu] : les chaises, chez le docteur Morin, sont [en bois|ahşap].",tr:"Baş ağrım geçmişti. Buna karşılık sırtım çok ağrıyordu: Doktor Morin'in sandalyeleri ahşap."}
 ],
 q:[
 {t:"m",q:"Comment le grand homme s'est-il blessé ?",o:["En ouvrant une boîte","En coupant du bois","En tombant"],a:0,e:"« Je me suis coupé avec une boîte de sardines »."},
 {t:"m",tr:1,q:"Küçük kız gerçekten hasta mı?",o:["Hayır, okula gitmek istemiyor","Evet, ateşi var","Evet, sırtı ağrıyor"],a:0,e:"Sadece annesi bakınca öksürüyor ve “okulum ağrıyor” diyor."},
 {t:"m",q:"Pourquoi la vieille dame n'a-t-elle pas vu le docteur à son tour ?",o:["Elle dormait","Elle lisait un magazine","Elle est partie"],a:0,e:"« Personne n'osait la réveiller, et son tour est passé deux fois »."},
 {t:"m",q:"Combien de temps le narrateur a-t-il attendu ?",o:["Deux heures","Dix minutes","Six heures"],a:0,e:"« Après deux heures ». Altı, bekleyen kişi sayısı."},
 {t:"m",q:"À la fin, où le narrateur a-t-il mal ?",o:["Au dos","À la tête","À la main"],a:0,e:"Baş ağrısı geçti: « j'avais très mal au dos »."},
 {t:"m",tr:1,q:"Sırtı neden ağrıyor?",o:["Sert sandalyede çok oturdu","Merdivenden düştü","Ağır bir şey taşıdı"],a:0,e:"« les chaises … sont en bois »."}
 ]},
{id:"sommeil",title:"Sept nuits, une règle",sub:"Yazı · tavsiye, emir, subjonctif",
 s:[
 {fr:"[J'avais tout essayé|Her şeyi denemiştim] pour [mieux dormir|daha iyi uyumak] : [les tisanes|bitki çayları], la musique, [compter les moutons|koyun saymak].",tr:"Daha iyi uyumak için her şeyi denemiştim: bitki çayları, müzik, koyun saymak."},
 {fr:"[À la fin|Sonunda], [je connaissais|tanıyordum] les moutons [par leur prénom|adlarıyla].",tr:"Sonunda koyunları adlarıyla tanıyordum."},
 {fr:"Mon amie Ana, qui est [infirmière|hemşire], m'a dit : « [Ne cherche pas|Arama] dix solutions. [Il faut que tu en choisisses|Seçmen gerek] une seule. »",tr:"Hemşire olan arkadaşım Ana bana şöyle dedi: “On çözüm arama. Sadece birini seçmen gerek.”",br:1},
 {fr:"Sa règle est simple : [lève-toi|kalk] [à la même heure|aynı saatte] tous les jours, [même le dimanche|pazar günü bile].",tr:"Kuralı basit: her gün aynı saatte kalk, pazar günü bile."},
 {fr:"Les trois premiers jours [ont été|oldu] [affreux|berbat]. [Je m'endormais|Uyuyakalıyordum] dans le bus, [la bouche ouverte|ağzım açık].",tr:"İlk üç gün berbattı. Otobüste ağzım açık uyuyakalıyordum.",br:1},
 {fr:"Le quatrième soir, [j'ai eu sommeil|uykum geldi] à 22 h 30. Je [n'en croyais pas mes yeux|gözlerime inanamıyordum], qui [se fermaient|kapanıyordu] [d'ailleurs|zaten].",tr:"Dördüncü akşam 22.30'da uykum geldi. Gözlerime inanamıyordum, ki zaten kapanıyorlardı."},
 {fr:"Aujourd'hui, [je dors|uyuyorum] sept heures par nuit. [Est-ce que ça marchera|İşe yarar mı] pour vous ? [Je n'en sais rien|Hiç bilmiyorum], je ne suis pas médecin.",tr:"Bugün gecede yedi saat uyuyorum. Sizde işe yarar mı? Hiç bilmiyorum, doktor değilim.",br:1},
 {fr:"Mais si vos problèmes [durent|sürüyorsa] [plus d'un mois|bir aydan fazla], [il vaut mieux que|-mesi daha iyi olur] vous en [parliez|konuşasınız] à un vrai docteur.",tr:"Ama sorunlarınız bir aydan fazla sürerse gerçek bir doktorla konuşmanız daha iyi olur."},
 {fr:"Et [laissez|bırakın] les moutons [tranquilles|rahat]. Eux aussi, ils ont besoin de dormir.",tr:"Koyunları da rahat bırakın. Onların da uykuya ihtiyacı var."}
 ],
 q:[
 {t:"m",q:"Quelle est la règle d'Ana ?",o:["Se lever à heure fixe","Se coucher à 22 h 30","Boire une tisane"],a:0,e:"« lève-toi à la même heure tous les jours »."},
 {t:"m",q:"Quand la situation a-t-elle changé ?",o:["Le quatrième soir","Le premier jour","Après un mois"],a:0,e:"« Le quatrième soir, j'ai eu sommeil à 22 h 30 »."},
 {t:"m",fix:1,q:"Vrai ou faux ? On peut dormir plus tard le dimanche, selon Ana.",o:["Vrai","Faux"],a:1,e:"« même le dimanche »: pazar günü bile aynı saatte."},
 {t:"m",q:"Que faut-il faire si le problème dure longtemps ?",o:["Voir un médecin","Changer de règle","Compter les moutons"],a:0,e:"« il vaut mieux que vous en parliez à un vrai docteur »."},
 {t:"m",tr:1,q:"« je connaissais les moutons par leur prénom » bize ne anlatıyor?",o:["Çok uzun süre uyuyamadığını","Bir çiftlikte yaşadığını","Koyunları sevmediğini"],a:0,e:"Şaka: o kadar çok saymış ki artık hepsini tanıyor."},
 {t:"m",q:"« que vous en parliez » : c'est le verbe…",o:["parler","partir","parier"],a:0,e:"il vaut mieux que + subjonctif: que vous parliez."}
 ]},
{id:"course",title:"Onze kilomètres, un dimanche",sub:"Mesajlar · yasak, zorunluluk, beden",chat:1,
 s:[
 {sp:"Hakan",fr:"[Ça y est|Oldu], [je me suis inscrit|kaydoldum] à [la course|koşu] de dimanche ! [Onze kilomètres|on bir kilometre].",tr:"Oldu, pazar günkü koşuya kaydoldum! On bir kilometre."},
 {sp:"Manon",fr:"Toi ? [La dernière fois que|En son … -dığında] tu as couru, c'était [pour attraper un bus|otobüse yetişmek için].",tr:"Sen mi? En son koştuğunda otobüse yetişmek içindi."},
 {sp:"Hakan",fr:"Et je l'ai eu ! [Bon|Neyse], j'ai lu [le règlement|yönetmelik]. Il est [obligatoire|zorunlu] d'avoir [un certificat|bir rapor] du médecin.",tr:"Ve yetiştim! Neyse, yönetmeliği okudum. Doktor raporu olması zorunlu."},
 {sp:"Manon",fr:"[C'est normal|Bu normal]. [Tu en as un ?|Sende var mı?]",tr:"Bu normal. Sende var mı?"},
 {sp:"Hakan",fr:"J'ai rendez-vous vendredi. [Il est interdit de|Yasak] courir avec [des écouteurs|kulaklık] et [il faut porter|takmak gerek] son [numéro|numara] [sur la poitrine|göğüste].",tr:"Cuma randevum var. Kulaklıkla koşmak yasak ve numarayı göğse takmak gerek."},
 {sp:"Manon",fr:"Et [les chaussures|ayakkabılar] ? [Ne me dis pas que|Sakın bana … deme] tu vas courir avec les vertes.",tr:"Ya ayakkabılar? Sakın bana yeşillerle koşacağını söyleme."},
 {sp:"Hakan",fr:"Elles sont [neuves|yepyeni] !",tr:"Yepyeniler!"},
 {sp:"Manon",fr:"[Justement|İşte tam da bu yüzden] ! [N'en mets jamais|Asla giyme] de neuves le jour d'une course, [tu vas te blesser|yaralanacaksın] les pieds.",tr:"İşte tam da bu yüzden! Koşu günü asla yeni ayakkabı giyme, ayaklarını yara edersin."},
 {sp:"Hakan",fr:"[Dimanche, 14 h|Pazar, 14.00]. J'ai fini ! [Avant-dernier|Sondan ikinci], mais j'ai fini. [Tu avais raison pour|Konusunda haklıydın] les chaussures.",tr:"Pazar, 14.00. Bitirdim! Sondan ikinci, ama bitirdim. Ayakkabılar konusunda haklıydın."},
 {sp:"Manon",fr:"[Bravo|Tebrikler] ! Et qui est arrivé dernier ?",tr:"Tebrikler! Peki sonuncu kim oldu?"},
 {sp:"Hakan",fr:"[Le médecin qui a signé|İmzalayan doktor] mon certificat.",tr:"Raporumu imzalayan doktor."}
 ],
 q:[
 {t:"m",q:"Que faut-il pour participer à la course ?",o:["Un certificat médical","Des chaussures neuves","Des écouteurs"],a:0,e:"« Il est obligatoire d'avoir un certificat du médecin »."},
 {t:"m",q:"Qu'est-ce qui est interdit pendant la course ?",o:["Les écouteurs","Les numéros","Les chaussures vertes"],a:0,e:"« Il est interdit de courir avec des écouteurs »."},
 {t:"m",q:"Pourquoi Manon n'aime-t-elle pas les chaussures vertes pour dimanche ?",o:["Elles sont neuves","Elles sont trop petites","Elles sont vieilles"],a:0,e:"« Justement ! N'en mets jamais de neuves »: yeni oldukları için."},
 {t:"m",tr:1,q:"« Tu avais raison pour les chaussures » bize ne anlatıyor?",o:["Ayakları yara oldu","Ayakkabıları kaybetti","Ayakkabılar çok rahattı"],a:0,e:"Manon'un uyardığı şey başına gelmiş."},
 {t:"m",q:"Qui est arrivé juste après Hakan ?",o:["Le médecin","Manon","Personne"],a:0,e:"Hakan sondan ikinci, sonuncu ise doktor."},
 {t:"m",fix:1,q:"Vrai ou faux ? Hakan court souvent.",o:["Vrai","Faux"],a:1,e:"En son otobüse yetişmek için koşmuş."}
 ]}
];

const TESTPOOL5=[
 {t:"m",k:"oblig",tr:1,q:"« Il n'est pas nécessaire de réserver. » ne demek?",o:["Rezervasyona gerek yok.","Rezervasyon yasak.","Rezervasyon zorunlu.","Rezervasyon yapılamıyor."],a:0,e:"pas nécessaire = gerekmez; yasak değil."},
 {t:"m",k:"oblig",q:"Le casque est ___ : la police peut vous arrêter si vous n'en portez pas.",o:["obligatoire","facultatif","interdit","inutile"],a:0,e:"Takmayana ceza var → zorunlu."},
 {t:"m",k:"oblig",q:"Défense ___ stationner devant la sortie.",o:["de","à","que","pour"],a:0,e:"défense de + mastar."},
 {t:"m",k:"impe",q:"___-moi la vérité ! (dire, tu)",o:["Dis","Dit","Dites","Disez"],a:0,e:"tu dis → dis-moi. -er olmadığı için s kalır."},
 {t:"m",k:"impe",q:"Ne ___ pas, ce n'est rien. (s'inquiéter, vous)",o:["vous inquiétez","inquiétez-vous","t'inquiète","vous inquiéter"],a:0,e:"Olumsuzda zamir öne: ne vous inquiétez pas."},
 {t:"m",k:"impe",q:"« Asseyez-vous ! » cümlesinin fiili hangisi?",o:["s'asseoir","s'essayer","savoir","s'assurer"],a:0,e:"s'asseoir = oturmak."},
 {t:"m",k:"subj",q:"Il faut que les enfants ___ se reposer.",o:["puissent","peuvent","pourront","pouvaient"],a:0,e:"pouvoir → qu'ils puissent."},
 {t:"m",k:"subj",q:"Je voudrais que vous ___ attention à la marche.",o:["fassiez","faites","ferez","faisiez"],a:0,e:"faire → que vous fassiez."},
 {t:"m",k:"subj",q:"Il est important qu'elle ___ la vérité.",o:["sache","sait","saura","savait"],a:0,e:"savoir → qu'elle sache."},
 {t:"m",k:"voc5",q:"Le médecin écrit le nom des médicaments sur ___.",o:["une ordonnance","un pansement","une pommade","un comprimé"],a:0,e:"une ordonnance = reçete."},
 {t:"m",k:"voc5",q:"J'ai mal ___ ventre et ___ jambes.",o:["au … aux","à la … aux","au … à la","aux … aux"],a:0,e:"le ventre → au; les jambes → aux."},
 {t:"m",k:"voc5",tr:1,q:"« Il a guéri. » ne demek?",o:["İyileşti.","Yaralandı.","Hastalandı.","Kazandı."],a:0,e:"guérir = iyileşmek."}
];
