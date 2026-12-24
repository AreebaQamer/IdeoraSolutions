import Reveal from "../common/Reveal";
import HomeServiceCard from "./HomeServiceCard";
import { homeServices } from "../../data/services";

export default function ServicesSection() {
  return (
    <section className="aq-section" id="services">
      <div className="aq-wrap">
        <Reveal className="aq-section-label">Services</Reveal>
        <Reveal><h2 className="aq-section-title">End-to-end digital solutions to <span className="aq-grad-text">scale</span> your business.</h2></Reveal>
        <div className="aq-hs-grid">
          {homeServices.map((item) => <Reveal key={item.title}><HomeServiceCard item={item} /></Reveal>)}
        </div>
      </div>
    </section>
  );
}
