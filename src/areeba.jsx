import { useEffect, useRef } from "react";

const styles = `
  .aq-root{
    --bg: #FAFAF7;
    --bg-alt: #F1F0EA;
    --card: #FFFFFF;
    --ink: #14181C;
    --muted: #5B6169;
    --line: rgba(20,24,28,0.10);
    --emerald: #0F6E5C;
    --gold: #C79245;
    --display: 'Fraunces', serif;
    --body: 'Inter', sans-serif;
    --mono: 'JetBrains Mono', monospace;

    background: var(--bg);
    color: var(--ink);
    font-family: var(--body);
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
    min-height: 100vh;
  }

  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  .aq-root *{ box-sizing:border-box; }
  .aq-root a{ color: inherit; }

  @media (prefers-reduced-motion: reduce){
    .aq-root *{ animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
  }

  .aq-wrap{ max-width: 1080px; margin: 0 auto; padding: 0 40px; }

  .aq-nav{
    position: sticky; top:0; z-index: 50;
    background: rgba(250,250,247,0.85);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--line);
  }
  .aq-nav .aq-wrap{
    display:flex; align-items:center; justify-content:space-between;
    padding-top: 20px; padding-bottom: 20px;
  }
  .aq-nav-mark{ font-family: var(--display); font-weight: 600; font-size: 19px; letter-spacing: -0.01em; }
  .aq-nav-links{ display:flex; gap: 32px; font-family: var(--mono); font-size: 12.5px; letter-spacing: 0.02em; }
  .aq-nav-links a{ text-decoration:none; color: var(--muted); transition: color .2s; }
  .aq-nav-links a:hover{ color: var(--ink); }
  .aq-nav-cta{
    font-family: var(--mono); font-size: 12.5px; text-decoration: none;
    border: 1px solid var(--ink); padding: 8px 16px; border-radius: 100px;
    transition: background .2s, color .2s; white-space: nowrap;
  }
  .aq-nav-cta:hover{ background: var(--ink); color: var(--bg); }
  @media (max-width: 720px){ .aq-nav-links{ display:none; } }

  .aq-hero{ padding: 120px 0 90px; position: relative; }
  .aq-eyebrow{
    font-family: var(--mono); font-size: 12.5px; letter-spacing: 0.06em; color: var(--emerald);
    display:flex; align-items:center; gap:10px; margin-bottom: 26px;
    opacity: 0; animation: aq-rise .7s ease forwards;
  }
  .aq-eyebrow::before{ content:''; width:7px; height:7px; border-radius:50%; background: var(--emerald); }
  .aq-hero h1{
    font-family: var(--display); font-weight: 500; font-size: clamp(40px, 6.4vw, 82px);
    line-height: 1.04; letter-spacing: -0.015em; max-width: 16ch;
    opacity: 0; animation: aq-rise .8s ease .1s forwards;
  }
  .aq-hero h1 em{ font-style: italic; font-weight: 400; color: var(--emerald); }
  .aq-hero-sub{
    margin-top: 30px; font-size: 18px; line-height: 1.7; color: var(--muted); max-width: 56ch;
    opacity: 0; animation: aq-rise .8s ease .2s forwards;
  }
  .aq-hero-sub strong{ color: var(--ink); font-weight: 600; }
  @keyframes aq-rise{ from{ opacity:0; transform: translateY(14px); } to{ opacity:1; transform:none; } }

  .aq-hero-meta{ margin-top: 44px; display:flex; flex-wrap: wrap; gap: 14px; opacity: 0; animation: aq-rise .8s ease .3s forwards; }
  .aq-meta-pill{
    font-family: var(--mono); font-size: 12px; color: var(--muted);
    border: 1px solid var(--line); background: var(--card); padding: 8px 14px; border-radius: 100px;
  }

  .aq-section{ padding: 90px 0; border-top: 1px solid var(--line); }
  .aq-section-label{
    font-family: var(--mono); font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase;
    color: var(--muted); margin-bottom: 14px;
  }
  .aq-section-title{
    font-family: var(--display); font-weight: 500; font-size: clamp(28px, 3.4vw, 40px);
    letter-spacing: -0.01em; margin-bottom: 50px; max-width: 20ch;
  }
  .aq-section-title em{ font-style: italic; color: var(--emerald); font-weight: 400; }

  .aq-reveal{ opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s ease; }
  .aq-reveal.aq-in{ opacity: 1; transform: none; }

  .aq-feature-card{ background: var(--card); border: 1px solid var(--line); border-radius: 20px; padding: 44px; position: relative; overflow: hidden; }
  .aq-feature-top{ display:flex; justify-content: space-between; align-items:flex-start; gap: 24px; margin-bottom: 30px; flex-wrap: wrap; }
  .aq-feature-title{ font-family: var(--display); font-size: 27px; font-weight: 500; }
  .aq-feature-org{ font-family: var(--mono); font-size: 12.5px; color: var(--emerald); margin-top: 6px; }
  .aq-feature-tag{
    font-family: var(--mono); font-size: 11px; color: var(--gold);
    border: 1px solid rgba(199,146,69,0.4); background: rgba(199,146,69,0.08);
    padding: 6px 12px; border-radius: 100px; white-space: nowrap;
  }
  .aq-flow{ display:flex; align-items:center; flex-wrap: wrap; gap: 10px; margin: 28px 0 30px; padding: 26px; background: var(--bg-alt); border-radius: 14px; }
  .aq-flow-node{ font-family: var(--mono); font-size: 12.5px; background: var(--card); border: 1px solid var(--line); padding: 10px 16px; border-radius: 10px; color: var(--ink); }
  .aq-flow-node.aq-core{ background: var(--ink); color: var(--bg); border-color: var(--ink); }
  .aq-flow-arrow{ color: var(--muted); font-size: 15px; }
  .aq-feature-desc{ font-size: 15.5px; line-height: 1.75; color: var(--muted); max-width: 70ch; }
  .aq-feature-desc li{ margin-bottom: 8px; margin-left: 20px; }

  .aq-timeline{ position: relative; }
  .aq-timeline::before{ content:''; position: absolute; left: 7px; top: 8px; bottom: 8px; width: 1px; background: var(--line); }
  .aq-t-item{ position: relative; padding-left: 44px; padding-bottom: 52px; }
  .aq-t-item:last-child{ padding-bottom: 0; }
  .aq-t-dot{ position: absolute; left: 0; top: 6px; width: 15px; height: 15px; border-radius: 50%; background: var(--bg); border: 2px solid var(--emerald); }
  .aq-t-item.aq-current .aq-t-dot{ background: var(--emerald); }
  .aq-t-date{ font-family: var(--mono); font-size: 12px; color: var(--muted); margin-bottom: 8px; }
  .aq-t-role{ font-family: var(--display); font-size: 21px; font-weight: 500; }
  .aq-t-org{ font-family: var(--mono); font-size: 13px; color: var(--emerald); margin-top: 4px; margin-bottom: 14px; }
  .aq-t-desc{ font-size: 15px; line-height: 1.75; color: var(--muted); max-width: 62ch; }
  .aq-t-desc li{ margin-bottom: 6px; margin-left: 20px; }
  .aq-t-stack{ display:flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
  .aq-stack-chip{ font-family: var(--mono); font-size: 11.5px; color: var(--ink); background: var(--bg-alt); padding: 5px 11px; border-radius: 100px; }

  .aq-skills-grid{ display:grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
  .aq-skill-card{ background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 26px; }
  .aq-skill-card h4{ font-family: var(--mono); font-size: 11.5px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--emerald); margin-bottom: 16px; }
  .aq-skill-list{ display:flex; flex-wrap: wrap; gap: 8px; }
  .aq-skill-tag{ font-size: 13.5px; color: var(--ink); background: var(--bg-alt); padding: 7px 13px; border-radius: 100px; }
  @media (max-width: 800px){ .aq-skills-grid{ grid-template-columns: 1fr; } }

  .aq-contact{ padding: 100px 0 60px; text-align: center; }
  .aq-contact h2{
    font-family: var(--display); font-weight: 500; font-size: clamp(32px, 5vw, 54px);
    letter-spacing: -0.01em; max-width: 18ch; margin: 0 auto 26px;
  }
  .aq-contact h2 em{ font-style: italic; color: var(--emerald); font-weight: 400; }
  .aq-contact p{ color: var(--muted); font-size: 16px; max-width: 46ch; margin: 0 auto 40px; }
  .aq-contact-actions{ display:flex; justify-content:center; gap: 16px; flex-wrap: wrap; }
  .aq-btn-primary{
    font-family: var(--mono); font-size: 13px; text-decoration:none; background: var(--ink); color: var(--bg);
    padding: 15px 30px; border-radius: 100px; transition: transform .2s, background .2s; display:inline-block;
  }
  .aq-btn-primary:hover{ background: var(--emerald); transform: translateY(-2px); }
  .aq-btn-ghost{
    font-family: var(--mono); font-size: 13px; text-decoration:none; border: 1px solid var(--line); color: var(--ink);
    padding: 15px 30px; border-radius: 100px; transition: border-color .2s, transform .2s; display:inline-block;
  }
  .aq-btn-ghost:hover{ border-color: var(--ink); transform: translateY(-2px); }

  .aq-footer{ border-top: 1px solid var(--line); padding: 30px 0; }
  .aq-footer .aq-wrap{ display:flex; justify-content:space-between; align-items:center; flex-wrap: wrap; gap: 12px; }
  .aq-footer-note{ font-family: var(--mono); font-size: 11.5px; color: var(--muted); }
  .aq-footer-links{ display:flex; gap: 20px; font-family: var(--mono); font-size: 12px; }
  .aq-footer-links a{ text-decoration:none; color: var(--muted); transition: color .2s; }
  .aq-footer-links a:hover{ color: var(--ink); }

  .aq-root a:focus-visible, .aq-root button:focus-visible{ outline: 2px solid var(--emerald); outline-offset: 3px; }
`;

