import useSpotlight from "../../hooks/useSpotlight";

export default function TagCard({ icon, title, tags }) {
  const spotlight = useSpotlight();
  return (
    <div className={`aq-skill-card ${spotlight.className}`} onMouseMove={spotlight.onMouseMove}>
      <div className="aq-skill-card-header">
        <div className="aq-skill-icon">{icon}</div>
        <h4>{title}</h4>
      </div>
      <div className="aq-skill-list">
        {tags.map((tag) => <span className="aq-skill-tag" key={tag}>{tag}</span>)}
      </div>
    </div>
  );
}
