import Reveal from "../common/Reveal";

export default function AboutBlock({ label, title, children }) {
  return (
    <section className="aq-section">
      <div className="aq-wrap">
        <Reveal>
          <div className="aq-section-label">{label}</div>
          <h2 className="aq-section-title">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
