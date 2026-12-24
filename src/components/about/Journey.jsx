import { useEffect, useRef } from "react";
import { aboutSteps } from "../../data/about";

// Styles live here so this section does not depend on other style files.
const css = `
  .aq-road{ position:relative; max-width:1080px; margin:0 auto; list-style:none; padding:0; --p:0; }
  .aq-road::before, .aq-road::after{ content:''; position:absolute; left:50%; top:0; bottom:0; width:3px; margin-left:-1.5px; border-radius:3px; background:var(--card-border); }
  .aq-road::after{ background:linear-gradient(var(--violet),var(--cyan)); transform:scaleY(var(--p)); transform-origin:top; }
  .aq-road li{ position:relative; display:grid; grid-template-columns:minmax(0,1fr) 90px minmax(0,1fr); align-items:center; margin-bottom:26px; }
  .aq-road-num{ grid-column:2; grid-row:1; justify-self:center; position:relative; z-index:1; width:56px; height:56px; border-radius:50%; display:grid; place-items:center; font:700 18px var(--display); background:var(--bg-2); border:2px solid var(--card-border); transition:all .4s; }
  .aq-road-card{ grid-column:1; grid-row:1; padding:28px; border-radius:28px; background:var(--card); border:1px solid var(--card-border); opacity:.35; transform:translateX(-36px); transition:opacity .6s, transform .6s, border-color .3s, box-shadow .3s; }
  .aq-road li:nth-child(even) .aq-road-card{ grid-column:3; transform:translateX(36px); }
  .aq-road li.on .aq-road-card{ opacity:1; transform:none; }
  .aq-road li.on .aq-road-card:hover{ border-color:var(--cyan); box-shadow:0 20px 44px var(--shadow); }
  .aq-road li.on .aq-road-num{ border-color:var(--cyan); color:#fff; background:linear-gradient(135deg,#4F8CFF,#0F8F86); box-shadow:0 0 0 8px rgba(52,227,214,.14); }
  .aq-road-head{ display:flex; align-items:center; gap:14px; margin-bottom:12px; }
  .aq-road-head span{ flex-shrink:0; width:46px; height:46px; border-radius:15px; display:grid; place-items:center; font-size:21px; background:var(--chip); border:1px solid var(--card-border); }
  .aq-road-head h3{ margin:0; font:700 20px var(--display); }
  .aq-road-card p{ margin:0 0 18px; color:var(--muted); font-size:14.5px; line-height:1.75; }
  .aq-road-card small{ display:inline-block; padding:9px 16px; border-radius:999px; font-size:13px; background:rgba(52,227,214,.12); border:1px solid rgba(52,227,214,.35); }
  .aq-road-card small b{ color:var(--cyan); }
  @media (max-width:760px){
    .aq-road::before, .aq-road::after{ left:22px; }
    .aq-road li{ grid-template-columns:44px minmax(0,1fr); column-gap:14px; align-items:start; }
    .aq-road-num{ grid-column:1; width:44px; height:44px; font-size:15px; }
    .aq-road-card, .aq-road li:nth-child(even) .aq-road-card{ grid-column:2; padding:20px 18px; }
    .aq-road li:not(.on) .aq-road-card{ transform:translateY(20px); }
  }
  @media (prefers-reduced-motion: reduce){ .aq-road-card{ transition:none; } }
`;

export default function Journey() {
  const ref = useRef(null);

  // Fills the line and lights up each step as you scroll.
  useEffect(() => {
    const road = ref.current;
    const update = () => {
      const mark = window.innerHeight * 0.75;
      const r = road.getBoundingClientRect();
      road.style.setProperty("--p", Math.min(1, Math.max(0, (mark - r.top) / r.height)));
      road.querySelectorAll("li").forEach((li) => li.classList.toggle("on", li.getBoundingClientRect().top < mark));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <style>{css}</style>
      <ol className="aq-road" ref={ref}>
        {aboutSteps.map((s, i) => (
          <li key={s.title}>
            <span className="aq-road-num">{i + 1}</span>
            <div className="aq-road-card">
              <div className="aq-road-head">
                <span aria-hidden="true">{s.icon}</span>
                <h3>{s.title}</h3>
              </div>
              <p>{s.text}</p>
              <small><b>You get:</b> {s.get}</small>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}