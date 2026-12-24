import { siteProjects } from "../data/projects";
import { industriesList } from "../data/industries";
import { plans } from "../data/plans";
import { legacyServiceAnchors } from "../data/servicesOverview";

// ===== ROUTING (hash based, so it works on any static host) =====
export function parseRoute(hash) {
  const h = (hash || "").replace(/^#/, "");
  if (h === "/contact") return { name: "contact" };
  if (h === "/about") return { name: "about" };
  if (h === "/projects") return { name: "projects" };
  if (h.startsWith("/projects/")) {
    const slug = h.split("/")[2];
    if (siteProjects.some((p) => p.slug === slug)) return { name: "project", slug };
    return { name: "projects" };
  }
  if (h === "/services") return { name: "services", anchor: "" };
  if (h.startsWith("/services/")) {
    const slug = h.split("/")[2];
    return { name: "services", anchor: legacyServiceAnchors[slug] || "" };
  }
  if (h.startsWith("/plans")) {
    const slug = h.split("/")[2];
    if (plans.some((p) => p.slug === slug)) return { name: "plan", slug };
    return { name: "services", anchor: "engage" };
  }
  if (h.startsWith("/industries")) {
    const slug = h.split("/")[2];
    if (industriesList.some((x) => x.slug === slug)) return { name: "industry", slug };
    return { name: "industries" };
  }
  return { name: "home", anchor: h.startsWith("/") ? "" : h };
}

// Move to another page without reloading the site.
export function navigate(to) {
  window.history.pushState({}, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function readRoute() {
  if (typeof window === "undefined") return parseRoute("");
  const path = (window.location.pathname || "/").replace(/\/+$/, "");
  const route = parseRoute(path || window.location.hash);
  // e.g. /services#ai
  if (path && route.name === "services" && window.location.hash) route.anchor = window.location.hash.slice(1);
  return route;
}
