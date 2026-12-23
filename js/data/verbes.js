/* Buvard · fiil çekimleri. présent altı kişi | participe passé | imparfait kökü | futur kökü | Türkçesi; e = être ile */
const VERBES={
être:["suis es est sommes êtes sont","été","ét","ser","olmak"],avoir:["ai as a avons avez ont","eu","av","aur","sahip olmak"],
aller:["vais vas va allons allez vont","allé","all","ir","gitmek","e"],faire:["fais fais fait faisons faites font","fait","fais","fer","yapmak"],
prendre:["prends prends prend prenons prenez prennent","pris","pren","prendr","almak, binmek"],venir:["viens viens vient venons venez viennent","venu","ven","viendr","gelmek","e"],
pouvoir:["peux peux peut pouvons pouvez peuvent","pu","pouv","pourr","-ebilmek"],vouloir:["veux veux veut voulons voulez veulent","voulu","voul","voudr","istemek"],
devoir:["dois dois doit devons devez doivent","dû","dev","devr","zorunda olmak"],savoir:["sais sais sait savons savez savent","su","sav","saur","bilmek"],
voir:["vois vois voit voyons voyez voient","vu","voy","verr","görmek"],dire:["dis dis dit disons dites disent","dit","dis","dir","demek, söylemek"],
mettre:["mets mets met mettons mettez mettent","mis","mett","mettr","koymak, giymek"],boire:["bois bois boit buvons buvez boivent","bu","buv","boir","içmek"],
lire:["lis lis lit lisons lisez lisent","lu","lis","lir","okumak"],écrire:["écris écris écrit écrivons écrivez écrivent","écrit","écriv","écrir","yazmak"],
partir:["pars pars part partons partez partent","parti","part","partir","yola çıkmak","e"],sortir:["sors sors sort sortons sortez sortent","sorti","sort","sortir","çıkmak","e"],
dormir:["dors dors dort dormons dormez dorment","dormi","dorm","dormir","uyumak"],finir:["finis finis finit finissons finissez finissent","fini","finiss","finir","bitirmek"],
connaître:["connais connais connaît connaissons connaissez connaissent","connu","connaiss","connaîtr","tanımak"],croire:["crois crois croit croyons croyez croient","cru","croy","croir","inanmak, sanmak"],
vivre:["vis vis vit vivons vivez vivent","vécu","viv","vivr","yaşamak"],recevoir:["reçois reçois reçoit recevons recevez reçoivent","reçu","recev","recevr","almak (mektup, davet)"],
ouvrir:["ouvre ouvres ouvre ouvrons ouvrez ouvrent","ouvert","ouvr","ouvrir","açmak"],tenir:["tiens tiens tient tenons tenez tiennent","tenu","ten","tiendr","tutmak"],
attendre:["attends attends attend attendons attendez attendent","attendu","attend","attendr","beklemek"],perdre:["perds perds perd perdons perdez perdent","perdu","perd","perdr","kaybetmek"],
acheter:["achète achètes achète achetons achetez achètent","acheté","achet","achèter","satın almak"],appeler:["appelle appelles appelle appelons appelez appellent","appelé","appel","appeller","aramak, çağırmak"],
manger:["mange manges mange mangeons mangez mangent","mangé","mange","manger","yemek"],commencer:["commence commences commence commençons commencez commencent","commencé","commenç","commencer","başlamak"],
parler:["parle parles parle parlons parlez parlent","parlé","parl","parler","konuşmak"],arriver:["arrive arrives arrive arrivons arrivez arrivent","arrivé","arriv","arriver","varmak, gelmek","e"]
};
const PERS=["je","tu","il / elle","nous","vous","ils / elles"];
/* kelime kartlarındaki öteki düzensiz fiiller: listede görünmez, karttan açılır */
const VERBES2={
naître:["nais nais naît naissons naissez naissent","né","naiss","naîtr","doğmak","e"],mourir:["meurs meurs meurt mourons mourez meurent","mort","mour","mourr","ölmek","e"],
devenir:["deviens deviens devient devenons devenez deviennent","devenu","deven","deviendr","olmak, haline gelmek","e"],souvenir:["souviens souviens souvient souvenons souvenez souviennent","souvenu","souven","souviendr","hatırlamak"],
sentir:["sens sens sent sentons sentez sentent","senti","sent","sentir","koklamak, hissetmek"],entendre:["entends entends entend entendons entendez entendent","entendu","entend","entendr","duymak"],
détendre:["détends détends détend détendons détendez détendent","détendu","détend","détendr","rahatlamak"],éteindre:["éteins éteins éteint éteignons éteignez éteignent","éteint","éteign","éteindr","söndürmek"],
envoyer:["envoie envoies envoie envoyons envoyez envoient","envoyé","envoy","enverr","göndermek"],disparaître:["disparais disparais disparaît disparaissons disparaissez disparaissent","disparu","disparaiss","disparaîtr","kaybolmak"],
apparaître:["apparais apparais apparaît apparaissons apparaissez apparaissent","apparu","apparaiss","apparaîtr","ortaya çıkmak","e"],promettre:["promets promets promet promettons promettez promettent","promis","promett","promettr","söz vermek"],
comprendre:["comprends comprends comprend comprenons comprenez comprennent","compris","compren","comprendr","anlamak"],
cuire:["cuis cuis cuit cuisons cuisez cuisent","cuit","cuis","cuir","pişirmek"]};
const VETRE=new Set(["tomber","rester","entrer","rentrer","monter","retourner"]);
/* düzenli fiil kuraldan çıkar: -er (yazım değişiklikleriyle) ve finir gibi -ir */
function regVerb(v){
  const b=v.slice(0,-2);if(/ir$/.test(v))return ["is is it issons issez issent".split(" ").map(x=>b+x).join(" "),b+"i",b+"iss",v,""];
  if(!/er$/.test(v))return null;
  let s=b,n=b,fu=v;
  if(/g$/.test(b))n=b+"e";else if(/c$/.test(b))n=b.slice(0,-1)+"ç";
  if(/[ou]y$/.test(b)){s=b.slice(0,-1)+"i";fu=s+"er";}
  else if(/(?:appel|jet)$/.test(b)){s=b+b.slice(-1);fu=s+"er";}
  else if(/e[^aeiouyé]$/.test(b)){s=b.replace(/e(.)$/,"è$1");fu=s+"er";}
  else if(/é[^aeiouy]{1,2}$/.test(b))s=b.replace(/é([^aeiouy]{1,2})$/,"è$1");
  return [[s+"e",s+"es",s+"e",n+"ons",b+"ez",s+"ent"].join(" "),b+"é",n,fu,""].concat(VETRE.has(v)?["e"]:[]);}
