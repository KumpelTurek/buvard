/* Buvard · Kırmızı Kalem (defter notu düzeltme) ve gramer derslerindeki zaman kartı */
let PK=null,pOpen=-1;
const noteRe=/\{([^}]+)\}/g;
/* bir hatanın boşluklu cümlesi: öteki hatalar düzeltilmiş gelir, Yanlışlarım'a bu haliyle girer */
function noteGap(n,i){let k=0,out="";n.s.forEach(s=>{let has=false;const t=s[0].replace(noteRe,()=>{const j=k++;if(j===i){has=true;return "___";}return n.e[j].r;});if(has)out=t;});return out;}
function vKalem(){
  view.innerHTML="";run();
  if(pOpen<0){view.className="wrap";
    const back=h("button","back","← Gramer");back.onclick=()=>{gOpen=-1;location.hash="gramer";};view.appendChild(back);
    view.className="wrap kall";view.appendChild(h("h1","","Kırmızı Kalem"));
    view.appendChild(h("p","lead","Başka bir öğrencinin defteri elinde. Türkçe düşünürken yapılan hataları bul, düzelt."));
    const lv=S.pl||0,sg=h("div","seg");sg.setAttribute("role","group");sg.setAttribute("aria-label","Zorluk");["Kolay","Orta","Zor"].forEach((t,i)=>{const b=h("button",lv===i?"on":"",t);b.type="button";b.setAttribute("aria-pressed",lv===i);b.onclick=()=>{S.pl=i;save();vKalem();};sg.appendChild(b);});view.appendChild(sg);
    view.appendChild(h("p","tiny",["Hata sayısı görünür, düzeltmeyi seçeneklerden bulursun.","Hata sayısı gizli. Hiç hatası olmayan defterler de var.","Hata sayısı gizli, düzeltmeyi kendin yazarsın."][lv]));
    const wk=Object.keys(S.pk).filter(t=>S.pk[t][1]>=3).sort((a,b)=>S.pk[a][0]/S.pk[a][1]-S.pk[b][0]/S.pk[b][1])[0];
    if(wk&&S.pk[wk][0]<S.pk[wk][1])view.appendChild(h("p","tnote","En çok takıldığın tür: <b>"+esc(wk)+"</b>, ilk seferde "+S.pk[wk][0]+" / "+S.pk[wk][1]+"."));
    /* yarım bırakılan defter: sayfadan çıksan da kaldığın yerden sürer */
    const half=n=>{const q=PK||DR0.pk;return !!q&&q.id===n.id&&q.x&&q.lv===lv&&!q.end&&Object.keys(q.f).length<n.e.length&&(Object.keys(q.f).length>0||Object.keys(q.x).length>0);};
    NOTES.forEach((n,i)=>{if(!lv&&!n.e.length)return;const r=S.pen[n.id],hf=half(n),b=h("button","litem","<strong class=\"fr\" lang=\"fr\">"+esc(n.title)+"</strong><span class=\"pill"+(r?" on":"")+"\">"+(hf?"devam et":!r?"yeni":(r.l||0)<lv?(["kolayda bitti","ortada bitti"][r.l||0]):lv?"bitti":r.s+" / "+r.n)+"</span><small>"+n.who+(lv?" · "+esc(n.tr):" · "+n.e.length+" hata · "+[...new Set(n.e.map(e=>e.k.toLocaleLowerCase("tr-TR").replace("türkçe","Türkçe")))].join(", "))+"</small>");
      b.onclick=()=>{pOpen=i;if(!hf)PK=null;vKalem();view.parentElement.scrollTop=0;};view.appendChild(b);});
    return;}
  /* PK.x[i]: her hatanın kendi geçmişi (hit yanlış denendi, help yardım alındı, bad kapanan şıklar, txt yazılan).
     Başka bir kelimeye geçmek bir hatanın geçmişini ne siler ne de ötekine taşır */
  const n=NOTES[pOpen];if(!PK&&DR0.pk&&DR0.pk.id===n.id&&DR0.pk.x&&DR0.pk.lv===(S.pl||0))PK=DR0.pk;DR0.pk=null;
  if(!PK||PK.id!==n.id)PK={id:n.id,lv:S.pl||0,f:{},x:{},cur:-1,fine:{},ok:0,msg:"",fi:0};
  const N=n.e.length,F=Object.keys(PK.f).length,L=PK.lv,over=L?PK.end:F===N,X=PK.cur>=0?PK.x[PK.cur]||(PK.x[PK.cur]={bad:{}}):null;view.className="wrap two kal";
  const back=h("button","back","← Kırmızı Kalem");back.onclick=()=>{pOpen=-1;vKalem();};view.appendChild(back);
  const pg=h("article","page note"),tx=h("div","txt");
  pg.appendChild(h("h1","fr",esc(n.title)));pg.appendChild(h("p","tiny",n.who+" yazdı · "+(L&&!over?"hata varsa bul":N?N+" hata var":"hata yok")));
  let k=0,w=0;
  /* sekme tuşuyla metne bir kez girilir, içinde ok tuşlarıyla gezilir */
  const words=t=>esc(t).replace(/[\p{L}\d]+(?:['’-][\p{L}\d]+)*/gu,m=>"<button type=\"button\" tabindex=\"-1\" class=\"wd"+(PK.fine[++w]?" fine":"")+"\" data-w=\""+w+"\">"+m+"</button>");
  n.s.forEach(s=>{const p=h("p"),parts=s[0].split(noteRe);
    p.innerHTML=parts.map((t,i)=>{if(i%2===0)return words(t);const j=k++;
      if(PK.f[j]!=null)return "<span class=\"cor\"><s>"+esc(t)+"</s> <b>"+esc(n.e[j].r)+"</b></span>";
      return "<span class=\"er"+(PK.cur===j?" cur":"")+"\">"+esc(t).split(" ").map(x=>"<button type=\"button\" tabindex=\"-1\" class=\"wd\" data-e=\""+j+"\">"+x+"</button>").join(" ")+"</span>";}).join("");
    tx.appendChild(p);});
  const W=[...tx.querySelectorAll(".wd")];PK.fi=Math.max(0,Math.min(W.length-1,PK.fi||0));if(W[PK.fi])W[PK.fi].tabIndex=0;
  tx.setAttribute("role","group");tx.setAttribute("aria-label","Defter metni. Kelimeler arasında ok tuşlarıyla gez, seçmek için Enter.");
  const at=i=>{i=Math.max(0,Math.min(W.length-1,i));W[PK.fi].tabIndex=-1;PK.fi=i;W[i].tabIndex=0;W[i].focus();};
  tx.addEventListener("keydown",e=>{const i=W.indexOf(e.target);if(i<0)return;const y=W[i].offsetTop,x0=W[i].offsetLeft,line=d=>{const l=W.filter(b=>d>0?b.offsetTop>y+4:b.offsetTop<y-4);if(!l.length)return i;const t=(d>0?l[0]:l[l.length-1]).offsetTop;return W.indexOf(l.filter(b=>Math.abs(b.offsetTop-t)<5).sort((a,b)=>Math.abs(a.offsetLeft-x0)-Math.abs(b.offsetLeft-x0))[0]);};
    const m={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:W.length-1}[e.key],v=m!=null?m:e.key==="ArrowDown"?line(1):e.key==="ArrowUp"?line(-1):null;if(v==null)return;e.preventDefault();at(v);});
  tx.addEventListener("click",e=>{const b=e.target.closest(".wd");if(!b)return;PK.fi=W.indexOf(b);
    if(b.dataset.e!=null){PK.cur=+b.dataset.e;PK.msg="";}
    else{if(PK.cur>=0){PK.cur=-1;}else if(PK.end)return;PK.fine[b.dataset.w]=1;PK.msg="« "+b.textContent+" » doğru. Başka bir yere bak.";}
    kalRe(b.dataset.e!=null,b.dataset.e!=null?"pencil":"word");});
  pg.appendChild(tx);view.appendChild(pg);
  const c=h("section","card pencil");view.appendChild(c);
  c.appendChild(h("p","count",(L&&!over?F:F+" / "+N)+" düzeltildi"));
  const weak=(i,e)=>{S.weak[noteGap(n,i)+"\t"+e.r]={r:e.r,o:[e.r].concat(e.o),a:null,t:"m",e:e.w.replace(/<[^>]+>/g,""),k:"tuzak"};save();};
  if(PK.cur>=0){const e=n.e[PK.cur],i=PK.cur,wrong=[...n.s.map(s=>s[0]).join(" ").matchAll(noteRe)][i][1];
    c.appendChild(h("p","dq","<s class=\"fr\" lang=\"fr\">"+esc(wrong)+"</s> yerine ne yazmalı?"));
    const miss=()=>{if(!X.hit&&!X.help){X.hit=1;weak(i,e);}};
    const good=()=>{const clean=!X.hit&&!X.help,p=S.pk[e.k]||(S.pk[e.k]=[0,0]);p[1]++;if(clean){PK.ok++;p[0]++;weakOk(noteGap(n,i)+"\t"+e.r);}bump("tuzak",clean);did("ex");
      PK.f[i]=clean?1:2;PK.last=i;PK.cur=-1;PK.msg="";if(!L&&Object.keys(PK.f).length===N)penEnd(n);save();kalRe(true,"word");};
    if(L===2&&!X.pick){const w=h("form","inp");w.innerHTML="<input type=\"text\" autocomplete=\"off\" autocapitalize=\"off\" autocorrect=\"off\" spellcheck=\"false\" lang=\"fr\" aria-label=\"Doğrusu\"><button class=\"btn\">Düzelt</button>";const inp=w.firstChild;inp.value=X.txt||"";inp.oninput=()=>{X.txt=inp.value;draftSave();};
      w.onsubmit=ev=>{ev.preventDefault();const v=inp.value;if(!v.trim())return;const r=checkText(v,[e.r].concat(e.alt||[]));if(r.ok)return good();if(r.near)PK.msg=r.near+" Bir daha dene.";else{miss();PK.msg="« "+v.trim()+" » olmadı. Bir daha dene.";}kalRe(true,"pencil");};c.append(w,accBar(inp));
      const o=h("button","back","Seçenekleri göster");o.type="button";o.onclick=()=>{X.pick=1;X.help=1;PK.msg="";kalRe(true,"pencil");};c.appendChild(o);
    }else{X.ord=X.ord||shuffle([e.r].concat(e.o));const box=h("div","opts");
    X.ord.forEach(o=>{const b=h("button","opt"+(X.bad[o]?" wrong":""),esc(o));b.type="button";b.lang="fr";b.disabled=!!X.bad[o];
      b.onclick=()=>{if(o===e.r)return good();X.bad[o]=1;miss();PK.msg="Bu da olmadı. Bir daha dene.";kalRe(true,"pencil");};box.appendChild(b);});
    c.appendChild(box);}
  }else if(!over){c.appendChild(h("p","lead",F?"Sıradaki hatayı bul, üstüne dokun.":"Her kelimeye dokunabilirsin. Yanlış olduğunu düşündüğünü seç."));
    if(L){const b=h("button","btn",F?"Bitti, başka hata yok":"Bu notta hata yok");b.onclick=()=>{if(F<N){PK.early=1;PK.msg="Bir şey daha var. Yeniden oku.";}else{PK.end=1;PK.msg="";penEnd(n);save();}kalRe(true,"pencil");};c.appendChild(b);}
    const b=h("button","back","Bulamadım, birini göster");b.type="button";b.onclick=()=>{const j=n.e.findIndex((x,q)=>PK.f[q]==null);if(j<0){PK.msg="Gösterecek hata kalmadı.";kalRe(true,"pencil");return;}
      PK.cur=j;PK.msg="";(PK.x[j]||(PK.x[j]={bad:{}})).help=1;weak(j,n.e[j]);kalRe(true,"pencil");};c.appendChild(b);}
  if(PK.msg){const m=h("p",PK.cur>=0?"fb no":"fb note",esc(PK.msg));m.setAttribute("role","alert");c.appendChild(m);}
  const done=Object.keys(PK.f).map(Number);if(PK.last!=null)done.sort((a,b)=>(b===PK.last)-(a===PK.last));
  if(over){const hp=done.filter(i=>PK.f[i]===2).length;c.appendChild(h("p","dq",!N?"Doğru, bu notta hiç hata yoktu. Her cümlede hata aramak gerekmiyor.":PK.ok===N&&!PK.early?"Hepsini kendin düzelttin.":N+" hatanın "+PK.ok+" tanesini ilk seferde düzelttin."+(hp?" Destek aldıkların Yanlışlarım’da seni bekliyor.":"")));
    const nx=NOTES.findIndex((x,j)=>j>pOpen&&(L||x.e.length));if(nx>=0){const b=h("button","btn","Sıradaki defter: "+NOTES[nx].who);b.onclick=()=>{pOpen=nx;PK=null;vKalem();view.parentElement.scrollTop=0;};c.appendChild(b);}
    const r=h("button","btn ghost","Baştan düzelt");r.onclick=()=>{PK=null;vKalem();view.parentElement.scrollTop=0;};c.appendChild(r);}
  if(done.length){const u=h("ul","why");done.forEach(i=>u.appendChild(h("li","","<b class=\"fr\" lang=\"fr\">"+esc(n.e[i].r)+"</b> <small>"+n.e[i].k+(PK.f[i]===2?" · destekle":"")+"</small><span>"+n.e[i].w+"</span>")));c.appendChild(u);}
  if(over)c.appendChild(trBlock({s:n.s.map(s=>({tr:s[1]}))},"Notun Türkçesi"));
  draftSave();
}
function penEnd(n){const old=S.pen[n.id],N=n.e.length;S.pen[n.id]=Object.assign(N?{s:Math.max(PK.ok,old?old.s:0),n:N}:{s:1,n:1},{l:Math.max(PK.lv,old&&old.l||0)});}
/* to: klavyeyle gelindiyse odak nereye geçsin: "pencil" düzeltme kutusu, "word" metindeki kelime */
function kalRe(show,to){const m=view.parentElement,y=m.scrollTop;vKalem();m.scrollTop=y;
  if(KBD){const q=to==="word"?view.querySelector(".note .wd[tabindex=\"0\"]"):[...view.querySelectorAll(".pencil .opt,.pencil input,.pencil .btn")].find(b=>!b.disabled);if(q)q.focus({preventScroll:true});}
  if(show&&!wide()){const c=view.querySelector(".pencil");if(c&&c.getBoundingClientRect().top>m.getBoundingClientRect().bottom-180)c.scrollIntoView({block:"nearest"});}}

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
