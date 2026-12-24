export default function HomeServiceCard({ item }) {
  const move = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", x + "px");
    el.style.setProperty("--my", y + "px");
    el.style.setProperty("--ry", ((x / r.width - 0.5) * 7).toFixed(2) + "deg");
    el.style.setProperty("--rx", ((0.5 - y / r.height) * 7).toFixed(2) + "deg");
  };
  const leave = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <a className="aq-hs-card" href={"/services/" + item.slug} onMouseMove={move} onMouseLeave={leave}>
      <div className="aq-hs-top">
        <span className="aq-hs-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{item.icon}</svg>
        </span>
        {item.ai && <span className="aq-hs-badge">AI</span>}
      </div>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <span className="aq-hs-more">Learn more <span aria-hidden="true">↗</span></span>
    </a>
  );
}
