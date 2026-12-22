/* Buvard · Enquêtes: belgeli dosyaların ekranı.
   Kalıcı durum S.dos[id]: st = biten görev, pins = deftere alınan satırlar, note, ok = kendi başına ve ilk denemede,
   sol = çözüme bakarak, h = ipucu, mk = zorlayan konular, sec = etkin süre, done = gün, first = ilk bitirişin sonucu */
let DS=null,dosBox=null;
const dosNew=()=>({st:0,pins:[],note:"",ok:0,sol:0,h:0,mk:[],sec:0});
const dosOf=d=>S.dos[d.id]||dosNew();
const dosDone=d=>{const s=S.dos[d.id];return !!s&&!!(s.done||s.first);};
/* süre: iki dokunuş arası en çok 90 saniye sayılır, masada unutulan telefon süreyi şişirmez */
let dosT=0;
function dosSet(d,f){const s=S.dos[d.id]||(S.dos[d.id]=dosNew()),t=Date.now();s.v=d.v||1;if(dosT&&!s.done)s.sec=Math.round((s.sec||0)+Math.min(90,(t-dosT)/1000));dosT=t;f(s);save();return s;}
const dosDocs=(d,st)=>d.docs.filter(x=>(x.after||0)<=st);
const dosLine=(d,k)=>{const [a,b]=k.split("."),x=d.docs.find(y=>y.id===a);return x&&x.s[b]?{doc:x,l:x.s[b]}:null;};
/* biten "işaretle" görevlerinin damgaları */
function dosMarks(d,st){const m={};d.steps.slice(0,st).forEach(x=>{if(x.t==="mark")x.pair.forEach(k=>{m[k]=x.stamp;});});return m;}

function vDossier(d){
  if(!DS||DS.id!==d.id)DS={id:d.id,tab:"doc",open:{[d.docs[0].id]:1},sel:[],bad:{},seq:[],hint:0,tries:0,msg:"",last:null,heard:{},y:{},again:!!dosOf(d).first&&!dosOf(d).done};dosT=Date.now();
  view.className="wrap two dos";view.dataset.dt=DS.tab;
  const back=h("button","back","← Enquêtes");back.onclick=()=>{rOpen=-1;DS=null;vRead();};view.appendChild(back);
  const seg=h("div","seg dseg");seg.setAttribute("role","group");seg.setAttribute("aria-label","Dosya görünümü");
  const left=h("div","dcol dl-docs"),right=h("div","dcol dl-task"),task=h("section","card task"),book=h("section","card book");
  const head=h("header","dhead","<p class=\"eyebrow\">Dosya "+String(DOSSIERS.indexOf(d)+1).padStart(2,"0")+" · <span lang=\"fr\">Belle-Rive</span></p><h1 class=\"fr\">"+esc(d.title)+"</h1><p class=\"dtr\">"+esc(d.tr)+"</p><p class=\"fr casep\">"+d.intro.map(s=>gloss(s.fr,s.i)).join(" ")+"</p>");
  glossBind(head,d);const docs=h("div","docs");left.append(head,docs);right.append(h("h1","sr mh",esc(d.title)),task,book);view.append(seg,left,right);
  dosBox={d,seg,docs,task,book};
  dosSeg();dosDraw();dosTask();dosBook();
}
function dosTab(t){const m=view.parentElement;DS.y[DS.tab]=m.scrollTop;DS.tab=t;view.dataset.dt=t;dosSeg();m.scrollTop=DS.y[t]||0;}
function dosShow(id){DS.open[id]=1;if(!wide())dosTab("doc");const el=dosBox.docs.querySelector("[data-doc=\""+id+"\"]");if(el){el.open=true;el.scrollIntoView({block:"start"});}}
function dosSeg(){const {d,seg}=dosBox,s=dosOf(d);seg.innerHTML="";
  [["doc","Belgeler · "+dosDocs(d,s.st).length],["task",s.done?"Rapor":"Görev "+Math.min(d.steps.length,s.st+(DS.last==null?1:0))+" / "+d.steps.length],["book","Defterim"+(s.pins.length?" · "+s.pins.length:"")]].forEach(o=>{
    const b=h("button",DS.tab===o[0]?"on":"",o[1]);b.type="button";b.onclick=()=>dosTab(o[0]);seg.appendChild(b);});}

