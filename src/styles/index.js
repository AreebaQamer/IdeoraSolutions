import base from "./base";
import navigationAndHero from "./navigationAndHero";
import sections from "./sections";
import contactAndModal from "./contactAndModal";
import overrides from "./overrides";
import heroEffects from "./heroEffects";
import pages from "./pages";
import homeAndFooter from "./homeAndFooter";
import aboutAndExtras from "./aboutAndExtras";
import services from "./services";
import industries from "./industries";

// Order matters: later files override earlier ones.
export const styles = [
  base,
  navigationAndHero,
  sections,
  contactAndModal,
  overrides,
  heroEffects,
  pages,
  homeAndFooter,
  aboutAndExtras,
  services,
  industries,
].join("");
