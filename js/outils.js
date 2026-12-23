/* Buvard · araçlar: arama, fiil çekimleri, mevcut kelimelerden üretilen hızlı turlar, çalışma takvimi */

/* yayın numarası: sw.js içindeki VERSION ile birlikte artar, ayrıntısı hakkinda.html içinde */
const SURUM={n:12,t:"23 Aralık 2026"};

/* ---- hızlı turlar: yeni içerik yazmadan kelime listesinden ---- */
const GEND=[[/(tion|sion|té|ette|ance|ence|ure|ie|ée)$/,"une","dişildir"],[/(ment|age|eau|isme|oir|al|eur|ier|et|in)$/,"un","erildir"]];
const genderPool=mx=>ALLV.filter(v=>v.u<=mx&&v.u>=lo()).map(v=>{const m=/^(une?|l[ae]) ([a-zà-ÿœ][^\s/(,]*)$/.exec(v.fr);return m?{v,w:m[2],g:/^(une|la)$/.test(m[1])?1:0}:null;}).filter(Boolean);
function genderQs(n){
  const c=genderPool(scope()),f=shuffle(c.filter(x=>x.g)),m=shuffle(c.filter(x=>!x.g)),k=Math.min(f.length,Math.ceil(n/2));
  return shuffle(f.slice(0,k).concat(m.slice(0,n-k))).map(x=>{const a=x.g?"une":"un",r=GEND.find(q=>q[0].test(x.w)),k=r&&"-"+r[0].exec(x.w)[1]+" ile bitenler çoğunlukla "+r[2];
    return {t:"m",k:"genre",fix:1,q:"___ "+x.w,hint:x.v.tr,o:["un","une"],a:x.g,e:a+" "+x.w+". "+(r?r[1]===a?k+".":k+", ama bu kelime istisna.":"Bu kelimenin ipucu veren bir eki yok, un ya da une ile birlikte öğren.")};});
}
/* örnek cümleleri kelimelerine ayırır; say = önce dinlet, Türkçesini gizle */
const orderPool=mx=>ALLV.filter(v=>v.ex&&v.u<=mx&&v.u>=lo()&&!/[—–«"…:]/.test(v.ex)).map(v=>({v,w:sentWords(v.ex)})).filter(x=>x.w.length>=4&&x.w.length<=8&&new Set(x.w).size===x.w.length&&!/[.!?] /.test(x.v.ex));
function orderQs(n,say){
  return shuffle(orderPool(scope())).slice(0,n)
    .map(x=>({t:"b",k:say?"dictee":"ordre",q:say?"Dinle, duyduğun cümleyi kur.":"Cümleyi kur: "+x.v.exTr,say:say?x.v.ex:"",a:[x.v.ex],e:say?x.v.exTr:""}));
}

/* ---- fiil çekimleri ---- */
let fSel="être",fRef=false;
function vFiil(){
  view.innerHTML="";const crd=sess&&!sess.finished,back=h("button","back",crd?"← Karta dön":"← Gramer");back.onclick=()=>{location.hash=crd?"kelimeler":"gramer";};view.appendChild(back);view.appendChild(h("h1","","Fiil çekimleri"));
  const l=h("div","fchips");(VERBES[fSel]?[]:[fSel]).concat(Object.keys(VERBES).sort((a,b)=>bare(a)<bare(b)?-1:1)).forEach(v=>{const b=h("button","tk"+(v===fSel?" on":""),v===fSel&&fRef?refl(2,v):v);b.type="button";b.lang="fr";b.setAttribute("aria-pressed",v===fSel);b.onclick=()=>{fRef=fRef&&v===fSel;fSel=v;fHit=null;const y=l.scrollTop;vFiil();view.querySelector(".fchips").scrollTop=y;};l.appendChild(b);});view.appendChild(l);
  const c=conj(fSel,fRef),v=verbRec(fSel),s=h("section","card","<h2><span class=\"fr\" lang=\"fr\">"+(fRef?refl(2,fSel):fSel)+"</span> <small>"+((verbList().find(x=>x.inf===fSel&&x.rf===fRef)||{}).tr||v[4]||"")+"</small></h2>"),T4=[["Présent","‑iyor"],["Passé composé","‑di"],["Imparfait","‑iyordu"],["Futur simple","‑ecek"]],g=h("div","fgrid");
  T4.forEach((t,j)=>g.appendChild(h("div","","<h3><span class=\"fr\" lang=\"fr\">"+t[0]+"</span> <small>"+t[1]+"</small></h3><p class=\"fr\" lang=\"fr\">"+c.map((r,i)=>{const en=endOf(verbRec(fSel)[0].split(" "),j),f=r[j],k=en?f.length-en[i]:0;return (fHit&&fHit[0]===j&&fHit[1]===i?"<i class=\"hit\" aria-label=\"aradığın biçim\"></i>":"")+"<span>"+jeOf(PERS[i],f)+"</span><b>"+(en?f.slice(0,k)+"<mark>"+f.slice(k)+"</mark>":f)+"</b>";}).join("</p><p class=\"fr\" lang=\"fr\">")+"</p>")));
  s.appendChild(g);if(v[5]||fRef)s.appendChild(h("p","tiny","Passé composé’si être ile kurulur: participe özneye uyar."));view.appendChild(s);
  {const m=s.querySelector(".hit");if(m){m.parentElement.classList.add("hitp");setTimeout(()=>{if(m.isConnected)m.parentElement.scrollIntoView({block:"center"});},0);}}
}

/* ---- arama: kelime, ders, fiil, metin, belge, dosya ---- */
let qStr="",vList=null;
/* tabloda düğmesi olan 34 fiil ve kelime kartlarındaki öteki fiiller */
const verbList=()=>vList||(vList=Object.keys(VERBES).map(v=>({fr:v,inf:v,rf:false,tr:VERBES[v][4]})).concat(ALLV.map(c=>({c,q:verbOf(c)})).filter(x=>x.q&&(x.q.rf||!VERBES[x.q.inf])).map(x=>({fr:x.q.rf?refl(2,x.q.inf):x.q.inf,inf:x.q.inf,rf:!!x.q.rf,tr:x.c.tr})).concat(DONUSLU.map(([i,t])=>({fr:refl(2,i),inf:i,rf:true,tr:t}))).reduce((a,x)=>{const y=a.find(z=>z.fr===x.fr);if(y)y.tr+="; "+x.tr;else a.push(x);return a;},[])));
const PRO=/^(je|tu|il|elle|on|nous|vous|ils|elles) |^j'/,TENSE=["présent","passé composé","imparfait","futur simple"];
/* bütün çekimler bir kez hazırlanır. full: öznesiz tam biçim (“ai été”, “me lève”), part: tek başına son kelime (“venu”, “installe”).
   suis venu(e) → venu, venue, venus, venues */
let VIX=null;
function verbIx(){return VIX||(VIX=verbList().map(v=>{const f=[];conj(v.inf,v.rf).forEach((r,p)=>r.forEach((x,t)=>{const b=fold(x.replace(/\([^)]*\)s?/g,"")),e=/\(/.test(x)?["","e","s","es"]:[""];
    e.forEach(z=>f.push({full:b+z,part:(b+z).split(/[ ']/).pop(),t,p,x}));}));return {v,f,inf:fold(v.fr),root:fold(v.fr).replace(/^(se |s')/,"")};}));}
/* sıra: mastar, tam çekim, tek kelimelik biçim, tam Türkçe karşılık, kelime başı, içinde geçen */
function verbFind(q){/* “je n'ai pas mangé” de “j'ai mangé” gibi aranır */q=q.replace(/\([^)]*\)s?/g,"").replace(/(^|\s)(?:ne\s+|n['’]\s*)(?=.*\s(?:pas|plus|jamais|rien)(?:\s|$))/i,"$1").replace(/(\S\s+)(?:pas|plus|jamais|rien)(?=\s|$)/i,"$1").replace(/\s+/g," ").trim();const f=fold(q),g=f.replace(PRO,""),raw=norm(q).replace(PRO,"");
  return verbIx().map(({v,f:F,inf,root})=>{let p=9,m=null;const has=x=>fold(x).includes(f),near=l=>l.find(z=>norm(z.x).replace(/\([^)]*\)s?/g,"").split(" ").pop()===raw.split(" ").pop())||l[0];
    if(inf===f)p=norm(v.fr)===norm(q)?0:.1;else if(root===f)p=.5;
    else{const a=F.filter(z=>z.full===f||z.full===g),b=a.length?a:F.filter(z=>z.part===g);
      if(b.length){m=near(b);p=(a.length?1:2)+(norm(m.x).replace(/\([^)]*\)s?/g,"").split(/[ ']/).pop()===raw.split(/[ ']/).pop()?0:.1);}
      else if(mean(v.tr).some(x=>fold(x)===f))p=3;else if(inf.startsWith(f)||root.startsWith(f)||fold(v.tr).startsWith(f))p=4;else if(has(v.fr)||has(v.tr))p=5;}
    return {v,p,m};}).filter(x=>x.p<9).sort((a,b)=>a.p-b.p);}
/* uzun cümlede fiil: özneden başlayıp sondan kısaltarak ara ("hier je suis allé au marché") */
function verbAny(q){let l=verbFind(q);if(l.length)return l;const m=/(?:^|\s)((?:(?:je|tu|il|elle|on|nous|vous|ils|elles)\s|j['’]).*)$/i.exec(q.replace(/[.!?…]/g,"").trim()),w=m?m[1].split(/\s+/):[];
  while(w.length&&!l.length){l=verbFind(w.join(" ")).filter(x=>x.m&&x.p<2);w.pop();}return l;}
/* aramadan gelinen çekim tabloda işaretlenir: [zaman, kişi] */
let fHit=null;
const fold=s=>bare(s).replace(/ı/g,"i");
function findAll(q){
  const f=fold(q),has=(...a)=>a.some(x=>x&&fold(x).includes(f)),out=[],add=(g,r)=>{if(r.length)out.push([g,r]);},start=x=>fold(x).replace(/^(une?|les?|la|l'|se|s') ?/,"").startsWith(f)?0:1;
  add("Kelimeler",allCards().filter(v=>has(v.fr,v.tr)).sort((a,b)=>Math.min(start(a.fr),start(a.tr))-Math.min(start(b.fr),start(b.tr))).slice(0,12).map(v=>({fr:v.fr,s:v.tr,ex:v.ex,exTr:v.exTr})));
  /* tam eşleşen her fiil görünür, gerisi “Tümünü göster” altında */
  {const l=verbAny(q),n=Math.max(4,l.filter(x=>x.p<4).length),row=({v,m})=>({fr:v.fr,s:v.tr,ex:m?jeOf(PERS[m.p],m.x)+m.x:"",exTr:m?"· "+TENSE[m.t]:"",go:()=>{fSel=v.inf;fRef=v.rf;fHit=m?[m.t,m.p]:null;location.hash="fiiller";}});add("Fiil çekimleri",l.slice(0,n).map(row));if(l.length>n)out[out.length-1].push(l.slice(n).map(row));/* yazılan tam bir fiilse kelimelerden önce gelir */if(l.length&&l[0].p<3)out.unshift(out.pop());}
  add("Dersler",ALLU.flatMap(u=>u.grammar.map(l=>({u,l,p:has(l.tt,l.title,TOPICS[l.id],...l.ad)?0:has(l.sub)?1:f.length>3&&has(l.html.replace(/<[^>]+>/g,""))?2:3}))).filter(x=>x.p<3).sort((a,b)=>a.p-b.p).slice(0,6).map(x=>({fr:x.l.tt,tr:1,s:uName(x.u.n)+" · "+x.l.sub,go:()=>{goTopic(x.l.id);gTab="konu";if(location.hash==="#gramer")vGrammar();}})));
  const line=t=>{const s=f.length>2&&t.s.find(s=>fold(plainFr(s.fr)).includes(f));return s?plainFr(s.fr):"";};
  add("Metinler",ALLU.flatMap(u=>u.texts.map((t,i)=>({u,t,i}))).filter(x=>has(x.t.title,x.t.sub)||line(x.t)).slice(0,6).map(x=>({fr:x.t.title,s:uName(x.u.n)+" · "+x.t.sub,ex:line(x.t),go:()=>{goUnit(x.u.n);openRead("txt",x.i);}})));
  add("Belgeler ve vakalar",DOCS.map((d,i)=>({t:d,i,m:"doc",s:d.sub})).concat(DOSSIERS.map((d,i)=>({t:d,i,m:"dos",s:d.tr})),CASES.map((d,i)=>({t:d,i,m:"ali",s:d.sub}))).filter(x=>has(x.t.title,x.s)||(x.m==="doc"&&line(x.t))).slice(0,6).map(x=>({fr:x.t.title,s:x.s,go:()=>openRead(x.m,x.i)})));
  add("Sayfalar",[["Fransızca nasıl okunur?","okunuş telaffuz ses harf prononciation",()=>{location.hash="okunus";}],["Fiil çekimleri","çekim tablo conjugaison",()=>{location.hash="fiiller";}],["Kırmızı Kalem","hata düzeltme",()=>{location.hash="kalem";}],["Son gün özeti","kural özet tablo yazdır",()=>{location.hash="ozet";}],["Prova","sınav vize final okuma provası",()=>{location.hash="test";}],["Ayarlar","yedek ses yazı aksan okunuş",openSettings]].filter(x=>has(x[0],x[1])).map(x=>({fr:x[0],tr:1,s:"Sayfayı aç",go:x[2]})));
  return out;
}
function vAra(){
  view.innerHTML="";view.appendChild(h("h1","","Ara"));
  const i=h("input","fld qbox");i.type="search";i.placeholder="kelime, konu, fiil, metin";i.setAttribute("aria-label","Ara");i.autocomplete="off";i.spellcheck=false;i.value=qStr;const r=h("div","qres");r.setAttribute("aria-live","polite");
  const run=()=>{qStr=i.value.trim();r.innerHTML="";if(qStr.length<2){r.appendChild(h("p","lead","Fransızca ya da Türkçe yaz. Aksan koymasan da bulur."));return;}
    const a=findAll(qStr);if(!a.length)r.appendChild(h("p","lead","Sonuç bulunamadı. Tek kelime ya da “je suis allé” gibi kısa bir kalıp yazmayı dene."));
    a.forEach(([g,l,more])=>{r.appendChild(h("h2","lsec",g));const put=x=>{const e=h(x.go?"button":"div","litem","<strong"+(x.tr?"":" class=\"fr\" lang=\"fr\"")+">"+esc(x.fr)+"</strong><small>"+esc(x.s)+(x.ex?"<br><i class=\"fr\" lang=\"fr\">"+esc(x.ex)+"</i>"+(x.exTr?" "+esc(x.exTr):""):"")+"</small>");
      if(x.go){e.type="button";e.onclick=x.go;}else if(canSpeak){const b=h("button","lsay","");b.type="button";b.setAttribute("aria-label",x.fr+" dinle");b.onclick=()=>speak(x.fr);e.insertBefore(b,e.children[1]);}r.appendChild(e);return e;};l.forEach(put);
      if(more){const b=h("button","back","Tümünü göster ("+(l.length+more.length)+")");b.type="button";b.onclick=()=>{const at=b.nextSibling;b.remove();more.map(put).forEach((e,i)=>{r.insertBefore(e,at);if(!i)e.focus({preventScroll:true});});};r.appendChild(b);}});};
  i.oninput=run;view.append(i,r);run();i.focus({preventScroll:true});
}

/* ---- takvim: son 28 gün, ceza yok ---- */
function inkDots(){
  const t=today(),d=new Set(S.days||[]),n=[...d].filter(x=>x>t-28).length;if(!n)return null;
  const p=h("div","ink");p.setAttribute("role","img");p.setAttribute("aria-label","Son 28 günün "+n+" gününde çalıştın");
  for(let i=27;i>=0;i--)p.appendChild(h("i",(d.has(t-i)?"on":"")+(i===0?" now":"")));
  const w=h("div","inkw");w.append(p,h("p","tiny","Son 28 günde "+n+" gün mürekkep damladı."));return w;
}
/* tur sonunda ezbere övgü yerine gerçek durum */
function dayLine(){
  const t=today(),d=day(),tm=allCards().filter(c=>S.cards[c.fr]&&S.cards[c.fr].due===t+1).length,a=[];
  if(d.ex)a.push(d.ex+" gramer sorusu");if(d.read)a.push(d.read+" okuma");
  return (a.length?"Bugün ayrıca "+a.join(" ve ")+" yaptın. ":"")+(tm?"Yarın "+tm+" kartın gelecek.":"Yarına kart kalmadı.");
}
/* bilgisayarda sol menünün altı: tema, ayarlar, günün durumu */
function side(){
  const s=$("side");if(!s)return;const ps=plan(),n=ps.filter(p=>p.ok).length,dark=ROOT.getAttribute("data-theme")==="dark"||(!ROOT.getAttribute("data-theme")&&window.matchMedia("(prefers-color-scheme:dark)").matches);
  keepFocus(s,()=>{s.innerHTML="<p class=\"goalm\">"+ps.map((p,i)=>"<i class=\""+(i<n?"on":"")+"\"></i>").join("")+" <span>Bugün "+n+" / "+ps.length+"</span></p>";
  const b=h("button","",dark?"Açık tema":"Koyu tema"),a=h("button","","Ayarlar");a.type=b.type="button";b.onclick=()=>setTheme(dark?"light":"dark");a.onclick=openSettings;s.append(b,a);});
}
let wantSet=false;
function openSettings(){const go=()=>{const d=view.querySelector("details.setts");if(d){d.open=true;d.scrollIntoView({block:"start"});d.querySelector("summary").focus({preventScroll:true});}};if((location.hash.slice(1)||"accueil")==="accueil")go();else{wantSet=true;location.hash="accueil";}}
