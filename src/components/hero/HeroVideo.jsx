import { useEffect, useRef } from "react";

export default function HeroVideo({ src, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.pause(); return; }
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }, [src]);
  return (
    <div className="aq-herovid" aria-hidden="true">
      <video ref={ref} src={src} poster={poster || undefined} autoPlay muted loop playsInline preload="auto" />
      <div className="aq-herovid-veil" />
    </div>
  );
}
