import Reveal from "./Reveal";

export default function SectionHead({ label, title, text }) {
  return (
    <Reveal>
      <div className="aq-x-head">
 {label && <div className="aq-section-label">{label}</div>}     
   <h2 className="aq-section-title">{title}</h2>
        {text && <p>{text}</p>}

      </div>
    </Reveal>
  );
}
