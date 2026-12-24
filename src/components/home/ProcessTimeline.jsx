import { useState, useEffect } from "react";
import { processSteps } from "../../data/process";

export default function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % processSteps.length), 2800);
    return () => clearTimeout(t);
  }, [active, paused]);

  return (
    <ol
      className="aq-tl"
      style={{ "--p": active / (processSteps.length - 1) }}
      onMouseLeave={() => setPaused(false)}
    >
      {processSteps.map((st, i) => (
        <li
          key={st.title}
          className={"aq-tl-step" + (i <= active ? " done" : "") + (i === active ? " on" : "")}
          onMouseEnter={() => { setPaused(true); setActive(i); }}
        >
          <span className="aq-tl-dot">{i + 1}</span>
          <div className="aq-tl-card">
            <h3>{st.title}</h3>
            <p>{st.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
