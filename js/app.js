/* Buvard · uygulama: tema, kayıt, tekrar sistemi, ekranlar, yönlendirme */
let CATS,VOCAB,GRAMMAR,TEXTS,UN;

/* ===================== THEME ===================== */
const TKEY="buvard-theme",ROOT=document.documentElement;
/* index.html kayıtlı temayı ilk boyamadan önce koyar, sayfanın kendi değerini THEME0 içinde bırakır */
let hostTheme="THEME0" in window?window.THEME0:ROOT.getAttribute("data-theme"),themePref="sys";
try{const t=localStorage.getItem(TKEY);if(t==="light"||t==="dark")themePref=t;}catch(e){}
function applyTheme(){
  const want=themePref==="sys"?hostTheme:themePref;
  if(want){if(ROOT.getAttribute("data-theme")!==want)ROOT.setAttribute("data-theme",want);}
  else if(ROOT.hasAttribute("data-theme"))ROOT.removeAttribute("data-theme");
}
function setTheme(v){themePref=v;try{if(v==="sys")localStorage.removeItem(TKEY);else localStorage.setItem(TKEY,v);}catch(e){}applyTheme();sideSoon();view.querySelectorAll("[data-tema]").forEach(b=>{const on=b.dataset.tema===v;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);});}
try{new MutationObserver(()=>{const cur=ROOT.getAttribute("data-theme");
  if(themePref==="sys"){hostTheme=cur;return;}
  if(cur!==themePref){hostTheme=cur;applyTheme();}
}).observe(ROOT,{attributes:true,attributeFilter:["data-theme"]});}catch(e){}
applyTheme();
/* ===================== STATE ===================== */
const KEY="buvard-v1";
const def=()=>({cards:{},custom:[],ex:{},read:{},docs:{},alibi:{},dos:{},pen:{},gaz:{},help:{},pk:{},wk:{},sk:{},tf:{},tests:[],weak:{},top:{},log:{},exams:[],rev:0});
const INT=[0,1,2,4,8,16,32],TOP=INT.length-1;
const $=id=>document.getElementById(id);
/* soru kimliği sıraya değil metne bağlı: araya soru eklemek ilerlemeyi kaydırmaz */
function xk(l,x){if(x.id)return x.id;const t=x.q+"|"+(x.o?x.o[x.a]:x.a[0]);let n=5381;for(let i=0;i<t.length;i++)n=((n*33)^t.charCodeAt(i))>>>0;return x.id=l.id+":"+n.toString(36);}
/* yedek: ilerleme + varsa yarım kalan prova. Prova bellekteki son hâlinden alınır, son kaydı yazılamamış olsa da cevaplar yedeğe girer */
function backup(){const x=E&&!E.done?examPack():null;return JSON.stringify(Object.assign({},S,{meta:{v:SURUM.n,t:Date.now()}},x?{exam:x}:{}));}
/* yedeği ve kaydı aynı süzgeçten geçirir: bozuk alanları atar, eski biçimi yenisine çevirir; kullanılamazsa null */
function clean(o){
  const obj=v=>v&&typeof v==="object"&&!Array.isArray(v),num=v=>typeof v==="number"&&isFinite(v),str=v=>typeof v==="string";
  if(!obj(o)||!obj(o.cards))return null;
  const n=def(),keep=(src,ok)=>{const r={};if(obj(src))Object.keys(src).forEach(k=>{if(ok(src[k]))r[k]=src[k];});return r;};
  n.cards=keep(o.cards,c=>obj(c)&&num(c.box)&&num(c.due));Object.values(n.cards).forEach(c=>{c.box=Math.max(0,Math.min(TOP,Math.round(c.box)));});
  if(Object.keys(o.cards).length&&!Object.keys(n.cards).length)return null;
  n.custom=(Array.isArray(o.custom)?o.custom:[]).filter(c=>obj(c)&&str(c.fr)&&str(c.tr)).map(c=>({fr:c.fr,tr:c.tr,ex:str(c.ex)?c.ex:"",exTr:str(c.exTr)?c.exTr:""}));
  const ex=keep(o.ex,v=>v===0||v===1);
  UNITS.forEach(u=>u.grammar.forEach(l=>l.ex.forEach((x,i)=>{const a=l.id+"-"+i;if(a in ex){if(!(xk(l,x) in ex))ex[xk(l,x)]=ex[a];delete ex[a];}})));n.ex=ex;
  const sc=v=>obj(v)&&num(v.s)&&num(v.n);n.read=keep(o.read,sc);n.docs=keep(o.docs,sc);n.alibi=keep(o.alibi,obj);n.pen=keep(o.pen,sc);n.gaz=keep(o.gaz,sc);n.help=keep(o.help,num);n.pk=keep(o.pk,v=>Array.isArray(v)&&num(v[0])&&num(v[1]));n.wk=keep(o.wk,v=>Array.isArray(v)&&num(v[0])&&num(v[1]));n.sk=keep(o.sk,v=>Array.isArray(v)&&num(v[0])&&num(v[1]));n.tf=keep(o.tf,Array.isArray);
  n.dos=keep(o.dos,v=>obj(v)&&num(v.st)&&Array.isArray(v.pins));
  Object.keys(n.dos).forEach(k=>{const d=DOSSIERS.find(x=>x.id===k),v=n.dos[k];if(!d){delete n.dos[k];return;}
    if((v.v||1)!==(d.v||1)&&!v.done){n.dos[k]=Object.assign(dosNew(),{v:d.v||1,note:str(v.note)?v.note:"",pins:v.pins.filter(x=>{const q=str(x)&&dosLine(d,x);return q&&!q.doc.after;}),up:v.st>0?1:0},obj(v.first)?{first:v.first}:{});return;}
    /* bitmiş dosyaya sonradan görev eklenirse bitmiş kalır */
    const old=v.done&&(v.v||1)!==(d.v||1);if(old){v.st=d.steps.length;if(!num(v.n))v.n=Math.max(Array.isArray(v.res)?v.res.length:0,(v.ok||0)+(v.as||0)+(v.sol||0))||null;}
    const q=n.dos[k]={v:d.v||1,as:num(v.as)?v.as:0,sol:num(v.sol)?v.sol:0,sec:num(v.sec)?v.sec:0,mk:Array.isArray(v.mk)?v.mk.filter(str):[],st:Math.max(0,Math.min(d.steps.length,Math.round(v.st))),pins:v.pins.filter(x=>str(x)&&dosLine(d,x)),note:str(v.note)?v.note:"",ok:num(v.ok)?v.ok:0,h:num(v.h)?v.h:0};if(q.st===d.steps.length)q.done=num(v.done)?v.done:1;if(obj(v.first)&&num(v.first.ok))q.first=v.first;if(obj(v.cur)&&num(v.cur.i)&&!q.done)q.cur=v.cur;if(Array.isArray(v.res))q.res=v.res.slice(0,d.steps.length).map(z=>z===0||z===1||z===2?z:null);if(v.up)q.up=1;if(num(v.n)&&v.n<d.steps.length&&q.done)q.n=v.n;["hy","h0"].forEach(z=>{if(v[z]>=0&&v[z]<=3)q[z]=v[z];});});
  n.top=keep(o.top,v=>Array.isArray(v)&&num(v[0])&&num(v[1]));n.log=keep(o.log,v=>str(v)&&/^[01]{1,20}$/.test(v));n.weak=keep(o.weak,v=>str(v)||(obj(v)&&str(v.r)));
  /* metni değişen sorunun eski kaydı güncel soruya geçer; ikinci kez okununca değişecek bir şey kalmaz */
  Object.keys(ESKI).forEach(k=>{if(!(k in n.weak))return;const y=ESKI[k],w=n.weak[k];delete n.weak[k];if(!(y in n.weak)||w.b&&!n.weak[y].b)n.weak[y]=obj(w)?Object.assign({},w,{r:y.split("\t")[1]}):w;});
  n.exams=(Array.isArray(o.exams)?o.exams:[]).filter(e=>sc(e)&&num(e.d));n.days=(Array.isArray(o.days)?o.days:[]).filter(num);
  if(obj(o.day)&&num(o.day.d)){n.day=Object.assign({rev:0,nw:0,ex:0,read:0},keep(o.day,num));if(obj(o.day.rd)&&str(o.day.rd.m)&&str(o.day.rd.id))n.day.rd={m:o.day.rd.m,id:o.day.rd.id};}
  const N=["rev","unit","guess","nohint","rate","bk","strict","conf","pl","all","okn","lv","an","os","duz"],T=["dir","size"];
  N.forEach(k=>{if(num(o[k]))n[k]=o[k];});T.forEach(k=>{if(str(o[k]))n[k]=o[k];});
  /* tanımadığı alan daha yeni bir sürümündür: silmez, taşır. Eski sekme ya da eski sürüm yeni kaydı bozmaz */
  Object.keys(o).forEach(k=>{if(!(k in n)&&!N.concat(T,"exam","meta","day").includes(k))n[k]=o[k];});
  return n;
}
let S,lastRaw=null;
/* uyarılar ayrı tutulur: s ilerleme, x prova, b bozuk kayıt, v ses. Bir kayıt düzelince yalnızca kendi uyarısı kalkar */
const WARN={};
function warn(k,t){if(t)WARN[k]=t;else if(!WARN[k])return;else delete WARN[k];const m=[WARN.s,WARN.x,WARN.b,WARN.v].filter(Boolean)[0]||"",b=$("savebar");b.textContent=m;b.hidden=!m;}
/* Progress lives only in this browser's localStorage; nothing is sent anywhere.
   rev counts saves and is used when a backup is loaded. */
/* sol menüdeki gün sayacı ve tema düğmesi her kayıttan sonra tazelenir */
let sideT=0;function sideSoon(){clearTimeout(sideT);sideT=setTimeout(side,0);}
function save(){sideSoon();S.rev=(S.rev||0)+1;try{const j=JSON.stringify(S);localStorage.setItem(KEY,j);lastRaw=j;warn("s","");return true;}
  catch(e){warn("s","İlerlemen kaydedilemiyor: tarayıcı depolamaya izin vermiyor ya da depolama alanı dolu. Gizli sekmedeysen normal sekmede aç, Ayarlar’dan yedek indir.");return false;}}
function syncText(){return "İlerlemen yalnızca bu cihazdaki tarayıcıda saklanıyor. Başka cihaza geçmek için yedeği kullan.";}
/* yedek yüklenirken sayfa kapandıysa önceki ilerleme tam hâliyle geri gelir (bkLoad işi bitince p işaretini siler) */
{const k=KEY+"-onceki";try{const o=JSON.parse(localStorage.getItem(k)||"null");if(o&&o.p===1&&o.b){const x=JSON.parse(o.b).exam;localStorage.setItem(KEY,o.b);if(x)localStorage.setItem("buvard-exam",JSON.stringify(x));else localStorage.removeItem("buvard-exam");localStorage.removeItem(k);}}catch(e){}}
{ /* kayıt okunamıyorsa üzerine yazmadan önce bir kopyasını sakla */
  let r=null;try{r=localStorage.getItem(KEY);}catch(e){}
  lastRaw=r;let o=null;if(r){try{o=clean(JSON.parse(r));}catch(e){}
    if(!o){try{localStorage.setItem(KEY+"-bozuk",r);}catch(e){}setTimeout(()=>warn("b","Kayıtlı ilerlemen okunamadı, bir kopyası saklandı. Yedeğin varsa Ayarlar’dan yükleyebilirsin."),0);}}
  S=o||def();
}
/* başka sekmede çalışılırsa oradaki kayıt buraya da geçer, sekmeler birbirini ezmez.
   Olay geç kalabilir: her dokunuştan önce kayda bir daha bakılır, yanıt hep en son hâlin üstüne yazılır */
function adopt(raw){if(!raw||raw===lastRaw)return;let o=null;try{o=clean(JSON.parse(raw));}catch(x){}
  if(!o)return;const u=UN;lastRaw=raw;S=o;S.unit=u;applySize();const r=location.hash.slice(1)||"accueil";
  if(r==="dosyalar"&&rMode==="dos"&&DS&&dosBox&&dosBox.task.isConnected)dosSync();
  else if(r==="accueil"&&!$("sheet").classList.contains("open")&&!view.querySelector("details.setts[open]"))vHome();}
const pull=()=>{try{adopt(localStorage.getItem(KEY));}catch(e){}};
window.addEventListener("storage",e=>{if(e.key===KEY)adopt(e.newValue);else if(e.key===EKEY)exSync(e.newValue);});
["pointerdown","keydown","focus"].forEach(k=>window.addEventListener(k,e=>{if(e.target===window||k!=="focus")pull();},true));
/* klavyeyle mi geziliyor: ekran yeniden çizilince odak yalnızca o zaman taşınır */
let KBD=false;window.addEventListener("keydown",()=>{KBD=true;},true);window.addEventListener("pointerdown",()=>{KBD=false;},true);
function keepFocus(root,f){const q="button,input,select,textarea,summary,a",a=document.activeElement,i=KBD&&root.contains(a)?[...root.querySelectorAll(q)].indexOf(a):-1;f();
  if(i<0)return;const l=[...root.querySelectorAll(q)],ok=x=>x&&!x.disabled&&x.offsetParent,n=ok(l[i])?l[i]:l.slice(i).concat(l.slice(0,i).reverse()).find(ok);if(n)n.focus({preventScroll:true});}
const SIZES=[["n","Normal"],["b","Büyük"],["x","Çok büyük"]];
function applySize(){ROOT.setAttribute("data-size",S.size||"n");ROOT.toggleAttribute("data-dur",S.an===0);ROOT.toggleAttribute("data-duz",S.duz===1);}
applySize();
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
/* günün sayaçları: plan bunlara bakar; hafta satırı için çalışılan günler tutulur */
function day(){const t=today();if(!S.day||S.day.d!==t)S.day={d:t,rev:0,nw:0,ex:0,read:0};return S.day;}
/* k boşsa sayaç artmaz, yalnızca günün çalışıldığı yazılır (okunuş soruları) */
function did(k,x){const d=day();if(k)d[k]++;if(x)S.day.rd=x;const t=today();S.days=(S.days||[]).filter(d=>d>t-60);if(!S.days.includes(t))S.days.push(t);}
const view=$("view");
function h(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function allCards(){return ALLV.concat(S.custom.map(c=>({fr:c.fr,tr:c.tr,ex:c.ex||"",exTr:c.exTr||"",cat:-1})));}
function norm(s){return s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g," ").replace(/\s*'\s*/g,"'").replace(/[\s.!?…]+$/,"").trim();}
function bare(s){return norm(s).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/œ/g,"oe").replace(/æ/g,"ae");}
let uid=0;

/* ===================== QUESTION WIDGET ===================== */
/* aksan anlamı ya da çekimi değiştiriyorsa hata sayılır: arrivés/arrives, à/a, où/ou, dû/du */
const TRQ=/[ığşĞŞİ]|ne demek|[Hh]angi|doğru|cümle|Tamamla|yaz:|Birleştir|\byap\b|cevapla|söyleniyor/;
/* sondaki Türkçe ipucu: “(benim)”, “(aynı fikirde)” */
const TRP=/ \((benim|senin|onun|bizim|sizin|onların|nasıl|herhangi biri|peyniri|erkek|hiçbir şey|aynı fikirde)\)$/;
function qHtml(q,tr){const p=TRP.exec(q);if(p){const r=qHtml(q.slice(0,p.index),tr);return {fr:r.fr,html:r.html+" <span class=\"ipc\" lang=\"tr\">("+p[1]+")</span>"};}
  const t=nb(esc(q));if(/^(Cümleyi kur|Dinle|(Fransızca|Yazıyla) yaz:)/.test(q)||tr&&!/«/.test(q))return {fr:0,html:t};if(!tr&&!TRQ.test(q))return {fr:1,html:t};const f=x=>"<span class=\"fr\" lang=\"fr\">"+x+"</span>";
  return {fr:0,html:/«/.test(t)?t.replace(/«[^»]*»/g,f):t.replace(/^([^:]{3,60}:) (.+)$/,(m,a,b)=>a+" "+f(b))};}
/* cevap: Türkçeyse düz yazı, Fransızcaysa Fransızca yazı tipi ve dil bilgisiyle */
const ansT=(x,tr,g)=>"<"+(g||"b")+(tr?"":" class=\"fr\" lang=\"fr\"")+">"+esc(x)+"</"+(g||"b")+">";
function accentMatters(v,a){const x=norm(v).split(/[\s'-]+/),y=norm(a).split(/[\s'-]+/);
  return y.some((w,i)=>x[i]!==w&&bare(x[i]||"")===bare(w)&&(/é(e|s|es)?$/.test(w)||/é(e|s|es)?$/.test(x[i]||"")||["a","ou","du","la","sur"].includes(bare(w))));}
/* yarım kalan küçük işler: yazılıp kontrol edilmemiş cevaplar, Kırmızı Kalem'deki not, süren tur.
   Sayfa yenilenince de durur, yedeğe girmez */
const DKEY="buvard-taslak",DR0=(()=>{try{return JSON.parse(localStorage.getItem(DKEY)||"null")||{};}catch(e){return {};}})();
const DRAFT=DR0.a&&typeof DR0.a==="object"?DR0.a:{};let dT=0;
function draftNow(){clearTimeout(dT);dT=0;const k=Object.keys(DRAFT);k.slice(0,Math.max(0,k.length-40)).forEach(x=>{delete DRAFT[x];});
  const o={a:DRAFT,pk:PK&&!PK.end&&PK.x?PK:null,t:T&&!T.done?Object.assign({},T,{wrong:null,g:today()}):null};
  try{if(!k.length&&!o.pk&&!o.t)localStorage.removeItem(DKEY);else localStorage.setItem(DKEY,JSON.stringify(o));}catch(e){}}
function draftSave(){clearTimeout(dT);dT=setTimeout(draftNow,300);}
window.addEventListener("pagehide",draftNow);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")draftNow();});
/* yazılan cevabı ölçer: ok doğru, exact aksanıyla birlikte aynı, near harfler doğru ama aksan yüzünden sayılmadı */
function checkText(v,as){const exact=as.some(a=>norm(a)===norm(v)),l=as.filter(a=>bare(a)===bare(v)),soft=l.some(a=>!accentMatters(v,a)),ok=exact||(soft&&!S.strict);
  return {ok,exact,near:ok||!l.length?"":soft?"Harfler doğru, aksan eksik. Ayarlarında eksik aksan yanlış sayılıyor.":"Harfler doğru ama aksan burada kelimeyi değiştiriyor."};}
/* yazma kutusunun altındaki aksanlı harfler; kutuya "input" olayı gönderir */
function accBar(inp){const bar=h("div","acc");bar.setAttribute("role","group");bar.setAttribute("aria-label","Aksanlı harfler");
  "é è ê à â ù ç î ô œ".split(" ").forEach(ch=>{const k=h("button","",ch);k.type="button";k.onmousedown=e=>e.preventDefault();
    k.onclick=()=>{if(inp.disabled)return;const a=inp.selectionStart==null?inp.value.length:inp.selectionStart,b=inp.selectionEnd==null?a:inp.selectionEnd;
      inp.value=inp.value.slice(0,a)+ch+inp.value.slice(b);inp.dispatchEvent(new Event("input",{bubbles:true}));inp.focus();try{inp.setSelectionRange(a+1,a+1);}catch(e){}};bar.appendChild(k);});
  return bar;}
/* kabul edilen öteki doğru cevaplar da görünsün */
function altTxt(q,shown){if(q.t!=="w"||q.a.length<2)return "";const s=new Set([bare(shown||"")]),l=q.a.filter(a=>{const b=bare(a);return s.has(b)?false:s.add(b);}).slice(0,2);
  return l.length?" Şu da olur: "+l.map(a=>ansT(a)).join(", ")+(/[.?!…]$/.test(l[l.length-1])?"":"."):"";}
/* günü Türkçe yazar: 25 Aralık */
const dayTr=d=>new Date(d*864e5).toLocaleDateString("tr-TR",{day:"numeric",month:"long",timeZone:"UTC"});
function qEl(q,done,num,retry,drill){
  const el=h("div","q");
  if(q.ctx)el.appendChild(h("p","ctx fr",esc(PASS[q.ctx])));
  const qh=qHtml(q.q,q.tr);el.appendChild(h("p","qt"+(qh.fr?" fr":""),(num?'<span class="qh">'+num+'. </span>':"")+qh.html));
  if(q.hint)el.appendChild(h("p","tiny hint",esc(q.hint)));
  /* boşken de sayfada durur: ekran okuyucu sonucu yazıldığı an okur */
  const fb=h("div","fb");fb.setAttribute("role","status");
  function finish(ok,right,note,mine){
    fb.className="fb "+(ok?"ok":"no");if(KBD){fb.tabIndex=-1;requestAnimationFrame(()=>{if(document.activeElement===document.body||el.contains(document.activeElement))fb.focus({preventScroll:true});});}
    reveal(fb);fb.innerHTML=(ok?"<b>Doğru.</b>":"<b>Yanlış.</b> "+(mine?"Senin cevabın: "+ansT(mine,q.tr,"s")+(/[.?!…]$/.test(mine)?" ":". "):"")+"Doğrusu: "+ansT(right,q.tr)+(!note&&!(q.t==="w"&&q.a.length>1)||/[.?!…]$/.test(right)?"":"."))+(note?" "+note:"")+altTxt(q,ok?mine||right:right)+"<span>"+esc((q.e||"").replace(/<\/?em>/g,""))+"</span>";
    if(drill){fb.insertAdjacentHTML("beforeend","<span class=\"tiny\">"+(ok?"Az önce cevabı gördün, o yüzden sayılmadı. Gramer hatalarım’da bekliyor.":"")+"</span>");}
    else
    {delete S.weak[q.q];const wk=qKey(q),pl=q.kn||wk,plan0=(S.weak[pl]||{}).b;
    if(!ok&&q.kn&&S.weak[q.kn]){Object.assign(S.weak[q.kn],{b:1,d:today()});delete S.weak[q.kn].f;}
    if(ok)weakOk(q.kn||wk);else S.weak[wk]={...blindOf(wk),r:right,o:q.o,a:q.t==="m"?null:q.a,say:q.say,t:q.t,e:q.e,k:q.k,tr:q.tr,ctx:q.ctx||q.from,fix:q.fix,hint:q.hint};
    bump(q.k,ok);save();
    if(plan0&&ok){const w=S.weak[pl];fb.insertAdjacentHTML("beforeend","<span class=\"tiny\">"+(w?"Bir sonraki tekrarı: "+dayTr(w.d)+".":"Üç tekrarı da bildin, listeden çıktı.")+"</span>");}
    if(done)done(ok);}
    if(retry&&!ok){const rb=h("button","back","Tekrar dene");rb.type="button";rb.onclick=()=>el.replaceWith(qEl(q,done,num,retry,true));
      const rw=h("div","rt");rw.appendChild(rb);fb.after(rw);
      const sim=shuffle(BANK.concat(EXTRA).filter(x=>x.k===q.k&&x.q!==q.q&&!x.ctx))[0];
      if(sim){const sb=h("button","back","Benzer bir soru");sb.type="button";sb.onclick=()=>{sb.remove();const n=qEl(sim,null,0,false);n.classList.add("sim");el.appendChild(n);};rw.appendChild(sb);}}
  }
  if(q.t==="b"){
    const ws=sentWords(q.a[0]),ord=shuffle(ws.map((w,i)=>i)),seq=[],box=h("div");let bt;
    if(q.say){const r=h("div","row"),s1=sayBtn(q.say,"Dinle"),s2=h("button","say","Yavaş dinle");s2.type="button";s2.onclick=()=>{const o=S.rate;S.rate=.6;speak(q.say);S.rate=o;};r.append(s1,s2);el.appendChild(r);}
    const re=()=>{keepFocus(box,()=>{box.innerHTML="";box.appendChild(tileBox(ws,ord,seq,re));});bt.disabled=seq.length<ws.length;};bt=h("button","btn","Kontrol et");bt.type="button";re();
    bt.onclick=()=>{bt.hidden=true;box.querySelectorAll("button").forEach(b=>{b.disabled=true;});const v=seq.map(i=>ws[i]).join(" "),good=v===ws.join(" ");finish(good,q.a[0],good?"":"Bazı kelimelerin yeri değişebilir, burada örnek cümledeki sıra aranıyor.",v);};el.append(box,bt);
  }else if(q.t==="w"){
    const box=h("div","inp");const id="in-"+(++uid);
    box.innerHTML='<input id="'+id+'" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cevabın"><button class="btn">Kontrol et</button>';
    const inp=box.firstChild,btn=box.lastChild,dk=q.q+"\t"+q.a[0],keep=()=>{if(inp.value.trim())DRAFT[dk]=inp.value;else delete DRAFT[dk];draftSave();};
    if(DRAFT[dk])inp.value=DRAFT[dk];inp.addEventListener("input",keep);
    const go=()=>{const v=inp.value;if(!v.trim())return;const r=checkText(v,q.a);
      inp.disabled=true;btn.disabled=true;delete DRAFT[dk];draftSave();
      finish(r.ok,q.a[0],r.near||(r.exact?"":r.ok?"Aksanlara dikkat: <b class=\"fr\" lang=\"fr\">"+esc(q.a[0])+"</b>.":""),v.trim());};
    btn.onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go();};
    el.appendChild(box);
    el.appendChild(accBar(inp));
  }else{
    const opts=h("div","opts");
    let list=q.o.map((t,i)=>({t,ok:i===q.a}));if(!q.fix)list=shuffle(list);
    list.forEach(o=>{const b=h("button","opt"+(q.tr?" tr":""),nb(esc(o.t)));if(!q.tr)b.lang="fr";
      b.onclick=()=>{[...opts.children].forEach((c,i)=>{c.disabled=true;if(list[i].ok)c.classList.add("right");});
        if(!o.ok)b.classList.add("wrong");finish(o.ok,q.o[q.a]);};
      opts.appendChild(b);});
    el.appendChild(opts);
  }
  el.appendChild(fb);return el;
}

