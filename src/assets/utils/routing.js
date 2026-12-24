import { siteProjects } from "../data/projects";
import { servicePages } from "../data/services";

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
  if (h.startsWith("/services/")) {
    const slug = h.split("/")[2];
    if (servicePages.some((s) => s.slug === slug)) return { name: "service", slug };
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
  return parseRoute(path || window.location.hash);
}
