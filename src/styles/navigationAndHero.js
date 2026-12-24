const navigationAndHero = `  /* nav */
  .aq-nav-outer{ position:sticky; top:20px; z-index:50; display:flex; justify-content:center; padding:0 20px; }
  .aq-nav-shell{ display:flex; align-items:center; justify-content:space-between; gap:20px; width:100%; max-width:1180px; }
  .aq-logo{ display:flex; align-items:center; gap:12px; text-decoration:none; white-space:nowrap; }
  .aq-avatar{ display:flex; align-items:center; justify-content:center; width:38px; height:38px; border-radius:50%; background:linear-gradient(135deg,var(--violet),var(--cyan)); font-family:var(--mono); font-weight:700; font-size:12px; color:#fff; }
  .aq-logo-name{ font-family:var(--display); font-weight:700; font-size:19px; letter-spacing:-.01em; }
  .aq-nav{ display:flex; align-items:center; background:var(--glass); backdrop-filter:blur(20px); border:1px solid var(--glass-line); box-shadow:0 8px 32px var(--shadow); border-radius:100px; padding:6px 8px; }
  .aq-nav-links{ display:flex; gap:2px; font-size:14px; }
  .aq-nav-links a{ text-decoration:none; color:var(--muted); font-weight:500; padding:8px 16px; border-radius:100px; transition:all .2s; }
  .aq-nav-links a:hover{ color:var(--text); background:var(--chip); }
  .aq-nav-right{ display:flex; align-items:center; gap:12px; }
  .aq-theme-toggle{ display:flex; gap:2px; background:var(--glass); backdrop-filter:blur(20px); border:1px solid var(--glass-line); border-radius:100px; padding:5px; }
  .aq-theme-btn{ display:flex; align-items:center; justify-content:center; width:30px; height:30px; border-radius:50%; border:none; background:transparent; color:var(--muted); cursor:pointer; transition:all .3s; }
  .aq-theme-btn:hover{ color:var(--text); }
  .aq-theme-btn.aq-active{ background:linear-gradient(135deg,var(--violet),#3A74E8); color:#fff; box-shadow:0 4px 14px rgba(79,140,255,.5); }
  .aq-nav-cta{ font:700 14px var(--body); background:var(--btn-grad); color:var(--btn-text); padding:12px 22px; border-radius:12px; border:none; cursor:pointer; box-shadow:0 4px 18px var(--btn-glow),inset 0 1px 0 rgba(255,255,255,.4); transition:box-shadow .3s,transform .25s; white-space:nowrap; }
  .aq-nav-cta:hover{ box-shadow:0 10px 30px var(--btn-glow); transform:translateY(-2px); }
  @media (max-width:900px){ .aq-nav-links{ display:none; } .aq-nav{ display:none; } }
  @media (max-width:560px){ .aq-theme-toggle{ display:none; } }

  /* hero */
  .aq-hero{ position:relative; padding:90px 0 60px; }
  .aq-hero-left{ max-width:700px; }
  .aq-eyebrow{ display:inline-flex; align-items:center; gap:8px; font-family:var(--mono); font-size:11.5px; letter-spacing:.1em; color:var(--cyan); border:1px solid rgba(52,227,214,.3); background:rgba(52,227,214,.06); padding:7px 14px; border-radius:100px; margin-bottom:18px; }
  .aq-eyebrow .dot{ width:7px; height:7px; border-radius:50%; background:#34D399; box-shadow:0 0 6px rgba(52,211,153,.6); animation:aq-dot-pulse 1.5s ease-in-out infinite; }
  @keyframes aq-dot-pulse{ 0%,100%{transform:scale(1);opacity:1;} 50%{transform:scale(1.6);opacity:.4;} }
  .aq-hero h1{ font-family:var(--display); font-weight:700; font-size:clamp(40px,5vw,68px); line-height:1.05; letter-spacing:-.02em; max-width:15ch; margin:0 0 8px; opacity:0; animation:aq-rise .8s ease .08s forwards; }
  .aq-grad-text{ background:linear-gradient(100deg,var(--grad-edge) 0%,var(--violet) 35%,var(--cyan) 65%,var(--grad-edge) 100%); background-size:220% auto; -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent; animation:aq-shimmer 7s linear infinite; }
  @keyframes aq-shimmer{ to{ background-position:-220% center; } }
  @keyframes aq-rise{ from{opacity:0;transform:translateY(16px);} to{opacity:1;transform:none;} }
  .aq-role-typer{ display:inline-flex; align-items:center; gap:10px; font-family:var(--mono); font-size:14px; color:var(--cyan); opacity:0; animation:aq-rise .8s ease .13s forwards; }
  .aq-role-typer .aq-prompt{ color:var(--muted); }
  .aq-caret{ display:inline-block; width:8px; height:16px; background:var(--cyan); margin-left:2px; animation:aq-caret-blink 1s step-end infinite; }
  @keyframes aq-caret-blink{ 0%,49%{opacity:1;} 50%,100%{opacity:0;} }
  .aq-hero-sub{ margin-top:24px; font-size:17px; line-height:1.8; color:var(--muted); max-width:52ch; opacity:0; animation:aq-rise .8s ease .18s forwards; }
  .aq-hero-sub strong{ color:var(--text); font-weight:600; }
  .aq-hero-ctas{ margin-top:34px; display:flex; gap:14px; flex-wrap:wrap; opacity:0; animation:aq-rise .8s ease .36s forwards; }
  .aq-btn-grad{ position:relative; overflow:hidden; isolation:isolate; display:inline-flex; align-items:center; gap:10px; padding:15px 30px; border-radius:14px; background:var(--btn-grad); background-size:200% 200%; color:var(--btn-text); font:700 14.5px var(--body); letter-spacing:.01em; text-decoration:none; border:none; box-shadow:0 6px 24px var(--btn-glow),inset 0 1px 0 rgba(255,255,255,.45); cursor:pointer; animation:aq-btn-glow 3s ease-in-out infinite; transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .3s; }
  .aq-btn-grad::before{ content:''; position:absolute; top:0; left:-120%; width:60%; height:100%; background:linear-gradient(100deg,transparent,rgba(255,255,255,.4),transparent); transform:skewX(-20deg); animation:aq-btn-shine 3.6s ease-in-out infinite; z-index:-1; }
  @keyframes aq-btn-shine{ 0%{left:-120%;} 55%,100%{left:170%;} }
  @keyframes aq-btn-glow{ 0%,100%{ box-shadow:0 6px 24px var(--btn-glow),inset 0 1px 0 rgba(255,255,255,.45); } 50%{ box-shadow:0 8px 36px var(--btn-glow),0 0 0 6px rgba(52,227,214,.14),inset 0 1px 0 rgba(255,255,255,.45); } }
  .aq-btn-arrow{ display:inline-block; transition:transform .3s cubic-bezier(.2,.8,.2,1); }
  .aq-btn-grad:hover .aq-btn-arrow,.aq-btn-outline:hover .aq-btn-arrow{ transform:translateX(4px); }
  .aq-btn-grad:hover{ transform:translateY(-3px) scale(1.03); box-shadow:0 14px 40px var(--btn-glow),inset 0 1px 0 rgba(255,255,255,.55); }
  .aq-btn-grad:active{ transform:translateY(-1px) scale(1.01); }

  .aq-btn-outline{ display:inline-flex; align-items:center; gap:10px; padding:14px 28px; border-radius:14px; background:var(--chip); color:var(--text); font:600 14.5px var(--body); text-decoration:none; border:1.5px solid rgba(52,227,214,.55); cursor:pointer; backdrop-filter:blur(10px); transition:border-color .3s,background .3s,transform .25s,box-shadow .3s; }
  .aq-btn-outline:hover{ border-color:#34E3D6; background:rgba(52,227,214,.12); transform:translateY(-3px); box-shadow:0 10px 28px rgba(52,227,214,.22); }
  .aq-social-icons-container{ display:flex; gap:12px; margin-top:28px; }
  .aq-social-icon{ width:38px; height:38px; border:1px solid var(--card-border); border-radius:50%; display:flex; justify-content:center; align-items:center; text-decoration:none; background:var(--chip); transition:all .3s; }
  .aq-social-icon:hover{ border-color:var(--violet); color:var(--cyan); transform:translateY(-3px); }
  .aq-hero-stats{ display:grid; grid-template-columns:repeat(3,1fr); gap:20px; margin-top:44px; padding-top:34px; border-top:1px solid var(--card-border); max-width:560px; opacity:0; animation:aq-rise .8s ease .42s forwards; }
  .aq-stat-item{ text-align:left; }
  .aq-stat-number{ font-family:var(--display); font-size:30px; font-weight:700; background:linear-gradient(135deg,var(--violet),var(--cyan)); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; font-variant-numeric:tabular-nums; }
  .aq-stat-label{ font-family:var(--mono); font-size:11px; color:var(--muted); margin-top:4px; }

  /* hero badge widget */
  .aq-hero-image-widget{ position:absolute; right:40px; top:40%; transform:translateY(-50%); width:260px; height:260px; pointer-events:none; animation:aq-float 4s ease-in-out infinite; }
  .aq-hero-mono{ width:100%; height:100%; border-radius:50%; display:flex; align-items:center; justify-content:center; font-family:var(--display); font-weight:800; font-size:78px; letter-spacing:-.04em; color:var(--text); background:radial-gradient(circle at 30% 25%,rgba(79,140,255,.45),var(--bg-2) 70%); border:4px solid rgba(79,140,255,.4); box-shadow:0 0 60px rgba(79,140,255,.2),0 30px 80px var(--shadow); }
  .aq-hero-image-ring{ position:absolute; inset:-15px; border-radius:50%; background:conic-gradient(from 0deg,var(--violet),var(--cyan),var(--amber),var(--violet)); opacity:.3; animation:aq-ring-spin 8s linear infinite; z-index:-1; }
  @keyframes aq-ring-spin{ to{ transform:rotate(360deg); } }
  @keyframes aq-float{ 0%,100%{transform:translateY(-50%);} 50%{transform:translateY(calc(-50% - 16px));} }
  .aq-hero-available-badge{ position:absolute; right:40px; top:calc(40% + 150px); background:rgba(52,211,153,.12); border:1px solid rgba(52,211,153,.25); backdrop-filter:blur(20px); padding:10px 22px; border-radius:50px; font-family:var(--mono); font-size:13px; color:#34D399; display:flex; align-items:center; gap:10px; pointer-events:none; white-space:nowrap; }
  .aq-hero-available-badge .dot{ width:9px; height:9px; border-radius:50%; background:#34D399; animation:aq-dot-pulse 1.5s ease-in-out infinite; }
  @media (max-width:1300px){ .aq-hero-image-widget{ width:200px; height:200px; right:24px; } .aq-hero-mono{ font-size:60px; } .aq-hero-available-badge{ right:24px; top:calc(40% + 120px); font-size:11px; } }
  @media (max-width:1100px){ .aq-hero-image-widget,.aq-hero-available-badge{ display:none; } }

  /* marquee */
  .aq-marquee{ position:relative; margin-top:60px; width:100%; border-top:1px solid var(--card-border); border-bottom:1px solid var(--card-border); background:var(--card); backdrop-filter:blur(14px); overflow:hidden; }
  .aq-marquee-track{ display:flex; width:max-content; animation:aq-marquee-scroll 28s linear infinite; }
  .aq-marquee:hover .aq-marquee-track{ animation-play-state:paused; }
  @keyframes aq-marquee-scroll{ to{ transform:translateX(-50%); } }
  .aq-marquee-item{ display:flex; align-items:center; gap:8px; font-family:var(--mono); font-size:12.5px; padding:14px 22px; white-space:nowrap; flex-shrink:0; }
  .aq-marquee-dot{ width:5px; height:5px; border-radius:50%; background:var(--cyan); }
  .aq-marquee-sep{ width:1px; align-self:stretch; margin:10px 0 10px 22px; background:var(--card-border); }

`;

export default navigationAndHero;