/* ===================== HOME ===================== */
/* öğrenildi = farklı günlerde en az üç kez hatırlandı (kutu 4: ilk gün, 2 gün sonra, 4 gün sonra) */
const LEARN=4,isLearned=c=>!!S.cards[c.fr]&&S.cards[c.fr].box>=LEARN;
const ownNew=()=>allCards().filter(c=>c.cat===-1&&!S.cards[c.fr]);
function stats(){
  const all=allCards(),t=today();
  const due=all.filter(c=>S.cards[c.fr]&&S.cards[c.fr].due<=t).length;
  const fresh=VOCAB.filter(c=>!S.cards[c.fr]).length;
  const learned=VOCAB.filter(isLearned).length,seen=VOCAB.length-fresh;
  let exTot=0,exOk=0;GRAMMAR.forEach(l=>l.ex.forEach((x,i)=>{exTot++;if(S.ex[xk(l,l.ex[i])]===1)exOk++;}));
  const rd=TEXTS.filter(x=>S.read[x.id]).length;
  return {all:VOCAB.length,due,fresh,own:ownNew().length,learned,seen,exTot,exOk,rd};
}
/* kısa bilgi, istenirse geri alma düğmesiyle */
let toastT=0;
/* cevaptan sonra açıklama ekranın altında kaldıysa görünür alana gelir */
const calm=matchMedia("(prefers-reduced-motion:reduce)");
function reveal(el){requestAnimationFrame(()=>{if(el.isConnected)el.scrollIntoView({block:"nearest",behavior:calm.matches?"auto":"smooth"});});}
/* bir işin içindeyken (tur, prova, kart, okuma, ders) çok kısa ekranda üst başlık çekilir, okumaya yer açılır */
function run(){const r=location.hash.slice(1);ROOT.toggleAttribute("data-run",!!(r==="test"?T&&!T.done&&T.i<T.q.length||!T&&E&&!E.done&&!E.pause:r==="kelimeler"?sess&&!sess.finished:r==="okuma"||r==="dosyalar"?rOpen>=0:r==="gramer"?gOpen>=0:r==="kalem"&&pOpen>=0));}
function toast(t,btn,f){const o=document.querySelector(".toast");if(o)o.remove();clearTimeout(toastT);const d=h("div","toast");d.setAttribute("role","status");d.appendChild(h("span","",t));
  if(btn){const b=h("button","",btn);b.type="button";b.onclick=()=>{d.remove();f();};d.appendChild(b);}document.body.appendChild(d);
  const end=()=>{if(d.matches(":hover")||d.contains(document.activeElement)){toastT=setTimeout(end,3000);return;}d.remove();};toastT=setTimeout(end,9000);}
/* bir ders ya da metin başka bölümden açılınca bölüm değişir: sessizce değil, dönüş düğmesiyle */
const toUnit=n=>n?"Bölüm "+n+["","’e","’ye","’e","’e","’e","’ya"][n]:"Giriş’e";
function goUnit(n){if(n===UN)return;const old=UN,t=T,s=sess;setUnit(n);T=t;sess=s;save();toast(toUnit(n)+" geçtin.",toUnit(old)+" dön",()=>{setUnit(old);save();if(location.hash==="#accueil"||!location.hash)vHome();else location.hash="accueil";});}
function goTopic(k){
  const u=ALLU.find(x=>x.grammar.some(l=>l.id===k));
  if(u){goUnit(u.n);gOpen=u.grammar.findIndex(l=>l.id===k);gSet=Math.max(0,Math.floor(u.grammar[gOpen].ex.findIndex(x=>S.ex[xk(u.grammar[gOpen],x)]!==1)/GS));gTab=u.grammar[gOpen].ex.some(x=>S.ex[xk(u.grammar[gOpen],x)]!==undefined)?"alis":"konu";if(location.hash==="#gramer")vGrammar();else location.hash="gramer";}
}
/* Bugünün planı: kart, 5 gramer sorusu, bir okuma. Zayıf konu varsa gramer adımı ona gider. */
function plan(){
  const st=stats(),d=day(),out=[];
  /* hiç bilmeyenin ilk işi: harflerin sesi. Sayfa açılınca yapılmış sayılır */
  if(UN===0&&(S.os?S.os===today():Object.keys(S.cards).length<15))out.push({ok:!!S.os,min:2,short:"okunuş",t:"Fransızcanın seslerini tanı",s:"bir soru yetiyor",f:()=>{location.hash="okunus";}});
  /* adres zaten #kelimeler ise hashchange gelmez, tur doğrudan başlatılır */
  const cards=k=>()=>{autoStart=k;if(location.hash==="#kelimeler")vVocab();else location.hash="kelimeler";},nd=Math.min(20,st.due),nf=Math.min(10,st.fresh+st.own);
  if(nd||d.rev)out.push({ok:d.rev>0,min:Math.max(1,Math.ceil(nd/5)),short:"tekrar",t:nd&&!d.rev?nd+" kartı tekrar et":"Kart tekrarı",s:"günü gelenler, bütün bölümlerden",f:cards("rev"),more:st.due?st.due+" kart daha bekliyor":""});
  /* tekrar birikmişse o gün yeni kelime yüklenmez */
  if(d.nw||(nf&&st.due<=20))out.push({ok:d.nw>0,min:4,short:"yeni kelimeler",t:(d.nw?"":nf+" ")+(d.nw?"Yeni kelimeler":"yeni kelime öğren"),s:(st.own?Math.min(10,st.own)+" tanesi senin eklediğin · ":"")+uName(UN)+" · "+unitOf(UN).title,f:cards(nf?"new":"")});
  const gl=ALLU.flatMap(u=>u.grammar),w=weakest(k=>gl.some(l=>l.id===k)),wl=w&&w.p<70?gl.find(l=>l.id===w.k&&l.ex.some((x,i)=>S.ex[xk(l,l.ex[i])]!==1)):null;
  const l=wl||GRAMMAR.find(l=>l.ex.some((x,i)=>S.ex[xk(l,l.ex[i])]!==1));
  if(l||d.ex>=5)out.push({ok:d.ex>=5,min:4,short:"gramer",t:"5 gramer sorusu"+(d.ex>=5?"":" çöz")+(d.ex>0&&d.ex<5?" ("+d.ex+" / 5)":""),s:l?(wl?"En zayıf konun: "+TOPICS[l.id]:l.tt):"tamam",fr:false,
    f:()=>{if(!l){location.hash="gramer";return;}goTopic(l.id);}});
  const rt=TEXTS.findIndex(t=>!S.read[t.id]),rd=DOCS.findIndex(x=>!S.docs[x.id]),rc=dosDaily();
  const m=[["txt",rt,"Bir metin oku",TEXTS],rc,["doc",rd,"Bir belge oku",DOCS]],k=today()%3;
  /* ilk gün: beş dakikada biten, sonu olan bir iş */
  const eas=UN===0&&rt>=0?["txt",rt,"Kısa bir metin oku",TEXTS,3]:null,first=rc[0]==="dos"&&![S.read,S.docs,S.alibi,S.dos].some(x=>Object.keys(x).length),r=rc[0]==="gaz"?rc:eas||(first?["dos",rc[1],rc[4]+" dakikalık ilk vakanı aç",DOSSIERS,rc[4]]:[0,1,2].map(x=>m[(x+k)%3]).find(x=>x[1]>=0));
  if(r||d.read)out.push({ok:d.read>0,min:r&&r[4]||4,short:"okuma",t:d.read?"Bugünkü okuman":r?r[2]:"Okuma",s:r?r[3][r[1]].title:"hepsi okundu",fr:!!r,f:()=>{if(r)openRead(r[0],r[1]);else location.hash="okuma";},
    /* biten satır, sıradaki içeriği değil bugün gerçekten bitirdiğini söyler */
    end:d.read?rdTitle(d.rd):""});
  out.forEach(p=>{if(p.ok){p.s=p.end||"tamam"+(p.more?" · "+p.more:"");p.fr=!!p.end;}});
  return out;
}
/* bölüm özetinde {süslü} yazılanlar Fransızca: ekran okuyucu doğru dille okur */
const unitG=u=>u.g.replace(/\{([^}]+)\}/g,"<span lang=\"fr\">$1</span>");
const rdTitle=x=>{if(!x)return "";const l=x.m==="txt"?ALLU.flatMap(u=>u.texts):x.m==="doc"?DOCS:x.m==="dos"?DOSSIERS:x.m==="gaz"?GAZ:CASES,o=l.find(y=>y.id===x.id);return o?o.title:"";};
/* Okuma ve Dosyalar aynı ekran işlevini kullanır, her sekme kaldığı yeri ayrı hatırlar */
const RS={okuma:["txt",-1],dosyalar:["ali",-1]},rTab=m=>{const x=m||rMode;return x==="txt"||x==="doc"?"okuma":"dosyalar";};
function rSwitch(t){const o=rTab();if(o===t)return;RS[o]=[rMode,rOpen];[rMode,rOpen]=RS[t];}
function openRead(mode,i){const t=rTab(mode);rSwitch(t);rMode=mode;AL=null;const go=()=>{rOpen=i;vRead();view.parentElement.scrollTop=0;};if(location.hash==="#"+t)go();else{rNext=go;location.hash=t;}}
let rNext=null;
/* Fransızcada ayın birinci günü “1er” yazılır, tarayıcı bunu bilmez */
const frDate=d=>d.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}).replace(/ 1 /," 1er ");
function vHome(){
  const st=stats();view.innerHTML="";view.className="wrap home";
  const now=new Date(),t0=today(),wd=(now.getDay()+6)%7,wk7=(S.days||[]).filter(d=>d>=t0-wd).length;
  const dateTxt=now.toLocaleDateString("tr-TR",{day:"numeric",month:"long"})+", "+now.toLocaleDateString("tr-TR",{weekday:"long"}).toLocaleLowerCase("tr-TR")+(wk7>1?" · <span class=\"nw\">bu hafta "+wk7+". gün</span>":"");
  const isNew=!Object.keys(S.cards).length&&!Object.keys(S.ex).length&&!S.exams.length&&!Object.keys(S.read).length&&!Object.keys(S.docs).length&&!Object.keys(S.alibi).length&&!Object.keys(S.dos).length&&!Object.keys(S.pen).length;
  const ps=plan(),nx=ps.find(p=>!p.ok),left=ps.filter(p=>!p.ok).reduce((a,p)=>a+p.min,0);
  /* Fransa’da okulda her gün tarih yazılarak başlar: önce Fransızcası, el yazısıyla */
  const c=h("section","card hero","<p class=\"fdate\"><span class=\"hand\" lang=\"fr\">"+frDate(now)+"</span><small>"+dateTxt+"</small></p><h1>Bugün</h1>"+
    (isNew?"<p class=\"say-it\">Türkçe açıklamalı Fransızca defterin. Sıfırdan başla, adım adım ilerle.</p>":""));
  /* yarım kalan prova ya da tur: tek satır, tek düğme */
  {const x=E&&!E.done?["prova",E.ans.filter(a=>a>=0).length,E.q.length,resumeExam]:T&&!T.done&&T.i<T.q.length&&(T.i||T.at===0)?["tur",T.i+(T.at===T.i?1:0),T.q.length,()=>{}]:null;
    if(x){const w=h("div","strip","<p><span class=\"lg\">Yarım kalan </span>"+x[0]+" <b>"+x[1]+" / "+x[2]+"</b></p>"),eb=h("button","","Devam et");eb.type="button";eb.onclick=()=>{x[3]();location.hash="test";};w.appendChild(eb);view.appendChild(w);}}
  /* ilk açılış: tek soru. Plan, cevaba göre kurulur */
  if(isNew&&!S.lv&&!view.firstChild){const q=h("ul","plan start");
    [[0,"Sıfırdan başlıyorum","Selamlaşma, temel fiiller ve okunuşla başla."],[1,"Biraz Fransızcam var","Geçen hafta sonunu anlatan kısa bir metni okuyabiliyorum."]].forEach(o=>{const li=h("li","nx"),b=h("button","","<span><b>"+o[1]+"</b><small>"+o[2]+"</small></span>");b.type="button";
      b.onclick=()=>{S.lv=1;setUnit(o[0]);save();vHome();view.parentElement.scrollTop=0;view.focus({preventScroll:true});};li.appendChild(b);q.appendChild(li);});
    c.append(h("h2","ask","Nereden başlayalım?"),q,h("p","tiny","Sonra istediğin bölüme geçebilirsin."));view.appendChild(c);const sd=h("div","");view.appendChild(sd);homeSetts(sd);return;}
  if(ps.length){
    const ol=h("ol","plan");
    ps.forEach((p,pi)=>{const li=h("li",p.ok?"ok":p===nx?"nx":""),b=h("button","","<i aria-hidden=\"true\">"+(p.ok?"":pi+1)+"</i><span>"+(p.ok?"<span class=\"sr\">Tamamlandı: </span>":"")+"<b>"+p.t+"</b><small"+(p.fr?" lang=\"fr\"":"")+">"+esc(p.s)+"</small></span>"+(p.ok?"":"<em class=\"dk\">"+p.min+" dk</em>"));
      b.type="button";b.onclick=p.f;li.appendChild(b);ol.appendChild(li);});
    c.appendChild(ol);
    if(nx){const b=h("button","btn",(ps.some(p=>p.ok)?"Devam et":"Çalışmaya başla")+" · "+left+" dk");b.onclick=nx.f;c.appendChild(b);}
    else c.appendChild(h("p","say-it done","<span lang=\"fr\">C’est tout pour aujourd’hui !</span> Bugünkü çalışman bitti. İstersen aşağıdan başka bir şey seçebilirsin."));
  }
  if(!nx&&!st.fresh&&st.exOk===st.exTot&&st.rd===TEXTS.length){const last=UN===UNITS.length,b=h("button","btn",last?"Final provasına geç":"Bölüm "+(UN+1)+": "+UNITS[UN].title);
    b.onclick=()=>{if(last)location.hash="test";else{setUnit(UN+1);save();vHome();}};c.appendChild(b);}
  view.appendChild(c);

  const ex=S.exams[S.exams.length-1],wk=weakest();
  if(wk&&wk.p<100)view.appendChild(h("div","pen","<p class=\"pl\"><span lang=\"fr\">à revoir :</span> <b>"+topH(wk.k)+"</b> <span class=\"pp\">%"+wk.p+"</span></p>"));

  /* telefonda sıradaki parçalar; geniş ekranda sağ sayfa */
  const sd=h("div","hside");view.appendChild(sd);view.classList.add("open2");
  const seg=h("div","seg");seg.setAttribute("role","group");seg.classList.add("useg");seg.setAttribute("aria-label","Bölüm seç");
  ALLU.forEach(u=>{const up=unitPct(u),sb=h("button",u.n===UN?"on":"",(u.n||"Giriş")+"<i style=\"--p:"+up+"%\"></i>");sb.setAttribute("aria-label",uName(u.n)+": "+u.title+", yüzde "+up);sb.setAttribute("aria-pressed",u.n===UN);sb.onclick=()=>{if(u.n===UN)return;setUnit(u.n);save();vHome();};seg.appendChild(sb);});
  const cu=unitOf(UN),ub=h("div","ubox","<p class=\"ut\">"+uName(UN)+" · "+cu.title+"</p><p class=\"goal\">"+cu.goal+"</p><p class=\"tiny\">"+unitG(cu)+"</p>");
  ub.prepend(seg);sd.appendChild(ub);
  const tile=(href,col,name,n,of,sub,pc)=>"<a class=\"tile\" href=\""+href+"\" style=\"--c:var("+col+")\"><span class=\"tl\"><i aria-hidden=\"true\"></i>"+name+"</span>"+
    "<span class=\"tn\">"+n+"<small> / "+of+"</small></span><span class=\"ts\">"+sub+"</span><span class=\"tb\"><i style=\"width:"+Math.round(100*(pc==null?n/of:pc))+"%\"></i></span></a>";
if(!isNew)sd.appendChild(h("div","tiles",
    tile("#kelimeler","--accent","Kelime",st.learned,st.all,"öğrenildi · "+(st.seen-st.learned)+" yolda")+
    tile("#gramer","--gram","Gramer",st.exOk,st.exTot,"alıştırma doğru")+
    tile("#okuma","--ink","Okuma",st.rd,TEXTS.length,"metin · "+Object.keys(S.docs).length+"/"+DOCS.length+" belge")+
    tile("#test","--margin","Sınav",ex?ex.s:"–",ex?ex.n:60,ex?"son prova":"henüz prova yok",ex?ex.s/ex.n:0)));
  {const k=inkDots();if(k)sd.appendChild(k);}
  {const [m,di,ad,L]=dosDaily();if(di>=0&&!ps.some(p=>!p.ok&&p.s===L[di].title)){const cs=L[di],hf=m==="dos"&&S.dos[cs.id],k=h("button","alibi","<small>"+(m==="gaz"?"Le Petit Belle-Rive":m==="dos"?"Belle-Rive vakası"+(hf?" · kaldığın yer":""):"Yalancıyı bul")+"</small><strong lang=\"fr\">"+esc(cs.title)+"</strong><span>"+(m==="gaz"?gazState(cs)==="new"?"Çözdüğün vaka bugünkü gazetede.":ad+" · 1 soru, 1 dk"+(gazDue().length>1?" · "+gazDue().length+" olay bekliyor":""):hf?dosWhere(cs):m==="dos"&&!Object.keys(S.dos).length?esc(cs.soru)+" Yaklaşık "+cs.min+" dakika.":m==="dos"?esc(cs.tr)+" · "+cs.docs.length+" belge, yaklaşık "+cs.min+" dk":"Üç ifade, bir yalan. Kim yalan söylüyor?")+"</span>");
    if(m!=="ali")k.insertAdjacentHTML("beforeend",dosArt(cs.id));k.type="button";k.onclick=()=>openRead(m,di);sd.prepend(k);}}

  homeSetts(sd);
}
/* ayarlar ve yedek: ilk açılışta da durur, yedeği olan soruyu cevaplamadan yükleyebilsin */
function homeSetts(sd){
  const a=h("details","card setts");a.innerHTML="<summary>Ayarlar</summary>";
  const opt=(title,list,cur,set)=>{a.appendChild(h("h2","sh",title));const g=h("div","seg");g.setAttribute("role","group");g.setAttribute("aria-label",title);
    const mark=t=>[...g.children].forEach((x,i)=>{const on=t?x===t:list[i][0]===cur;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on);});
    list.forEach(o=>{const sb=h("button","",o[1]);sb.type="button";if(title==="Tema")sb.dataset.tema=o[0];sb.onclick=()=>{set(o[0]);save();mark(sb);};g.appendChild(sb);});mark();a.appendChild(g);};
  opt("Kartın ön yüzü",[["fr","Fransızca"],["tr","Türkçe"],["mix","Karışık"]],S.dir||"fr",v=>{S.dir=v;});
  a.appendChild(h("p","tiny","Yeni bir kartı ilk gördüğünde ön yüzü hep Fransızcadır."));
  opt("Tema",[["sys","Otomatik"],["light","Açık"],["dark","Koyu"]],themePref,setTheme);
  opt("Her soruda ne kadar emin olduğumu sor",[[0,"Kapalı"],[1,"Açık"]],S.conf||0,v=>{S.conf=v;});
  opt("Aksan eksik olunca",[[0,"Uyar, doğru say"],[1,"Yanlış say"]],S.strict||0,v=>{S.strict=v;});
  opt("Kelimelerin okunuşu",[[1,"Göster"],[2,"Dokununca"],[0,"Gizle"]],S.okn==null?1:S.okn,v=>{S.okn=v;});
  a.appendChild(h("p","tiny","Okunuş, Fransızca sesleri Türkçe harflerle yaklaşık olarak gösterir. Doğru telaffuz için kelimeyi dinle."));
  opt("Sayfa çevirme animasyonu",[[1,"Açık"],[0,"Kapalı"]],S.an===0?0:1,v=>{S.an=v;applySize();});
  opt("Kâğıt",[[0,"Kareli"],[1,"Düz"]],S.duz||0,v=>{S.duz=v;applySize();});
  opt("Yazı boyutu",SIZES,S.size||"n",v=>{S.size=v;applySize();});
  opt("Metinde bir kelimeye dokununca",[[0,"Çeviriyi göster"],[1,"Önce tahminimi sor"]],S.guess||0,v=>{S.guess=v;});
  if(canSpeak)opt("Ses hızı",[[.7,"Yavaş"],[.9,"Normal"],[1.05,"Hızlı"]],S.rate||.9,v=>{S.rate=v;speak("Bonjour, on commence ?");});if(canSpeak)a.appendChild(h("p","tiny","Hızı değiştirince kısa bir örnek cümle okunur."));
  if(window.buvardInstall){const ib=h("button","btn ghost","Ana ekrana ekle");ib.onclick=()=>window.buvardInstall().then(()=>{ib.hidden=true;});a.appendChild(ib);}
  a.appendChild(h("h2","sh","Yedek"));
  /* iki yön ayrı durur: dışarı al, içeri al */
  const out=h("div","bkx"),inn=h("div","bkx"),bm=h("p","tiny",""),bn=h("p","tiny","");bm.setAttribute("role","status");bn.setAttribute("role","status");
  const bd=h("button","btn ghost","Dosya olarak indir");bd.type="button";
  bd.onclick=()=>{try{const u=URL.createObjectURL(new Blob([backup()],{type:"application/json"})),l=h("a");
      l.href=u;l.download="buvard-yedek-"+new Date().toLocaleDateString("sv-SE")+".json";document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
      S.bk=today();save();bm.textContent="İndiriliyor. İçinde: "+bkText(S,E&&!E.done)+".";}catch(e){bm.textContent="Dosya indirilemedi. Metni kopyalayarak yedekle.";}};
  const adv=h("details","adv","<summary>Metin olarak kopyala ya da yapıştır</summary>");
  adv.insertAdjacentHTML("beforeend","<textarea class=\"fld\" id=\"bk-out\" rows=\"2\" readonly aria-label=\"Yedek metni\"></textarea>");
  a.addEventListener("toggle",()=>{const o=a.querySelector("#bk-out");if(a.open&&o)o.value=backup();});
  const bc=h("button","btn ghost","Yedeği kopyala");bc.type="button";
  bc.onclick=()=>{const ta=$("bk-out");ta.value=backup();
    const manual=()=>{ta.focus();ta.select();bm.textContent="Metin kopyalanamadı. Seçili metni kendin kopyalayabilirsin.";};
    try{navigator.clipboard.writeText(ta.value).then(()=>{bm.textContent="Kopyalandı. İçinde: "+bkText(S,E&&!E.done)+".";},manual);}catch(e){manual();}};
  const bi=h("textarea","fld");bi.id="bk-in";bi.rows=2;bi.placeholder="Başka cihazdan aldığın yedeği buraya yapıştır";bi.setAttribute("aria-label","Yüklenecek yedek");
  const bf=h("input");bf.type="file";bf.accept=".json,application/json,text/plain";bf.hidden=true;bf.id="bk-file";
  const bs=h("button","btn ghost","Dosyadan yükle");bs.type="button";bs.onclick=()=>bf.click();
  const cmp=h("div","bkc");cmp.hidden=true;
  /* yüklemeden önce iki kayıt yan yana: boş ya da eski yedek onaydan önce görünür */
  const check=nm=>{let o=null,x=null;cmp.hidden=true;cmp.innerHTML="";const t=bi.value.trim();if(!t){bn.textContent="";return;}
    try{o=JSON.parse(t);}catch(e){}x=o&&exOk(o.exam)?o.exam:null;const mt=o&&o.meta&&o.meta.t;o=clean(o);
    if(!o){bn.textContent="Bu metin geçerli bir yedek değil. Tamamını kopyaladığından emin ol.";return;}
    const A=bkCount(S,E&&!E.done),B=bkCount(o,!!x),none=B.every(r=>!r[1]||r[1]==="–");bn.textContent=(nm?nm+" okundu. ":"")+(none?"Bu yedek boş: yüklersen ilerlemen silinir.":"Yüklersen şimdiki ilerlemenin yerine yedekteki geçer.");
    cmp.innerHTML="<table><thead><tr><td></td><th scope=\"col\">Şimdi</th><th scope=\"col\">Yedek"+(mt?"<small>"+dateTr(mt)+"</small>":"")+"</th></tr></thead><tbody>"+A.map((r,k)=>"<tr"+(typeof r[1]==="number"&&B[k][1]<r[1]?" class=\"less\"":"")+"><th scope=\"row\">"+r[0]+"</th><td>"+r[1]+"</td><td>"+B[k][1]+"</td></tr>").join("")+"</tbody></table>";
    const rw=h("div","row"),y=h("button","btn bad","Bu yedeği yükle"),n=h("button","btn ghost","Vazgeç");y.type=n.type="button";n.onclick=()=>{bi.value="";cmp.hidden=true;bn.textContent="";};
    y.onclick=()=>{const er=bkLoad(o,x);if(er)bn.textContent=er;};rw.append(y,n);cmp.appendChild(rw);cmp.hidden=false;};
  bi.oninput=()=>check();
  bf.onchange=()=>{const f=bf.files&&bf.files[0];if(!f)return;const rd=new FileReader();
    rd.onload=()=>{bi.value=String(rd.result);check(esc(f.name));cmp.scrollIntoView({block:"nearest"});};
    rd.onerror=()=>{bn.textContent="Dosya okunamadı.";};rd.readAsText(f);bf.value="";};
  out.append(h("h3","","Yedek al"),bd);inn.append(h("h3","","Yedek yükle"),bs);const bw=h("div","bkg");bw.append(out,inn);
  adv.append(bc,bi);a.append(bw,bm,bf,bn,cmp,adv);
  {const pv=bkPrev();if(pv){const ub=h("button","back","Son yüklemeden önceki ilerlemene dön ("+dateTr(pv.t)+")");ub.type="button";ub.onclick=()=>{if(!bkUndo())bn.textContent="Eski ilerleme geri yüklenemedi.";};a.insertBefore(ub,adv);}}
  a.appendChild(h("p","tiny","<span id=\"sync-note\">"+syncText()+"</span> Yedeğin içinde vakalara yazdığın notlar da bulunur."));
  {const o=h("p","tiny offl","");a.appendChild(o);if(window.buvardOffline)window.buvardOffline(o);}
  const rb=h("button","btn bad reset","İlerlemeyi sıfırla");let armed=false;
  rb.onclick=()=>{if(!armed){armed=true;rb.textContent="İlerlemen ve notların silinecek. Onaylamak için tekrar dokun";return;}
    const old=S,oe=E&&!E.done?E:null,rv=S.rev||0;S=def();S.rev=rv;E=null;T=null;sess=null;Object.keys(DRAFT).forEach(k=>{delete DRAFT[k];});PK=null;DS=null;
    clearExam();[DKEY,KEY+"-onceki",KEY+"-bozuk"].forEach(k=>{try{localStorage.removeItem(k);}catch(e){}});save();applySize();setUnit(1);vHome();view.parentElement.scrollTop=0;
    toast("İlerlemen silindi.","Geri al",()=>{const r=S.rev;S=old;S.rev=r;E=oe;if(E)saveExam();save();applySize();setUnit(S.unit==null?1:S.unit);vHome();});};
  a.appendChild(rb);sd.appendChild(a);
  if((S.days||[]).length>=5&&today()-(S.bk||0)>=14){const w=h("button","back foot","Bir süredir yedek almadın. Şimdi indir");w.onclick=()=>{a.open=true;bd.click();w.remove();};a.before(w);}
  sd.appendChild(h("p","tiny links foot","<a href=\"hakkinda.html\">Hakkında</a> · <a href=\"gizlilik.html\">Gizlilik</a> · <a href=\"hakkinda.html#surum\">Sürüm "+SURUM.n+"</a>"));
}

