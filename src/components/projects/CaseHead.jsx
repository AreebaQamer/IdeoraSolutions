import Reveal from "../common/Reveal";

export default function CaseHead({ label, title }) {
  return (
    <Reveal>
      <div className="aq-section-label">{label}</div>
      <h2 className="aq-section-title">{title}</h2>
    </Reveal>
  );
}
