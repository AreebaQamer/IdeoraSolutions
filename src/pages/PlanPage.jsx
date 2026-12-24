import Crumbs from "../components/common/Crumbs";
import CtaBand from "../components/common/CtaBand";
import Reveal from "../components/common/Reveal";
import SectionHead from "../components/common/SectionHead";
import PlanTable from "../components/plans/PlanTable";
import { plans, planRows } from "../data/plans";

export default function PlanPage({ slug, openContact }) {
  const plan = plans.find((p) => p.slug === slug);
  return (
    <main className="aq-page" key={slug}>
      <section className="aq-page-hero aq-page-hero-slim aq-sv-hero">
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: plan.name }]} />
          <div className="aq-plan-orb" aria-hidden="true">{plan.icon}</div>
          <h1>{plan.name}</h1>
          <p className="aq-ph-lead">{plan.text}</p>
          <nav className="aq-sv-jump" aria-label="Plans">
            {plans.map((p) => <a key={p.slug} href={"/plans/" + p.slug} aria-current={p.slug === slug ? "page" : undefined}>{p.name}</a>)}
          </nav>
          <div className="aq-case-actions" style={{ marginTop: 28 }}>
            <button className="aq-btn-grad" type="button" onClick={openContact}>Discuss this plan</button>
            <a className="aq-btn-outline" href="/services#compare">Compare plans</a>
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <SectionHead title="Is this the right fit?" />
          <div className="aq-glance">
            {planRows.map(([label, key]) => (
              <Reveal key={key}><div className="aq-x-card"><small>{label}</small><h3>{plan[key]}</h3></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap aq-gets-grid">
          <div>
            <SectionHead title="What you get" />
            <Reveal><ul className="aq-checklist">{plan.includes.map((x) => <li key={x}>{x}</li>)}</ul></Reveal>
          </div>
          <div>
            <SectionHead title="How it runs" />
            <div className="aq-cs-steps">
              {plan.steps.map(([title, text], i) => (
                <Reveal key={title}>
                  <div className="aq-cs-step"><span>{i + 1}</span><p><b>{title}.</b> {text}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <SectionHead title="Which model fits you?" />
          <PlanTable active={slug} />
        </div>
      </section>

      <CtaBand openContact={openContact} title={"Interested in " + plan.name + "?"} />
    </main>
  );
}
