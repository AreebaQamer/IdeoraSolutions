import Crumbs from "../components/common/Crumbs";
import CtaBand from "../components/common/CtaBand";
import Reveal from "../components/common/Reveal";
import SectionHead from "../components/common/SectionHead";
import SkillsMarquee from "../components/common/SkillsMarquee";
import PlanCards from "../components/plans/PlanCards";
import PlanTable from "../components/plans/PlanTable";
import useSpotlight from "../hooks/useSpotlight";
import { serviceSections } from "../data/servicesOverview";

function OverviewCard({ service }) {
  const spotlight = useSpotlight();
  return (
    <article id={service.id} className={"aq-sv-card " + spotlight.className} onMouseMove={spotlight.onMouseMove}>
     <span className="aq-ring" aria-hidden="true" />
      <div className="aq-sv-head">
        <span className="aq-sv-icon" aria-hidden="true">{service.icon}</span>
        <h3>{service.title}</h3>
        <a className="aq-sv-arrow" href={"/services/" + service.id} aria-label={"Learn more about " + service.title}>→</a>
      </div>
      <p className="aq-sv-text">{service.text}</p>
      <ul className="aq-sv-list">
        {service.items.map((x) => (
          <li key={x.name}><h4>{x.name}</h4></li>
        ))}
      </ul>
    </article>
  );
}

// ===== ALL SERVICES PAGE =====
export default function ServicePage({ openContact }) {
  return (
    <main className="aq-page">
      <section className="aq-page-hero aq-page-hero-slim aq-sv-hero">
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
          <h1>AI, engineering and design under <span className="aq-grad-text">one roof</span></h1>
          <p className="aq-ph-lead">Everything we offer on one page. Pick an area to jump to it.</p>
          <nav className="aq-sv-jump" aria-label="Service sections">
            {serviceSections.map((s) => <a key={s.id} href={"/services#" + s.id}>{s.nav}</a>)}
            <a href="/services#engage">How we engage</a>
          </nav>
        </div>
      </section>

      <SkillsMarquee />

      {serviceSections.map((section) => (
        <section className="aq-section" id={section.id} key={section.id}>
          <div className="aq-wrap">
            <SectionHead title={section.title} text={section.intro} />
            <div className={"aq-sv-grid" + (section.services.length === 1 ? " one" : "") + (section.services.length === 3 ? " three" : "")}>
              {section.services.map((s) => <Reveal key={s.id}><OverviewCard service={s} /></Reveal>)}
            </div>
          </div>
        </section>
      ))}

      <section className="aq-section" id="engage">
        <div className="aq-wrap">
          <SectionHead title="How we engage" text="Three ways to work with us. Open a plan to see how it runs." />
          <PlanCards />
        </div>
      </section>

      <section className="aq-section" id="compare">
        <div className="aq-wrap">
          <SectionHead title="Which model fits you?" text="Compare the three side by side." />
          <PlanTable />
        </div>
      </section>

      <CtaBand openContact={openContact} title="Not sure which service you need?" />
    </main>
  );
}
