import { useState, useEffect } from "react";
import { teamFlow } from "../../data/about";

export default function TeamFlow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % (teamFlow.length + 1)), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="aq-flow">
      <div className="aq-flow-row">
        {teamFlow.map((s, i) => (
          <div key={s.title} className={"aq-flow-step" + (active === i ? " on" : "")}>
            <span className="aq-flow-icon" aria-hidden="true">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <small>✓ {s.point}</small>
          </div>
        ))}
      </div>

      <div className="aq-flow-down" aria-hidden="true" />

      <div className={"aq-flow-end" + (active === teamFlow.length ? " on" : "")}>
        <h3> Your product</h3>
        <p>Clear handover with source code and documentation.</p>
      </div>
    </div>
  );
}
