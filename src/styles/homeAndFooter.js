const homeAndFooter = `  /* ===== softer, friendlier home ===== */
  .aq-wave{ display:inline-block; transform-origin:70% 70%; animation:aq-wave 2.6s ease-in-out infinite; }
  @keyframes aq-wave{ 0%,60%,100%{ transform:rotate(0); } 10%{ transform:rotate(16deg); } 20%{ transform:rotate(-8deg); } 30%{ transform:rotate(14deg); } 40%{ transform:rotate(-4deg); } 50%{ transform:rotate(10deg); } }
  .aq-root .aq-btn-grad,
  .aq-root .aq-btn-outline{ border-radius:999px; }
  .aq-root .aq-btn-grad{ box-shadow:0 10px 30px var(--btn-glow); }
  .aq-root .aq-btn-grad:hover{ transform:translateY(-3px); }
  .aq-root .aq-hero-trust li{ padding:6px 12px; border-radius:999px; background:var(--chip); border:1px solid var(--card-border); }
  .aq-root .aq-social-icon{ border-radius:50%; }
  .aq-root .aq-grad-text{ position:relative; }

  /* industries strip */
  .aq-industries{ position:relative; padding:26px 0 8px; }
  .aq-ind-row{ display:flex; flex-wrap:wrap; align-items:center; gap:10px 12px; justify-content:center; }
  .aq-ind-label{ font:600 11.5px var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--muted); margin-right:6px; }
  .aq-ind-chip{ display:inline-flex; align-items:center; gap:8px; padding:9px 16px; border-radius:999px; font-weight:600; font-size:13.5px; background:var(--card); border:1px solid var(--card-border); backdrop-filter:blur(12px); transition:transform .3s,border-color .3s; }
  .aq-ind-chip:hover{ transform:translateY(-3px) rotate(-1deg); border-color:var(--cyan); }
  .aq-root.aq-light .aq-ind-chip{ background:#fff; border-color:rgba(30,60,130,.14); box-shadow:0 6px 18px rgba(30,60,130,.07); }

  /* rounder, softer cards and sections */
  .aq-root .aq-svc-card,
  .aq-root .aq-web-card,
  .aq-root .aq-offer,
  .aq-root .aq-value,
  .aq-root .aq-skill-card,
  .aq-root .aq-about-card{ border-radius:26px; }
  .aq-root .aq-skill-icon,
  .aq-root .aq-offer-icon{ border-radius:16px; }
  .aq-svc-card:hover .aq-skill-icon{ transform:rotate(-8deg) scale(1.08); }
  .aq-skill-icon{ transition:transform .35s cubic-bezier(.2,.8,.2,1); }
  .aq-root .aq-section-label{ display:inline-flex; align-items:center; gap:8px; padding:6px 14px; border-radius:999px; background:var(--chip); border:1px solid var(--card-border); }
  .aq-root .aq-section-label::before{ content:''; width:6px; height:6px; border-radius:50%; background:var(--cyan); }
  .aq-root .aq-cta-band{ border-radius:34px; position:relative; overflow:hidden; }
  .aq-root .aq-cta-band::after{  position:absolute; right:34px; top:18px; font-size:34px; opacity:.9; animation:aq-float-y 4s ease-in-out infinite; }
  @media (max-width:700px){ .aq-root .aq-cta-band::after{ display:none; } }
  @media (prefers-reduced-motion: reduce){ .aq-wave{ animation:none; } .aq-root .aq-cta-band::after{ animation:none; } }

  /* ===== logo ===== */
  .aq-root .aq-logo{ gap:12px; }
  .aq-logo-mark{ flex-shrink:0; filter:drop-shadow(0 6px 16px rgba(47,107,222,.35)); transition:transform .4s cubic-bezier(.2,.8,.2,1); }
  .aq-root .aq-logo:hover .aq-logo-mark{ transform:rotate(-6deg) scale(1.06); }
  .aq-logo-word{ display:flex; flex-direction:column; line-height:1; }
  .aq-root .aq-logo-word .aq-logo-name{ font-family:var(--display); font-weight:800; font-size:21px; letter-spacing:-.04em; color:var(--text); }
  .aq-logo-sub{ margin-top:4px; font:600 8.5px var(--mono); letter-spacing:.42em; color:var(--cyan); }
  @media (max-width:560px){ .aq-logo-sub{ display:none; } }
  .aq-footer-brand{ display:flex; align-items:center; gap:12px; }

  /* ===== case study: more polished ===== */
  .aq-cs-cover{ padding:64px 0 130px; }
  .aq-cs-cover::before{ content:''; position:absolute; width:560px; height:560px; left:-140px; bottom:-260px; border-radius:50%; background:radial-gradient(circle,rgba(255,255,255,.28),transparent 68%); filter:blur(24px); pointer-events:none; }
  .aq-cs-copy h1{ text-shadow:0 4px 30px rgba(0,0,0,.25); }
  .aq-cs-pill{ backdrop-filter:blur(8px); }
  .aq-cs-chips{ display:flex; flex-wrap:wrap; gap:8px; margin:0 0 26px; }
  .aq-cs-chips span{ padding:6px 13px; border-radius:999px; font:600 12px var(--mono); background:rgba(0,0,0,.22); border:1px solid rgba(255,255,255,.28); }
  .aq-root .aq-cs-btn{ border-radius:999px; padding:14px 28px; }
  .aq-cs-shot{ position:relative; }
  .aq-cs-shot::after{ content:''; position:absolute; left:8%; right:8%; bottom:-34px; height:34px; border-radius:50%; background:radial-gradient(ellipse at center,rgba(0,0,0,.45),transparent 70%); filter:blur(10px); }
  .aq-cs-shot .aq-browser{ border-radius:16px; box-shadow:0 0 0 1px rgba(255,255,255,.25); }

  /* floating "at a glance" card overlapping the cover */
  .aq-cs-meta{ position:relative; z-index:3; margin-top:-62px; border:0; background:transparent; backdrop-filter:none; }
  .aq-cs-meta .aq-cs-meta-grid{ padding:28px 34px; border-radius:24px; background:var(--bg-2); border:1px solid var(--card-border); box-shadow:0 24px 60px var(--shadow); }
  .aq-root.aq-light .aq-cs-meta .aq-cs-meta-grid{ background:#fff; box-shadow:0 24px 60px rgba(30,60,130,.16); }
  .aq-cs-meta-grid > div{ position:relative; padding-left:16px; }
  .aq-cs-meta-grid > div::before{ content:''; position:absolute; left:0; top:4px; bottom:4px; width:3px; border-radius:3px; background:linear-gradient(180deg,var(--cyan),var(--violet)); }
  #cs-story{ padding-top:70px; }

  /* solution steps joined by a line */
  .aq-cs-steps{ position:relative; gap:16px; }
  .aq-cs-steps::before{ content:''; position:absolute; left:35px; top:30px; bottom:30px; width:2px; background:linear-gradient(180deg,var(--cyan),transparent); opacity:.35; }
  .aq-cs-step{ position:relative; align-items:center; border-radius:20px; transition:transform .3s,border-color .3s; }
  .aq-cs-step:hover{ transform:translateX(5px); border-color:rgba(52,227,214,.4); }
  .aq-cs-step span{ width:34px; height:34px; border-radius:50%; background:var(--bg-2); box-shadow:0 0 0 5px var(--bg); }
  .aq-cs-step p{ margin:0; }
  .aq-cs-goals li{ padding:14px 16px 14px 52px; border-radius:16px; background:var(--card); border:1px solid var(--card-border); }
  .aq-cs-goals li::before{ left:16px; top:14px; }
  .aq-cs-goals{ gap:10px; }
  .aq-cs-para{ font-size:17.5px; line-height:1.9; }
  .aq-cs-side .aq-about-card{ border-radius:26px; }

  /* result band */
  .aq-outcome{ border-radius:34px; padding:56px 54px; box-shadow:0 30px 70px rgba(0,0,0,.35); }
  .aq-outcome::before{ content:'“'; position:absolute; right:40px; top:-10px; z-index:1; font:700 220px/1 var(--display); color:rgba(255,255,255,.14); pointer-events:none; }
  .aq-results li{ display:flex; align-items:center; gap:8px; }
  .aq-results li::before{ content:'✓'; font-weight:800; }
  .aq-cs-pager a{ border-radius:20px; }
  @media (max-width:700px){ .aq-outcome{ padding:36px 26px; } .aq-cs-meta{ margin-top:-40px; } .aq-cs-steps::before{ display:none; } }

  /* ===== service & project list pages ===== */
  .aq-page-hero{ padding:76px 0 80px; }
  .aq-page-hero h1{ background:linear-gradient(180deg,var(--text),color-mix(in srgb,var(--text) 70%,var(--cyan))); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; }
  .aq-ph-orb{ box-shadow:0 30px 80px rgba(0,0,0,.35),inset 0 2px 0 rgba(255,255,255,.35),0 0 0 14px rgba(255,255,255,.04),0 0 0 30px rgba(255,255,255,.025); }
  .aq-offer,.aq-value{ position:relative; overflow:hidden; }
  .aq-offer::after{ content:''; position:absolute; right:-40px; top:-40px; width:120px; height:120px; border-radius:50%; background:radial-gradient(circle,rgba(79,140,255,.18),transparent 70%); opacity:0; transition:opacity .4s; }
  .aq-offer:hover::after{ opacity:1; }
  .aq-cta-band{ box-shadow:0 24px 60px var(--shadow); }

  /* ===== rotating headline ===== */
  .aq-root .aq-hero h1.aq-rotator{ display:grid; }
  .aq-rotator > span{ grid-area:1 / 1; opacity:0; visibility:hidden; transform:translateY(18px); transition:opacity .5s ease, transform .5s ease, visibility .5s; }
  .aq-rotator > span.aq-on{ opacity:1; visibility:visible; transform:none; }

  /* ===== desktop animations on tablet + mobile ===== */
  @media (max-width:1180px){
    .aq-root .aq-hero-scene{ display:block; position:relative; right:auto; top:auto; transform:none; width:min(600px, calc(100% - 64px)); margin:min(110px,17vw) auto 76px; }
  }
  @media (max-width:700px){
    .aq-root .aq-glass-pos{ transform:scale(.68); }
    .aq-root .aq-cta-band::after{ display:block; right:18px; top:10px; font-size:22px; }
  }
  `;

export default homeAndFooter;
