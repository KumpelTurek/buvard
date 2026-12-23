/* Davranış denetimi: node test/davranis.test.js
   Uygulamayı sahte bir sayfa ve sahte saatle çalıştırır: kayıt, yedek, tekrar takvimi, gazete, arama, sınav üretimi.
   Rastgelelik sabit tohumludur, aynı komut hep aynı sonucu verir. Gerçek tarayıcı davranışının yerine geçmez. */
const fs=require("fs"),path=require("path"),vm=require("vm"),R=path.join(__dirname,".."),rd=f=>fs.readFileSync(path.join(R,f),"utf8");
let n=0,bad=0;const ok=(c,m,x)=>{n++;if(!c){bad++;console.log("HATA  "+m+(x===undefined?"":"  "+JSON.stringify(x)));}};
class El{constructor(){Object.assign(this,{style:{setProperty(){}},dataset:{},children:[],scrollTop:0,isConnected:false,textContent:"",classList:{add(){},remove(){},toggle(){},contains:()=>false}});}
  get parentElement(){return this._p||(this._p=new El());}get firstChild(){return this.children[0]||null;}get lastChild(){return this.children[this.children.length-1]||new El();}
  set innerHTML(x){this._h=x;this.children=[];}get innerHTML(){return this._h||"";}
  append(...a){this.children.push(...a);}appendChild(e){this.children.push(e);return e;}prepend(e){this.children.unshift(e);}insertBefore(e){this.children.push(e);return e;}
  insertAdjacentHTML(p,x){this._h=(this._h||"")+x;}querySelector(){return new El();}querySelectorAll(){return [];}getElementsByTagName(){return [];}getAttribute(){return null;}hasAttribute(){return false;}
  setAttribute(){}removeAttribute(){}toggleAttribute(){}addEventListener(){}dispatchEvent(){}remove(){}after(){}before(){}replaceWith(){}focus(){}blur(){}scrollIntoView(){}contains(){return false;}matches(){return false;}closest(){return null;}
  getBoundingClientRect(){return {top:0,bottom:700,left:0,right:400,width:400,height:700};}animate(){return {};}
  all(f,o=[]){this.children.forEach(e=>{if(e&&e.all){if(f(e))o.push(e);e.all(f,o);}});return o;}}
const FILES=[...rd("index.html").matchAll(/src="(js\/[^"]+)"/g)].map(m=>m[1]).filter(f=>!/pwa/.test(f));
/* her çağrı temiz bir sayfadır; disk = tarayıcı kaydı, reddet = yazılamayan anahtarlar */
function ac(disk){
  const el={},doc=new El(),st=disk||new Map(),T={off:0};doc.body=new El();doc.documentElement=new El();doc.getElementById=i=>el[i]||(el[i]=new El());doc.createElement=()=>new El();doc.hasFocus=()=>false;doc.visibilityState="visible";
  const RD=Date;class D extends RD{constructor(...a){if(a.length)super(...a);else super(RD.now()+T.off);}static now(){return RD.now()+T.off;}}
  let seed=20261223;const M=Object.create(Math);Object.getOwnPropertyNames(Math).forEach(k=>{M[k]=Math[k];});M.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const ls={reddet:null,getItem:k=>st.has(k)?st.get(k):null,setItem(k,v){if(ls.reddet&&ls.reddet(k,v))throw new Error("yer yok");st.set(k,String(v));},removeItem:k=>{st.delete(k);}};
  const w=new El(),c=vm.createContext({window:w,document:doc,localStorage:ls,Date:D,Math:M,location:{_h:"",get hash(){return this._h;},set hash(v){this._h=v&&v[0]!=="#"?"#"+v:v;}},matchMedia:()=>({matches:false,addEventListener(){}}),requestAnimationFrame(){},setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},MutationObserver:class{observe(){}},Event:class{},navigator:{},console});
  w.matchMedia=c.matchMedia;FILES.forEach(f=>vm.runInContext(rd(f),c,{filename:f}));
  return {run:s=>vm.runInContext(s,c),st,ls,gun:d=>{T.off=d*864e5;}};}