/* ---- yedek: içindekiler, yükleme, geri alma ---- */
const dateTr=t=>new Date(t).toLocaleDateString("tr-TR",{day:"numeric",month:"long"});
function bkCount(o,x){const n=k=>Object.keys(o[k]||{}).length,D=Object.values(o.dos||{}),d=Math.max(0,...(o.days||[]));
  return [["Kelime kartı",n("cards")],["Gramer sorusu",n("ex")],["Metin ve belge",n("read")+n("docs")],["Vaka",n("alibi")+D.filter(q=>q.st>0||q.first||q.done).length],["Vaka notu",D.filter(q=>q.note).length],["Prova",(o.exams||[]).length],["Yanlışların",n("weak")],["Yarım prova",x?1:0],["Son çalışma",d?new Date(d*864e5).toLocaleDateString("tr-TR",{day:"numeric",month:"short",timeZone:"UTC"}):"–"]];}
const bkText=(o,x)=>{const l=bkCount(o,x).filter(r=>typeof r[1]==="number"&&r[1]).map(r=>r[1]+" "+r[0].toLocaleLowerCase("tr-TR"));return l.length?l.join(", "):"henüz ilerleme yok";};
function bkPrev(){try{const o=JSON.parse(localStorage.getItem(KEY+"-onceki")||"null");return o&&o.b&&o.t&&Date.now()-o.t<30*864e5?o:null;}catch(e){return null;}}
/* Yükleme sırası: şimdiki ilerlemenin kopyası yazılıp geri okunur, sonra yedek uygulanır. Kopya yazılamazsa hiçbir şey değişmez.
   p:1 işin sürdüğünü gösterir; sayfa tam o anda kapanırsa açılışta kopyaya dönülür. Bir yazma olmazsa ilerleme ile prova birlikte eski hâline gelir.
   back = kopyanın kendisi (geri alma). Dönüş: hata metni ya da "" */
function bkLoad(o,x,back){
  const PK0=KEY+"-onceki",oldS=S,oldE=E,put=(k,v)=>{try{localStorage.setItem(k,v);return localStorage.getItem(k)===v;}catch(e){return false;}},drop=k=>{try{localStorage.removeItem(k);}catch(e){}};
  let a0=null;try{a0=localStorage.getItem(PK0);}catch(e){}
  const pack=back||{t:Date.now(),b:backup(),a:Object.assign({},DRAFT)},mark=p=>JSON.stringify(Object.assign({},pack,{p})),undo0=()=>{let v=null;try{v=localStorage.getItem(PK0);}catch(e){}if(v!==a0&&(a0==null||!put(PK0,a0)))drop(PK0);};
  if(!put(PK0,mark(1))){undo0();return "Şimdiki ilerlemenin kopyası kaydedilemedi, bu yüzden yükleme başlamadı. İlerlemen duruyor. Önce “Dosya olarak indir” ile yedeğini al, sonra yeniden dene.";}
  const rv=Math.max(S.rev||0,o.rev||0);let ex=true;clearExam();if(x){const j=JSON.stringify(x);ex=put(EKEY,j);if(ex)lastX=j;}
  S=o;S.rev=rv;
  if(!ex||!save()){S=oldS;E=oldE;clearExam();const a=!(E&&!E.done)||saveExam(),b=save();undo0();
    return a&&b?"Yedek yüklenemedi: tarayıcının depolama alanı dolu. Şimdiki ilerlemen korundu.":"Yedek yüklenemedi, tarayıcı ilerlemeni de kaydedemiyor. İlerlemen şu an yalnızca bu sekmede açık: sayfayı kapatmadan “Dosya olarak indir”e bas.";}
  if(back||!put(PK0,mark(0)))drop(PK0);
  /* eski profilin yarım cevapları yeni profile karışmaz */
  Object.keys(DRAFT).forEach(k=>{delete DRAFT[k];});if(back&&back.a)Object.assign(DRAFT,back.a);
  E=loadExam();T=null;sess=null;undo=null;DS=null;PK=null;DR0.pk=null;draftNow();applySize();setUnit(S.unit==null?1:S.unit);vHome();view.parentElement.scrollTop=0;
  if(back)toast("Önceki ilerlemen geri geldi.");else toast("Yedek yüklendi.",bkPrev()?"Geri al":"",()=>{if(!bkUndo())toast("Eski ilerleme geri yüklenemedi. Ayarlar’dan yeniden deneyebilirsin.");});return "";}
function bkUndo(){const p=bkPrev();if(!p)return false;let o=null;try{o=JSON.parse(p.b);}catch(e){}const x=o&&exOk(o.exam)?o.exam:null;o=clean(o);return !!o&&!bkLoad(o,x,p);}

/* ===================== VOCAB ===================== */
let sess=null,autoStart=false;
const canSpeak=typeof window.speechSynthesis!=="undefined"&&typeof window.SpeechSynthesisUtterance!=="undefined";
if(canSpeak){try{speechSynthesis.getVoices();speechSynthesis.addEventListener("voiceschanged",()=>{speechSynthesis.getVoices();});}catch(e){}}
function frVoice(){
  const vs=speechSynthesis.getVoices(),fr=vs.filter(x=>/^fr[-_]FR/i.test(x.lang));
  return fr.find(x=>/google|natural|online|premium|enhanced|thomas|am[ée]lie|denise|audrey/i.test(x.name))||fr[0]||vs.find(x=>/^fr/i.test(x.lang))||null;
}
function utter(text){
  const u=new SpeechSynthesisUtterance(String(text).replace(/\([^)]*\)/g," ").replace(/…|_+/g," ").replace(/\s*\/\s*/g,", ").replace(/[«»]/g,""));
  u.lang="fr-FR";u.rate=S.rate||.9;const v=frVoice();if(v)u.voice=v;return u;
}
let curRun=null,lastU=null;
function stopSpeak(){if(curRun){const r=curRun;curRun=null;r.dead=true;try{r.onEnd();}catch(e){}}if(canSpeak){try{speechSynthesis.cancel();}catch(e){}}}
let voiceTold=false;
function speak(text){if(!canSpeak||!text)return;if(!voiceTold&&noFrVoice()){voiceTold=true;warn("v",VOICE_NOTE);}stopSpeak();try{lastU=utter(text);speechSynthesis.speak(lastU);}catch(e){}}
function speakAll(list,onEnd,onStep){
  if(!canSpeak)return;stopSpeak();
  const run={i:0,dead:false,u:null,onEnd};curRun=run;
  const finish=()=>{if(run.dead)return;run.dead=true;if(curRun===run)curRun=null;onEnd();};
  const next=()=>{
    if(run.dead)return;if(run.i>=list.length){finish();return;}
    if(onStep)onStep(run.i);
    const u=utter(list[run.i++]);run.u=u;u.onend=next;u.onerror=finish;
    try{speechSynthesis.speak(u);}catch(e){finish();}
  };
  next();
}
const plainFr=x=>x.replace(/\[([^|\]]+)\|[^\]]+\]/g,"$1");
function sayBtn(text,label){const b=h("button","say",label);b.type="button";b.onclick=e=>{e.stopPropagation();speak(text);};return b;}
/* tür: "rev" yalnızca bekleyenler, "new" yalnızca 10 yeni, "mix" ikisi */
function startSession(kind){
  const t=today(),all=allCards(),dir=S.dir||"fr";
  const pickDir=()=>dir==="mix"?(Math.random()<.5?"fr":"tr"):dir;
  const due=shuffle(all.filter(c=>S.cards[c.fr]&&S.cards[c.fr].due<=t)).map(c=>({c,d:pickDir()}));
  /* okumadan eklediklerin yeni kelimelerde öne geçer */
  const fresh=ownNew().concat(VOCAB.filter(c=>!S.cards[c.fr])).slice(0,10).map(c=>({c,d:"fr"}));
  const q=(kind==="rev"?due:kind==="new"?fresh:due.slice(0,20).concat(fresh)).slice(0,30).slice(0,kind==="rev"?20:30);
  q.forEach(x=>{x.k=cardKey(x.c);});undo=null;sess=q.length?{q,total:q.length,done:0,shown:false,kind:kind||"mix"}:null;
}
/* son kartın önceki hâli: yanlış düğmeye basınca bir adım geri alınır */
let undo=null;
function undoSnap(c){undo={fr:c.fr,c:S.cards[c.fr]?JSON.stringify(S.cards[c.fr]):null,day:JSON.stringify(day()),days:(S.days||[]).slice(),s:Object.assign({},sess,{q:sess.q.map(x=>Object.assign({},x))})};}
function undoCard(){if(!undo)return;stopSpeak();const u=undo;undo=null;if(u.c)S.cards[u.fr]=JSON.parse(u.c);else delete S.cards[u.fr];S.day=JSON.parse(u.day);S.days=u.days;sess=u.s;sess.shown=true;save();vVocab();}
/* aynı kart bu arada başka sekmede işaretlendiyse ikinci kez puanlanmaz */
const cardKey=c=>JSON.stringify(S.cards[c.fr]||0);
/* ok: 0 bilemedim, 1 zor hatırladım (kutu ilerlemez), 2 bildim */
/* en üst kutuda “Zor” ile “Bildim” aynı güne düşmesin: zor kart bir aralık geri iner */
function nextBox(c,ok){const b=(S.cards[c.fr]||{box:0}).box;return ok===2?Math.min(TOP,Math.max(2,b+1)):ok===1?(b===TOP?TOP-1:Math.max(1,b)):Math.max(0,b-2);}
const dayTxt=n=>n===0?"bu turda tekrar":n===1?"yarın":n+" gün sonra";
function grade(ok){
  stopSpeak();
  undoSnap(sess.q[0].c);const it=sess.q.shift(),c=it.c,t=today();
  if(it.k!=null&&it.k!==cardKey(c)){undo=null;sess.done++;}
  else{const st=S.cards[c.fr]||{box:0,due:t},nb=nextBox(c,ok);if(ok){st.box=nb;st.due=t+INT[nb];sess.done++;}
    else{st.box=Math.max(0,st.box-2);st.due=t;it.miss=(it.miss||0)+1;st.m=(st.m||0)+1;sess.q.push(it);}
    S.cards[c.fr]=st;it.k=cardKey(c);save();}
  sess.shown=false;
  if(!sess.q.length){if(sess.kind!=="new")did("rev");if(sess.kind!=="rev")did("nw");save();sess={finished:true,total:sess.total};}
  keepFocus(view,vVocab);
}
/* yalnızca fareli cihazda görünen kısayol satırı */
function keys(a){return h("p","keys",a.map(k=>"<kbd>"+k[0]+"</kbd> "+k[1]).join(" · "));}
function skipCard(){stopSpeak();undoSnap(sess.q[0].c);const it=sess.q.shift();const st=S.cards[it.c.fr]||{box:0};st.due=today()+1;S.cards[it.c.fr]=st;sess.shown=false;sess.done++;
  if(!sess.q.length){if(sess.kind!=="new")did("rev");if(sess.kind!=="rev")did("nw");sess={finished:true,total:sess.total};}save();vVocab();}
