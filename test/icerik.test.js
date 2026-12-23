/* İçerik denetimi: node test/icerik.test.js
   Dosyaların, haritanın, kişilerin ve Kırmızı Kalem notlarının birbirini tuttuğunu kontrol eder. */
const fs=require("fs"),path=require("path"),vm=require("vm"),R=path.join(__dirname,"..");
const list=[...fs.readFileSync(path.join(R,"index.html"),"utf8").matchAll(/src="(js\/data\/[^"]+)"/g)].map(m=>m[1]);
const code=list.map(f=>fs.readFileSync(path.join(R,f),"utf8")).join("\n");
const D=vm.runInNewContext(code+"\n;({DOSSIERS,PLACES,PEOPLE,NOTES,GAZ,JOURS,TF,SKILLS,MEM,VERBES,TOPICS,UNITS,conj,ALLU,GIRIS,ALLV,OKU,OKS,DISI,verbOf,VERBES2,BANK,DOCS})",{});
let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log("HATA  "+m);}};
const uniq=(a,m)=>ok(new Set(a).size===a.length,m+": tekrar eden kimlik");
const P=new Set(D.PLACES.map(p=>p.id)),K=new Set(D.PEOPLE.map(p=>p.id));
uniq(D.DOSSIERS.map(d=>d.id),"dosya");uniq(D.PLACES.map(p=>p.id),"yer");uniq(D.PEOPLE.map(p=>p.id),"kişi");
D.PEOPLE.forEach(p=>{ok(P.has(p.at),p.id+": yer yok "+p.at);ok(D.DOSSIERS.some(d=>d.who.includes(p.id)),p.id+": hiçbir dosyada geçmiyor");});
/* her yanlış şıkkın kendi nedeni olmalı */
const o0=(s,w)=>s.o.split("|").slice(1).forEach(o=>ok((s.no||{})[o],w+": geri bildirimi olmayan şık "+o));
D.DOSSIERS.forEach(d=>{const t=d.id;
  uniq(d.docs.map(x=>x.id),t+" belge");ok(d.docs.length>=3,t+": en az üç belge");ok(d.words.length>=5,t+": en az beş kelime");ok(new Set(d.steps.map(s=>s.t)).size>=2,t+": tek tür görev");
  d.who.forEach(x=>ok(K.has(x),t+": kişi yok "+x));d.loc.forEach(x=>ok(P.has(x),t+": yer yok "+x));d.topics.forEach(x=>ok(D.TOPICS[x],t+": konu yok "+x));
  [].concat(d.intro,d.end,...d.docs.map(x=>x.s)).forEach(l=>{ok(l.fr&&l.tr,t+": çevirisiz satır "+l.fr);ok((l.fr.match(/\[/g)||[]).length===(l.fr.match(/\[[^|\]]+\|[^\]]+\]/g)||[]).length,t+": bozuk ipucu "+l.fr);ok(!/[ığşİĞŞ]/.test(l.fr.replace(/\|[^\]]+\]/g,"]")),t+": Fransızcada Türkçe harf "+l.fr);});
  const at=k=>{const [a,b]=k.split("."),x=d.docs.find(y=>y.id===a);return x&&x.s[b]?x:null;};
  d.steps.forEach((s,i)=>{const w=t+" görev "+(i+1);ok(s.h&&s.h.length===3,w+": üç ipucu");ok(s.e,w+": açıklama yok");if(s.k)ok(D.TOPICS[s.k],w+": konu yok");
    ok(!s.b||D.SKILLS[s.b],w+": beceri yok "+s.b);ok(s.b||s.k,w+": ne beceri ne konu");
    if(s.t==="ask"){o0(s,w);const o=s.o.split("|");uniq(o,w);ok(o.length>=3,w+": az seçenek");Object.keys(s.no||{}).forEach(k=>ok(o.slice(1).includes(k),w+": geri bildirim seçeneğe uymuyor "+k));}
    if(s.t==="order")uniq(s.o.split("|"),w);
    if(s.t==="mark"){ok(s.pair.length===2,w+": iki satır");s.pair.concat(Object.keys(s.no||{})).forEach(k=>{const x=at(k);ok(x,w+": satır yok "+k);if(x)ok((x.after||0)<=i,w+": belge henüz kapalı "+k);});s.pair.forEach(k=>{const x=at(k);if(x)ok(!/^[hk]$/.test(x.s[k.split(".")[1]].c||""),w+": başlık satırı işaretlenemez "+k);});}
    if(s.t==="map")[s.a,s.from].concat(Object.keys(s.no||{})).forEach(x=>ok(P.has(x),w+": yer yok "+x));
    if(s.t==="show"){ok(s.who.every(x=>d.who.includes(x)),w+": kişi dosyada yok");ok(at(s.a[1])&&s.re.some(q=>q[0]===s.a[0]&&q[1]===s.a[1]),w+": doğru cevabın repliği yok");s.who.forEach(x=>ok(s.re.some(q=>q[0]===x&&!q[1]),w+": genel replik yok "+x));s.re.forEach(q=>{if(q[1]){const x=at(q[1]);ok(x&&(x.after||0)<=i,w+": replik satırı kapalı "+q[1]);}ok(q[2]&&q[3],w+": çevirisiz replik");});}
    if(s.t==="match")uniq(s.a.map(p=>p[1]),w);});
  d.docs.forEach(x=>ok((x.after||0)<d.steps.length,t+": "+x.id+" hiç açılmıyor"));});
