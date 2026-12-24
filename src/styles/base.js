const base = `
  @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

  .aq-root{
    --bg:#0B0E17; --bg-2:#0F1220;
    --card:rgba(255,255,255,0.045); --card-border:rgba(255,255,255,0.10);
    --chip:rgba(255,255,255,0.04); --glass:rgba(255,255,255,0.05); --glass-line:rgba(255,255,255,0.08);
    --text:#F3F2FA; --muted:#99A0C2; --grad-edge:#FFFFFF;
    --violet:#4F8CFF; --cyan:#34E3D6; --coral:#FF7A68; --amber:#FFC15E;
    --orb-opacity:.7; --grid-opacity:.08; --shadow:rgba(0,0,0,.3);
    --btn-grad:linear-gradient(135deg,#1FBFB3 0%,#34E3D6 55%,#7DF0E6 100%); --btn-text:#032421; --btn-glow:rgba(52,227,214,.42);
    --display:'Bricolage Grotesque',sans-serif; --body:'Inter',sans-serif; --mono:'JetBrains Mono',monospace;
    position:relative; background:var(--bg); color:var(--text); font-family:var(--body);
    min-height:100vh; overflow-x:hidden; -webkit-font-smoothing:antialiased;
    transition:background .35s ease,color .35s ease;
  }
  .aq-root.aq-light{
    --bg:#F6F6FB; --bg-2:#FFFFFF;
    --card:rgba(255,255,255,0.75); --card-border:rgba(11,14,23,0.10);
    --chip:rgba(11,14,23,0.05); --glass:rgba(255,255,255,0.75); --glass-line:rgba(11,14,23,0.08);
    --text:#14161F; --muted:#4A4D66; --grad-edge:#14161F;
    --violet:#2F6BDE; --cyan:#1FA89D; --coral:#E86A58; --amber:#C98A2B;
    --orb-opacity:.35; --grid-opacity:.05; --shadow:rgba(0,0,0,.08);
  }
  .aq-root *{ box-sizing:border-box; }
  .aq-root a{ color:inherit; }
  .aq-root a:focus-visible,.aq-root button:focus-visible{ outline:2px solid var(--cyan); outline-offset:3px; }
  @media (prefers-reduced-motion: reduce){ .aq-root *{ animation-duration:.001ms !important; transition-duration:.001ms !important; } }

  /* background */
  .aq-bg-container{ position:fixed; inset:0; z-index:0; pointer-events:none; overflow:hidden; }
  .aq-bg-orbs{ position:absolute; inset:0; opacity:var(--orb-opacity); }
  .aq-bg-orb{ position:absolute; border-radius:50%; filter:blur(100px); animation:aq-orb-float 20s ease-in-out infinite alternate; }
  .aq-bg-orb-1{ width:600px; height:600px; background:radial-gradient(circle,rgba(79,140,255,.25),transparent 70%); top:-10%; left:-5%; }
  .aq-bg-orb-2{ width:500px; height:500px; background:radial-gradient(circle,rgba(52,227,214,.18),transparent 70%); bottom:-10%; right:-5%; animation-delay:-7s; }
  .aq-bg-orb-3{ width:400px; height:400px; background:radial-gradient(circle,rgba(255,122,104,.12),transparent 70%); top:40%; right:30%; animation-delay:-14s; }
  @keyframes aq-orb-float{ 0%{transform:translate(0,0) scale(1);} 50%{transform:translate(30px,-40px) scale(1.05);} 100%{transform:translate(-20px,30px) scale(.95);} }
  .aq-bg-grid{ position:absolute; inset:0; opacity:var(--grid-opacity);
    background-image:linear-gradient(var(--text) 1px,transparent 1px),linear-gradient(90deg,var(--text) 1px,transparent 1px);
    background-size:60px 60px; }
  .aq-content{ position:relative; z-index:2; }
  .aq-wrap{ max-width:1400px; margin:0 auto; padding:0 60px; }
  @media (max-width:700px){ .aq-wrap{ padding:0 22px; } }

  .aq-scroll-progress{ position:fixed; top:0; left:0; height:3px; width:100%; z-index:100; pointer-events:none; }
  .aq-scroll-progress-fill{ height:100%; background:linear-gradient(90deg,var(--violet),var(--cyan),var(--amber)); transform-origin:left center; transform:scaleX(var(--scroll-pct,0)); will-change:transform; }

  .aq-spotlight{ position:relative; isolation:isolate; }
  .aq-spotlight::after{ content:''; position:absolute; inset:0; border-radius:inherit; background:radial-gradient(240px circle at var(--mx,50%) var(--my,50%),rgba(79,140,255,.14),transparent 65%); opacity:0; transition:opacity .4s; pointer-events:none; z-index:0; }
  .aq-spotlight:hover::after{ opacity:1; }
  .aq-spotlight > *{ position:relative; z-index:1; }
  .aq-magnetic{ will-change:transform; transition:transform .25s cubic-bezier(.2,.8,.2,1); }
  .aq-reveal{ opacity:0; transform:translateY(26px); transition:opacity .7s ease,transform .7s ease; }
  .aq-reveal.aq-in{ opacity:1; transform:none; }

`;

export default base;
