/* Buvard · Kırmızı Kalem (defter notu düzeltme) ve gramer derslerindeki zaman kartı */
let PK=null,pOpen=-1;
const noteRe=/\{([^}]+)\}/g;
/* bir hatanın boşluklu cümlesi: öteki hatalar düzeltilmiş gelir, Yanlışlarım'a bu haliyle girer */
function noteGap(n,i){let k=0,out="";n.s.forEach(s=>{let has=false;const t=s[0].replace(noteRe,()=>{const j=k++;if(j===i){has=true;return "___";}return n.e[j].r;});if(has)out=t;});return out;}
function vKalem(){
  view.innerHTML="";
  if(pOpen<0){view.className="wrap";
    const back=h("button","back","← Gramer");back.onclick=()=>{gOpen=-1;location.hash="gramer";};view.appendChild(back);
    view.appendChild(h("h1","","Kırmızı Kalem"));
    view.appendChild(h("p","lead","Başka bir öğrencinin defteri elinde. Türkçe düşünürken yapılan hataları bul, düzelt."));
    NOTES.forEach((n,i)=>{const r=S.pen[n.id],b=h("button","litem","<strong class=\"fr\" lang=\"fr\">"+esc(n.title)+"</strong><span class=\"pill"+(r?" on":"")+"\">"+(r?r.s+" / "+r.n:"yeni")+"</span><small>"+n.who+" · "+n.e.length+" hata · "+[...new Set(n.e.map(e=>e.k.toLocaleLowerCase("tr-TR")))].join(", ")+"</small>");
      b.onclick=()=>{pOpen=i;PK=null;vKalem();view.parentElement.scrollTop=0;};view.appendChild(b);});
    return;}
  const n=NOTES[pOpen];if(!PK||PK.id!==n.id)PK={id:n.id,f:{},cur:-1,fine:{},bad:{},ok:0,msg:"",ord:null};
  const N=n.e.length,F=Object.keys(PK.f).length;view.className="wrap two kal";
  const back=h("button","back","← Kırmızı Kalem");back.onclick=()=>{pOpen=-1;vKalem();};view.appendChild(back);
  const pg=h("article","page note"),tx=h("div","txt");
  pg.appendChild(h("h1","fr",esc(n.title)));pg.appendChild(h("p","tiny",n.who+" yazdı · "+N+" hata var"));
  let k=0,w=0;
  const words=t=>esc(t).replace(/[\p{L}\d]+(?:['’-][\p{L}\d]+)*/gu,m=>"<button type=\"button\" class=\"wd"+(PK.fine[++w]?" fine":"")+"\" data-w=\""+w+"\">"+m+"</button>");
  n.s.forEach(s=>{const p=h("p"),parts=s[0].split(noteRe);
    p.innerHTML=parts.map((t,i)=>{if(i%2===0)return words(t);const j=k++;
      if(PK.f[j]!=null)return "<span class=\"cor\"><s>"+esc(t)+"</s> <b>"+esc(n.e[j].r)+"</b></span>";
      return "<span class=\"er"+(PK.cur===j?" cur":"")+"\">"+esc(t).split(" ").map(x=>"<button type=\"button\" class=\"wd\" data-e=\""+j+"\">"+x+"</button>").join(" ")+"</span>";}).join("");
    tx.appendChild(p);});
  tx.addEventListener("click",e=>{const b=e.target.closest(".wd");if(!b)return;
    if(b.dataset.e!=null){if(PK.cur!==+b.dataset.e){PK.cur=+b.dataset.e;PK.ord=null;PK.bad={};PK.hit=0;}PK.msg="";}
    else{if(PK.cur>=0)return;PK.fine[b.dataset.w]=1;PK.msg="« "+b.textContent+" » doğru. Başka bir yere bak.";}
    kalRe(b.dataset.e!=null);});
  pg.appendChild(tx);view.appendChild(pg);
  const c=h("section","card pencil");view.appendChild(c);
  c.appendChild(h("p","count",F+" / "+N+" düzeltildi"));
  if(PK.cur>=0){const e=n.e[PK.cur],i=PK.cur,wrong=[...n.s.map(s=>s[0]).join(" ").matchAll(noteRe)][i][1];
    c.appendChild(h("p","dq","<s class=\"fr\" lang=\"fr\">"+esc(wrong)+"</s> yerine ne yazmalı?"));
    PK.ord=PK.ord||shuffle([e.r].concat(e.o));const box=h("div","opts");
    PK.ord.forEach(o=>{const b=h("button","opt"+(PK.bad[o]?" wrong":""),esc(o));b.type="button";b.lang="fr";b.disabled=!!PK.bad[o];
      b.onclick=()=>{const q=noteGap(n,i),wk=q+"\t"+e.r;
        if(o!==e.r){PK.bad[o]=1;if(!PK.hit&&!PK.help){PK.hit=1;S.weak[wk]={r:e.r,o:[e.r].concat(e.o),a:null,t:"m",e:e.w.replace(/<[^>]+>/g,""),k:"tuzak"};save();}PK.msg="Bu da olmadı. Bir daha dene.";kalRe(true);return;}
        const clean=!PK.hit&&!PK.help;if(clean){PK.ok++;delete S.weak[wk];}bump("tuzak",clean);did("ex");
        PK.f[i]=1;PK.last=i;PK.cur=-1;PK.hit=0;PK.help=0;PK.msg="";PK.bad={};
        if(Object.keys(PK.f).length===N){const old=S.pen[n.id];S.pen[n.id]={s:Math.max(PK.ok,old?old.s:0),n:N};}save();kalRe(true);};box.appendChild(b);});
    c.appendChild(box);
  }else if(F<N){c.appendChild(h("p","lead",F?"Sıradaki hatayı bul, üstüne dokun.":"Yanlış olduğunu düşündüğün kelimeye dokun."));
    const b=h("button","back","Bulamadım, birini göster");b.type="button";b.onclick=()=>{PK.cur=n.e.findIndex((x,j)=>PK.f[j]==null);PK.ord=null;PK.bad={};PK.help=1;PK.msg="";
      const e=n.e[PK.cur];S.weak[noteGap(n,PK.cur)+"\t"+e.r]={r:e.r,o:[e.r].concat(e.o),a:null,t:"m",e:e.w.replace(/<[^>]+>/g,""),k:"tuzak"};save();kalRe(true);};c.appendChild(b);}
  if(PK.msg){const m=h("p",PK.cur>=0?"fb no":"fb note",esc(PK.msg));m.setAttribute("role","status");c.appendChild(m);}
  const done=Object.keys(PK.f).map(Number);if(PK.last!=null)done.sort((a,b)=>(b===PK.last)-(a===PK.last));
  if(F===N){c.appendChild(h("p","dq",PK.ok===N?"Hepsini kendin düzelttin.":N+" hatanın "+PK.ok+" tanesini ilk seferde düzelttin."));
    if(pOpen<NOTES.length-1){const b=h("button","btn","Sıradaki defter: "+NOTES[pOpen+1].who);b.onclick=()=>{pOpen++;PK=null;vKalem();view.parentElement.scrollTop=0;};c.appendChild(b);}
    const r=h("button","btn ghost","Baştan düzelt");r.onclick=()=>{PK=null;vKalem();view.parentElement.scrollTop=0;};c.appendChild(r);}
  if(done.length){const u=h("ul","why");done.forEach(i=>u.appendChild(h("li","","<b class=\"fr\" lang=\"fr\">"+esc(n.e[i].r)+"</b> <small>"+n.e[i].k+"</small><span>"+n.e[i].w+"</span>")));c.appendChild(u);}
  if(F===N)c.appendChild(trBlock({s:n.s.map(s=>({tr:s[1]}))},"Notun Türkçesi"));
}
function kalRe(show){const m=view.parentElement,y=m.scrollTop;vKalem();m.scrollTop=y;if(show&&!wide()){const c=view.querySelector(".pencil");if(c&&c.getBoundingClientRect().top>m.getBoundingClientRect().bottom-180)c.scrollIntoView({block:"nearest"});}}

/* zaman kartı: aynı sahneyi zaman çizgisinde gezdirir */
let TC={i:0,at:{},hide:false};
function timeCard(id){
  const st=TSTOPS[id];if(!st)return null;const c=h("div","tcard"),at=TC.at[id]||(id==="fut"?"demain":id==="imp"||id==="pcimp"?"avant":"hier"),T0=TIMES[at],sc=TSCENES[TC.i];
  const re=()=>{const n=timeCard(id);c.replaceWith(n);return n;};
  c.appendChild(h("p","eyebrow","Zaman kartı · aynı sahne, farklı zaman"));
  const line=h("div","tline");line.setAttribute("role","group");line.setAttribute("aria-label","Zaman seç");
  st.forEach(k=>{const b=h("button",k===at?"on":"","<i></i><b lang=\"fr\">"+TIMES[k].l+"</b><small>"+TIMES[k].tr+"</small>");b.type="button";b.setAttribute("aria-pressed",k===at);b.onclick=()=>{TC.at[id]=k;const n=re();n.querySelector(".tline .on").focus({preventScroll:true});};line.appendChild(b);});c.appendChild(line);
  const p=h("p","fr tsc",esc(sc[at][0]).replace(/\*([^|*]+)\|([^*]+)\*/g,(m,v,inf)=>TC.hide?"<button type=\"button\" class=\"tv q\" data-v=\""+v+"\" lang=\"fr\">("+inf+")</button>":"<b class=\"tv\">"+v+"</b>").replace(/_([^_]+)_/g,"<span class=\"tm\">$1</span>"));
  p.onclick=e=>{const b=e.target.closest(".tv.q");if(b){b.outerHTML="<b class=\"tv\">"+b.dataset.v+"</b>";}};
  c.appendChild(p);c.appendChild(h("p","tiny",sc[at][1]));c.appendChild(h("p","tnote","<b class=\"fr\" lang=\"fr\">"+T0.t+"</b> "+T0.n));
  const r=h("div","row"),a=h("button","say",TC.hide?"Fiilleri göster":"Fiilleri gizle, kendim kurayım"),b=h("button","say","Başka sahne");a.type=b.type="button";
  a.onclick=()=>{TC.hide=!TC.hide;re();};b.onclick=()=>{TC.i=(TC.i+1)%TSCENES.length;re();};r.append(a,b);
  if(canSpeak)r.appendChild(sayBtn(sc[at][0].replace(/\*([^|*]+)\|[^*]+\*/g,"$1").replace(/_/g,""),"Dinle"));c.appendChild(r);return c;
}
