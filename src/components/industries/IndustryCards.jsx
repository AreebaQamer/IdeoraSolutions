import Reveal from "../common/Reveal";
import { industryCards } from "../../data/illustrations";
import { industriesList } from "../../data/industries";

const art = Object.fromEntries(industryCards.map((c) => [c.title, c.art]));
art["Ecommerce"] = art["Retail & e-commerce"];
art["Retail"] = (
  <>
    <path className="ia-line" d="M62 74h196v72H62z" />
    <path className="ia-fill" d="M52 74l20-42h176l20 42c-8 14-36 14-44 0-8 14-36 14-44 0-8 14-36 14-44 0-8 14-36 14-44 0-8 14-32 14-40 0z" />
    <path className="ia-line" d="M138 146v-44h44v44" />
    <rect className="ia-fill ia-pulse" x="82" y="102" width="34" height="24" rx="4" />
    <rect className="ia-fill ia-pulse d1" x="204" y="102" width="34" height="24" rx="4" />
    <g className="ia-float"><circle className="ia-spark" cx="160" cy="16" r="7" /></g>
  </>
);
art["Travel"] = (
  <>
    <path className="ia-line" d="M40 146h240" />
    <rect className="ia-fill" x="112" y="70" width="96" height="76" rx="10" />
    <path className="ia-line" d="M138 70V52h44v18M136 70v76M184 70v76" />
    <g className="ia-float">
      <path className="ia-line" d="M222 40l52-20-20 46-10-18z" />
    </g>
    <circle className="ia-spark ia-pulse" cx="72" cy="48" r="10" />
  </>
);
art["Agriculture"] = (
  <>
    <path className="ia-line" d="M40 146h240M160 146V62" />
    <path className="ia-fill" d="M160 106c-34 0-50-18-52-42 30 0 50 14 52 42z" />
    <path className="ia-fill" d="M160 86c2-30 22-46 52-46-2 28-20 46-52 46z" />
    <g className="ia-float"><circle className="ia-spark" cx="254" cy="38" r="14" /></g>
    <rect className="ia-fill ia-pulse" x="64" y="122" width="24" height="24" rx="4" />
    <rect className="ia-fill ia-pulse d1" x="232" y="122" width="24" height="24" rx="4" />
  </>
);
function move(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2) + "deg");
  el.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 8).toFixed(2) + "deg");
}
function leave(e) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

export default function IndustryCards() {
  return (
    <div className="aq-in-grid">
      {industriesList.map((c, i) => (
        <Reveal key={c.slug}>
          <a className="aq-in-card" href={"/industries/" + c.slug} onMouseMove={move} onMouseLeave={leave} style={{ animationDelay: -i * 0.8 + "s" }}>
            <div className="aq-ia-art"><svg viewBox="0 0 320 172" aria-hidden="true">{art[c.art]}</svg></div>
            <h3>{c.name} <span aria-hidden="true">↗</span></h3>
            <p>{c.text}</p>
          </a>
        </Reveal>
      ))}
    </div>
  );
}
