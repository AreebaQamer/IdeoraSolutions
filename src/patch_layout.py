"""
Usage:  python patch_layout.py AgencyPortfolio.jsx
Writes  AgencyPortfolio.patched.jsx  (your original is untouched).

What it does
 1. Services  -> full-width rows (icon + title | description + tags | arrow)
 2. Work      -> website showcase cards (browser mockup, link, stack) instead of project timeline
 3. About     -> profile card + 3 principle blocks + wide quote
Edit the `websites` array in the output file to add your real sites.
Run recolor.py AFTER this if you want the orange palette.
"""
import re, sys

src = sys.argv[1]
text = open(src, encoding="utf-8").read()


def sub(pattern, new, label, flags=re.S):
    global text
    text, n = re.subn(pattern, lambda m: new, text, count=1, flags=flags)
    print(("OK   " if n else "MISS ") + label)


# ---------------------------------------------------------------- CSS
CSS = r'''
  /* ===== SERVICES: full-width rows ===== */
  .aq-svc-list{ display:flex; flex-direction:column; gap:14px; }
  .aq-svc-row{ display:grid; grid-template-columns:minmax(230px,.8fr) 1.5fr auto; gap:30px; align-items:center; background:var(--card); border:1px solid var(--card-border); border-radius:22px; padding:26px 30px; backdrop-filter:blur(14px); transition:transform .35s cubic-bezier(.2,.8,.2,1),border-color .35s,box-shadow .35s; }
  .aq-svc-row:hover{ border-color:rgba(52,227,214,.35); transform:translateX(6px); box-shadow:0 18px 44px var(--shadow); }
  .aq-svc-head{ display:flex; align-items:center; gap:16px; }
  .aq-svc-icon{ width:54px; height:54px; border-radius:16px; flex-shrink:0; display:grid; place-items:center; font-size:26px; background:linear-gradient(135deg,rgba(139,124,255,.15),rgba(52,227,214,.12)); border:1px solid rgba(139,124,255,.25); }
  .aq-svc-title{ font-family:var(--display); font-size:21px; font-weight:700; line-height:1.2; margin:0; }
  .aq-svc-desc{ margin:0 0 14px; font-size:14.5px; line-height:1.7; color:var(--muted); max-width:60ch; }
  .aq-svc-tags{ display:flex; flex-wrap:wrap; gap:8px; }
  .aq-svc-arrow{ width:44px; height:44px; border-radius:50%; border:1px solid var(--card-border); display:grid; place-items:center; color:var(--muted); transition:all .3s; }
  .aq-svc-row:hover .aq-svc-arrow{ background:var(--cyan); border-color:var(--cyan); color:#06201d; transform:rotate(-45deg); }
  @media (max-width:900px){ .aq-svc-row{ grid-template-columns:1fr; gap:16px; padding:22px 20px; } .aq-svc-arrow{ display:none; } .aq-svc-row:hover{ transform:translateY(-4px); } }

  /* ===== WEBSITES: showcase cards ===== */
  .aq-web-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
  @media (max-width:1100px){ .aq-web-grid{ grid-template-columns:repeat(2,1fr); } }
  @media (max-width:640px){ .aq-web-grid{ grid-template-columns:1fr; } }
  .aq-web-card{ display:flex; flex-direction:column; height:100%; background:var(--card); border:1px solid var(--card-border); border-radius:22px; overflow:hidden; backdrop-filter:blur(14px); transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s; }
  .aq-web-card:hover{ transform:translateY(-6px); border-color:rgba(52,227,214,.35); box-shadow:0 22px 50px var(--shadow); }
  .aq-web-shot{ padding:14px 14px 0; }
  .aq-browser{ border-radius:12px 12px 0 0; overflow:hidden; border:1px solid var(--card-border); border-bottom:none; background:var(--bg-2); }
  .aq-browser-bar{ display:flex; align-items:center; gap:6px; padding:9px 12px; border-bottom:1px solid var(--card-border); }
  .aq-browser-bar i{ width:8px; height:8px; border-radius:50%; background:#FF7A68; }
  .aq-browser-bar i:nth-child(2){ background:#FFC15E; }
  .aq-browser-bar i:nth-child(3){ background:#34D399; }
  .aq-browser-url{ margin-left:10px; flex:1; min-width:0; font:500 10.5px var(--mono); color:var(--muted); background:var(--chip); border-radius:6px; padding:4px 10px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .aq-browser-view{ position:relative; aspect-ratio:16/10; overflow:hidden; }
  .aq-browser-view img{ width:100%; height:100%; object-fit:cover; object-position:top; display:block; transition:transform 6s ease; }
  .aq-web-card:hover .aq-browser-view img{ transform:scale(1.06); }
  .aq-mock{ position:absolute; inset:0; padding:14px; display:flex; flex-direction:column; gap:8px; background:linear-gradient(135deg,var(--c1),var(--c2)); }
  .aq-mock-nav{ display:flex; justify-content:space-between; align-items:center; }
  .aq-mock-logo{ width:34px; height:7px; border-radius:4px; background:rgba(255,255,255,.92); }
  .aq-mock-links{ display:flex; gap:6px; }
  .aq-mock-links i{ width:16px; height:5px; border-radius:3px; background:rgba(255,255,255,.55); }
  .aq-mock-h{ margin-top:14px; width:64%; height:12px; border-radius:6px; background:#fff; }
  .aq-mock-h.s{ width:46%; margin-top:0; }
  .aq-mock-p{ width:72%; height:5px; border-radius:3px; background:rgba(255,255,255,.6); }
  .aq-mock-btn{ width:58px; height:16px; border-radius:8px; background:rgba(255,255,255,.95); margin-top:4px; }
  .aq-mock-cards{ margin-top:auto; display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
  .aq-mock-cards i{ height:32px; border-radius:7px; background:rgba(255,255,255,.2); border:1px solid rgba(255,255,255,.3); }
  .aq-web-body{ display:flex; flex-direction:column; gap:10px; padding:22px 22px 24px; flex:1; }
  .aq-web-cat{ font:600 11px var(--mono); letter-spacing:.06em; text-transform:uppercase; color:var(--amber); }
  .aq-web-name{ font-family:var(--display); font-size:21px; font-weight:700; line-height:1.25; margin:0; }
  .aq-web-desc{ font-size:14px; line-height:1.7; color:var(--muted); margin:0; }
  .aq-web-foot{ margin-top:auto; padding-top:16px; border-top:1px dashed var(--card-border); display:flex; flex-direction:column; gap:14px; }
  .aq-web-link{ display:inline-flex; align-items:center; gap:6px; align-self:flex-start; font:700 13.5px var(--body); color:var(--cyan); text-decoration:none; }
  .aq-web-link:hover{ text-decoration:underline; }

  /* ===== ABOUT: profile + principles ===== */
  .aq-about2{ display:grid; grid-template-columns:.9fr 1.3fr; gap:28px; align-items:start; }
  @media (max-width:900px){ .aq-about2{ grid-template-columns:1fr; } }
  .aq-about-sticky{ position:sticky; top:110px; }
  @media (max-width:900px){ .aq-about-sticky{ position:static; } }
  .aq-profile{ display:flex; align-items:center; gap:16px; padding-bottom:20px; margin-bottom:6px; border-bottom:1px dashed var(--card-border); }
  .aq-profile-mono{ width:64px; height:64px; border-radius:20px; display:grid; place-items:center; background:linear-gradient(135deg,var(--violet),var(--cyan)); font:700 20px var(--mono); color:#fff; flex-shrink:0; }
  .aq-profile-name{ font-family:var(--display); font-size:22px; font-weight:700; }
  .aq-profile-role{ font:500 12px var(--mono); color:var(--muted); margin-top:3px; }
  .aq-principles{ display:flex; flex-direction:column; gap:16px; }
  .aq-principle{ display:flex; gap:18px; align-items:flex-start; background:var(--card); border:1px solid var(--card-border); border-radius:20px; padding:24px 26px; backdrop-filter:blur(14px); transition:all .3s; }
  .aq-principle:hover{ border-color:rgba(139,124,255,.3); transform:translateY(-3px); }
  .aq-principle-icon{ width:46px; height:46px; border-radius:14px; flex-shrink:0; display:grid; place-items:center; font-size:22px; background:linear-gradient(135deg,rgba(139,124,255,.15),rgba(52,227,214,.12)); border:1px solid rgba(139,124,255,.25); }
  .aq-principle h3{ font-family:var(--display); font-size:19px; margin:0 0 6px; }
  .aq-principle p{ margin:0; font-size:14.5px; line-height:1.75; color:var(--muted); }
  .aq-principle strong{ color:var(--text); font-weight:600; }
  .aq-about-quote-wide{ margin-top:28px; text-align:center; padding:34px 28px; }
  .aq-about-quote-wide blockquote{ font-size:19px; max-width:58ch; margin:0 auto; }

  /* light mode for the new blocks */
  .aq-root.aq-light .aq-svc-row,
  .aq-root.aq-light .aq-web-card,
  .aq-root.aq-light .aq-principle{ background:#fff; border:1px solid rgba(60,50,140,.12); box-shadow:0 1px 2px rgba(20,22,31,.04),0 10px 30px rgba(60,50,140,.08); }
  .aq-root.aq-light .aq-svc-row:hover,
  .aq-root.aq-light .aq-web-card:hover{ border-color:rgba(123,108,255,.45); box-shadow:0 2px 4px rgba(20,22,31,.05),0 24px 50px rgba(60,50,140,.16); }
  .aq-root.aq-light .aq-browser{ background:#fff; }
  .aq-root.aq-light .aq-web-cat{ color:#8A5A0B; }
  .aq-root.aq-light .aq-svc-arrow{ border-color:rgba(20,22,31,.2); }
  .aq-root.aq-light .aq-svc-row:hover .aq-svc-arrow{ color:#fff; }
  .aq-root.aq-light .aq-profile-mono{ color:#fff; }
'''
sub(r"\n`;\n\n// ===== AGENCY SETTINGS", "\n" + CSS + "`;\n\n// ===== AGENCY SETTINGS", "CSS added")

