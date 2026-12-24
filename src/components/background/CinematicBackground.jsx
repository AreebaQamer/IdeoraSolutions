// ===== CINEMATIC BACKGROUND (video-style animated backdrop) =====
const SPARKS = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 4.3 + (i % 3) * 7) % 100,
  dur: 9 + ((i * 1.7) % 9),
  delay: -((i * 1.3) % 12),
  dx: ((i % 5) - 2) * 18,
}));

export default function CinematicBackground({ video }) {
  return (
    <div className="aq-cine">
      {video ? (
        <>
          <video className="aq-cine-video" src={video} autoPlay muted loop playsInline preload="auto" />
          <div className="aq-cine-veil" />
        </>
      ) : (
        <>
          <div className="aq-aurora">
            <i className="a1" /><i className="a2" /><i className="a3" /><i className="a4" /><i className="a5" />
          </div>
          <div className="aq-cine-floor" />
          
        </>
      )}
      <div className="aq-cine-vignette" />
    </div>
  );
}
