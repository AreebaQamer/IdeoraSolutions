import { useState } from "react";
import Crumbs from "../components/common/Crumbs";
import CtaBand from "../components/common/CtaBand";
import Reveal from "../components/common/Reveal";
import ProjectCard from "../components/projects/ProjectCard";
import { siteProjects, projectCategories } from "../data/projects";

// ===== PROJECTS INDEX =====
export default function ProjectsPage({ openContact }) {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? siteProjects : siteProjects.filter((p) => p.category === cat);
  return (
    <main className="aq-page">
      <section className="aq-page-hero aq-page-hero-slim">
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Projects" }]} />
          <div className="aq-eyebrow"><span className="dot" />Our work</div>
          <h1>Projects we have designed and built.</h1>
          <p className="aq-ph-lead">Seven live products across consulting, wellness, e-commerce, hospitality, automotive and AI. Open a case study for the story, or visit the live site.</p>
          <div className="aq-filter" role="tablist" aria-label="Filter projects">
            {projectCategories.map((c) => (
              <button key={c} type="button" role="tab" aria-selected={cat === c} className={"aq-filter-btn " + (cat === c ? "aq-on" : "")} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-section aq-section-flush">
        <div className="aq-wrap">
          <div className="aq-web-grid">
            {list.map((p) => <Reveal key={p.slug}><ProjectCard project={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <CtaBand openContact={openContact} title="Want a site like one of these?" />
    </main>
  );
}
