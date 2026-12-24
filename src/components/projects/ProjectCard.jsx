import { ArrowIcon } from "../icons";
import SiteShot from "./SiteShot";
import useSpotlight from "../../hooks/useSpotlight";

export default function ProjectCard({ project }) {
  const spotlight = useSpotlight();
  return (
    <article className={"aq-web-card " + spotlight.className} onMouseMove={spotlight.onMouseMove}>
      <a className="aq-web-shot" href={"/projects/" + project.slug} aria-label={project.name + " case study"}>
        <SiteShot project={project} />
      </a>
      <div className="aq-web-body">
        <div className="aq-web-cat">{project.category}</div>
        <h3 className="aq-web-name">{project.name}</h3>
        <p className="aq-web-desc">{project.tagline}</p>
        <div className="aq-svc-tags">{project.stack.slice(0, 4).map((s) => <span className="aq-stack-chip" key={s}>{s}</span>)}</div>
        <div className="aq-web-foot">
          <a className="aq-web-link" href={"/projects/" + project.slug}>Case study <ArrowIcon /></a>
          <a className="aq-web-link aq-web-live" href={project.url} target="_blank" rel="noopener noreferrer">Live site <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}
