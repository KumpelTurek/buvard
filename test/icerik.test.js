/* İçerik denetimi: node test/icerik.test.js
   Dosyaların, haritanın, kişilerin ve Kırmızı Kalem notlarının birbirini tuttuğunu kontrol eder. */
const fs=require("fs"),path=require("path"),vm=require("vm"),R=path.join(__dirname,"..");
const list=[...fs.readFileSync(path.join(R,"index.html"),"utf8").matchAll(/src="(js\/data\/[^"]+)"/g)].map(m=>m[1]);
const code=list.map(f=>fs.readFileSync(path.join(R,f),"utf8")).join("\n");
const D=vm.runInNewContext(code+"\n;({DOSSIERS,PLACES,PEOPLE,NOTES,VERBES,TOPICS,UNITS,conj})",{});
let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log("HATA  "+m);}};
const uniq=(a,m)=>ok(new Set(a).size===a.length,m+": tekrar eden kimlik");
const P=new Set(D.PLACES.map(p=>p.id)),K=new Set(D.PEOPLE.map(p=>p.id));
uniq(D.DOSSIERS.map(d=>d.id),"dosya");uniq(D.PLACES.map(p=>p.id),"yer");uniq(D.PEOPLE.map(p=>p.id),"kişi");
D.PEOPLE.forEach(p=>{ok(P.has(p.at),p.id+": yer yok "+p.at);ok(D.DOSSIERS.some(d=>d.who.includes(p.id)),p.id+": hiçbir dosyada geçmiyor");});
D.DOSSIERS.forEach(d=>{const t=d.id;
  uniq(d.docs.map(x=>x.id),t+" belge");ok(d.docs.length>=3,t+": en az üç belge");ok(d.words.length>=5,t+": en az beş kelime");ok(new Set(d.steps.map(s=>s.t)).size>=2,t+": tek tür görev");
  d.who.forEach(x=>ok(K.has(x),t+": kişi yok "+x));d.loc.forEach(x=>ok(P.has(x),t+": yer yok "+x));d.topics.forEach(x=>ok(D.TOPICS[x],t+": konu yok "+x));
  [].concat(d.intro,d.end,...d.docs.map(x=>x.s)).forEach(l=>{ok(l.fr&&l.tr,t+": çevirisiz satır "+l.fr);ok((l.fr.match(/\[/g)||[]).length===(l.fr.match(/\[[^|\]]+\|[^\]]+\]/g)||[]).length,t+": bozuk ipucu "+l.fr);ok(!/[ığşİĞŞ]/.test(l.fr.replace(/\|[^\]]+\]/g,"]")),t+": Fransızcada Türkçe harf "+l.fr);});
  const at=k=>{const [a,b]=k.split("."),x=d.docs.find(y=>y.id===a);return x&&x.s[b]?x:null;};
  d.steps.forEach((s,i)=>{const w=t+" görev "+(i+1);ok(s.h&&s.h.length===3,w+": üç ipucu");ok(s.e,w+": açıklama yok");if(s.k)ok(D.TOPICS[s.k],w+": konu yok");
    if(s.t==="ask"){const o=s.o.split("|");uniq(o,w);ok(o.length>=3,w+": az seçenek");Object.keys(s.no||{}).forEach(k=>ok(o.slice(1).includes(k),w+": geri bildirim seçeneğe uymuyor "+k));}
    if(s.t==="order")uniq(s.o.split("|"),w);
    if(s.t==="mark"){ok(s.pair.length===2,w+": iki satır");s.pair.concat(Object.keys(s.no||{})).forEach(k=>{const x=at(k);ok(x,w+": satır yok "+k);if(x)ok((x.after||0)<=i,w+": belge henüz kapalı "+k);});s.pair.forEach(k=>{const x=at(k);if(x)ok(!/^[hk]$/.test(x.s[k.split(".")[1]].c||""),w+": başlık satırı işaretlenemez "+k);});}
    if(s.t==="map")[s.a,s.from].concat(Object.keys(s.no||{})).forEach(x=>ok(P.has(x),w+": yer yok "+x));
    if(s.t==="match")uniq(s.a.map(p=>p[1]),w);});
  d.docs.forEach(x=>ok((x.after||0)<d.steps.length,t+": "+x.id+" hiç açılmıyor"));});
D.NOTES.forEach(x=>{const g=[...x.s.map(s=>s[0]).join(" ").matchAll(/\{([^}]+)\}/g)].map(m=>m[1]);ok(g.length===x.e.length,x.id+": hata sayısı "+g.length+" / "+x.e.length);x.e.forEach((e,i)=>{ok(e.o.length===2&&!e.o.includes(e.r)&&!e.o.includes(g[i])&&e.r!==g[i],x.id+": seçenek "+e.r);});});
Object.keys(D.VERBES).forEach(v=>{const c=D.conj(v);ok(c.length===6&&c.flat().every(x=>x&&!/undefined/.test(x)),v+": çekim eksik");});
const sw=fs.readFileSync(path.join(R,"sw.js"),"utf8");[...fs.readFileSync(path.join(R,"index.html"),"utf8").matchAll(/(?:src|href)="((?:js|css|fonts|icons)\/[^"]+)"/g)].forEach(m=>{ok(sw.includes('"'+m[1]+'"'),"çevrimdışı listede yok: "+m[1]);ok(fs.existsSync(path.join(R,m[1])),"dosya yok: "+m[1]);});
console.log(n+" kontrol, "+bad+" hata");process.exit(bad?1:0);
