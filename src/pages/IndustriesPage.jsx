import { useState } from "react";
import Crumbs from "../components/common/Crumbs";
import CtaBand from "../components/common/CtaBand";
import { industryCards } from "../data/illustrations";
import { industriesList } from "../data/industries";

const art = Object.fromEntries(industryCards.map((c) => [c.title, c.art]));
const getArt = (key) => art[key] || art["Retail & e-commerce"];

const css = `
.aq-ix{ display:grid; grid-template-columns:260px minmax(0,1fr); gap:22px; align-items:start; }
.aq-ix-menu{ display:grid; gap:6px; }
.aq-ix-menu button{ text-align:left; padding:12px 16px; border-radius:12px; border:1px solid transparent; background:transparent; color:var(--muted); font-family:inherit; font-size:14px; font-weight:600; cursor:pointer; }
.aq-ix-menu button:hover{ color:var(--text); background:var(--card); }
.aq-ix-menu button[aria-pressed="true"]{ color:var(--text); background:var(--card); border-color:var(--cyan); }
.aq-ix-panel{ padding:32px; border-radius:24px; background:var(--card); border:1px solid var(--card-border); animation:aq-ix-in .35s ease; }
.aq-ix-top{ display:grid; grid-template-columns:minmax(0,1.3fr) minmax(0,1fr); gap:24px; align-items:center; margin-bottom:26px; }
.aq-ix-top svg{ display:block; width:100%; height:auto; }
.aq-ix-top h2{ margin:0 0 10px; font:700 28px/1.2 var(--display); }
.aq-ix-top p{ margin:0; color:var(--muted); line-height:1.7; }
.aq-ix-build{ display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:14px; margin-bottom:24px; }
.aq-ix-build div{ padding:16px; border-radius:14px; background:var(--chip); border:1px solid var(--card-border); }
.aq-ix-build h3{ margin:0 0 6px; font-size:14px; color:var(--cyan); }
.aq-ix-build p{ margin:0; font-size:13px; line-height:1.6; color:var(--muted); }
.aq-root .aq-ix-panel a{ font-weight:700; color:var(--cyan); text-decoration:none; }
@keyframes aq-ix-in{ from{ opacity:0; transform:translateY(10px); } }
@media (max-width:850px){ .aq-ix{ grid-template-columns:1fr; } .aq-ix-menu{ display:flex; flex-wrap:wrap; } .aq-ix-top{ grid-template-columns:1fr; } .aq-ix-panel{ padding:20px; } }
@media (prefers-reduced-motion:reduce){ .aq-ix-panel{ animation:none; } }
.aq-ix-menu{ counter-reset:ix; position:sticky; top:110px; gap:4px; padding:10px; border-radius:22px; background:var(--card); border:1px solid var(--card-border); box-shadow:0 18px 44px var(--shadow); backdrop-filter:blur(14px); }
.aq-ix-menu button{ counter-increment:ix; position:relative; display:flex; align-items:center; gap:12px; padding:13px 14px; overflow:hidden; transition:background .3s,color .3s,transform .3s,border-color .3s; }
.aq-ix-menu button::before{ content:counter(ix,decimal-leading-zero); font:600 11px var(--mono); opacity:.55; }
.aq-ix-menu button::after{ content:'→'; margin-left:auto; opacity:0; transform:translateX(-8px); transition:opacity .3s,transform .3s; }
.aq-ix-menu button:hover{ transform:translateX(3px); }
.aq-ix-menu button:hover::after, .aq-ix-menu button[aria-pressed="true"]::after{ opacity:1; transform:none; }
.aq-ix-menu button[aria-pressed="true"]{ background:linear-gradient(100deg,rgba(52,227,214,.18),rgba(79,140,255,.10)); border-color:rgba(52,227,214,.45); box-shadow:inset 3px 0 0 var(--cyan); }
.aq-ix-menu button[aria-pressed="true"]::before{ color:var(--cyan); opacity:1; }
.aq-ix-menu button:focus-visible{ outline:2px solid var(--cyan); outline-offset:2px; }
@media (max-width:850px){ .aq-ix-menu{ position:static; } .aq-ix-menu button::after{ display:none; } }
@media (prefers-reduced-motion:reduce){ .aq-ix-menu button, .aq-ix-menu button::after{ transition:none; } }
/* mobile layout */
@media (max-width:850px){
  .aq-ix{ grid-template-columns:minmax(0,1fr); gap:14px; }
  .aq-ix-menu{ display:flex; flex-wrap:nowrap; gap:8px; min-width:0; overflow-x:auto; scroll-snap-type:x proximity; padding:4px 2px 8px; background:none; border:0; border-radius:0; box-shadow:none; backdrop-filter:none; scrollbar-width:none; }
  .aq-ix-menu::-webkit-scrollbar{ display:none; }
  .aq-ix-menu button{ flex:0 0 auto; white-space:nowrap; scroll-snap-align:start; padding:10px 16px; border-radius:999px; background:var(--card); border-color:var(--card-border); }
  .aq-ix-menu button::before{ display:none; }
  .aq-ix-menu button:hover{ transform:none; }
  .aq-ix-menu button[aria-pressed="true"]{ box-shadow:none; border-color:var(--cyan); }
  .aq-ix-panel{ padding:18px; border-radius:20px; text-align:center; }
  .aq-ix-top{ gap:14px; margin-bottom:18px; }
  .aq-ix-top .aq-ia-art{ order:-1; width:100%; max-width:300px; margin:0 auto; }
  .aq-ix-top h2{ font-size:22px; }
  .aq-ix-top p{ font-size:14px; }
  .aq-ix-build{ grid-template-columns:1fr; gap:10px; margin-bottom:18px; text-align:left; }
  .aq-ix-build div{ padding:12px 14px; border-left:3px solid var(--cyan); }
  .aq-root .aq-ix-panel a{ display:block; padding:12px; border-radius:999px; border:1px solid var(--cyan); }
}
`;

export default function IndustriesPage({ openContact }) {
  const [active, setActive] = useState(industriesList[0].slug);
  const c = industriesList.find((x) => x.slug === active);

  return (
    <main className="aq-page">
      <style>{css}</style>
      <section className="aq-page-hero aq-page-hero-slim aq-sv-hero">
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Industries" }]} />
          <h1>Technology, tuned to <span className="aq-grad-text">your industry</span></h1>
          <p className="aq-ph-lead">Pick an industry to see what we build for it.</p>
        </div>
      </section>

      <section className="aq-section aq-section-flush">
        <div className="aq-wrap aq-ix">
          <div className="aq-ix-menu">
            {industriesList.map((x) => (
              <button type="button" key={x.slug} aria-pressed={x.slug === active} onClick={() => setActive(x.slug)}>{x.name}</button>
            ))}
          </div>
          <article className="aq-ix-panel" key={c.slug}>
            <div className="aq-ix-top">
              <div>
                <h2>{c.name}</h2>
                <p>{c.intro || c.text}</p>
              </div>
              <div className="aq-ia-art">
                <svg viewBox="0 0 320 172" aria-hidden="true">{getArt(c.art)}</svg>
              </div>
            </div>
            <div className="aq-ix-build">
              {(c.build || []).map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}
            </div>
            <a href={"/industries/" + c.slug}>Explore {c.name} →</a>
          </article>
        </div>
      </section>

      <CtaBand openContact={openContact} title="Don't see your industry?" />
    </main>
  );
}