const J=x=>JSON.parse(JSON.stringify(x));

/* 1) yedek yükleme: B açık, depoda eski A kopyası var, C yükleniyor; kopya, prova ve ana kayıt yazımı sırayla reddedilir */
{const hazir=()=>{const p=ac();p.run(`S.lv=1;S.cards.eskiB={box:3,due:9};S.unit=2;save();buildExam();E.ans[0]=1;saveExam();DRAFT["x"]="yarım";localStorage.setItem(KEY+"-onceki",JSON.stringify({t:Date.now(),b:JSON.stringify({cards:{A:{box:1,due:1}}})}));
    globalThis.C=()=>{const o=clean({cards:{C:{box:1,due:1}}}),x=JSON.parse(JSON.stringify(examPack()));x.id=77;return bkLoad(o,x);}`+"");return p;};
  [["kopya",(k,v)=>/onceki/.test(k)&&/eskiB/.test(v)],["prova",(k,v)=>k==="buvard-exam"&&/"id":77/.test(v)],["ana kayıt",(k,v)=>k==="buvard-v1"&&/"C"/.test(v)]].forEach(([ad,f])=>{const p=hazir();p.ls.reddet=f;const m=p.run("C()");p.ls.reddet=null;
    ok(m,"yazılamayan "+ad+": hata söylenmeli");ok(p.run("!!S.cards.eskiB&&!S.cards.C&&E&&E.ans[0]===1"),ad+" yazılamadı: bellekte önceki ilerleme durmalı");ok(/\\"A\\"/.test(p.st.get("buvard-v1-onceki")),ad+" yazılamadı: eski kopya yerinde kalmalı");
    const y=ac(p.st);ok(y.run("!!S.cards.eskiB&&!S.cards.C&&!!E&&E.ans[0]===1&&E.id!==77"),ad+" yazılamadı: yeniden açılışta önceki ilerleme ve yarım prova");});
  const p=hazir();ok(p.run("C()")==="","yedek yüklenmeli");ok(p.run("!!S.cards.C&&!S.cards.eskiB&&E.id===77&&!Object.keys(DRAFT).length"),"yüklenen profil temiz açılmalı, eski taslak sızmamalı");
  ok(p.run("bkUndo()&&!!S.cards.eskiB&&!S.cards.C&&!S.cards.A&&E.ans[0]===1&&DRAFT.x==='yarım'&&!bkPrev()"),"Geri al yalnızca bir önceki profile dönmeli");
  /* yazma ortasında kapanan sayfa */
  const q=hazir();q.ls.reddet=(k,v)=>k==="buvard-v1"&&/"C"/.test(v)&&(()=>{q.kes=new Map(q.st);return true;})();q.run("C()");const z=ac(q.kes);ok(z.run("!!S.cards.eskiB&&!!E&&E.ans[0]===1&&!localStorage.getItem(KEY+'-onceki')"),"yarıda kesilen yükleme açılışta önceki profile dönmeli");}

