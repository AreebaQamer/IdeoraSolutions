import { techStack } from "../../data/skills";

// Styles live here so this section does not depend on other style files.
const css = `
  .aq-bento{ display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:18px; }
  .aq-bento-card{ grid-column:span 2; position:relative; overflow:hidden; padding:26px; border-radius:28px; border:1px solid var(--card-border); background:var(--card); transition:transform .3s,border-color .3s,box-shadow .3s; animation:aq-bento-in .6s ease both; }
  .aq-bento-card.wide{ grid-column:span 3; }
  .aq-bento-card::after{ content:''; position:absolute; width:180px; height:180px; right:-70px; top:-70px; border-radius:50%; background:radial-gradient(circle,rgba(52,227,214,.22),transparent 70%); transition:transform .5s; pointer-events:none; }
  .aq-bento-card:hover{ transform:translateY(-6px); border-color:var(--cyan); box-shadow:0 22px 46px var(--shadow); }
  .aq-bento-card:hover::after{ transform:scale(1.8); }
  .aq-bento-head{ display:flex; align-items:center; gap:14px; margin-bottom:20px; }
  .aq-bento-icon{ width:46px; height:46px; border-radius:15px; display:grid; place-items:center; font-size:21px; background:var(--chip); border:1px solid var(--card-border); }
  .aq-bento-head h3{ margin:0; font:700 19px var(--display); }
  .aq-bento-head small{ margin-left:auto; font:500 12px var(--mono); color:var(--muted); }
  .aq-bento-tags{ display:flex; flex-wrap:wrap; gap:10px; list-style:none; margin:0; padding:0; }
  .aq-bento-tags li{ padding:9px 16px; border-radius:999px; font-size:13.5px; background:var(--chip); border:1px solid var(--card-border); transition:transform .2s,border-color .2s,color .2s; }
  .aq-bento-tags li:hover{ transform:translateY(-3px); border-color:var(--cyan); color:var(--cyan); }
  @keyframes aq-bento-in{ from{ opacity:0; translate:0 18px; } to{ opacity:1; translate:0 0; } }
  @media (max-width:950px){ .aq-bento-card, .aq-bento-card.wide{ grid-column:span 3; } .aq-bento-card:last-child{ grid-column:span 6; } }
  @media (max-width:640px){ .aq-bento-card, .aq-bento-card.wide, .aq-bento-card:last-child{ grid-column:span 6; padding:22px 18px; } }
  @media (prefers-reduced-motion: reduce){ .aq-bento-card{ animation:none; } }
`;

export default function Capabilities() {
  return (
    <>
      <style>{css}</style>
      <div className="aq-bento">
        {techStack.map((g, i) => (
          <div key={g.title} className={"aq-bento-card" + (i >= 3 ? " wide" : "")} style={{ animationDelay: i * 0.1 + "s" }}>
            <div className="aq-bento-head">
              <span className="aq-bento-icon" aria-hidden="true">{g.icon}</span>
              <h3>{g.title}</h3>
              <small>{g.items.length} tools</small>
            </div>
            <ul className="aq-bento-tags">
              {g.items.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}