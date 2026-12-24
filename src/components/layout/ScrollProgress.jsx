import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const fillRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const height = doc.scrollHeight - doc.clientHeight;
      const pct = height > 0 ? doc.scrollTop / height : 0;
      if (fillRef.current) fillRef.current.style.setProperty("--scroll-pct", pct.toFixed(4));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="aq-scroll-progress" aria-hidden="true">
      <div ref={fillRef} className="aq-scroll-progress-fill" />
    </div>
  );
}
