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
/* bir fiilin altı kişiyle dört zamanı */
function conj(inf){const v=VERBES[inf],e=v[5]==="e",pr=v[0].split(" "),im="ais ais ait ions iez aient".split(" "),fu="ai as a ons ez ont".split(" "),
  ax=(e?"suis es est sommes êtes sont":"ai as a avons avez ont").split(" "),ag=e?["(e)","(e)","(e)","(e)s","(e)(s)","(e)s"]:["","","","","",""];
  /* manger, commencer: yumuşak harf yalnızca a'dan önce */
  const st=i=>i===3||i===4?v[2].replace(/ge$/,"g").replace(/ç$/,"c"):v[2];
  return PERS.map((p,i)=>[pr[i],ax[i]+" "+v[1]+ag[i],st(i)+im[i],v[3]+fu[i]]);}
const jeOf=(p,f)=>p==="je"&&/^[aeiouhéèêâîôû]/i.test(f)?"j'":p+" ";