# ---------------------------------------------------------------- DATA
DATA = r'''const services = [
  { title: "Web apps & websites", icon: "🎨", desc: "Fast, responsive websites and web apps that look sharp on every screen and are built to rank and convert.", tags: ["React.js", "Landing pages", "Admin dashboards", "SEO-ready", "Mobile-responsive"] },
  { title: "Backend & APIs", icon: "⚙️", desc: "Reliable server-side systems: clean REST APIs, multi-tenant architecture and real-time features.", tags: ["Spring Boot", "Node.js / Express", "REST APIs", "Multi-tenant systems", "Real-time notifications"] },
  { title: "Systems integration", icon: "🔗", desc: "We connect separate platforms, partners and third-party services so they behave like one product.", tags: ["Loyalty platforms", "Partner & merchant APIs", "Third-party services", "Legacy refactoring"] },
  { title: "AI & computer vision", icon: "🧠", desc: "Trained models turned into usable web apps, with uploads, result views and downloadable reports.", tags: ["Image segmentation", "YOLOv8 / v11", "Mask R-CNN", "Model-to-web apps", "PDF reports"] },
];

// ===== WEBSITES (edit these: replace name, url, desc, stack; add image: "/shots/site.png" for a real screenshot) =====
const websites = [
  { name: "Corporate & Tax Consultancy", category: "Corporate website", url: "https://example.com", desc: "Full-stack portal for NTN registration, SECP filing and visa consultation, with an admin panel and live notifications.", stack: ["React.js", "Spring Boot", "Firebase"], c1: "#0F8F86", c2: "#0B4F4A", image: "" },
  { name: "Your website name", category: "Business landing page", url: "https://example.com", desc: "Short line about what the site does and who it is for.", stack: ["React.js", "Tailwind CSS"], c1: "#F07A2A", c2: "#B8431A", image: "" },
  { name: "Your website name", category: "E-commerce store", url: "https://example.com", desc: "Short line about what the site does and who it is for.", stack: ["Node.js", "MongoDB"], c1: "#1FA06A", c2: "#0E5C3C", image: "" },
  { name: "Your website name", category: "Portfolio website", url: "https://example.com", desc: "Short line about what the site does and who it is for.", stack: ["React.js", "Firebase"], c1: "#E0556B", c2: "#8E2438", image: "" },
  { name: "Your website name", category: "Admin dashboard", url: "https://example.com", desc: "Short line about what the site does and who it is for.", stack: ["React.js", "Spring Boot", "MySQL"], c1: "#C98A2B", c2: "#7A4A0B", image: "" },
  { name: "Your website name", category: "Web app", url: "https://example.com", desc: "Short line about what the site does and who it is for.", stack: ["MERN", "PostgreSQL"], c1: "#2A9D8F", c2: "#264653", image: "" },
];

const aboutPoints = [
  { icon: "🔗", title: "Systems integration is our strength", text: "We connect independent platforms, REST APIs, loyalty engines and computer-vision pipelines into <b>one dependable product</b>, across fintech-adjacent, legal and applied-AI work." },
  { icon: "🧱", title: "Clean, maintainable code", text: "<b>Clean architecture</b> backed by SonarQube inspections, CI/CD pipelines and Agile delivery, so your product stays easy to change." },
  { icon: "🤝", title: "You work with the builder", text: "The studio is led by <b>Areeba Qamer</b>, a full-stack engineer in <b>React.js, Spring Boot, Node.js and applied AI</b>. No account managers in between." },
];

const processSteps'''
sub(r"const services = \[.*?\n\];\n\nconst projects = \[.*?\n\];\n\nconst processSteps", DATA, "data replaced")

