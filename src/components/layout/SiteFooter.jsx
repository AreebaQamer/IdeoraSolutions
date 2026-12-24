import LogoMark from "../brand/LogoMark";
import LogoWord from "../brand/LogoWord";
import { AGENCY } from "../../config/agency";
import { industriesList } from "../../data/industries";
import { plans } from "../../data/plans";
import { serviceSections } from "../../data/servicesOverview";

const css = `
  .aq-root .aq-ft-grid{ display:grid; grid-template-columns:1.7fr 1fr 1.2fr 1.2fr .8fr; gap:32px; }
  .aq-ft-contact{ margin:0 0 22px; }
  .aq-root .aq-ft-contact a, .aq-root .aq-ft-contact span{ display:block; margin-bottom:8px; overflow-wrap:anywhere; font-size:14px; color:var(--muted); text-decoration:none; }
  .aq-root .aq-ft-contact a:hover{ color:var(--cyan); }
  @media (max-width:1100px){
    .aq-root .aq-ft-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); }
    .aq-root .aq-ft-brand{ grid-column:1 / -1; }
  }
  @media (max-width:700px){
    .aq-root .aq-ft-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 16px; }
    .aq-root .aq-ft-brand{ grid-column:1 / -1; margin-bottom:10px; }
    .aq-root .aq-ft-brand .aq-btn-grad{ display:flex; justify-content:center; }

    .aq-root .aq-ft-grid nav{ min-width:0; padding:22px 0; border-top:1px solid var(--card-border); }
    .aq-root .aq-ft-grid nav h4{ margin:0 0 10px; }
    .aq-root .aq-ft-grid nav a{ display:block; margin:0; padding:6px 0; font-size:13.5px; line-height:1.4; }

    /* Services aur How we engage saath saath */
    .aq-root .aq-ft-grid nav[aria-label="Services"]{ order:1; }
    .aq-root .aq-ft-grid nav[aria-label="How we engage"]{ order:2; }

    /* Industries aur Company poori width, andar 2 columns */
    .aq-root .aq-ft-grid nav[aria-label="Industries"],
    .aq-root .aq-ft-grid nav[aria-label="Company"]{ grid-column:1 / -1; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); column-gap:16px; align-content:start; }
    .aq-root .aq-ft-grid nav[aria-label="Industries"]{ order:3; }
    .aq-root .aq-ft-grid nav[aria-label="Company"]{ order:4; }
    .aq-root .aq-ft-grid nav[aria-label="Industries"] h4,
    .aq-root .aq-ft-grid nav[aria-label="Company"] h4{ grid-column:1 / -1; }

    .aq-root .aq-ft-bottom{ display:flex; flex-direction:column; align-items:center; gap:14px; text-align:center; }
    .aq-root .aq-ft-bottom div{ display:flex; gap:20px; }
  }
`;
// ===== FOOTER =====
export default function SiteFooter() {
  return (
    <footer className="aq-ft">
      <style>{css}</style>
      <div className="aq-wrap">
        <div className="aq-ft-grid">
          <div className="aq-ft-brand">
            <a className="aq-logo" href="/"><LogoMark size={40} /><LogoWord /></a>
            <p>AI, web, mobile and design services for startups and growing businesses around the world.</p>
            <div className="aq-ft-contact">
              <a href={`mailto:${AGENCY.email}`}>{AGENCY.email}</a>
              <a href={`https://wa.me/${AGENCY.whatsapp}`} target="_blank" rel="noopener noreferrer">{AGENCY.phone}</a>
              <span>Lahore, Pakistan</span>
            </div>
            <a className="aq-btn-grad" href="/contact">Start a project →</a>
          </div>

          <nav aria-label="Services">
            <h4>Services</h4>
            {serviceSections.map((s) => <a key={s.id} href={"/services#" + s.id}>{s.nav}</a>)}
          </nav>

          <nav aria-label="Industries">
            <h4>Industries</h4>
            {industriesList.map((x) => <a key={x.slug} href={"/industries/" + x.slug}>{x.name}</a>)}
          </nav>

          <nav aria-label="How we engage">
            <h4>How we engage</h4>
            {plans.map((p) => <a key={p.slug} href={"/plans/" + p.slug}>{p.name}</a>)}
            <a href="/services#compare">Compare plans</a>
          </nav>

          <nav aria-label="Company">
            <h4>Company</h4>
            <a href="/about">About</a>
            <a href="/projects">Projects</a>
            <a href="/process">Process</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>

        <div className="aq-ft-bottom">
          <span>© {new Date().getFullYear()} {AGENCY.name}. All rights reserved.</span>
          <div>
            <a href={AGENCY.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={AGENCY.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}