function wordRow(v,del){
  const s=S.cards[v.fr];
  return "<li><i class=\"dot"+(s?(s.box>=4?" m":s.box>=1?" l":""):"")+"\"></i><span class=\"fr\" lang=\"fr\">"+frHtml(v.fr)+"</span><span>"+esc(v.tr)+"</span>"+(canSpeak?"<button class=\"lsay\" type=\"button\" data-say=\""+esc(v.fr).replace(/"/g,"&quot;")+"\" aria-label=\""+esc(v.fr).replace(/"/g,"&quot;")+" dinle\"></button>":"")+(del?"<span class=\"wact\">"+[["ed","düzenle"],["del","sil"]].map(a=>"<button class=\"del\" data-"+a[0]+"=\""+esc(v.fr).replace(/"/g,"&quot;")+"\">"+a[1]+"</button>").join("")+"</span>":"")+"</li>";
}
function undoBtn(){const b=h("button","back","Son kartı geri al");b.type="button";b.title="Z";b.onclick=undoCard;return b;}
function vVocab(){
  view.innerHTML="";
  if(autoStart){const k=autoStart;autoStart=false;startSession(k);}run();
  const st=stats();
  if(sess&&sess.finished){
    const c=h("section","card flash");
    c.innerHTML="<h1>Tur bitti</h1><p>"+sess.total+" kartla çalıştın. "+dayLine()+"</p>"+(day().nw>=2&&!st.due?"<p class=\"tip\">Bugün "+day().nw+" tur yeni kelime gördün. Önümüzdeki günlerde çok fazla tekrar birikmesin diye bugünlük burada bırakabilirsin.</p>":"");
    const row=h("div","row");const more=st.due||st.fresh||st.own,b1=h("button","btn",st.due?"Tekrara devam":"10 yeni kelime daha");b1.hidden=!more;b1.onclick=()=>{startSession(st.due?"rev":"new");vVocab();};
    const ns=plan().find(p=>!p.ok),b2=h("button","btn ghost",ns?"Sıradaki: "+ns.short:"Bugüne dön");b2.onclick=()=>{sess=null;if(ns)ns.f();else location.hash="accueil";};
    row.append(b1,b2);c.appendChild(row);view.appendChild(c);if(undo)view.appendChild(undoBtn());sess=null;
  }else if(sess){
    const it=sess.q[0],c=it.c,rev=it.d==="tr";
    view.classList.add("seans");view.appendChild(h("div","bar","<i style=\"width:"+Math.round(100*sess.done/sess.total)+"%\"></i>"));
    view.appendChild(h("p","count",sess.done+" / "+sess.total+" tamam · "+(rev?"TR → FR":"FR → TR")));
    view.prepend(h("h1","sr","Kelime kartı"));
    const f=h("section","card flash");
    const cat="<span class=\"cat\">"+(c.cn||"Senin eklediğin")+(!rev||sess.shown?genTag(c.fr):"")+"</span>"+((S.cards[c.fr]||{}).m>=4?"<span class=\"leech\">Zor kelime: örnek cümlesiyle birlikte hatırlamayı dene</span>":"");
    if(rev){
      f.innerHTML=cat+"<div class=\"w tr\">"+esc(c.tr)+"</div>"+
        (sess.shown?"<div class=\"t fr\">"+frHtml(c.fr)+"</div>"+(c.ex?"<div class=\"ex\">"+esc(c.ex)+"</div><div class=\"tiny\">"+esc(c.exTr)+"</div>":""):"<div class=\"tiny\">Fransızcasını söyle ya da yaz, sonra kontrol et.</div>");
    }else{
      f.innerHTML=cat+"<div class=\"w\">"+frHtml(c.fr)+"</div>"+(c.ex?"<div class=\"ex\">"+esc(c.ex)+"</div>":"")+
        (sess.shown?"<div class=\"t\">"+esc(c.tr)+"</div>"+(c.ex?"<div class=\"tiny\">"+esc(c.exTr)+"</div>":""):"");
    }
    if(canSpeak&&(!rev||sess.shown)){const sr=h("div","sayrow");[[c.fr,"Kelime","Kelime, dinle"],[c.ex,"Cümle","Cümle, dinle"]].forEach(x=>{if(!x[0])return;const b=sayBtn(x[0],x[1]);b.classList.add("sp");b.setAttribute("aria-label",x[2]);b.title=x[2];sr.appendChild(b);});f.appendChild(sr);}
    {const o=(!rev||sess.shown)&&okLine(c);if(o)f.querySelector(rev?".t":".w").after(o);
      const q=sess.shown&&verbOf(c);if(q){const b=h("button","say","Çekimi");b.type="button";b.onclick=()=>{fSel=q.inf;fRef=q.rf;fHit=null;location.hash="fiiller";};let sr=f.querySelector(".sayrow");if(!sr){sr=h("div","sayrow");f.appendChild(sr);}sr.appendChild(b);}}
    if(!sess.shown)sess.fl=0;else if(!sess.fl){sess.fl=1;f.classList.add("flip");}
    view.appendChild(f);
    const row=h("div","row stk");
    if(!sess.shown){const b=h("button","btn",rev?"Fransızcasını göster":"Anlamını göster");b.onclick=()=>{sess.shown=true;keepFocus(view,vVocab);};row.appendChild(b);}
    else{row.classList.add("grades");[["Bilemedim",0,"g0"],["Zor",1,"g1"],["Bildim",2,"g2"]].forEach(o=>{const b=h("button","btn "+o[2],"<span>"+o[0]+"</span><small>"+dayTxt(o[1]?INT[nextBox(c,o[1])]:0)+"</small>");b.onclick=()=>grade(o[1]);row.appendChild(b);});}
    view.appendChild(row);view.appendChild(keys((sess.shown?[["1","bilemedim"],["2","zor"],["3","bildim"]]:[["Boşluk","çevir"]]).concat(canSpeak&&(!rev||sess.shown)?[["R","dinle"]]:[],undo?[["Z","geri al"]]:[])));
    if(undo)view.appendChild(undoBtn());
    if(it.miss){const sk=h("button","back","Şimdilik geç, yarın sor");sk.onclick=skipCard;view.appendChild(sk);}
    const q=h("button","back","Turu bırak");q.onclick=()=>{sess=null;undo=null;vVocab();};view.appendChild(q);
  }else{
    undo=null;const c=h("section","card");
    c.innerHTML="<h1>Kelime kartları</h1><p class=\"lead\">Zorlandığın kelimeler daha sık, kolayca hatırladıkların daha seyrek karşına çıkar.</p>"+
      (!st.seen?"<p class=\"tiny\">"+uName(UN)+" içinde "+st.all+" kelime var, günde 10 yeni kelime yeter.</p>":"<div class=\"prog\"><span>Öğrenilen</span><div class=\"bar two\"><b style=\"width:"+Math.round(100*st.seen/st.all)+"%\"></b><i style=\"width:"+Math.round(100*st.learned/st.all)+"%\"></i></div><span class=\"n\">"+st.learned+" / "+st.all+"</span></div>");
    if(st.seen)c.appendChild(h("p","tiny","<i class=\"dot l\"></i> çalışıyorsun &nbsp; <i class=\"dot m\"></i> öğrendin"));
    const nf=Math.min(10,st.fresh+st.own),nd=Math.min(20,st.due),go=(t,k,g)=>{const b=h("button","btn"+(g?" ghost":""),t);b.onclick=()=>{startSession(k);vVocab();};return b;};
    if(nd)c.appendChild(go(nd<st.due?"20 kartı tekrar et ("+st.due+" bekliyor)":nd+" kartı tekrar et","rev"));
    if(nf){const rw=h("div","row");rw.appendChild(go(nf+" yeni kelime","new",!!nd));if(nd)rw.appendChild(go("İkisi birden ("+(nd+nf)+")","mix",true));c.appendChild(rw);}
    if(!nd&&!nf)c.appendChild(h("p","lead","Bugün tekrar edecek kartın yok. Bu bölümün bütün kelimelerini gördün."));
    c.appendChild(h("details","how","<summary>Tekrar zamanı nasıl belirleniyor?</summary><p>Bildiğin kelime 2, 4, 8, 16, sonra 32 gün ara ile sorulur. Zor dediğin bir sonraki basamağa geçmez, bilemediğin aynı turda bir daha gelir. Bir kelimeyi üç farklı günde hatırlarsan öğrenmiş sayılırsın.</p>"));
    view.appendChild(c);

    const l=h("section","card");l.appendChild(h("h2","","Kelime listesi"));
    const si=h("input","fld");si.type="search";si.id="vsearch";si.placeholder="Kelime ara (FR / TR)";si.setAttribute("aria-label","Kelime ara");si.autocomplete="off";
    l.appendChild(si);
    l.appendChild(ownForm());
    const res=h("ul","wl");res.hidden=true;l.appendChild(res);
    const grp=h("div");l.appendChild(grp);
    si.oninput=()=>{const v=si.value.trim();
      if(!v){res.hidden=true;grp.hidden=false;return;}
      const a=fold(v),hit=allCards().filter(x=>fold(x.fr).includes(a)||fold(x.tr).includes(a)).slice(0,40);
      res.innerHTML=hit.length?hit.map(x=>wordRow(x)).join(""):"<li style=\"display:block;color:var(--muted)\">Bu kelime hiçbir bölümde yok. İstersen “Kendi kelimeni ekle”den kendin yaz.</li>";
      res.hidden=false;grp.hidden=true;};
    const groups=[];
    if(S.custom.length)groups.push(["Eklediklerin",allCards().filter(v=>v.cat===-1),1]);
    CATS.forEach((n,i)=>groups.push([n,VOCAB.filter(v=>v.cat===i),0]));
    groups.forEach(g=>{const d=h("details");
      d.innerHTML="<summary>"+g[0]+"<span>"+g[1].length+" kelime</span></summary><ul class=\"wl"+(g[2]?" wdel":"")+"\">"+g[1].map(v=>wordRow(v,g[2])).join("")+"</ul>";
      grp.appendChild(d);});
    l.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)speak(b.dataset.say);});
    grp.onclick=e=>{const ed=e.target.closest("[data-ed]");if(ed){ownEdit=ed.dataset.ed;ownOpen=true;vVocab();const f=view.querySelector(".own");f.scrollIntoView({block:"center"});f.querySelector("input").focus({preventScroll:true});return;}
      const d=e.target.closest("[data-del]");if(!d)return;const fr=d.dataset.del;
      S.custom=S.custom.filter(x=>x.fr!==fr);delete S.cards[fr];if(ownEdit===fr)ownEdit=null;save();vVocab();};
    view.appendChild(l);
  }
}

/* kendi kelimeni ekle: derste, filmde, sokakta duyduğun kelime yeni kelimelerin başına geçer */
let ownOpen=false,ownEdit=null;
function ownForm(){
  const E0=S.custom.find(x=>x.fr===ownEdit),d=h("details","own","<summary>"+(E0?"Kelimeni düzenle":"Kendi kelimeni ekle")+"</summary>"),f=h("form","ownf"),I=(t,p,fr,req)=>{const w=h("label","","<span>"+t+"</span>"),i=h("input","fld");i.type="text";i.placeholder=p;i.autocomplete="off";i.maxLength=160;i.required=!!req;if(fr){i.lang="fr";i.spellcheck=false;i.setAttribute("autocapitalize","off");}w.appendChild(i);return [w,i];};
  const [a,fr]=I("Fransızcası","une librairie",1,1),[b,tr]=I("Türkçesi","kitapçı",0,1),[c,ex]=I("Örnek cümle","J'achète un livre à la librairie.",1),[e,et]=I("Cümlenin Türkçesi","Kitapçıdan bir kitap alıyorum."),bt=h("button","btn",E0?"Kaydet":"Kartlarıma ekle"),m=h("p","tiny","İsimleri un ya da une ile yaz, cinsiyetini de öğrenirsin.");m.setAttribute("role","status");
  const xd=h("details","exd","<summary>Örnek cümle ekle</summary>");xd.append(c,e);xd.open=!!(E0&&(E0.ex||E0.exTr));
  if(E0){fr.value=E0.fr;tr.value=E0.tr;ex.value=E0.ex||"";et.value=E0.exTr||"";}
  let last=fr,force="";const bar=accBar({get disabled(){return false;},get value(){return last.value;},set value(v){last.value=v;},get selectionStart(){return last.selectionStart;},get selectionEnd(){return last.selectionEnd;},dispatchEvent(){},focus(){last.focus();},setSelectionRange(x,y){last.setSelectionRange(x,y);}});
  [fr,ex].forEach(i=>i.addEventListener("focus",()=>{last=i;}));
  f.onsubmit=ev=>{ev.preventDefault();const v=x=>x.value.replace(/\s+/g," ").trim(),k=v(fr),t=v(tr);if(!k||!t){m.textContent="Fransızcasını ve Türkçesini yaz, gerisi isteğe bağlı.";(k?tr:fr).focus();return;}
    /* aksan anlamı değiştirir (ou, où): birebir aynısı eklenmez, benzeri sorulur */
    const id=s=>norm(s).normalize("NFC"),all=allCards().filter(x=>!E0||x.fr!==E0.fr),old=all.find(x=>id(x.fr)===id(k)),nr=!old&&force!==k&&all.find(x=>bare(x.fr)===bare(k));
    if(old){m.textContent="Bu kelime zaten kartlarında: "+old.fr+" = "+old.tr+".";fr.focus();return;}
    if(nr){m.textContent="Kartlarında buna benzeyen bir kelime var: "+nr.fr+" = "+nr.tr+". Seninki farklıysa bir daha dokun, eklensin.";force=k;bt.textContent=E0?"Yine de kaydet":"Yine de ekle";return;}
    const n0={fr:k,tr:t,ex:v(ex),exTr:v(et)};if(E0){Object.assign(E0,n0);if(ownEdit!==k&&S.cards[ownEdit]){S.cards[k]=S.cards[ownEdit];delete S.cards[ownEdit];}ownEdit=null;}else S.custom.push(n0);save();ownOpen=true;const y=view.parentElement.scrollTop;vVocab();view.parentElement.scrollTop=y;toast("“"+esc(k)+"” "+(E0?"güncellendi.":"kartlarına eklendi."));const n=view.querySelector(".ownf input");if(n)n.focus({preventScroll:true});};
  if(E0){const q=h("button","back","Vazgeç");q.type="button";q.onclick=()=>{ownEdit=null;const y=view.parentElement.scrollTop;vVocab();view.parentElement.scrollTop=y;};f.append(a,bar,b,xd,bt,q,m);}else f.append(a,bar,b,xd,bt,m);f.noValidate=true;d.appendChild(f);d.open=ownOpen;d.ontoggle=()=>{ownOpen=d.open;};return d;}

/* ===================== GRAMMAR ===================== */
let gOpen=-1,gTab="konu",gSet=0;const GS=6;
/* sonda bir iki soru artıyorsa önceki sete katılır */
const nSets=n=>Math.max(1,n%GS>2?Math.ceil(n/GS):Math.floor(n/GS)),setEnd=(k,n)=>k===nSets(n)-1?n:(k+1)*GS;
/* Konu ile Alıştırmalar arasında gidip gelince kaldığın yere dönersin */
const gPos={},gKey=()=>GRAMMAR[gOpen].id+gTab+(gTab==="alis"?gSet:"");
function gGo(t){const m=view.parentElement;gPos[gKey()]=m.scrollTop;gTab=t;vGrammar();m.scrollTop=gPos[gKey()]||0;}
const wide=()=>window.matchMedia("(min-width:960px)").matches;
const tidy=x=>x.replace(/<h3>/g,"<h2 class=\"l3\">").replace(/<\/h3>/g,"</h2>").replace(/<th><\/th>/g,"<td></td>");
function vGrammar(){
  stopSpeak();view.innerHTML="";view.className="wrap";run();
  if(gOpen<0){
    view.appendChild(h("h1","","Gramer"));
    view.classList.add("open2","gram");
    const okN=l=>l.ex.filter(x=>S.ex[xk(l,x)]===1).length,seenN=l=>l.ex.filter(x=>xk(l,x) in S.ex).length,open=i=>{const l=GRAMMAR[i];gOpen=i;gSet=Math.max(0,Math.floor(l.ex.findIndex(x=>S.ex[xk(l,x)]!==1)/GS));gTab="konu";vGrammar();view.parentElement.scrollTop=0;};
    {const i=GRAMMAR.findIndex(l=>seenN(l)&&okN(l)<l.ex.length);if(i>=0){const l=GRAMMAR[i],c=h("section","card kal0","<small>Kaldığın yer</small><h2>"+l.tt+"</h2><div class=\"bar\"><i style=\"width:"+Math.round(100*okN(l)/l.ex.length)+"%\"></i></div>"),b=h("button","btn","Devam et · "+okN(l)+" / "+l.ex.length);b.type="button";b.onclick=()=>open(i);c.appendChild(b);view.appendChild(c);}}
    view.appendChild(h("h2","lsec",uName(UN)+" dersleri"));
    GRAMMAR.forEach((l,i)=>{const ok=okN(l),n=l.ex.length,dn=ok===n,b=h("button","litem"+(dn?" dn":seenN(l)?" yr":""),"<strong>"+l.tt+"</strong><span class=\"pill"+(dn?" on":"")+"\">"+(dn?"✓ ":"")+ok+" / "+n+"</span><span class=\"ftag fr\" lang=\"fr\">"+l.title+"</span><small>"+l.sub+"</small>");
      b.onclick=()=>open(i);view.appendChild(b);});
    const R=h("div","hside");view.appendChild(R);
    {const nl=NOTES.filter(n=>S.pl||n.e.length),dn=nl.filter(n=>S.pen[n.id]).length,pb=h("button","penc","<small>Türkçeden gelen hatalar"+(dn?" · "+dn+" / "+nl.length:"")+"</small><strong>Kırmızı Kalem</strong><span><s class=\"fr\" lang=\"fr\">Je suis 20 ans.</s> <b class=\"fr\" lang=\"fr\">J'ai 20 ans.</b></span><span>Bir öğrencinin defterindeki hataları bul, düzelt.</span>");
    pb.type="button";pb.onclick=()=>{pOpen=-1;location.hash="kalem";};R.append(h("h2","lsec","Çalışma araçları"),pb);
      const fb=h("button","litem","<strong>Fiil çekimleri</strong><span class=\"pill\">"+Object.keys(VERBES).length+" fiil</span><small>Dört zamanda, bütün kişilerle çekim tabloları</small>");fb.type="button";fb.onclick=()=>{location.hash="fiiller";};
      const rb=h("button","litem","<strong>Fransızca nasıl okunur?</strong><small>Okunmayan harfler, geniz sesleri, kelimeleri bağlama</small>");rb.type="button";rb.onclick=()=>{location.hash="okunus";};R.append(rb,fb);}
    GRAMMAR.forEach((l,i)=>{const ok=l.ex.filter((x,j)=>S.ex[xk(l,x)]===1).length;
      const b=h("button","litem","<strong>"+l.tt+"</strong><span class=\"pill"+(ok===l.ex.length?" on":"")+"\">"+ok+" / "+l.ex.length+"</span><span class=\"ftag fr\" lang=\"fr\">"+l.title+"</span><small>"+l.sub+"</small>");
      b.onclick=()=>{gOpen=i;gSet=Math.max(0,Math.floor(l.ex.findIndex(x=>S.ex[xk(l,x)]!==1)/GS));gTab="konu";vGrammar();view.parentElement.scrollTop=0;};view.appendChild(b);});
    return;
  }
  const l=GRAMMAR[gOpen];
  const back=h("button","back","← Gramer konuları");back.onclick=()=>{gOpen=-1;vGrammar();};view.appendChild(back);
  if(wide()&&gTab==="konu")gTab="alis";
  const bad=l.ex.filter((x,i)=>S.ex[xk(l,l.ex[i])]===0).length,gs=h("div","seg gseg");gs.setAttribute("role","group");gs.setAttribute("aria-label","Ders görünümü");
  [["konu","Konu"],["alis","Alıştırmalar"],["hata","Gramer hatalarım"+(bad?" ("+bad+")":"")]].forEach(o=>{const b=h("button",gTab===o[0]?"on":"",o[1]);b.type="button";b.setAttribute("aria-pressed",gTab===o[0]);b.onclick=()=>gGo(o[0]);gs.appendChild(b);});view.appendChild(gs);if(gTab!=="konu"&&!wide())view.prepend(h("h1","sr",l.tt));
  view.className="wrap two gr";view.dataset.gt=gTab;
  const c=h("section","card lesson gles","<h1>"+l.tt+"</h1><p class=\"ftag fr\" lang=\"fr\">"+l.title+"</p>"+tidy(l.html)+"<p class=\"tiny adl\">Derslerdeki adı: <span class=\"fr\" lang=\"fr\">"+l.ad[0]+"</span> ("+l.ad[1]+")</p>");
  const lk=h("button","back","Bu dersin bağlantısını kopyala");lk.type="button";lk.onclick=()=>{const u=location.href.split("#")[0]+"#gramer/"+l.id,no=()=>toast("Kopyalanamadı. Bağlantı: "+esc(u));try{navigator.clipboard.writeText(u).then(()=>toast("Bağlantı kopyalandı."),no);}catch(e){no();}};c.appendChild(lk);const cb=h("button","btn gnext","Alıştırmalara geç");cb.onclick=()=>gGo("alis");{const tc=timeCard(l.id);if(tc)c.insertBefore(tc,c.children[2]||null);}lessonSound(c);lessonTry(c,l);c.appendChild(cb);view.appendChild(c);
  const e=h("section","card gex");e.appendChild(h("h2","",gTab==="hata"?"Gramer hatalarım":"Alıştırmalar"));
  if(gTab==="hata"&&!bad)e.appendChild(h("p","lead","Bu derste düzeltilecek yanlışın yok."));
  const box=h("div");box.style.cssText="display:flex;flex-direction:column;gap:14px";
  let any=false,rsBtn=null;
  /* uzun dersler altışar soruluk setlere bölünür */
  const sets=gTab==="hata"||gSet<0?1:nSets(l.ex.length);if(gSet>=sets)gSet=sets-1;
  if(sets>1){const sg=h("div","seg sets");sg.setAttribute("role","group");sg.setAttribute("aria-label","Soru seti");
    for(let k=0;k<sets;k++){const part=l.ex.slice(k*GS,setEnd(k,l.ex.length)),dn=part.every(x=>S.ex[xk(l,x)]===1),b=h("button",(k===gSet?"on":"")+(dn?" dn":""),(k*GS+1)+"–"+setEnd(k,l.ex.length));b.type="button";b.setAttribute("aria-pressed",k===gSet);b.onclick=()=>{gSet=k;vGrammar();view.parentElement.scrollTop=0;};sg.appendChild(b);}e.appendChild(sg);}
  l.ex.forEach((x,i)=>{const key=xk(l,x),prev=S.ex[key];if(gTab==="hata"&&prev!==0)return;if(sets>1&&Math.min(sets-1,Math.floor(i/GS))!==gSet)return;
    const el=qEl(x,ok=>{S.ex[key]=ok?1:0;did("ex");save();const w=el.querySelector(".was");if(w)w.remove();},i+1,true);
    if(prev!==undefined){any=true;el.querySelector(".qt").insertAdjacentHTML("beforeend"," <span class=\"was "+(prev?"ok":"no")+"\">"+(prev?"önceki: doğru":"önceki: yanlış")+"</span>");}
    box.appendChild(el);});
  if(any){const rs=h("button","back danger","Bu konunun sonuçlarını sıfırla");let ra=false;
    rs.onclick=()=>{if(!ra){ra=true;rs.textContent="Emin misin? Sıfırlamak için tekrar dokun";return;}l.ex.forEach((x,i)=>{delete S.ex[xk(l,l.ex[i])];});save();vGrammar();view.parentElement.scrollTop=0;};
    rsBtn=rs;}
  e.appendChild(box);
  if(sets>1&&gSet<sets-1){const nb=h("button","btn","Sonraki set");nb.onclick=()=>{gSet++;vGrammar();view.parentElement.scrollTop=0;};e.appendChild(nb);}
  if(rsBtn)e.appendChild(rsBtn);view.appendChild(e);
  if(gOpen<GRAMMAR.length-1){const n=h("button","btn ghost","Sonraki konu: "+GRAMMAR[gOpen+1].tt);n.onclick=()=>{gOpen++;gSet=0;gTab="konu";vGrammar();view.parentElement.scrollTop=0;};view.appendChild(n);}
  else{const n=h("button","btn ghost","Okumaya geç");n.onclick=()=>{location.hash="okuma";};view.appendChild(n);}
}

