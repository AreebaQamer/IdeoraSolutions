import ThemeToggle from "./ThemeToggle";

export default function MobileMenu({ goHome, theme, setTheme }) {
  return (
    <div className="aq-mobile-menu">
      <a className="aq-mm-link" href="/" onClick={goHome}>Home</a>
      <a className="aq-mm-link" href="/about">About</a>
      <a className="aq-mm-link" href="/services">Services</a>
      <div className="aq-mm-label">Explore</div>
      <a className="aq-mm-link" href="/industries">Industries</a>
      <a className="aq-mm-link" href="/projects">Projects</a>
      <a className="aq-mm-link" href="/#process">Process</a>
      <a className="aq-mm-link" href="/contact">Contact</a>
      <ThemeToggle className="aq-mm-theme" theme={theme} setTheme={setTheme} />
    </div>
  );
}
