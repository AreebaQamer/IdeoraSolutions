import Crumbs from "../components/common/Crumbs";
import CtaBand from "../components/common/CtaBand";
import Reveal from "../components/common/Reveal";
import SectionHead from "../components/common/SectionHead";
import { serviceSections, legacyServiceAnchors } from "../data/servicesOverview";

// Har service ke example use cases. Apne hisaab se badlein.
const useCases = {
  "ai-development": ["Forecasting demand or sales", "Sorting and reading documents", "Spotting defects or objects in images"],
  "generative-ai": ["A support assistant on your website", "Staff search across company documents", "Drafting replies and reports for review"],
  "ai-agents": ["Qualifying and routing new leads", "Follow-up emails and WhatsApp messages", "Moving data between tools"],
  "data-engineering": ["One clean source for reporting", "Search over large document sets", "Keeping live models healthy"],
  "web-app": ["A company website that brings enquiries", "A customer portal", "An internal admin dashboard"],
  "mobile-app": ["A booking or ordering app", "An app for field teams", "A companion app for your web product"],
  "custom-software": ["Replacing spreadsheet workflows", "Connecting separate systems", "Updating an ageing tool"],
  "ui-ux": ["Testing a new product idea", "Redesigning a confusing screen", "Building a shared design system"],
  "brand-identity": ["Launching a new business", "Refreshing an old look", "Keeping social media consistent"],
  "motion-design": ["Explaining a feature", "Smoother app interactions", "Animated website sections"],
  ecommerce: ["Launching an online store", "Improving checkout", "Keeping stock and orders in step"],
  "web-scraping": ["Price and market monitoring", "Building research datasets", "Feeding dashboards automatically"],
  branding: ["A new logo and identity", "Pitch decks and brochures", "Campaign creatives"],
  saas: ["Turning a service into a product", "Adding subscriptions", "Giving each customer a secure account"],
  startup: ["Validating an idea with an MVP", "Choosing a tech stack", "Planning the first release"],
};

const steps = [
  ["Discover", "We talk through your goal, users and limits, then agree what success means."],
  ["Plan & design", "Scope, screens and technical approach are written down before building."],
  ["Build", "Work is delivered in small pieces so you can review and change direction early."],
  ["Launch & support", "We test, release and help you keep it running."],
];

const deliverables = [
  ["Clear scope", "A written summary of what will be built, what will not, and in what order."],
  ["Working previews", "Regular demos so you can try the work and give feedback."],
  ["Source code & files", "The code, designs and assets agreed for the project, handed over in order."],
  ["Documentation", "Simple notes on setup, use and maintenance."],
];

const needs = [
  ["Your goal", "The problem you want to solve and how you will know it is solved."],
  ["Current setup", "Any website, app, tools or data you already use."],
  ["A contact person", "Someone who can answer questions and review progress."],
  ["Timeline & budget", "Even a rough range helps us suggest the right approach."],
];

const faqs = [
  ["How do we start?", "Send a short description of what you need. We reply with questions and a suggested next step."],
  ["How long will it take?", "It depends on scope. We give an estimate after understanding the requirements."],
  ["How is it priced?", "Choose a fixed price, a dedicated team or a discovery workshop."],
  ["Can we change things during the project?", "Yes. We discuss the effect on time and cost first, then agree the change."],
  ["What happens after launch?", "We can agree support and improvements based on what you need."],
  ["Can you work with our existing system?", "Usually yes. We first review what you have and how it can be connected."],
];

