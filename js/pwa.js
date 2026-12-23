/* Buvard · çevrimdışı kayıt ve güncelleme şeridi (file:// üzerinde hiçbir şey yapmaz) */
(function(){
  if(!("serviceWorker" in navigator)||!/^https?:$/.test(location.protocol))return;
  let asked=false,failed=false,touched=false;
  ["pointerdown","keydown","wheel","touchstart"].forEach(k=>window.addEventListener(k,()=>{touched=true;},{capture:true,passive:true}));
  /* tarayıcı destekliyorsa Ayarlar'da "Ana ekrana ekle" düğmesi çıkar */
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();window.buvardInstall=()=>{window.buvardInstall=null;e.prompt();return e.userChoice;};});
  /* ilerleme yer açmak için silinmesin diye kalıcı saklama iste */
  if(navigator.storage&&navigator.storage.persist)try{if(localStorage.getItem("buvard-v1"))navigator.storage.persist().catch(()=>{});}catch(e){}
  function offer(w){
    if(document.querySelector(".upd"))return;
    /* sayfa yeni açıldı ve kimse dokunmadıysa sormadan güncelle; çalışmaya başlandıysa şerit bekler */
    if(w&&!touched&&performance.now()<15000&&document.visibilityState==="visible"){asked=true;w.postMessage("SKIP_WAITING");return;}
    const d=document.createElement("div");d.className="upd";d.setAttribute("role","status");
    d.innerHTML='<span>Yeni sürüm hazır</span><button class="btn" type="button">Yenile</button>';
    /* yeni sürüm bu arada başka sekmeden açıldıysa beklenecek bir şey yok, sayfa hemen yenilenir */
    d.lastChild.onclick=()=>{asked=true;if(w&&w.state==="installed")w.postMessage("SKIP_WAITING");else location.reload();};
    document.body.appendChild(d);
  }
  /* sürüm başka sekmede yenilendiyse bu sekme eski kodla kalmasın */
  const had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(asked)return location.reload();if(!had||document.querySelector(".upd"))return;
    offer(null);});
  /* Ayarlar: internetsiz kullanıma hazır mı? Dosyalar gerçekten önbellekte mi diye bakılır */
  window.buvardOffline=el=>{
    const say=(t,b)=>{el.textContent=t;if(b){const x=document.createElement("button");x.type="button";x.className="back";x.textContent="Yeniden dene";x.onclick=()=>{el.textContent="İndiriliyor…";fill(el);};el.append(" ",x);}};
    const ask=(m,f)=>navigator.serviceWorker.getRegistration().then(r=>{const w=r&&r.active;if(!w)return f(null);const c=new MessageChannel(),t=setTimeout(()=>f(null),8000);c.port1.onmessage=e=>{clearTimeout(t);f(e.data);};w.postMessage(m,[c.port2]);}).catch(()=>f(null));
    const show=d=>{if(!d)say(failed?"Çevrimdışı kullanım için gereken dosyalar indirilemedi. Bağlantını kontrol et.":"Çevrimdışı kullanım hazırlanıyor.",true);else if(d.n<d.m)say("Çevrimdışı kullanım için "+(d.m-d.n)+" dosya eksik.",true);else say("Çevrimdışı kullanıma hazır.");};
    const fill=()=>ask("TAMAMLA",d=>{if(d)return show(d);navigator.serviceWorker.register("sw.js").then(()=>setTimeout(()=>ask("HAZIR",show),3000)).catch(()=>{failed=true;show(null);});});
    ask("HAZIR",show);};
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js").then(r=>{
      if(r.waiting&&navigator.serviceWorker.controller)offer(r.waiting);
      r.addEventListener("updatefound",()=>{const w=r.installing;if(!w)return;
        w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)offer(w);});});
      setInterval(()=>{r.update().catch(()=>{});},36e5);
    }).catch(()=>{failed=true;});
  });
})();