const verbRec=v=>VERBES[v]||VERBES2[v]||regVerb(v);
/* karttaki fiil: “s'installer” → installer, dönüşlü. Türkçesi -mek, -mak ile bitmeyen kelime fiil değildir */
function verbOf(c){const m=/^(se |s')?([a-zàâçéèêëîïôûœ]+)(?= |$)/.exec(c.fr.replace(/\s*\([^)]*\)/g,"").trim());
  if(!m||!/m[ae]k(?:$|[ ,;(])/.test(c.tr)||/ la jambe$/.test(c.fr)||(!VERBES[m[2]]&&!VERBES2[m[2]]&&!/(?:er|ir)$/.test(m[2])))return null;return {inf:m[2],rf:!!m[1]};}
/* bir fiilin altı kişiyle dört zamanı; rf: se ile kullanılan fiil */
const REFL=["me","te","se","nous","vous","se"],refl=(i,f)=>(i===3||i===4||!/^[aeiouhéèêâîôûœ]/i.test(f)?REFL[i]+" ":REFL[i][0]+"'")+f;
function conj(inf,rf){const v=verbRec(inf),e=rf||v[5]==="e",pr=v[0].split(" "),im="ais ais ait ions iez aient".split(" "),fu="ai as a ons ez ont".split(" "),
  ax=(e?"suis es est sommes êtes sont":"ai as a avons avez ont").split(" "),ag=e&&!(rf&&inf==="rappeler")?["(e)","(e)","(e)","(e)s","(e)(s)","(e)s"]:["","","","","",""];
  /* manger, commencer: yumuşak harf yalnızca a'dan önce */
  const st=i=>i===3||i===4?v[2].replace(/ge$/,"g").replace(/ç$/,"c"):v[2],r=rf?refl:(i,f)=>f;
  return PERS.map((p,i)=>[r(i,pr[i]),r(i,ax[i]+" "+v[1]+ag[i]),r(i,st(i)+im[i]),r(i,v[3]+fu[i])]);}
/* çekim eki: şimdiki zamanda ortak kökten sonrası, ötekilerde kişinin eki */
function endOf(forms,j){if(j===1)return null;if(j===0){let k=0;const a=forms[0];while(k<a.length&&forms.every(f=>f[k]===a[k]))k++;return k>1?forms.map(f=>f.length-k):null;}
  return (j===2?"ais ais ait ions iez aient":"ai as a ons ez ont").split(" ").map(x=>x.length);}
const jeOf=(p,f)=>p==="je"&&/^[aeiouhéèêâîôû]/i.test(f)?"j'":p+" ";
/* kartı olmayan ama aramada çıkması gereken günlük dönüşlü fiiller */
const DONUSLU=[["lever","(yataktan) kalkmak"],["coucher","yatmak, uyumaya gitmek"],["réveiller","uyanmak"],["laver","yıkanmak"],["habiller","giyinmek"],["promener","gezinmek, yürüyüş yapmak"],["dépêcher","acele etmek"],["appeler","adı … olmak"]];