/* 2) yayımlanmış her soru anahtarı ya hâlâ var ya da güncel soruya bağlı */
{const p=ac(),L=JSON.parse(rd("test/soru-anahtarlari.json")),E=p.run("ESKI");L.forEach(k=>ok(p.run("k=>!!qLive(ESKI[k]||k)")(k),"yayımlanmış sorunun karşılığı yok, bank2.js içindeki ESKI listesine ekle: "+k));
  Object.keys(E).forEach(k=>ok(L.includes(k)&&!E[E[k]],"ESKI satırı: "+k));
  const now=J(p.run("[...(qLive(''),QIX.keys())]"));now.forEach(k=>ok(L.includes(k),"yeni soru test/soru-anahtarlari.json dosyasına yazılmamış: "+k));
  const s=J(p.run(`(()=>{Object.keys(ESKI).forEach((k,i)=>{S.weak[k]={r:k.split("\\t")[1],o:[k.split("\\t")[1],"x"],t:"m",e:"",k:"neg",...(i%2?{b:2,d:today()+1}:{})};});S.weak["silinmiş\\tx"]={r:"x",o:["x","y"],t:"m",k:"neg"};
    const a=clean(JSON.parse(backup())),b=clean(JSON.parse(JSON.stringify(a))),ayni=JSON.stringify(a.weak)===JSON.stringify(b.weak);S=a;const q=weakQs(),kalan=Object.keys(S.weak).filter(k=>ESKI[k]).length,plan=q.filter(x=>x.b===2).length;q.forEach(x=>{if(!x.b&&x.q!=="silinmiş")weakOk(qKey(x));});
    return {kalan,ayni,n:q.length,plan,son:Object.keys(S.weak).length,guncel:q.some(x=>x.q==="Le concert a duré ___ trois heures."&&x.o.length===3)};})()`));
  ok(s.kalan===0&&s.ayni&&s.n===13&&s.plan===6&&s.son===7&&s.guncel,"eski yanlışların geçişi",s);}

/* 3) gazete: sanal günler */
{const p=ac(),G=s=>J(p.run(s));p.run(`S.lv=1;globalThis.bitir=id=>{const d=DOSSIERS.find(x=>x.id===id),t=today();S.dos[id]=Object.assign(dosNew(),{v:d.v||1,st:d.steps.length,done:t,first:{ok:1,h:0,sol:0,d:t,n:d.steps.length}});};globalThis.oku=id=>{S.gaz[id]={s:2,n:2};};globalThis.cevap=(id,n)=>{const r=S.tf[id]||(S.tf[id]=[]);r[n]={d:today(),ok:1};};globalThis.g=id=>GAZ.find(x=>x.id===id);globalThis.dur=id=>[gazState(g(id)),tfNext(g(id))];bitir("cle");oku("cle");bitir("sacs");oku("sacs");`);
  const g0=p.run("today()");ok(G("dur('cle')")[1]===-1,"ilk gün olay yok",G("dur('cle')"));
  p.gun(1);ok(G("dur('cle')").join()==="olay,0","ertesi gün ilk olay hazır",G("dur('cle')"));ok(G("dosDaily()").slice(0,3).join().startsWith("gaz,0,Dünkü"),"günün önerisi yeni olay");ok(G("plan().some(x=>x.t.startsWith('Dünkü vakayla'))"),"plan satırı");ok(G("gazDue().length")===2,"iki dosya da bekliyor");
  p.run("cevap('cle',0)");ok(G("dur('cle')").join()==="read,-1"&&G("gazEv(g('cle')).d")===g0+7,"ikinci olay yedinci gün");ok(G("dosDaily()")[1]===1,"sıradaki bekleyen dosya");
  p.gun(2);ok(G("dur('sacs')").join()==="olay,0","kaçırılan olay kaybolmaz");p.gun(6);ok(G("dur('cle')")[1]===-1,"altıncı gün erken");
  p.gun(7);ok(G("dur('cle')").join()==="week,1","yedinci gün");ok(G("dur('sacs')").join()==="olay,0","yedi gün gelmeyenin ilk olayı durur");p.run("cevap('sacs',0)");ok(G("dur('sacs')")[1]===-1,"aynı gün iki olay yok");
  p.gun(8);ok(G("dur('sacs')").join()==="week,1","geciken ikinci olay ertesi gün");p.run("cevap('cle',1);cevap('sacs',1)");ok(G("gazDue().length")===0&&G("gazEv(g('cle'))")===null,"iki olay da bitti");
  p.run("save()");const y=ac(p.st);ok(y.run("(S.tf.cle||[]).length")===2,"kayıttan dönüş");}

