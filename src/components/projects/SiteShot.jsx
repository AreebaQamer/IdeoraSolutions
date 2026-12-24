import { useState } from "react";

// Browser-frame preview: gradient mock-up underneath, live screenshot on top when it loads.
export default function SiteShot({ project, tall }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const src = project.image || ("https://s.wordpress.com/mshots/v1/" + encodeURIComponent(project.url) + "?w=1200&h=750");
  return (
    <div className={"aq-browser " + (tall ? "aq-browser-tall" : "")}>
      <div className="aq-browser-bar"><i /><i /><i /></div>
      <div className="aq-browser-view">
        <div className="aq-mock" style={{ "--c1": project.c1, "--c2": project.c2 }} aria-hidden="true">
          <div className="aq-mock-nav"><span className="aq-mock-logo" /><div className="aq-mock-links"><i /><i /><i /></div></div>
          <div className="aq-mock-h" /><div className="aq-mock-h s" />
          <div className="aq-mock-p" />
          <div className="aq-mock-btn" />
          <div className="aq-mock-cards"><i /><i /><i /></div>
          <span className="aq-mock-name">{project.name}</span>
        </div>
        {!failed && (
          <img
            className={loaded ? "aq-shot-in" : ""}
            src={src}
            alt={project.name + " homepage preview"}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
