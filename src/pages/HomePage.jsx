import CtaBand from "../components/common/CtaBand";
import HomeHero from "../components/hero/HomeHero";
import HomeProcess from "../components/home/HomeProcess";
import HomeStack from "../components/home/HomeStack";
import RecentWork from "../components/home/RecentWork";
import ServicesSection from "../components/home/ServicesSection";

export default function HomePage({ openContact }) {
  return (
    <>
      <HomeHero />
      <ServicesSection />
      <RecentWork />
      <HomeProcess />
      <HomeStack />
      <CtaBand openContact={openContact} title="Let's build something lovely together." text="Tell us about your idea over a free 30-minute call. No pressure, no jargon, just a clear plan and a fixed quote." />
    </>
  );
}
