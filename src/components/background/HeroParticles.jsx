import { useEffect, useRef } from "react";

export default function HeroParticles() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas && canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dots = [], raf = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const light = canvas.closest(".aq-light");
      const rgb = light ? "47,107,222" : "52,227,214";
      dots.forEach((d, i) => {
        if (!still) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0 || d.x > w) d.vx *= -1;
          if (d.y < 0 || d.y > h) d.vy *= -1;
        }
        ctx.fillStyle = `rgba(${rgb},.75)`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < dots.length; j++) {
          const dist = Math.hypot(d.x - dots[j].x, d.y - dots[j].y);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(${rgb},${0.28 * (1 - dist / 130)})`;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();
          }
        }
      });
      if (!still) raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(90, Math.round((w * h) / 14000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      }));
      cancelAnimationFrame(raf);
      draw();
    };

    resize();
    let lastWidth = w;
    const onResize = () => {
      if (canvas.clientWidth !== lastWidth) { lastWidth = canvas.clientWidth; resize(); }
    };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);

  return <canvas ref={ref} className="aq-particles" aria-hidden="true" />;
}