/* ===================== READING: ekranlar ===================== */
let rMode="txt",rOpen=-1,cur=null,AL=null;
/* Fransızcada noktalama ve saat satır sonunda bölünmez */
const nb=t=>t.replace(/ ([:;!?»])/g,"\u00a0$1").replace(/« /g,"«\u00a0").replace(/(\d) h(?: (?=\d\d))?/g,m=>m.replace(/ /g,"\u00a0"));
function gloss(fr,si){return nb(esc(fr)).replace(/\[([^|\]]+)\|([^\]]+)\]/g,(m,a,b)=>'<span class="g" role="button" tabindex="0" data-s="'+si+'" data-tr="'+b.replace(/"/g,"&quot;")+'">'+a+'</span>');}
function glossBind(el,t){
  el.addEventListener("click",e=>{const g=e.target.closest(".g");if(g){e.stopPropagation();openSheet(g,t);}});
  el.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("g")){e.preventDefault();openSheet(e.target,t);}});
}
/* noktalı çizgileri gizler; kelimeler yine dokununca açılır */
function hintBtn(box){
  const b=h("button","say hb"),set=()=>{box.classList.toggle("nohint",!!S.nohint);b.textContent=S.nohint?"İpuçlarını göster":"İpuçlarını gizle";b.setAttribute("aria-pressed",!!S.nohint);};
  b.type="button";b.onclick=()=>{S.nohint=S.nohint?0:1;save();set();};set();return b;
}
function guessBtn(){const b=h("button","say hb",""),set=()=>{b.textContent=S.guess?"Tahmin modu açık":"Önce tahmin et";b.setAttribute("aria-pressed",!!S.guess);};b.type="button";b.onclick=()=>{S.guess=S.guess?0:1;save();set();};set();return b;}
function rateBtn(){const R=[[.7,"yavaş"],[.9,"normal"],[1.05,"hızlı"]],b=h("button","say hb",""),at=()=>Math.max(0,R.findIndex(r=>r[0]===(S.rate||.9))),set=()=>{b.textContent="Hız: "+R[at()][1];};b.type="button";b.onclick=()=>{S.rate=R[(at()+1)%3][0];save();set();};set();return b;}
/* cihazda Fransızca ses yoksa düğmenin yanında söyle */
function noFrVoice(){try{const v=speechSynthesis.getVoices();return v.length>0&&!v.some(x=>/^fr/i.test(x.lang));}catch(e){return false;}}
const VOICE_NOTE="Bu cihazda Fransızca ses bulunamadı, telaffuz hatalı olabilir. Cihazın dil ayarlarından Fransızca ses ekleyebilir ya da başka bir tarayıcı deneyebilirsin.";
function quizBlock(t,store,doneMsg){
  const qs=h("section","card");qs.appendChild(h("h2","","Anladın mı?"));
  const box=h("div");box.style.cssText="display:flex;flex-direction:column;gap:14px";
  const res=h("p","tip");res.hidden=true;let ans=0,sc=0;
  t.q.forEach((q,i)=>box.appendChild(qEl(q,ok=>{ans++;if(ok)sc++;if(ans===t.q.length){store[t.id]={s:sc,n:t.q.length};did("read",{m:store===S.docs?"doc":store===S.gaz?"gaz":"txt",id:t.id});save();
    res.hidden=false;res.innerHTML="Sonuç: <b>"+sc+" / "+t.q.length+"</b>. "+(sc===t.q.length?"Tertemiz.":"Açıklamalar soruların altında.");}},i+1)));
  qs.append(box,res);return qs;
}
function trBlock(t,label,sep){
  const tr=h("details","card");
  tr.innerHTML="<summary>"+label+"<span>önce kendin dene</span></summary><p style=\"font-size:.92rem;padding-bottom:6px\">"+t.s.map(s=>(s.sp?"<b>"+s.sp+":</b> ":"")+esc(s.tr)).join(sep||"<br>")+"</p>";
  return tr;
}
function vRead(){
  if(rNext){const f=rNext;rNext=null;f();return;}
  if(rOpen<0&&(rMode==="dos"||rMode==="gaz"))rMode="ali";
  view.innerHTML="";closeSheet();stopSpeak();run();view.className="wrap"+(rOpen>=0&&rMode!=="ali"?" two":"");
  if(rOpen<0){
    view.appendChild(h("h1","",rMode==="ali"?"Belle-Rive vakaları":"Okuma"));
    if(rMode!=="ali"){const seg=h("div","seg");seg.setAttribute("role","group");seg.setAttribute("aria-label","Okuma türü");
      [["txt","Metinler"],["doc","Belgeler"]].forEach(o=>{const b=h("button",rMode===o[0]?"on":"",o[1]);b.type="button";b.setAttribute("aria-pressed",rMode===o[0]);b.onclick=()=>{rMode=o[0];vRead();};seg.appendChild(b);});
      view.appendChild(seg);}
    const item=(title,sub,pill,on,i)=>{const b=h("button","litem","<strong class=\"fr\" lang=\"fr\">"+esc(title)+"</strong><span class=\"pill"+(on?" on":"")+"\">"+pill+"</span><small>"+sub+"</small>");
      b.onclick=()=>{rOpen=i;AL=null;vRead();view.parentElement.scrollTop=0;};view.appendChild(b);};
    if(rMode==="doc"){
      view.appendChild(h("p","lead","Afiş, bilet, mesaj, ilan: günlük hayatta karşına çıkacak metinler."));
      DOCS.forEach((d,i)=>{const r=S.docs[d.id];item(d.title,d.sub,r?r.s+" / "+r.n:"yeni",r,i);});
    }else if(rMode==="ali"){
      dosList(item);
    }else{
      view.appendChild(h("p","lead",uName(UN)+" metinleri. Altında noktalı çizgi olan bir kelimeye dokununca "+(S.guess?"önce anlamını tahmin et, sonra Türkçesini gör.":"Türkçesini görürsün.")));
      TEXTS.forEach((t,i)=>{const r=S.read[t.id];item(t.title,t.sub,r?r.s+" / "+r.n:"yeni",r,i);});
    }
    return;
  }
  if(rMode==="doc")return vDoc(DOCS[rOpen]);
  if(rMode==="ali")return vCase(CASES[rOpen]);
  if(rMode==="dos")return vDossier(DOSSIERS[rOpen]);
  if(rMode==="gaz")return vGaz(GAZ[rOpen]);
  const t=TEXTS[rOpen];
  const back=h("button","back","← Metinler");back.onclick=()=>{rOpen=-1;vRead();};view.appendChild(back);
  const pg=h("article","page");pg.appendChild(h("h1","fr",esc(t.title)));
  if(canSpeak){const lb=h("button","say","Metni dinle");lb.type="button";let playing=false;
    const mark=i=>{pg.querySelectorAll(".txt .s").forEach((x,j)=>x.classList.toggle("on",j===i));};
    const reset=()=>{playing=false;lb.textContent="Metni dinle";mark(-1);};
    lb.onclick=()=>{if(playing){stopSpeak();reset();return;}playing=true;lb.textContent="Durdur";speakAll(t.s.map(x=>plainFr(x.fr)),reset,mark);};
    pg.appendChild(lb);if(noFrVoice())pg.appendChild(h("p","tiny",VOICE_NOTE));}
  const tx=h("div","txt");
  if(t.chat){t.s.forEach((s,i)=>tx.appendChild(h("p","chat s","<span class=\"sp\">"+s.sp+"</span>"+gloss(s.fr,i))));}
  else{let p=h("p");t.s.forEach((s,i)=>{if(s.br){tx.appendChild(p);p=h("p");}p.appendChild(h("span","s",gloss(s.fr,i)+" "));});tx.appendChild(p);}
  glossBind(tx,t);
  if(canSpeak)pg.appendChild(rateBtn());
  {const o=h("button","say hb ayb","Seçenekler"),x=[hintBtn(pg),guessBtn()];o.type="button";o.setAttribute("aria-expanded","false");o.onclick=()=>{const a=pg.classList.toggle("ayac");o.setAttribute("aria-expanded",a);};x.forEach(b=>b.classList.add("ay"));pg.append(o,...x);}pg.appendChild(tx);view.appendChild(pg);
  view.appendChild(trBlock(t,"Türkçesi",t.chat?"":" "));
  view.appendChild(quizBlock(t,S.read));
  const nx=h("button","btn ghost",rOpen<TEXTS.length-1?"Sonraki metin":"Belgelere geç");
  nx.onclick=()=>{if(rOpen<TEXTS.length-1)rOpen++;else{rMode="doc";rOpen=-1;}vRead();view.parentElement.scrollTop=0;};view.appendChild(nx);
}
function docLines(a,d){d.s.forEach((s,i)=>{const n=s.i==null?i:s.i;
  if(d.kind==="sms")a.appendChild(h("p","bub"+(s.me?" me":""),"<span class=\"sp\">"+s.sp+"</span>"+gloss(s.fr,n)));
  else a.appendChild(h("p","dl"+(s.c?" "+s.c:""),gloss(s.fr,n)));});}
function vDoc(d){
  const back=h("button","back","← Belgeler");back.onclick=()=>{rOpen=-1;vRead();};view.appendChild(back);
  view.appendChild(h("h1","sr fr",esc(d.title)));const a=h("article","doc "+d.kind);
  docLines(a,d);
  glossBind(a,d);view.appendChild(a);a.prepend(hintBtn(a));
  view.appendChild(trBlock(d,"Türkçesi"));
  view.appendChild(quizBlock(d,S.docs));
  const nx=h("button","btn ghost",rOpen<DOCS.length-1?"Sonraki belge":"Vakalara geç");
  nx.onclick=()=>{if(rOpen>=DOCS.length-1){rOpen=-1;location.hash="dosyalar";return;}rOpen++;vRead();view.parentElement.scrollTop=0;};view.appendChild(nx);
}
function vCase(c){
  if(!AL||AL.id!==c.id)AL={id:c.id,order:shuffle(c.sus.map((x,i)=>i)),clear:{},step:1,tries:0,badS:{},msg:""};
  const back=h("button","back","← Vakalar");back.onclick=()=>{rOpen=-1;AL=null;vRead();};view.appendChild(back);
  const top=h("section","card","<h1 class=\"fr\" lang=\"fr\">"+esc(c.title)+"</h1><p class=\"fr casep\">"+c.intro.map(s=>gloss(s.fr,s.i)).join(" ")+"</p>");
  glossBind(top,c);view.appendChild(top);
  const f=h("section","card facts","<h2>Kesin bilinenler</h2><ul>"+c.facts.map(s=>"<li class=\"fr\" lang=\"fr\">"+gloss(s.fr,s.i)+"</li>").join("")+"</ul>");
  glossBind(f,c);view.appendChild(f);
  view.appendChild(h("p","lead",AL.step===1?"İfadeleri oku. Kim yalan söylüyor?":AL.step===2?"Doğru kişi. Peki hangi cümlesi onu ele veriyor?":AL.step<3?"Bu cümleyi hangi kesin bilgi çürütüyor?":"Vaka çözüldü."));
  if(AL.msg&&AL.step<3)view.appendChild(h("p","fb no",AL.msg));
  if(AL.step===2.5){const fc=h("section","card"),fo=h("div","opts");fc.appendChild(h("h2","","Kanıt hangisi?"));
    (AL.fo=AL.fo||shuffle(c.facts.map((f,i)=>i))).forEach(i=>{const b=h("button","opt"+(AL.badF===i?" wrong":""),esc(plainFr(c.facts[i].fr)));b.lang="fr";b.disabled=AL.badF===i;
      b.onclick=()=>{if([].concat(c.proof).includes(i)){AL.step=3;AL.msg="";S.alibi[c.id]={t:AL.tries};bump("lec",AL.tries===0);did("read",{m:"ali",id:c.id});save();}else{AL.badF=i;AL.tries++;AL.msg="Bu bilgi o cümleyle çelişmiyor. Diğerine bak.";}vRead();};fo.appendChild(b);});
    fc.appendChild(fo);view.appendChild(fc);}
  AL.order.forEach(si=>{const x=c.sus[si],cl=AL.clear[si],hit=AL.step>1&&x.liar;
    const card=h("section","card sus"+(cl?" clear":"")+(hit?" hit":""));
    card.appendChild(h("h3","",esc(x.n)+(cl?" <span class=\"was ok\">doğru söylüyor</span>":hit?" <span class=\"was no\">yalan söylüyor</span>":"")));
    if(hit&&AL.step===2){
      const box=h("div","opts");
      x.s.forEach((s,j)=>{const b=h("button","opt"+(AL.badS[j]?" wrong":""),esc(plainFr(s.fr)));b.disabled=!!AL.badS[j];
        b.onclick=()=>{if(j===x.key){AL.step=2.5;AL.msg="";}else{AL.badS[j]=1;AL.tries++;AL.msg="Bu cümle bilinenlerle çelişmiyor. Diğerlerine bak.";}
          vRead();};box.appendChild(b);});
      card.appendChild(box);
    }else{
      card.appendChild(h("p","fr casep",x.s.map((s,j)=>(hit&&AL.step>2&&j===x.key?"<mark>":"")+gloss(s.fr,s.i)+(hit&&AL.step>2&&j===x.key?"</mark>":"")).join(" ")));
      if(canSpeak){const sb=sayBtn(x.s.map(s=>plainFr(s.fr)).join(" "),"İfadeyi dinle");card.appendChild(sb);}
      if(AL.step===1&&!cl){const b=h("button","btn ghost","Yalan söyleyen "+esc(x.n));
        b.onclick=()=>{if(x.liar){AL.step=2;AL.msg="";}else{AL.clear[si]=1;AL.tries++;AL.msg=esc(x.n)+" doğru söylüyor: ifadesi bilinenlerle çelişmiyor. Tekrar dene.";}vRead();};
        card.appendChild(b);}
    }
    glossBind(card,c);view.appendChild(card);});
  if(AL.step===3){
    view.appendChild(h("section","card","<h2>Neden?</h2><p class=\"tip\">"+c.why+"</p><p class=\"lead\">"+(AL.tries===0?"İlk denemede çözdün.":AL.tries+" yanlış denemeden sonra çözdün.")+"</p>"));
    view.appendChild(trBlock(c,"Türkçesi"));
    const nx=h("button","btn",rOpen<CASES.length-1?"Sonraki vaka":"Vaka listesi");
    nx.onclick=()=>{AL=null;if(rOpen<CASES.length-1)rOpen++;else rOpen=-1;vRead();view.parentElement.scrollTop=0;};view.appendChild(nx);
  }
}
function openSheet(g,t){
  document.querySelectorAll(".g.on").forEach(x=>x.classList.remove("on"));g.classList.add("on");
  const fr=g.textContent.replace(/\u00a0/g," "),tr=g.dataset.tr,sent=t.s[+g.dataset.s];cur={fr,tr,ex:plainFr(sent.fr),exTr:sent.tr};$("sh-say").hidden=!canSpeak;
  $("sh-fr").textContent=fr;$("sh-tr").textContent=tr;
  /* "önce tahmin": anlamı göstermeden üç seçenek sorar, yanlış şıklar aynı metnin diğer ipuçlarından gelir */
  const gb=$("sh-guess"),others=[...new Set(t.s.flatMap(x=>[...x.fr.matchAll(/\[[^|\]]+\|([^\]]+)\]/g)].map(m=>m[1])))].filter(x=>x!==tr&&x[0]!=="(");
  const ask=!!S.guess&&tr[0]!=="("&&others.length>1;gb.hidden=!ask;$("sh-tr").hidden=ask;$("sheet").classList.toggle("asking",ask);gb.innerHTML="";
  if(ask){gb.appendChild(h("p","tiny","Cümleye bak, sence ne demek?"));const g2=h("div","opts");
    shuffle([tr].concat(shuffle(others).slice(0,2))).forEach(o=>{const b=h("button","opt tr",esc(o));b.type="button";
      b.onclick=()=>{[...g2.children].forEach(c=>{c.disabled=true;if(c.textContent===tr)c.classList.add("right");});if(o!==tr)b.classList.add("wrong");$("sheet").classList.remove("asking");};g2.appendChild(b);});gb.appendChild(g2);}
  $("sh-sent").style.display="none";$("sh-sent").textContent=sent.tr;
  const has=allCards().some(c=>c.fr===fr);const a=$("sh-add");a.disabled=has;a.textContent=has?"Kartlarında var":"Kartlarıma ekle";
  const sh=$("sheet"),mn=view.parentElement;sh.classList.add("open");if(!wide())view.style.paddingBottom=sh.offsetHeight+"px";
  sheetFrom=g;sh.setAttribute("aria-label",fr+": çeviri");sh.focus({preventScroll:true});
  sheetAt();
  if(!wide()){const r=g.getBoundingClientRect(),top=sh.getBoundingClientRect().top;if(r.bottom>top-12)mn.scrollTop+=r.bottom-top+60;}
}
let sheetFrom=null;
/* geniş ekranda çeviri, dokunulan kelimenin hemen altında (yer yoksa üstünde) açılır: sağdaki soruları örtmez */
function sheetAt(){const sh=$("sheet"),s=sh.style;if(!wide()||!sheetFrom){s.left=s.right=s.top=s.bottom="";return;}
  const r=[...sheetFrom.getClientRects()].pop(),m=view.parentElement.getBoundingClientRect();if(!r)return;if(r.bottom<m.top||r.top>innerHeight){closeSheet();return;}
  const bx=sheetFrom.closest(".page,.doc,.card,.dossec"),w=sh.offsetWidth,hh=sh.offsetHeight,up=r.bottom+10+hh>innerHeight-8&&r.top-10-hh>8;
  s.right="auto";s.left=Math.max(m.left+12,Math.min(r.left-16,(bx?bx.getBoundingClientRect().right:innerWidth-16)-w))+"px";s.top=up?"auto":Math.min(r.bottom+10,innerHeight-hh-8)+"px";s.bottom=up?innerHeight-r.top+10+"px":"auto";}
