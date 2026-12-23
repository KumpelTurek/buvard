/* Buvard · “Fransızca nasıl okunur?” sayfası ve kelimede okunuş, cinsiyet. Kelimelerin okunuşu js/data/okunus.js dosyasında. */
/* bölüm: başlık, açıklama, [harf, okunuş, [örnek, okunuşu]…] satırları, altındaki deneme sorusu (OKS sırası) */
const OKG=[
{t:"Kelime sonunda okunmayan harfler",p:"Kelimenin sonundaki t, d, s, x, z, p harfleri yazılır ama çoğu zaman okunmaz. Aksansız e de öyle.",r:[["t, d, s, x, z, p","çoğu zaman okunmaz",["petit","pöti"],["Paris","pari"],["beaucoup","boku"]],["c, r, f, l","çoğu zaman okunur",["avec","avek"],["hiver","iver"],["hôtel","otel"]]],q:1},
{t:"Ünlüler",p:"Bu seslerin çoğu Türkçede de var, yalnızca yazılışları farklı. Bazen iki üç harf tek bir ses verir: vous kelimesindeki ou, u diye okunur.",r:[["u","ü",["tu","tü"],["rue","rü"]],["ou","u",["vous","vu"],["jour","jur"]],["eu, œu","ö",["peu","pö"],["sœur","sör"]],["au, eau, ô","o",["eau","o"],["beau","bo"],["drôle","drol"]],["é, è, ê, ai, ei","e",["été","ete"],["mère","mer"],["maison","mezõ"]],["oi","ua",["moi","mua"],["trois","trua"]],["e, aksansız","ö ya da hiç",["le","lö"],["petit","pöti"],["samedi","samdi"]]],q:16},
{t:"Genizden gelen sesler",p:"Ünlüden sonra gelen n ya da m çoğu zaman ayrıca söylenmez, ünlüyü söylerken hava burnundan da çıkar. Ardından bir ünlü gelirse ya da harf çift yazılırsa n duyulur: bon (bõ), bonne (bon).",r:[["an, am, en, em","ã",["enfant","ãfã"],["temps","tã"]],["on, om","õ",["bonjour","bõjur"],["nom","nõ"]],["in, im, ain, ein, un","ẽ",["vin","vẽ"],["pain","pẽ"],["un","ẽ"]],["ien","yẽ",["bien","byẽ"],["chien","şyẽ"]]],q:18},
{t:"Ünsüzler",p:"r ağzın arka tarafında çıkar, ğ ile h arası bir ses gibi duyulur. h okunmaz.",r:[["ch","ş",["chat","şa"],["chaise","şez"]],["j, ge, gi","j",["je","jö"],["manger","mãje"]],["ce, ci, ç","s",["ici","isi"],["ça","sa"]],["ca, co, qu","k",["café","kafe"],["qui","ki"]],["gn","ny",["montagne","mõtany"]],["ill","y",["fille","fiy"],["famille","famiy"]],["iki ünlü arasında s","z",["maison","mezõ"],["rose","roz"]],["ph, th","f, t",["photo","foto"],["thé","te"]],["tion","syõ",["attention","atãsyõ"]]],q:4},
{t:"Fiillerin sonu",p:"Bu eklerin yazılışı farklı, okunuşu aynı. Dinlerken kimin konuştuğunu özneden anlarsın.",r:[["-e, -es, -ent","okunmaz",["je parle","jö parl"],["tu parles","tü parl"],["ils parlent","il parl"]],["-er, -ez, -é","e",["parler","parle"],["vous parlez","vu parle"],["parlé","parle"]]],q:10},
{t:"Bağlama",p:"Bazı kelime gruplarında, normalde okunmayan son harf sonraki kelimenin ünlüsüyle birlikte okunur. Buna liaison denir. s ve x burada z sesi verir. h ile başlayan bazı kelimelerde bağlama yapılmaz: les héros (le ero).",r:[["s, x → z","",["les amis","lezami"],["vous avez","vuzave"],["deux ans","dözã"]],["n → n","",["un ami","ẽnami"],["on a","õna"]],["t, d → t","",["petit ami","pötitami"],["c'est un","setẽ"]],["Ünlü düşmesi","",["j'ai","je"],["l'ami","lami"],["d'accord","dakor"]]],q:12}];
const okQ=x=>({t:"m",k:"oku",q:"« "+x[0]+" » nasıl okunur?",o:[x[1],x[2],x[3]],a:0,e:x[4],tr:1});
function vOkunus(){
  view.innerHTML="";const crd=sess&&!sess.finished,back=h("button","back",crd?"← Karta dön":"← Gramer");back.type="button";back.onclick=()=>{if(!crd)gOpen=-1;location.hash=crd?"kelimeler":"gramer";};
  view.append(back,h("h1","","Fransızca nasıl okunur?"),h("p","lead","Fransızcada bazı harfler yan yana gelince tek bir ses verir. Okunuşlar yaklaşık olarak Türkçe harflerle yazıldı: ã, õ ve ẽ genizden, n demeden söylenir."+(canSpeak?" Kelimeye dokununca sesini duyarsın.":"")));
  if(canSpeak&&noFrVoice())view.appendChild(h("p","tiny",VOICE_NOTE));
  OKG.forEach(g=>{const c=h("section","card oks","<h2>"+g.t+"</h2><p>"+g.p+"</p>"),l=h("dl","okt");
    g.r.forEach(r=>{l.appendChild(h("dt","","<b>"+r[0]+"</b>"+(r[1]?"<span>"+r[1]+"</span>":"")));const d=h("dd");
      r.slice(2).forEach(w=>{const b=h(canSpeak?"button":"span","okc","<b class=\"fr\" lang=\"fr\">"+esc(w[0])+"</b><span>"+w[1]+"</span>");if(canSpeak){b.type="button";b.onclick=()=>speak(w[0]);}d.appendChild(b);});l.appendChild(d);});
    c.appendChild(l);const t=h("div","dene");t.append(h("h3","","Dene"),qEl(okQ(OKS[g.q]),()=>{if(!S.os)S.os=today();did("");save();}));c.appendChild(t);view.appendChild(c);});
  const b=h("button","btn","10 kelimede kendini dene");b.type="button";b.onclick=()=>startQuiz("okunus");view.appendChild(b);
}
/* ismin cinsiyeti: başındaki tanımlıktan ya da (m.), (f.) notundan */
const genOf=s=>/\(f\.\)/.test(s)||/^(?:une|la) /.test(s)?"f":/\(m\.\)/.test(s)||/^(?:un|le) (?!peu )/.test(s)?"m":"";
/* tanımlık renkli: mavi eril, pembe dişil. İki hâliyle yazılan sıfatta da aynı renkler */
const ADJ2=/^(\S+) \/ (\S+)$/,ADJE=/^(\S+)\(e\)$/;
const frHtml=s=>ADJ2.test(s)?s.replace(ADJ2,(m,a,b)=>"<span class=\"ar-m\">"+esc(a)+"</span> / <span class=\"ar-f\">"+esc(b)+"</span>"):ADJE.test(s)?s.replace(ADJE,(m,a)=>esc(a)+"<span class=\"ar-f\">(e)</span>"):s.split(" / ").map(p=>{const g=genOf(p),m=/^(une?|l[ea]s?) |^l'/.exec(p);return g&&m?"<span class=\"ar-"+g+"\">"+m[0]+"</span>"+esc(p.slice(m[0].length)):esc(p);}).join(" / ");
const genTag=s=>{const d=ADJE.test(s)?"dişili <span class=\"fr\" lang=\"fr\">"+esc(s.replace(ADJE,"$1e"))+"</span>":!DISI[s]?"":DISI[s]==="="?"dişili aynı":DISI[s]==="-"?"yalnızca dişil":"dişili <span class=\"fr\" lang=\"fr\">"+DISI[s]+"</span>";
  if(d)return "<span class=\"gen\"><i class=\"ar-f\">"+d+"</i></span>";if(ADJ2.test(s))return "<span class=\"gen\"><i class=\"ar-m\">eril</i>, <i class=\"ar-f\">dişil</i></span>";const g=[...new Set(s.split(" / ").map(genOf).filter(Boolean))];return g.length?"<span class=\"gen\">"+g.map(x=>"<i class=\"ar-"+x+"\">"+(x==="m"?"eril":"dişil")+"</i>").join(", ")+"</span>":"";};
/* genizden okunan işaretler ilk karşılaşmada kısaca açıklanır */
const okSign=c=>{const x=[...new Set((OKU[c.fr].match(/[õãẽö]\u0303?/g)||[]).filter(z=>z!=="ö"))];return S.cards[c.fr]||!x.length?"":" <small>"+x.join(", ")+": genizden</small>";};
function okLine(c,open){if(S.okn===0||!OKU[c.fr])return null;
  if(S.okn===2&&!open){const b=h("button","okn","Okunuşu göster");b.type="button";b.onclick=()=>{const y=okLine(c,1);b.replaceWith(y);if(KBD)y.focus();};return b;}
  const b=h("button","okn",OKU[c.fr]+okSign(c));b.type="button";b.setAttribute("aria-label","Okunuşu: "+OKU[c.fr]+okSign(c).replace(/<\/?small>/g,"")+". Okunuş kurallarını aç");b.title="Okunuş kuralları";b.onclick=()=>{location.hash="okunus";};return b;}
/* ---- derste ses: örnek cümlenin yanında küçük hoparlör, tablonun altında “Tabloyu dinle” ---- */
const sayTxt=t=>t.replace(/\([^)]*\)/g,"").replace(/[→=+−…/]/g," ").replace(/\s+/g," ").trim();
function lessonSound(c){
  if(!canSpeak)return;
  c.querySelectorAll("em").forEach(e=>{const t=sayTxt(e.textContent);if(t.split(" ").length<3||/[ığşĞŞİ]/.test(t))return;
    const b=h("button","ses");b.type="button";b.setAttribute("aria-label","Dinle: "+t);b.onclick=()=>speak(t);e.after(b);});
  c.querySelectorAll(".tw").forEach(w=>{const l=[...w.querySelectorAll("td.fr")].filter(x=>sayTxt(x.textContent));if(l.length<3)return;
    const b=h("button","say","Tabloyu dinle"),mark=i=>l.forEach((x,j)=>x.classList.toggle("on",j===i));let play=false;b.type="button";
    const end=()=>{play=false;b.textContent="Tabloyu dinle";mark(-1);};b.onclick=()=>{if(play){stopSpeak();end();return;}play=true;b.textContent="Durdur";speakAll(l.map(x=>sayTxt(x.textContent)),end,mark);};w.after(b);});
}
/* telefonda konu anlatımının arasına küçük soru: ilk kısımdan sonra ve en sonda. Sonucu alıştırmalarla aynı yere yazılır */
function lessonTry(c,l){
  if(wide())return;const left=l.ex.filter(x=>S.ex[xk(l,x)]===undefined),pick=[left[0],left[Math.floor(left.length/2)]].filter((x,i,a)=>x&&a.indexOf(x)===i);
  const heads=c.querySelectorAll(".l3"),spot=[heads[1]||null,null];
  pick.forEach((x,i)=>{const d=h("div","dene","<h3>"+(i?"Son bir soru":"Hemen dene")+"</h3>");d.appendChild(qEl(x,ok=>{S.ex[xk(l,x)]=ok?1:0;did("ex");save();}));
    if(i===0&&spot[0])spot[0].before(d);else c.appendChild(d);});
}
