import Reveal from "./Reveal";

export default function CtaBand({ openContact, title, text }) {
  return (
    <section className="aq-section aq-cta-section">
      <div className="aq-wrap">
        <Reveal>
          <div className="aq-cta-band">
            <div>
              <h2>{title || "Have a project in mind?"}</h2>
              <p>{text || "Tell us what you are building. You get a clear scope, a fixed quote and a reply within 24 hours."}</p>
            </div>
            <div className="aq-cta-actions">
              <button className="aq-btn-grad" type="button" onClick={openContact}>Get a free quote </button>
              <a className="aq-btn-outline" href="/projects">See our projects</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