const experience = [
  {
    date: "JAN — JUN 2026 · CONTRACT",
    role: "Corporate & Tax Consultancy Portal",
    org: "Independent Contract",
    current: true,
    bullets: [
      "Built a full-stack portal for a tax, legal and immigration consultancy — NTN registration, SECP filing, visa onboarding.",
      "Shipped an admin panel with real-time notifications, inquiry forms, and testimonial management.",
      "Delivered an SEO-optimised, mobile-responsive site, working directly with the client to hit deadline.",
    ],
    stack: ["React.js", "Spring Boot", "Node.js", "Express.js", "Firebase"],
  },
  {
    date: "OCT 2025 — PRESENT",
    role: "Software Engineer",
    org: "Envision Mobile Limited",
    current: true,
    bullets: [
      "Own the ITT ↔ RLP integration (see Featured Work above) end-to-end.",
      "Manage database operations with MySQL and version control through SVN.",
    ],
    stack: ["Java Core", "Spring Boot", "React.js", "JPA", "MySQL"],
  },
  {
    date: "JAN — SEP 2025",
    role: "Associate Software Engineer",
    org: "Tanbits Private Limited",
    current: false,
    bullets: [
      "Designed and built CHAYMBER, a multi-tenant system for service management, client onboarding, and event handling.",
      "Added real-time notifications and inquiry workflows; maintained RESTful APIs across the stack.",
      "Ran CI/CD pipelines and worked Agile — daily stand-ups, sprint planning, cross-functional delivery.",
    ],
    stack: ["Elixir", "Node.js", "Python", "MERN", "PostgreSQL"],
  },
  {
    date: "AUG 2024 — MAY 2025",
    role: "Computer Vision Engineer",
    org: "CSI Bangkok",
    current: false,
    bullets: [
      "Built AI segmentation systems for medical and industrial use cases with Mask R-CNN, YOLOv8/v11, UNet, and SAM3.",
      "Annotated and preprocessed 1000+ images in Roboflow for training data.",
      "Wired the best-performing models into MERN apps with real-time uploads, result visualisation, and downloadable PDF reports.",
    ],
    stack: ["Mask R-CNN", "YOLOv8/v11", "UNet", "SAM3", "MERN"],
  },
];

