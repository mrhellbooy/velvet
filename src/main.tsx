import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import ThemeTwo from "./ThemeTwo";
import "./theme-two.css";

function Root() {
  const [theme, setTheme] = useState(() => localStorage.getItem('velvet-design') === '2' ? '2' : '1');
  const switchTheme = () => { const next = theme === '1' ? '2' : '1'; localStorage.setItem('velvet-design', next); setTheme(next); window.scrollTo(0, 0); };

  /* Intro splash — once per session, skipped under reduced motion */
  const [intro, setIntro] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try { return sessionStorage.getItem('velvet-intro') !== 'done'; } catch { return true; }
  });
  useEffect(() => {
    if (!intro) return;
    const timer = window.setTimeout(() => {
      setIntro(false);
      try { sessionStorage.setItem('velvet-intro', 'done'); } catch { /* private mode */ }
    }, 1950);
    return () => window.clearTimeout(timer);
  }, [intro]);

  /* Magnetic hover on primary CTAs — fine pointers, motion preference respected */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const selector = '.primary-cta,.premium-button,.outline-cta,.t2-gold,.t2-outline';
    const glow = document.getElementById('cursorGlow');
    let active: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      if (glow) glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const target = (e.target as HTMLElement | null)?.closest?.(selector) as HTMLElement | null;
      if (target !== active) { if (active) active.style.transform = ''; active = target; }
      if (!target) return;
      const r = target.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / Math.max(1, r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / Math.max(1, r.height / 2);
      target.style.transform = `translate(${(dx * 5).toFixed(1)}px, ${(dy * 4 - 2).toFixed(1)}px)`;
    };
    const clear = () => { if (active) { active.style.transform = ''; active = null; } if (glow) glow.style.transform = 'translate3d(-9999px,-9999px,0)'; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', clear);
    return () => { window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerleave', clear); clear(); };
  }, []);

  return <>
    <div className="cursor-glow" id="cursorGlow" aria-hidden="true" />
    {intro && <div className="intro-splash" aria-hidden="true"><span className="splash-mark">velvet<span className="splash-dot">.</span></span><span className="splash-line" /></div>}
    <button className="theme-switch" onClick={switchTheme} aria-label={`Switch to theme ${theme === '1' ? '2' : '1'}`}>VIEW THEME {theme === '1' ? '02' : '01'} ↗</button>
    <div className="theme-swap" key={theme}>{theme === '1' ? <App /> : <ThemeTwo />}</div>
  </>;
}

createRoot(document.getElementById("root")!).render(<StrictMode><Root /></StrictMode>);
