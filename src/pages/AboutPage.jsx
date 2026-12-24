import AboutBlock from "../components/about/AboutBlock";
import Capabilities from "../components/about/Capabilities";
import PurposeSection from "../components/about/PurposeSection";
import TeamFlow from "../components/about/TeamFlow";
import Crumbs from "../components/common/Crumbs";
import CtaBand from "../components/common/CtaBand";
import Reveal from "../components/common/Reveal";
import SkillsMarquee from "../components/common/SkillsMarquee";
import { AGENCY } from "../config/agency";
import { aboutValues, aboutReasons } from "../data/about";
import { purposeArt } from "../data/illustrations";
import Journey from "../components/about/Journey";

export default function AboutPage({ openContact }) {
  // drawings: target, code brackets, chat bubbles
  const valueArt = [
    purposeArt[0],
    <>
      <rect className="ia-line ia-faint" x="60" y="24" width="200" height="124" rx="14" />
      <path className="ia-draw" d="M120 62L92 86l28 24M200 62l28 24-28 24M176 52l-32 68" />
    </>,
    <>
      <g className="ia-float"><path className="ia-fill" d="M54 34h130v70h-86l-28 24v-24H54z" /></g>
      <path className="ia-line" d="M150 122h70l26 22v-22h20V62h-62" />
      <circle className="ia-spark" cx="96" cy="70" r="7" />
      <circle className="ia-fill ia-pulse d1" cx="120" cy="70" r="7" />
      <circle className="ia-fill ia-pulse d2" cx="144" cy="70" r="7" />
    </>,
  ];

  return (
    <main className="aq-page">
      <style>{`
        .aq-root .aq-hub-node{animation:aq-glass-float 6s ease-in-out infinite}
        .aq-root .aq-hub-node.n1,.aq-root .aq-hub-node.n2{animation-delay:-3s}
        .ab-line{position:relative;padding-left:44px}
        .ab-line::before{content:'';position:absolute;left:8px;top:0;bottom:0;width:2px;background:linear-gradient(var(--violet),var(--cyan))}
        .ab-step{position:relative;padding-bottom:36px}
        .ab-step::before{content:'';position:absolute;left:-43px;top:6px;width:16px;height:16px;border-radius:50%;background:var(--cyan);animation:aq-dot-pulse 1.8s infinite}
      `}</style>

     <section className="aq-page-hero aq-page-hero-slim" style={{ textAlign: "center" }}>
  <div className="aq-wrap">
    <div style={{ display: "flex", justifyContent: "center" }}>
      <Crumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
    </div>
    <h1 style={{ marginInline: "auto" }}>
      We turn ideas into <span className="aq-grad-text">working software</span>
    </h1>
    <p className="aq-ph-lead" style={{ margin: "0 auto", maxWidth: "68ch" }}>
      {AGENCY.name} is a founder-led digital studio based in Lahore, partnering with businesses worldwide. We design and engineer high-performance websites, mobile applications and AI-powered automation that streamline operations, strengthen customer experiences and support sustainable growth.
    </p>
  </div>
</section>

      <SkillsMarquee />
      <PurposeSection />

      <AboutBlock label="Principles" title="What we stand for.">
        <div className="aq-x-grid three">
          {aboutValues.map((v, i) => (
            <Reveal key={v.title}>
              <div className="aq-ia-card">
                <div className="aq-ia-art"><svg viewBox="0 0 320 172" aria-hidden="true">{valueArt[i]}</svg></div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </AboutBlock>

      <AboutBlock label="Why us" title="What makes working with us easy.">
        <div className="aq-x-grid three">
          {aboutReasons.map((r, i) => (
            <Reveal key={r.title}>
              <div className="aq-x-card aq-x-step">
                <b>{String(i + 1).padStart(2, "0")}</b>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </AboutBlock>
<AboutBlock label="One team" title="One focused team, close to your business.">
  <p className="aq-case-lead" style={{ margin: "-24px 0 44px" }}>
    No layers between you and the work. Every step connects to one goal: a product
    that delivers results for your business.
  </p>
  <TeamFlow />
</AboutBlock>

     <AboutBlock label="Capabilities" title="What we build with.">
  <Capabilities />
</AboutBlock>

   <AboutBlock label="Journey" title="From your idea to a live product.">
  <Journey />
</AboutBlock>

      <CtaBand openContact={openContact} title="Let's build something useful." />
    </main>
  );
}