const skillGroups = [
  { title: "Frontend", tags: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Redux"] },
  { title: "Backend & Data", tags: ["Node.js", "Spring Boot", "Java Core", "Elixir / Phoenix", "Python", "MongoDB", "MySQL", "PostgreSQL"] },
  { title: "Tools & Practice", tags: ["Git / GitHub", "SVN", "Docker", "AWS", "CI/CD", "SonarQube"] },
];

function Reveal({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("aq-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("aq-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`aq-reveal ${className}`}>
      {children}
    </div>
  );
}

export default function Portfolio() {
  return (
    <div className="aq-root">
      <style>{styles}</style>

      <nav className="aq-nav">
        <div className="aq-wrap">
          <div className="aq-nav-mark">Areeba Qamer</div>
          <div className="aq-nav-links">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
          </div>
          <a className="aq-nav-cta" href="mailto:areebaqamer14@gmail.com">
            Get in touch
          </a>
        </div>
      </nav>

      <header className="aq-hero">
        <div className="aq-wrap">
          <div className="aq-eyebrow">AVAILABLE FOR FREELANCE &amp; CONTRACT WORK</div>
          <h1>
            Full-stack engineer who <em>connects</em> the systems behind the product.
          </h1>
          <p className="aq-hero-sub">
            I build React front ends and Spring Boot / Node back ends, and I specialise in the part most teams
            dread: wiring independent platforms — loyalty engines, partner APIs, computer-vision pipelines — into
            one coherent product. <strong>Four platforms shipped</strong> since 2024, across fintech-adjacent,
            legal, and applied-AI work.
          </p>
          <div className="aq-hero-meta">
            <span className="aq-meta-pill">📍 Lahore, Pakistan</span>
            <span className="aq-meta-pill">BS Software Engineering — PUCIT</span>
            <span className="aq-meta-pill">React · Spring Boot · Node.js</span>
          </div>
        </div>
      </header>

      <section className="aq-section" id="work">
        <div className="aq-wrap">
          <Reveal className="aq-section-label">Featured Work</Reveal>
          <Reveal>
            <h2 className="aq-section-title">
              A real-time sync between two platforms, <em>done cleanly.</em>
            </h2>
          </Reveal>

          <Reveal>
            <div className="aq-feature-card">
              <div className="aq-feature-top">
                <div>
                  <div className="aq-feature-title">Impression Tracking Tool × Rewards Loyalty Platform</div>
                  <div className="aq-feature-org">Envision Mobile Limited — Oct 2025 to Present</div>
                </div>
                <span className="aq-feature-tag">In production</span>
              </div>

              <div className="aq-flow">
                <span className="aq-flow-node">RLP Dashboard</span>
                <span className="aq-flow-arrow">→</span>
                <span className="aq-flow-node aq-core">Spring Boot REST API</span>
                <span className="aq-flow-arrow">→</span>
                <span className="aq-flow-node">ITT Modules</span>
                <span className="aq-flow-arrow">→</span>
                <span className="aq-flow-node">MOD (external)</span>
              </div>

              <ul className="aq-feature-desc">
                <li>Engineered role-based switching so one login moves a user between the RLP dashboard and ITT without friction.</li>
                <li>Built the Club Profile, Partner Targets, Impression Plan and Notice modules end-to-end on React.js and JPA.</li>
                <li>Developed the Partner and Offer modules on RLP and connected them to the external MOD system for real-time push/pull.</li>
                <li>Runs ongoing code inspection and refactoring with SonarQube to keep technical debt down across both platforms.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="aq-section" id="experience">
        <div className="aq-wrap">
          <Reveal className="aq-section-label">Experience</Reveal>
          <Reveal>
            <h2 className="aq-section-title">
              Four roles, one <em>throughline</em>: shipping full-stack systems that talk to each other.
            </h2>
          </Reveal>

          <div className="aq-timeline">
            {experience.map((job) => (
              <Reveal key={job.role + job.org}>
                <div className={`aq-t-item ${job.current ? "aq-current" : ""}`}>
                  <div className="aq-t-dot"></div>
                  <div className="aq-t-date">{job.date}</div>
                  <div className="aq-t-role">{job.role}</div>
                  <div className="aq-t-org">{job.org}</div>
                  <ul className="aq-t-desc">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="aq-t-stack">
                    {job.stack.map((s) => (
                      <span className="aq-stack-chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-section" id="skills">
        <div className="aq-wrap">
          <Reveal className="aq-section-label">Toolkit</Reveal>
          <Reveal>
            <h2 className="aq-section-title">
              What I build <em>with.</em>
            </h2>
          </Reveal>

          <div className="aq-skills-grid">
            {skillGroups.map((group) => (
              <Reveal key={group.title}>
                <div className="aq-skill-card">
                  <h4>{group.title}</h4>
                  <div className="aq-skill-list">
                    {group.tags.map((tag) => (
                      <span className="aq-skill-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-contact">
        <div className="aq-wrap">
          <h2>
            Let's build something that <em>actually connects.</em>
          </h2>
          <p>
            Open to freelance projects, contract work, and full-stack roles where the interesting problem is
            making systems talk to each other.
          </p>
          <div className="aq-contact-actions">
            <a className="aq-btn-primary" href="mailto:areebaqamer14@gmail.com">
              Email me
            </a>
            <a className="aq-btn-ghost" href="https://linkedin.com/in/areeba-qamer" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="aq-btn-ghost" href="https://github.com/AreebaQamer" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="aq-footer">
        <div className="aq-wrap">
          <div className="aq-footer-note">© 2026 Areeba Qamer · Lahore, Pakistan</div>
          <div className="aq-footer-links">
            <a href="mailto:areebaqamer14@gmail.com">areebaqamer14@gmail.com</a>
            <a href="tel:+923219580511">+92 321 9580511</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
