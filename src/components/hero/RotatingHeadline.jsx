import { useState, useEffect } from "react";
import { heroHeadlines } from "../../data/hero";

export default function RotatingHeadline() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % heroHeadlines.length), 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <h1 className="aq-rotator">
      {heroHeadlines.map(([start, highlight, end], i) => (
        <span key={highlight} className={i === active ? "aq-on" : ""}>
          {start}<span className="aq-grad-text">{highlight}</span>{end}
        </span>
      ))}
    </h1>
  );
}
