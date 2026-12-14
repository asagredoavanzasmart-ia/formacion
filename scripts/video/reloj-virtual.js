// Reloj virtual para grabar la clase cuadro a cuadro (se inyecta antes de cargar la página).
// Mientras está activo, performance.now, Date.now, setTimeout/setInterval y requestAnimationFrame avanzan solo
// cuando el grabador llama a __V.avanzar(ms); las animaciones CSS y Web Animations (también las de Motion) se
// congelan y se posicionan en el tiempo virtual. Así cada cuadro sale exacto, sin importar lo que tarde la captura.
(() => {
  const RT = {
    setTimeout: window.setTimeout.bind(window), clearTimeout: window.clearTimeout.bind(window),
    setInterval: window.setInterval.bind(window), clearInterval: window.clearInterval.bind(window),
    raf: window.requestAnimationFrame.bind(window), caf: window.cancelAnimationFrame.bind(window),
    pnow: performance.now.bind(performance), dnow: Date.now.bind(Date),
  };
  const V = { activo: false, t: 0, base: 0, timers: new Map(), rafs: new Map(), id: 5e6, anims: new WeakMap() };
  window.__RT = RT;
  window.__V = V;

  performance.now = () => (V.activo ? V.t : RT.pnow());
  Date.now = () => (V.activo ? Math.round(V.base + V.t) : RT.dnow());

  const programar = (fn, ms, a, cada) => { const id = ++V.id; V.timers.set(id, { at: V.t + Math.max(0, +ms || 0), fn, a, cada }); return id; };
  window.setTimeout = (fn, ms, ...a) => (V.activo ? programar(fn, ms, a, null) : RT.setTimeout(fn, ms, ...a));
  window.setInterval = (fn, ms, ...a) => (V.activo ? programar(fn, ms, a, Math.max(4, +ms || 0)) : RT.setInterval(fn, ms, ...a));
  window.clearTimeout = (id) => { if (V.timers.has(id)) V.timers.delete(id); else RT.clearTimeout(id); };
  window.clearInterval = (id) => { if (V.timers.has(id)) V.timers.delete(id); else RT.clearInterval(id); };
  window.requestAnimationFrame = (fn) => { if (!V.activo) return RT.raf(fn); const id = ++V.id; V.rafs.set(id, fn); return id; };
  window.cancelAnimationFrame = (id) => { if (V.rafs.has(id)) V.rafs.delete(id); else RT.caf(id); };

  V.iniciar = () => { V.t = RT.pnow(); V.base = RT.dnow() - V.t; V.activo = true; };

  // Posiciona cada animación CSS o Web Animation en el tiempo virtual (desde que se vio por primera vez).
  V.animaciones = () => {
    for (const an of document.getAnimations()) {
      let s = V.anims.get(an);
      if (s == null) { s = V.t - (an.currentTime || 0); V.anims.set(an, s); }
      const ct = Math.max(0, V.t - s);
      let fin = Infinity;
      try { fin = an.effect ? an.effect.getComputedTiming().endTime : Infinity; } catch { /* sin efecto */ }
      try {
        if (Number.isFinite(fin) && ct >= fin) an.finish();
        else { if (an.playState !== 'paused') an.pause(); an.currentTime = ct; }
      } catch { /* animación ya cancelada */ }
    }
  };

  V.avanzar = (ms) => {
    const fin = V.t + ms;
    for (let guarda = 0; guarda < 5000; guarda++) {
      let sig = null;
      for (const [id, x] of V.timers) if (x.at <= fin && (!sig || x.at < sig[1].at)) sig = [id, x];
      if (!sig) break;
      const [id, x] = sig;
      V.t = Math.max(V.t, x.at);
      if (x.cada != null) x.at = V.t + x.cada; else V.timers.delete(id);
      try { if (typeof x.fn === 'function') x.fn(...(x.a || [])); } catch (e) { console.error(e); }
    }
    V.t = fin;
    const cbs = [...V.rafs.values()];
    V.rafs.clear();
    for (const f of cbs) { try { f(V.t); } catch (e) { console.error(e); } }
    V.animaciones();
  };

  // Espera a que React y el navegador procesen lo pendiente (ticks reales, no virtuales).
  V.respirar = (n = 2) => new Promise((r) => { let k = 0; const ch = new MessageChannel(); ch.port1.onmessage = () => (++k >= n ? r() : ch.port2.postMessage(0)); ch.port2.postMessage(0); });
})();
