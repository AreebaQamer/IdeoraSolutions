import { useState, useEffect } from "react";
import { navigate, readRoute } from "../utils/routing";

const OWN_PATH = /^\/(process|services\/[^/]+)\/?$/;

function currentRoute() {
  const path = window.location.pathname;
  if (/^\/process\/?$/.test(path)) return { name: "process" };
  const match = path.match(/^\/services\/([^/]+)\/?$/);
  if (match) return { name: "service", slug: decodeURIComponent(match[1]) };
  return readRoute();
}

export default function useRoute() {
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    // old "#/about" style links are turned into "/about"
    if (window.location.hash.startsWith("#/")) window.history.replaceState({}, "", window.location.hash.slice(1));
    const onChange = () => setRoute(currentRoute());
    onChange();
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest && e.target.closest('a[href^="/"]');
      if (!link || link.target === "_blank") return;
      e.preventDefault();
      const href = link.getAttribute("href");
      if (OWN_PATH.test(href)) {
        window.history.pushState({}, "", href);
        onChange();
        return;
      }
      navigate(href);
    };
    window.addEventListener("popstate", onChange);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onChange);
      document.removeEventListener("click", onClick);
    };
  }, []);
  useEffect(() => {
    if (route.anchor) {
      requestAnimationFrame(() => {
        const el = document.getElementById(route.anchor);
        if (el) el.scrollIntoView();
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [route]);
  return route;
}