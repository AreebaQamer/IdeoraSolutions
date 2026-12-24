import { themeButtons } from "../../data/themeButtons";

export default function ThemeToggle({ className, theme, setTheme }) {
  return (
    <div className={className}>
      {themeButtons.map((b) => (
        <button key={b.id} className={`aq-theme-btn ${theme === b.id ? "aq-active" : ""}`} type="button" aria-label={b.label} onClick={() => setTheme(b.id)}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{b.icon}</svg>
        </button>
      ))}
    </div>
  );
}
