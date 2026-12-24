import Reveal from "../common/Reveal";
import { ArrowIcon } from "../icons";
import ProjectCard from "../projects/ProjectCard";
import { siteProjects } from "../../data/projects";

export default function RecentWork() {
  return (
    <section className="aq-section" id="work">
      <div className="aq-wrap">
        <Reveal className="aq-section-label">Projects</Reveal>
        <Reveal><h2 className="aq-section-title">Recent work, live on the web.</h2></Reveal>
        <div className="aq-web-grid">
          {siteProjects.slice(0, 3).map((p) => <Reveal key={p.slug}><ProjectCard project={p} /></Reveal>)}
        </div>
        <Reveal>
          <div className="aq-center-cta">
            <a className="aq-btn-outline" href="/projects">View all {siteProjects.length} projects <ArrowIcon /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