D.DOSSIERS.forEach(d=>{ok(d.th>=0&&d.th<=2,d.id+": th yok");const g=D.GAZ.find(x=>x.id===d.id);ok(g,d.id+": gazete haberi yok");if(g){ok(g.s.length>=4&&g.q.length===2&&g.ad.length===2,d.id+": haber eksik");g.s.forEach(l=>ok(l.tr&&!/[ığşİĞŞ]/.test(l.fr.replace(/\|[^\]]+\]/g,"]")),d.id+": haber satırı "+l.fr));}});
/* kararı değiştiren satır, yeni olaylar, tanıdık yüzler */
const tr=/[ığşİĞŞ]/,bare=f=>f.replace(/\|[^\]]+\]/g,"]").replace(/[\[\]]/g,""),gl=f=>(f.match(/\[/g)||[]).length===(f.match(/\[[^|\]]+\|[^\]]+\]/g)||[]).length;
D.DOSSIERS.forEach(d=>{const [a,b]=(d.cl||["",""])[0].split("."),x=d.docs.find(y=>y.id===a);ok(x&&x.s[b]&&d.cl[1],d.id+": kararı değiştiren satır yok");
  const f=D.TF[d.id]||[];ok(f.length===2,d.id+": iki yeni olay olmalı");f.forEach((q,i)=>{const w=d.id+" yeni olay "+(i+1),o=q.o.split("|");ok(D.SKILLS[q.b]||D.TOPICS[q.k],w+": ne beceri ne konu");ok(q.c&&q.ct&&q.q&&q.e,w+": eksik alan");ok(o.length===3&&new Set(o).size===3,w+": üç şık");ok(gl(q.c),w+": bozuk ipucu");[bare(q.c),q.q,...o].forEach(t=>ok(!tr.test(t)&&!/[^\s\d(«][?!;:»]/.test(t),w+": Fransızca yazım "+t));ok(!/<|>/.test(q.e),w+": açıklama düz metin olmalı");});});
D.PEOPLE.forEach(p=>{const ds=D.DOSSIERS.filter(d=>d.who.includes(p.id)).map(d=>d.id),m=Object.keys(D.MEM[p.id]||{});ok(ds.length<2||ds.every(x=>m.includes(x)),p.id+": eksik hatıra");ok(m.every(x=>ds.includes(x)),p.id+": geçmediği dosyanın hatırası");});
D.PLACES.forEach(p=>{const j=D.JOURS[p.id];ok(j&&j.length===4,p.id+": dört günlük olay yok");(j||[]).forEach(([f,t])=>{ok(t&&/[.!?”]$/.test(t)&&/[.!?»]$/.test(f),p.id+": günlük olay noktalaması "+f);ok((f.match(/\[/g)||[]).length===(f.match(/\[[^|\]]+\|[^\]]+\]/g)||[]).length&&/\[/.test(f),p.id+": günlük olay ipucu "+f);ok(!/[ığşİĞŞ]/.test(f.replace(/\|[^\]]+\]/g,"]")),p.id+": günlük olayda Türkçe harf "+f);ok(!/[^\s«(][!?;:»]/.test(f.replace(/\|[^\]]+\]/g,"]").replace(/\]/g,""))||/\d/.test(f),p.id+": noktalama boşluğu "+f);D.PEOPLE.forEach(q=>ok(!f.includes(q.n.split(" ")[0])||(p.id==="journal"&&q.id==="marcel"),p.id+": günlük olay kişiyi ele veriyor "+f));});});
ok(Object.keys(D.JOURS).length===D.PLACES.length,"olmayan yere günlük olay");uniq(Object.values(D.JOURS).flat().map(x=>x[0]),"günlük olay");
D.NOTES.forEach(x=>{const g=[...x.s.map(s=>s[0]).join(" ").matchAll(/\{([^}]+)\}/g)].map(m=>m[1]);ok(g.length===x.e.length,x.id+": hata sayısı "+g.length+" / "+x.e.length);x.e.forEach((e,i)=>{ok(e.o.length===2&&!e.o.includes(e.r)&&!e.o.includes(g[i])&&e.r!==g[i],x.id+": seçenek "+e.r);});});
Object.keys(D.VERBES).forEach(v=>{const c=D.conj(v);ok(c.length===6&&c.flat().every(x=>x&&!/undefined/.test(x)),v+": çekim eksik");});
const sw=fs.readFileSync(path.join(R,"sw.js"),"utf8");[...fs.readFileSync(path.join(R,"index.html"),"utf8").matchAll(/(?:src|href)="((?:js|css|fonts|icons)\/[^"]+)"/g)].forEach(m=>{ok(sw.includes('"'+m[1]+'"'),"çevrimdışı listede yok: "+m[1]);ok(fs.existsSync(path.join(R,m[1])),"dosya yok: "+m[1]);});
const V=+/buvard-v(\d+)/.exec(sw)[1],O=fs.readFileSync(path.join(R,"js/outils.js"),"utf8"),H=fs.readFileSync(path.join(R,"hakkinda.html"),"utf8");ok(O.includes("SURUM={n:"+V+","),"SURUM ile sw.js tutmuyor");ok(H.includes("Sürüm "+V+" ·"),"hakkinda.html sürümü eski");
/* bütün bölümler: ders kartı, alıştırma, kelime, okunuş */
{const frs=D.ALLV.map(v=>v.fr),fr=t=>!/[ığşİĞŞ]/.test(t)&&!/[^\s(«][?!;:»]/.test(t.replace(/\d+ ?h/g,""));
ok(new Set(frs).size===frs.length,"tekrar eden kelime: "+frs.filter((x,i)=>frs.indexOf(x)!==i));
D.ALLV.forEach(v=>{ok(D.OKU[v.fr],"okunuşu yok: "+v.fr);ok(v.tr&&v.cn,"eksik kelime: "+v.fr);if(v.u===0)ok(v.ex&&v.exTr&&fr(v.ex),"Giriş örneği: "+v.fr+" | "+v.ex);const q=D.verbOf(v);if(q){const c=D.conj(q.inf,q.rf);ok(c.length===6&&c.flat().every(x=>x&&!/undefined|null/.test(x)),"çekim: "+v.fr);}});
Object.keys(D.OKU).forEach(k=>{ok(frs.includes(k),"kelimesi olmayan okunuş: "+k);ok(/^[abdefgijklmnoprsşttuüvyzãõöẽ ()/…]+$/.test(D.OKU[k]),"okunuşta yabancı harf: "+k+" → "+D.OKU[k]);});
Object.keys(D.DISI).forEach(k=>ok(frs.includes(k),"kelimesi olmayan sıfat: "+k));
D.OKS.forEach(x=>ok(x.length===5&&new Set(x.slice(1,4)).size===3&&x.every(Boolean),"okunuş sorusu: "+x[0]));
D.ALLU.forEach(u=>{ok(u.vocab.every(v=>v.cat>=0&&v.cat<u.cats.length),u.n+": başlıksız kelime");u.grammar.forEach(l=>{const w="ders "+l.id;ok(l.tt&&l.title&&l.sub&&/[.?]$/.test(l.sub),w+": kart eksik");ok(!/[ığşİĞŞ]/.test(l.title),w+": Fransızca adında Türkçe harf");ok(D.TOPICS[l.id],w+": konu adı yok");ok(l.ad&&l.ad[0]&&l.ad[1],w+": derslerdeki adı yok (DERSADI)");ok(l.ex.length>=8,w+": az alıştırma");
  l.ex.forEach((x,i)=>{const k=w+" "+(i+1);if(x.t==="m"){ok(x.o.length>=2&&new Set(x.o).size===x.o.length&&x.a>=0&&x.a<x.o.length,k+": şıklar "+x.q);}else ok(Array.isArray(x.a)&&x.a.length&&x.a.every(Boolean),k+": cevap yok");ok(x.e,k+": açıklama yok");});});
 u.texts.forEach(t=>{ok(t.s.length>=5&&t.q.length>=2&&t.s.every(s=>s.fr&&s.tr),"metin "+t.id);t.q.forEach(q=>ok(new Set(q.o).size===q.o.length&&q.e&&q.a<q.o.length,"metin sorusu "+t.id+": "+q.q));});
 u.pool.forEach(q=>ok(new Set(q.o).size===q.o.length&&q.e&&(u.n||D.TOPICS[q.k]),"havuz "+u.n+": "+q.q));});
ok(D.GIRIS.texts.every(t=>t.s.every(s=>fr(s.fr.replace(/\|[^\]]*\]/g,"]")))),"Giriş metninde yazım");}
/* soru açıklamaları düz metindir; Türkçe sorular Fransızca sayılmamalı */
{const A=fs.readFileSync(path.join(R,"js/app.js"),"utf8"),TRQ=vm.runInNewContext(/const TRQ=(.*);/.exec(A)[1]),
 all=[].concat(D.BANK,...D.ALLU.map(u=>[].concat(u.pool,...u.grammar.map(l=>l.ex),...u.texts.map(t=>t.q))),...D.DOCS.map(d=>d.q),...D.GAZ.map(g=>g.q));
all.forEach(q=>{ok(!/<\/?[a-z]/i.test(q.q+(q.e||"")+(q.o||[]).join()),"soruda HTML: "+q.q);ok(q.tr||TRQ.test(q.q)||!/(^|[\s(])(yap|ile|kime|cevapla|yaz|kur|hangisi|ne demek|ne diyor|nerede|söyleniyor)([\s).:?]|$)/i.test(q.q),"Türkçe soru Fransızca sayılıyor: "+q.q);ok(q.tr||!/[ığşİĞŞ]/.test((q.o||[]).join()),"Türkçe şık işaretsiz: "+q.q);});}
console.log(n+" kontrol, "+bad+" hata");process.exit(bad?1:0);
