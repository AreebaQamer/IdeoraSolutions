import { allSkills } from "../../data/skills";

export default function SkillsMarquee() {
  const loop = [...allSkills, ...allSkills];
  return (
    <div className="aq-marquee" aria-hidden="true">
      <div className="aq-marquee-track">
        {loop.map((skill, i) => (
          <span className="aq-marquee-item" key={`${skill}-${i}`}>
            <span className="aq-marquee-dot" />
            {skill}
            <span className="aq-marquee-sep" />
          </span>
        ))}
      </div>
    </div>
  );
}