/* belgeler ve ifadeler: her satır deftere alınabilir */
function dosDraw(){
  const {d,docs}=dosBox,s=dosOf(d),mk=dosMarks(d,s.st);docs.innerHTML="";
  dosDocs(d,s.st).forEach(x=>{
    const hit=x.s.some((l,j)=>mk[x.id+"."+j]),nw=(x.after||0)===s.st&&s.st>0&&!s.done,c=h("details","dossec"+(hit?" hit":""));c.dataset.doc=x.id;
    c.innerHTML="<summary>"+x.t+"<span>"+(nw?"<b class=\"pill on\">yeni belge</b> ":"")+x.w+"</span></summary>";
    c.open=!!DS.open[x.id];c.addEventListener("toggle",()=>{DS.open[x.id]=c.open;});
    const a=h("div","doc "+x.kind);
    if(x.n)a.appendChild(h("p","dwho","<b>"+esc(x.n)+"</b> <span lang=\"fr\">"+esc(x.r)+"</span>"));
    /* sesli mesaj önce dinlenir; ses yoksa ya da istenirse metin açılır */
    let hide=false;
    if(x.kind==="vocal"){hide=canSpeak&&!noFrVoice()&&!DS.heard[x.id]&&!s.done;
      if(canSpeak){const r=h("div","row"),p=sayBtn(x.s.map(l=>plainFr(l.fr)).join(" "),"Mesajı dinle");r.appendChild(p);
        if(hide){const t=h("button","say","Metni göster");t.type="button";t.onclick=()=>{DS.heard[x.id]=1;dosDraw();};r.appendChild(t);}a.appendChild(r);}}
    if(!hide)x.s.forEach((l,j)=>{const key=x.id+"."+j,sms=x.kind==="sms",head=l.c==="h"||l.c==="k";
      const row=h("div","ln"+(l.me?" me":"")+(l.c?" "+l.c:"")+(s.pins.includes(key)?" on":"")+(mk[key]?" mk":""));
      row.appendChild(h("p",sms?"bub"+(l.me?" me":""):"dl"+(l.c?" "+l.c:""),(sms?"<span class=\"sp\">"+esc(l.sp)+"</span>":"")+(x.kind==="panneau"&&!l.c?l.fr.split(" | ").map(q=>"<span>"+esc(q)+"</span>").join(""):gloss(l.fr,l.i))+(l.p?"<span class=\"pr\">"+l.p+"</span>":"")));
      if(mk[key])row.appendChild(h("span","dstamp",mk[key]));
      if(!head&&!s.done){const b=h("button","pinb");b.type="button";b.title="Deftere al";
        const set=()=>{const on=dosOf(d).pins.includes(key);b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",(on?"Defterden çıkar: ":"Deftere al: ")+dosTxt(l));row.classList.toggle("on",on);};
        b.onclick=()=>{dosPin(d,key);set();};set();row.appendChild(b);}
      a.appendChild(row);});
    glossBind(a,d);c.appendChild(a);docs.appendChild(c);});
  if(!s.done){const b=h("button","btn dgo","Göreve geç");b.onclick=()=>dosTab("task");docs.appendChild(b);}
}
function dosPin(d,key){dosSet(d,s=>{const i=s.pins.indexOf(key);if(i>=0){s.pins.splice(i,1);DS.sel=DS.sel.filter(k=>k!==key);}else s.pins.push(key);});
  dosSeg();dosBook();const x=d.steps[dosOf(d).st];if(x&&x.t==="mark"&&DS.last==null)dosTask();}

/* defter: alınan satırlar ve kendi notun */
const dosTxt=l=>plainFr(l.fr).replace(/ \| /g," · ")+(l.p?" "+l.p:"");
function dosBook(){
  const {d,book}=dosBox,s=dosOf(d);book.innerHTML="<h2>Defterim</h2>";
  if(!s.pins.length)book.appendChild(h("p","lead","Önemli bulduğun satırın yanındaki yuvarlağa dokun, buraya gelsin."));
  else{const u=h("ul","pins");s.pins.forEach(k=>{const x=dosLine(d,k);if(!x)return;const li=h("li","","<small>"+x.doc.t+(x.l.sp?" · "+esc(x.l.sp):"")+"</small><button type=\"button\" class=\"fr go\" lang=\"fr\" title=\"Belgede göster\">"+esc(dosTxt(x.l))+"</button>");li.querySelector(".go").onclick=()=>dosShow(x.doc.id);
      if(!s.done){const b=h("button","x","×");b.type="button";b.setAttribute("aria-label","Defterden çıkar");b.onclick=()=>{dosPin(d,k);dosDraw();};li.appendChild(b);}u.appendChild(li);});book.appendChild(u);}
  const ta=h("textarea","fld dnote");ta.rows=2;ta.placeholder="Kendi notun";ta.setAttribute("aria-label","Kendi notun");ta.value=s.note||"";ta.oninput=()=>dosSet(d,q=>{q.note=ta.value.slice(0,600);});book.appendChild(ta);
}

/* görevler */
function dosNext(){Object.assign(DS,{sel:[],bad:{},seq:[],map:{},txt:"",place:"",gave:0,ord:null,hint:0,tries:0,msg:"",last:null});}
function dosRight(d,x,gave){
  const alone=DS.tries===0&&!DS.hint&&!gave,i=dosOf(d).st,k=x.k||"lec";
  const s=dosSet(d,q=>{q.st=i+1;if(alone)q.ok++;if(gave)q.sol=(q.sol||0)+1;if(!alone&&x.k&&!(q.mk=q.mk||[]).includes(x.k))q.mk.push(x.k);
    if(q.st===d.steps.length){q.done=today();if(!q.first)q.first={ok:q.ok,h:q.h,sol:q.sol||0,d:q.done};did("read");}});
  /* çözüme bakılan görev karneye girmez; dosya ikinci kez çözülüyorsa da puan yazılmaz */
  if(!gave&&!DS.again)bump(k,DS.tries===0);save();DS.gave=gave;
  DS.last=i;DS.msg="";d.docs.forEach(y=>{if((y.after||0)===s.st&&s.st>0)DS.open[y.id]=1;});
  dosDraw();dosBook();dosSeg();dosTask();
}
/* üç ipucundan sonra hâlâ çıkmıyorsa açıklamalı çözüm */
function dosSol(d,x){const f=t=>"<b class=\"fr\" lang=\"fr\">"+esc(t)+"</b>";
  return x.t==="ask"?f(x.o.split("|")[0]):x.t==="mark"?x.pair.map(k=>{const l=dosLine(d,k);return l.doc.t+": "+f(dosTxt(l.l));}).join("<br>"):x.t==="order"?x.o.split("|").map((o,i)=>(i+1)+". "+f(o)).join("<br>"):x.t==="match"?x.a.map(p=>f(p[0]+" → "+p[1])).join("<br>"):x.t==="map"?f(PLACES.find(p=>p.id===x.a).n):f(x.t==="fill"?x.a[0]:x.a);}
function dosWrong(msg){DS.tries++;DS.msg=msg;dosTask();}
function dosTask(){
  const {d,task}=dosBox,s=dosOf(d),N=d.steps.length;task.innerHTML="";
  const dots=h("p","dots");d.steps.forEach((x,i)=>dots.appendChild(h("i",i<s.st?"ok":i===s.st?"on":"")));dots.setAttribute("aria-hidden","true");task.appendChild(dots);
  /* az önce çözülen görevin açıklaması */
  if(DS.last!=null){const x=d.steps[DS.last],nd=d.docs.filter(y=>(y.after||0)===DS.last+1);
    task.appendChild(h("p","dq"+(x.t==="ask"||x.t==="fill"?" fr":""),x.q));
    task.appendChild(h("div","fb ok","<b>"+(x.t==="ask"?"<span class=\"fr\" lang=\"fr\" style=\"display:inline;color:inherit\">"+esc(x.o.split("|")[0])+"</span>":DS.gave?"Çözüm":{mark:"Kanıtladın.",order:"Sıra doğru.",match:"Eşleşti.",map:"Doğru yer."}[x.t]||"<span class=\"fr\" lang=\"fr\" style=\"display:inline;color:inherit\">"+esc(x.t==="fill"?x.q.replace("___",x.a[0]):x.a)+"</span>")+"</b>"+(DS.gave?"<span>"+dosSol(d,x)+"</span>":"")+"<span>"+x.e+"</span>"));
    nd.forEach(y=>{const b=h("button","newdoc","<b>Yeni belge</b><span>"+y.t+" · "+y.w+"</span>");b.type="button";b.onclick=()=>dosShow(y.id);task.appendChild(b);});
    const nx=h("button","btn",s.done?"Raporu aç":"Sonraki görev");nx.onclick=()=>{dosNext();dosSeg();dosTask();if(!wide())view.parentElement.scrollTop=0;};task.appendChild(nx);return;}
  if(s.done)return dosReport(d,s,task);
  const x=d.steps[s.st];
  task.appendChild(h("p","qh","Görev "+(s.st+1)+" / "+N));task.appendChild(h("p","dq"+(x.t==="ask"||x.t==="fill"?" fr":""),x.q));
  if(x.t==="ask"){const os=x.o.split("|");DS.ord=DS.ord||shuffle(os);const box=h("div","opts");
    DS.ord.forEach(o=>{const b=h("button","opt"+(DS.bad[o]?" wrong":""),esc(o));b.type="button";b.lang="fr";b.disabled=!!DS.bad[o];
      b.onclick=()=>{if(o===os[0])return dosRight(d,x);DS.bad[o]=1;dosWrong(x.no&&x.no[o]||"Bu değil. Belgelere bir daha bak.");};box.appendChild(b);});task.appendChild(box);
  }else if(x.t==="mark"){
    if(s.pins.length<2){task.appendChild(h("p","lead",(s.pins.length?"Defterinde bir satır var, bir tane daha lazım.":"Defterin boş.")+" Belgelerde satırın yanındaki yuvarlağa dokun."));
      const b=h("button","btn ghost dgo","Belgelere dön");b.onclick=()=>dosTab("doc");task.appendChild(b);
    }else{if(s.pins.length===2)DS.sel=s.pins.slice();DS.sel=DS.sel.filter(k=>s.pins.includes(k));
      if(s.pins.length>2)task.appendChild(h("p","tiny","Defterindeki satırlardan ikisini seç."));
      const box=h("div","opts");s.pins.forEach(k=>{const l=dosLine(d,k);if(!l)return;const on=DS.sel.includes(k),b=h("button","opt"+(on?" sel":""),"<small>"+l.doc.t+"</small><span lang=\"fr\">"+esc(dosTxt(l.l))+"</span>");b.type="button";b.setAttribute("aria-pressed",on);
        b.onclick=()=>{DS.sel=on?DS.sel.filter(z=>z!==k):DS.sel.concat(k).slice(-2);DS.msg="";dosTask();};box.appendChild(b);});task.appendChild(box);
      const b=h("button","btn stampb",(x.stamp==="KANIT"?"KANIT":"ÇELİŞKİ")+" damgasını bas");b.disabled=DS.sel.length!==2;
      b.onclick=()=>{const good=DS.sel.filter(k=>x.pair.includes(k));if(good.length===2)return dosRight(d,x);
        const w=DS.sel.find(k=>!x.pair.includes(k)&&x.no&&x.no[k]);
        dosWrong((w?x.no[w]:x.stamp==="KANIT"?"Bu iki satır soruyu açıklamıyor.":"Bu iki satır birbiriyle çelişmiyor.")+(good.length===1?" Öteki satır doğru.":""));};task.appendChild(b);}
  }else if(x.t==="match"){const rs=DS.ord=DS.ord||shuffle(x.a.map(p=>p[1]));DS.map=DS.map||{};const u=h("div","match");
    x.a.forEach(([l])=>{const w=h("label","","<span class=\"fr\" lang=\"fr\">"+esc(l)+"</span>"),se=h("select","fld");se.lang="fr";se.innerHTML="<option value=\"\">…</option>"+rs.map(o=>"<option"+(DS.map[l]===o?" selected":"")+">"+esc(o)+"</option>").join("");
      se.onchange=()=>{DS.map[l]=se.value;b.disabled=x.a.some(p=>!DS.map[p[0]]);};w.appendChild(se);u.appendChild(w);});task.appendChild(u);
    const b=h("button","btn","Kontrol et");b.disabled=x.a.some(p=>!DS.map[p[0]]);b.onclick=()=>{const n=x.a.filter(p=>DS.map[p[0]]===p[1]).length;if(n===x.a.length)return dosRight(d,x);dosWrong(n?n+" eşleşme doğru, gerisini değiştir.":"Hiçbiri tutmadı. Belgelere bir daha bak.");};task.appendChild(b);
  }else if(x.t==="map"){const w=h("div","mapw");w.innerHTML=townMap({sel:DS.place,from:x.from});task.appendChild(w);mapBind(w,id=>{DS.place=id;DS.msg="";dosTask();});mapFocus(w,DS.place||x.from);
    const pl=PLACES.find(q=>q.id===DS.place),b=h("button","btn",pl?"Burası: "+pl.n:"Haritada bir yere dokun");b.disabled=!pl;b.onclick=()=>DS.place===x.a?dosRight(d,x):dosWrong(x.no&&x.no[DS.place]||"Tarif buraya çıkmıyor. Baştan izle.");task.appendChild(b);
    const se=h("select","fld");se.setAttribute("aria-label","Yeri listeden seç");se.innerHTML="<option value=\"\">Ya da listeden seç</option>"+PLACES.map(q=>"<option value=\""+q.id+"\""+(q.id===DS.place?" selected":"")+">"+esc(q.n)+"</option>").join("");se.onchange=()=>{DS.place=se.value;DS.msg="";dosTask();};task.appendChild(se);
  }else if(x.t==="fill"){if(x.qt)task.appendChild(h("p","tiny",x.qt));const w=h("form","inp");w.innerHTML="<input type=\"text\" autocomplete=\"off\" autocapitalize=\"off\" autocorrect=\"off\" spellcheck=\"false\" lang=\"fr\" aria-label=\"Cevabın\"><button class=\"btn\">Kontrol et</button>";const inp=w.firstChild;inp.value=DS.txt||"";inp.oninput=()=>{DS.txt=inp.value;};
    w.onsubmit=e=>{e.preventDefault();const v=inp.value;if(!v.trim())return;if(x.a.some(a=>bare(a)===bare(v)&&!accentMatters(v,a)))return dosRight(d,x);dosWrong("« "+esc(v.trim())+" » olmadı.");};task.appendChild(w);
  }else if(x.t==="build"){const ws=sentWords(x.a);DS.ord=DS.ord||shuffle(ws.map((q,i)=>i));task.appendChild(tileBox(ws,DS.ord,DS.seq,()=>{DS.msg="";dosTask();}));
    const b=h("button","btn","Kontrol et");b.disabled=DS.seq.length<ws.length;b.onclick=()=>{const v=DS.seq.map(i=>ws[i]);if(v.every((q,i)=>q===ws[i]))return dosRight(d,x);let k=0;while(v[k]===ws[k])k++;DS.seq=DS.seq.slice(0,k);dosWrong(k?"İlk "+k+" kelime yerinde, devamını yeniden kur.":"Cümle başka bir kelimeyle başlıyor.");};task.appendChild(b);
  }else{const os=x.o.split("|");DS.ord=DS.ord||shuffle(os);const box=h("div","opts order");
    DS.ord.forEach(o=>{const n=DS.seq.indexOf(o),b=h("button","opt"+(n>=0?" sel":""),"<b class=\"let\">"+(n>=0?n+1:"·")+"</b><span lang=\"fr\">"+esc(o)+"</span>");b.type="button";b.setAttribute("aria-label",(n>=0?(n+1)+". sırada: ":"Sırasız: ")+o);
      b.onclick=()=>{if(n>=0)DS.seq.splice(n,1);else DS.seq.push(o);DS.msg="";dosTask();};box.appendChild(b);});
    task.appendChild(h("p","tiny","İlk olandan başlayarak sırayla dokun."));task.appendChild(box);
    const b=h("button","btn","Kontrol et");b.disabled=DS.seq.length<os.length;b.onclick=()=>{let k=0;while(k<os.length&&DS.seq[k]===os[k])k++;if(k===os.length)return dosRight(d,x);
      DS.seq=DS.seq.slice(0,k);dosWrong(k?"İlk "+k+" tanesi doğru sırada, gerisine yeniden bak.":"İlk olay bu değil.");};task.appendChild(b);}
  if(DS.msg){const m=h("p","fb no",DS.msg);m.setAttribute("role","status");task.appendChild(m);}
  if(DS.hint){const u=h("ol","hints");x.h.slice(0,DS.hint).forEach(t=>u.appendChild(h("li","",t)));task.appendChild(u);}
  if(DS.hint<x.h.length){const b=h("button","back","İpucu"+(DS.hint?" daha":"")+" ("+(DS.hint+1)+" / "+x.h.length+")");b.type="button";b.onclick=()=>{DS.hint++;dosSet(d,q=>{q.h++;});dosTask();};task.appendChild(b);}
  else{const b=h("button","back","Çözümü göster");b.type="button";b.onclick=()=>dosRight(d,x,1);task.appendChild(b);}
}
/* kapanan dosya: sonuç, son sahne, vakanın kelimeleri, kısa çalışma */
function dosReport(d,s,c){
  c.classList.add("solved");
  c.insertAdjacentHTML("beforeend","<div class=\"stamp\" lang=\"fr\" aria-hidden=\"true\"><span>Dossier</span><span>clos</span></div><h2>Dosya kapandı</h2><p class=\"fr casep\">"+d.end.map(l=>gloss(l.fr,l.i)).join(" ")+"</p>");
  glossBind(c,d);
  const N=d.steps.length,sol=s.sol||0,mn=Math.max(1,Math.round((s.sec||0)/60)),cell=(a,b)=>"<div><dt>"+a+"</dt><dd>"+b+"</dd></div>";
  c.appendChild(h("dl","rep",cell("Kendi başına",s.ok+" / "+N)+cell("İpucu",s.h)+(sol?cell("Çözüme bakarak",sol):"")+cell("Süre",mn+" dk")));
  if(s.first&&s.first.d!=null&&DS.again)c.appendChild(h("p","tiny","İlk çözüşün: "+s.first.ok+" / "+N));
  c.appendChild(h("h3","","Gerçekte ne oldu?"));c.appendChild(h("ol","tlog",d.time.map(t=>"<li><b>"+esc(t[0])+"</b><span class=\"fr\" lang=\"fr\">"+esc(t[1])+"</span></li>").join("")));
  c.appendChild(h("h3","","Tanıştıkların"));const pw=h("div","faces");d.who.forEach(id=>{const p=PEOPLE.find(q=>q.id===id),b=h("button","face",portrait(p)+"<span>"+esc(p.n.split(" ")[0])+"</span>");b.type="button";b.onclick=()=>{rSub="kisi";pSel=id;rOpen=-1;rMode="ali";DS=null;vRead();view.parentElement.scrollTop=0;};pw.appendChild(b);});c.appendChild(pw);
  c.appendChild(h("h3","","Bu dosyanın kelimeleri"));
  c.appendChild(h("ul","dwords",d.words.map(w=>"<li><span class=\"fr\" lang=\"fr\">"+esc(w[0])+"</span><span>"+esc(w[1])+"</span></li>").join("")));
  const miss=()=>{const k=new Set(allCards().map(v=>v.fr));return d.words.filter(w=>!k.has(w[0]));},ab=h("button","btn",""),set=()=>{const n=miss().length;ab.textContent=n?n+" kelimeyi kartlarıma ekle":"Kelimeler kartlarında";ab.disabled=!n;};
  ab.onclick=()=>{miss().forEach(w=>S.custom.push({fr:w[0],tr:w[1],ex:w[2],exTr:w[3]}));save();set();};set();c.appendChild(ab);
  const hard=(s.mk||[]).filter(q=>TOPICS[q]),k=hard[0]||d.topics.slice().sort((a,b)=>(S.top[a]?recent(a):1)-(S.top[b]?recent(b):1))[0],tq=h("button","btn ghost","5 soru: "+TOPICS[k]);
  c.appendChild(h("p","lead",hard.length?TOPICS[k]+" seni zorladı, beş soruyla üstünden geç.":"Bu dosyanın konusunu pekiştir:"));tq.onclick=()=>startQuiz("top:"+k);c.appendChild(tq);
  c.appendChild(trBlock({s:d.s},"Dosyanın Türkçesi"));
  const i=DOSSIERS.indexOf(d),n=DOSSIERS.findIndex((x,j)=>j!==i&&!dosDone(x));
  if(n>=0){const b=h("button","btn ghost","Sıradaki dosya: ");b.appendChild(h("span","fr",esc(DOSSIERS[n].title)));b.onclick=()=>{DS=null;rOpen=n;vRead();view.parentElement.scrollTop=0;};c.appendChild(b);}
  const re=h("button","back","Dosyayı baştan çöz");re.onclick=()=>{const f=s.first;S.dos[d.id]=Object.assign(dosNew(),{first:f,v:d.v||1});save();DS=null;vRead();view.parentElement.scrollTop=0;};c.appendChild(re);
}
/* okuma sekmesindeki liste: dosyalar, harita, kişiler */
let rSub="dos",mSel="",pSel="";
function dosCard(d){const i=DOSSIERS.indexOf(d),s=S.dos[d.id],dn=dosDone(d),half=s&&!s.done&&(s.st>0||!s.first),b=h("button","dcard"+(dn?" done":""),"<small>Dosya "+String(i+1).padStart(2,"0")+" · "+"★".repeat(d.lv)+"☆".repeat(3-d.lv)+"</small><strong class=\"fr\" lang=\"fr\">"+esc(d.title)+"</strong><span>"+esc(d.tr)+"</span><small>"+d.docs.length+" belge · "+d.steps.length+" görev · yaklaşık "+d.min+" dk</small><em>"+(half?"Devam et · "+s.st+" / "+d.steps.length:dn?"Çözüldü":"Dosyayı aç")+"</em>");
  b.type="button";b.onclick=()=>{rMode="dos";rOpen=i;DS=null;vRead();view.parentElement.scrollTop=0;};return b;}
function dosList(item){
  const sg=h("div","seg");sg.setAttribute("role","group");sg.setAttribute("aria-label","Belle-Rive");
  [["dos","Dosyalar"],["harita","Harita"],["kisi","Kişiler"]].forEach(o=>{const b=h("button",rSub===o[0]?"on":"",o[1]);b.type="button";b.onclick=()=>{rSub=o[0];vRead();};sg.appendChild(b);});view.appendChild(sg);
  if(rSub==="harita")return vMap();if(rSub==="kisi")return vPeople();
  view.appendChild(h("p","lead","Belle-Rive, nehir kıyısında küçük bir kasaba. Belgeleri oku, ifadeleri karşılaştır, olayı çöz."));
  const g=h("div","dgrid");DOSSIERS.forEach(d=>g.appendChild(dosCard(d)));view.appendChild(g);
  view.appendChild(h("h2","lsec","Alibi: kısa vakalar"));view.appendChild(h("p","lead","Üç ifade, bir yalan. İki üç dakikalık."));
  CASES.forEach((c,i)=>{const r=S.alibi[c.id];item(c.title,"★".repeat(c.lv)+"☆".repeat(3-c.lv)+" · "+c.sub,r?"çözüldü":"yeni",r,i);});
}
/* ---- harita: deftere çizilmiş kasaba planı ---- */
const GL={
 house:"<path d='M-15 12V-4L0-16 15-4V12Z'/><path d='M-4 12V2H4V12'/>",
 shop:"<path d='M-16 12V-6H16V12Z'/><path d='M-19-6 -15-15H15L19-6Z'/><path d='M-10 12V1H-2V12M4 1H11V7H4Z'/>",
 gare:"<path d='M-24 12V-4H24V12Z'/><path d='M-9-4V-14L0-21 9-14V-4'/><circle cy='-10' r='4'/><path d='M-17 12V3H-9V12M9 12V3H17V12'/>",
 mairie:"<path d='M-22 12V-6H22V12Z'/><path d='M-25-6 0-19 25-6Z'/><path d='M0-19V-28L9-25 0-22M-14 12V0M-5 12V0M5 12V0M14 12V0'/>",
 musee:"<path d='M-24 12H24M-22-6H22M-24-6 0-20 24-6M-17-6V12M-6-6V12M6-6V12M17-6V12'/>",
 livre:"<path d='M-20 12V-12H20V12Z'/><path d='M-12 6V-5C-8-8-4-8 0-5 4-8 8-8 12-5V6C8 3 4 3 0 6-4 3-8 3-12 6ZM0-5V6'/>",
 croix:"<path d='M-16 12V-14H16V12Z'/><path d='M-3-10H3V-5H8V1H3V6H-3V1H-8V-5H-3Z'/>",
 cine:"<path d='M-20 12V-12H20V12Z'/><path d='M-14-6H14V4H-14ZM-14-12V-17H14V-12'/><path d='M-3-4 4-1-3 2Z'/>",
 place:"<path d='M-26 8H26'/><path d='M-24-2 -20-10H-8L-4-2ZM4-2 8-10H20L24-2Z'/><path d='M-22-2V8M-6-2V8M6-2V8M22-2V8'/>",
 pont:"<path d='M-20-30C-14-26-14 26-20 30M20-30C14-26 14 26 20 30'/><path d='M-16-18H16M-15-6H15M-15 6H15M-16 18H16'/>",
 parc:"<circle cx='-14' cy='-6' r='10'/><circle cx='12' cy='-9' r='11'/><circle cx='0' cy='2' r='8'/><path d='M-14 4V13M12 2V13M0 10V15'/>",
 immeuble:"<path d='M-14 14V-26H14V14Z'/><path d='M-8-20H-3V-15H-8ZM3-20H8V-15H3ZM-8-10H-3V-5H-8ZM3-10H8V-5H3ZM-8 0H-3V5H-8ZM3 0H8V5H3ZM-3 14V8H3V14'/>"};
function townMap(o){o=o||{};
  const lab=p=>{const w=p.n.split(" "),l=p.n.length>15?[w.slice(0,Math.ceil(w.length/2)).join(" "),w.slice(Math.ceil(w.length/2)).join(" ")]:[p.n],y=p.g==="pont"?0:30,x=p.g==="pont"?28:0;return l.map((t,i)=>"<text x='"+x+"' y='"+(y+i*15-(p.g==="pont"?4:0))+"'"+(p.g==="pont"?" text-anchor='start'":"")+">"+esc(t)+"</text>").join(" ");};
  return "<svg class='carte' viewBox='0 0 720 560' role='group' aria-label='Belle-Rive haritası'>"+
   "<path class='eau' d='M-10 352C120 326 240 372 360 356S600 318 730 344V428C600 402 480 440 360 424S120 400-10 430Z'/><path class='onde' d='M40 388q12-7 24 0t24 0M210 398q12-7 24 0t24 0M560 376q12-7 24 0t24 0M640 392q12-7 24 0t24 0'/><text class='riv' x='520' y='398' transform='rotate(-4 520 398)'>la Rive</text>"+
   "<path class='rail' d='M-10 24H200M-10 32H200'/>"+
   "<path class='rue' d='M92 150V330M92 160H640M222 160V330M358 140V350M492 160V330M628 160V316M92 326H628M358 414V540M120 540H660'/>"+
   PLACES.map(p=>{const m=(o.marks||{})[p.id];return "<g class='pl"+(o.sel===p.id?" on":"")+(o.from===p.id?" from":"")+"' data-p='"+p.id+"' tabindex='0' role='button' aria-pressed='"+(o.sel===p.id)+"' aria-label=\""+esc(p.n)+(m?", "+m[1]:"")+(o.from===p.id?", buradasın":"")+", "+p.tr+"\" transform='translate("+p.x+" "+p.y+")'><rect x='-60' y='"+(p.g==="pont"?-32:-34)+"' width='"+(p.g==="pont"?150:120)+"' height='"+(p.g==="pont"?64:86)+"' rx='4'/>"+GL[p.g]+lab(p)+(m?"<g class='mk "+m[0]+"' aria-hidden='true' transform='translate(26 -26)'><circle r='10'/><text y='4'>"+(m[0]==="ok"?"✓":m[2])+"</text></g>":"")+(o.from===p.id?"<text class='dep' aria-hidden='true' y='-40'>buradasın</text>":"")+"</g>";}).join("")+"</svg>";}
function mapBind(w,f){const go=e=>{const g=e.target.closest(".pl");if(g)f(g.dataset.p);};w.onclick=go;w.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go(e);}};}
/* dar ekranda harita kaydırılır; ilgili yer ortaya gelir */
function mapFocus(w,id){const p=PLACES.find(q=>q.id===id);if(p)requestAnimationFrame(()=>{w.scrollLeft=p.x/720*w.scrollWidth-w.clientWidth/2;});}
function vMap(){
  const marks={};PLACES.forEach(p=>{const ds=DOSSIERS.filter(d=>d.loc.includes(p.id));if(!ds.length)return;const n=ds.filter(d=>!dosDone(d)).length;marks[p.id]=n?["yeni",n+" dosya bekliyor",n]:["ok","dosyalar çözüldü"];});
  view.appendChild(h("p","lead","Bir yere dokun: orada ne olduğunu, kimin çalıştığını ve hangi dosyaların geçtiğini gör."));
  const w=h("div","mapw");w.innerHTML=townMap({sel:mSel,marks});view.appendChild(w);const box=h("section","card soft mplace");box.setAttribute("aria-live","polite");
  const show=id=>{mSel=id;w.querySelectorAll(".pl").forEach(g=>{const on=g.dataset.p===id;g.classList.toggle("on",on);g.setAttribute("aria-pressed",on);});
    const p=PLACES.find(q=>q.id===id);box.hidden=!p;if(!p)return;const ds=DOSSIERS.filter(d=>d.loc.includes(id)),pp=PEOPLE.filter(q=>q.at===id&&met(q));
    box.innerHTML="<h2 class=\"fr\" lang=\"fr\">"+esc(p.n)+"</h2><p class=\"lead\">"+p.tr+"</p><p class=\"fr\" lang=\"fr\">"+esc(p.fr)+"</p><details><summary>Türkçesi</summary><p>"+p.ftr+"</p></details>"+(pp.length?"<p class=\"tiny\">Burada bulabilirsin: "+pp.map(q=>esc(q.n)).join(", ")+"</p>":"");
    ds.forEach(d=>box.appendChild(dosCard(d)));if(!ds.length)box.appendChild(h("p","tiny","Burada geçen bir dosya henüz yok."));};
  mapBind(w,show);view.appendChild(box);show(mSel);mapFocus(w,mSel||"marche");
  const l=h("details","card","<summary>Liste olarak gör</summary>"),u=h("ul","plist");PLACES.forEach(p=>{const li=h("li"),b=h("button","back","<span class=\"fr\" lang=\"fr\">"+esc(p.n)+"</span>");b.type="button";b.onclick=()=>{show(p.id);mapFocus(w,p.id);box.scrollIntoView({block:"nearest"});};li.append(b,h("small","",p.tr));u.appendChild(li);});l.appendChild(u);view.appendChild(l);
}
/* ---- kişiler: dosyaları çözdükçe tanışılır ---- */
const met=p=>DOSSIERS.some(d=>d.who.includes(p.id)&&dosDone(d));
function portrait(p,hid){
  if(hid)return "<svg class='por' viewBox='0 0 64 64' aria-hidden='true'><circle class='bg' cx='32' cy='32' r='31'/><path class='sil' d='M12 62C13 47 22 43 32 43S51 47 52 62ZM32 12a13 14 0 1 0 .01 0Z'/></svg>";
  const [hr,c,sk,ex]=p.p,face="<path d='M12 63C13 48 22 44 32 44S51 48 52 63Z' class='cl'/><path d='M27 38H37V47Q32 51 27 47Z' fill='"+sk+"'/><ellipse cx='32' cy='28' rx='11.5' ry='13.5' fill='"+sk+"'/>";
  const back={long:"<path d='M18 28C16 10 48 10 46 28L49 50H15Z' fill='"+c+"'/>",carre:"<path d='M18 26C17 9 47 9 46 26V40H18Z' fill='"+c+"'/>",bun:"<circle cx='32' cy='9' r='6' fill='"+c+"'/>",curl:"<path d='M19 28C12 24 16 12 24 13 27 6 38 6 41 13 49 12 52 23 45 28Z' fill='"+c+"'/>"}[hr]||"";
  const front={long:"M20.5 26C20 15 28 12 34 14 40 14 44 18 43.5 26 38 24 34 20 32 17 30 22 25 25 20.5 26Z",carre:"M20.5 25C20 14 44 14 43.5 25 38 21 26 21 20.5 25Z",bun:"M20.5 25C20 13 44 13 43.5 25 39 19 25 19 20.5 25Z",court:"M20 26C18 12 46 11 44 26L42 21C36 22 28 21 23 19Z",curl:"M20.5 24C21 14 43 14 43.5 24 40 20 37 22 34 19 30 22 25 19 20.5 24Z",barbe:"M20 25C19 12 45 12 44 25L42 20C36 21 28 21 22 20Z",chauve:"M20 29C18 25 20 22 21 21V29ZM44 29C46 25 44 22 43 21V29Z"}[hr];
  const extra={glass:"<g class='ln'><circle cx='27' cy='29' r='4'/><circle cx='37' cy='29' r='4'/><path d='M31 29H33'/></g>",mous:"<path d='M26 35Q32 31 38 35 32 37.5 26 35Z' fill='"+c+"'/>",toque:"<path d='M21 19V13C15 12 17 4 24 6 27 1 37 1 40 6 47 4 49 12 43 13V19Z' class='wh'/>",cam:"<g class='wh'><rect x='23' y='51' width='18' height='11' rx='2'/><circle cx='32' cy='56.5' r='3.5'/></g>",pen:"<path class='ln' d='M44 60 50 50'/>"}[ex]||"";
  return "<svg class='por' viewBox='0 0 64 64' aria-hidden='true'><circle class='bg' cx='32' cy='32' r='31'/><g clip-path='circle(31px at 32px 32px)'>"+back+face+(hr==="barbe"?"<path d='M21 30C22 46 42 46 43 30 40 36 36 35 32 35S24 36 21 30Z' fill='"+c+"'/>":"")+"<path d='"+front+"' fill='"+c+"'/><g class='ln'><path d='M26.5 29V29.500M37.5 29V29.5'/><path d='M29 37.500Q32 39.5 35 37.5'/></g>"+extra+"</g></svg>";}
