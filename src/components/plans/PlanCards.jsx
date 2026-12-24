import Reveal from "../common/Reveal";
import useSpotlight from "../../hooks/useSpotlight";
import { plans } from "../../data/plans";

function PlanCard({ plan }) {
  const spotlight = useSpotlight();
  return (
    <a className={"aq-plan " + spotlight.className} href={"/plans/" + plan.slug} onMouseMove={spotlight.onMouseMove}>
      <span className="aq-plan-icon" aria-hidden="true">{plan.icon}</span>
      <small>{plan.tag}</small>
      <h3>{plan.name}</h3>
      <p>{plan.text}</p>
      <span className="aq-plan-more">Explore plan <span aria-hidden="true">→</span></span>
    </a>
  );
}

export default function PlanCards() {
  return (
    <div className="aq-plan-grid">
      {plans.map((p) => <Reveal key={p.slug}><PlanCard plan={p} /></Reveal>)}
    </div>
  );
}
