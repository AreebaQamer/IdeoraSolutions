import { useState, useEffect } from "react";

export default function useCountUp(target, duration = 1400, startDelay = 400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf; let startTime;
    const timeout = setTimeout(() => {
      const step = (ts) => {
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        setValue(Math.round((1 - Math.pow(1 - progress, 3)) * target));
        if (progress < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, startDelay);
    return () => { clearTimeout(timeout); if (raf) cancelAnimationFrame(raf); };
  }, [target]);
  return value;
}
