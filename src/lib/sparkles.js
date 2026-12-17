// Partículas doradas muy sutiles. Se pausan fuera de pantalla, con reduced-motion y en móviles reducen cantidad.
export function initSparkles() {
  const c = document.querySelector('.sparkles'); if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const x = c.getContext('2d'); let w, h, ps = [], run = true, raf;
  const size = () => { const r = c.getBoundingClientRect(); const d = Math.min(devicePixelRatio, 2); w = c.width = r.width * d; h = c.height = r.height * d; x.setTransform(d, 0, 0, d, 0, 0); w /= d; h /= d; };
  const n = () => (innerWidth < 700 ? 22 : 46);
  const mk = () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + .4, v: Math.random() * .22 + .06, p: Math.random() * 6.28, s: Math.random() * .02 + .008 });
  const init = () => { size(); ps = Array.from({ length: n() }, mk); };
  const tick = () => { if (!run) return; x.clearRect(0, 0, w, h);
    for (const p of ps) { p.y -= p.v; p.p += p.s; if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
      const a = (Math.sin(p.p) + 1) / 2 * .7 + .1; x.beginPath(); x.fillStyle = `rgba(243,210,139,${a})`; x.shadowColor = 'rgba(243,210,139,.9)'; x.shadowBlur = 8; x.arc(p.x, p.y, p.r, 0, 6.28); x.fill(); }
    raf = requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => { run = e.isIntersecting; if (run) { cancelAnimationFrame(raf); tick(); } }).observe(c);
  addEventListener('resize', init); init(); tick();
}
