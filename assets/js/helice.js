/* Learn · hélice 3D del inicio
   Dos hebras de puntos que giran en 3D, unidas por peldaños, en rojo neón y naranja.
   Una hebra lleva letras y la otra bits: la idea de que la IA aprende de texto convertido en números.
   Se dibuja en un <canvas>, se pausa cuando no está en pantalla y queda quieta si el sistema pide menos movimiento. */
(function () {
  "use strict";
  const LETRAS = "INTELIGENCIAARTIFICIAL";
  const quieto = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function iniciar(canvas) {
    if (!canvas || canvas.dataset.helice) return;
    const ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return;
    canvas.dataset.helice = "1";
    let ancho = 0, alto = 0, dpr = 1, t = 0, raf = 0, visible = true, ultimo = 0;

    function medir() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      ancho = Math.max(200, r.width); alto = Math.max(80, r.height);
      canvas.width = Math.round(ancho * dpr); canvas.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function colores() {
      const cs = getComputedStyle(document.documentElement);
      const claro = document.documentElement.dataset.tema === "claro";
      return {
        a: cs.getPropertyValue("--accent").trim() || "#ff2d55",
        b: cs.getPropertyValue("--accent-2").trim() || "#ff7a45",
        peldano: claro ? "20,22,29" : "232,234,240",
        letra: claro ? "#ffffff" : "#0b0c12",
        claro,
      };
    }

    function dibujar() {
      const c = colores();
      ctx.clearRect(0, 0, ancho, alto);
      const n = Math.max(16, Math.min(34, Math.round(ancho / 26)));
      const margen = 18, dx = (ancho - 2 * margen) / (n - 1);
      const cy = alto / 2, amp = alto * 0.32, base = Math.max(4.5, Math.min(8, alto / 17));
      const puntos = [];
      for (let i = 0; i < n; i++) {
        const ang = i * 0.48 + t;
        const x = margen + i * dx;
        // la hélice se inclina un poco para dar profundidad
        for (const h of [0, 1]) {
          const a = ang + h * Math.PI;
          const z = Math.cos(a);
          puntos.push({ i, h, x: x + z * 3, y: cy + Math.sin(a) * amp, z });
        }
      }
      // peldaños: primero, para que queden detrás de los puntos
      for (let i = 0; i < n; i++) {
        const p = puntos[2 * i], q = puntos[2 * i + 1];
        const g = ctx.createLinearGradient(p.x, p.y, q.x, q.y);
        g.addColorStop(0, `rgba(${c.peldano},${0.08 + 0.22 * (p.z + 1) / 2})`);
        g.addColorStop(1, `rgba(${c.peldano},${0.08 + 0.22 * (q.z + 1) / 2})`);
        ctx.strokeStyle = g; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
      // las dos hebras como líneas suaves
      for (const h of [0, 1]) {
        ctx.beginPath();
        puntos.filter((p) => p.h === h).forEach((p, k) => (k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.strokeStyle = h ? c.b : c.a; ctx.globalAlpha = 0.28; ctx.lineWidth = 1.4; ctx.stroke(); ctx.globalAlpha = 1;
      }
      // puntos de atrás hacia adelante
      puntos.sort((p, q) => p.z - q.z);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (const p of puntos) {
        const f = (p.z + 1) / 2; // 0 atrás, 1 adelante
        const r = base * (0.55 + 0.6 * f);
        const col = p.h ? c.b : c.a;
        ctx.globalAlpha = 0.35 + 0.65 * f;
        if (f > 0.55) { ctx.shadowColor = col; ctx.shadowBlur = c.claro ? 6 : 14 * f; }
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
        if (f > 0.72 && r > 6.5) {
          ctx.fillStyle = c.letra; ctx.globalAlpha = 0.9;
          ctx.font = `700 ${Math.round(r * 1.05)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
          ctx.fillText(p.h ? String((p.i * 7 + 3) % 2) : LETRAS[p.i % LETRAS.length], p.x, p.y + 0.5);
        }
        ctx.globalAlpha = 1;
      }
    }

    function cuadro(ahora) {
      raf = 0;
      if (!visible || document.hidden) return;
      if (ahora - ultimo > 30) { t += 0.014 * Math.min(3, (ahora - ultimo) / 16.7 || 1); ultimo = ahora; dibujar(); }
      raf = requestAnimationFrame(cuadro);
    }
    const arrancar = () => { if (!raf && !quieto() && visible && !document.hidden && canvas.isConnected) { ultimo = performance.now(); raf = requestAnimationFrame(cuadro); } };

    medir(); dibujar();
    if ("ResizeObserver" in window) new ResizeObserver(() => { medir(); dibujar(); }).observe(canvas);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) arrancar(); }).observe(canvas);
    }
    document.addEventListener("visibilitychange", arrancar);
    window.addEventListener("learn:tema", () => { if (canvas.isConnected) dibujar(); });
    arrancar();
  }

  window.LearnHelice = { iniciar };
})();
