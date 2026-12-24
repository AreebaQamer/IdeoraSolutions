import IndustryCards from "../industries/IndustryCards";
import Reveal from "../common/Reveal";
import SectionHead from "../common/SectionHead";
import { techStack } from "../../data/skills";

export default function HomeStack() {
  return (
    <>
      <section className="aq-section">
        <div className="aq-wrap">
          <Reveal>
            <div className="aq-ia-head">
              <h2>Technology, tuned to <span className="aq-grad-text">your world</span></h2>
              <p>Websites, apps and AI shaped around the way your industry works.</p>
            </div>
          </Reveal>
          <IndustryCards />
        </div>
      </section>

      <section className="aq-section" id="stack">
        <div className="aq-wrap">
          <SectionHead label="Our stack" title="Built on proven technology." text="We pick what fits your project. These are the tools we reach for most." />
         <div className="aq-stk-grid">
  {techStack.map((g) => (
    <div key={g.title} className={"aq-stk " + g.size}>
      <div className="aq-stk-head">
        <span className="aq-skill-icon" aria-hidden="true">{g.icon}</span>
        <h3>{g.title}</h3>
        <small>{g.items.length} tools</small>
      </div>
      <div className="aq-skill-list">
        {g.items.map((t) => <span className="aq-skill-tag" key={t}>{t}</span>)}
      </div>
    </div>
  ))}
</div>
        </div>
      </section>
    </>
  );
}
