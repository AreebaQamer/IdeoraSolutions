import { ArrowIcon } from "../icons";
import useSpotlight from "../../hooks/useSpotlight";

export default function ServiceCard({ s }) {
  const spotlight = useSpotlight();
  return (
    <a className={"aq-svc-card " + spotlight.className} href={"/services/" + s.slug} onMouseMove={spotlight.onMouseMove}>
      <div className="aq-svc-card-top">
        <span className="aq-skill-icon">{s.icon}</span>
        <span className="aq-svc-go" aria-hidden="true"><ArrowIcon /></span>
      </div>
      <h3 className="aq-svc-card-title">{s.short}</h3>
      <p className="aq-svc-card-text">{s.blurb}</p>
      <div className="aq-svc-tags">{s.chips.map((c) => <span className="aq-skill-tag" key={c}>{c}</span>)}</div>
    </a>
  );
}
