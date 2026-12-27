// Learn · cintas de puntos sobre un nudo toroidal, proyectadas con profundidad.
(function () {
  "use strict";
  let limpiar;
  function iniciar(canvas) {
    limpiar?.();
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    const movimiento = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true, raf = 0, ultimo = 0, fase = 0, lado = 0;
    const tau = Math.PI * 2;
    // Composiciones a escala independiente de la densidad de píxeles.
    function ilustrar(estilo,claro){
      const c=ctx,t=fase;
      c.save();c.scale(lado/400,lado/400);c.translate(200,200);
      const neon=claro?'#00512e':'#71ffad',mid=claro?'#057348':'#14ec76';
      c.font='bold 12px monospace';c.textAlign='center';
      const glyphs="10ヲアイウエオカキクケコサシスセソタナニホミルレ";
      for(let i=0;i<31;i++)for(let j=0;j<28;j++){
        const x=i*12-180,y=j*13-173,d=(Math.floor(t*(4+i%7))+i*17-j+56)%28;
        c.globalAlpha=(.09+.83*Math.exp(-d/6))*(1-(Math.abs(y)/191)**4)*(Math.hypot(x,y)<126?.31:1);
        c.fillStyle=d?mid:neon;c.fillText(glyphs[(i*41+j*17+Math.floor(t*1.7))%glyphs.length],x,y);
      }
      const angle=.42*Math.sin(t*.56),co=Math.cos(angle),si=Math.sin(angle);
      // Una red de puntos en dos hemisferios, con proyección y profundidad.
      for(const side of [-1,1]){
        let prev=[];
        for(let j=0;j<=19;j++){
          const v=j*Math.PI/19,row=[];
          for(let i=0;i<=26;i++){
            const u=i*tau/26,s=Math.sin(v),r=1+.075*Math.sin(5*u+7*v)*Math.cos(8*v);
            const x=side*(55+49*s*Math.cos(u)*r),y=94*Math.cos(v)*r,z=121*s*Math.sin(u)*r;
            const q=z*co-x*si,scale=360/(400-q);
            const X=(x*co+z*si)*scale,Y=(y-.25*q)*scale;
            row.push([X,Y]);c.globalAlpha=.26+.62*(q+150)/300;c.strokeStyle=mid;c.lineWidth=.72;
            for(const p of [row[i-1],prev[i],(i+j)%3===0?prev[i-1]:null])if(p){
              c.beginPath();c.moveTo(...p);c.lineTo(X,Y);c.stroke()
            }
            c.fillStyle=neon;c.beginPath();c.arc(X,Y,scale*((i+j)%6?1:2.5),0,tau);c.fill()
          }
          prev=row
        }
      }
      c.globalAlpha=.85;c.strokeStyle=neon;c.lineWidth=1.8;
      for(const a of [-1,1])for(const b of [-1,1]){
        c.beginPath();c.moveTo(a*161,b*141);c.lineTo(a*161,b*161);c.lineTo(a*141,b*161);c.stroke()
      }
      c.globalAlpha=.5;c.fillStyle=mid;c.fillRect(-157,Math.sin(t*.9)*130,314,1);c.restore()
    }
    function pintar() {
      const claro = document.documentElement.dataset.tema === "claro";
      ctx.clearRect(0, 0, lado, lado);
      if(document.documentElement.dataset.estilo) return ilustrar(document.documentElement.dataset.estilo,claro);
      const giro = fase * .18, c = Math.cos(giro), s = Math.sin(giro);
      const escala = lado * .163;
      for (let i = 0; i < 210; i++) {
        const u = tau * i / 210 + fase * .035;
        const a = 2*u, b = 3*u + fase * .22;
        const ca = Math.cos(a), sa = Math.sin(a);
        for (let j = 0; j < 22; j++) {
          const v = tau*j/22 + 4*u - fase*.4;
          const r = 1.65 + .77*Math.cos(b) + .39*Math.cos(v);
          const x = r*ca, y = r*sa, z = .94*Math.sin(b) + .39*Math.sin(v);
          const h = .78*y - .626*z, profundidad = (.626*y + .78*z + 2.8)/5.6;
          const radio = escala*(.011+.016*profundidad);
          ctx.fillStyle = 'hsla('+ (340+39*j/22) + ',96%,' + ((claro?34:49)+26*profundidad) + '%, '+(.31+.68*profundidad)+')';
          ctx.beginPath();
          ctx.arc(lado/2+escala*(x*c-h*s), lado/2+escala*(x*s+h*c), radio, 0, tau);
          ctx.fill();
        }
      }
    }
    function cuadro(t) {
      if (!canvas.isConnected) return limpiar();
      if (t-ultimo >= 40) {
        fase += Math.min(70,t-ultimo)/1000;
        ultimo=t;
        pintar();
      }
      raf=requestAnimationFrame(cuadro);
    }
    function actualizar() {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden && !movimiento.matches) raf=requestAnimationFrame(cuadro);
    }
    const tam = new ResizeObserver(() => {
      lado=canvas.clientWidth;
      const ratio=Math.min(devicePixelRatio,2);
      canvas.width=canvas.height=Math.round(lado*ratio);
      ctx.setTransform(ratio,0,0,ratio,0,0);
      pintar();
    });
    const vista=new IntersectionObserver(([e]) => { visible=e.isIntersecting; actualizar(); });
    tam.observe(canvas); vista.observe(canvas);
    movimiento.addEventListener("change", actualizar);
    document.addEventListener("visibilitychange", actualizar);
    window.addEventListener("learn:tema", pintar);
    limpiar=() => {
      cancelAnimationFrame(raf);
      tam.disconnect(); vista.disconnect();
      movimiento.removeEventListener("change", actualizar);
      document.removeEventListener("visibilitychange", actualizar);
      window.removeEventListener("learn:tema", pintar);
      limpiar=null;
    };
  }
  window.LearnHelice={ iniciar, detener:()=>limpiar?.() };
})();