const css = `
.aq-sd-actions{ display:flex; flex-wrap:wrap; gap:12px; margin-top:26px; }
.aq-sd-icon{ width:72px; height:72px; display:grid; place-items:center; font-size:34px; border-radius:22px; background:var(--chip); border:1px solid var(--card-border); margin-bottom:18px; animation:aq-sd-float 4s ease-in-out infinite; }
.aq-sd-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:18px; }
.aq-sd-grid > div{ display:flex; }
.aq-sd-card{ width:100%; padding:24px; border-radius:20px; background:var(--card); border:1px solid var(--card-border); transition:transform .3s,border-color .3s,box-shadow .3s; }
.aq-sd-card:hover{ transform:translateY(-6px); border-color:var(--cyan); box-shadow:0 20px 44px var(--shadow); }
.aq-sd-num{ font:700 13px var(--mono); color:var(--cyan); }
.aq-sd-card h3{ margin:10px 0 8px; font:700 18px/1.3 var(--display); }
.aq-sd-card p{ margin:0; font-size:14px; line-height:1.7; color:var(--muted); }
.aq-sd-faq{ max-width:820px; display:grid; gap:12px; }
.aq-sd-faq details{ padding:18px 22px; border-radius:16px; background:var(--card); border:1px solid var(--card-border); }
.aq-sd-faq summary{ cursor:pointer; font-weight:600; }
.aq-sd-faq p{ margin:12px 0 0; color:var(--muted); line-height:1.7; }
@keyframes aq-sd-float{ 50%{ transform:translateY(-8px); } }
@media (prefers-reduced-motion:reduce){ .aq-sd-icon{ animation:none; } .aq-sd-card{ transition:none; } }
`;

function Cards({ list }) {
  return (
    <div className="aq-sd-grid">
      {list.map(([title, text], i) => (
        <Reveal key={title}>
          <article className="aq-sd-card">
            <span className="aq-sd-num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            {text && <p>{text}</p>}
          </article>
        </Reveal>
      ))}
    </div>
  );
}

function Block({ title, text, children }) {
  return (
    <section className="aq-section">
      <div className="aq-wrap">
        <SectionHead title={title} text={text} />
        {children}
      </div>
    </section>
  );
}

export default function ServiceDetailPage({ slug: urlSlug, openContact }) {
  const slug = legacyServiceAnchors[urlSlug] || urlSlug;
  const section = serviceSections.find((s) => s.services.some((x) => x.id === slug));
  const service = section?.services.find((x) => x.id === slug);

  if (!service) {
    return (
      <main className="aq-page">
        <Block title="Service not found"><a href="/services">See all services</a></Block>
      </main>
    );
  }

  const related = section.services.filter((x) => x.id !== slug);
  const cases = useCases[slug] || [];

  return (
    <main className="aq-page">
      <style>{css}</style>

      <section className="aq-page-hero aq-page-hero-slim">
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]} />
          <div className="aq-sd-icon" aria-hidden="true">{service.icon}</div>
          <h1><span className="aq-grad-text">{service.title}</span></h1>
          <p className="aq-ph-lead">{service.text}</p>
          <div className="aq-sd-actions">
            <button type="button" className="aq-btn-grad" onClick={() => openContact()}>Start a project</button>
            <a className="aq-btn-outline" href="/projects">See our projects</a>
          </div>
        </div>
      </section>

      <Block title="What’s included" text={section.intro}>
        <Cards list={service.items.map((x) => [x.name, x.text])} />
      </Block>

      {cases.length > 0 && (
        <Block title="Where it helps" text="Examples of what this service can be used for.">
          <Cards list={cases.map((c) => [c])} />
        </Block>
      )}

      <Block title="How we work" text="Four clear steps from idea to launch.">
        <Cards list={steps} />
      </Block>

      <Block title="What you get" text="What we aim to hand over with a project.">
        <Cards list={deliverables} />
      </Block>

      <Block title="What we need from you" text="A few things that help us start well.">
        <Cards list={needs} />
      </Block>

      <Block title="Common questions">
        <div className="aq-sd-faq">
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </Block>

      {related.length > 0 && (
        <Block title={"More in " + section.title}>
          <nav className="aq-sv-jump" style={{ justifyContent: "flex-start" }} aria-label="Related services">
            {related.map((r) => <a key={r.id} href={"/services/" + r.id}>{r.title}</a>)}
          </nav>
        </Block>
      )}

      <CtaBand openContact={openContact} title={"Need help with " + service.title + "?"} />
    </main>
  );
}