# ---------------------------------------------------------------- COMPONENTS
COMP = r'''function ServiceRow({ icon, title, desc, tags }) {
  const spotlight = useSpotlight();
  return (
    <div className={`aq-svc-row ${spotlight.className}`} onMouseMove={spotlight.onMouseMove}>
      <div className="aq-svc-head">
        <div className="aq-svc-icon">{icon}</div>
        <h3 className="aq-svc-title">{title}</h3>
      </div>
      <div>
        <p className="aq-svc-desc">{desc}</p>
        <div className="aq-svc-tags">{tags.map((t) => <span className="aq-skill-tag" key={t}>{t}</span>)}</div>
      </div>
      <span className="aq-svc-arrow" aria-hidden="true"><ArrowIcon /></span>
    </div>
  );
}

function WebsiteCard({ site }) {
  const spotlight = useSpotlight();
  let host = site.url;
  try { host = new URL(site.url).hostname.replace(/^www\./, ""); } catch (e) { /* keep raw url */ }
  return (
    <article className={`aq-web-card ${spotlight.className}`} onMouseMove={spotlight.onMouseMove}>
      <div className="aq-web-shot">
        <div className="aq-browser">
          <div className="aq-browser-bar"><i /><i /><i /><span className="aq-browser-url">{host}</span></div>
          <div className="aq-browser-view">
            {site.image ? (
              <img src={site.image} alt={`${site.name} homepage`} loading="lazy" />
            ) : (
              <div className="aq-mock" style={{ "--c1": site.c1, "--c2": site.c2 }} aria-hidden="true">
                <div className="aq-mock-nav"><span className="aq-mock-logo" /><div className="aq-mock-links"><i /><i /><i /></div></div>
                <div className="aq-mock-h" /><div className="aq-mock-h s" />
                <div className="aq-mock-p" />
                <div className="aq-mock-btn" />
                <div className="aq-mock-cards"><i /><i /><i /></div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="aq-web-body">
        <div className="aq-web-cat">{site.category}</div>
        <h3 className="aq-web-name">{site.name}</h3>
        <p className="aq-web-desc">{site.desc}</p>
        <div className="aq-web-foot">
          <div className="aq-svc-tags">{site.stack.map((s) => <span className="aq-stack-chip" key={s}>{s}</span>)}</div>
          {site.url && <a className="aq-web-link" href={site.url} target="_blank" rel="noopener noreferrer">Visit website <ArrowIcon /></a>}
        </div>
      </div>
    </article>
  );
}

const CopyIcon'''
sub(r"function ProjectItem\(\{ job \}\) \{.*?\n\}\n\nconst CopyIcon", COMP, "components replaced")

