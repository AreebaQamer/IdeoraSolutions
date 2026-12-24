import HeroParticles from "../background/HeroParticles";
import SkillsMarquee from "../common/SkillsMarquee";
import HeroStage from "./HeroStage";
import HeroStat from "./HeroStat";
import HeroVideo from "./HeroVideo";
import RotatingHeadline from "./RotatingHeadline";
import { AGENCY } from "../../config/agency";
import { heroRoles, heroStats } from "../../data/hero";
import useMagnetic from "../../hooks/useMagnetic";
import useTypewriter from "../../hooks/useTypewriter";
import { navigate } from "../../utils/routing";

export default function HomeHero() {
  const typedRole = useTypewriter(heroRoles);
  const quoteMagnetic = useMagnetic(0.15);

  return (
    <header className="aq-hero" id="top">
      {AGENCY.heroVideo && <HeroVideo src={AGENCY.heroVideo} poster={AGENCY.heroPoster} />}
      {!AGENCY.heroVideo && <HeroParticles />}
      <div className="aq-wrap">
        <div className="aq-hero-left">
          <div className="aq-eyebrow"><span className="dot" /><span className="aq-wave" aria-hidden="true"></span> Booking new projects</div>
          <RotatingHeadline />
          <div className="aq-role-typer">
            <span className="aq-prompt">{AGENCY.name.toLowerCase()} ~ $</span>
            <span className="aq-role-text">{typedRole}</span>
            <span className="aq-caret" aria-hidden="true" />
          </div>
          <p className="aq-hero-sub">
            {AGENCY.name} is a founder-led digital studio in Lahore. We design and build <strong>fast websites, mobile apps, LLM-powered products and AI automations</strong> for startups and growing businesses around the world.
          </p>
          <div className="aq-hero-ctas">
            <button ref={quoteMagnetic.ref} className={`aq-btn-grad ${quoteMagnetic.className}`} type="button" onClick={() => { navigate("/contact"); }} onMouseMove={quoteMagnetic.onMouseMove} onMouseLeave={quoteMagnetic.onMouseLeave}>
              Get a free quote
            </button>
            <a className="aq-btn-outline" href="/projects">View our projects</a>
          </div>
          <ul className="aq-hero-trust">
            <li>Free 30-minute call</li>
            <li>Fixed-price quote</li>
            <li>Reply within 24 hours</li>
          </ul>
          <div className="aq-social-icons-container">
            <a href={AGENCY.github} target="_blank" rel="noopener noreferrer" className="aq-social-icon" aria-label="GitHub">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
            </a>
            <a href={AGENCY.linkedin} target="_blank" rel="noopener noreferrer" className="aq-social-icon" aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
            <a href={`mailto:${AGENCY.email}`} className="aq-social-icon" aria-label="Email">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 5L2 7" /></svg>
            </a>
          </div>
          <div className="aq-hero-stats">
            {heroStats.map((s) => <HeroStat key={s.label} {...s} />)}
          </div>
        </div>
      </div>
      {!AGENCY.heroVideo && <HeroStage />}
      <SkillsMarquee />
    </header>
  );
}
