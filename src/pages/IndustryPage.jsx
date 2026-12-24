import Crumbs from "../components/common/Crumbs";
import CtaBand from "../components/common/CtaBand";
import Reveal from "../components/common/Reveal";
import SectionHead from "../components/common/SectionHead";
import ProjectCard from "../components/projects/ProjectCard";
import { industriesList } from "../data/industries";
import { siteProjects } from "../data/projects";

export default function IndustryPage({ slug, openContact }) {
  const ind = industriesList.find((x) => x.slug === slug);
  const related = ind.related.map((r) => ({ ...r, project: siteProjects.find((p) => p.slug === r.slug) })).filter((r) => r.project);
  return (
    <main className="aq-page" key={slug}>
      <section className="aq-page-hero aq-page-hero-slim aq-sv-hero" style={{ "--c1": ind.colors[0], "--c2": ind.colors[1] }}>
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: ind.name }]} />
          <h1>{ind.name}</h1>
          <p className="aq-ph-lead">{ind.intro}</p>
          <nav className="aq-sv-jump" aria-label="Industries">
            {industriesList.map((x) => <a key={x.slug} href={"/industries/" + x.slug} aria-current={x.slug === slug ? "page" : undefined}>{x.name}</a>)}
          </nav>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <SectionHead title="What we can build" />
          <div className="aq-offer-grid">
            {ind.build.map(([title, text]) => (
              <Reveal key={title}><div className="aq-offer"><h3>{title}</h3><p>{text}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="aq-section">
          <div className="aq-wrap">
            <SectionHead title="Projects" />
            <div className="aq-web-grid">
              {related.map((r) => (
                <Reveal key={r.slug}>
                  <div className="aq-in-proj"><p>{r.note}</p><ProjectCard project={r.project} /></div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {ind.concepts.length > 0 && (
        <section className="aq-section">
          <div className="aq-wrap">
            <SectionHead title="Project ideas" text="Concepts showing what we could build for you. These are not completed client projects." />
            <div className="aq-offer-grid">
              {ind.concepts.map(([title, text]) => (
                <Reveal key={title}><div className="aq-offer aq-in-concept"><em>Concept</em><h3>{title}</h3><p>{text}</p></div></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand openContact={openContact} title={"Building something in " + ind.name.toLowerCase() + "?"} />
    </main>
  );
}
