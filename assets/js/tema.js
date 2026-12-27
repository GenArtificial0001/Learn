/* Learn · modo oscuro y modo claro
   El botón del sol y la luna, arriba a la derecha, cambia el modo y lo recuerda en este dispositivo.
   El modo se aplica antes de dibujar la página con un script corto en el <head> de index.html.
   Los diagramas y el código quedan siempre oscuros, como en un editor. */
(function () {
  "use strict";
  const LS = "learn.tema";
  const html = document.documentElement;
  const SOL = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const LUNA = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  const actual = () => (html.dataset.tema === "claro" ? "claro" : "oscuro");

  function pintarBoton() {
    const b = document.getElementById("btn-tema");
    if (!b) return;
    const claro = actual() === "claro";
    b.innerHTML = claro ? LUNA : SOL;
    b.setAttribute("aria-label", claro ? "Pasar a modo oscuro" : "Pasar a modo claro");
    b.title = claro ? "Modo oscuro" : "Modo claro";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = claro ? "#f4f5f9" : "#050507";
  }

  function poner(tema) {
    if (tema === "claro") html.dataset.tema = "claro"; else delete html.dataset.tema;
    try { localStorage.setItem(LS, tema); } catch (e) { /* sin almacenamiento */ }
    pintarBoton();
    window.dispatchEvent(new CustomEvent("learn:tema", { detail: { tema } }));
  }

  const b = document.getElementById("btn-tema");
  if (b) b.addEventListener("click", () => poner(actual() === "claro" ? "oscuro" : "claro"));
  pintarBoton();

  window.LearnTema = { actual, poner };
})();

// El diseño y la luminosidad se recuerdan por separado.
(() => {
  const root=document.documentElement, boton=document.querySelector("#btn-estilo"),
    proy=document.querySelector("#btn-proyectar"), aviso=document.querySelector("#estilo-aviso");
  const nombres={original:"Original",matrix:"Matrix"};
  const lista=Object.keys(nombres);
  const actual=()=>root.dataset.estilo||"original";
  const siguiente=()=>lista[(lista.indexOf(actual())+1)%lista.length];
  let timer, propia=false;
  function mostrar(texto){
    clearTimeout(timer);
    aviso.textContent=texto;
    timer=setTimeout(()=>aviso.textContent="",2100);
  }
  function actualizar(){
    boton.title="Diseño "+nombres[actual()]+". Cambiar a "+nombres[siguiente()];
    boton.setAttribute("aria-label",boton.title);
    document.querySelector('meta[name="theme-color"]').content=getComputedStyle(root).getPropertyValue("--bg").trim();
  }
  function proyectar(si){
    root.classList.toggle("proyeccion",si);
    proy.setAttribute("aria-pressed",String(si));
    proy.title=si?"Salir de proyección":"Proyectar en pantalla grande";
    proy.setAttribute("aria-label",proy.title);
    proy.querySelector("span").textContent=si?"Salir":"Proyectar";
    if(!si && propia && document.fullscreenElement) document.exitFullscreen().catch(()=>{});
    propia=false;
    if(si && !document.fullscreenElement && root.requestFullscreen){
      propia=true;
      root.requestFullscreen().catch(()=>{propia=false});
    }
  }
  proy.onclick=()=>proyectar(!root.classList.contains("proyeccion"));
  document.addEventListener("fullscreenchange",()=>{if(propia&&!document.fullscreenElement)proyectar(false)});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&root.classList.contains("proyeccion"))proyectar(false)});
  boton.onclick=()=>{
    const id=siguiente();
    if(id==="original")delete root.dataset.estilo;else root.dataset.estilo=id;
    try{localStorage.setItem("learn.estilo",id)}catch{}
    mostrar((lista.indexOf(id)+1)+" / 2  ·  "+nombres[id]);
    window.dispatchEvent(new CustomEvent("learn:tema",{detail:{tema:LearnTema.actual(),estilo:id}}));
  };
  window.addEventListener("learn:tema",actualizar);
  actualizar();proyectar(false);
})();
