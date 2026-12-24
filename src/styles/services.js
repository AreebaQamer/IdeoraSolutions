const services = `
  /* ===== services + plans pages ===== */
  .aq-root section[id], .aq-root .aq-sv-card{ scroll-margin-top:110px; }
  .aq-sv-hero{ text-align:center; }
  .aq-sv-hero .aq-crumbs{ justify-content:center; }
  .aq-root .aq-sv-hero h1{ margin-inline:auto; }
  .aq-sv-hero .aq-ph-lead{ margin:0 auto; }
  .aq-sv-jump{ display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:30px; }
  .aq-root .aq-sv-jump a{ padding:10px 18px; border-radius:999px; font-weight:600; font-size:13.5px; text-decoration:none; color:var(--text); background:var(--card); border:1px solid var(--card-border); transition:transform .25s,border-color .25s; }
  .aq-root .aq-sv-jump a:hover{ transform:translateY(-3px); border-color:var(--cyan); }
  .aq-root .aq-sv-jump a[aria-current="page"]{ background:var(--accent); color:var(--accent-text); border-color:var(--accent-border); }

  /* ===== service cards ===== */
  .aq-sv-grid{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; }
  .aq-sv-grid.three{ grid-template-columns:repeat(3,minmax(0,1fr)); }
  .aq-sv-grid.one{ grid-template-columns:1fr; }
  .aq-sv-grid > div, .aq-plan-grid > div, .aq-glance > div{ display:flex; }
  .aq-sv-card{ position:relative; width:100%; overflow:hidden; padding:22px; border-radius:20px; background:var(--card); border:1px solid var(--card-border); transition:transform .35s,border-color .35s,box-shadow .35s; }
  .aq-sv-card::before{ content:''; position:absolute; left:0; right:0; top:0; height:3px; background:linear-gradient(90deg,var(--violet),var(--cyan),var(--amber),var(--violet)); background-size:200% 100%; transform:scaleX(0); transform-origin:left; transition:transform .5s; animation:aq-sv-flow 4s linear infinite; }
  .aq-sv-card:hover{ transform:translateY(-6px); border-color:var(--cyan); box-shadow:0 22px 50px var(--shadow); }
  .aq-sv-card:hover::before{ transform:scaleX(1); }
  @keyframes aq-sv-flow{ to{ background-position:-200% 0; } }
  .aq-sv-head{ display:flex; align-items:center; gap:14px; }
  .aq-sv-icon{ flex-shrink:0; width:46px; height:46px; border-radius:14px; display:grid; place-items:center; font-size:21px; background:var(--chip); border:1px solid var(--card-border); animation:aq-float-y 4s ease-in-out infinite; }
  .aq-sv-head h3{ margin:0; font:700 19px/1.25 var(--display); }
  .aq-root .aq-sv-card a.aq-sv-arrow{ margin-left:auto; flex-shrink:0; display:grid; place-items:center; width:34px; height:34px; border:1px solid var(--card-border); border-radius:50%; color:inherit; text-decoration:none; transition:color .25s,border-color .25s; }
  .aq-root .aq-sv-card a.aq-sv-arrow:hover, .aq-root .aq-sv-card a.aq-sv-arrow:focus-visible{ color:var(--cyan); border-color:var(--cyan); }
  .aq-sv-text{ margin:12px 0 16px; color:var(--muted); font-size:14px; line-height:1.6; }

  /* small item boxes: 2 x 2, sized to text */
  .aq-sv-list{ list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(2,minmax(0,max-content)); justify-content:start; gap:8px; }
  .aq-sv-list li{ padding:6px 12px; border-radius:9px; background:var(--chip); border:1px solid var(--card-border); transition:border-color .25s; }
  .aq-sv-list li:hover{ border-color:var(--cyan); }
  .aq-sv-list h4{ margin:0; font-size:12.5px; font-weight:400; line-height:1.4; color:var(--muted); }
  .aq-sv-list p{ margin:0; font-size:13px; line-height:1.6; color:var(--muted); }

  /* ===== plans ===== */
  .aq-plan-grid{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:22px; }
  .aq-root .aq-plan{ width:100%; overflow:hidden; display:flex; flex-direction:column; align-items:flex-start; gap:12px; padding:32px 28px; border-radius:26px; text-decoration:none; color:var(--text); background:var(--card); border:1px solid var(--card-border); transition:transform .35s,border-color .35s,box-shadow .35s; }
  .aq-root .aq-plan:hover{ transform:translateY(-8px); border-color:var(--cyan); box-shadow:0 24px 55px var(--shadow); }
  .aq-plan-icon{ font-size:34px; animation:aq-float-y 4s ease-in-out infinite; }
  .aq-plan small{ font:600 11px var(--mono); letter-spacing:.06em; text-transform:uppercase; color:var(--muted); }
  .aq-plan h3{ margin:0; font:700 23px var(--display); }
  .aq-plan p{ margin:0; color:var(--muted); font-size:14.5px; line-height:1.75; }
  .aq-plan-more{ margin-top:auto; padding-top:10px; font-weight:700; color:var(--cyan); }

  .aq-table-wrap{ overflow-x:auto; border-radius:24px; border:1px solid var(--card-border); background:var(--card); }
  .aq-table{ width:100%; min-width:720px; border-collapse:collapse; text-align:left; }
  .aq-table th, .aq-table td{ padding:18px 22px; border-bottom:1px solid var(--card-border); font-size:14.5px; line-height:1.6; vertical-align:top; }
  .aq-table tbody tr:last-child > *{ border-bottom:0; }
  .aq-table thead th{ font:700 17px var(--display); background:var(--chip); }
  .aq-table thead a{ text-decoration:none; }
  .aq-table tbody th{ font:600 11px var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--muted); }
  .aq-table td{ color:var(--muted); }
  .aq-table tbody tr{ transition:background .25s; }
  .aq-table tbody tr:hover{ background:rgba(52,227,214,.08); }
  .aq-table .on{ background:rgba(52,227,214,.12); color:var(--text); }

  .aq-plan-orb{ width:104px; height:104px; margin:0 auto 24px; border-radius:50%; display:grid; place-items:center; font-size:44px; background:linear-gradient(135deg,#4F8CFF,#0F8F86); animation:aq-float-y 4s ease-in-out infinite, aq-hub-ring 3s ease-in-out infinite; }
  @keyframes aq-hub-ring{ 0%,100%{ box-shadow:0 0 0 10px rgba(52,227,214,.14); } 50%{ box-shadow:0 0 0 22px rgba(52,227,214,.04); } }
  .aq-glance{ display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:16px; }

  .aq-root.aq-light .aq-sv-card, .aq-root.aq-light .aq-plan, .aq-root.aq-light .aq-table-wrap{ background:#fff; box-shadow:0 10px 30px rgba(30,60,130,.08); }

  /* ===== section spacing ===== */
  .aq-root .aq-section{ padding:80px 0; border-top:1px solid var(--glass-line); position:relative; }
  .aq-root .aq-section.aq-section-flush{ padding-top:20px; border-top:0; }
  .aq-root .aq-section.aq-cta-section{ border-top:0; }

  /* ===== process timeline ===== */
  .aq-root .aq-tl{ position:relative; display:grid; grid-template-columns:repeat(4,1fr); gap:20px; list-style:none; max-width:1400px; margin:0 auto; padding:0 60px 80px; }
  .aq-tl::before,.aq-tl::after{ content:''; position:absolute; top:26px; left:12%; height:3px; width:76%; border-radius:3px; background:var(--card-border); }
  .aq-tl::after{ background:linear-gradient(90deg,var(--violet),var(--cyan)); transform:scaleX(var(--p)); transform-origin:left; transition:transform .7s ease; }
  .aq-tl-step{ display:flex; flex-direction:column; align-items:center; gap:22px; text-align:center; }
  .aq-tl-dot{ position:relative; z-index:1; width:54px; height:54px; border-radius:50%; display:grid; place-items:center; font:800 20px var(--display); background:var(--bg-2); border:2px solid var(--card-border); transition:all .4s; }
  .aq-tl-step.done .aq-tl-dot{ border-color:var(--cyan); color:var(--cyan); }
  .aq-tl-step.on .aq-tl-dot{ background:linear-gradient(135deg,#4F8CFF,#0F8F86); color:#fff; transform:scale(1.15); animation:aq-tl-ring 1.6s ease-out infinite; }
  .aq-tl-card{ flex:1; width:100%; padding:26px 20px; border-radius:22px; background:var(--card); border:1px solid var(--card-border); transition:transform .4s,border-color .4s,box-shadow .4s; }
  .aq-tl-card h3{ margin:0 0 10px; font:700 19px var(--display); }
  .aq-tl-card p{ margin:0; font-size:14.5px; line-height:1.7; color:var(--muted); }
  .aq-tl-step.on .aq-tl-card{ transform:translateY(-10px); border-color:var(--cyan); box-shadow:0 22px 46px var(--shadow); }
  @keyframes aq-tl-ring{ from{ box-shadow:0 0 0 0 rgba(52,227,214,.5); } to{ box-shadow:0 0 0 16px rgba(52,227,214,0); } }

  /* ===== responsive ===== */
  @media (max-width:1100px){ .aq-sv-grid.three, .aq-plan-grid{ grid-template-columns:1fr; } .aq-glance{ grid-template-columns:repeat(2,minmax(0,1fr)); } }
  @media (max-width:900px){
    .aq-root .aq-tl{ grid-template-columns:1fr; padding:0 22px 60px; }
    .aq-tl::before,.aq-tl::after{ display:none; }
    .aq-tl-step{ flex-direction:row; align-items:flex-start; gap:16px; text-align:left; }
    .aq-tl-dot{ flex-shrink:0; width:44px; height:44px; font-size:17px; }
    .aq-tl-step.on .aq-tl-card{ transform:none; }
  }
  @media (max-width:850px){ .aq-sv-grid{ grid-template-columns:1fr; } }
  @media (max-width:560px){ .aq-sv-card{ padding:20px 16px; } .aq-glance{ grid-template-columns:1fr; } }
  @media (max-width:480px){ .aq-sv-list{ grid-template-columns:1fr; } }
  @media (prefers-reduced-motion:reduce){ .aq-root .aq-sv-card::before, .aq-root .aq-sv-icon, .aq-root .aq-plan-icon, .aq-root .aq-plan-orb{ animation:none; transition:none; } }
  /* poore card ki ghoomti hui outline */
  @property --aq-angle{ syntax:'<angle>'; initial-value:0deg; inherits:false; }
  .aq-root .aq-sv-card .aq-ring{ position:absolute; inset:0; padding:2px; border-radius:inherit; pointer-events:none; z-index:2;
    background:conic-gradient(from var(--aq-angle), rgba(52,227,214,.25) 0 55%, #34e3d6 75%, #4F8CFF 90%, rgba(52,227,214,.25) 100%);
    -webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite:xor; mask-composite:exclude;
    animation:aq-ring-spin 4s linear infinite; }
  @keyframes aq-ring-spin{ to{ --aq-angle:360deg; } }
  @media (prefers-reduced-motion:reduce){ .aq-root .aq-sv-card .aq-ring{ animation:none; } }
    /* mobile par poora logo naam */
  @media (max-width:850px){
    .aq-root .aq-logo .aq-logo-word{ display:flex; flex-direction:column; }
    .aq-root .aq-logo .aq-logo-word .aq-logo-sub{ display:block; visibility:visible; opacity:1; font-size:8.5px; letter-spacing:.26em; white-space:nowrap; }
    .aq-root .aq-logo .aq-logo-name{ font-size:18px; line-height:1.1; white-space:nowrap; }
  }
`
;

export default services;