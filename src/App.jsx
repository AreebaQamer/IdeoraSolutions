import { useState, useEffect } from "react";
import CinematicBackground from "./components/background/CinematicBackground";
import ContactSection from "./components/contact/ContactSection";
import QuoteModal from "./components/contact/QuoteModal";
import MobileMenu from "./components/layout/MobileMenu";
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import SiteFooter from "./components/layout/SiteFooter";
import { AGENCY } from "./config/agency";
import useContactForm from "./hooks/useContactForm";
import useQuoteModal from "./hooks/useQuoteModal";
import useRoute from "./hooks/useRoute";
import useTheme from "./hooks/useTheme";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import ProjectPage from "./pages/ProjectPage";
import IndustriesPage from "./pages/IndustriesPage";
import IndustryPage from "./pages/IndustryPage";
import PlanPage from "./pages/PlanPage";
import ProcessPage from "./pages/ProcessPage";
import ProjectsPage from "./pages/ProjectsPage";
import ServicePage from "./pages/ServicePage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import { styles } from "./styles";

export default function AgencyPortfolio() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { contactOpen, setContactOpen, sent, form, openContact, setModalField, handleModalSubmit } = useQuoteModal();
  const contact = useContactForm();
  const [menuOpen, setMenuOpen] = useState(false);
  const route = useRoute();

  // /services/<id> ko seedha URL se pehchante hain
  const serviceSlug = window.location.pathname.match(/^\/services\/([^/]+)\/?$/)?.[1];
  const page = serviceSlug ? "service" : route.name;

  // close menus whenever the route changes
  useEffect(() => { setMenuOpen(false); }, [route]);

  const goHome = (e) => {
    if (page === "home") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };

  return (
    <div className={`aq-root ${resolvedTheme === "light" ? "aq-light" : ""}`}>
      <style>{styles}</style>
      <ScrollProgress />

      <div className="aq-bg-container" aria-hidden="true">
        <CinematicBackground video={AGENCY.bgVideo} />
      </div>

      <div className="aq-content">
        <Navbar route={route} goHome={goHome} theme={theme} setTheme={setTheme} menuOpen={menuOpen} setMenuOpen={setMenuOpen} openContact={openContact} />
        {menuOpen && <MobileMenu goHome={goHome} theme={theme} setTheme={setTheme} />}

        {page === "services" && <ServicePage openContact={openContact} />}
        {page === "service" && <ServiceDetailPage key={serviceSlug} slug={serviceSlug} openContact={openContact} />}
        {page === "process" && <ProcessPage openContact={openContact} />}
        {page === "plan" && <PlanPage slug={route.slug} openContact={openContact} />}
        {page === "projects" && <ProjectsPage openContact={openContact} />}
        {page === "about" && <AboutPage openContact={openContact} />}
        {page === "project" && <ProjectPage slug={route.slug} openContact={openContact} />}
        {page === "industries" && <IndustriesPage openContact={openContact} />}
        {page === "industry" && <IndustryPage slug={route.slug} openContact={openContact} />}
        {page === "home" && <HomePage openContact={openContact} />}

        {(page === "home" || page === "contact") && <ContactSection {...contact} />}

        <SiteFooter />
      </div>

      {contactOpen && (
        <QuoteModal setContactOpen={setContactOpen} sent={sent} form={form} setModalField={setModalField} handleModalSubmit={handleModalSubmit} />
      )}
    </div>
  );
}