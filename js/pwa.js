/* Buvard · çevrimdışı kayıt ve güncelleme şeridi (file:// üzerinde hiçbir şey yapmaz) */
(function(){
  if(!("serviceWorker" in navigator)||!/^https?:$/.test(location.protocol))return;
  let asked=false;
  function offer(w){
    if(document.querySelector(".upd"))return;
    const d=document.createElement("div");d.className="upd";d.setAttribute("role","status");
    d.innerHTML='<span>Yeni sürüm hazır</span><button class="btn" type="button">Yenile</button>';
    d.lastChild.onclick=()=>{asked=true;w.postMessage("SKIP_WAITING");};
    document.body.appendChild(d);
  }
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(asked)location.reload();});
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js").then(r=>{
      if(r.waiting&&navigator.serviceWorker.controller)offer(r.waiting);
      r.addEventListener("updatefound",()=>{const w=r.installing;if(!w)return;
        w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)offer(w);});});
      setInterval(()=>{r.update().catch(()=>{});},36e5);
    }).catch(()=>{});
  });
})();