# ---------------------------------------------------------------- SECTIONS JSX
sub(r'<div className="aq-skills-grid">\s*\{services\.map\(.*?\)\}\s*</div>',
    '<div className="aq-svc-list">\n              {services.map((s) => <Reveal key={s.title}><ServiceRow {...s} /></Reveal>)}\n            </div>',
    "services section")

sub(r'>Selected work</Reveal>', '>Websites</Reveal>', "work label", flags=0)
sub(r'Projects we have shipped, and what we owned\.', 'Websites we have designed and built.', "work title", flags=0)
sub(r'<div className="aq-timeline">\s*\{projects\.map\(.*?\)\}\s*</div>',
    '<div className="aq-web-grid">\n              {websites.map((w, i) => <Reveal key={w.name + i}><WebsiteCard site={w} /></Reveal>)}\n            </div>',
    "work grid")

ABOUT = r'''<div className="aq-about2">
              <Reveal className="aq-about-sticky">
                <AboutCard>
                  <div className="aq-profile">
                    <span className="aq-profile-mono">{AGENCY.initials}</span>
                    <div>
                      <div className="aq-profile-name">Areeba Qamer</div>
                      <div className="aq-profile-role">Founder · Full-stack engineer</div>
                    </div>
                  </div>
                  <ul className="aq-about-facts">
                    <li><span className="aq-fact-label">Based in</span><span className="aq-fact-value">Lahore, Pakistan</span></li>
                    <li><span className="aq-fact-label">Works with</span><span className="aq-fact-value">Clients worldwide, remote</span></li>
                    <li><span className="aq-fact-label">Experience</span><span className="aq-fact-value">2+ years</span></li>
                    <li><span className="aq-fact-label">Projects</span><span className="aq-fact-value">4+ shipped</span></li>
                    <li><span className="aq-fact-label">Core stack</span><span className="aq-fact-value">React · Spring Boot · Node.js</span></li>
                  </ul>
                </AboutCard>
              </Reveal>
              <div className="aq-principles">
                {aboutPoints.map((p) => (
                  <Reveal key={p.title}>
                    <div className="aq-principle">
                      <span className="aq-principle-icon" aria-hidden="true">{p.icon}</span>
                      <div>
                        <h3>{p.title}</h3>
                        <p dangerouslySetInnerHTML={{ __html: p.text.replace(/<b>/g, "<strong>").replace(/<\/b>/g, "</strong>") }} />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal>
              <div className="aq-about-quote aq-about-quote-wide">
                <blockquote>&ldquo;The best code is the one that makes the complex feel simple: connecting systems, people and ideas.&rdquo;</blockquote>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="aq-section" id="stack">'''
sub(r'<div className="aq-about-grid">.*?</div>\s*</div>\s*</section>\s*<section className="aq-section" id="stack">', ABOUT, "about section")

out = re.sub(r"\.jsx?$", "", src) + ".patched.jsx"
open(out, "w", encoding="utf-8").write(text)
print("->", out)