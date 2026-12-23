/* Buvard · Enquêtes: belgeli dosyaların ekranı.
   Kalıcı durum S.dos[id]: st = biten görev, pins = deftere alınan satırlar, note, ok = kendi başına ve ilk denemede,
   as = ipucuyla ya da sonraki denemede, cur = yarım görev (deneme, ipucu, yazılan cevap, açık belgeler), hy / h0 = şimdiki ve ilk tahmin,
   sol = çözüme bakarak, h = ipucu, mk = zorlayan konular, sec = etkin süre, done = gün, first = ilk bitirişin sonucu,
   res = görev görev sonuç (0 kendi başına, 1 destekle, 2 çözüme bakarak), up = dosya yenilendiği için baştan başladı.
   Not denemeye değil dosyaya aittir: baştan çözmek ya da dosyanın yenilenmesi onu silmez */
let DS=null,dosBox=null;
const dosNew=()=>({st:0,pins:[],note:"",ok:0,as:0,sol:0,h:0,mk:[],sec:0});
const dosOf=d=>S.dos[d.id]||dosNew();
/* "görev 4 / 7 · 5 kanıt" */
const dosWhere=d=>{const s=dosOf(d),n=s.pins.length;return "Görev "+Math.min(d.steps.length,s.st+1)+" / "+d.steps.length+(n?" · "+n+" kanıtın":"")+(s.note?(n?" ve ":" · ")+"notun var":"");};
const dosDone=d=>{const s=S.dos[d.id];return !!s&&!!(s.done||s.first);};
/* süre: iki dokunuş arası en çok 90 saniye sayılır, masada unutulan telefon süreyi şişirmez */
let dosT=0;
function dosSet(d,f){const s=S.dos[d.id]||(S.dos[d.id]=dosNew()),t=Date.now();s.v=d.v||1;if(dosT&&!s.done)s.sec=Math.round((s.sec||0)+Math.min(90,(t-dosT)/1000));dosT=t;f(s);save();return s;}
const dosDocs=(d,st)=>d.docs.filter(x=>(x.after||0)<=st);
const dosLine=(d,k)=>{const [a,b]=k.split("."),x=d.docs.find(y=>y.id===a);return x&&x.s[b]?{doc:x,l:x.s[b]}:null;};
/* biten "işaretle" görevlerinin damgaları */
function dosMarks(d,st){const m={};d.steps.slice(0,st).forEach(x=>{if(x.t==="mark")x.pair.forEach(k=>{m[k]=x.stamp;});});return m;}

/* dosya başka sekmede değişti: görev ilerlediyse güncel görev açılır, yalnızca not ya da işaret değiştiyse onlar tazelenir */
function dosSync(){
  const d=dosBox.d,s=dosOf(d),tab=DS.tab;
  if(s.st!==DS.at){DS=dosLoad(d);DS.tab=tab;vRead();toast("Bu vakaya başka bir sekmede devam etmişsin. Son kaldığın görev açıldı.");return true;}
  if(document.hasFocus()){dosDraw();if(document.activeElement!==dosBox.book.querySelector(".dnote"))dosBook();dosSeg();return false;}
  if(DS.last==null&&!s.done){const y=DS.y;DS=dosLoad(d);DS.tab=tab;DS.y=y;dosTask0();}
  dosSeg();dosDraw();dosBook();return false;
}
/* ekrandaki görev artık güncel değilse yanıt işlenmez */
const dosStale=()=>{const a=DS.at;pull();if(dosOf(dosBox.d).st===a)return false;if(DS.at===a)dosSync();return true;};

/* yarım görevi kaydeder: dosyadan çıkıp dönmek ne ipucunu ne yanlış denemeyi ne de yazdığın cevabı siler */
function dosKeep(){
  if(!DS||!dosBox||dosBox.d.id!==DS.id)return;const d=dosBox.d,s=S.dos[d.id],on=o=>Object.keys(o||{}).filter(k=>o[k]);if(s&&s.done)return;
  const c={i:dosOf(d).st,d:on(DS.open),r:on(DS.seen),v:on(DS.heard)};
  /* kopya şart: aynı diziyi paylaşırsak aşağıdaki karşılaştırma değişikliği göremez, kayıt diske yazılmaz */
  if(DS.last==null)Object.assign(c,{t:DS.tries,h:DS.hint,b:on(DS.bad),o:[...(DS.ord||[])],q:[...DS.seq],m:{...DS.map},x:DS.txt||"",p:DS.place||"",l:[...DS.sel],w:DS.who||""});
  if(!s&&!c.r.length&&!c.t&&!c.h&&!c.q.length&&!c.x&&!c.p&&!on(c.m).length)return;
  if(s&&JSON.stringify(s.cur)===JSON.stringify(c))return;dosSet(d,q=>{q.cur=c;});
}
function dosLoad(d){
  const s=dosOf(d),D={id:d.id,tab:"doc",open:{},seen:{},sel:[],bad:{},seq:[],map:{},txt:"",place:"",who:"",ord:null,hint:0,tries:0,msg:"",last:null,heard:{},y:{},again:!!s.first&&!s.done,at:s.st},c=s.cur,x=d.steps[s.st];
  if(!c)return D;const set=(o,a)=>(Array.isArray(a)?a:[]).forEach(k=>{o[k]=1;});set(D.open,c.d);set(D.seen,c.r);set(D.heard,c.v);
  if(!x||c.i!==s.st)return D;
  D.tries=c.t>0?c.t:0;D.hint=Math.max(0,Math.min(x.h.length,c.h||0));
  /* içerik değiştiyse eski sıralama yeni seçeneklere uymaz, o zaman yalnızca deneme ve ipucu sayısı kalır */
  const all=x.t==="match"?x.a.map(p=>p[1]):x.t==="build"?sentWords(x.a).map((w,i)=>i):x.o?x.o.split("|"):null,same=a=>Array.isArray(a)&&a.length===all.length&&all.every(k=>a.includes(k));
  if(all&&same(c.o)){D.ord=[...c.o];D.seq=(Array.isArray(c.q)?c.q:[]).filter((k,i,a)=>all.includes(k)&&a.indexOf(k)===i);if(x.o)(Array.isArray(c.b)?c.b:[]).forEach(k=>{if(all.includes(k))D.bad[k]=1;});
    if(x.t==="match")x.a.forEach(p=>{if(all.includes((c.m||{})[p[0]]))D.map[p[0]]=c.m[p[0]];});}
  if(typeof c.x==="string")D.txt=c.x;if(PLACES.some(p=>p.id===c.p))D.place=c.p;if(PEOPLE.some(p=>p.id===c.w))D.who=c.w;D.sel=(Array.isArray(c.l)?c.l:[]).filter(k=>s.pins.includes(k));
  return D;
}
function vDossier(d){
  if(!DS||DS.id!==d.id)DS=dosLoad(d);dosT=Date.now();
  view.className="wrap two dos";view.dataset.dt=DS.tab;
  const back=h("button","back","← Vakalar");back.onclick=()=>{rOpen=-1;DS=null;vRead();};view.appendChild(back);
  const seg=h("div","seg dseg");seg.setAttribute("role","group");seg.setAttribute("aria-label","Vaka görünümü");
  const left=h("div","dcol dl-docs"),right=h("div","dcol dl-task"),task=h("section","card task"),book=h("section","card book");
  const head=h("header","dhead","<p class=\"eyebrow\">Vaka "+(DOSSIERS.indexOf(d)+1)+" · <span lang=\"fr\">Belle-Rive</span></p><h1 class=\"fr\">"+esc(d.title)+"</h1><p class=\"dtr\">"+esc(d.tr)+"</p>"+(dosOf(d).done?"":"<p class=\"gorev\"><b>Ne arıyorsun?</b> "+esc(d.soru)+"</p>")+"<p class=\"fr casep\">"+d.intro.map(s=>gloss(s.fr,s.i)).join(" ")+"</p>");
  /* daha önce çözülen dosyalardan tanıdık kişiler */
  if(!dosOf(d).done){const kn=d.who.map(id=>{const q=DOSSIERS.filter(x=>x!==d&&dosDone(x)&&(MEM[id]||{})[x.id]).pop();return q&&"<li><b class=\"fr\" lang=\"fr\">"+PEOPLE.find(p=>p.id===id).n.split(" ")[0]+"</b> "+MEM[id][q.id]+"</li>";}).filter(Boolean);
    if(kn.length)head.appendChild(h("div","mem","<p>Tanıdık yüz"+(kn.length>1?"ler":"")+"</p><ul>"+kn.join("")+"</ul>"));}
  glossBind(head,d);const docs=h("div","docs");left.append(head,docs);right.append(h("h1","sr mh",esc(d.title)),task,book);view.append(seg,left,right);
  dosBox={d,seg,docs,task,book};
  dosSeg();dosDraw();dosTask();dosBook();
}
function dosTab(t){const m=view.parentElement;DS.y[DS.tab]=m.scrollTop;DS.tab=t;view.dataset.dt=t;dosSeg();m.scrollTop=DS.y[t]||0;}
function dosShow(id){DS.open[id]=1;if(!wide())dosTab("doc");const el=dosBox.docs.querySelector("[data-doc=\""+id+"\"]");if(el){el.open=true;el.scrollIntoView({block:"start"});}}
function dosSeg(){const {d,seg}=dosBox,s=dosOf(d);seg.innerHTML="";
  [["doc","Belgeler "+dosDocs(d,s.st).length+(dosDocs(d,s.st).length<d.docs.length?"/"+d.docs.length:"")],["task",s.done?"Rapor":"Görev "+Math.min(d.steps.length,s.st+(DS.last==null?1:0))+" / "+d.steps.length],["book","Kanıtlarım"+(s.pins.length?" "+s.pins.length:"")]].forEach(o=>{
    const b=h("button",DS.tab===o[0]?"on":"",o[1]);b.type="button";b.setAttribute("aria-pressed",DS.tab===o[0]);b.onclick=()=>dosTab(o[0]);seg.appendChild(b);});}

