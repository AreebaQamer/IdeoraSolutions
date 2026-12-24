import useSpotlight from "../../hooks/useSpotlight";

export default function ProcessCard({ step, index }) {
  const spotlight = useSpotlight();
  return (
    <div className={`aq-skill-card ${spotlight.className}`} onMouseMove={spotlight.onMouseMove}>
      <div className="aq-skill-card-header">
        <div className="aq-skill-icon aq-step-num">{index + 1}</div>
        <h4>{step.title}</h4>
      </div>
      <p className="aq-process-text">{step.text}</p>
    </div>
  );
}
