import { useState, useEffect, useRef } from "react";
import SceneDeveloper from "./SceneDeveloper";
import SceneWriter from "./SceneWriter";

const STAGE_MS = 9000;

const BAR_H = [38, 55, 42, 70, 58, 82, 96];

export default function HeroStage() {
  const ref = useRef(null);
  const [scene, setScene] = useState(0);
  const reduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.setProperty("--px", cx.toFixed(3));
      el.style.setProperty("--py", cy.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMove); };
  }, [reduced]);

  // auto-advance; the timer restarts whenever the scene changes (including a manual click on a dot)
  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setScene((s) => (s + 1) % 2), STAGE_MS);
    return () => clearTimeout(t);
  }, [scene, reduced]);

  const labels = ["Building your product", "Automating the busywork"];

  return (
    <div className="aq-hero-scene" ref={ref}>
      <div className="aq-scene-ring" />
      <div className="aq-scene-ring r2" />

      <div className="aq-scene-stage" aria-hidden="true">
        <div className={"aq-stage-layer " + (scene === 0 ? "aq-on" : "")}>
          <div className="aq-scene-halo" />
          <SceneDeveloper />
        </div>
        <div className={"aq-stage-layer " + (scene === 1 ? "aq-on" : "")}>
          <div className="aq-scene-halo aq-halo-warm" />
          <SceneWriter />
        </div>
      </div>

      {/* scene 1 cards */}
      <div className={"aq-stage-cards " + (scene === 0 ? "aq-on" : "")} aria-hidden="true">
        <div className="aq-glass-pos" style={{ left: "-7%", top: "3%", "--dx": 30, "--dy": 18 }}>
          <div className="aq-glass">
            <span className="aq-glass-ic ok">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
            </span>
            <span><b>Build passed</b><small>deploy · 1.2s</small></span>
          </div>
        </div>
        <div className="aq-glass-pos" style={{ right: "-6%", top: "17%", "--dx": 36, "--dy": 22 }}>
          <div className="aq-glass" style={{ animationDelay: "-2s" }}>
            <span className="aq-glass-ic api">API</span>
            <span><b>200 OK</b><small>24 ms</small></span>
            <svg className="aq-spark-svg" width="70" height="26" viewBox="0 0 80 28">
              <polyline points="0,22 12,18 24,20 36,10 48,14 60,6 72,9 80,3" fill="none" stroke="#34E3D6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="aq-glass-pos" style={{ right: "2%", bottom: "2%", "--dx": 22, "--dy": 12 }}>
          <div className="aq-glass aq-glass-users" style={{ animationDelay: "-4s" }}>
            <div className="aq-users-top"><small>Core Web Vitals</small><b>All green <em>✓</em></b></div>
            <div className="aq-bars">
              {BAR_H.map((h, i) => <i key={i} style={{ "--h": h + "%", animationDelay: i * 0.18 + "s" }} />)}
            </div>
          </div>
        </div>
        <div className="aq-glass-pos" style={{ left: "6%", bottom: "-2%", "--dx": 40, "--dy": 24 }}>
          <div className="aq-glass aq-glass-chip" style={{ animationDelay: "-1s" }}>&lt;/&gt; Web</div>
        </div>
        <div className="aq-glass-pos" style={{ left: "46%", top: "-6%", "--dx": 26, "--dy": 30 }}>
          <div className="aq-glass aq-glass-chip" style={{ animationDelay: "-3s" }}>📱 Mobile app</div>
        </div>
      </div>

      {/* scene 2 cards */}
      <div className={"aq-stage-cards " + (scene === 1 ? "aq-on" : "")} aria-hidden="true">
        <div className="aq-glass-pos" style={{ left: "-8%", top: "2%", "--dx": 30, "--dy": 18 }}>
          <div className="aq-glass aq-glass-doc">
            <div className="aq-doc-top"><span className="aq-doc-dot" />prompt.md</div>
            <div className="aq-doc-lines">
              {[88, 70, 94, 56].map((w, i) => <i key={i} style={{ width: w + "%", "--i": i }} />)}
            </div>
          </div>
        </div>
        <div className="aq-glass-pos" style={{ right: "0%", bottom: "5%", "--dx": 36, "--dy": 22 }}>
          <div className="aq-glass" style={{ animationDelay: "-2s" }}>
            <span className="aq-glass-ic ok">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
            </span>
            <span><b>Workflow running</b><small>lead → CRM → reply</small></span>
          </div>
        </div>
        <div className="aq-glass-pos" style={{ left: "6%", bottom: "-2%", "--dx": 40, "--dy": 24 }}>
          <div className="aq-glass aq-glass-chip" style={{ animationDelay: "-1s" }}>🤖 LLM · RAG</div>
        </div>
        <div className="aq-glass-pos" style={{ left: "46%", bottom: "-4%", "--dx": 26, "--dy": 30 }}>
          <div className="aq-glass aq-glass-chip" style={{ animationDelay: "-3s" }}>⚡ n8n · webhooks</div>
        </div>
      </div>

      <div className="aq-stage-nav">
        <div className="aq-stage-dots">
          {labels.map((l, i) => (
            <button key={l} type="button" className={"aq-stage-dot " + (scene === i ? "aq-on" : "")} aria-label={l} onClick={() => setScene(i)} />
          ))}
        </div>
        <span className="aq-stage-caption">{labels[scene]}</span>
      </div>
    </div>
  );
}