/* şimdi ne yapılacak: okunmamış belge varsa onu, yoksa görevi gösterir */
function dosCoach(){
  const {d,docs}=dosBox,s=dosOf(d),c=docs.querySelector(".coach");if(!c)return;const l=dosDocs(d,s.st),un=l.filter(x=>!DS.seen[x.id]);c.innerHTML="";
  c.appendChild(h("p","",un.length?s.st?"Yeni belge geldi. Göreve geçmeden önce onu oku.":"Önce belgeleri oku. Okunan: "+(l.length-un.length)+" / "+l.length:wide()?"Belgeleri okudun. Görevin sağda, takılırsan belgelere geri dön.":"Belgeleri okudun. Şimdi göreve geç, takılırsan buraya geri dön."));
  {const n=d.docs.length-l.length;if(n&&!un.length)c.appendChild(h("p","tiny","Sen ilerledikçe "+n+" belge daha gelecek."));}
  if(un.length){const b=h("button","say","Sıradaki: "+un[0].t);b.type="button";b.onclick=()=>dosShow(un[0].id);c.appendChild(b);}
  const go=docs.querySelector(".btn.dgo");if(go)go.classList.toggle("ghost",un.length>0);
}
/* belgeler ve ifadeler: her satır deftere alınabilir */
function dosDraw(){
  const {d,docs}=dosBox,s=dosOf(d),mk=dosMarks(d,s.st);docs.innerHTML="";
  if(s.up&&!s.done)docs.appendChild(h("p","tip","Bu vakaya yeni görevler eklendi, o yüzden baştan başlıyor. Notun ve ilk belgelerden aldığın satırlar duruyor."));
  if(!s.done){docs.appendChild(h("div","coach"));dosCoach();}
  dosDocs(d,s.st).forEach(x=>{
    const hit=x.s.some((l,j)=>mk[x.id+"."+j]),nw=(x.after||0)===s.st&&s.st>0&&!s.done,c=h("details","dossec"+(hit?" hit":"")+(!s.done&&!DS.seen[x.id]?" new":""));c.dataset.doc=x.id;
    c.innerHTML="<summary>"+x.t+"<span>"+(nw?"<b class=\"pill on\">yeni belge</b> ":"")+x.w+"</span></summary>";
    c.open=!!DS.open[x.id];if(c.open)DS.seen[x.id]=1;if(c.classList.contains("new"))c.querySelector("summary").insertAdjacentHTML("afterbegin","<i class=\"dot\" title=\"okunmadı\"></i>");
    c.addEventListener("toggle",()=>{if(!DS||DS.id!==d.id)return;DS.open[x.id]=c.open;if(c.open){DS.seen[x.id]=1;c.classList.remove("new");}dosCoach();dosKeep();});
    const a=h("div","doc "+x.kind);
    if(x.n)a.appendChild(h("p","dwho","<b>"+esc(x.n)+"</b> <span lang=\"fr\">"+esc(x.r)+"</span>"));
    /* sesli mesaj önce dinlenir; ses yoksa ya da istenirse metin açılır */
    let hide=false;
    if(x.kind==="vocal"){hide=canSpeak&&!noFrVoice()&&!DS.heard[x.id]&&!s.done;
      if(canSpeak){const r=h("div","row"),p=sayBtn(x.s.map(l=>plainFr(l.fr)).join(" "),"Mesajı dinle");r.appendChild(p);
        if(hide){const t=h("button","say","Metni göster");t.type="button";t.onclick=()=>{DS.heard[x.id]=1;dosKeep();dosDraw();};r.appendChild(t);}a.appendChild(r);}}
    if(!hide)x.s.forEach((l,j)=>{const key=x.id+"."+j,sms=x.kind==="sms",head=l.c==="h"||l.c==="k";
      const row=h("div","ln"+(l.me?" me":"")+(l.c?" "+l.c:"")+(s.pins.includes(key)?" on":"")+(mk[key]?" mk":""));
      row.appendChild(h("p",sms?"bub"+(l.me?" me":""):"dl"+(l.c?" "+l.c:""),(sms?"<span class=\"sp\">"+esc(l.sp)+"</span>":"")+(x.kind==="panneau"&&!l.c?l.fr.split(" | ").map(q=>"<span>"+esc(q)+"</span>").join(""):gloss(l.fr,l.i))+(l.p?"<span class=\"pr\">"+l.p+"</span>":"")));
      if(mk[key])row.appendChild(h("span","dstamp",mk[key]));
      if(!head&&!s.done){const b=h("button","pinb");b.type="button";b.title="Kanıta ekle";
        const set=()=>{const on=dosOf(d).pins.includes(key);b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",(on?"Kanıtlardan çıkar: ":"Kanıta ekle: ")+dosTxt(l));row.classList.toggle("on",on);};
        b.onclick=()=>{dosPin(d,key);set();};set();row.appendChild(b);}
      a.appendChild(row);});
    glossBind(a,d);c.appendChild(a);docs.appendChild(c);});
  if(!s.done){const b=h("button","btn dgo","Göreve geç");b.onclick=()=>dosTab("task");docs.appendChild(b);dosCoach();}
}
function dosPin(d,key){dosSet(d,s=>{const i=s.pins.indexOf(key);if(i>=0){s.pins.splice(i,1);DS.sel=DS.sel.filter(k=>k!==key);}else s.pins.push(key);});
  dosSeg();dosBook();const x=d.steps[dosOf(d).st];if(x&&(x.t==="mark"||x.t==="show")&&DS.last==null)dosTask();}

/* defter: alınan satırlar ve kendi notun */
const dosTxt=l=>nb(plainFr(l.fr).replace(/ \| /g," · "))+(l.p?" "+l.p:"");
const HYP=["Biri yalan söylüyor.","Bir bilgi yanlış ya da eski.","Bir karışıklık olmuş.","Henüz bilmiyorum."];
/* satırdaki ilk saat, dakika olarak (« 19 h 15 ») */
const dosHour=l=>{const m=/(\d{1,2}) h(?: (\d\d))?/.exec((l.sp||"")+" "+plainFr(l.fr));return m?+m[1]*60+(+m[2]||0):null;};
function dosBook(){
  const {d,book}=dosBox,s=dosOf(d);book.innerHTML="<h2>Kanıtlarım</h2>";
  /* damgaladığın çiftler: iki satır ve aralarındaki bağ */
  d.steps.slice(0,s.st).filter(x=>x.t==="mark").forEach(x=>{const [a,b]=x.pair.map(k=>dosLine(d,k)),ln=q=>"<p><small>"+q.doc.t+"</small><span class=\"fr\" lang=\"fr\">"+esc(dosTxt(q.l))+"</span></p>";
    book.appendChild(h("div","pairb",ln(a)+"<b>"+x.stamp+"</b>"+ln(b)));});
  const done=new Set(d.steps.slice(0,s.st).filter(x=>x.t==="mark").flatMap(x=>x.pair));let ks=s.pins.filter(k=>!done.has(k)||!s.done);
  if(!ks.length&&!done.size)book.appendChild(h("p","lead","Bazı görevler senden kanıt ister. Belgede önemli bulduğun satırın yanındaki yuvarlağa dokun, burada toplanır."));
  else if(ks.length){
    if(d.day&&ks.length>1){const b=h("button","say",DS.clk?"Aldığım sırayla göster":"Saate göre diz");b.type="button";b.onclick=()=>{DS.clk=!DS.clk;dosBook();};book.appendChild(b);
      if(DS.clk){const t=k=>{const v=dosHour(dosLine(d,k).l);return v==null?1e9:v;};ks=ks.slice().sort((a,b)=>t(a)-t(b));}}
    const u=h("ul","pins"+(DS.clk&&d.day?" clk":""));ks.forEach(k=>{const x=dosLine(d,k);if(!x)return;const m=DS.clk&&d.day?dosHour(x.l):null,li=h("li","",(DS.clk&&d.day?"<b class=\"hr\">"+(m==null?"saat yok":Math.floor(m/60)+"."+String(m%60).padStart(2,"0"))+"</b>":"")+"<small>"+x.doc.t+(x.l.sp?" · "+esc(x.l.sp):"")+"</small><button type=\"button\" class=\"fr go\" lang=\"fr\" title=\"Belgede göster\">"+esc(dosTxt(x.l))+"</button>");li.querySelector(".go").onclick=()=>dosShow(x.doc.id);
      if(!s.done){const b=h("button","x","×");b.type="button";b.setAttribute("aria-label","Kanıtlardan çıkar: "+dosTxt(x.l));b.onclick=()=>{dosPin(d,k);dosDraw();};li.appendChild(b);}u.appendChild(li);});book.appendChild(u);}
  if(!s.done){const g=h("div","hyp");g.setAttribute("role","group");g.setAttribute("aria-label","Şu anki tahminin");g.appendChild(h("h3","","Sence ne oldu?"));g.appendChild(h("p","tiny","İstersen tahminini seç. Vaka bitince gerçekle karşılaştırırsın."));
    HYP.forEach((t,i)=>{const b=h("button",s.hy===i?"on":"",t);b.type="button";b.setAttribute("aria-pressed",s.hy===i);b.onclick=()=>{dosSet(d,q=>{q.hy=i;if(q.h0==null)q.h0=i;});keepFocus(book,dosBook);};g.appendChild(b);});
    book.appendChild(g);}
  const ta=h("textarea","fld dnote");ta.rows=2;ta.placeholder="Kendi notun";ta.setAttribute("aria-label","Kendi notun");ta.value=s.note||"";ta.oninput=()=>dosSet(d,q=>{q.note=ta.value;});book.appendChild(ta);
}

/* görevler */
function dosNext(){Object.assign(DS,{sel:[],bad:{},seq:[],map:{},txt:"",place:"",who:"",say:null,gave:0,ord:null,hint:0,tries:0,msg:"",last:null});}
/* üç sonuç ayrı tutulur: kendi başına, destekli (ipucu ya da ikinci deneme), çözüme bakarak.
   Karneye ilk cevap işlenir; ipucuyla gelen doğru orada destekli sayılır. Dosyayı yeniden çözmek puan yazmaz. */
function dosRight(d,x,gave){
  if(dosStale())return;const first=DS.tries===0,alone=first&&!DS.hint&&!gave,i=dosOf(d).st,k=x.k||"lec";
  if(!gave&&!DS.again&&x.t!=="show"){if(!first)bump(k,false);else if(DS.hint)S.help[k]=(S.help[k]||0)+1;else bump(k,true);}
  if(!DS.again&&x.t!=="show")skill(x.b,alone);
  const s=dosSet(d,q=>{q.st=i+1;delete q.cur;delete q.up;(q.res=q.res||[])[i]=x.t==="show"?null:alone?0:gave?2:1;if(alone)q.ok++;else if(gave)q.sol=(q.sol||0)+1;else q.as=(q.as||0)+1;if(!alone&&x.k&&!(q.mk=q.mk||[]).includes(x.k))q.mk.push(x.k);
    if(q.st===d.steps.length){q.done=today();if(!q.first)q.first={ok:q.ok,h:q.h,sol:q.sol||0,d:q.done,n:q.st};did("read",{m:"dos",id:d.id});}});
  DS.gave=gave;
  DS.last=i;DS.msg="";d.docs.forEach(y=>{if((y.after||0)===s.st&&s.st>0)DS.open[y.id]=1;});
  dosKeep();dosDraw();dosBook();dosSeg();dosTask();
}
/* üç ipucundan sonra hâlâ çıkmıyorsa açıklamalı çözüm */
function dosSol(d,x){const f=t=>"<b class=\"fr\" lang=\"fr\">"+esc(t)+"</b>";
  return x.t==="ask"?f(x.o.split("|")[0]):x.t==="mark"?x.pair.map(k=>{const l=dosLine(d,k);return l.doc.t+": "+f(dosTxt(l.l));}).join("<br>"):x.t==="order"?x.o.split("|").map((o,i)=>(i+1)+". "+f(o)).join("<br>"):x.t==="match"?x.a.map(p=>f(p[0]+" → "+p[1])).join("<br>"):x.t==="show"?f(PEOPLE.find(p=>p.id===x.a[0]).n)+" · "+f(dosTxt(dosLine(d,x.a[1]).l)):x.t==="map"?f(PLACES.find(p=>p.id===x.a).n):f(x.t==="fill"?x.a[0]:x.a);}
function dosWrong(msg){if(dosStale())return;DS.tries++;DS.msg=msg;dosTask();}
/* kanıt gösterilen kişinin cevabı */
function dosSay(d,x,n){const q=x.re[n],p=PEOPLE.find(y=>y.id===q[0]),b=h("div","says",portrait(p)+"<div><small>"+esc(p.n)+"</small><p class=\"fr\">"+gloss(q[2],x.say[n].i)+"</p></div>");glossBind(b,d);return b;}
function dosTask(){
  const {task}=dosBox,inn=KBD&&task.contains(document.activeElement);
  keepFocus(task,dosTask0);dosKeep();
  /* görev bitince klavye odağı açıklamadan sonraki düğmeye geçer */
  if(inn&&DS.last!=null){const b=task.querySelector(".btn");if(b)b.focus({preventScroll:true});}
}
function dosTask0(){
  const {d,task}=dosBox,s=dosOf(d),N=d.steps.length;task.innerHTML="";DS.at=s.st;
  const dots=h("p","dots");d.steps.forEach((x,i)=>dots.appendChild(h("i",i<s.st?"ok":i===s.st?"on":"")));dots.setAttribute("aria-hidden","true");task.appendChild(dots);
  /* az önce çözülen görevin açıklaması */
  if(DS.last!=null){const x=d.steps[DS.last],nd=d.docs.filter(y=>(y.after||0)===DS.last+1);
    task.appendChild(h("p","dq"+(x.t==="ask"||x.t==="fill"?" fr":""),nb(x.q)));
    task.appendChild(h("div","fb ok","<b>"+(x.t==="ask"?"<span class=\"fr\" lang=\"fr\" style=\"display:inline;color:inherit\">"+esc(x.o.split("|")[0])+"</span>":DS.gave?"Çözüm":{mark:"Kanıtladın.",order:"Sıra doğru.",match:"Eşleşti.",map:"Doğru yer.",show:"İşe yaradı."}[x.t]||"<span class=\"fr\" lang=\"fr\" style=\"display:inline;color:inherit\">"+esc(x.t==="fill"?x.q.replace("___",x.a[0]):x.a)+"</span>")+"</b>"+(DS.gave?"<span>"+dosSol(d,x)+"</span>":"")+"<span>"+x.e+"</span>"));
    if(x.t==="show"&&!DS.gave)task.appendChild(dosSay(d,x,0));
    nd.forEach(y=>{const b=h("button","newdoc","<b>Yeni belge</b><span>"+y.t+" · "+y.w+"</span>");b.type="button";b.onclick=()=>dosShow(y.id);task.appendChild(b);});
    const nx=h("button","btn stk",s.done?"Raporu aç":"Sonraki görev");nx.onclick=()=>{dosNext();dosSeg();dosTask();if(!wide())view.parentElement.scrollTop=0;};task.appendChild(nx);return;}
  if(s.done)return dosReport(d,s,task);
  const x=d.steps[s.st];
  task.appendChild(h("p","qh","Görev "+(s.st+1)+" / "+N));task.appendChild(h("p","dq"+(x.t==="ask"||x.t==="fill"?" fr":""),nb(x.q)));
  if(x.t==="ask"){const os=x.o.split("|");DS.ord=DS.ord||shuffle(os);const box=h("div","opts");
    DS.ord.forEach(o=>{const b=h("button","opt"+(DS.bad[o]?" wrong":""),nb(esc(o)));b.type="button";b.lang="fr";b.disabled=!!DS.bad[o];
      b.onclick=()=>{if(o===os[0])return dosRight(d,x);DS.bad[o]=1;dosWrong(x.no&&x.no[o]||"Bu değil. Hangi satırın cevabı desteklediğine bir daha bak.");};box.appendChild(b);});task.appendChild(box);
  }else if(x.t==="mark"){
    if(s.pins.length<2){task.appendChild(h("p","lead",(s.pins.length?"Bir kanıt buldun, bir tane daha seç.":"Henüz kanıtın yok.")+" Belgelerde satırın yanındaki yuvarlağa dokun."));
      const b=h("button","btn ghost dgo","Belgelere dön");b.onclick=()=>dosTab("doc");task.appendChild(b);
    }else{if(s.pins.length===2)DS.sel=s.pins.slice();DS.sel=DS.sel.filter(k=>s.pins.includes(k));
      if(s.pins.length>2)task.appendChild(h("p","tiny","Kanıtlarından ikisini seç."));
      const box=h("div","opts");s.pins.forEach(k=>{const l=dosLine(d,k);if(!l)return;const on=DS.sel.includes(k),b=h("button","opt"+(on?" sel":""),"<small>"+l.doc.t+"</small><span lang=\"fr\">"+esc(dosTxt(l.l))+"</span>");b.type="button";b.setAttribute("aria-pressed",on);
        b.onclick=()=>{DS.sel=on?DS.sel.filter(z=>z!==k):DS.sel.concat(k).slice(-2);DS.msg="";dosTask();};box.appendChild(b);});task.appendChild(box);
      const b=h("button","btn stampb stk",(x.stamp==="KANIT"?"KANIT":"ÇELİŞKİ")+" damgasını bas");b.disabled=DS.sel.length!==2;
      b.onclick=()=>{const good=DS.sel.filter(k=>x.pair.includes(k));if(good.length===2)return dosRight(d,x);
        const w=DS.sel.find(k=>!x.pair.includes(k)&&x.no&&x.no[k]);
        dosWrong((w?x.no[w]:x.stamp==="KANIT"?"Bu iki satır soruyu cevaplamaya yetmiyor.":"Bu iki satır birbiriyle çelişmiyor.")+(good.length===1?" Öteki satır doğru.":""));};task.appendChild(b);}
  }else if(x.t==="show"){const f=h("div","faces pick");f.setAttribute("role","group");f.setAttribute("aria-label","Kime göstereceksin?");
    x.who.forEach(id=>{const p=PEOPLE.find(q=>q.id===id),on=DS.who===id,b=h("button","face"+(on?" on":""),portrait(p)+"<span>"+esc(p.n.split(" ")[0])+"</span>");b.type="button";b.setAttribute("aria-pressed",on);b.onclick=()=>{DS.who=id;DS.say=null;dosTask();};f.appendChild(b);});task.appendChild(f);
    if(!s.pins.length){task.appendChild(h("p","lead","Henüz kanıtın yok. Belgelerde göstermek istediğin satırın yanındaki yuvarlağa dokun."));const b=h("button","btn ghost dgo","Belgelere dön");b.onclick=()=>dosTab("doc");task.appendChild(b);}
    else{DS.sel=DS.sel.filter(k=>s.pins.includes(k)).slice(-1);const box=h("div","opts");s.pins.forEach(k=>{const l=dosLine(d,k);if(!l)return;const on=DS.sel.includes(k),b=h("button","opt"+(on?" sel":""),"<small>"+l.doc.t+"</small><span lang=\"fr\">"+esc(dosTxt(l.l))+"</span>");b.type="button";b.setAttribute("aria-pressed",on);b.onclick=()=>{DS.sel=[k];DS.say=null;dosTask();};box.appendChild(b);});task.appendChild(box);
      task.appendChild(h("p","tiny","Başka bir satır göstermek istersen önce belgelerden kanıtlarına ekle."));
      const b=h("button","btn","Göster");b.disabled=!DS.who||!DS.sel.length;b.onclick=()=>{const k=DS.sel[0];if(DS.who===x.a[0]&&k===x.a[1])return dosRight(d,x);
        let n=x.re.findIndex(q=>q[0]===DS.who&&q[1]===k);if(n<0)n=x.re.findIndex(q=>q[0]===DS.who&&!q[1]);DS.say=n;dosTask();};task.appendChild(b);}
    /* burada yanlış cevap yok: herkes bir şey söyler, deneme sayılmaz */
    if(DS.say!=null)task.appendChild(dosSay(d,x,DS.say));
  }else if(x.t==="match"){const rs=DS.ord=DS.ord||shuffle(x.a.map(p=>p[1]));DS.map=DS.map||{};const u=h("div","match");
    x.a.forEach(([l])=>{const w=h("label","","<span class=\"fr\" lang=\"fr\">"+esc(l)+"</span>"),se=h("select","fld");se.lang="fr";se.innerHTML="<option value=\"\">…</option>"+rs.map(o=>"<option"+(DS.map[l]===o?" selected":"")+">"+esc(o)+"</option>").join("");
      se.onchange=()=>{DS.map[l]=se.value;dosKeep();b.disabled=x.a.some(p=>!DS.map[p[0]]);};w.appendChild(se);u.appendChild(w);});task.appendChild(u);
    const b=h("button","btn","Kontrol et");b.disabled=x.a.some(p=>!DS.map[p[0]]);b.onclick=()=>{const n=x.a.filter(p=>DS.map[p[0]]===p[1]).length;if(n===x.a.length)return dosRight(d,x);dosWrong(n?n+" eşleşme doğru. Ötekileri yeniden dene.":"Henüz doğru eşleşme yok. Belgelere bir daha bak.");};task.appendChild(b);
  }else if(x.t==="map"){const w=h("div","mapw");w.innerHTML=townMap({sel:DS.place,from:x.from});task.append(w,mapTools(w,()=>DS.place||x.from));mapBind(w,id=>{DS.place=id;DS.msg="";dosTask();});mapFocus(w,DS.place||x.from);
    const pl=PLACES.find(q=>q.id===DS.place),b=h("button","btn",pl?"Burası: "+pl.n:"Haritada bir yere dokun");b.disabled=!pl;b.onclick=()=>DS.place===x.a?dosRight(d,x):dosWrong(x.no&&x.no[DS.place]||"Yol tarifi buraya çıkmıyor. Baştan takip edip yeniden dene.");task.appendChild(b);
    const se=h("select","fld");se.setAttribute("aria-label","Yeri listeden seç");se.innerHTML="<option value=\"\">Ya da listeden seç</option>"+PLACES.map(q=>"<option value=\""+q.id+"\""+(q.id===DS.place?" selected":"")+">"+esc(q.n)+"</option>").join("");se.onchange=()=>{DS.place=se.value;DS.msg="";dosTask();};task.appendChild(se);
  }else if(x.t==="fill"){if(x.qt)task.appendChild(h("p","tiny",x.qt));const w=h("form","inp");w.innerHTML="<input type=\"text\" autocomplete=\"off\" autocapitalize=\"off\" autocorrect=\"off\" spellcheck=\"false\" lang=\"fr\" aria-label=\"Cevabın\"><button class=\"btn\">Kontrol et</button>";const inp=w.firstChild;inp.value=DS.txt||"";inp.oninput=()=>{DS.txt=inp.value;dosKeep();};
    w.onsubmit=e=>{e.preventDefault();const v=inp.value;if(!v.trim())return;const r=checkText(v,x.a);if(r.ok)return dosRight(d,x);dosWrong(r.near||"« "+esc(v.trim())+" » olmadı.");};task.append(w,accBar(inp));
  }else if(x.t==="build"){const ws=sentWords(x.a);DS.ord=DS.ord||shuffle(ws.map((q,i)=>i));task.appendChild(tileBox(ws,DS.ord,DS.seq,()=>{DS.msg="";dosTask();}));
    const b=h("button","btn","Kontrol et");b.disabled=DS.seq.length<ws.length;b.onclick=()=>{const v=DS.seq.map(i=>ws[i]);if(v.every((q,i)=>q===ws[i]))return dosRight(d,x);let k=0;while(v[k]===ws[k])k++;DS.seq=DS.seq.slice(0,k);dosWrong(k?"İlk "+k+" kelime yerinde, devamını yeniden kur.":"Cümle başka bir kelimeyle başlıyor.");};task.appendChild(b);
  }else{const os=x.o.split("|");DS.ord=DS.ord||shuffle(os);const box=h("div","opts order");
    DS.ord.forEach(o=>{const n=DS.seq.indexOf(o),b=h("button","opt"+(n>=0?" sel":""),"<b class=\"let\">"+(n>=0?n+1:"·")+"</b><span lang=\"fr\">"+nb(esc(o))+"</span>");b.type="button";b.setAttribute("aria-label",(n>=0?(n+1)+". sırada: ":"Sırasız: ")+o);
      b.onclick=()=>{if(n>=0)DS.seq.splice(n,1);else DS.seq.push(o);DS.msg="";dosTask();};box.appendChild(b);});
    task.appendChild(h("p","tiny","En erken olandan başlayıp sırayla dokun."));task.appendChild(box);
    const b=h("button","btn","Kontrol et");b.disabled=DS.seq.length<os.length;b.onclick=()=>{let k=0;while(k<os.length&&DS.seq[k]===os[k])k++;if(k===os.length)return dosRight(d,x);
      DS.seq=DS.seq.slice(0,k);dosWrong(k?"İlk "+k+" tanesi doğru sırada, gerisine yeniden bak.":"İlk olay bu değil.");};task.appendChild(b);}
  /* telefonda sekme değiştirmeden defterine bakabilsin */
  if(!/^(mark|show)$/.test(x.t)&&s.pins.length){const g=h("details","dpeek dgo","<summary>Topladığın kanıtlar<span>"+s.pins.length+"</span></summary>"),u=h("ul","pins");s.pins.forEach(k=>{const l=dosLine(d,k);if(l)u.appendChild(h("li","","<small>"+l.doc.t+"</small><span class=\"fr\" lang=\"fr\">"+esc(dosTxt(l.l))+"</span>"));});g.open=!!DS.pk;g.ontoggle=()=>{DS.pk=g.open;};g.appendChild(u);task.appendChild(g);}
  if(!/^(mark|show)$/.test(x.t)){const b=h("button","back dgo","Belgelere bak");b.type="button";b.onclick=()=>dosTab("doc");task.appendChild(b);}
  if(DS.msg){const m=h("p","fb no",DS.msg);m.setAttribute("role","alert");task.appendChild(m);reveal(m);}
  if(DS.hint){const u=h("ol","hints");x.h.slice(0,DS.hint).forEach(t=>u.appendChild(h("li","",t)));task.appendChild(u);}
  if(DS.hint<x.h.length){const b=h("button","back","İpucu"+(DS.hint?" daha":"")+" ("+(DS.hint+1)+" / "+x.h.length+")");b.type="button";b.onclick=()=>{if(dosStale())return;DS.hint++;dosSet(d,q=>{q.h++;});dosTask();};task.appendChild(b);}
  else{const b=h("button","back","Çözümü göster");b.type="button";b.onclick=()=>dosRight(d,x,1);task.appendChild(b);}
}
/* kapanan dosya: sonuç, son sahne, vakanın kelimeleri, kısa çalışma */
function dosReport(d,s,c){
  c.classList.add("solved");
  c.insertAdjacentHTML("beforeend","<div class=\"stamp\" lang=\"fr\" aria-hidden=\"true\"><span>Dossier</span><span>clos</span></div><h2>Vaka kapandı</h2><p class=\"fr casep\">"+d.end.map(l=>gloss(l.fr,l.i)).join(" ")+"</p>");
  glossBind(c,d);
  const N=s.n||d.steps.length,sol=s.sol||0,mn=Math.max(1,Math.round((s.sec||0)/60)),cell=(a,b)=>"<div><dt>"+a+"</dt><dd>"+b+"</dd></div>";
  c.appendChild(h("dl","rep",cell("Kendi başına",s.ok+" / "+N)+cell("Destekle",s.as||Math.max(0,N-s.ok-sol))+(sol?cell("Çözüme bakarak",sol):"")+cell("İpucu",s.h)+cell("Süre",mn+" dk")));
  if(s.n)c.appendChild(h("p","tnote","Sen çözdükten sonra bu vakaya "+(d.steps.length-s.n)+" görev eklendi. Sonucun olduğu gibi duruyor, yenisi için vakayı baştan çözebilirsin."));
  if(s.h0!=null)c.appendChild(h("p","",s.h0===d.th?"İlk tahminin tuttu: “"+HYP[d.th]+"”":"İlk tahminin “"+HYP[s.h0]+"” idi. Gerçek: “"+HYP[d.th]+"”"));
  if(s.first&&s.first.d!=null&&DS.again)c.appendChild(h("p","tiny","İlk çözüşün: "+s.first.ok+(s.first.n?" / "+s.first.n:" görev kendi başına")));
  {const l=dosLine(d,d.cl[0]);c.appendChild(h("h3","","Kararı değiştiren satır"));c.appendChild(h("div","keyl","<small>"+l.doc.t+"</small><p class=\"fr\" lang=\"fr\">"+esc(dosTxt(l.l))+"</p><p>"+d.cl[1]+"</p>"));}
  c.appendChild(h("h3","","Gerçekte ne oldu?"));c.appendChild(h("ol","tlog",d.time.map(t=>"<li><b>"+esc(t[0])+"</b><span class=\"fr\" lang=\"fr\">"+esc(t[1])+"</span></li>").join("")));
  c.appendChild(h("h3","","Tanıştıkların"));const pw=h("div","faces");d.who.forEach(id=>{const p=PEOPLE.find(q=>q.id===id),b=h("button","face",portrait(p)+"<span>"+esc(p.n.split(" ")[0])+"</span>");b.type="button";b.onclick=()=>{rSub="kisi";pSel=id;rOpen=-1;rMode="ali";DS=null;vRead();view.parentElement.scrollTop=0;};pw.appendChild(b);});c.appendChild(pw);
  c.appendChild(h("h3","","Bu vakanın kelimeleri"));
  c.appendChild(h("ul","dwords",d.words.map(w=>"<li><span class=\"fr\" lang=\"fr\">"+esc(w[0])+"</span><span>"+esc(w[1])+"</span></li>").join("")));
  const miss=()=>{const k=new Set(allCards().map(v=>v.fr));return d.words.filter(w=>!k.has(w[0]));},ab=h("button","btn",""),set=()=>{const n=miss().length;ab.textContent=n?n+" kelimeyi kartlarıma ekle":"Kelimeler kartlarında";ab.disabled=!n;};
  ab.onclick=()=>{miss().forEach(w=>S.custom.push({fr:w[0],tr:w[1],ex:w[2],exTr:w[3]}));save();set();};set();c.appendChild(ab);
  /* öneri yalnızca gözlenen zorluğa dayanır; ölçülmeyen konu eksik gibi sunulmaz */
  {const w={};(s.res||[]).forEach((r,i)=>{const b=(d.steps[i]||{}).b;if(b&&r)w[b]=(w[b]||0)+r;});const b=Object.keys(w).sort((a,z)=>w[z]-w[a])[0];
    if(b)c.appendChild(h("p","tnote","En çok ipucu kullandığın beceri: <b>"+SKILLS[b]+"</b>."));}
  const hard=(s.mk||[]).filter(q=>TOPICS[q]),k=hard[0]||d.topics.slice().sort((a,b)=>(S.top[a]?recent(a):1)-(S.top[b]?recent(b):1))[0],tq=h("button","btn ghost","5 soru: "+TOPICS[k]);
  c.appendChild(h("p","lead",(hard.length?"En çok burada takıldın: ":"Bu vakada en sık karşına çıkan konu: ")+"<b>"+topH(k)+"</b>. Beş soruyla "+(hard.length?"üstünden geç.":"pekiştirebilirsin.")));tq.onclick=()=>startQuiz("top:"+k);c.appendChild(tq);
  {const g=GAZ.findIndex(x=>x.id===d.id),gs=g<0?"":gazState(GAZ[g]);
   if(/new|read|olay|week/.test(gs)){const b=h("button","btn ghost",gs==="new"?"Kasabanın gazetesi bu olayı yazdı, haberi oku":"Gazetedeki haberine dön");b.type="button";b.onclick=()=>openRead("gaz",g);c.appendChild(b);}
   if(gs==="wait")c.appendChild(h("p","tnote","<span class=\"fr\" lang=\"fr\">Le Petit Belle-Rive</span> bu olayı yarın yazacak. Haberin altında, öğrendiğini başka bir olayda deneyebileceğin kısa bir soru da olacak."));}
  c.appendChild(trBlock({s:d.s},"Vakanın Türkçesi"));
  const i=DOSSIERS.indexOf(d),n=DOSSIERS.findIndex((x,j)=>j!==i&&!dosDone(x));
  if(n>=0){const b=h("button","btn ghost","Sıradaki vaka: ");b.appendChild(h("span","fr",esc(DOSSIERS[n].title)));b.onclick=()=>{DS=null;rOpen=n;vRead();view.parentElement.scrollTop=0;};c.appendChild(b);}
  const re=h("button","back","Vakayı baştan çöz");re.onclick=()=>{const f=s.first;S.dos[d.id]=Object.assign(dosNew(),{first:f,v:d.v||1,note:s.note||""});save();DS=null;vRead();view.parentElement.scrollTop=0;};c.appendChild(re);
}
/* Dosyalar sekmesinin listesi: dosyalar, harita, kişiler, gazete */
let rSub="dos",mSel="",pSel="";
/* her vakanın defter kenarına çizilmiş küçük nesnesi */
const DART={cle:'<circle cx="13" cy="24" r="8"/><circle cx="13" cy="24" r="2.5"/><path d="M21 24h22M36 24v7M42 24v6"/>',sacs:'<path d="M5 20h17v18H5zM9 20v-4a4.5 4.5 0 0 1 9 0v4M26 24h17v18H26zM30 24v-4a4.5 4.5 0 0 1 9 0v4"/>',violon:'<path d="M24 14c-6 0-8 5-5 9-4 2-6 5-6 9 0 6 5 10 11 10s11-4 11-10c0-4-2-7-6-9 3-4 1-9-5-9zM24 14V4M20 6h8M19 29v5M29 29v5M24 25v12"/>',voisin:'<path d="M8 16h32v24H8zM8 16l5-7h22l5 7M20 16v8h8v-8M29 34h7"/>',demain:'<path d="M24 14C20 10 14 10 6 11v26c8-1 14-1 18 3 4-4 10-4 18-3V11c-8-1-14-1-18 3zM24 14v26M32 10.5V24l3.5-3.5L39 24V10.6"/>',chef:'<path d="M5 26h38l-5 13H10zM7 26c2-9 9-13 17-13s15 4 17 13M16 22l4-5M24 21v-5M32 22l-4-5"/>',tableau:'<path d="M7 15h34v26H7zM24 5L13 15M24 5l11 10"/><path d="M13 21h22v14H13z" stroke-dasharray="3 3"/>'};
const dosArt=id=>DART[id]?"<svg class=\"dart\" viewBox=\"0 0 48 48\" aria-hidden=\"true\">"+DART[id]+"</svg>":"";
const LVL=["","Kolay","Orta","Zor"];
function dosCard(d){const i=DOSSIERS.indexOf(d),s=S.dos[d.id],dn=dosDone(d),half=s&&!s.done&&(s.st>0||!s.first),b=h("button","dcard"+(dn?" done":""),"<small>Vaka "+(i+1)+" · "+LVL[d.lv]+"</small><strong class=\"fr\" lang=\"fr\">"+esc(d.title)+"</strong><span>"+esc(d.soru)+"</span><small>"+(half?dosWhere(d):"yaklaşık "+d.min+" dk")+"</small><em>"+(half?"Devam et":dn?"Çözüldü":"Vakayı aç")+"</em>"+dosArt(d.id));
  b.type="button";b.onclick=()=>{rMode="dos";rOpen=i;DS=null;vRead();view.parentElement.scrollTop=0;};return b;}
function dosList(item){
  const sg=h("div","seg");sg.setAttribute("role","group");sg.setAttribute("aria-label","Belle-Rive");
  [["dos","Vakalar"],["harita","Harita"],["kisi","Kişiler"],["gaz","Gazete"]].forEach(o=>{const b=h("button",rSub===o[0]?"on":"",o[1]);b.type="button";b.setAttribute("aria-pressed",rSub===o[0]);b.onclick=()=>{rSub=o[0];vRead();};sg.appendChild(b);});view.appendChild(sg);
  if(rSub==="harita")return vMap();if(rSub==="kisi")return vPeople();if(rSub==="gaz")return gazList();
  view.appendChild(h("p","lead","Belle-Rive, nehir kıyısında küçük bir kasaba. Burada olanları Fransızca belgeleri okuyarak çözüyorsun."));
  /* tek öneri öne çıkar: yarım kalan vaka, yoksa sıradaki */
  const k=DOSSIERS.filter(dosDone).length,half=DOSSIERS.find(d=>S.dos[d.id]&&!S.dos[d.id].done&&!S.dos[d.id].first),nx=half||DOSSIERS.find(d=>!dosDone(d)),
    how=()=>h("ol","nasil","<li><b>Belgeleri oku.</b> Mesajlar, ilanlar, tanık ifadeleri. Bilmediğin kelimeye dokun, Türkçesi çıkar.</li><li><b>Görevleri çöz.</b> Her görev seni olayın cevabına bir adım yaklaştırır.</li><li><b>Takılırsan ipucu al.</b> Her görevin üç ipucu var, yanlış cevap vakayı bitirmez.</li>");
  if(nx){const c=h("section","card vnext","<small>"+(half?"Yarım kalan vakan":k?"Sıradaki vakan":"Buradan başla")+"</small><h2 class=\"fr\" lang=\"fr\">"+esc(nx.title)+"</h2><p>"+esc(nx.soru)+"</p><p class=\"tiny\">"+LVL[nx.lv]+" · yaklaşık "+nx.min+" dk"+(half?" · "+dosWhere(nx):"")+"</p>"+dosArt(nx.id)),b=h("button","btn",half?"Kaldığın yerden devam et":"Vakayı başlat");
    b.type="button";b.onclick=()=>{rMode="dos";rOpen=DOSSIERS.indexOf(nx);DS=null;vRead();view.parentElement.scrollTop=0;};c.appendChild(b);view.appendChild(c);}
  if(k)view.appendChild(h("p","vsay","<span aria-hidden=\"true\">"+DOSSIERS.map(d=>"<i"+(dosDone(d)?" class=\"on\"":"")+"></i>").join("")+"</span>"+(k<DOSSIERS.length?k+" / "+DOSSIERS.length+" vaka çözüldü":"Bütün vakaları çözdün")));
  if(!k){const c=h("section","card","<h2>Vaka nasıl çözülür?</h2>");c.appendChild(how());view.appendChild(c);}
  const g=h("div","dgrid");view.appendChild(h("h2","lsec",nx?"Öteki vakalar":"Vakalar"));if(nx)view.appendChild(h("p","lead","Sıra zorunlu değil, merak ettiğini açabilirsin."));DOSSIERS.filter(d=>d!==nx).forEach(d=>g.appendChild(dosCard(d)));view.appendChild(g);
  if(k){const c=h("details","card","<summary>Vaka nasıl çözülür?</summary>");c.appendChild(how());view.appendChild(c);}
  view.appendChild(h("h2","lsec","Yalancıyı bul"));view.appendChild(h("p","lead","Üç kişi konuşuyor, biri yalan söylüyor. Kesin bilinenlerle karşılaştırıp onu bul. Her biri 2-3 dakika."));
  CASES.forEach((c,i)=>{const r=S.alibi[c.id];item(c.title,"★".repeat(c.lv)+"☆".repeat(3-c.lv)+" · "+c.sub,r?"çözüldü":"yeni",r,i);});
}
/* ---- harita ekranı (çizim: js/carte.js) ---- */
/* yerin bugünkü küçük olayı: dört günde bir başa döner */
const jourOf=id=>JOURS[id][today()%JOURS[id].length];
function vMap(){
  const marks={};PLACES.forEach(p=>{const ds=DOSSIERS.filter(d=>d.loc.includes(p.id));if(!ds.length)return;const n=ds.filter(d=>!dosDone(d)).length;marks[p.id]=n?["yeni",n+" vaka bekliyor",n]:["ok","vakalar çözüldü"];});
  const half=DOSSIERS.find(d=>S.dos[d.id]&&!dosDone(d)),hot=half?half.loc:[];
  view.appendChild(h("p","lead","Bir yere dokun: bugün orada ne olduğunu oku, hangi vakaların geçtiğini gör."+(half?" Kesik çerçeveli yerler yarım kalan vakanda geçiyor.":"")));
  const w=h("div","mapw");w.innerHTML=townMap({sel:mSel,marks,hot});const L=h("div","hcol"),R=h("div","hcol"),G=h("div","hgrid");G.append(L,R);view.classList.add("har");view.appendChild(G);L.append(w,mapTools(w,()=>mSel||"marche"));const box=h("section","card soft mplace");box.setAttribute("aria-live","polite");
  const show=id=>{mSel=id;w.querySelectorAll(".pl").forEach(g=>{const on=g.dataset.p===id;g.classList.toggle("on",on);g.setAttribute("aria-pressed",on);});
    const p=PLACES.find(q=>q.id===id);box.hidden=!p;if(!p)return;const jr=jourOf(id),ds=DOSSIERS.filter(d=>d.loc.includes(id)),pp=PEOPLE.filter(q=>q.at===id&&met(q));
    box.innerHTML="<h2 class=\"fr\" lang=\"fr\">"+esc(p.n)+"</h2><p class=\"lead\">"+p.tr+"</p><p class=\"fr\" lang=\"fr\">"+esc(p.fr)+"</p><h3>Bugün burada</h3><p class=\"fr jour\" lang=\"fr\">"+gloss(jr[0],0)+"</p><details><summary>Türkçesi</summary><p>"+p.ftr+"</p><p>"+esc(jr[1])+"</p></details>"+(pp.length?"<p class=\"tiny\">Burada bulabilirsin: "+pp.map(q=>esc(q.n)).join(", ")+"</p>":"");
    glossBind(box.querySelector(".jour"),{s:[{fr:jr[0],tr:jr[1]}]});
    ds.forEach(d=>box.appendChild(dosCard(d)));if(!ds.length)box.appendChild(h("p","tiny","Burada geçen bir vaka henüz yok."));};
  /* telefonda bilgi haritanın altında kalıyor: dokununca adı görünecek kadar yukarı kay */
  const peek=()=>{const m=view.parentElement,d=box.getBoundingClientRect().top-(m.getBoundingClientRect().bottom-170);if(d>0)m.scrollBy({top:d,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});};
  mapBind(w,id=>{show(id);peek();});R.appendChild(box);show(mSel);mapFocus(w,mSel||"marche");
  const l=h("details","card plst","<summary>Yerlerin listesi</summary>"),u=h("ul","plist");PLACES.forEach(p=>{const li=h("li"),b=h("button","back","<span class=\"fr\" lang=\"fr\">"+esc(p.n)+"</span>");b.type="button";b.onclick=()=>{show(p.id);mapFocus(w,p.id);box.scrollIntoView({block:"nearest"});};li.append(b,h("small","",p.tr));u.appendChild(li);});l.appendChild(u);R.appendChild(l);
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
  const k=PEOPLE.filter(met).length;view.appendChild(h("p","lead",k?PEOPLE.length+" kişiden "+k+" tanesiyle tanıştın.":"Belle-Rive'de "+PEOPLE.length+" kişi yaşıyor. Vakaları çözdükçe tanışırsın."));
  const pl=h("div","plist");if(k)view.appendChild(pl);
  PEOPLE.filter(met).forEach(p=>{const ds=DOSSIERS.filter(d=>d.who.includes(p.id)&&dosDone(d)),c=h("details","card perso","<summary>"+portrait(p)+"<b class=\"fr\" lang=\"fr\">"+esc(p.n)+"</b><span>"+p.jt+"</span></summary><p class=\"fr\" lang=\"fr\">"+esc(p.a+" ans, "+p.j+". "+p.fr)+"</p><p class=\"lead\">"+p.a+" yaşında, "+p.jt+". "+p.tr+"</p><p class=\"tiny\">"+p.rel+" · "+esc(PLACES.find(q=>q.id===p.at).n)+"</p><ul class=\"pmem\">"+ds.map(d=>"<li><span class=\"fr\" lang=\"fr\">"+esc(d.title)+"</span>"+((MEM[p.id]||{})[d.id]?"<small>"+MEM[p.id][d.id]+"</small>":"")+"</li>").join("")+"</ul>");
    if(p.id===pSel)c.open=true;pl.appendChild(c);if(p.id===pSel)requestAnimationFrame(()=>c.scrollIntoView({block:"center"}));});pSel="";
  /* tanışılmayanlar: adını söylemeden merak uyandıran küçük bir ipucu, tanışma sırasıyla */
  const fd=p=>DOSSIERS.findIndex(d=>d.who.includes(p.id)),open=i=>{rMode="dos";rOpen=i;DS=null;vRead();view.parentElement.scrollTop=0;};
  let un=PEOPLE.filter(p=>!met(p)).sort((a,b)=>fd(a)-fd(b));if(!un.length)return;
  /* hiç dosya çözülmediyse gölgelerden önce tek bir yüz: ilk dosyada yardım isteyen kişi */
  if(!k){const p=PEOPLE.find(x=>x.id===DOSSIERS[0].who[0]),c=h("section","card ilk",portrait(p)+"<div><h2 class=\"fr\" lang=\"fr\">"+esc(p.n)+"</h2><p class=\"lead\">"+p.a+" yaşında, "+p.jt+". İlk vakada senden yardım istiyor.</p></div>"),b=h("button","btn","İlk vakayı aç");b.type="button";b.onclick=()=>open(0);c.appendChild(b);view.appendChild(c);un=un.filter(x=>x!==p);}
  view.appendChild(h("h2","lsec","Henüz tanışmadıkların"));
  const g=h("div","dgrid");un.forEach(p=>{const i=fd(p),d=DOSSIERS[i],b=h("button","sakin",portrait(null,1)+"<span><b>"+(p.q||p.jt)+"</b><small><span class=\"fr\" lang=\"fr\">"+esc(d.title)+"</span> vakasını çözünce tanışırsın</small></span>");b.type="button";b.onclick=()=>open(i);g.appendChild(b);});view.appendChild(g);
}
/* ---- kasaba gazetesi: çözülen dosya ertesi gün haber olur. İlk gün çözülenler beklemez, ödülü o gün gelir ---- */
const gazT=id=>{const q=S.dos[id]||{};return (q.first||{}).d||q.done||0;},gazDay0=()=>Math.min(...DOSSIERS.map(d=>gazT(d.id)||1e9));
function gazState(g){const s=S.dos[g.id];if(!s||!(s.done||s.first))return "lock";const t=gazT(g.id);return t>=today()&&t!==gazDay0()?"wait":!S.gaz[g.id]?"new":["olay","week"][tfNext(g)]||"read";}
/* sıradaki yeni olay: n = 0 dosyanın ertesi günü, 1 yedinci gün (ilki geciktiyse ondan sonraki gün); d açılacağı gün. Haberin okunmasından bağımsızdır */
function gazEv(g){const t=gazT(g.id),r=S.tf[g.id]||[];return !t||r[1]?null:!r[0]?{n:0,d:t+1}:{n:1,d:Math.max(t+7,(r[0].d||0)+1)};}
/* bugün çözülebilecek olay: 0, 1 ya da -1 */
function tfNext(g){const x=gazEv(g);return x&&x.d<=today()?x.n:-1;}
/* bekleyen olaylar, en çok geciken önce */
const gazDue=()=>GAZ.map((g,i)=>({g,i,x:gazEv(g)})).filter(q=>/olay|week/.test(gazState(q.g))).sort((a,b)=>a.x.d-b.x.d);
function gazHead(n){return "<p class=\"mast\" lang=\"fr\">Le Petit Belle-Rive</p><p class=\"mastl\"><span lang=\"fr\">Le journal de la ville</span><span>"+n+"</span></p>";}
function gazList(){
  const c=h("section","gazf",gazHead(GAZ.filter(g=>/read|new|week|olay/.test(gazState(g))).length+" / "+GAZ.length+" haber"));view.appendChild(c);
  c.appendChild(h("p","lead","Belle-Rive’de çözdüğün her vaka kasabanın gazetesinde haber olur."));
  {const n=GAZ.filter(g=>tfNext(g)>=0&&!/lock|wait/.test(gazState(g))).length;if(n)c.appendChild(h("p","tnote",n+" yeni olay seni bekliyor."));}
  /* tanıtım sayısı: ilk dosyadan önce de gazetenin ne olduğu görülür */
  if(!GAZ.some(g=>!/lock|wait/.test(gazState(g)))){const a=h("article","gaz0","<small>Tanıtım sayısı</small><h2 class=\"fr\" lang=\"fr\">"+esc(GAZ0.title)+"</h2><p class=\"fr gtx\" lang=\"fr\">"+GAZ0.s.map((x,i)=>gloss(x.fr,i)).join(" ")+"</p>");glossBind(a,GAZ0);a.appendChild(trBlock(GAZ0,"Türkçesi"));c.appendChild(a);}
  GAZ.forEach((g,i)=>{const st=gazState(g),d=DOSSIERS.find(x=>x.id===g.id);if(st==="lock")return;if(st==="wait"){c.appendChild(h("div","gazi off","<strong>Yarınki sayıda</strong><small><span class=\"fr\" lang=\"fr\">"+esc(d.title)+"</span> vakasının haberi yazılıyor</small>"));return;}
    const r=S.gaz[g.id],b=h("button","gazi","<strong class=\"fr\" lang=\"fr\">"+esc(g.title)+"</strong><small>"+g.sub+" · "+(r?"haber "+r.s+" / "+r.n:"okunmadı")+(tfNext(g)>=0?" · <b>yeni olay hazır</b>":"")+"</small>");b.type="button";b.onclick=()=>{rMode="gaz";rOpen=i;vRead();view.parentElement.scrollTop=0;};c.appendChild(b);});
  /* çıkmamış haberler tek satırda: hepsini kilitli kart olarak dizmek boş gazete hissi veriyordu */
  const lk=GAZ.filter(g=>gazState(g)==="lock"),q=lk.length&&DOSSIERS.findIndex(d=>lk.some(g=>g.id===d.id));
  if(lk.length){const e=h("div","gazn","<p>"+(lk.length===GAZ.length?"İlk haberini okumak için bir vaka çöz.":"Çıkacak "+lk.length+" haber daha var. Sıradaki için bir vaka çöz.")+"</p>"),b=h("button","btn","<span class=\"fr\" lang=\"fr\">"+esc(DOSSIERS[q].title)+"</span> vakasını aç");b.type="button";b.onclick=()=>{rMode="dos";rOpen=q;DS=null;vRead();view.parentElement.scrollTop=0;};e.appendChild(b);c.appendChild(e);}
  c.appendChild(h("p","tiny","İlk gün çözdüğün vakaların haberi hemen, sonrakilerin haberi ertesi gün çıkar. Ertesi gün ve bir hafta sonra haberin altında yeni bir soru açılır."));
}
function vGaz(g){
  const back=h("button","back","← Gazete");back.onclick=()=>{rOpen=-1;rSub="gaz";vRead();};view.appendChild(back);
  const a=h("article","doc journal gazp",gazHead("par Noé Dubois")+"<h1 class=\"fr\" lang=\"fr\">"+esc(g.title)+"</h1>"),p=h("p","fr gtx",g.s.map(x=>gloss(x.fr,x.i)).join(" "));a.appendChild(p);glossBind(a,g);
  if(canSpeak)a.appendChild(sayBtn(g.s.map(x=>plainFr(x.fr)).join(" "),"Haberi dinle"));
  const ad=h("div","gad","<small>Küçük ilan</small><p class=\"fr\" lang=\"fr\">"+esc(g.ad[0])+"</p>"),t=h("button","back","Türkçesi");t.type="button";t.onclick=()=>t.replaceWith(h("p","tiny",g.ad[1]));ad.appendChild(t);a.appendChild(ad);
  view.appendChild(a);const ev=tfNext(g),top=S.gaz[g.id]&&ev>=0,R=h("div","dcol gzr"),ec=ev>=0?tfCard(g,ev):null;if(top)R.appendChild(ec);R.appendChild(quizBlock(g,S.gaz));
  if(ec&&!top)R.appendChild(ec);[0,1].forEach(n=>{const r=(S.tf[g.id]||[])[n];if(r)R.appendChild(tfOld(g,n,r));});if(!ec)R.appendChild(h("p","tiny",tfWhen(g)));
  view.appendChild(R);view.appendChild(trBlock(g,"Türkçesi"));
  /* olay için gelindiyse doğrudan ona inilir */
  if(top){const hd=ec.querySelector("h2");hd.tabIndex=-1;setTimeout(()=>{if(!hd.isConnected)return;ec.scrollIntoView({block:"start"});hd.focus({preventScroll:true});},0);}
}
/* sıradaki olayın günü */
function tfWhen(g){const x=gazEv(g),t=today();if(!x)return "Bu vakanın iki olayını da çözdün.";return x.d<=t+1?"Yarın bu haberin altında yeni bir olay seni bekliyor.":"Sıradaki yeni olay "+dayTr(x.d)+" günü açılacak.";}
/* yeni olay: dosyadaki düşünceyi başka bir durumda sorar */
function tfCard(g,n){
  const x=TF[g.id][n],T0={s:[{fr:x.c,tr:x.ct}]},c=h("section","card tfc","<h2>"+(n?"İkinci yeni olay":"Yeni bir olay")+"</h2><p class=\"lead\">"+(n?"Vakada öğrendiğini yeni bir olayda bir daha dene.":"Vakada öğrendiğini burada dene.")+"</p><p class=\"fr casep\" lang=\"fr\">"+gloss(x.c,0)+"</p>");glossBind(c,T0);
  c.appendChild(qEl({t:"m",k:x.k||"lec",q:x.q,o:x.o.split("|"),a:0,e:x.e,hint:x.h,from:"v:"+g.id+n},ok=>{const r=(S.tf[g.id]||[]).slice();r[n]={d:today(),ok:ok?1:0};for(let i=0;i<n;i++)if(!r[i])r[i]={d:0,ok:0};S.tf[g.id]=r;skill(x.b,ok);did("read",{m:"gaz",id:g.id});save();c.appendChild(h("p","tiny",x.ct));c.appendChild(h("p","tnote",tfWhen(g)));const q=gazDue()[0];if(q){const b=h("button","btn ghost","Bekleyen olay: ");b.type="button";b.appendChild(h("span","fr",esc(q.g.title)));b.onclick=()=>openRead("gaz",q.i);c.appendChild(b);}}));return c;}
function tfOld(g,n,r){const x=TF[g.id][n],d=h("details","card");d.innerHTML="<summary>"+(n?"İkinci yeni olay":"Yeni olay")+"<span>"+(r.ok?"doğru bildin":"yanlış bildin")+"</span></summary><p class=\"fr\" lang=\"fr\">"+esc(plainFr(x.c))+"</p><p class=\"tiny\">"+x.ct+"</p><p><span class=\"fr\" lang=\"fr\">"+x.q+"</span><br>→ <b class=\"fr\" lang=\"fr\">"+esc(x.o.split("|")[0])+"</b></p><p class=\"tiny\">"+x.e+"</p>";return d;}
/* günün vakası: yarım dosya, yoksa kısa vakalarla dönüşümlü yeni dosya */
function dosDaily(){
  const gi=GAZ.findIndex(g=>gazState(g)==="new");if(gi>=0)return ["gaz",gi,"Gazeteyi oku",GAZ,3];
  const gw=gazDue()[0];if(gw)return ["gaz",gw.i,gw.x.n&&today()-gazT(gw.g.id)<14?"Geçen haftaki vakayla ilgili yeni bir soru":gazT(gw.g.id)===today()-1?"Dünkü vakayla ilgili yeni bir soru":"Çözdüğün vakayla ilgili yeni bir soru",GAZ,1];
  const half=DOSSIERS.findIndex(d=>S.dos[d.id]&&!S.dos[d.id].done&&!S.dos[d.id].first);if(half>=0)return ["dos",half,"Vakaya devam et",DOSSIERS,DOSSIERS[half].min];
  const nd=DOSSIERS.findIndex(d=>!S.dos[d.id]),nc=CASES.findIndex(c=>!S.alibi[c.id]),a=DOSSIERS.filter(d=>S.dos[d.id]).length,b=Object.keys(S.alibi).length;
  return nd>=0&&(nc<0||b>=2*a)?["dos",nd,"Bir vaka çöz",DOSSIERS,DOSSIERS[nd].min]:["ali",nc,"Yalancıyı bul",CASES,4];
}
/* ---- kelime taşları: cümle kurma (dosyalarda ve sınav sekmesinde) ---- */
const sentWords=t=>t.replace(/ ([!?;:»])/g,"\u00a0$1").replace(/(«) /g,"$1\u00a0").split(" ");
function tileBox(ws,ord,seq,re){const w=h("div","tiles2"),a=h("p","tline2 fr"),b=h("div","tpool");a.lang=b.lang="fr";a.setAttribute("aria-label","Kurduğun cümle");
  seq.forEach((i,n)=>{const t=h("button","tk on",esc(ws[i]));t.type="button";t.onclick=()=>{seq.splice(n,1);re();};a.appendChild(t);});if(!seq.length)a.appendChild(h("span","tiny","Kelimelere sırayla dokun."));
  ord.forEach(i=>{const t=h("button","tk",esc(ws[i]));t.type="button";t.disabled=seq.includes(i);t.onclick=()=>{seq.push(i);re();};b.appendChild(t);});w.append(a,b);return w;}
