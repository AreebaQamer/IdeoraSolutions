import Crumbs from "../components/common/Crumbs";
import CtaBand from "../components/common/CtaBand";
import Reveal from "../components/common/Reveal";
import CaseHead from "../components/projects/CaseHead";
import SiteShot from "../components/projects/SiteShot";
import { siteProjects, stepTitles } from "../data/projects";
import { servicePages } from "../data/services";

export default function ProjectPage({ slug, openContact }) {
  const idx = siteProjects.findIndex((p) => p.slug === slug);
  const p = siteProjects[idx];
  const next = siteProjects[(idx + 1) % siteProjects.length];
  const used = servicePages.filter((s) => p.services.includes(s.slug));
  const titles = stepTitles[p.slug] || [];
  return (
    <main className="aq-page aq-case" style={{ "--c1": p.c1, "--c2": p.c2 }}>
      <header className="aq-case-hero">
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "All work", href: "/projects" }, { label: p.name }]} />
          <div className="aq-eyebrow"><span className="dot" />{p.category}{p.featured ? " · Featured" : ""}</div>
          <h1>{p.name}</h1>
          <p>{p.tagline}</p>
          <div className="aq-case-actions">
            <a className="aq-btn-grad" href={p.url} target="_blank" rel="noopener noreferrer">Visit live site ↗</a>
            <button className="aq-btn-outline" type="button" onClick={openContact}>Build something like this</button>
          </div>
          <div className="aq-case-frame"><SiteShot project={p} tall /></div>
        </div>
      </header>

      <section className="aq-section aq-section-flush">
        <div className="aq-wrap aq-case-overview">
          <div>
            <CaseHead label="Overview" title={"About " + p.name} />
            <Reveal><p className="aq-cs-para">{p.brief}</p></Reveal>
            <ul className="aq-checklist aq-case-goals">
              {p.goals.map((g) => <li key={g}>{g}</li>)}
            </ul>
          </div>
          <aside className="aq-case-facts">
            <div><small>Industry</small><b>{p.industry}</b></div>
            <div><small>Services</small>{used.map((s) => <a key={s.slug} href={"/services/" + s.slug}>{s.short} →</a>)}</div>
            <div><small>Tech stack</small><div className="aq-skill-list">{p.stack.map((t) => <span className="aq-skill-tag" key={t}>{t}</span>)}</div></div>
          </aside>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap aq-case-narrow">
          <CaseHead label="The challenge" title="The problem we set out to solve" />
          <Reveal><p className="aq-case-lead">{p.challenge}</p></Reveal>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <CaseHead label="Our approach" title="How we built it" />
          <div className="aq-case-steps">
            {p.approach.map((a, i) => (
              <Reveal key={a}>
                <div className="aq-case-step">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{titles[i]}</h3>
                  <p>{a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <CaseHead label="What it does" title="Key capabilities" />
          <div className="aq-offer-grid">
            {p.features.map((f) => (
              <Reveal key={f.title}>
                <div className="aq-offer aq-case-cap">
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <CaseHead label="The results" title="What the project delivered" />
          <div className="aq-case-results">
            {p.results.map((r) => (
              <Reveal key={r}><div className="aq-case-result"><span aria-hidden="true">✓</span>{r}</div></Reveal>
            ))}
          </div>
          <Reveal><p className="aq-case-lead aq-case-outcome">{p.outcome}</p></Reveal>
          <a className="aq-case-next" href={"/projects/" + next.slug}>
            <span><small>Next project</small><b>{next.name}</b></span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <CtaBand openContact={openContact} title="Have a project in mind?" />
    </main>
  );
}
