import Crumbs from "../components/common/Crumbs";
import CtaBand from "../components/common/CtaBand";
import SectionHead from "../components/common/SectionHead";
import ProcessTimeline from "../components/home/ProcessTimeline";

export default function ProcessPage({ openContact }) {
  return (
    <main className="aq-page">
      <section className="aq-page-hero aq-page-hero-slim aq-sv-hero">
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Process" }]} />
          <h1>A process built for <span className="aq-grad-text">momentum</span></h1>
          <p className="aq-ph-lead">Clear steps and weekly progress, from the first conversation to launch and beyond.</p>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <SectionHead title="How we work" text="Follow a project from start to finish." />
        </div>
        <ProcessTimeline />
      </section>

      <CtaBand openContact={openContact} title="Ready to start your project?" />
    </main>
  );
}