/* 4) tekrar takvimi 0, 2, 7; gecikme, yanlış, eski kayıt; üç güven seçeneği */
{const p=ac(),q="{t:'m',k:'neg',q:'Soru ___',o:['a','b','c'],a:0}";p.run(`globalThis.Q=${q};globalThis.K=qKey(Q);S.weak[K]={r:"a",o:Q.o,t:"m",k:"neg"};markBlind([Q],1);globalThis.W=()=>S.weak[K]`);const t0=p.run("today()"),d=()=>p.run("W()?[W().b,W().d-"+t0+"]:0");
  p.run("weakOk(K)");ok(d().join()==="2,2","ilk doğru: iki gün sonra",d());p.run("weakOk(K)");ok(d().join()==="2,2","aynı gün ikinci basamak yok");p.gun(2);p.run("weakOk(K)");ok(d().join()==="3,7","sonra yedinci gün",d());p.gun(7);p.run("weakOk(K)");ok(d()===0,"üçüncü doğruyla çıkar");
  p.run(`S.weak[K]={r:"a",o:Q.o,t:"m",b:2,d:${t0}+2,f:${t0}}`);p.gun(10);p.run("weakOk(K)");ok(d().join()==="3,11","geciken tekrar ertesi günden önce gelmez",d());
  p.run(`S.weak[K]={r:"a",o:Q.o,t:"m",b:3,d:${t0}+30}`);p.run("weakOk(K)");ok(d().join()==="3,30","eski plan öne çekilmez",d());
  const cs=(o,u,cf)=>J(p.run(`(()=>{const r=confSplit([Q,Q,Q],${JSON.stringify(o)},${JSON.stringify(u)},${cf});return [r.used,r.blind.length,r.shaky.length]})()`));
  ok(cs([false,false,null],{0:3},true).join()==="true,1,0","yalnızca açık Eminim ve yanlış",cs([false,false,null],{0:3},true));ok(cs([false,true,null],{0:1,1:2},true).join()==="true,0,1","kararsız");ok(cs([false,false,null],{0:1},false).join()==="true,1,0","işaretsiz yanlış, boş hariç");ok(cs([false,false,null],{},false).join()==="false,0,0","hiç kullanılmadıysa ayrım yok");
  p.run("S.weak={};S.weak[K]={r:'a',o:Q.o,t:'m'};markBlind([Q],0)");ok(p.run("!W().c&&W().b===1"),"işaretsiz öneri Eminim sayılmaz");
  /* cümle kurma */
  const b=J(p.run("(()=>{S=def();return orderQs(2).concat(orderQs(2,true)).map(q=>{S.weak[qKey(q)]={r:q.a[0],a:q.a,say:q.say,t:'b',e:q.e,k:q.k};return q.a[0]})})()"));ok(p.run("weakQs().length")===new Set(b).size||p.run("weakQs().filter(q=>q.t==='b').length")===4,"cümle kurma yanlışları listede");
  ok(p.run("(()=>{S=def();S.help.poss=1;return /1 destekli/.test(topicRows(S.top,recent))&&!/%/.test(topicRows(S.top,recent).replace(/width:[^\"]+/g,''))})()"),"yalnızca destekli konu karnede");}