view.parentElement.addEventListener("scroll",()=>{if(sheetFrom)sheetAt();},{passive:true});window.addEventListener("resize",()=>{if(sheetFrom)sheetAt();});
function closeSheet(){const sh=$("sheet"),back=sheetFrom&&sheetFrom.isConnected&&sh.contains(document.activeElement)?sheetFrom:null;sheetFrom=null;sh.classList.remove("open");if(back)back.focus({preventScroll:true});view.style.paddingBottom="";document.querySelectorAll(".g.on").forEach(x=>x.classList.remove("on"));}
$("sh-close").onclick=closeSheet;
$("sh-full").onclick=()=>{$("sh-sent").style.display="block";sheetAt();};
$("sh-say-w").onclick=()=>{if(cur)speak(cur.fr);};
$("sh-say-s").onclick=()=>{if(cur)speak(cur.ex);};
document.addEventListener("click",e=>{if(!$("sheet").classList.contains("open"))return;if(e.target.closest("#sheet")||e.target.closest(".g"))return;closeSheet();});
$("sh-add").onclick=()=>{if(!cur)return;S.custom.push({fr:cur.fr,tr:cur.tr,ex:cur.ex,exTr:cur.exTr});save();$("sh-add").disabled=true;$("sh-add").textContent="Eklendi";};

