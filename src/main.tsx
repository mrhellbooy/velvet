import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import ThemeTwo from "./ThemeTwo";
import "./theme-two.css";

function Root() {
  const [theme, setTheme] = useState(() => localStorage.getItem('velvet-design') === '2' ? '2' : '1');
  const switchTheme = () => { const next = theme === '1' ? '2' : '1'; localStorage.setItem('velvet-design', next); setTheme(next); window.scrollTo(0, 0); };
  return <><button className="theme-switch" onClick={switchTheme} aria-label={`Switch to theme ${theme === '1' ? '2' : '1'}`}>VIEW THEME {theme === '1' ? '02' : '01'} ↗</button><div className="theme-swap" key={theme}>{theme === '1' ? <App /> : <ThemeTwo />}</div></>;
}
createRoot(document.getElementById("root")!).render(<StrictMode><Root /></StrictMode>);