/* 5) arama: bütün mastarlar ve çekimler */
{const p=ac(),r=J(p.run(`(()=>{const F=t=>(findAll(t).find(x=>x[0]==="Fiil çekimleri")||[0,[]])[1].map(x=>x.fr),kac=[],bas=[];let t=0;verbList().forEach(v=>{if(F(v.fr)[0]!==v.fr)bas.push(v.fr);new Set(conj(v.inf,v.rf).flat()).forEach(x=>[x,x.replace(/\\([^)]*\\)/g,"")].forEach(y=>{t++;if(!F(y).includes(v.fr))kac.push([v.fr,y]);}));});
    const o={};["voir","travaillons","nous travaillons","vais","je vais","ai été","j’ai été","J'AI  ÉTÉ","me lève","je me lève","être","etre","çalışmak","né","venue","nous nous levons","rappeler"].forEach(q=>{o[q]=F(q)[0];});return {t,kac,bas,o};})()`));
  ok(!r.bas.length,"mastarı ilk sırada çıkmayan fiil",r.bas);ok(!r.kac.length,"aramada kaçan çekim "+r.kac.length+" / "+r.t,r.kac.slice(0,8));
  const b={voir:"voir",travaillons:"travailler","nous travaillons":"travailler",vais:"aller","je vais":"aller","ai été":"être","j’ai été":"être","J'AI  ÉTÉ":"être","me lève":"se lever","je me lève":"se lever","être":"être",etre:"être","çalışmak":"travailler","né":"naître",venue:"venir","nous nous levons":"se lever",rappeler:"rappeler"};
  Object.keys(b).forEach(k=>ok(r.o[k]===b[k],"arama "+k,r.o[k]));console.log("arama: "+r.t+" çekim denendi, "+r.kac.length+" kaçtı");}

{const p=ac(),F=q=>p.run("q=>(((findAll(q).find(x=>x[0]==='Fiil çekimleri')||[0,[]])[1])[0]||{}).fr")(q);[["je suis venu","venir"],["je me rappelle","se rappeler"],["je n'ai pas mangé","manger"],["je ne vais pas","aller"],["elle n’est jamais partie","partir"]].forEach(([q,w])=>ok(F(q)===w,"arama "+q,F(q)));
  /* ilk gün sesler, bağlantı, kendi kelimen */
  ok(p.run("S.lv=1,setUnit(0),plan()[0].short==='okunuş'&&!plan()[0].ok"),"Giriş'in ilk işi okunuş");p.run("vOkunus()");ok(p.run("!plan()[0].ok&&!S.os"),"okunuş yalnızca açılınca tamamlanmaz");
  p.run("(()=>{S.os=today();for(let i=0;i<5;i++)did('')})()");ok(p.run("plan()[0].ok&&day().ex===0&&S.days.length===1"),"okunuş grameri doldurmaz");
  [["je suis allé au marché","aller"],["Hier j’ai mangé une pomme.","manger"],["je ne suis pas allé au marché","aller"]].forEach(([q,w])=>ok(F(q)===w,"uzun cümle "+q,F(q)));p.gun(1);ok(p.run("plan().every(x=>x.short!=='okunuş')"),"ertesi gün yinelenmez");
  ok(p.run("OZET[0][2]===0&&OZET.every((o,i)=>!i||o[2]>=OZET[i-1][2])"),"özet Giriş'ten başlar, bölüm sırasıyla");}

{const p=ac();ok(p.run("(()=>{S.wk={bozuk:[1,2]};return weekRows()===''})()"),"bozuk hafta kaydı Sınav sayfasını düşürmez");}

