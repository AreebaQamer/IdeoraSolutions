import Reveal from "../common/Reveal";
import SectionHead from "../common/SectionHead";
import NumbersLoop from "./NumbersLoop";
import ProcessTimeline from "./ProcessTimeline";
import { whyUs } from "../../data/home";
import { engageModels } from "../../data/process";

export default function HomeProcess() {
  return (
    <>
<NumbersLoop />

<section className="aq-section" id="process">
  <div className="aq-wrap">
    <SectionHead label="How we work" title="A process built for momentum." text="Clear steps and weekly progress, from the first conversation to launch and beyond." />
  </div>
</section>
      <ProcessTimeline />

      <section className="aq-section">
        <div className="aq-wrap">
          <SectionHead label="How we engage" title="Work with us, your way." text="Pick the option that fits where you are today." />
          <div className="aq-x-grid three">
            {engageModels.map((m, i) => (
              <Reveal key={m.title}>
                <div className={"aq-x-card" + (i === 0 ? " aq-x-hot" : "")}>
                  <small>{m.tag}</small>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <a href="/contact">Get started →</a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <SectionHead label="Why us" title="Depth in AI. Care in delivery." />
          <div className="aq-x-grid four">
            {whyUs.map((w) => (
              <Reveal key={w.title}>
                <div className="aq-x-card"><h3>{w.title}</h3><p>{w.text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