function vPeople(){
  const k=PEOPLE.filter(met).length;view.appendChild(h("p","lead",k?PEOPLE.length+" kişiden "+k+" tanesiyle tanıştın. Dosya çözdükçe gerisi de gelir.":"Bir dosyayı çözünce oradaki kişilerle tanışırsın."));
  PEOPLE.forEach(p=>{const m=met(p);if(!m){return;}
    const ds=DOSSIERS.filter(d=>d.who.includes(p.id)&&dosDone(d)),c=h("details","card perso","<summary>"+portrait(p)+"<b class=\"fr\" lang=\"fr\">"+esc(p.n)+"</b><span>"+p.jt+"</span></summary><p class=\"fr\" lang=\"fr\">"+esc(p.a+" ans, "+p.j+". "+p.fr)+"</p><p class=\"lead\">"+p.a+" yaşında, "+p.jt+". "+p.tr+"</p><p class=\"tiny\">"+p.rel+" · "+esc(PLACES.find(q=>q.id===p.at).n)+"</p><p class=\"tiny\">Geçtiği dosyalar: "+ds.map(d=>"<span class=\"fr\" lang=\"fr\">"+esc(d.title)+"</span>").join(", ")+"</p>");
    if(p.id===pSel)c.open=true;view.appendChild(c);if(p.id===pSel)requestAnimationFrame(()=>c.scrollIntoView({block:"center"}));});pSel="";
  if(k<PEOPLE.length){const g=h("div","faces hid");g.setAttribute("aria-hidden","true");for(let i=k;i<PEOPLE.length;i++)g.appendChild(h("span","face",portrait(null,1)));view.appendChild(g);}
}
/* günün vakası: yarım dosya, yoksa kısa vakalarla dönüşümlü yeni dosya */
function dosDaily(){
  const half=DOSSIERS.findIndex(d=>S.dos[d.id]&&!S.dos[d.id].done&&!S.dos[d.id].first);if(half>=0)return ["dos",half,"Dosyaya devam et",DOSSIERS,DOSSIERS[half].min];
  const nd=DOSSIERS.findIndex(d=>!S.dos[d.id]),nc=CASES.findIndex(c=>!S.alibi[c.id]),a=DOSSIERS.filter(d=>S.dos[d.id]).length,b=Object.keys(S.alibi).length;
  return nd>=0&&(nc<0||b>=2*a)?["dos",nd,"Bir dosya çöz",DOSSIERS,DOSSIERS[nd].min]:["ali",nc,"Bir vaka çöz",CASES,4];
}
/* ---- kelime taşları: cümle kurma (dosyalarda ve sınav sekmesinde) ---- */
const sentWords=t=>t.replace(/ ([!?;:»])/g,"\u00a0$1").replace(/(«) /g,"$1\u00a0").split(" ");
function tileBox(ws,ord,seq,re){const w=h("div","tiles2"),a=h("p","tline2 fr"),b=h("div","tpool");a.lang=b.lang="fr";a.setAttribute("aria-label","Kurduğun cümle");
  seq.forEach((i,n)=>{const t=h("button","tk on",esc(ws[i]));t.type="button";t.onclick=()=>{seq.splice(n,1);re();};a.appendChild(t);});if(!seq.length)a.appendChild(h("span","tiny","Kelimelere sırayla dokun."));
  ord.forEach(i=>{const t=h("button","tk",esc(ws[i]));t.type="button";t.disabled=seq.includes(i);t.onclick=()=>{seq.push(i);re();};b.appendChild(t);});w.append(a,b);return w;}
