import LogoMark from "../brand/LogoMark";
import LogoWord from "../brand/LogoWord";
import ThemeToggle from "./ThemeToggle";
import useMagnetic from "../../hooks/useMagnetic";

export default function Navbar({ route, goHome, theme, setTheme, menuOpen, setMenuOpen, openContact }) {
  const ctaMagnetic = useMagnetic(0.2);

  return (
    <div className="aq-nav-outer">
      <div className="aq-nav-shell">
        <a className="aq-logo" href="/" onClick={goHome}>
          <LogoMark size={42} />
          <LogoWord />
        </a>
        <nav className="aq-nav" aria-label="Main">
          <div className="aq-nav-links">
            <a href="/" onClick={goHome} aria-current={route.name === "home" ? "page" : undefined}>Home</a>
            <a href="/about">About</a>
            <a href="/services" aria-current={route.name === "services" || route.name === "plan" ? "page" : undefined}>Services</a>
            <a href="/industries" aria-current={route.name === "industries" || route.name === "industry" ? "page" : undefined}>Industries</a>
            <a href="/projects">Projects</a>
            <a href="/#process">Process</a>
            <a href="/contact">Contact</a>
          </div>
        </nav>
        <div className="aq-nav-right">
          <ThemeToggle className="aq-theme-toggle" theme={theme} setTheme={setTheme} />
          <button ref={ctaMagnetic.ref} className={`aq-nav-cta ${ctaMagnetic.className}`} type="button" onClick={openContact} onMouseMove={ctaMagnetic.onMouseMove} onMouseLeave={ctaMagnetic.onMouseLeave}>
            Get a quote
          </button>
          <button className="aq-burger" type="button" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
