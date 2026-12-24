import { useState, useEffect } from "react";

export default function LoopNumber({ value }) {
  const target = parseInt(value, 10);
  const suffix = value.slice(String(target).length);
  const [num, setNum] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setNum(target);
      return;
    }
    let raf, start;
    const tick = (ts) => {
      start ??= ts;
      const t = (ts - start) % 4000;          // poora chakkar: 4 second
      const p = Math.min(t / 1800, 1);        // counting: 1.8 second
      setNum(Math.round((1 - Math.pow(1 - p, 3)) * target));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return <b style={{ fontVariantNumeric: "tabular-nums" }}>{num}{suffix}</b>;
}