/* 6) sınav üretimi */
{const p=ac(),r=J(p.run(`(()=>{const h=[];for(let u=0;u<7;u++)for(let i=0;i<300;i++){S=def();S.lv=1;setUnit(u);if(i%3)VOCAB.forEach((v,j)=>{if(i%3===2||j%2)S.cards[v.fr]={box:3,due:today()+9};});T=null;startQuiz("unit");const k=new Set(T.q.map(hedef));
      if(T.q.length!==20||k.size!==20)h.push([u,i,T.q.length,k.size]);T.q.forEach(q=>{if(q.o&&(!q.o[q.a]||new Set(q.o).size!==q.o.length))h.push([u,q.q]);if(/^voc/.test(q.k)&&q.k!=="voc"+u)h.push([u,"başka bölüm",q.q]);});}return h;})()`));ok(!r.length,"2.100 bölüm turu",r.slice(0,5));
  const x=J(p.run(`(()=>{const h=[];S=def();for(const t of ["vize","final","okuma"])for(let i=0;i<10000;i++){t==="okuma"?buildRead():buildExam(t==="final");const k=new Set(E.q.map(hedef));if(k.size!==E.q.length||(t==="okuma"?new Set(E.q.map(q=>q.ctx)).size!==4:E.q.length!==60)||E.q.some(q=>q.ctx&&!PASS[q.ctx]||!q.o[q.a]||new Set(q.o).size!==q.o.length||new Set(q.ord).size!==q.o.length||!q.ord.every(j=>q.o[j])))h.push([t,i,k.size]);}E=null;return h;})()`));ok(!x.length,"30.000 prova ("+x.length+" sorunlu)",x.slice(0,5));
  /* kapsam: bütün defter her bölümden aynı aday kümesi */
  const f=u=>p.run(`(()=>{S=def();setUnit(${u});S.all=1;const a=l=>[...new Set(l)].sort().join("¦");return JSON.stringify([a(clozePool(scope()).map(x=>x.x.v.fr)),a(orderPool(scope()).map(x=>x.v.fr)),a(genderPool(scope()).map(x=>x.w)),a(verbPool(scope()).map(x=>x[0])),a(trapPool(scope()).map(x=>x.q))])})()`),a=f(0);for(let u=1;u<7;u++)ok(f(u)===a,"bütün defter, bölüm "+u+" açıkken farklı");ok(/bonjour/.test(a)||p.run("clozePool(6).some(x=>!x.x.v.u)"),"bütün defter Giriş’i de kapsar");
  ok(p.run("(()=>{S=def();setUnit(3);return clozePool(scope()).every(x=>x.x.v.u>=1&&x.x.v.u<=3)})()"),"varsayılan kapsam bölümle sınırlı");}

/* 7) yazılı cevap */
{const p=ac(),c=(v,a,s)=>p.run(`(()=>{S.strict=${s};const r=checkText(${JSON.stringify(v)},${JSON.stringify(a)});return r.ok})()`);
  [["freres",["frères"],1,0],["ou",["où"],0,0],["arrives",["arrivés"],0,0],["a",["à"],0,0],["frères",["frères"],1,1],["J’ai  faim.",["j'ai faim"],1,1],["Mon père est là",["Mon père est ici.","Mon père est là."],1,1]].forEach(([v,a,h,s])=>{ok(c(v,a,0)===!!h,"hoşgörülü: "+v);ok(c(v,a,1)===!!s,"sıkı: "+v);});}

/* 8) dosyalar: anahtar yolla bütün görevler, uzun not, sonradan eklenen görev */
{const p=ac();ok(p.run(`(()=>{let n=0;S=def();DOSSIERS.forEach(d=>{const s=S.dos[d.id]=dosNew();d.steps.forEach((x,i)=>{n++;s.st=i+1;(s.res=s.res||[])[i]=0;s.ok++;});s.done=today();s.v=d.v||1;});return n===DOSSIERS.reduce((a,d)=>a+d.steps.length,0)&&n;})()`)>=44,"görev sayısı");
  [599,600,603,5000].forEach(k=>ok(p.run(`(()=>{S.dos.cle.note="é".repeat(${k});S=clean(JSON.parse(backup()));return S.dos.cle.note.length})()`)===k,"not kısalmaz: "+k));
  ok(p.run(`(()=>{const d=DOSSIERS[1],m=d.steps.length-1,o={cards:{},dos:{[d.id]:{v:99,st:m,pins:[],ok:m,as:0,h:0,sec:1,done:5,res:Array(m).fill(0),note:"n"}}},a=clean(o),b=clean(JSON.parse(JSON.stringify(a)));return a.dos[d.id].n===m&&a.dos[d.id].ok===m&&b.dos[d.id].n===m&&b.dos[d.id].note==="n"})()`),"eklenen görev eski sonucu bozmaz");}
console.log(n+" davranış kontrolü, "+bad+" hata");process.exit(bad?1:0);