/* ===================== TEST, PROVA, KONU KARNESİ ===================== */
let T=null,E=null,tick=null;
(function tagAll(){
  ALLU.forEach(u=>{u.grammar.forEach(l=>l.ex.forEach(x=>x.k=l.id));u.texts.forEach(t=>t.q.forEach(x=>{x.k="lec";x.from="t:"+t.id;}));});
  DOCS.forEach(d=>d.q.forEach(x=>{x.k="lec";x.from="d:"+d.id;}));
  ALLU.forEach(u=>u.pool.forEach(x=>{x.un=u.n;}));
  const t1="pc pc pc neg neg neg temps temps temps neg pc pc neg voc1 voc1 temps".split(" ");
  const t2="imp imp imp imp imp yen yen yen adj adj adj voc2 voc2 adj".split(" ");
  TESTPOOL1.forEach((x,i)=>x.k=t1[i]);TESTPOOL2.forEach((x,i)=>x.k=t2[i]);
})();
const mean=t=>t.replace(/\([^)]*\)/g,"").split(/[,;]/).map(x=>x.trim()).filter(Boolean);
/* “oyuncu” hem comédien hem joueur: ikisi aynı soruda şık olursa iki doğru cevap çıkar */
const sameTr=(a,b,hard)=>{const m=mean(b);return a===b||(hard||!/\(/.test(a)||!/\(/.test(b))&&mean(a).some(x=>m.includes(x));};
/* bir turda aynı şeyi iki kez sormamak için: kelime sorusunda kart, ötekilerde metin, bağlam ve şıklar */
let CARDK=null;const cardOf=t=>{if(!CARDK){CARDK=new Map();const n=x=>bare(x.replace(/\([^)]*\)/g,"")).replace(/^(une?|les?|la|l'|des) ?/,"").trim();CARDK.n=n;ALLV.forEach(v=>{if(!CARDK.has(n(v.fr)))CARDK.set(n(v.fr),v.fr);});}return CARDK.get(CARDK.n(t));};
function hedef(q){const m=/^« (.+) » ne demek/.exec(q.q);if(m)return "fr:"+(q.card||cardOf(m[1])||bare(m[1]));return (q.ctx||"")+"|"+q.q+"|"+(q.o?q.o.slice().sort().join("|"):q.a[0]);}
function tekil(l,seen){seen=seen||new Set();return l.filter(q=>{const k=hedef(q);return seen.has(k)?false:!!seen.add(k);});}
function autoVoc(un,n,opts,used){
  const V0=unitOf(un).vocab,V1=used?V0.filter(v=>!used.has("fr:"+v.fr)):V0,V=V1.length>=n?V1:V0,seen=V.filter(v=>S.cards[v.fr]);
  return shuffle(seen.length>=n?seen:V).slice(0,n).map(v=>{
    const d=[];shuffle(V0.filter(x=>!sameTr(x.tr,v.tr))).forEach(x=>{if(d.length<opts-1&&!d.some(y=>sameTr(y,x.tr)))d.push(x.tr);});
    return {t:"m",tr:1,k:"voc"+un,q:"« "+v.fr+" » ne demek?",o:[v.tr].concat(d),a:0,e:v.ex?v.ex+" = "+v.exTr:"",card:v.fr};});
}
/* hızlı alıştırmaların kapsamı: çalışılan bölüme kadar, istenirse bütün defter */
const scope=()=>S.all?UNITS.length:UN,lo=()=>S.all||!UN?0:1;
const kUnit=k=>{const m=/^voc(\d)$/.exec(k);if(m)return +m[1];const u=ALLU.find(x=>x.grammar.some(l=>l.id===k));return u?u.n:1;};
const trapPool=mx=>BANK.filter(x=>x.trap&&kUnit(x.k)<=mx&&kUnit(x.k)>=lo());
const poolSize=(k,mx)=>k==="cloze"?clozePool(mx).length:k==="ordre"||k==="dictee"?orderPool(mx).length:k==="genre"?genderPool(mx).length:k==="verbe"?verbPool(mx).length:k==="trap"?trapPool(mx).length:99;
/* présent ve participe passé Bölüm 1'in, imparfait Bölüm 2'nin konusu; ötekilerin bölümü yanında yazar */
const verbPool=max=>FORMS.filter(f=>max===0?f[2]==="présent":(f[3]||(f[2]==="imparfait"?2:1))<=(max||2));
function verbQs(n,max){
  const infs=Object.keys(INF);
  return shuffle(verbPool(max)).slice(0,n).map(f=>{const d=shuffle(infs.filter(x=>x!==f[1])).slice(0,3);
    return {t:"m",k:"verbe",q:"« "+f[0]+" » hangi fiilin çekimi?",o:[f[1]].concat(d),a:0,e:f[1]+" = "+INF[f[1]]+" ("+f[2]+")"};});
}
function pick(k,n){return shuffle(BANK.filter(x=>x.k===k)).slice(0,n);}
const EXTRA=ALLU.flatMap(u=>u.pool);
/* bölümün konuları: o bölümün dersleri; karışık tur öğrencinin geldiği bölüme kadar sorar */
const unitKeys=n=>unitOf(n).grammar.map(l=>l.id);
/* örnek cümleden kelimeyi çıkarır; kelime cümlede aynen geçmiyorsa kart kullanılmaz */
function clozeOf(v){
  const w=v.fr.replace(/\([^)]*\)/g,"").split("/")[0].replace(/^(une?|les?|la|des|l'|se |s')\s*/i,"").trim();
  if(w.length<3||/…/.test(w)||!v.ex)return null;
  const m=new RegExp("(^|[^\\p{L}])("+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![\\p{L}])","iu").exec(v.ex);
  if(!m)return null;const at=m.index+m[1].length;
  return {w:m[2],q:v.ex.slice(0,at)+"___"+v.ex.slice(at+m[2].length)};
}
function clozePool(mx){
  const pool=[];ALLU.filter(u=>u.n<=mx&&u.n>=lo()).forEach(u=>{const L=u.vocab.map(v=>({v,c:clozeOf(v),art:/^(un|une|le|la|les|l'|des)\b/i.test(v.fr)})).filter(x=>x.c);
    L.forEach(x=>pool.push({x,L,p:(S.cards[x.v.fr]?2:0)+(u.n===UN?1:0)+Math.random()}));});return pool;
}
function clozeQs(n){
  return clozePool(scope()).sort((a,b)=>b.p-a.p).slice(0,n*2).sort(()=>Math.random()-.5).slice(0,n).map(({x,L})=>{
    const seen=new Set([x.c.w.toLowerCase()]),d=[];
    shuffle(L.filter(y=>y.art===x.art&&!sameTr(y.v.tr,x.v.tr,1))).concat(shuffle(L.filter(y=>!sameTr(y.v.tr,x.v.tr,1)))).forEach(y=>{const k=y.c.w.toLowerCase();if(d.length<3&&!seen.has(k)){seen.add(k);d.push(y.c.w);}});
    return {t:"m",k:"voc"+x.v.u,q:x.c.q,hint:x.v.exTr,o:[x.c.w].concat(d),a:0,e:x.v.fr+" = "+x.v.tr,card:x.v.fr};});
}
function pickAll4(k,n){return shuffle(BANK.concat(EXTRA).filter(x=>x.k===k&&x.o&&x.o.length===4)).slice(0,n);}
function pickAll(k,n){return shuffle(BANK.concat(EXTRA).filter(x=>x.k===k)).slice(0,n);}
function weakQs(){
  return Object.keys(S.weak).map(k=>{const w=S.weak[k];
    if(!w||typeof w!=="object")return null;
    if(w.k==="lec"&&!w.ctx||w.ctx&&!PASS[w.ctx])return null;
    const L=qLive(k),m={b:w.b,c:w.c,d:w.d,k:w.k,ctx:w.ctx,q:k.split("\t")[0]};
    /* soru hâlâ duruyorsa güncel şıkları, kabul edilen cevapları ve açıklaması kullanılır */
    if(L)return Object.assign(m,{t:L.t||"m",o:L.o,a:L.a,e:L.e,tr:L.tr,fix:L.fix,hint:L.hint||w.hint});
    if(w.t==="b")return w.a&&w.a.length?Object.assign(m,{t:"b",a:w.a,say:w.say,e:w.e,hint:w.say&&(!canSpeak||noFrVoice())?"Fransızca ses yok. Anlamı: "+w.e:""}):null;
    if(w.t==="w")return w.a&&w.a.length?Object.assign(m,{t:"w",a:w.a,e:w.e}):null;
    if(!w.o)return null;const a=w.o.indexOf(w.r);
    return a<0?null:Object.assign(m,{t:"m",o:w.o,a,e:w.e,tr:w.tr,fix:w.fix,hint:w.hint});}).filter(Boolean);
}
const qRight=q=>q.t==="m"||q.o?q.o[q.a]:q.a[0];
/* sorunun kayıt anahtarı; metni sonradan değişmişse güncel sorununki */
const qKey=q=>{const k=q.q+"\t"+qRight(q);return ESKI[k]||k;};
let QIX=null;
function qLive(k){if(!QIX){QIX=new Map();const add=(q,k)=>{const y=qKey(q);if(!QIX.has(y))QIX.set(y,q);};
    ALLU.forEach(u=>{u.grammar.forEach(l=>l.ex.forEach(q=>add(q)));u.texts.forEach(t=>t.q.forEach(q=>add(q)));});DOCS.concat(GAZ).forEach(d=>d.q.forEach(q=>add(q)));BANK.concat(EXTRA).forEach(q=>add(q));
    Object.values(TF).flat().forEach(x=>add({t:"m",q:x.q,o:x.o.split("|"),a:0,e:x.e,hint:x.h}));}
  return QIX.get(k);}
/* ---- kör nokta ----
   un[i]: 1 emin değil, 2 tahmin, 3 emin. İki ölçüm var:
   varsayılan: soruda isteğe bağlı “Emin değilim”; turda hiç kullanılmadıysa ayrım yapılmaz. İşaretsiz yanlış “emindin” diye anlatılmaz,
   yalnızca görülen söylenir: işaretlemeden yanlış yaptın.
   S.conf: her soruda üç seçenek; yalnızca açıkça “Eminim” denip yanlış yapılan kör noktadır, işaretsiz soru sayılmaz.
   Tekrarı: ilk doğru cevaptan 0, 2 ve 7 gün sonra (son ikisinde benzer soru); üçü de doğruysa listeden çıkar. Geciken tekrar aynı güne sıkışmaz,
   yanlış cevap takvimi baştan başlatır. b basamak, d sıradaki gün, f ilk doğru tekrarın günü, c açıkça “Eminim” denmişti */
const blindOf=wk=>{const w=S.weak[wk];return w&&w.b?{b:1,d:today(),c:w.c}:{};};
function weakOk(wk){const w=S.weak[wk];if(!w||!w.b){delete S.weak[wk];return;}if((w.d||0)>today())return;if(w.b>=3)delete S.weak[wk];else{const t=today();w.b++;if(w.b===2){w.f=t;w.d=t+2;}else w.d=Math.max((w.f||w.d-2)+7,t+1);}}
/* 2. ve 3. turda aynı soru değil, aynı konunun başka bir sorusu gelir: cevabı ezberlemek yetmesin.
   Kelime, metin ve defter sorularının benzeri olmaz, onlar aynen döner. kn = asıl kör noktanın anahtarı */
function blindSim(x){
  if(!(x.b>=2)||x.ctx||/^(voc\d|lec|tuzak)$/.test(x.k||""))return x;
  const s=shuffle(BANK.concat(EXTRA).filter(y=>y.k===x.k&&y.q!==x.q&&!y.ctx&&!S.weak[qKey(y)]))[0];
  return s?Object.assign({},s,{kn:qKey(x),hint:x.c?"Emin olup yanıldığın bir sorunun benzeri.":"Daha önce yanıldığın bir sorunun benzeri."}):x;}
const isDue=q=>!q.b||(q.d||0)<=today();
function markBlind(qs,sure){qs.forEach(q=>{const w=S.weak[qKey(q)];if(w&&typeof w==="object"){if(!w.b){w.b=1;w.d=today();}if(sure)w.c=1;}});}
function confSplit(qs,ok,un,cf){const used=Object.keys(un).some(i=>un[i]);return {used,
  blind:used?qs.filter((q,i)=>ok[i]===false&&(cf?un[i]===3:!un[i])):[],shaky:qs.filter((q,i)=>ok[i]&&(un[i]===1||un[i]===2))};}
function unsureBtn(v,set,cf){
  if(cf){const g=h("div","confr");g.setAttribute("role","group");g.setAttribute("aria-label","Cevabından ne kadar eminsin?");g.appendChild(h("span","tiny","Ne kadar eminsin?"));
    [[2,"Tahmin"],[1,"Kararsızım"],[3,"Eminim"]].forEach(o=>{const b=h("button",v===o[0]?"on":"",o[1]);b.type="button";b.setAttribute("aria-pressed",v===o[0]);b.onclick=()=>{v=v===o[0]?0:o[0];[...g.querySelectorAll("button")].forEach(x=>{const on=x===b&&!!v;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on);});set(v);};g.appendChild(b);});return g;}
  let on=!!v;const b=h("button","unsure"+(on?" on":""),"Emin değilim");b.type="button";b.setAttribute("aria-pressed",on);b.onclick=()=>{on=!on;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);set(on?1:0);};return b;}
const qSpan=q=>{const x=qHtml(q.q,q.tr);return x.fr?"<span class=\"fr\" lang=\"fr\">"+x.html+"</span>":x.html;};
function confCard(used,blind,shaky,cf){
  if(!used)return h("p","tiny",cf?"Sorularda ne kadar emin olduğunu işaretlersen, “Eminim” deyip yanıldıkların burada ayrı görünür.":"Emin olmadığın soruda “Emin değilim”i işaretlersen, işaretlemeden yanıldıkların burada ayrı görünür.");
  const n=blind.length,c=h("section","card conf","<h2>"+(cf?"Emin olup yanıldıkların":"“Emin değilim” demeden yanıldıkların")+"</h2><p class=\"lead\">"+(cf?n?n+" soruda “Eminim” dedin ama yanıldın. En çok bunlar işine yarar.":"“Eminim” dediğin hiçbir soruda yanılmadın.":n?n+" soruda “Emin değilim” demedin ama cevabın yanlış çıktı. Önce bunlara bak.":"Yanlış yaptığın her soruda “Emin değilim”i işaretlemişsin.")+"</p>");
  const li=(qs,cls)=>c.appendChild(h("ul","weak"+cls,qs.map(q=>"<li>"+qSpan(q)+"<br>→ "+ansT(qRight(q),q.tr)+"</li>").join("")));
  if(blind.length){li(blind,"");c.appendChild(h("p","tiny","Üç kez sorulur: ilk doğru cevabından 2 ve 7 gün sonra benzeri gelir."));}
  if(shaky.length){c.appendChild(h("p","lead",shaky.length+" soruyu emin olmadan doğru cevapladın. İstersen bunları bir daha çöz."));li(shaky," shaky");}
  return c;}
/* konu adı: ayraç içindeki Fransızca terimi ekran okuyucu Fransızca okur */
const TFR=new Set(["temps","genre"]),topH=k=>TFR.has(k)?"<span lang=\"fr\">"+TOPICS[k]+"</span>":TOPICS[k].replace(/\(([^)]+)\)/,"(<span lang=\"fr\">$1</span>)");
/* top: bütün cevapların gerçek sayısı; log: son 20 cevap, güncel durumu o gösterir */
function bump(k,ok){if(!k)return;const a=S.top[k]||(S.top[k]=[0,0]);a[1]++;if(ok)a[0]++;S.log[k]=((S.log[k]||"")+(ok?1:0)).slice(-20);
  const w=weekOf(today()),x=S.wk[w]||(S.wk[w]=[0,0]);x[1]++;if(ok)x[0]++;}
/* hafta numarası pazartesiden başlar; 1 Ocak 1970 perşembeydi */
const weekOf=d=>Math.floor((d+3)/7);
function weekRows(){
  const now=weekOf(today()),ks=Object.keys(S.wk).filter(w=>/^\d+$/.test(w)).map(Number).filter(w=>S.wk[w][1]>0&&w<=now).sort((a,b)=>b-a).slice(0,8);if(!ks.length)return "";
  const day=(d,o)=>new Date(d*864e5).toLocaleDateString("tr-TR",Object.assign({timeZone:"UTC"},o)),nm=w=>{const a=w*7-3,b=a+6,m={month:"short"};
    return w===now?"Bu hafta":w===now-1?"Geçen hafta":day(a,{day:"numeric"})+(day(a,m)===day(b,m)?"":" "+day(a,m))+"–"+day(b,{day:"numeric"})+" "+day(b,m);};
  const p=w=>Math.round(100*S.wk[w][0]/S.wk[w][1]),a=S.wk[now],b=S.wk[now-1],df=a&&b&&a[1]>=15&&b[1]>=15?p(now)-p(now-1):null;
  return "<h2>Haftalar</h2><p class=\"lead\">"+(ks.length<2?"Her hafta buraya bir satır eklenir, ilerlemeni yan yana görürsün.":df===null?"Çubuk doğru oranını gösterir, yanındaki sayı kaç soru çözdüğünü.":df>0?"Doğru oranın geçen haftadan "+df+" puan yüksek.":df<0?"Doğru oranın geçen haftadan "+-df+" puan düşük.":"Doğru oranın geçen haftayla aynı.")+"</p><div class=\"prog trow\">"+
    ks.map(w=>"<span>"+nm(w)+"</span><div class=\"bar\"><i style=\"width:"+p(w)+"%\"></i></div><span class=\"n\">%"+p(w)+"<small>"+S.wk[w][1]+" soru</small></span>").join("")+"</div>";}
/* okuma becerileri: [kendi başına ve ilk seferde, toplam] */
function skill(b,ok){if(!b||!SKILLS[b])return;const a=S.sk[b]||(S.sk[b]=[0,0]);a[1]++;if(ok)a[0]++;}
function skillRows(){const ks=Object.keys(S.sk).filter(b=>SKILLS[b]&&S.sk[b][1]>0).sort((a,b)=>S.sk[a][0]/S.sk[a][1]-S.sk[b][0]/S.sk[b][1]);if(!ks.length)return "";
  return "<h2>Okuma becerileri</h2><p class=\"lead\">Belle-Rive vakalarında ipucu almadan, ilk denemede doğru bildiklerin.</p><div class=\"prog trow wd2\">"+ks.map(b=>{const [a,n]=S.sk[b],p=Math.round(100*a/n);return "<span>"+SKILLS[b]+"</span><div class=\"bar"+(n>2&&p<50?" low":"")+"\"><i style=\"width:"+p+"%\"></i></div><span class=\"n\">"+a+" / "+n+"</span>";}).join("")+"</div>";}
function recent(k){const g=S.log[k]||"",a=S.top[k];return g.length>=8?(g.split("1").length-1)/g.length:a[0]/a[1];}
function topicRows(by,rate){
  const f=rate||(k=>by[k][0]/by[k][1]),ks=Object.keys(by).filter(k=>TOPICS[k]&&by[k][1]>0).sort((a,b)=>f(a)-f(b)),sup=rate?Object.keys(S.help).filter(k=>TOPICS[k]&&S.help[k]&&!ks.includes(k)):[];
  if(!ks.length&&!sup.length)return "";
  return "<div class=\"prog trow\">"+ks.map((k,ix)=>{const p=Math.round(100*f(k));
    return "<span>"+topH(k)+"</span><div class=\"bar"+(p<50||(ix===0&&p<100)?" low":"")+"\"><i style=\"width:"+p+"%\"></i></div><span class=\"n\">"+(rate?"<span class=\"sr\">son cevaplar yüzde "+p+", toplam </span>":"")+by[k][0]+" / "+by[k][1]+(rate&&S.help[k]?"<small>+"+S.help[k]+" destekli</small>":"")+"</span>";}).join("")+
    /* yalnızca ipucuyla çözülen konu: yüzdesi yok, ama çalışma görünür */
    sup.map(k=>"<span>"+topH(k)+"</span><span class=\"sup\">Henüz tek başına denemedin</span><span class=\"n\"><small>"+S.help[k]+" destekli</small></span>").join("")+"</div>";
}
function weakest(only){
  const ks=Object.keys(S.top).filter(k=>(!only||only(k))&&TOPICS[k]&&S.top[k][1]>=4);if(!ks.length)return null;
  ks.sort((a,b)=>recent(a)-recent(b));return {k:ks[0],p:Math.round(100*recent(ks[0]))};
}
function startQuiz(kind){
  let q=[],title="";
  if(kind==="quick"){ALLU.filter(u=>u.n<=UN&&u.n>=(UN?1:0)).forEach(u=>{const per=u.n===UN?4:2;unitKeys(u.n).forEach(k=>{q=q.concat(pickAll(k,per));});q=q.concat(pickAll("voc"+u.n,2));});q=tekil(shuffle(q)).slice(0,20);title="Bölüm 1–"+UN+" karışık";}
  else if(kind==="unit"){let g=[];unitKeys(UN).forEach(k=>{g=g.concat(pickAll(k,Math.ceil(14/unitKeys(UN).length)));});
    const u=new Set(),b=tekil(shuffle(g),u).slice(0,14).concat(tekil(pickAll("voc"+UN,99),u).slice(0,2)),u2=new Set(b.map(hedef));q=shuffle(b.concat(autoVoc(UN,20-b.length,4,u2)));title=uName(UN)+" soruları";}
  else if(kind==="cloze"){q=clozeQs(15);title="Cümleyi tamamla";}
  else if(kind==="okunus"){q=shuffle(OKS).slice(0,10).map(okQ);title="Nasıl okunur?";}
  else if(kind==="verbe"){q=verbQs(15,scope());title="Fiil tanıma";}
  else if(kind==="weak"){q=shuffle(weakQs().filter(isDue)).slice(0,20).map(blindSim);title="Yanlışlarım";}
  else if(kind==="genre"){q=genderQs(15);title="un mü, une mü?";}
  else if(kind==="ordre"){q=orderQs(10);title="Cümle kur";}
  else if(kind==="dictee"){q=orderQs(8,true);title="Dinle ve kur";}
  else if(kind==="blind"||kind==="isaretsiz"){const c=kind==="blind";q=shuffle(weakQs().filter(x=>x.b&&!!x.c===c&&isDue(x))).slice(0,20).map(blindSim);title=c?"Emin olup yanıldıkların":"“Emin değilim” demeden yanıldıkların";}
  else if(kind.startsWith("top:")){q=pickAll(kind.slice(4),5);title=TOPICS[kind.slice(4)];}
  else if(kind==="trap"){q=shuffle(trapPool(scope())).slice(0,15);title="Tuzak soruları";}
  if(!q.length)return;
  T={q,i:0,s:0,at:-1,wrong:[],un:{},ok:[],cf:!!S.conf,kind,title};
  if(location.hash==="#test")vTest();else location.hash="test";
}
/* okuma parçaları sınavda da kullanılsın: belgeler ve metinler düz yazıya çevrilir */
const who=s=>s.sp?s.sp+" : ":"";
DOCS.forEach(d=>{PASS["d:"+d.id]=d.s.map(s=>who(s)+plainFr(s.fr)).join("\n");});
ALLU.forEach(u=>u.texts.forEach(t=>{PASS["t:"+t.id]=t.s.map((s,i)=>(i?(t.chat||s.br?"\n":" "):"")+who(s)+plainFr(s.fr)).join("");}));
/* gazete ve yeni olay soruları Yanlışlarım'a metniyle birlikte girsin */
GAZ.forEach(g=>{PASS["g:"+g.id]=g.s.map(s=>plainFr(s.fr)).join(" ");(TF[g.id]||[]).forEach((x,i)=>{PASS["v:"+g.id+i]=plainFr(x.c);});});
const RLIM=1800;
/* okuma provası: iki belge, bir kısa parça, bir uzun metin; 30 dakika */
function buildRead(){
  const pk=shuffle(Object.keys(PASS).filter(p=>/^[pf]\d/.test(p)))[0],tx=shuffle(UNITS.flatMap(u=>u.texts))[0];
  const qs=shuffle(DOCS).slice(0,2).flatMap(d=>d.q.map(q=>({...q,ctx:"d:"+d.id}))).concat(BANK.filter(q=>q.ctx===pk),tx.q.map(q=>({...q,k:"lec",ctx:"t:"+tx.id})));
  E={q:qs.map(q=>Object.assign({},q,{ord:q.fix?q.o.map((x,i)=>i):shuffle(q.o.map((x,i)=>i))})),ans:qs.map(()=>-1),i:0,un:{},cf:!!S.conf,id:Date.now(),el:0,t0:0,arm:false,done:false,rd:true};T=null;
}
const examName=()=>E.rd?"Okuma provası":E.fin?"Final provası":"Vize provası";
/* süre yalnızca prova ekrandayken işler: E.el birikmiş ms, E.t0 şu anki bölümün başı (0 = duruyor) */
const exMs=()=>E.el+(E.t0?Date.now()-E.t0:0),exOpen=()=>!!E&&!E.done&&!E.pause&&!T&&location.hash==="#test";
function exRun(){if(exOpen()&&!E.t0&&document.visibilityState!=="hidden")E.t0=Date.now();}
function exStop(){if(!E||!E.t0)return;E.el=exMs();E.t0=0;if(!E.done)saveExam();}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")exStop();else{exRun();newDay();}});
/* uygulama arka planda ya da açık kalıp gün değişirse ekran yeni güne geçer. Süren tur, prova, okuma ve açık ayar bölünmez */
let seen=today();
function newDay(){if(today()===seen||$("sheet").classList.contains("open")||view.querySelector("details.setts[open]"))return;seen=today();const r=location.hash.slice(1)||"accueil";
  if(r==="accueil"||r==="kelimeler"&&!sess||r==="test"&&!T&&!E||(r==="okuma"||r==="dosyalar")&&rOpen<0)keepFocus(view,ROUTES[r]);side();}
window.addEventListener("focus",newDay);window.addEventListener("pageshow",newDay);setInterval(newDay,60000);
window.addEventListener("pagehide",exStop);window.addEventListener("pageshow",exRun);
function clockTxt(){const el=Math.round(exMs()/1000);if(!E.rd)return "geçen süre "+mmss(el);return el<RLIM?mmss(RLIM-el)+" kaldı":"süre doldu, +"+mmss(el-RLIM);}
function buildExam(final){
  const qs0=final?[["pres",1],["pc",2],["neg",2],["temps",1],["imp",2],["pcimp",2],["yen",1],["enq",2],["adj",1],["rel",3],["comp",3],["poss",2],["fut",3],["si",3],["on",2],["oblig",2],["impe",3],["subj",4],["neque",2],["sup",3],["ment",2]]
    .flatMap(x=>pickAll4(x[0],x[1])).concat([[1,1],[2,1],[3,1],[4,2],[5,1],[6,2]].flatMap(x=>autoVoc(x[0],x[1],4))):null;
  let qs=qs0||[].concat(pick("pres",3),pick("pc",6),pick("neg",6),pick("temps",4),pick("imp",6),pick("pcimp",6),pick("yen",4),pick("enq",4),pick("adj",4),...[1,2].map(n=>{const p=pick("voc"+n,4);return p.concat(autoVoc(n,1,4,new Set(p.map(hedef))));}),verbQs(1));
  qs=shuffle(qs);
  shuffle(Object.keys(PASS).filter(p=>(final?/^f\d/:/^p\d/).test(p))).slice(0,2).forEach(p=>{qs=qs.concat(BANK.filter(x=>x.ctx===p));});
  E={q:qs.map(q=>Object.assign({},q,{ord:shuffle(q.o.map((t,i)=>i))})),ans:qs.map(()=>-1),i:0,un:{},cf:!!S.conf,id:Date.now(),el:0,t0:0,arm:false,done:false,fin:!!final};T=null;
}
const EKEY="buvard-exam";
const EERR="Prova kaydedilemiyor: tarayıcı depolamaya izin vermiyor ya da depolama alanı dolu. Sayfayı kapatmadan bitir.";
function examPack(){return {id:E.id,fin:E.fin,rd:E.rd,q:E.q,ans:E.ans,un:E.un||{},cf:E.cf?1:0,i:E.i,el:Math.round(exMs())/1000,pause:E.pause?1:0};}
let lastX=null;
function saveExam(){try{const j=JSON.stringify(examPack());localStorage.setItem(EKEY,j);lastX=j;warn("x","");return true;}catch(e){warn("x",EERR);return false;}}
function pauseExam(){exStop();E.pause=true;E.arm=false;saveExam();}
function resumeExam(){if(E)E.pause=false;T=null;}
/* aynı prova başka sekmede sürerse ya da biterse burası ona uyar; iki sekme birbirinin cevabını ezmez */
function exSync(raw){if(!E||E.done||raw===lastX)return;const on=exOpen(),n=raw?loadExam():null;
  /* yalnızca süre değiştiyse ekrana dokunma */
  if(n&&n.id===E.id&&JSON.stringify([n.ans,n.un])===JSON.stringify([E.ans,E.un||{}]))return;
  E=n;lastX=raw;if(E)E.pause=!on;else warn("x","");if(location.hash==="#test"&&!T)vTest();}
function clearExam(){try{localStorage.removeItem(EKEY);}catch(e){}}
const exOk=r=>!!r&&Array.isArray(r.q)&&r.q.length>0&&Array.isArray(r.ans)&&r.ans.length===r.q.length&&r.q.every(q=>q&&Array.isArray(q.o)&&Array.isArray(q.ord));
function loadExam(){try{const r=JSON.parse(localStorage.getItem(EKEY)||"null");
  /* sonucu zaten kaydedilmiş prova ikinci kez sayılmaz */
  if(r&&r.id&&S.exams.some(x=>x.id===r.id)){clearExam();return null;}
  if(exOk(r))
    return {id:r.id||Date.now(),fin:!!r.fin,rd:!!r.rd,q:r.q,ans:r.ans,un:r.un&&typeof r.un==="object"?r.un:{},cf:!!r.cf,i:Math.min(r.i||0,r.q.length-1),el:Math.max(0,(+r.el||0)*1000),t0:0,pause:!!r.pause,arm:false,done:false};}catch(e){}return null;}
function mmss(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");}

function testMenu(){
  view.className="wrap open2 sinav";
  view.appendChild(h("h1","","Sınav"));
  const wait=E&&E.pause;
  if(wait){const w=h("section","card","<h2>Yarım prova bekliyor</h2><p class=\"lead\">"+examName()+" · "+E.ans.filter(a=>a>=0).length+" / "+E.q.length+" cevaplandı. Yeni bir prova başlatırsan bu silinir.</p>"),wb=h("button","btn","Provaya devam et");
    wb.onclick=()=>{resumeExam();vTest();view.parentElement.scrollTop=0;};w.appendChild(wb);view.appendChild(w);}
  const start=(b,f)=>{let a=false;b.onclick=()=>{if(wait&&!a){a=true;b.textContent="Yarım prova silinsin mi?";return;}f();vTest();view.parentElement.scrollTop=0;};};
  const last=S.exams.slice(-3).map(x=>"<b>"+x.s+"/"+x.n+"</b>").join(" · ");
  const wq=weakQs(),nw=wq.filter(isDue).length,ab=wq.filter(q=>q.b);
  const put=(g,l)=>l.forEach(o=>{const x=h("button","choice","<strong>"+o[1]+"</strong><small>"+o[2]+"</small>");x.type="button";x.disabled=!!o[3];x.onclick=()=>startQuiz(o[0]);g.appendChild(x);});
  /* çalışma: tek büyük düğme, altında yalnızca o an işe yarayanlar */
  const t=h("section","card","<h2>Soru çöz</h2><p class=\"lead\">20 soru, her cevaptan sonra açıklaması gelir.</p>"),tb=h("button","btn",UN<2?uName(UN)+" soruları":"Bölüm 1–"+UN+" karışık");tb.type="button";tb.onclick=()=>startQuiz(UN<2?"unit":"quick");t.appendChild(tb);
  {const g=h("div","choices"),l=[];if(UN>1)l.push(["unit","Yalnızca "+uName(UN),"20 soru"]);if(nw)l.push(["weak","Yanlışlarım",nw+" soru"]);[["blind","Emin olup yanıldıkların",1],["isaretsiz","“Emin değilim” demeden yanıldıkların",0]].forEach(x=>{const g=ab.filter(q=>!!q.c===!!x[2]);if(!g.length)return;const r=g.filter(isDue).length,d=Math.min(...g.map(q=>q.d||0));l.push([x[0],x[1],r?r+" soru":g.length+" soru, sıradaki tekrar "+dayTr(d),!r]);});
    if(l.length){put(g,l);g.classList.add("n"+Math.min(3,l.length));t.appendChild(g);}
    const em=h("button","say em"+(S.conf?" on":""),"Eminlik sorusu: "+(S.conf?"açık":"kapalı"));em.type="button";em.setAttribute("aria-pressed",!!S.conf);em.title="Her cevaptan sonra ne kadar emin olduğunu sorar";em.onclick=()=>{S.conf=S.conf?0:1;save();keepFocus(view,()=>{view.innerHTML="";testMenu();});toast(S.conf?"Artık her cevapta ne kadar emin olduğun sorulur. “Eminim” deyip yanıldıkların ayrı listede toplanır.":"Eminlik sorusu kapandı.");};t.appendChild(em);}
  const c=h("section","card today","<h2>Prova</h2><p class=\"lead\">60 soru, cevapları sonunda görürsün. Vize <span class=\"nw\">Bölüm 1–2’yi</span>, final altı bölümü kapsar."+(last?" Son provalar: "+last:"")+"</p>");
  const rw=h("div","row"),cb=h("button","btn ghost","Vize provası"),cf=h("button","btn ghost","Final provası");
  start(cb,()=>buildExam());start(cf,()=>buildExam(true));rw.append(cb,cf);c.appendChild(rw);
  const cr=h("button","btn ghost","Okuma provası: 4 metin, 30 dk");start(cr,buildRead);c.appendChild(cr);
  /* günlük iş önce gelir. Giriş çalışan için prova henüz erken, sayfanın sonunda durur */
  view.appendChild(t);if(UN)view.appendChild(c);
  const t2=h("section","card","<h2>Hızlı alıştırmalar</h2>"),g2=h("div","choices"),mx=scope(),cnt=(k,n,w)=>{const c=Math.min(n,poolSize(k,mx));return [k,c?c+" "+w:"bu bölümde yok",!c];};
  /* çalışılmamış bölümden soru gelmesi ancak öğrenci isterse olur */
  {const sg=h("div","seg");sg.setAttribute("role","group");sg.setAttribute("aria-label","Soruların kapsamı");
    [[0,UN<2?uName(UN):"Bölüm 1–"+UN],[1,"Bütün defter"]].forEach(o=>{const b=h("button",(S.all||0)===o[0]?"on":"",o[1]);b.type="button";b.setAttribute("aria-pressed",(S.all||0)===o[0]);b.onclick=()=>{S.all=o[0];save();const y=view.parentElement.scrollTop;keepFocus(view,()=>{view.innerHTML="";testMenu();});view.parentElement.scrollTop=y;};sg.appendChild(b);});t2.appendChild(sg);}
  const it=(k,t,n,w)=>{const c=cnt(k,n,w);return [k,t,c[1],c[2]];};
  put(g2,[it("cloze","Cümleyi tamamla",15,"soru"),it("ordre","Cümle kur",10,"cümle")].concat(canSpeak&&!noFrVoice()?[it("dictee","Dinle ve kur",8,"cümle")]:[],[it("genre","un mü, une mü?",15,"kelime"),it("verbe","Fiil tanıma",15,"soru"),it("trap","Tuzaklar",15,"soru"),["okunus","Nasıl okunur?","10 kelime, her bölümde ortak"]]).filter(x=>!x[3]));t2.appendChild(g2);view.appendChild(t2);
  const o=h("button","litem","<strong>Son gün özeti</strong><span class=\"pill\">aç</span><small>Giriş ve altı bölümün kuralları tek sayfada</small>"),sd=h("div","hside");
  o.onclick=()=>{location.hash="ozet";};
  if(!UN)view.appendChild(c);sd.appendChild(o);view.appendChild(sd);
  const rows=topicRows(S.top,recent);
  if(rows)sd.appendChild(h("section","card","<h2>Konu karnesi</h2><p class=\"lead\">Çubuk son 20 cevabını, sayı toplam doğrunu gösterir."+(Object.keys(S.help).length?" Destekli: vakalarda ipucu alarak doğru cevapladıkların.":"")+"</p>"+rows));
  const sr=skillRows();if(sr)sd.appendChild(h("section","card",sr));
  const wr=weekRows();if(wr)sd.appendChild(h("section","card",wr));
}

function vTest(){
  stopSpeak();view.innerHTML="";view.className="wrap";clearInterval(tick);run();
  if(!T&&E&&!E.pause)return vExam();
  if(!T)return testMenu();
  /* cevaplanan soruda sekme değiştirilip dönülürse sıradaki soruya geçilir, aynı soru yeniden puan vermez */
  if(T.at===T.i)T.i++;run();
  if(T.i>=T.q.length){
    const cs=confSplit(T.q,T.ok,T.un,T.cf);
    if(!T.done){T.done=true;markBlind(cs.blind,T.cf);save();}
    const r=T.s/T.q.length;
    const c=h("section","card");
    c.innerHTML="<h1>"+T.title+"</h1><div class=\"score\">"+T.s+" / "+T.q.length+"</div><p>"+(r>=.85?"Çok iyi, bu kısmı biliyorsun.":r>=.6?"İyi gidiyorsun. Yanlışlarına bak, sonra tekrar dene.":"Aşağıdaki yanlışları incele, sonra bu konuları bir daha çalış.")+"</p>"+
      (T.wrong.length?"<ul class=\"weak\">"+T.wrong.map(w=>"<li>"+qSpan(w)+"<br>→ "+ansT(qRight(w),w.tr)+"</li>").join("")+"</ul>":"");
    const row=h("div","row");const kind=T.kind;
    const a=h("button","btn","Tekrar");a.onclick=()=>{T=null;startQuiz(kind);if(!T)vTest();};
    const b=h("button","btn ghost","Sınav menüsü");b.onclick=()=>{T=null;vTest();};row.append(a,b);c.appendChild(row);view.appendChild(c);view.appendChild(confCard(cs.used,cs.blind,cs.shaky,T.cf));return;
  }
  draftSave();const q=T.q[T.i];view.appendChild(h("h1","sr",T.title));
  view.classList.add("seans");view.appendChild(h("div","bar","<i style=\"width:"+Math.round(100*T.i/T.q.length)+"%\"></i>"));
  view.appendChild(h("p","count",T.title+" · soru "+(T.i+1)+" / "+T.q.length));
  const c=h("section","card");const nx=h("button","btn stk",T.i===T.q.length-1?"Sonucu gör":"Sonraki soru");nx.hidden=true;
  nx.onclick=()=>{vTest();view.parentElement.scrollTop=0;};
  const ub=unsureBtn(T.un[T.i],v=>{if(v)T.un[T.i]=v;else delete T.un[T.i];},T.cf);
  const qe=qEl(q,ok=>{ub.hidden=true;T.at=T.i;T.ok[T.i]=!!ok;draftSave();if(ok)T.s++;else{T.wrong.push(q);if(q.card){S.cards[q.card]={box:Math.max(0,((S.cards[q.card]||{}).box||0)-2),due:today()};save();}}nx.hidden=false;if(KBD)nx.focus({preventScroll:true});});c.appendChild(qe);
  /* üçlü soru cevaptan önce gelir: şıkka dokununca cevap kesinleşiyor */
  const op=T.cf&&qe.querySelector(".opts,.inp");if(op)op.before(ub);else c.append(ub);c.append(nx);view.appendChild(c);view.appendChild(keys(q.t==="b"?[["Enter","sonraki"]]:q.t==="w"?[["Enter","kontrol et"]]:[["1–4","seç"],["Enter","sonraki"]]));
  const oz=h("button","back","Kurallara bak (kaldığın yer saklanır)");oz.onclick=()=>{location.hash="ozet";};view.appendChild(oz);
  const quit=h("button","back","Turu bırak");quit.onclick=()=>{T=null;draftSave();vTest();};view.appendChild(quit);
}

function finishExam(){
  const by={};let s=0;const wrong=[];
  /* boş soru puan getirmez ve Yanlışlarım’a girer, ama kelime kutusunu ve karneyi düşürmez: süre yetmemiş olabilir */
  E.q.forEach((q,i)=>{const ok=E.ans[i]===q.a,blank=E.ans[i]<0;if(ok)s++;
    const a=by[q.k]||(by[q.k]=[0,0]);a[1]++;if(ok)a[0]++;if(!blank)bump(q.k,ok);
    delete S.weak[q.q];const wk=qKey(q);if(ok)weakOk(wk);
    else{wrong.push(i);S.weak[wk]={...blindOf(wk),r:q.o[q.a],o:q.o,t:"m",e:q.e,k:q.k,tr:q.tr,ctx:q.ctx};if(q.card&&!blank)S.cards[q.card]={box:Math.max(0,((S.cards[q.card]||{}).box||0)-2),due:today()};}});
  const sec=Math.round(exMs()/1000);E.el=exMs();E.t0=0;
  const {used,blind,shaky}=confSplit(E.q,E.q.map((q,i)=>E.ans[i]<0?null:E.ans[i]===q.a),E.un||{},E.cf);markBlind(blind,E.cf);
  E.done=true;E.res={s,by,wrong,sec,used,blind,shaky};
  S.exams.push({id:E.id,f:E.rd?2:E.fin?1:0,s,n:E.q.length,d:today(),sec,by});
  /* yarım prova ancak sonuç yazıldıktan sonra silinir; yer doluysa önce onun yeri boşaltılıp yeniden denenir */
  if(save()){clearExam();return;}
  let old=null;try{old=localStorage.getItem(EKEY);}catch(e){}
  clearExam();if(!save()&&old)try{localStorage.setItem(EKEY,old);}catch(e){}
}
function vExam(){
  view.innerHTML="";clearInterval(tick);run();
  const n=E.q.length;
  if(E.done){
    const R=E.res,p=Math.round(100*R.s/n);
    const c=h("section","card result");
    c.innerHTML="<h1 class=\"eyebrow\">Prova sonucu</h1><p class=\"score-xl\">"+R.s+"<small> / "+n+"</small></p><p class=\"meta\">%"+p+" doğru · süre "+mmss(R.sec)+"</p><p>"+
      (p>=85?"Bu provada iyisin. Sorular tahmini, gerçek sınav farklı olabilir. Arada bir kısa turlarla tekrar et.":p>=65?"İyi bir temelin var. Aşağıdaki listenin başındaki konuları tekrar et.":"Sıradaki çalışmana aşağıdaki listenin başındaki konularla başla.")+"</p>"+
      (p>=85?"<div class=\"stamp\" lang=\"fr\" aria-hidden=\"true\"><span>Très</span><span>bien</span></div>":"");
    view.appendChild(c);
    const wk=Object.keys(R.by).filter(k=>TOPICS[k]&&R.by[k][1]>0&&R.by[k][0]<R.by[k][1]).sort((a,b)=>R.by[a][0]/R.by[a][1]-R.by[b][0]/R.by[b][1])[0];
    if(wk){const pn=h("div","pen","<p class=\"pl\"><span lang=\"fr\">à revoir :</span> <b>"+topH(wk)+"</b></p><p class=\"ps\">"+R.by[wk][1]+" soruda "+R.by[wk][0]+" doğru. Önce bu konuya bak.</p>"),pb=h("button","btn","Bu konudan 5 soru çöz");
      pb.onclick=()=>{E=null;startQuiz("top:"+wk);};view.appendChild(pn);if(pickAll(wk,1).length)view.appendChild(pb);}
    view.appendChild(h("section","card soft","<h2>Konu konu</h2><p class=\"lead\">En zayıf konu en üstte.</p>"+topicRows(R.by)));
    view.appendChild(confCard(R.used,R.blind,R.shaky,E.cf));
    if(R.wrong.length){
      const w=h("section","card");w.appendChild(h("h2","","Yanlışların ve boşların ("+R.wrong.length+")"));
      R.wrong.forEach(i=>{const q=E.q[i],d=h("details");
        d.innerHTML="<summary><span style=\"font-weight:400;color:var(--ink);font-size:.95rem\">"+(i+1)+". "+qSpan(q)+"</span></summary>"+
          (q.ctx?"<p class=\"ctx fr\">"+esc(PASS[q.ctx])+"</p>":"")+
          "<p style=\"font-size:.9rem;padding-bottom:10px\">Senin cevabın: <span style=\"color:var(--margin)\">"+(E.ans[i]<0?"boş":ansT(q.o[E.ans[i]],q.tr,"span"))+"</span><br>Doğrusu: <span style=\"color:var(--ok)\">"+ansT(q.o[q.a],q.tr)+"</span><br>"+esc(q.e||"")+"</p>";
        w.appendChild(d);});
      view.appendChild(w);
    }
    const good=E.q.map((q,i)=>i).filter(i=>E.ans[i]===E.q[i].a);
    if(good.length){const w=h("details","card","<summary>Doğruların<span>"+good.length+" soru, açıklamalarıyla</span></summary>");
      w.insertAdjacentHTML("beforeend",good.map(i=>{const q=E.q[i];return "<p class=\"gd\">"+(i+1)+". "+qSpan(q)+"<br>→ "+ansT(q.o[q.a],q.tr)+"<br>"+esc(q.e||"")+"</p>";}).join(""));view.appendChild(w);}
    const row=h("div","row");
    if(weakQs().length){const a=h("button","btn","Yanlışlarımı çalış");a.onclick=()=>{E=null;startQuiz("weak");};row.appendChild(a);}
    const b=h("button","btn ghost","Yeni prova");b.onclick=()=>{if(E.rd)buildRead();else buildExam(E.fin);vTest();view.parentElement.scrollTop=0;};
    const m=h("button","btn ghost","Sınav menüsü");m.onclick=()=>{E=null;vTest();};row.append(b,m);view.appendChild(row);return;
  }
  saveExam();
  view.appendChild(h("h1","sr",examName()));
  const i=E.i,q=E.q[i],done=E.ans.filter(a=>a>=0).length;
  view.appendChild(h("div","bar","<i style=\"width:"+Math.round(100*done/n)+"%\"></i>"));
  const top=h("p","count",examName()+" · soru "+(i+1)+" / "+n+" · <span id=\"clock\">"+clockTxt()+"</span>");
  view.appendChild(top);
  exRun();let sn=0;tick=setInterval(()=>{const el=$("clock");if(!el||!E||E.done)return;el.textContent=clockTxt();if(E.t0&&++sn%5===0)saveExam();},1000);
  const c=h("section","card");
  if(q.ctx){const ids=E.q.map((x,j)=>x.ctx===q.ctx?j:-1).filter(j=>j>=0);
    c.appendChild(h("p","qh","Okuma parçası · sorular "+(ids[0]+1)+"–"+(ids[ids.length-1]+1)+" aynı metinden"));
    c.appendChild(h("p","ctx fr",esc(PASS[q.ctx])));}
  {const qh=qHtml(q.q,q.tr);c.appendChild(h("p","qt"+(qh.fr?" fr":""),qh.html));}
  const opts=h("div","opts");
  q.ord.forEach((oi,j)=>{const b=h("button","opt"+(q.tr?" tr":"")+(E.ans[i]===oi?" sel":""),"<b class=\"let\">"+"ABCD"[j]+"</b> "+nb(esc(q.o[oi])));if(!q.tr)b.lang="fr";
    b.onclick=()=>{E.ans[i]=E.ans[i]===oi?-1:oi;E.arm=false;keepFocus(view,vExam);};opts.appendChild(b);});
  c.appendChild(opts);c.appendChild(unsureBtn((E.un||{})[i],v=>{E.un=E.un||{};if(v)E.un[i]=v;else delete E.un[i];saveExam();const mb=view.querySelectorAll(".qmap button")[i];if(mb)mb.classList.toggle("u",v===1||v===2);},E.cf));view.appendChild(c);
  const row=h("div","row stk");
  const pv=h("button","btn ghost","Önceki");pv.disabled=i===0;pv.onclick=()=>{E.i--;E.arm=false;vExam();view.parentElement.scrollTop=0;};
  /* son soruda düğme bitirme kısmına indirir, sınavı kendisi bitirmez: art arda dokunuş provayı kapatmasın */
  const nx=h("button","btn",i===n-1?"Bitirmeye geç":"Sonraki");nx.onclick=i===n-1?()=>{map.open=true;fin.focus({preventScroll:true});fin.scrollIntoView({block:"center",behavior:calm.matches?"auto":"smooth"});}:()=>{E.i++;E.arm=false;vExam();view.parentElement.scrollTop=0;};
  row.append(pv,nx);view.appendChild(row);
  const map=h("details","card");map.open=i===n-1||E.arm;
  map.innerHTML="<summary>Soru haritası<span>"+done+" / "+n+" cevaplandı</span></summary>";
  const grid=h("div","qmap");
  E.q.forEach((x,j)=>{const b=h("button",(E.ans[j]>=0?"a":"")+(j===i?" c":"")+((E.un||{})[j]===1||(E.un||{})[j]===2?" u":""),String(j+1));b.onclick=()=>{E.i=j;E.arm=false;vExam();view.parentElement.scrollTop=0;};grid.appendChild(b);});
  map.appendChild(grid);map.appendChild(h("p","tiny","Kesik çizgili çerçeve, “Emin değilim” dediğin soruları gösterir."));
  const fin=h("button","btn"+(E.arm?" bad":""),E.arm?(n-done)+" soru boş. Bitirmek için tekrar dokun":"Sınavı bitir");
  fin.onclick=()=>{if(done<n&&!E.arm){E.arm=true;vExam();return;}finishExam();vExam();view.parentElement.scrollTop=0;};
  map.appendChild(fin);view.appendChild(map);
  view.appendChild(h("p","tiny","Cevapların bu cihazda saklanıyor, sayfayı kapatsan da kaldığın yerden devam edersin. Süre yalnızca prova ekrandayken işler."));
  const mn=h("button","back","Sınav menüsü (prova bekler)");mn.onclick=()=>{pauseExam();vTest();view.parentElement.scrollTop=0;};view.appendChild(mn);
  const quit=h("button","back danger","Provayı sil ve çık");let qa=false;
  quit.onclick=()=>{if(!qa){qa=true;quit.textContent="Emin misin? Çıkmak için tekrar dokun";return;}E=null;clearExam();vTest();};view.appendChild(quit);
}

function vOzet(){
  view.innerHTML="";
  const back=h("button","back",T&&!T.done?"← Tura dön":"← Sınav");back.onclick=()=>{location.hash="test";};view.appendChild(back);
  view.appendChild(h("h1","","Son gün özeti"));view.className="wrap oz";{const pr=h("button","say","Yazdır ya da PDF yap");pr.type="button";pr.onclick=()=>window.print();view.appendChild(pr);}
  
  let from=-1;OZET.forEach(o=>{if(o[2]!==from){from=o[2];view.appendChild(h("h2","ozb",!from?"Giriş":from===2?"Bölüm 1 ve 2":"Bölüm "+from));}
    view.appendChild(h("section","card lesson","<h2>"+o[0]+"</h2>"+o[1].replace(/<th><\/th>/g,"<td></td>")));});
  const b=h("button","btn","Şimdi bir prova çöz");b.onclick=()=>{location.hash="test";};view.appendChild(b);
}
/* ===================== BÖLÜM SEÇİCİ ===================== */
function unitPct(u){const c=u.vocab.reduce((a,v)=>a+(S.cards[v.fr]?Math.min(1,S.cards[v.fr].box/LEARN):0),0)/u.vocab.length;let n=0,k=0;u.grammar.forEach(l=>l.ex.forEach((x,i)=>{n++;if(S.ex[xk(l,l.ex[i])]===1)k++;}));
  return Math.round(100*(c+k/n+u.texts.filter(t=>S.read[t.id]).length/u.texts.length)/3);}
function closePick(){$("upick").hidden=true;$("unit-label").setAttribute("aria-expanded","false");}
$("unit-label").onclick=()=>{const p=$("upick");if(!p.hidden){closePick();return;}
  p.innerHTML="";ALLU.forEach(u=>{const b=h("button",u.n===UN?"on":"","<b>"+(u.n||"")+"</b><span>"+(u.n?"":"Giriş · ")+u.title+"<small>"+unitG(u)+"</small></span><i>%"+unitPct(u)+"</i>");b.type="button";b.setAttribute("role","menuitem");
    b.onclick=()=>{closePick();if(u.n!==UN){setUnit(u.n);save();route();}};p.appendChild(b);});
  p.hidden=false;$("unit-label").setAttribute("aria-expanded","true");(p.querySelector(".on")||p.firstChild).focus();};
document.addEventListener("click",e=>{if(!$("upick").hidden&&!e.target.closest(".top"))closePick();});
/* ekran okuyucu Fransızcayı Fransızca okusun */
const FRSEL=".fr,.txt,.doc,.lesson em,.flash .w:not(.tr),.flash .ex,.bub";
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.matches(FRSEL))n.lang="fr";n.querySelectorAll(FRSEL).forEach(x=>{x.lang="fr";});n.querySelectorAll(".tw").forEach(x=>{x.tabIndex=0;x.setAttribute("role","group");x.setAttribute("aria-label","Tablo");});}))).observe(view,{childList:true,subtree:true});
const press=b=>{const v=String(b.classList.contains("on"));if(b.getAttribute("aria-pressed")!==v)b.setAttribute("aria-pressed",v);};
new MutationObserver(ms=>ms.forEach(m=>{if(m.type==="attributes"){if(m.target.matches(".seg>button"))press(m.target);}else m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches(".seg>button"))press(n);n.querySelectorAll(".seg>button").forEach(press);}});})).observe(view,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
/* açık olan sekmeye yeniden dokununca o bölümün listesine döner */
document.querySelector(".tabs").addEventListener("click",e=>{const a=e.target.closest("a");if(!a||a.getAttribute("href")!==(location.hash||"#accueil"))return;e.preventDefault();
  if(a.hash==="#gramer")gOpen=-1;if(a.hash==="#okuma"||a.hash==="#dosyalar"){rOpen=-1;AL=null;DS=null;}route();});
document.querySelector(".skip").onclick=e=>{e.preventDefault();view.focus();};
/* ---- sayfa çevirme: sekmeden sekmeye geçerken yaprak döner. Yeni ekran hemen hazırdır, dönen yalnızca görüntüsüdür.
   Hareketi azaltan ayarda, çok uzun sayfada ve ilk açılışta yapılmaz ---- */
const TORD=["accueil","kelimeler","gramer","okuma","dosyalar","test"],secOf=r=>r==="ozet"?"test":r==="kalem"||r==="fiiller"||r==="okunus"?"gramer":r;let secNow="";
function leaf(cls){const m=view.parentElement,r=m.getBoundingClientRect(),l=h("div","leaf"+cls),c=view.cloneNode(true);l.setAttribute("aria-hidden","true");l.inert=true;c.removeAttribute("id");c.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));
  l.style.cssText="left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px;padding:"+getComputedStyle(m).padding+";background-position:0 "+(-m.scrollTop)+"px";c.style.marginTop=-m.scrollTop+"px";l.appendChild(c);return l;}
