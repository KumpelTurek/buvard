/* Buvard · Belle-Rive'de bugün: her yerin dört küçük olayı var, her gün sıradaki görünür.
   [Fransızca kelime|Türkçesi] noktalı kelimedir. Kimsenin dosyasını ele vermez, haftanın gününe bağlı değildir */
const JOURS={
gare:[
 ["Le train de 8 h 12 a dix minutes de [retard|gecikme]. Un monsieur [court|koşuyor] quand même sur le [quai|peron].","8.12 treni on dakika gecikmeli. Bir bey yine de peronda koşuyor."],
 ["Une dame a oublié son [parapluie|şemsiye] dans le train. Le contrôleur l'a rapporté au [guichet|gişe].","Bir hanım şemsiyesini trende unutmuş. Kondüktör onu gişeye getirdi."],
 ["On vient d'[annoncer|anons etmek] un changement de [voie|peron, hat]. Tout le monde prend l'escalier en même temps.","Az önce peron değişikliği anons edildi. Herkes aynı anda merdivene yöneliyor."],
 ["Deux amis se disent [au revoir|hoşça kal] depuis vingt minutes. Le train, lui, est déjà [parti|gitti].","İki arkadaş yirmi dakikadır vedalaşıyor. Tren ise çoktan gitti."]],
cafe:[
 ["Il pleut. Tout le monde [est rentré|içeri girdi], [sauf|hariç] le chien, qui adore ça.","Yağmur yağıyor. Herkes içeri girdi, bunu çok seven köpek hariç."],
 ["Une étudiante [révise|ders tekrarı yapıyor] avec son troisième café. L'examen est demain.","Bir öğrenci üçüncü kahvesiyle ders tekrarı yapıyor. Sınav yarın."],
 ["Deux vieux amis jouent aux [échecs|satranç] près de la fenêtre. Personne n'a [gagné|kazandı] depuis 1998.","İki eski dost pencerenin yanında satranç oynuyor. 1998'den beri kimse kazanamadı."],
 ["Le serveur a cassé deux [tasses|fincanlar] ce matin. Il dit que ça [porte bonheur|uğur getirir].","Garson bu sabah iki fincan kırdı. Uğur getirdiğini söylüyor."]],
pharmacie:[
 ["Il y a une longue [file|kuyruk] ce matin : tout le monde a un [rhume|nezle].","Bu sabah uzun bir kuyruk var: herkes nezle olmuş."],
 ["La pharmacienne explique : « Un [comprimé|tablet] le matin, mais jamais [à jeun|aç karnına]. »","Eczacı anlatıyor: “Sabah bir tablet, ama asla aç karnına değil.”"],
 ["Cette nuit, c'est la pharmacie [de garde|nöbetçi]. Elle reste ouverte jusqu'au matin.","Bu gece nöbetçi eczane burası. Sabaha kadar açık kalıyor."],
 ["Un petit garçon demande un [pansement|yara bandı] pour son [ours en peluche|pelüş ayı].","Küçük bir çocuk pelüş ayısı için yara bandı istiyor."]],
boulangerie:[
 ["Il n'y a plus de croissants depuis 8 h. Il [reste|kalıyor] des pains au chocolat.","8.00'den beri kruvasan yok. Çikolatalı çörek kaldı."],
 ["Une petite fille achète une baguette. Elle mange le [bout|uç] [avant de|-meden önce] sortir.","Küçük bir kız baget alıyor. Daha dışarı çıkmadan ucunu yiyor."],
 ["Aujourd'hui, on [essaie|deniyor] un gâteau au citron. Vous voulez [goûter|tatmak] ?","Bugün limonlu bir kek deneniyor. Tatmak ister misiniz?"],
 ["« Une baguette [bien cuite|iyi pişmiş], s'il vous plaît. » « [Comme d'habitude|her zamanki gibi], monsieur ! »","“İyi pişmiş bir baget lütfen.” “Her zamanki gibi, beyefendi!”"]],
mairie:[
 ["Un [mariage|nikâh] à 15 h ! Les invités lancent des [pétales|taç yaprakları] devant la porte.","15.00'te nikâh var! Davetliler kapının önünde çiçek yaprakları atıyor."],
 ["Un habitant est venu pour sa carte d'identité. Il avait tous les papiers, [sauf|hariç] la photo.","Bir kasabalı kimlik kartı için geldi. Bütün belgeleri vardı, fotoğrafı hariç."],
 ["Ce soir, la mairie organise une réunion sur les [pistes cyclables|bisiklet yolları]. Tout le monde peut donner son [avis|görüş].","Belediye bu akşam bisiklet yolları hakkında bir toplantı düzenliyor. Herkes görüşünü söyleyebilir."],
 ["On a changé le [drapeau|bayrak] de la mairie. L'[ancien|eskisi] était tout gris.","Belediyenin bayrağı değişti. Eskisi grileşmişti."]],
marche:[
 ["Les jours de marché, le [poissonnier|balıkçı] crie plus fort que tout le monde. On l'entend jusqu'à la gare.","Pazar kurulduğu günlerde balıkçı herkesten çok bağırıyor. Sesi istasyondan duyuluyor."],
 ["Un musicien joue de l'accordéon près de la [fontaine|çeşme]. Un bébé [danse|dans ediyor].","Bir müzisyen çeşmenin yanında akordeon çalıyor. Bir bebek dans ediyor."],
 ["Quelqu'un a perdu un [gant|eldiven] rouge. Il attend sur le [banc|bank].","Biri kırmızı bir eldiven kaybetmiş. Eldiven bankta bekliyor."],
 ["Les pigeons connaissent bien les [horaires|saatler] : ils arrivent toujours après le marché.","Güvercinler saatleri iyi biliyor: hep pazar bittikten sonra geliyorlar."]],
marcel:[
 ["Le [plat du jour|günün yemeği] : soupe à l'oignon, puis poulet aux herbes. Il faut [réserver|yer ayırtmak].","Günün yemeği: soğan çorbası, ardından otlu tavuk. Yer ayırtmak gerekiyor."],
 ["Un client veut la [recette|tarif] de la soupe. « Jamais ! », répond le chef depuis la cuisine.","Bir müşteri çorbanın tarifini istiyor. Şef mutfaktan “Asla!” diye cevap veriyor."],
 ["À la table 4, on [fête|kutluyor] un anniversaire. Toute la salle chante.","4 numaralı masada doğum günü kutlanıyor. Bütün salon şarkı söylüyor."],
 ["« L'[addition|hesap], s'il vous plaît ! » Le client a déjà mis son manteau : son film commence dans dix minutes.","“Hesap lütfen!” Müşteri paltosunu çoktan giymiş: filmi on dakika sonra başlıyor."]],
journal:[
 ["Toute l'équipe cherche un [titre|başlık] depuis une heure. Il y en a déjà douze sur le [tableau|tahta].","Bütün ekip bir saattir başlık arıyor. Tahtada şimdiden on iki tane var."],
 ["L'[imprimante|yazıcı] est [en panne|bozuk]. On écrit la météo à la main.","Yazıcı bozuk. Hava durumu elle yazılıyor."],
 ["Une [lectrice|kadın okur] a téléphoné : dans les [mots croisés|çapraz bulmaca], le 7 horizontal est impossible !","Bir okur aradı: çapraz bulmacada soldan sağa 7 imkânsızmış!"],
 ["Personne ne [répond|cevap veriyor] au téléphone : toute l'équipe est partie déjeuner Chez Marcel.","Telefona kimse bakmıyor: bütün ekip öğle yemeği için Chez Marcel'e gitti."]],
cinema:[
 ["Ce soir, on passe un vieux film [muet|sessiz]. Un pianiste joue dans la salle.","Bu akşam eski bir sessiz film gösteriliyor. Salonda bir piyanist çalıyor."],
 ["La [séance|seans] de 20 h est [complète|dolu]. Il reste trois places à 22 h.","20.00 seansı dolu. 22.00'de üç yer kaldı."],
 ["Quelqu'un [rit|gülüyor] au mauvais moment. Toute la salle [se retourne|dönüp bakıyor].","Biri yanlış yerde gülüyor. Bütün salon dönüp bakıyor."],
 ["Le film est en [version originale|orijinal dil] avec des [sous-titres|altyazılar]. C'est parfait pour apprendre !","Film orijinal dilinde ve altyazılı. Öğrenmek için birebir!"]],
musee:[
 ["Une classe visite le musée. « Ne [touchez|dokunun] pas ! », répète le professeur pour la dixième fois.","Bir sınıf müzeyi geziyor. Öğretmen onuncu kez “Dokunmayın!” diyor."],
 ["Un visiteur regarde le même tableau depuis une demi-heure. [En fait|aslında], il [dort|uyuyor].","Bir ziyaretçi yarım saattir aynı tabloya bakıyor. Aslında uyuyor."],
 ["L'entrée est [gratuite|ücretsiz] pour les étudiants. [Il suffit de|yeterli] montrer sa carte.","Giriş öğrencilere ücretsiz. Kartını göstermen yeterli."],
 ["Dans la salle 2, on vient d'[accrocher|asmak] un [paysage|manzara] de neige. Les visiteurs remettent leur manteau !","2 numaralı salona az önce bir kar manzarası asıldı. Ziyaretçiler paltolarını geri giyiyor!"]],
biblio:[
 ["Un lecteur [rend|geri veriyor] un livre avec deux ans de retard. « Je lis [lentement|yavaş yavaş] », dit-il.","Bir okur bir kitabı iki yıl gecikmeyle geri veriyor. “Yavaş okuyorum” diyor."],
 ["Silence total. On [entend|duyuyor] seulement quelqu'un qui mange une pomme.","Tam sessizlik. Yalnızca elma yiyen birinin sesi duyuluyor."],
 ["Aujourd'hui, une [conteuse|masalcı] lit des histoires aux enfants. Les parents écoutent aussi.","Bugün bir masalcı çocuklara hikâye okuyor. Anne babalar da dinliyor."],
 ["On peut [emprunter|ödünç almak] cinq livres pour trois semaines. Cette dame en a pris cinq… pour ce soir.","Üç haftalığına beş kitap ödünç alınabiliyor. Bu hanım beş tane aldı… bu akşam için."]],
pont:[
 ["Un [pêcheur|olta balıkçısı] attend depuis l'[aube|şafak]. Il n'a rien [attrapé|yakaladı], mais il est content.","Bir balıkçı şafaktan beri bekliyor. Hiçbir şey tutmadı ama memnun."],
 ["Le vent [souffle|esiyor] fort ce matin. Un chapeau vient de [tomber|düşmek] dans la Rive.","Bu sabah rüzgâr sert esiyor. Az önce Rive'e bir şapka düştü."],
 ["Des [amoureux|âşıklar] ont écrit leurs prénoms sur un [cadenas|asma kilit]. La mairie n'est pas d'accord.","Âşıklar adlarını bir asma kilide yazmış. Belediye buna razı değil."],
 ["Au [coucher du soleil|gün batımı], l'eau devient orange. Tout le monde s'arrête deux minutes.","Gün batımında su turuncuya dönüyor. Herkes iki dakika duruyor."]],
parc:[
 ["Un enfant apprend à faire du vélo. Son père court [derrière|arkasında] lui.","Bir çocuk bisiklete binmeyi öğreniyor. Babası arkasından koşuyor."],
 ["Le [jardinier|bahçıvan] a [ramassé|topladı] toutes les feuilles. Dix minutes plus tard, le vent en a apporté d'autres.","Bahçıvan bütün yaprakları topladı. On dakika sonra rüzgâr yenilerini getirdi."],
 ["Un [écureuil|sincap] a volé le biscuit d'un monsieur qui lisait son journal.","Bir sincap, gazetesini okuyan bir beyin bisküvisini çaldı."],
 ["Quatre dames font du yoga sur l'[herbe|çimen]. Un chien [essaie|deniyor] aussi.","Dört hanım çimenlerin üstünde yoga yapıyor. Bir köpek de deniyor."]],
residence:[
 ["L'[ascenseur|asansör] est encore en panne. Les habitants du quatrième font du sport [malgré eux|istemeden].","Asansör yine bozuk. Dördüncü kattakiler istemeden spor yapıyor."],
 ["Ça [sent|kokuyor] la soupe dans l'escalier. Tous les voisins ont faim maintenant.","Merdivenler çorba kokuyor. Şimdi bütün komşular acıktı."],
 ["Quelqu'un apprend la trompette au premier étage. Il joue la même [chanson|şarkı] depuis une semaine.","Birinci katta biri trompet öğreniyor. Bir haftadır aynı şarkıyı çalıyor."],
 ["Un [mot|not] dans l'entrée : « Merci de [fermer|kapatmak] la porte, le chat est très rapide. »","Girişte bir not: “Lütfen kapıyı kapatın, kedi çok hızlı.”"]],
univ:[
 ["Le cours de 9 h est [annulé|iptal]. Les étudiants sont déjà au café.","9.00 dersi iptal. Öğrenciler çoktan kafede."],
 ["Dans l'amphi, un téléphone [sonne|çalıyor]. C'est [celui du|-inki] professeur !","Amfide bir telefon çalıyor. Hocanınkiymiş!"],
 ["Les résultats sont [affichés|asılmış] dans le [couloir|koridor]. Certains regardent, d'autres n'osent pas.","Sonuçlar koridora asılmış. Kimi bakıyor, kimi cesaret edemiyor."],
 ["Une étudiante étrangère demande son [chemin|yol]. Elle parle mieux français qu'hier.","Yabancı bir öğrenci yol soruyor. Fransızcası dünkünden daha iyi."]]
};
