const industries = `
  /* ===== industries ===== */
  .aq-in-grid{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:22px; }
  .aq-in-grid > div, .aq-web-grid .aq-in-proj{ display:flex; flex-direction:column; }
  .aq-root .aq-in-card{ flex:1; position:relative; overflow:hidden; padding:22px 22px 26px; border-radius:26px; text-decoration:none; color:var(--text); background:var(--card); border:1px solid var(--card-border); transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)); transition:transform .2s ease-out,border-color .3s,box-shadow .3s; }
  .aq-in-card::after{ content:''; position:absolute; top:0; bottom:0; width:45%; left:-60%; background:linear-gradient(100deg,transparent,rgba(52,227,214,.14),transparent); transform:skewX(-18deg); transition:left .7s; pointer-events:none; }
  .aq-root .aq-in-card:hover{ border-color:var(--cyan); box-shadow:0 24px 55px var(--shadow); }
  .aq-in-card:hover::after{ left:130%; }
  .aq-in-card .aq-ia-art svg{ animation:aq-float-y 5s ease-in-out infinite; animation-delay:inherit; }
  .aq-in-card h3{ margin:0 0 8px; font:700 20px var(--display); }
  .aq-in-card p{ margin:0; color:var(--muted); font-size:14.5px; }
  .aq-in-proj{ height:100%; }
  .aq-in-proj > p{ margin:0 0 12px; min-height:44px; font-size:13.5px; line-height:1.6; color:var(--muted); }
  .aq-in-concept{ border-style:dashed; }
  .aq-in-concept em{ display:block; margin-bottom:10px; font:600 11px var(--mono); font-style:normal; letter-spacing:.08em; text-transform:uppercase; color:var(--cyan); }
  .aq-root.aq-light .aq-in-card{ background:#fff; box-shadow:0 10px 30px rgba(30,60,130,.08); }
  @media (min-width:901px) and (max-width:1150px){ .aq-root .aq-nav-links a{ padding:9px 8px; font-size:12px; } .aq-root .aq-logo-sub{ display:none; } .aq-root .aq-theme-toggle{ display:none; } }
  @media (max-width:1000px){ .aq-in-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); } }
  @media (max-width:640px){ .aq-in-grid{ grid-template-columns:1fr; } }
  @media (prefers-reduced-motion: reduce){ .aq-root .aq-in-card .aq-ia-art svg{ animation:none; } }
`;

export default industries;