function pageTurn(to){
  const i=TORD.indexOf(secNow),j=TORD.indexOf(to);secNow=to;document.querySelectorAll(".leaf").forEach(x=>x.remove());
  if(i<0||j<0||i===j||calm.matches||S.an===0||!view.animate||view.getElementsByTagName("*").length>1600)return null;
  const old=leaf(j>i?"":" dn"),S0="perspective(1700px) rotateY(0deg)",S1="perspective(1700px) rotateY(-93deg)",o={duration:270,easing:"cubic-bezier(.42,.02,.5,1)"};
  return ()=>{document.body.appendChild(old);const end=()=>document.querySelectorAll(".leaf").forEach(x=>x.remove());
    if(j>i){old.style.setProperty("--sh","1");const a=old.animate([{transform:S0},{transform:S1}],o);a.onfinish=a.oncancel=end;}
    else{const nw=leaf("");nw.style.setProperty("--sh","1");document.body.appendChild(nw);const a=nw.animate([{transform:S1},{transform:S0}],o);a.onfinish=a.oncancel=end;}
    setTimeout(end,700);};}
/* ===================== ROUTER ===================== */
const ROUTES={accueil:vHome,kelimeler:vVocab,gramer:vGrammar,okuma:()=>{rSwitch("okuma");vRead();},dosyalar:()=>{rSwitch("dosyalar");vRead();},test:vTest,ozet:vOzet,kalem:vKalem,fiiller:vFiil,okunus:vOkunus,ara:vAra};
function route(){
  let r=location.hash.slice(1);if(r==="vakalar"){r="dosyalar";history.replaceState(null,"","#dosyalar");}
  /* paylaşılan bağlantı: #gramer/pc bir dersi, #fiiller/aller bir fiili açar */
  {const m=/^(gramer|fiiller)\/(.+)$/.exec(r);if(m){let k=m[2];try{k=decodeURIComponent(k);}catch(e){}r=m[1];history.replaceState(null,"","#"+r);
    if(r==="gramer"){if(ALLU.some(u=>u.grammar.some(l=>l.id===k))){goTopic(k);gTab="konu";}}else{const vl=verbList(),v=vl.find(x=>x.fr===k)||vl.find(x=>x.inf===k);if(v){fSel=v.inf;fRef=v.rf;fHit=null;}}}}
  if(!ROUTES[r])r="accueil";seen=today();
  if(r==="test"&&T&&T.done)T=null;if(r==="test"&&E&&E.done)E=null;clearInterval(tick);
  document.querySelectorAll(".tabs a").forEach(a=>{if(a.getAttribute("href")==="#"+secOf(r))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  if(r!=="test")exStop();if(r!=="kelimeler")undo=null;closePick();ROOT.setAttribute("data-sec",r==="ozet"?r:secOf(r));
  const turn=pageTurn(secOf(r));warn("v","");closeSheet();stopSpeak();view.className="wrap"+(r==="accueil"?" home":"");run();ROUTES[r]();side();view.parentElement.scrollTop=0;if(turn)turn();if(wantSet){wantSet=false;openSettings();}
}
function setUnit(n){const u=unitOf(n)||UNITS[0];UN=u.n;CATS=u.cats;VOCAB=u.vocab;GRAMMAR=u.grammar;TEXTS=u.texts;
  S.unit=UN;$("unit-label").textContent=uName(UN);$("unit-label").setAttribute("aria-label",uName(UN)+", "+u.title+". Değiştir");gOpen=-1;if(rTab()==="okuma")rOpen=-1;else RS.okuma[1]=-1;sess=null;T=null;}
setUnit(S.unit==null?1:S.unit);E=loadExam();
/* yenilenen sayfada süren tur kaldığı sorudan devam eder; bir gün geçtiyse eskimiştir */
if(!E||E.pause)try{const t=DR0.t;if(t&&t.g===today()&&Array.isArray(t.q)&&t.q.length&&t.q.every(q=>q&&q.q&&(q.o||q.a))&&t.i<t.q.length&&Array.isArray(t.ok)){t.un=t.un||{};t.wrong=t.q.filter((q,i)=>t.ok[i]===false);T=t;}}catch(e){}
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){closeSheet();if(!$("upick").hidden){closePick();$("unit-label").focus();}return;}
  const tg=e.target,k=(e.key||"").toLowerCase();
  if(k==="z"&&!e.shiftKey&&!e.altKey&&undo&&location.hash==="#kelimeler"&&!(tg&&/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))){e.preventDefault();undoCard();return;}
  if((e.ctrlKey||e.metaKey)&&k==="k"||k==="/"&&!e.ctrlKey&&!e.metaKey&&!(tg&&/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))){e.preventDefault();location.hash="ara";const q=view.querySelector(".qbox");if(q)q.focus();return;}
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(tg&&(tg.tagName==="INPUT"||tg.tagName==="TEXTAREA"||tg.tagName==="SELECT"||tg.isContentEditable))return;
  if(tg&&(tg.tagName==="BUTTON"||tg.tagName==="A"||tg.tagName==="SUMMARY")&&(k==="enter"||k===" "))return;
  const r=location.hash.slice(1)||"accueil";
  if(r==="kelimeler"&&sess&&!sess.finished){
    if(k==="r"){const b=view.querySelector(".flash .say");if(b)b.click();return;}
    if(!sess.shown&&(k===" "||k==="enter")){e.preventDefault();sess.shown=true;vVocab();}
    else if(sess.shown&&(k==="1"||k==="arrowleft")){e.preventDefault();grade(0);}
    else if(sess.shown&&(k==="2"||k==="arrowdown")){e.preventDefault();grade(1);}
    else if(sess.shown&&(k==="3"||k==="arrowright")){e.preventDefault();grade(2);}
    return;
  }
  if(r==="test"&&(T||E)){
    const idx=k.length===1?("1234".indexOf(k)>=0?"1234".indexOf(k):"abcd".indexOf(k)):-1;
    const opts=[...view.querySelectorAll(".opts .opt")];
    if(idx>=0&&opts[idx]&&!opts[idx].disabled){e.preventDefault();if(!opts[idx].classList.contains("sel"))opts[idx].click();return;}
    const find=re=>[...view.querySelectorAll("button.btn")].find(b=>!b.hidden&&!b.disabled&&re.test(b.textContent));
    if(k==="enter"||k==="arrowright"){const nx=find(/^(Sonraki|Sonucu gör)/);if(nx){e.preventDefault();nx.click();}}
    else if(k==="arrowleft"){const pv=find(/^Önceki$/);if(pv){e.preventDefault();pv.click();}}
  }
});
/* header gets a hairline + soft shadow once the page scrolls under it */
{const mn=document.querySelector("main"),tp=document.querySelector(".top");mn.addEventListener("scroll",()=>tp.classList.toggle("scrolled",mn.scrollTop>2),{passive:true});}
window.addEventListener("hashchange",route);route();
