import Reveal from "../common/Reveal";
import { aboutPurpose } from "../../data/about";
import { purposeArt } from "../../data/illustrations";

export default function PurposeSection() {
  return (
    <section className="aq-section">
      <div className="aq-wrap" style={{ display: "grid", gap: 28 }}>
        {aboutPurpose.map((m, i) => (
          <Reveal key={m.label}>
            <div className="aq-ia-card" style={{ display: "flex", flexWrap: "wrap", flexDirection: i % 2 ? "row-reverse" : "row", alignItems: "center", gap: 40, padding: 32, borderRadius: 24, background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="aq-ia-art" style={{ flex: "1 1 280px", margin: 0 }}>
                <svg viewBox="0 0 320 172" aria-hidden="true">{purposeArt[i]}</svg>
              </div>
              <div style={{ flex: "1.3 1 300px" }}>
                <div className="aq-section-label">{m.label}</div>
                <h2 className="aq-section-title" style={{ marginBottom: 16 }}>{m.title}</h2>
                <p className="aq-case-lead">{m.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
