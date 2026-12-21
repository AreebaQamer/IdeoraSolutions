import { useEffect, useRef, useState } from "react";

const styles = `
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

  /* nav */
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

  /* sections */
  .aq-section{ padding:80px 0; border-top:1px solid var(--glass-line); position:relative; }
  .aq-section-label{ font-size:13px; font-weight:600; color:var(--muted); margin-bottom:12px; letter-spacing:.1em; text-transform:uppercase; }
  .aq-section-title{ font-family:var(--display); font-weight:700; font-size:clamp(28px,3.5vw,40px); letter-spacing:-.015em; margin:0 0 44px; max-width:22ch; line-height:1.12; }

  /* cards: services / stack / process */
  .aq-skills-grid{ display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }
  @media (max-width:1200px){ .aq-skills-grid{ grid-template-columns:repeat(2,1fr); } }
  @media (max-width:640px){ .aq-skills-grid{ grid-template-columns:1fr; } }
  .aq-skill-card{ background:var(--card); border:1px solid var(--card-border); border-radius:20px; padding:26px 22px; backdrop-filter:blur(14px); transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s; height:100%; }
  .aq-skill-card:hover{ border-color:rgba(52,227,214,.35); transform:translateY(-6px); box-shadow:0 20px 50px var(--shadow); }
  .aq-skill-card-header{ display:flex; align-items:center; gap:12px; margin-bottom:18px; padding-bottom:14px; border-bottom:1px dashed var(--card-border); }
  .aq-skill-icon{ width:40px; height:40px; border-radius:12px; background:linear-gradient(135deg,rgba(79,140,255,.15),rgba(52,227,214,.12)); border:1px solid rgba(79,140,255,.25); display:flex; align-items:center; justify-content:center; font-size:20px; flex-shrink:0; }
  .aq-step-num{ font-family:var(--display); font-weight:700; font-size:18px; color:var(--cyan); }
  .aq-skill-card h4{ font-family:var(--mono); font-size:11.5px; letter-spacing:.1em; text-transform:uppercase; color:var(--cyan); margin:0; }
  .aq-skill-list{ display:flex; flex-wrap:wrap; gap:8px; }
  .aq-skill-tag{ font-size:12.5px; font-weight:500; background:var(--chip); border:1px solid var(--card-border); padding:6px 13px; border-radius:100px; transition:all .3s; cursor:default; }
  .aq-skill-tag:hover{ border-color:var(--violet); color:var(--violet); transform:translateY(-2px); }
  .aq-process-text{ margin:0; font-size:14px; line-height:1.7; color:var(--muted); }

  /* about */
  .aq-about-grid{ display:grid; grid-template-columns:1fr .8fr; gap:50px; align-items:start; }
  @media (max-width:900px){ .aq-about-grid{ grid-template-columns:1fr; gap:30px; } }
  .aq-about-text{ display:flex; flex-direction:column; gap:20px; }
  .aq-about-paragraph{ font-size:16px; line-height:1.8; color:var(--muted); margin:0; }
  .aq-about-paragraph strong{ color:var(--text); font-weight:600; }
  .aq-about-side{ display:flex; flex-direction:column; gap:20px; }
  .aq-about-card,.aq-about-quote{ background:var(--card); border:1px solid var(--card-border); border-radius:20px; padding:28px; backdrop-filter:blur(14px); transition:all .3s; }
  .aq-about-card:hover,.aq-about-quote:hover{ border-color:rgba(79,140,255,.25); transform:translateY(-3px); }
  .aq-about-card-header{ display:flex; align-items:center; gap:12px; margin-bottom:16px; }
  .aq-about-card-header h3{ font-family:var(--display); font-size:20px; margin:0; }
  .aq-about-facts{ list-style:none; padding:0; margin:0; }
  .aq-about-facts li{ display:flex; justify-content:space-between; gap:12px; padding:12px 0; border-bottom:1px solid var(--card-border); }
  .aq-about-facts li:last-child{ border-bottom:none; }
  .aq-fact-label{ font-family:var(--mono); font-size:11px; color:var(--muted); letter-spacing:.05em; text-transform:uppercase; }
  .aq-fact-value{ font-size:14px; font-weight:500; text-align:right; }
  .aq-about-quote blockquote{ font-size:15px; line-height:1.7; font-style:italic; margin:10px 0 0; padding:0; }

  /* case studies timeline */
  .aq-timeline{ position:relative; padding-left:4px; }
  .aq-timeline::before{ content:''; position:absolute; left:9px; top:20px; bottom:20px; width:2px; background:linear-gradient(180deg,var(--violet),var(--cyan) 60%,transparent); opacity:.5; }
  .aq-t-item{ position:relative; padding-left:56px; padding-bottom:48px; }
  .aq-t-item:last-child{ padding-bottom:0; }
  .aq-t-dot{ position:absolute; left:0; top:22px; width:20px; height:20px; border-radius:50%; background:var(--bg); border:2px solid var(--violet); z-index:2; transition:all .4s; }
  .aq-t-dot::before{ content:''; position:absolute; inset:4px; border-radius:50%; background:var(--violet); }
  .aq-t-item:hover .aq-t-dot{ transform:scale(1.15); box-shadow:0 0 24px rgba(79,140,255,.5); }
  .aq-t-item.aq-current .aq-t-dot,.aq-t-featured .aq-t-dot{ border-color:var(--cyan); box-shadow:0 0 20px rgba(52,227,214,.5); }
  .aq-t-item.aq-current .aq-t-dot::before,.aq-t-featured .aq-t-dot::before{ background:var(--cyan); }
  .aq-t-card{ background:var(--card); border:1px solid var(--card-border); border-radius:22px; padding:30px 32px; backdrop-filter:blur(14px); transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s; overflow:hidden; }
  .aq-t-card:hover{ border-color:rgba(79,140,255,.35); transform:translateY(-4px); box-shadow:0 18px 48px var(--shadow); }
  .aq-t-featured .aq-t-card{ border-color:rgba(52,227,214,.25); }
  .aq-t-featured-tag{ display:inline-block; font-family:var(--mono); font-size:10.5px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#0B0E17; background:linear-gradient(120deg,var(--amber),var(--coral)); padding:5px 12px; border-radius:100px; margin-bottom:14px; }
  .aq-t-date-row{ display:flex; margin-bottom:12px; }
  .aq-t-date{ display:flex; align-items:center; gap:6px; font-family:var(--mono); font-size:11px; font-weight:600; letter-spacing:.05em; text-transform:uppercase; color:var(--amber); background:rgba(255,193,94,.08); border:1px solid rgba(255,193,94,.22); padding:5px 12px; border-radius:100px; }
  .aq-t-item.aq-current .aq-t-date{ color:var(--cyan); background:rgba(52,227,214,.08); border-color:rgba(52,227,214,.25); }
  .aq-t-role{ font-family:var(--display); font-size:22px; font-weight:700; line-height:1.25; margin:0 0 6px; }
  .aq-t-org{ font-family:var(--mono); font-size:13px; color:var(--cyan); margin-bottom:18px; }
  .aq-t-org::before{ content:'Client: '; color:var(--muted); }
  .aq-t-desc{ font-size:14.5px; line-height:1.75; color:var(--muted); max-width:66ch; list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:8px; }
  .aq-t-desc li{ padding-left:22px; position:relative; transition:all .3s; }
  .aq-t-desc li::before{ content:''; position:absolute; left:4px; top:9px; width:6px; height:6px; border-radius:50%; background:var(--violet); }
  .aq-t-desc li:hover{ transform:translateX(4px); color:var(--text); }
  .aq-t-stack{ display:flex; flex-wrap:wrap; gap:8px; margin-top:20px; padding-top:20px; border-top:1px dashed var(--card-border); }
  .aq-stack-chip{ font-family:var(--mono); font-size:11px; font-weight:500; background:var(--chip); border:1px solid var(--card-border); padding:5px 12px; border-radius:100px; transition:all .3s; }
  .aq-stack-chip:hover{ border-color:var(--cyan); color:var(--cyan); transform:translateY(-2px); }
  .aq-node-svg{ width:100%; height:auto; display:block; margin:6px 0 26px; }
  .aq-node-line{ stroke-dasharray:6 6; animation:aq-dash 2.4s linear infinite; }
  @keyframes aq-dash{ to{ stroke-dashoffset:-24; } }
  .aq-node-pulse{ animation:aq-pulse 2.4s ease-in-out infinite; transform-origin:center; transform-box:fill-box; }
  @keyframes aq-pulse{ 0%,100%{opacity:.55;transform:scale(1);} 50%{opacity:1;transform:scale(1.35);} }
  .aq-node-title{ fill:var(--text); } .aq-node-sub{ fill:var(--muted); }
  .aq-node-box{ fill:var(--chip); }
  @media (max-width:700px){ .aq-t-item{ padding-left:40px; } .aq-t-card{ padding:22px 20px; } .aq-node-svg{ display:none; } }

  /* contact */
  .aq-contact-grid{ display:grid; grid-template-columns:1.5fr 1fr; gap:24px; align-items:start; }
  @media (max-width:900px){ .aq-contact-grid{ grid-template-columns:1fr; } }
  .aq-contact-form-card{ background:var(--card); border:1px solid var(--card-border); border-radius:24px; padding:40px; backdrop-filter:blur(16px); }
  @media (max-width:560px){ .aq-contact-form-card{ padding:24px 20px; } }
  .aq-form-row{ display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:20px; }
  @media (max-width:560px){ .aq-form-row{ grid-template-columns:1fr; } }
  .aq-field{ display:flex; flex-direction:column; gap:6px; }
  .aq-field-full{ margin-bottom:24px; }
  .aq-field label{ font-family:var(--mono); font-size:10.5px; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); }
  .aq-field input,.aq-field select,.aq-field textarea{ font:400 14px var(--body); color:var(--text); background:var(--chip); border:1px solid var(--card-border); border-radius:12px; padding:12px 14px; outline:none; transition:all .3s; width:100%; }
  .aq-field select option{ color:#14161F; }
  .aq-field input:focus,.aq-field select:focus,.aq-field textarea:focus{ border-color:var(--cyan); box-shadow:0 0 20px rgba(52,227,214,.08); }
  .aq-contact-actions-row{ display:flex; gap:14px; flex-wrap:wrap; }
  .aq-contact-note{ margin-top:16px; font-size:12px; color:var(--muted); line-height:1.6; max-width:60ch; }
  .aq-contact-side{ display:flex; flex-direction:column; gap:14px; }
  .aq-info-card{ display:flex; align-items:center; gap:14px; background:var(--card); border:1px solid var(--card-border); border-radius:18px; padding:16px 20px; transition:all .3s; }
  .aq-info-card:hover{ border-color:rgba(79,140,255,.25); transform:translateX(4px); }
  .aq-info-icon{ width:40px; height:40px; border-radius:12px; flex-shrink:0; background:rgba(79,140,255,.12); color:var(--violet); display:flex; align-items:center; justify-content:center; }
  .aq-info-text{ flex:1; min-width:0; }
  .aq-info-label{ font-family:var(--mono); font-size:10px; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); margin-bottom:2px; }
  .aq-info-value{ font-weight:600; font-size:14px; word-break:break-word; }
  .aq-copy-btn{ width:30px; height:30px; border-radius:8px; flex-shrink:0; border:1px solid var(--card-border); background:transparent; color:var(--muted); display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all .3s; }
  .aq-copy-btn:hover{ color:var(--text); border-color:var(--cyan); }
  .aq-availability-card{ background:var(--card); border:1px solid var(--card-border); border-radius:18px; padding:20px 24px; }
  .aq-avail-top{ display:flex; align-items:center; gap:9px; font-weight:700; font-size:15px; margin-bottom:8px; }
  .aq-avail-dot{ width:8px; height:8px; border-radius:50%; background:#34D399; box-shadow:0 0 8px #34D399; animation:aq-dot-pulse 1.5s ease-in-out infinite; }
  .aq-availability-card p{ font-size:13px; color:var(--muted); line-height:1.6; margin:0 0 16px; }
  .aq-avail-divider{ height:1px; background:var(--card-border); margin:0 0 12px; }
  .aq-avail-row{ display:flex; justify-content:space-between; font-size:13px; color:var(--muted); margin-bottom:8px; }
  .aq-avail-row b{ color:var(--text); font-weight:600; }

  .aq-footer{ border-top:1px solid var(--glass-line); padding:30px 0; }
  .aq-footer .aq-wrap{ display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; }
  .aq-footer-note,.aq-footer-links{ font-family:var(--mono); font-size:11px; color:var(--muted); }
  .aq-footer-links{ display:flex; gap:22px; }
  .aq-footer-links a{ text-decoration:none; transition:color .3s; }
  .aq-footer-links a:hover{ color:var(--cyan); }

  /* modal */
  .aq-modal-backdrop{ position:fixed; inset:0; background:rgba(0,0,0,.6); backdrop-filter:blur(8px); z-index:999; display:flex; align-items:center; justify-content:center; padding:20px; animation:aq-fade-in .25s ease; }
  @keyframes aq-fade-in{ from{opacity:0;} to{opacity:1;} }
  .aq-modal{ background:var(--bg-2); border:1px solid var(--card-border); border-radius:24px; max-width:540px; width:100%; max-height:92vh; overflow:auto; padding:40px; position:relative; box-shadow:0 40px 80px rgba(0,0,0,.5); animation:aq-scale-in .3s ease; }
  @keyframes aq-scale-in{ from{transform:scale(.95) translateY(20px);opacity:0;} to{transform:none;opacity:1;} }
  .aq-modal-close{ position:absolute; top:16px; right:20px; background:none; border:none; font-size:28px; color:var(--muted); cursor:pointer; line-height:1; padding:4px 8px; border-radius:8px; }
  .aq-modal-close:hover{ color:var(--text); background:var(--chip); }
  .aq-modal h3{ font-family:var(--display); font-size:26px; margin:0 0 8px; }
  .aq-modal-sub{ font-size:15px; color:var(--muted); margin:0 0 28px; line-height:1.6; }
  .aq-modal .aq-field{ margin-bottom:16px; }
  .aq-modal-submit{ width:100%; padding:15px; border:none; border-radius:12px; font:700 15px var(--body); background:var(--btn-grad); color:var(--btn-text); cursor:pointer; margin-top:8px; box-shadow:0 6px 24px var(--btn-glow),inset 0 1px 0 rgba(255,255,255,.4); transition:all .3s; }
  .aq-modal-submit:hover{ transform:translateY(-3px); box-shadow:0 14px 36px var(--btn-glow); }
  .aq-modal-note{ font-size:12px; color:var(--muted); margin-top:16px; text-align:center; line-height:1.5; }
  .aq-modal-success{ text-align:center; padding:20px 0; }
  .aq-modal-success-icon{ width:64px; height:64px; border-radius:50%; background:rgba(52,227,214,.12); border:2px solid var(--cyan); display:flex; align-items:center; justify-content:center; margin:0 auto 20px; color:var(--cyan); }

  /* ===== NAVBAR v2 (overrides) ===== */
  .aq-root .aq-nav-outer {
    position: sticky;
    top: 14px;
    z-index: 50;
    display: flex;
    justify-content: center;
    padding: 0 24px;
  }

  .aq-root .aq-nav-shell {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 24px;
    width: 100%;
    max-width: 1240px;
    padding: 10px 14px 10px 12px;
    background: color-mix(in srgb, var(--bg-2) 82%, transparent);
    -webkit-backdrop-filter: blur(22px) saturate(140%);
    backdrop-filter: blur(22px) saturate(140%);
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 20px;
    box-shadow:
      0 1px 0 rgba(255, 255, 255, .06) inset,
      0 18px 50px var(--shadow);
  }

  .aq-root.aq-light .aq-nav-shell {
    background: rgba(255, 255, 255, .88);
    border-color: rgba(20, 22, 31, .12);
    box-shadow: 0 10px 34px rgba(20, 22, 31, .10);
  }

  .aq-root .aq-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    white-space: nowrap;
  }

  .aq-root .aq-avatar {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: linear-gradient(135deg, var(--violet), var(--cyan));
    font: 700 13px var(--mono);
    color: #0B0E17;
    box-shadow: 0 6px 20px rgba(139, 124, 255, .35);
  }

  .aq-root .aq-logo-name {
    font-family: var(--display);
    font-weight: 800;
    font-size: 20px;
    letter-spacing: -.03em;
    color: var(--text);
  }

  .aq-root .aq-nav {
    justify-self: center;
    display: flex;
    align-items: center;
    padding: 4px;
    background: rgba(255, 255, 255, .05);
    border: 1px solid rgba(255, 255, 255, .09);
    border-radius: 14px;
    box-shadow: none;
    backdrop-filter: none;
  }

  .aq-root.aq-light .aq-nav {
    background: rgba(20, 22, 31, .05);
    border-color: rgba(20, 22, 31, .08);
  }

  .aq-root .aq-nav-links {
    display: flex;
    align-items: center;
    gap: 2px;
    font-size: 13.5px;
  }

  .aq-root .aq-nav-links a {
    position: relative;
    padding: 9px 16px;
    border-radius: 10px;
    text-decoration: none;
    font-weight: 600;
    color: var(--muted);
    transition: color .2s ease, background .2s ease;
  }

  .aq-root .aq-nav-links a::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: 4px;
    width: 0;
    height: 2px;
    border-radius: 2px;
    background: var(--cyan);
    transform: translateX(-50%);
    transition: width .25s ease;
  }

  .aq-root .aq-nav-links a:hover {
    color: var(--text);
    background: rgba(255, 255, 255, .07);
    transform: none;
  }

  .aq-root.aq-light .aq-nav-links a:hover {
    background: rgba(20, 22, 31, .07);
  }

  .aq-root .aq-nav-links a:hover::after {
    width: 18px;
  }

  .aq-root .aq-nav-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .aq-root .aq-theme-toggle {
    display: flex;
    align-items: center;
    gap: 3px;
    padding: 4px;
    background: rgba(255, 255, 255, .05);
    border: 1px solid rgba(255, 255, 255, .10);
    border-radius: 12px;
    box-shadow: none;
    backdrop-filter: none;
  }

  .aq-root.aq-light .aq-theme-toggle {
    background: #F0F0F7;
    border-color: rgba(20, 22, 31, .12);
  }

  .aq-root .aq-theme-btn {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border: 0;
    border-radius: 9px;
    background: transparent;
    color: var(--muted);
    cursor: pointer;
    transition: background .2s ease, color .2s ease, transform .2s ease;
  }

  .aq-root .aq-theme-btn:hover {
    color: var(--text);
    background: rgba(255, 255, 255, .08);
  }

  .aq-root.aq-light .aq-theme-btn:hover {
    background: rgba(20, 22, 31, .08);
  }

  .aq-root .aq-theme-btn svg {
    width: 16px;
    height: 16px;
    stroke-width: 2.2;
  }

  .aq-root .aq-theme-toggle .aq-theme-btn.aq-active {
    background: linear-gradient(135deg, #E3B95C, #CDA34F);
    color: #1A1405;
    box-shadow: 0 4px 12px rgba(205, 163, 79, .40);
  }

  .aq-root .aq-theme-toggle .aq-theme-btn.aq-active svg {
    stroke: #1A1405;
  }

  .aq-root.aq-light .aq-theme-toggle .aq-theme-btn.aq-active {
    background: linear-gradient(135deg, #B8841F, #9A6C14);
    color: #fff;
    box-shadow: 0 4px 12px rgba(154, 108, 20, .35);
  }

  .aq-root.aq-light .aq-theme-toggle .aq-theme-btn.aq-active svg {
    stroke: #fff;
  }

  .aq-root .aq-nav-cta {
    padding: 12px 20px;
    border: 0;
    border-radius: 12px;
    font: 700 13.5px var(--body);
    white-space: nowrap;
    cursor: pointer;
    background: var(--btn-grad);
    color: var(--btn-text);
    box-shadow: 0 6px 20px var(--btn-glow), inset 0 1px 0 rgba(255, 255, 255, .4);
    transition: transform .25s ease, box-shadow .3s ease;
  }

  .aq-root .aq-nav-cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 28px var(--btn-glow), inset 0 1px 0 rgba(255, 255, 255, .5);
  }

  .aq-root.aq-light .aq-nav-cta {
    background: linear-gradient(135deg, #0F8F86, #0B6F68);
    color: #fff;
    box-shadow: 0 6px 18px rgba(11, 111, 104, .35);
  }

  .aq-root.aq-light .aq-nav-cta:hover {
    box-shadow: 0 10px 26px rgba(11, 111, 104, .45);
  }

  .aq-root.aq-light {
    --muted: #3B3E55;
    --cyan: #0E8A80;
  }

  .aq-root .aq-nav-links a:focus-visible,
  .aq-root .aq-theme-btn:focus-visible,
  .aq-root .aq-nav-cta:focus-visible {
    outline: 2px solid var(--cyan);
    outline-offset: 2px;
  }

  @media (max-width: 1100px) {
    .aq-root .aq-nav-shell { gap: 12px; }
    .aq-root .aq-nav-links a { padding: 9px 11px; font-size: 12.5px; }
    .aq-root .aq-logo-name { font-size: 17px; }
  }

  @media (max-width: 900px) {
    .aq-root .aq-nav-outer { top: 10px; padding: 0 16px; }
    .aq-root .aq-nav-shell { grid-template-columns: 1fr auto; padding: 10px 12px; }
    .aq-root .aq-nav { display: none; }
  }

  @media (max-width: 560px) {
    .aq-root .aq-theme-toggle { display: none; }
    .aq-root .aq-logo-name { font-size: 16px; }
    .aq-root .aq-avatar { width: 38px; height: 38px; }
    .aq-root .aq-nav-cta { padding: 11px 15px; font-size: 12px; }
  }

  /* ===== BUTTONS: flat, solid, no glow ===== */
  .aq-root, .aq-root.aq-light{
    --accent:linear-gradient(135deg,#0F8F86,#0B6F68);
    --accent-hover:linear-gradient(135deg,#13A79D,#0D8279);
    --accent-border:#0A5F59;
    --accent-text:#FFFFFF;
    --btn-grad:var(--accent);
    --btn-text:var(--accent-text);
    --btn-glow:transparent;
  }

  .aq-root .aq-eyebrow,
  .aq-root .aq-hero-available-badge{
    background:rgba(15,143,134,.18);
    color:#5EE0D4;
    border:1px solid rgba(15,143,134,.85);
    border-radius:999px;
    font-weight:600;
    backdrop-filter:none;
  }
  .aq-root.aq-light .aq-eyebrow,
  .aq-root.aq-light .aq-hero-available-badge{
    background:rgba(15,143,134,.10);
    color:#0B6F68;
    border-color:rgba(11,111,104,.7);
  }
  .aq-root .aq-eyebrow .dot,
  .aq-root .aq-hero-available-badge .dot{
    background:#2DD4C6;
    box-shadow:0 0 0 3px rgba(45,212,198,.25);
  }

  .aq-root .aq-btn-grad,
  .aq-root .aq-modal-submit,
  .aq-root .aq-nav-cta{
    background:var(--accent);
    color:var(--accent-text);
    font-weight:600;
    letter-spacing:0;
    text-shadow:none;
    border:1px solid var(--accent-border);
    border-radius:999px;
    box-shadow:0 1px 0 rgba(0,0,0,.25);
    animation:none;
    transition:background .15s ease, transform .15s ease, box-shadow .15s ease;
  }
  .aq-root .aq-btn-grad::before{ display:none; }
  .aq-root .aq-btn-grad{ padding:13px 24px; font-size:15px; }
  .aq-root .aq-btn-grad:hover,
  .aq-root .aq-modal-submit:hover,
  .aq-root .aq-nav-cta:hover{
    background:var(--accent-hover);
    transform:translateY(-1px);
    box-shadow:0 3px 0 rgba(0,0,0,.25);
  }
  .aq-root .aq-btn-grad:active,
  .aq-root .aq-modal-submit:active,
  .aq-root .aq-nav-cta:active{
    transform:translateY(1px);
    box-shadow:none;
  }
  .aq-root .aq-btn-grad .aq-btn-arrow{ stroke:currentColor; }

  .aq-root .aq-btn-outline{
    background:transparent;
    color:var(--text);
    font-weight:600;
    border:1.5px solid rgba(255,255,255,.45);
    border-radius:999px;
    padding:13px 24px;
    font-size:15px;
    box-shadow:none;
    backdrop-filter:none;
  }
  .aq-root .aq-btn-outline:hover{
    background:rgba(255,255,255,.08);
    border-color:#FFFFFF;
    color:var(--text);
    transform:translateY(-1px);
    box-shadow:none;
  }
  .aq-root.aq-light .aq-btn-outline{
    color:#14161F;
    border-color:rgba(20,22,31,.55);
  }
  .aq-root.aq-light .aq-btn-outline:hover{
    background:rgba(20,22,31,.06);
    border-color:#14161F;
  }

  .aq-root .aq-modal-submit{ border-radius:12px; }

  .aq-root .aq-theme-toggle{ border-radius:10px; }
  .aq-root .aq-theme-btn{ color:#C3C8E4; border-radius:7px; }
  .aq-root .aq-theme-btn:hover{ color:#FFFFFF; }
  .aq-root.aq-light .aq-theme-btn{ color:#3B3E55; }
  .aq-root.aq-light .aq-theme-btn:hover{ color:#14161F; }
  .aq-root .aq-theme-toggle .aq-theme-btn.aq-active,
  .aq-root.aq-light .aq-theme-toggle .aq-theme-btn.aq-active{
    background:var(--accent);
    color:var(--accent-text);
    border:0;
    box-shadow:none;
  }
  .aq-root .aq-theme-toggle .aq-theme-btn.aq-active:hover,
  .aq-root.aq-light .aq-theme-toggle .aq-theme-btn.aq-active:hover{ color:var(--accent-text); }
  .aq-root .aq-theme-toggle .aq-theme-btn.aq-active svg,
  .aq-root.aq-light .aq-theme-toggle .aq-theme-btn.aq-active svg{ stroke:var(--accent-text); }

  .aq-root .aq-copy-btn,
  .aq-root .aq-social-icon{ color:var(--text); border-color:rgba(255,255,255,.28); border-radius:8px; }
  .aq-root .aq-social-icon{ border-radius:8px; }
  .aq-root.aq-light .aq-copy-btn,
  .aq-root.aq-light .aq-social-icon{ border-color:rgba(20,22,31,.3); }
  .aq-root .aq-copy-btn:hover,
  .aq-root .aq-social-icon:hover{ color:var(--text); border-color:var(--text); background:rgba(255,255,255,.08); transform:none; }
  .aq-root.aq-light .aq-copy-btn:hover,
  .aq-root.aq-light .aq-social-icon:hover{ background:rgba(20,22,31,.06); }

  .aq-root .aq-btn-grad:focus-visible,
  .aq-root .aq-btn-outline:focus-visible,
  .aq-root .aq-modal-submit:focus-visible,
  .aq-root .aq-nav-cta:focus-visible{ outline:2px solid var(--text); outline-offset:3px; }

  /* ===== CONTRAST CONSISTENCY ===== */
  .aq-root.aq-light{ --cyan:#0A766E; }
  .aq-root.aq-light .aq-t-date{ color:#8A5A0B; background:rgba(138,90,11,.10); border-color:rgba(138,90,11,.35); }
  .aq-root.aq-light .aq-t-item.aq-current .aq-t-date{ color:#0A766E; background:rgba(10,118,110,.10); border-color:rgba(10,118,110,.35); }

  .aq-root .aq-btn-outline{ border-color:#1FB5A9; }
  .aq-root.aq-light .aq-btn-outline{ border-color:#0B6F68; color:#0B5550; }
  .aq-root .aq-btn-outline:hover,
  .aq-root.aq-light .aq-btn-outline:hover{
    background:linear-gradient(135deg,#0F8F86,#0B6F68);
    color:#FFFFFF;
    border-color:#0B6F68;
  }

  .aq-root .aq-btn-grad,
  .aq-root .aq-modal-submit,
  .aq-root .aq-nav-cta{ font-weight:700; }

  .aq-root .aq-field input,
  .aq-root .aq-field select,
  .aq-root .aq-field textarea{ border-color:rgba(255,255,255,.26); }
  .aq-root.aq-light .aq-field input,
  .aq-root.aq-light .aq-field select,
  .aq-root.aq-light .aq-field textarea{ border-color:rgba(20,22,31,.30); background:#FFFFFF; }
  .aq-root .aq-field input::placeholder,
  .aq-root .aq-field textarea::placeholder{ color:var(--muted); opacity:.75; }
  .aq-root .aq-field input:focus,
  .aq-root .aq-field select:focus,
  .aq-root .aq-field textarea:focus{ border-color:var(--cyan); box-shadow:0 0 0 3px rgba(31,181,169,.22); }

  .aq-root .aq-skill-tag,
  .aq-root .aq-stack-chip{ border-color:rgba(255,255,255,.18); }
  .aq-root.aq-light .aq-skill-tag,
  .aq-root.aq-light .aq-stack-chip{ border-color:rgba(20,22,31,.20); }
  .aq-root.aq-light .aq-skill-card,
  .aq-root.aq-light .aq-t-card,
  .aq-root.aq-light .aq-about-card,
  .aq-root.aq-light .aq-about-quote,
  .aq-root.aq-light .aq-info-card,
  .aq-root.aq-light .aq-availability-card,
  .aq-root.aq-light .aq-contact-form-card{ border-color:rgba(20,22,31,.16); background:rgba(255,255,255,.92); }

  /* ===== SHARP CORNERS: buttons only ===== */
  .aq-root .aq-btn-grad,
  .aq-root .aq-btn-outline,
  .aq-root .aq-modal-submit,
  .aq-root .aq-copy-btn,
  .aq-root .aq-modal-close{ border-radius:0; }

  .aq-root .aq-nav-shell{ border-radius:28px; }
  .aq-root .aq-nav{ border-radius:22px; }
  .aq-root .aq-nav-links a{ border-radius:16px; }
  .aq-root .aq-nav-links a::after{ border-radius:2px; }
  .aq-root .aq-avatar{ border-radius:16px; }
  .aq-root .aq-nav-cta{ border-radius:18px; }
  .aq-root .aq-theme-toggle{ border-radius:18px; }
  .aq-root .aq-theme-btn{ border-radius:13px; }

  /* ===== HERO COPY + CTA ===== */
  .aq-root .aq-hero-sub{ font-size:18px; line-height:1.7; max-width:56ch; margin-top:22px; }
  .aq-root .aq-hero-sub strong{ color:var(--text); font-weight:600; }
  .aq-root .aq-hero-ctas{ margin-top:30px; gap:12px; }
  .aq-root .aq-hero-ctas .aq-btn-grad,
  .aq-root .aq-hero-ctas .aq-btn-outline{ padding:15px 28px; font-size:15px; }
  .aq-root .aq-hero-trust{ list-style:none; display:flex; flex-wrap:wrap; gap:8px 22px; margin:18px 0 0; padding:0; font-family:var(--mono); font-size:12px; color:var(--muted); opacity:0; animation:aq-rise .8s ease .45s forwards; }
  .aq-root .aq-hero-trust li{ display:flex; align-items:center; gap:7px; }
  .aq-root .aq-hero-trust li::before{ content:"✓"; color:var(--cyan); font-weight:700; }

  /* ===== HERO BACKGROUND ANIMATION ===== */
  .aq-root .aq-hero{ overflow:hidden; }
  .aq-root .aq-hero > .aq-wrap{ position:relative; z-index:1; }

  /* ===== HERO SCENE (developer at work) ===== */
  .aq-root{ --sc-desk:#2A3158; --sc-chair:#3A4270; --sc-pants:#2B3158; --sc-frame:#1B2036; --sc-kb:#3A4270; --sc-key:#99A0C2; --sc-floor:rgba(0,0,0,.35); }
  .aq-root.aq-light{ --sc-desk:#B9BFDD; --sc-chair:#8E96C4; --sc-pants:#3B4478; --sc-frame:#1B2036; --sc-kb:#8E96C4; --sc-key:#3B3E55; --sc-floor:rgba(20,22,31,.14); }
  .aq-root .aq-hero-scene{ position:absolute; right:48px; top:46%; transform:translateY(-50%); width:clamp(380px,35vw,540px); pointer-events:none; z-index:0; }
  @media (max-width:1180px){ .aq-root .aq-hero-scene{ display:none; } }
  .aq-root .aq-scene{ width:100%; height:auto; display:block; overflow:visible; }
  .aq-root .aq-scene *{ transform-box:fill-box; }
  .aq-root .aq-sc-desk{ fill:var(--sc-desk); }
  .aq-root .aq-sc-chair{ fill:var(--sc-chair); }
  .aq-root .aq-sc-pants{ fill:var(--sc-pants); }
  .aq-root .aq-sc-frame,.aq-root .aq-sc-stand{ fill:var(--sc-frame); }
  .aq-root .aq-sc-kb{ fill:var(--sc-kb); }
  .aq-root .aq-sc-key{ fill:var(--sc-key); opacity:.3; animation:aq-sc-key .9s ease-in-out infinite; }
  .aq-root .aq-sc-floor{ fill:var(--sc-floor); }
  .aq-root .aq-sc-wire{ stroke:var(--cyan); stroke-width:1.5; stroke-opacity:.55; fill:none; }
  .aq-root .aq-sc-k{ fill:#4F8CFF; } .aq-root .aq-sc-s{ fill:#34E3D6; } .aq-root .aq-sc-f{ fill:#FFC15E; } .aq-root .aq-sc-c{ fill:#5B6385; } .aq-root .aq-sc-p{ fill:#99A0C2; }
  .aq-root .aq-sc-line{ transform-origin:left center; animation:aq-sc-type 8s ease-in-out infinite; }
  .aq-root .aq-sc-cursor{ animation:aq-caret-blink 1s step-end infinite; }
  .aq-root .aq-sc-hand{ animation:aq-sc-tap .32s ease-in-out infinite; }
  .aq-root .aq-sc-hand-2{ animation-delay:.16s; }
  .aq-root .aq-sc-head{ animation:aq-sc-bob 2.6s ease-in-out infinite; }
  .aq-root .aq-sc-eye{ transform-origin:center; animation:aq-sc-blink 4.5s ease-in-out infinite; }
  .aq-root .aq-sc-steam{ animation:aq-sc-steam 2.4s ease-in-out infinite; }
  .aq-root .aq-sc-steam-2{ animation-delay:1.1s; }
  .aq-root .aq-sc-float{ animation:aq-sc-float 4.8s ease-in-out infinite; }
  .aq-root .aq-sc-chip{ fill:var(--bg-2); stroke:rgba(79,140,255,.55); stroke-width:1.5; }
  .aq-root .aq-sc-chip-text{ fill:var(--text); }
  .aq-root .aq-sc-toast{ transform-origin:center; animation:aq-sc-toast 7s ease-in-out infinite; }
  .aq-root .aq-sc-toast-bg{ fill:var(--bg-2); stroke:rgba(52,211,153,.7); stroke-width:1.5; }
  @keyframes aq-sc-type{ 0%{transform:scaleX(0);} 14%{transform:scaleX(1);} 86%{transform:scaleX(1);} 100%{transform:scaleX(0);} }
  @keyframes aq-sc-tap{ 0%,100%{transform:translateY(0);} 50%{transform:translateY(-3px);} }
  @keyframes aq-sc-key{ 0%,100%{opacity:.25;} 50%{opacity:1;} }
  @keyframes aq-sc-bob{ 0%,100%{transform:translateY(0);} 50%{transform:translateY(2px);} }
  @keyframes aq-sc-blink{ 0%,92%,100%{transform:scaleY(1);} 95%{transform:scaleY(.1);} }
  @keyframes aq-sc-steam{ 0%{transform:translateY(6px);opacity:0;} 30%{opacity:.8;} 100%{transform:translateY(-12px);opacity:0;} }
  @keyframes aq-sc-float{ 0%,100%{transform:translateY(0);} 50%{transform:translateY(-10px);} }
  @keyframes aq-sc-toast{ 0%,10%{opacity:0;transform:translateY(8px) scale(.92);} 16%,68%{opacity:1;transform:none;} 76%,100%{opacity:0;transform:translateY(-6px);} }
  @media (prefers-reduced-motion: reduce){ .aq-root .aq-scene *{ animation:none; } .aq-root .aq-sc-toast{ opacity:1; } }

  /* ===== LIGHT MODE GLOW-UP ===== */

  /* 1. Background: soft lavender to mint wash, colourful orbs, dotted grid */
  .aq-root.aq-light{
    background:
      radial-gradient(1100px 600px at 8% -5%, rgba(47,107,222,.16), transparent 60%),
      radial-gradient(900px 600px at 100% 10%, rgba(31,181,169,.15), transparent 60%),
      linear-gradient(180deg,#F6F9FF 0%,#F1F8F8 55%,#FBF8F3 100%);
    --card:rgba(255,255,255,.88);
    --shadow:rgba(30,60,130,.12);
  }
  .aq-root.aq-light .aq-bg-orbs{ opacity:1; }
  .aq-root.aq-light .aq-bg-orb{ filter:blur(90px); }
  .aq-root.aq-light .aq-bg-orb-1{ background:radial-gradient(circle,rgba(47,107,222,.30),transparent 70%); }
  .aq-root.aq-light .aq-bg-orb-2{ background:radial-gradient(circle,rgba(31,181,169,.26),transparent 70%); }
  .aq-root.aq-light .aq-bg-orb-3{ background:radial-gradient(circle,rgba(255,170,120,.22),transparent 70%); }
  .aq-root.aq-light .aq-bg-grid{
    opacity:.22;
    background-image:radial-gradient(rgba(20,22,31,.28) 1px,transparent 1.2px);
    background-size:28px 28px;
    -webkit-mask-image:radial-gradient(ellipse 80% 70% at 50% 25%,#000 20%,transparent 75%);
    mask-image:radial-gradient(ellipse 80% 70% at 50% 25%,#000 20%,transparent 75%);
  }
  .aq-root.aq-light ::selection{ background:rgba(47,107,222,.28); }

  /* 2. Navbar: frosted white with soft lift */
  .aq-root.aq-light .aq-nav-shell{
    background:rgba(255,255,255,.80);
    border:1px solid rgba(47,107,222,.20);
    box-shadow:0 1px 0 #fff inset, 0 14px 40px rgba(30,60,130,.12);
  }
  .aq-root.aq-light .aq-nav{ background:rgba(47,107,222,.07); border-color:rgba(47,107,222,.14); }
  .aq-root.aq-light .aq-nav-links a:hover{ background:#fff; color:#14161F; box-shadow:0 2px 10px rgba(30,60,130,.10); }
  .aq-root.aq-light .aq-avatar{ color:#fff; box-shadow:0 8px 20px rgba(47,107,222,.40); }

  /* 3. Hero text: richer gradient + dark readable body */
  .aq-root.aq-light .aq-grad-text{
    background-image:linear-gradient(100deg,#1E54C4 0%,#2F6BDE 30%,#0A9F94 65%,#1E54C4 100%);
    background-size:220% auto;
  }
  .aq-root.aq-light .aq-hero h1{ color:#12142A; }
  .aq-root.aq-light .aq-hero-sub{ color:#3B3E55; }
  .aq-root.aq-light .aq-eyebrow{ background:#fff; box-shadow:0 4px 16px rgba(15,143,134,.15); }
  .aq-root.aq-light .aq-role-typer .aq-prompt{ color:#6B6F8E; }
  .aq-root.aq-light .aq-stat-number{ background-image:linear-gradient(135deg,#1E54C4,#0A9F94); }
  .aq-root.aq-light .aq-hero-stats{ border-top-color:rgba(20,22,31,.12); }

  /* 4. Buttons: teal gradient with coloured shadow */
  .aq-root.aq-light .aq-btn-grad,
  .aq-root.aq-light .aq-modal-submit,
  .aq-root.aq-light .aq-nav-cta{
    background:linear-gradient(135deg,#12A398,#0B6F68);
    border-color:#0A5F59;
    box-shadow:0 8px 22px rgba(11,111,104,.30);
  }
  .aq-root.aq-light .aq-btn-grad:hover,
  .aq-root.aq-light .aq-modal-submit:hover,
  .aq-root.aq-light .aq-nav-cta:hover{ box-shadow:0 12px 28px rgba(11,111,104,.40); }
  .aq-root.aq-light .aq-btn-outline{ background:#fff; box-shadow:0 4px 14px rgba(30,60,130,.08); }

  /* 5. Marquee strip */
  .aq-root.aq-light .aq-marquee{
    background:linear-gradient(90deg,rgba(47,107,222,.08),rgba(255,255,255,.9) 30%,rgba(255,255,255,.9) 70%,rgba(31,181,169,.10));
    border-color:rgba(20,22,31,.10);
  }
  .aq-root.aq-light .aq-marquee-item{ color:#2A2D45; font-weight:500; }
  .aq-root.aq-light .aq-marquee-dot{ background:linear-gradient(135deg,#2F6BDE,#0A9F94); }

  /* 6. Sections: alternating tint + gradient label pill */
  .aq-root.aq-light .aq-section{ border-top-color:rgba(20,22,31,.07); }
  .aq-root.aq-light #work,
  .aq-root.aq-light #about{ background:linear-gradient(180deg,rgba(47,107,222,.045),rgba(31,181,169,.04)); }
  .aq-root.aq-light .aq-section-label{
    display:inline-block; color:#1E54C4; background:rgba(47,107,222,.10);
    border:1px solid rgba(47,107,222,.22); padding:6px 14px; border-radius:999px;
    font-size:11.5px; margin-bottom:16px;
  }
  .aq-root.aq-light .aq-section-title{ color:#12142A; }

  /* 7. Cards: white, layered shadow, gradient top edge on hover */
  .aq-root.aq-light .aq-skill-card,
  .aq-root.aq-light .aq-t-card,
  .aq-root.aq-light .aq-about-card,
  .aq-root.aq-light .aq-about-quote,
  .aq-root.aq-light .aq-info-card,
  .aq-root.aq-light .aq-availability-card,
  .aq-root.aq-light .aq-contact-form-card{
    background:#fff;
    border:1px solid rgba(30,60,130,.12);
    box-shadow:0 1px 2px rgba(20,22,31,.04), 0 10px 30px rgba(30,60,130,.08);
  }
  .aq-root.aq-light .aq-skill-card:hover,
  .aq-root.aq-light .aq-t-card:hover{
    border-color:rgba(47,107,222,.45);
    box-shadow:0 2px 4px rgba(20,22,31,.05), 0 24px 50px rgba(30,60,130,.16);
  }
  .aq-root.aq-light .aq-skill-card::before,
  .aq-root.aq-light .aq-t-card::before{
    content:''; position:absolute; left:0; right:0; top:0; height:3px; z-index:2;
    border-radius:20px 20px 0 0;
    background:linear-gradient(90deg,#2F6BDE,#1FB5A9,#FFC15E);
    opacity:0; transition:opacity .3s;
  }
  .aq-root.aq-light .aq-skill-card:hover::before,
  .aq-root.aq-light .aq-t-card:hover::before,
  .aq-root.aq-light .aq-t-featured .aq-t-card::before{ opacity:1; }
  .aq-root.aq-light .aq-t-featured .aq-t-card{
    background:linear-gradient(180deg,#fff,#F4FBFA);
    border-color:rgba(10,118,110,.30);
  }
  .aq-root.aq-light .aq-skill-icon{
    background:linear-gradient(135deg,rgba(47,107,222,.18),rgba(31,181,169,.16));
    border-color:rgba(47,107,222,.30);
  }
  .aq-root.aq-light .aq-skill-card h4{ color:#1E54C4; }
  .aq-root.aq-light .aq-step-num{ color:#1E54C4; }
  .aq-root.aq-light .aq-spotlight::after{
    background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),rgba(47,107,222,.10),transparent 65%);
  }

  /* 8. Chips and tags */
  .aq-root.aq-light .aq-skill-tag,
  .aq-root.aq-light .aq-stack-chip{ background:#F1F6FF; color:#2A2D45; border-color:rgba(47,107,222,.22); }
  .aq-root.aq-light .aq-skill-tag:hover{ background:#2F6BDE; color:#fff; border-color:#2F6BDE; }
  .aq-root.aq-light .aq-stack-chip:hover{ background:#0A766E; color:#fff; border-color:#0A766E; }

  /* 9. Timeline */
  .aq-root.aq-light .aq-timeline::before{ background:linear-gradient(180deg,#2F6BDE,#1FB5A9 60%,transparent); opacity:.7; }
  .aq-root.aq-light .aq-t-dot{ background:#fff; box-shadow:0 0 0 4px rgba(47,107,222,.14); }
  .aq-root.aq-light .aq-t-item.aq-current .aq-t-dot,
  .aq-root.aq-light .aq-t-featured .aq-t-dot{ box-shadow:0 0 0 4px rgba(31,181,169,.20); }
  .aq-root.aq-light .aq-t-role{ color:#12142A; }
  .aq-root.aq-light .aq-t-desc li:hover{ color:#12142A; }
  .aq-root.aq-light .aq-node-box{ fill:#F1F6FF; }
  .aq-root.aq-light .aq-node-title{ fill:#12142A; }

  /* 10. Contact + modal */
  .aq-root.aq-light .aq-field input,
  .aq-root.aq-light .aq-field select,
  .aq-root.aq-light .aq-field textarea{ background:#F9FBFF; }
  .aq-root.aq-light .aq-info-icon{ background:rgba(47,107,222,.12); color:#1E54C4; }
  .aq-root.aq-light .aq-modal{ background:#fff; box-shadow:0 40px 90px rgba(30,60,130,.28); }
  .aq-root.aq-light .aq-modal-backdrop{ background:rgba(30,25,70,.38); }

  /* 11. Hero illustration: lighter glow, softer shadows */
  .aq-root.aq-light .aq-hero-scene{ filter:drop-shadow(0 24px 40px rgba(30,60,130,.18)); }
  .aq-root.aq-light .aq-sc-chip{ fill:#fff; stroke:rgba(47,107,222,.5); }
  .aq-root.aq-light .aq-sc-toast-bg{ fill:#fff; }
  .aq-root.aq-light .aq-sc-floor{ fill:rgba(30,60,130,.12); }

  /* 12. Footer + scroll bar */
  .aq-root.aq-light .aq-footer{ background:rgba(255,255,255,.7); border-top-color:rgba(20,22,31,.08); }
  .aq-root.aq-light .aq-scroll-progress-fill{ background:linear-gradient(90deg,#2F6BDE,#1FB5A9,#FFC15E); }

  /* ===== CINEMATIC BACKGROUND (video-style) ===== */
  .aq-root .aq-cine{ position:absolute; inset:0; overflow:hidden; }
  .aq-root .aq-cine-video{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .aq-root .aq-cine-veil{ position:absolute; inset:0; background:linear-gradient(180deg,rgba(11,14,23,.72),rgba(11,14,23,.55) 40%,rgba(11,14,23,.88)); }
  .aq-root.aq-light .aq-cine-veil{ background:linear-gradient(180deg,rgba(246,246,251,.84),rgba(246,246,251,.70) 40%,rgba(246,246,251,.94)); }

  /* moving aurora */
  .aq-root .aq-aurora{ position:absolute; inset:-25%; filter:blur(80px) saturate(150%); opacity:.85; }
  .aq-root .aq-aurora i{ position:absolute; display:block; border-radius:50%; mix-blend-mode:screen; will-change:transform; }
  .aq-root .aq-aurora .a1{ width:60vmax; height:60vmax; left:-8%; top:-12%; background:radial-gradient(circle,rgba(79,140,255,.75),transparent 65%); animation:aq-au1 26s ease-in-out infinite alternate; }
  .aq-root .aq-aurora .a2{ width:55vmax; height:55vmax; right:-10%; top:5%; background:radial-gradient(circle,rgba(52,227,214,.60),transparent 65%); animation:aq-au2 30s ease-in-out infinite alternate; }
  .aq-root .aq-aurora .a3{ width:48vmax; height:48vmax; left:25%; bottom:-20%; background:radial-gradient(circle,rgba(255,122,104,.45),transparent 65%); animation:aq-au3 34s ease-in-out infinite alternate; }
  .aq-root .aq-aurora .a4{ width:38vmax; height:38vmax; right:25%; top:-15%; background:radial-gradient(circle,rgba(255,193,94,.30),transparent 65%); animation:aq-au4 22s ease-in-out infinite alternate; }
  .aq-root .aq-aurora .a5{ width:42vmax; height:42vmax; left:-12%; bottom:5%; background:radial-gradient(circle,rgba(40,150,255,.50),transparent 65%); animation:aq-au5 28s ease-in-out infinite alternate; }
  @keyframes aq-au1{ 0%{transform:translate(0,0) rotate(0) scale(1);} 50%{transform:translate(18vw,10vh) rotate(25deg) scale(1.15);} 100%{transform:translate(6vw,26vh) rotate(-15deg) scale(.95);} }
  @keyframes aq-au2{ 0%{transform:translate(0,0) scale(1);} 50%{transform:translate(-16vw,14vh) scale(1.2);} 100%{transform:translate(-4vw,-8vh) scale(.9);} }
  @keyframes aq-au3{ 0%{transform:translate(0,0) scale(1);} 50%{transform:translate(-14vw,-12vh) scale(1.1);} 100%{transform:translate(12vw,-4vh) scale(1.2);} }
  @keyframes aq-au4{ 0%{transform:translate(0,0) scale(1);} 100%{transform:translate(-18vw,20vh) scale(1.3);} }
  @keyframes aq-au5{ 0%{transform:translate(0,0) scale(1);} 50%{transform:translate(20vw,-14vh) scale(1.15);} 100%{transform:translate(8vw,8vh) scale(.95);} }

  /* travelling perspective grid floor */
  .aq-root .aq-cine-floor{
    position:absolute; left:-50%; right:-50%; bottom:-8%; height:62%; perspective:520px;
    -webkit-mask-image:linear-gradient(to top,#000 8%,transparent 85%);
    mask-image:linear-gradient(to top,#000 8%,transparent 85%);
  }
  .aq-root .aq-cine-floor::before{
    content:''; position:absolute; inset:0; transform:rotateX(62deg); transform-origin:50% 100%;
    background-image:linear-gradient(rgba(52,227,214,.38) 1px,transparent 1px),linear-gradient(90deg,rgba(79,140,255,.38) 1px,transparent 1px);
    background-size:64px 64px; animation:aq-floor 3.2s linear infinite;
  }
  @keyframes aq-floor{ to{ background-position:0 64px,0 0; } }

  /* sweeping light beams */
  .aq-root .aq-beam{ position:absolute; top:-30%; width:16vmax; height:160%; filter:blur(18px); opacity:0; animation:aq-beam 14s ease-in-out infinite; }
  .aq-root .aq-beam.b1{ left:-10%; background:linear-gradient(180deg,transparent,rgba(79,140,255,.20),transparent); }
  .aq-root .aq-beam.b2{ left:30%; background:linear-gradient(180deg,transparent,rgba(52,227,214,.18),transparent); animation-delay:-5s; }
  .aq-root .aq-beam.b3{ left:65%; background:linear-gradient(180deg,transparent,rgba(255,193,94,.14),transparent); animation-delay:-9s; }
  @keyframes aq-beam{ 0%,100%{ transform:translateX(-12vw) rotate(24deg); opacity:0; } 50%{ transform:translateX(22vw) rotate(24deg); opacity:1; } }

  /* rising sparks */
  .aq-root .aq-spark{ position:absolute; bottom:-10px; width:3px; height:3px; border-radius:50%; background:#fff; box-shadow:0 0 8px 2px rgba(52,227,214,.7); opacity:0; animation:aq-spark linear infinite; }
  @keyframes aq-spark{ 0%{ transform:translate(0,0) scale(.6); opacity:0; } 10%{ opacity:.9; } 90%{ opacity:.6; } 100%{ transform:translate(var(--dx,20px),-105vh) scale(1.2); opacity:0; } }

  .aq-root .aq-cine-vignette{ position:absolute; inset:0; background:radial-gradient(ellipse at 50% 35%,transparent 45%,rgba(4,6,12,.60) 100%); }

  /* light mode version of the background */
  .aq-root.aq-light .aq-aurora{ opacity:.60; filter:blur(70px) saturate(120%); }
  .aq-root.aq-light .aq-aurora i{ mix-blend-mode:normal; }
  .aq-root.aq-light .aq-cine-floor::before{ background-image:linear-gradient(rgba(76,63,214,.26) 1px,transparent 1px),linear-gradient(90deg,rgba(10,159,148,.26) 1px,transparent 1px); }
  .aq-root.aq-light .aq-beam.b1{ background:linear-gradient(180deg,transparent,rgba(47,107,222,.16),transparent); }
  .aq-root.aq-light .aq-beam.b2{ background:linear-gradient(180deg,transparent,rgba(31,181,169,.14),transparent); }
  .aq-root.aq-light .aq-beam.b3{ background:linear-gradient(180deg,transparent,rgba(255,170,120,.14),transparent); }
  .aq-root.aq-light .aq-spark{ background:#2F6BDE; box-shadow:0 0 8px 2px rgba(47,107,222,.55); }
  .aq-root.aq-light .aq-cine-vignette{ background:radial-gradient(ellipse at 50% 35%,transparent 55%,rgba(246,246,251,.75) 100%); }

  @media (prefers-reduced-motion: reduce){
    .aq-root .aq-aurora i,.aq-root .aq-beam,.aq-root .aq-spark,.aq-root .aq-cine-floor::before{ animation:none; }
    .aq-root .aq-spark{ display:none; }
  }

  /* ===== PREMIUM HERO SCENE ===== */
  .aq-root{ --sc-desk-a:#3B4474; --sc-desk-b:#232A52; }
  .aq-root.aq-light{ --sc-desk-a:#CFD4EE; --sc-desk-b:#A9B0D6; }
  .aq-root .aq-hero-scene{ width:clamp(400px,37vw,580px); animation:aq-fade-in 1.2s ease .3s both; }
  .aq-root .aq-scene-stage{
    position:relative; transform-style:preserve-3d; will-change:transform;
    transform:perspective(1200px) rotateY(calc(var(--px,0) * -6deg)) rotateX(calc(var(--py,0) * 4deg));
  }
  .aq-root .aq-scene{ filter:drop-shadow(0 30px 50px rgba(0,0,0,.35)); }
  .aq-root.aq-light .aq-scene{ filter:drop-shadow(0 26px 40px rgba(30,60,130,.22)); }

  .aq-root .aq-scene-halo{ position:absolute; inset:-10%; border-radius:50%; background:radial-gradient(circle at 55% 45%,rgba(79,140,255,.38),rgba(52,227,214,.14) 45%,transparent 70%); filter:blur(10px); animation:aq-halo 6s ease-in-out infinite; }
  @keyframes aq-halo{ 0%,100%{ transform:scale(1); opacity:.8; } 50%{ transform:scale(1.06); opacity:1; } }
  .aq-root .aq-scene-ring{
    position:absolute; width:112%; aspect-ratio:1; left:-6%; top:50%; border-radius:50%;
    background:conic-gradient(from 0deg,rgba(79,140,255,0),rgba(79,140,255,.65),rgba(52,227,214,.65),rgba(255,193,94,.40),rgba(79,140,255,0));
    -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 1px));
    mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 1px));
    animation:aq-ring 14s linear infinite;
  }
  .aq-root .aq-scene-ring.r2{ width:90%; left:5%; background:none; -webkit-mask:none; mask:none; border:1px dashed rgba(52,227,214,.35); animation:aq-ring 26s linear infinite reverse; }
  @keyframes aq-ring{ from{ transform:translateY(-50%) rotate(0); } to{ transform:translateY(-50%) rotate(360deg); } }

  .aq-root .aq-sc-scroll{ animation:aq-sc-scroll 10s linear infinite; }
  @keyframes aq-sc-scroll{ to{ transform:translateY(-168px); } }
  .aq-root .aq-sc-glare{ animation:aq-sc-glare 7s ease-in-out infinite; }
  @keyframes aq-sc-glare{ 0%,55%{ transform:translateX(-90px); opacity:0; } 65%{ opacity:1; } 100%{ transform:translateX(230px); opacity:0; } }
  .aq-root .aq-sc-pulse{ animation:aq-sc-pulse 3s ease-in-out infinite; }
  @keyframes aq-sc-pulse{ 0%,100%{ opacity:.55; } 50%{ opacity:1; } }
  .aq-root .aq-sc-leaf{ transform-origin:50% 100%; animation:aq-sc-sway 4s ease-in-out infinite; }
  @keyframes aq-sc-sway{ 0%,100%{ transform:rotate(-2.5deg); } 50%{ transform:rotate(2.5deg); } }
  .aq-root .aq-sc-note{ animation:aq-note 3.2s ease-out infinite; }
  @keyframes aq-note{ 0%{ transform:translate(0,6px); opacity:0; } 25%{ opacity:.9; } 100%{ transform:translate(-8px,-26px); opacity:0; } }

  /* floating glass cards */
  .aq-root .aq-glass-pos{ position:absolute; transform:translate3d(calc(var(--px,0) * var(--dx,0) * 1px),calc(var(--py,0) * var(--dy,0) * 1px),0); }
  .aq-root .aq-glass{
    display:flex; align-items:center; gap:10px; padding:11px 14px; border-radius:16px;
    background:linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,.05));
    border:1px solid rgba(255,255,255,.22);
    -webkit-backdrop-filter:blur(16px) saturate(150%); backdrop-filter:blur(16px) saturate(150%);
    box-shadow:0 18px 40px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.25);
    color:var(--text); font:600 12.5px var(--body); white-space:nowrap;
    animation:aq-glass-float 6s ease-in-out infinite;
  }
  .aq-root.aq-light .aq-glass{
    background:linear-gradient(135deg,rgba(255,255,255,.96),rgba(255,255,255,.72));
    border-color:rgba(47,107,222,.28);
    box-shadow:0 18px 40px rgba(30,60,130,.18),inset 0 1px 0 #fff;
    color:#14161F;
  }
  @keyframes aq-glass-float{ 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-10px); } }
  .aq-root .aq-glass b{ display:block; font-weight:700; }
  .aq-root .aq-glass small{ display:block; font:500 10.5px var(--mono); color:var(--muted); margin-top:1px; }
  .aq-root .aq-glass-ic{ width:30px; height:30px; border-radius:10px; display:grid; place-items:center; flex-shrink:0; }
  .aq-root .aq-glass-ic.ok{ background:rgba(52,211,153,.22); color:#34D399; }
  .aq-root.aq-light .aq-glass-ic.ok{ color:#0E9F6E; }
  .aq-root .aq-glass-ic.api{ background:rgba(79,140,255,.25); color:#A9C8FF; font:700 10px var(--mono); }
  .aq-root.aq-light .aq-glass-ic.api{ color:#1E54C4; }
  .aq-root .aq-spark-svg polyline{ stroke-dasharray:140; stroke-dashoffset:140; animation:aq-draw 3.6s ease-in-out infinite; }
  @keyframes aq-draw{ 0%{ stroke-dashoffset:140; } 55%,85%{ stroke-dashoffset:0; } 100%{ stroke-dashoffset:-140; } }
  .aq-root.aq-light .aq-spark-svg polyline{ stroke:#0A9F94; }

  .aq-root .aq-glass-users{ flex-direction:column; align-items:stretch; gap:8px; min-width:158px; }
  .aq-root .aq-users-top b{ font-size:15px; }
  .aq-root .aq-users-top em{ font-style:normal; font:700 10.5px var(--mono); color:#34D399; margin-left:4px; }
  .aq-root.aq-light .aq-users-top em{ color:#0E9F6E; }
  .aq-root .aq-bars{ display:flex; align-items:flex-end; gap:5px; height:36px; }
  .aq-root .aq-bars i{ flex:1; height:var(--h); border-radius:3px 3px 1px 1px; background:linear-gradient(180deg,#34E3D6,#4F8CFF); transform-origin:bottom; animation:aq-bar 2.4s ease-in-out infinite alternate; }
  .aq-root.aq-light .aq-bars i{ background:linear-gradient(180deg,#0A9F94,#2F6BDE); }
  @keyframes aq-bar{ from{ transform:scaleY(.35); } to{ transform:scaleY(1); } }
  .aq-root .aq-glass-chip{ padding:8px 12px; border-radius:12px; font:600 11.5px var(--mono); }

  @media (prefers-reduced-motion: reduce){
    .aq-root .aq-glass,.aq-root .aq-scene-halo,.aq-root .aq-scene-ring,.aq-root .aq-sc-scroll,.aq-root .aq-sc-glare,.aq-root .aq-bars i{ animation:none; }
  }

  /* ===== LIGHT MODE: typing role line ===== */
  .aq-root.aq-light .aq-role-typer{ font-size:15px; font-weight:600; margin-top:4px; }
  .aq-root.aq-light .aq-role-typer .aq-prompt{ color:#2F6BDE; font-weight:600; }
  .aq-root.aq-light .aq-role-text{
    font-weight:700;
    background:linear-gradient(90deg,#1E54C4,#0A9F94);
    -webkit-background-clip:text; background-clip:text;
    color:transparent; -webkit-text-fill-color:transparent;
  }
  .aq-root.aq-light .aq-role-typer .aq-caret{ width:3px; height:18px; border-radius:2px; background:linear-gradient(180deg,#2F6BDE,#0A9F94); }

  /* ==========================================================
     v3 ADDITIONS: nav dropdown, hero stage, service + project pages
     ========================================================== */

  /* ----- nav dropdown ----- */
  .aq-dd{ position:relative; }
  .aq-root .aq-nav-links .aq-dd-trigger{ display:inline-flex; align-items:center; gap:6px; padding:9px 16px; border:0; border-radius:16px; background:transparent; font:600 13.5px var(--body); color:var(--muted); cursor:pointer; transition:color .2s,background .2s; }
  .aq-root .aq-nav-links .aq-dd-trigger:hover,
  .aq-root .aq-dd.aq-open .aq-dd-trigger{ color:var(--text); background:rgba(255,255,255,.07); }
  .aq-root.aq-light .aq-nav-links .aq-dd-trigger:hover,
  .aq-root.aq-light .aq-dd.aq-open .aq-dd-trigger{ background:rgba(20,22,31,.07); }
  .aq-root .aq-nav-links .aq-dd-trigger:focus-visible{ outline:2px solid var(--cyan); outline-offset:2px; }
  .aq-dd-chev{ transition:transform .25s; }
  .aq-dd.aq-open .aq-dd-chev{ transform:rotate(180deg); }
  .aq-dd-menu{ position:absolute; top:calc(100% + 16px); left:50%; width:min(430px,92vw); padding:10px; border-radius:22px; background:var(--bg-2); border:1px solid var(--card-border); box-shadow:0 28px 70px var(--shadow); opacity:0; visibility:hidden; transform:translateX(-50%) translateY(8px); transition:opacity .22s,transform .22s,visibility .22s; z-index:80; }
  .aq-dd-menu::before{ content:''; position:absolute; left:0; right:0; top:-18px; height:18px; }
  .aq-dd.aq-open .aq-dd-menu{ opacity:1; visibility:visible; transform:translateX(-50%); }
  .aq-root .aq-nav-links a.aq-dd-item{ display:flex; align-items:center; gap:14px; padding:12px 14px; border-radius:16px; font-weight:400; color:var(--text); }
  .aq-root .aq-nav-links a.aq-dd-item::after,
  .aq-root .aq-nav-links a.aq-dd-all::after{ display:none; }
  .aq-root .aq-nav-links a.aq-dd-item:hover{ background:var(--chip); color:var(--text); }
  .aq-dd-ic{ width:42px; height:42px; border-radius:13px; flex-shrink:0; display:grid; place-items:center; font-size:20px; background:linear-gradient(135deg,rgba(79,140,255,.16),rgba(52,227,214,.12)); border:1px solid rgba(79,140,255,.25); }
  .aq-dd-tx{ display:flex; flex-direction:column; gap:2px; min-width:0; }
  .aq-dd-tx b{ font-size:14px; font-weight:700; }
  .aq-dd-tx small{ font-size:12px; line-height:1.4; color:var(--muted); font-weight:400; }
  .aq-root .aq-nav-links a.aq-dd-all{ display:flex; align-items:center; justify-content:space-between; margin-top:6px; padding:12px 16px; border-radius:14px; border-top:1px dashed var(--card-border); font-size:13px; font-weight:700; color:var(--cyan); }
  .aq-root .aq-nav-links a.aq-dd-all:hover{ background:var(--chip); color:var(--cyan); }
  .aq-dd-all .aq-btn-arrow{ width:15px; height:15px; }

  /* ----- mobile menu ----- */
  .aq-burger{ display:none; width:42px; height:42px; border-radius:14px; border:1px solid var(--card-border); background:var(--chip); color:var(--text); place-items:center; cursor:pointer; }
  @media (max-width:900px){ .aq-burger{ display:grid; } }
  .aq-mobile-menu{ position:fixed; top:78px; left:14px; right:14px; z-index:60; max-height:calc(100vh - 100px); overflow:auto; padding:14px; border-radius:24px; background:var(--bg-2); border:1px solid var(--card-border); box-shadow:0 30px 80px var(--shadow); animation:aq-fade-in .2s ease; }
  .aq-mm-label{ font:600 10.5px var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--muted); padding:10px 14px 4px; }
  .aq-mm-link{ display:block; padding:13px 14px; border-radius:14px; font-weight:600; font-size:15px; text-decoration:none; color:var(--text); }
  .aq-mm-link:hover{ background:var(--chip); }
  .aq-mm-theme{ display:none; gap:3px; margin:12px 14px 4px; padding:4px; width:max-content; border:1px solid var(--card-border); border-radius:14px; }
  @media (max-width:560px){ .aq-mm-theme{ display:flex; } }

  /* ----- hero stage (two scenes, cross-fading) ----- */
  .aq-root .aq-hero-scene{ width:clamp(420px,38vw,600px); }
  .aq-root .aq-scene-stage{ aspect-ratio:560/440; }
  .aq-stage-layer{ position:absolute; inset:0; opacity:0; transform:translateY(14px) scale(.97); transition:opacity 1s ease,transform 1s ease; }
  .aq-stage-layer.aq-on{ opacity:1; transform:none; }
  .aq-stage-layer:not(.aq-on) *{ animation-play-state:paused !important; }
  .aq-stage-layer .aq-scene{ position:absolute; inset:0; width:100%; height:100%; }
  .aq-root .aq-halo-warm{ background:radial-gradient(circle at 55% 45%,rgba(255,193,94,.30),rgba(255,122,104,.12) 45%,transparent 70%); }
  .aq-stage-cards{ position:absolute; inset:0; opacity:0; transition:opacity 1s ease; pointer-events:none; }
  .aq-stage-cards.aq-on{ opacity:1; }
  .aq-stage-cards:not(.aq-on) *{ animation-play-state:paused !important; }
  .aq-stage-nav{ position:absolute; left:50%; bottom:-46px; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; gap:8px; pointer-events:auto; }
  .aq-stage-dots{ display:flex; gap:8px; }
  .aq-stage-dot{ position:relative; width:34px; height:6px; padding:0; border:0; border-radius:6px; background:var(--card-border); overflow:hidden; cursor:pointer; }
  .aq-stage-dot::after{ content:''; position:absolute; inset:0; background:var(--cyan); transform:scaleX(0); transform-origin:left; }
  .aq-stage-dot.aq-on::after{ animation:aq-stage-fill 9s linear forwards; }
  @keyframes aq-stage-fill{ to{ transform:scaleX(1); } }
  .aq-stage-caption{ font:600 11px var(--mono); letter-spacing:.06em; color:var(--muted); white-space:nowrap; }

  /* human motion */
  .aq-root .aq-scene .aq-pv{ transform-box:view-box; }
  .aq-p-breathe{ animation:aq-p-breathe 4s ease-in-out infinite; }
  @keyframes aq-p-breathe{ 0%,100%{ transform:scale(1,1); } 50%{ transform:scale(1.012,1.02); } }
  .aq-p-head{ animation:aq-p-head 5.5s ease-in-out infinite; }
  @keyframes aq-p-head{ 0%,100%{ transform:rotate(0) translateY(0); } 30%{ transform:rotate(1.8deg) translateY(1px); } 62%{ transform:rotate(-1deg) translateY(2px); } }
  .aq-p-forearm{ animation:aq-p-forearm .5s ease-in-out infinite alternate; }
  @keyframes aq-p-forearm{ from{ transform:rotate(-1.2deg); } to{ transform:rotate(1.8deg); } }
  .aq-p-twinkle{ animation:aq-p-twinkle 3.4s ease-in-out infinite; }
  @keyframes aq-p-twinkle{ 0%,100%{ opacity:.25; } 50%{ opacity:1; } }
  .aq-p-shoot{ animation:aq-p-shoot 7s ease-in infinite; opacity:0; }
  @keyframes aq-p-shoot{ 0%,70%{ transform:translate(0,0); opacity:0; } 74%{ opacity:1; } 90%{ transform:translate(90px,46px); opacity:0; } 100%{ opacity:0; } }

  /* scene 2 doc card */
  .aq-root .aq-glass-doc{ flex-direction:column; align-items:stretch; gap:9px; min-width:176px; }
  .aq-doc-top{ display:flex; align-items:center; gap:7px; font:600 11px var(--mono); color:var(--muted); }
  .aq-doc-dot{ width:7px; height:7px; border-radius:50%; background:#34D399; animation:aq-dot-pulse 1.5s ease-in-out infinite; }
  .aq-doc-lines{ display:flex; flex-direction:column; gap:6px; }
  .aq-doc-lines i{ display:block; height:5px; border-radius:3px; background:var(--cyan); opacity:.55; transform-origin:left center; animation:aq-sc-type 8s ease-in-out infinite; animation-delay:calc(var(--i) * .7s); }

  @media (prefers-reduced-motion: reduce){
    .aq-p-breathe,.aq-p-head,.aq-p-forearm,.aq-p-twinkle,.aq-p-shoot,.aq-doc-lines i,.aq-stage-dot.aq-on::after{ animation:none; }
    .aq-stage-dot.aq-on::after{ transform:scaleX(1); }
    .aq-doc-lines i{ transform:none; }
  }

  /* ----- section helpers ----- */
  .aq-center-cta{ display:flex; justify-content:center; margin-top:40px; }
  .aq-section-flush{ border-top:0; padding-top:20px; }
  .aq-svc-cards{ display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }
  @media (max-width:1200px){ .aq-svc-cards{ grid-template-columns:repeat(2,1fr); } }
  @media (max-width:640px){ .aq-svc-cards{ grid-template-columns:1fr; } }
  .aq-svc-card{ display:flex; flex-direction:column; gap:12px; height:100%; padding:26px 22px; text-decoration:none; color:var(--text); background:var(--card); border:1px solid var(--card-border); border-radius:20px; backdrop-filter:blur(14px); transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s; }
  .aq-svc-card:hover{ transform:translateY(-6px); border-color:rgba(52,227,214,.4); box-shadow:0 20px 50px var(--shadow); }
  .aq-svc-card-top{ display:flex; align-items:center; justify-content:space-between; }
  .aq-svc-go{ width:38px; height:38px; border-radius:50%; border:1px solid var(--card-border); display:grid; place-items:center; color:var(--muted); transition:all .3s; }
  .aq-svc-card:hover .aq-svc-go{ background:var(--cyan); border-color:var(--cyan); color:#06201d; transform:rotate(-45deg); }
  .aq-svc-card-title{ font-family:var(--display); font-size:21px; font-weight:700; line-height:1.2; margin:6px 0 0; }
  .aq-svc-card-text{ margin:0 0 6px; font-size:14px; line-height:1.7; color:var(--muted); }
  .aq-svc-card .aq-svc-tags{ margin-top:auto; }
  .aq-svc-tags{ display:flex; flex-wrap:wrap; gap:8px; }

  /* ----- project cards ----- */
  .aq-web-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
  @media (max-width:1100px){ .aq-web-grid{ grid-template-columns:repeat(2,1fr); } }
  @media (max-width:640px){ .aq-web-grid{ grid-template-columns:1fr; } }
  .aq-web-card{ display:flex; flex-direction:column; height:100%; background:var(--card); border:1px solid var(--card-border); border-radius:22px; overflow:hidden; backdrop-filter:blur(14px); transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s; }
  .aq-web-card:hover{ transform:translateY(-6px); border-color:rgba(52,227,214,.4); box-shadow:0 22px 50px var(--shadow); }
  .aq-web-shot{ display:block; padding:14px 14px 0; text-decoration:none; }
  .aq-browser{ border-radius:12px 12px 0 0; overflow:hidden; border:1px solid var(--card-border); border-bottom:none; background:var(--bg-2); }
  .aq-browser-bar{ display:flex; align-items:center; gap:6px; padding:9px 12px; border-bottom:1px solid var(--card-border); }
  .aq-browser-bar i{ width:8px; height:8px; border-radius:50%; background:#FF7A68; }
  .aq-browser-bar i:nth-child(2){ background:#FFC15E; }
  .aq-browser-bar i:nth-child(3){ background:#34D399; }
  .aq-browser-url{ margin-left:10px; flex:1; min-width:0; font:500 10.5px var(--mono); color:var(--muted); background:var(--chip); border-radius:6px; padding:4px 10px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .aq-browser-view{ position:relative; aspect-ratio:16/10; overflow:hidden; background:#111; }
  .aq-browser-tall .aq-browser-view{ aspect-ratio:16/10.5; }
  .aq-browser-view img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:top; display:block; opacity:0; transition:opacity .6s ease,transform 6s ease; }
  .aq-browser-view img.aq-shot-in{ opacity:1; }
  .aq-web-card:hover .aq-browser-view img{ transform:scale(1.05); }
  .aq-mock{ position:absolute; inset:0; padding:14px; display:flex; flex-direction:column; gap:8px; background:linear-gradient(135deg,var(--c1),var(--c2)); }
  .aq-mock-nav{ display:flex; justify-content:space-between; align-items:center; }
  .aq-mock-logo{ width:34px; height:7px; border-radius:4px; background:rgba(255,255,255,.92); }
  .aq-mock-links{ display:flex; gap:6px; }
  .aq-mock-links i{ width:16px; height:5px; border-radius:3px; background:rgba(255,255,255,.55); }
  .aq-mock-h{ margin-top:14px; width:64%; height:12px; border-radius:6px; background:#fff; }
  .aq-mock-h.s{ width:46%; margin-top:0; }
  .aq-mock-p{ width:72%; height:5px; border-radius:3px; background:rgba(255,255,255,.6); }
  .aq-mock-btn{ width:58px; height:16px; border-radius:8px; background:rgba(255,255,255,.95); margin-top:4px; }
  .aq-mock-cards{ margin-top:auto; display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
  .aq-mock-cards i{ height:32px; border-radius:7px; background:rgba(255,255,255,.2); border:1px solid rgba(255,255,255,.3); }
  .aq-mock-name{ position:absolute; right:14px; top:40%; font:700 15px var(--display); color:rgba(255,255,255,.9); text-shadow:0 2px 12px rgba(0,0,0,.35); max-width:44%; text-align:right; line-height:1.2; }
  .aq-web-body{ display:flex; flex-direction:column; gap:10px; padding:22px 22px 24px; flex:1; }
  .aq-web-cat{ font:600 11px var(--mono); letter-spacing:.06em; text-transform:uppercase; color:var(--amber); }
  .aq-web-name{ font-family:var(--display); font-size:21px; font-weight:700; line-height:1.25; margin:0; }
  .aq-web-desc{ font-size:14px; line-height:1.7; color:var(--muted); margin:0; }
  .aq-web-foot{ margin-top:auto; padding-top:16px; border-top:1px dashed var(--card-border); display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; }
  .aq-web-link{ display:inline-flex; align-items:center; gap:6px; font:700 13.5px var(--body); color:var(--cyan); text-decoration:none; }
  .aq-web-link:hover{ text-decoration:underline; }
  .aq-web-link .aq-btn-arrow{ width:15px; height:15px; }
  .aq-web-live{ color:var(--text); }

  /* ----- page chrome ----- */
  .aq-page{ position:relative; }
  .aq-crumbs{ display:flex; flex-wrap:wrap; gap:8px; align-items:center; font:500 12px var(--mono); color:var(--muted); margin-bottom:26px; }
  .aq-crumbs a{ text-decoration:none; color:var(--muted); }
  .aq-crumbs a:hover{ color:var(--cyan); }
  .aq-crumbs em{ font-style:normal; margin-left:8px; opacity:.5; }
  .aq-crumbs [aria-current]{ color:var(--text); }
  .aq-page-hero{ position:relative; padding:70px 0 70px; overflow:hidden; }
  .aq-page-hero::before{ content:''; position:absolute; width:620px; height:620px; right:-160px; top:-180px; border-radius:50%; background:radial-gradient(circle,var(--c1,#4F8CFF),transparent 68%); opacity:.28; filter:blur(30px); pointer-events:none; }
  .aq-page-hero > .aq-wrap{ position:relative; }
  .aq-page-hero h1{ font-family:var(--display); font-weight:700; font-size:clamp(38px,5vw,64px); line-height:1.05; letter-spacing:-.02em; margin:0 0 18px; max-width:18ch; }
  .aq-page-hero-slim{ padding-bottom:30px; }
  .aq-page-hero-slim h1{ max-width:20ch; }
  .aq-ph-lead{ font-size:18px; line-height:1.7; color:var(--muted); max-width:56ch; margin:0; }
  .aq-ph-grid{ display:grid; grid-template-columns:1.2fr .8fr; gap:50px; align-items:center; }
  @media (max-width:900px){ .aq-ph-grid{ grid-template-columns:1fr; gap:34px; } }
  .aq-ph-copy .aq-hero-ctas{ margin-top:30px; }
  .aq-ph-visual{ position:relative; aspect-ratio:1; max-width:360px; width:100%; justify-self:center; }
  .aq-ph-orb{ position:absolute; inset:14%; border-radius:50%; display:grid; place-items:center; font-size:84px; background:radial-gradient(circle at 30% 25%,var(--c1),var(--c2)); box-shadow:0 30px 80px rgba(0,0,0,.35),inset 0 2px 0 rgba(255,255,255,.35); animation:aq-float-y 5s ease-in-out infinite; }
  @keyframes aq-float-y{ 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-12px); } }
  .aq-ph-ring{ position:absolute; inset:2%; border-radius:50%; border:1.5px dashed rgba(52,227,214,.45); animation:aq-ring-spin 26s linear infinite; }
  .aq-ph-chip{ position:absolute; padding:9px 14px; border-radius:14px; font:600 12px var(--mono); white-space:nowrap; background:var(--card); border:1px solid var(--card-border); backdrop-filter:blur(14px); box-shadow:0 14px 30px var(--shadow); animation:aq-glass-float 6s ease-in-out infinite; }
  .aq-ph-chip.c0{ left:-4%; top:14%; }
  .aq-ph-chip.c1{ right:-6%; top:30%; animation-delay:-2s; }
  .aq-ph-chip.c2{ left:2%; bottom:12%; animation-delay:-4s; }
  .aq-ph-chip.c3{ right:0; bottom:2%; animation-delay:-1s; }

  .aq-filter{ display:flex; flex-wrap:wrap; gap:10px; margin-top:30px; }
  .aq-filter-btn{ font:600 13px var(--body); padding:9px 18px; border-radius:999px; border:1px solid var(--card-border); background:var(--chip); color:var(--muted); cursor:pointer; transition:all .25s; }
  .aq-filter-btn:hover{ color:var(--text); border-color:var(--cyan); }
  .aq-filter-btn.aq-on{ background:var(--accent); color:var(--accent-text); border-color:var(--accent-border); }

  .aq-offer-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
  @media (max-width:1000px){ .aq-offer-grid{ grid-template-columns:repeat(2,1fr); } }
  @media (max-width:640px){ .aq-offer-grid{ grid-template-columns:1fr; } }
  .aq-offer,.aq-value{ height:100%; background:var(--card); border:1px solid var(--card-border); border-radius:20px; padding:26px 24px; backdrop-filter:blur(14px); transition:transform .3s,border-color .3s; }
  .aq-offer:hover,.aq-value:hover{ transform:translateY(-4px); border-color:rgba(79,140,255,.35); }
  .aq-offer-icon{ width:46px; height:46px; border-radius:14px; display:grid; place-items:center; font-size:22px; margin-bottom:16px; background:linear-gradient(135deg,rgba(79,140,255,.15),rgba(52,227,214,.12)); border:1px solid rgba(79,140,255,.25); }
  .aq-offer-num{ display:block; font:700 13px var(--mono); color:var(--cyan); margin-bottom:14px; }
  .aq-offer h3,.aq-value h3{ font-family:var(--display); font-size:19px; margin:0 0 8px; line-height:1.25; }
  .aq-offer p,.aq-value p{ margin:0; font-size:14.5px; line-height:1.75; color:var(--muted); }

  .aq-gets-grid{ display:grid; grid-template-columns:1fr 1fr; gap:50px; align-items:start; }
  @media (max-width:900px){ .aq-gets-grid{ grid-template-columns:1fr; gap:34px; } }
  .aq-gets-grid .aq-section-title{ margin-bottom:28px; }
  .aq-checklist{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:14px; }
  .aq-checklist li{ position:relative; padding-left:34px; font-size:15.5px; line-height:1.6; }
  .aq-checklist li::before{ content:'✓'; position:absolute; left:0; top:0; width:22px; height:22px; border-radius:50%; display:grid; place-items:center; font-size:12px; font-weight:700; background:rgba(52,227,214,.15); color:var(--cyan); border:1px solid rgba(52,227,214,.4); }
  .aq-faq{ display:flex; flex-direction:column; gap:12px; }
  .aq-faq details{ background:var(--card); border:1px solid var(--card-border); border-radius:16px; padding:0 20px; backdrop-filter:blur(14px); }
  .aq-faq summary{ cursor:pointer; list-style:none; padding:18px 0; font-weight:600; font-size:15.5px; display:flex; justify-content:space-between; align-items:center; gap:16px; }
  .aq-faq summary::-webkit-details-marker{ display:none; }
  .aq-faq summary::after{ content:'+'; font-size:22px; color:var(--cyan); transition:transform .25s; }
  .aq-faq details[open] summary::after{ transform:rotate(45deg); }
  .aq-faq details p{ margin:0 0 18px; font-size:14.5px; line-height:1.75; color:var(--muted); }
  .aq-more-svc{ display:flex; flex-wrap:wrap; gap:14px; }
  .aq-more-link{ display:inline-flex; align-items:center; gap:12px; padding:14px 20px; border-radius:16px; text-decoration:none; font-weight:600; color:var(--text); background:var(--card); border:1px solid var(--card-border); transition:all .3s; }
  .aq-more-link:hover{ border-color:var(--cyan); transform:translateY(-3px); }
  .aq-more-link .aq-btn-arrow{ width:16px; height:16px; color:var(--cyan); }

  .aq-cta-section{ border-top:0; }
  .aq-cta-band{ display:flex; align-items:center; justify-content:space-between; gap:30px; flex-wrap:wrap; padding:44px 46px; border-radius:28px; background:linear-gradient(135deg,rgba(79,140,255,.18),rgba(52,227,214,.14)); border:1px solid rgba(79,140,255,.3); backdrop-filter:blur(16px); }
  .aq-cta-band h2{ font-family:var(--display); font-size:clamp(24px,3vw,34px); margin:0 0 8px; letter-spacing:-.01em; max-width:24ch; }
  .aq-cta-band p{ margin:0; color:var(--muted); font-size:15.5px; max-width:52ch; line-height:1.7; }
  .aq-cta-actions{ display:flex; gap:12px; flex-wrap:wrap; }

  /* ----- case study ----- */
  .aq-cs-cover{ position:relative; padding:60px 0 90px; color:#fff; overflow:hidden; background:linear-gradient(135deg,var(--c1),var(--c2)); }
  .aq-cs-cover::after{ content:''; position:absolute; inset:0; background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.05) 50%,rgba(0,0,0,.35)); pointer-events:none; }
  .aq-cs-pattern{ position:absolute; inset:0; opacity:.16; background-image:radial-gradient(#fff 1.2px,transparent 1.4px); background-size:26px 26px; -webkit-mask-image:linear-gradient(120deg,#000,transparent 70%); mask-image:linear-gradient(120deg,#000,transparent 70%); }
  .aq-cs-cover > .aq-wrap{ position:relative; z-index:1; }
  .aq-cs-cover .aq-crumbs,.aq-cs-cover .aq-crumbs a,.aq-cs-cover .aq-crumbs [aria-current]{ color:rgba(255,255,255,.85); }
  .aq-cs-grid{ display:grid; grid-template-columns:.9fr 1.1fr; gap:56px; align-items:center; }
  @media (max-width:1000px){ .aq-cs-grid{ grid-template-columns:1fr; gap:40px; } }
  .aq-cs-pill{ display:inline-block; padding:7px 14px; border-radius:999px; font:600 11.5px var(--mono); letter-spacing:.06em; text-transform:uppercase; background:rgba(255,255,255,.16); border:1px solid rgba(255,255,255,.35); margin-bottom:20px; }
  .aq-cs-copy h1{ font-family:var(--display); font-weight:700; font-size:clamp(36px,4.6vw,60px); line-height:1.05; letter-spacing:-.02em; margin:0 0 16px; }
  .aq-cs-lead{ font-size:18px; line-height:1.7; color:rgba(255,255,255,.88); margin:0 0 30px; max-width:46ch; }
  .aq-cs-actions{ display:flex; gap:12px; flex-wrap:wrap; }
  .aq-cs-btn{ display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:0; font:700 14.5px var(--body); text-decoration:none; cursor:pointer; background:#fff; color:#111522; border:1.5px solid #fff; transition:transform .2s,box-shadow .2s; }
  .aq-cs-btn:hover{ transform:translateY(-2px); box-shadow:0 10px 26px rgba(0,0,0,.3); }
  .aq-cs-btn-ghost{ background:transparent; color:#fff; border-color:rgba(255,255,255,.7); }
  .aq-cs-shot{ transform:perspective(1400px) rotateY(-5deg) rotateX(2deg); transition:transform .5s ease; filter:drop-shadow(0 40px 60px rgba(0,0,0,.45)); }
  .aq-cs-shot:hover{ transform:perspective(1400px) rotateY(0) rotateX(0); }
  @media (max-width:1000px){ .aq-cs-shot{ transform:none; } }
  .aq-cs-shot .aq-browser{ border-bottom:1px solid var(--card-border); border-radius:14px; background:#fff; }
  .aq-cs-shot .aq-browser-bar{ background:#F3F4F8; border-color:rgba(20,22,31,.1); }
  .aq-cs-shot .aq-browser-url{ background:#fff; color:#4A4D66; }

  .aq-cs-meta{ border-bottom:1px solid var(--glass-line); background:var(--card); backdrop-filter:blur(14px); }
  .aq-cs-meta-grid{ display:grid; grid-template-columns:repeat(4,1fr); gap:24px; margin:0; padding:28px 0; }
  @media (max-width:900px){ .aq-cs-meta-grid{ grid-template-columns:repeat(2,1fr); } }
  .aq-cs-meta-grid dt{ font:600 10.5px var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--muted); margin-bottom:6px; }
  .aq-cs-meta-grid dd{ margin:0; font-weight:600; font-size:14.5px; line-height:1.45; }
  .aq-cs-meta-grid a{ color:var(--cyan); text-decoration:none; }
  .aq-cs-body{ display:grid; grid-template-columns:1.5fr 1fr; gap:48px; align-items:start; }
  @media (max-width:900px){ .aq-cs-body{ grid-template-columns:1fr; gap:30px; } }
  .aq-cs-para{ font-size:17px; line-height:1.85; color:var(--muted); margin:0; max-width:62ch; }
  .aq-cs-gap{ margin-top:38px; }
  .aq-cs-steps{ display:flex; flex-direction:column; gap:14px; }
  .aq-cs-step{ display:flex; gap:16px; align-items:flex-start; padding:18px 20px; border-radius:16px; background:var(--card); border:1px solid var(--card-border); }
  .aq-cs-step span{ flex-shrink:0; width:32px; height:32px; border-radius:10px; display:grid; place-items:center; font:700 14px var(--mono); color:var(--cyan); background:rgba(52,227,214,.1); border:1px solid rgba(52,227,214,.3); }
  .aq-cs-step p{ margin:4px 0 0; font-size:15px; line-height:1.7; color:var(--muted); }
  .aq-cs-side{ display:flex; flex-direction:column; gap:20px; position:sticky; top:110px; }
  @media (max-width:900px){ .aq-cs-side{ position:static; } }
  .aq-cs-svc-links{ display:flex; flex-direction:column; gap:8px; }
  .aq-cs-svc-links a{ display:flex; align-items:center; gap:10px; padding:12px 14px; border-radius:12px; text-decoration:none; font-weight:600; font-size:14px; color:var(--text); background:var(--chip); border:1px solid var(--card-border); transition:all .25s; }
  .aq-cs-svc-links a:hover{ border-color:var(--cyan); transform:translateX(4px); }
  .aq-cs-svc-links .aq-btn-arrow{ margin-left:auto; width:15px; height:15px; color:var(--cyan); }
  .aq-outcome{ position:relative; overflow:hidden; padding:48px 46px; border-radius:28px; color:#fff; background:linear-gradient(135deg,var(--c1),var(--c2)); }
  .aq-outcome::after{ content:''; position:absolute; inset:0; background:linear-gradient(180deg,rgba(0,0,0,.18),rgba(0,0,0,.32)); pointer-events:none; }
  .aq-outcome > *{ position:relative; z-index:1; }
  .aq-outcome .aq-section-label{ display:inline-block; color:rgba(255,255,255,.85); }
  .aq-outcome p{ font-family:var(--display); font-size:clamp(20px,2.4vw,28px); line-height:1.45; margin:0 0 28px; max-width:44ch; }
  .aq-cs-pager{ display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; margin-top:34px; }
  .aq-cs-pager a{ display:flex; flex-direction:column; gap:4px; text-decoration:none; color:var(--text); padding:16px 20px; border-radius:16px; background:var(--card); border:1px solid var(--card-border); transition:all .3s; min-width:200px; }
  .aq-cs-pager a:hover{ border-color:var(--cyan); transform:translateY(-3px); }
  .aq-cs-pager small{ font:600 10.5px var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--muted); }
  .aq-cs-pager .aq-next{ text-align:right; }
  .aq-cs-pager .aq-cs-all{ min-width:0; text-align:center; font-weight:700; color:var(--cyan); }

  /* ----- about (agency) ----- */
  .aq-who{ margin-top:6px; padding-top:22px; border-top:1px dashed var(--card-border); }
  .aq-who-label{ font:600 11px var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--muted); margin-bottom:12px; }
  .aq-values{ display:grid; grid-template-columns:repeat(3,1fr); gap:20px; margin-top:40px; }
  @media (max-width:900px){ .aq-values{ grid-template-columns:1fr; } }

  /* ----- light mode for new blocks ----- */
  .aq-root.aq-light .aq-svc-card,
  .aq-root.aq-light .aq-web-card,
  .aq-root.aq-light .aq-offer,
  .aq-root.aq-light .aq-value,
  .aq-root.aq-light .aq-faq details,
  .aq-root.aq-light .aq-more-link,
  .aq-root.aq-light .aq-cs-step,
  .aq-root.aq-light .aq-cs-pager a,
  .aq-root.aq-light .aq-ph-chip{ background:#fff; border:1px solid rgba(30,60,130,.14); box-shadow:0 1px 2px rgba(20,22,31,.04),0 10px 30px rgba(30,60,130,.08); }
  .aq-root.aq-light .aq-svc-card:hover,
  .aq-root.aq-light .aq-web-card:hover{ border-color:rgba(47,107,222,.45); box-shadow:0 2px 4px rgba(20,22,31,.05),0 24px 50px rgba(30,60,130,.16); }
  .aq-root.aq-light .aq-browser{ background:#fff; }
  .aq-root.aq-light .aq-web-cat{ color:#8A5A0B; }
  .aq-root.aq-light .aq-cta-band{ background:linear-gradient(135deg,rgba(47,107,222,.10),rgba(10,118,110,.10)); border-color:rgba(47,107,222,.28); }
  .aq-root.aq-light .aq-cs-meta{ background:rgba(255,255,255,.85); }
  .aq-root.aq-light .aq-dd-menu{ background:#fff; box-shadow:0 24px 60px rgba(30,60,130,.18); }
  .aq-root.aq-light .aq-mobile-menu{ background:#fff; }
  .aq-root.aq-light .aq-svc-go{ border-color:rgba(20,22,31,.2); }
  .aq-root.aq-light .aq-svc-card:hover .aq-svc-go{ color:#fff; }
  .aq-root.aq-light .aq-stage-dot{ background:rgba(20,22,31,.15); }
  .aq-root.aq-light .aq-ph-orb{ box-shadow:0 30px 70px rgba(30,60,130,.28),inset 0 2px 0 rgba(255,255,255,.4); }
  .aq-root.aq-light .aq-filter-btn{ background:#fff; border-color:rgba(20,22,31,.2); }
  .aq-root.aq-light .aq-filter-btn.aq-on{ background:var(--accent); border-color:var(--accent-border); }

  /* ----- hero headline fits the longer agency copy ----- */
  .aq-root .aq-hero h1{ max-width:19ch; font-size:clamp(36px,4.3vw,60px); line-height:1.07; }
  .aq-root .aq-hero-left{ max-width:720px; }

  .aq-p-facelight{ opacity:.12; animation:aq-p-facelight 3s ease-in-out infinite; }
  @keyframes aq-p-facelight{ 0%,100%{ opacity:.08; } 50%{ opacity:.2; } }

  /* case-study buttons: beat the generic .aq-root a colour rule */
  .aq-root .aq-cs-btn{ color:#111522; background:#fff; }
  .aq-root .aq-cs-btn:hover{ color:#111522; }
  .aq-root .aq-cs-btn.aq-cs-btn-ghost{ color:#fff; background:transparent; }

  /* ----- calm background: no sparks, no moving beams, no colour drift ----- */
  .aq-root .aq-spark,
  .aq-root .aq-beam{ display:none; }
  .aq-root .aq-aurora i,
  .aq-root .aq-bg-orb,
  .aq-root .aq-cine-floor::before{ animation:none !important; }

  /* ----- optional hero video (home cover only) ----- */
  .aq-herovid{ position:absolute; inset:0; z-index:0; overflow:hidden; pointer-events:none; }
  .aq-herovid video{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .aq-herovid-veil{ position:absolute; inset:0; background:linear-gradient(90deg,rgba(11,14,23,.88) 0%,rgba(11,14,23,.62) 55%,rgba(11,14,23,.38) 100%),linear-gradient(180deg,transparent 70%,rgba(11,14,23,.9)); }
  .aq-root.aq-light .aq-herovid-veil{ background:linear-gradient(90deg,rgba(246,246,251,.92) 0%,rgba(246,246,251,.74) 55%,rgba(246,246,251,.5) 100%),linear-gradient(180deg,transparent 70%,rgba(246,246,251,.95)); }
  .aq-root .aq-hero > .aq-wrap{ position:relative; z-index:1; }

  .aq-root .aq-nav-links a[aria-current="page"]{ color:var(--text); background:rgba(255,255,255,.07); }
  .aq-root.aq-light .aq-nav-links a[aria-current="page"]{ background:rgba(20,22,31,.07); }

  .aq-cs-goals{ margin-top:4px; }
  .aq-results{ list-style:none; margin:0 0 30px; padding:0; display:flex; flex-wrap:wrap; gap:10px; }
  .aq-results li{ padding:9px 16px; border-radius:999px; font-size:13.5px; font-weight:600; background:rgba(255,255,255,.16); border:1px solid rgba(255,255,255,.35); }


  /* ===== softer, friendlier home ===== */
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
  .aq-root .aq-cta-band::after{ content:'💙'; position:absolute; right:34px; top:18px; font-size:34px; opacity:.9; animation:aq-float-y 4s ease-in-out infinite; }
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
`;

// ===== AGENCY SETTINGS (edit these) =====
const AGENCY = {
  name: "Ideoera Solutions",
  initials: "IS",
  email: "areebaqamer14@gmail.com",
  phone: "+92 321 9580511",
  whatsapp: "923219580511",
  github: "https://github.com/AreebaQamer",
  linkedin: "https://linkedin.com/in/areeba-qamer",
  // Optional: put an mp4 in your /public folder and set e.g. "/bg-tech.mp4" to use a real video background.
  // Leave empty ("") to use the built-in animated background.
  bgVideo: "",
  // Hero video (home page cover only). Put an mp4 in /public and set e.g. "/hero-video.mp4". Leave "" to use the two animated human scenes.
  heroVideo: "",
  heroPoster: "",
};


// ===== DATA =====
const heroRoles = ["Websites that convert", "Mobile apps", "LLM-powered products", "AI automation"];

const allSkills = [
  "React.js", "Next.js", "React Native", "Node.js", "Spring Boot", "Python", "Tailwind CSS", "REST APIs",
  "LLMs & RAG", "n8n / Zapier", "MySQL", "PostgreSQL", "MongoDB", "Firebase", "AWS", "Docker", "CI/CD",
  "YOLOv8", "Mask R-CNN",
];

// ----- SERVICES (each one gets its own page at #/services/<slug>) -----
// NOTE: the skills below are a suggested list. Delete anything you do not want to promise to clients.
const servicePages = [
  {
    slug: "web",
    icon: "🌐",
    short: "Web development",
    blurb: "Fast, responsive websites and web apps that rank, convert and are easy to manage.",
    tagline: "Fast, responsive websites and web apps that look sharp, rank well and turn visitors into customers.",
    cover: ["#4F8CFF", "#1FB5A9"],
    chips: ["React.js", "Next.js", "SEO-ready", "Admin panels"],
    offers: [
      { icon: "🏢", title: "Business & corporate websites", text: "Credible, fast websites for firms, clinics, studios and consultancies, with service pages, blogs and inquiry forms." },
      { icon: "🛍️", title: "E-commerce stores", text: "Product catalogues, carts and checkout flows that are simple to browse and simple to manage." },
      { icon: "🚀", title: "Landing pages & marketing sites", text: "Focused pages built around one goal: more enquiries, bookings or sign-ups." },
      { icon: "📊", title: "Web apps, portals & dashboards", text: "Customer portals, admin panels and internal tools with roles, notifications and reporting." },
      { icon: "🔧", title: "Redesign & performance tuning", text: "Slow or dated site? We rebuild the front end, tidy the code and improve load times." },
      { icon: "🔍", title: "SEO-ready by default", text: "Clean markup, meta tags, schema, sitemaps and mobile-first layouts so Google can read your site." },
    ],
    skills: [
      { title: "Frontend", icon: "🖥️", tags: ["React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Redux", "Context API"] },
      { title: "Backend & APIs", icon: "🧩", tags: ["Node.js", "Express.js", "Spring Boot", "Java Core", "REST APIs", "JWT auth", "Firebase"] },
      { title: "Data & hosting", icon: "☁️", tags: ["MySQL", "PostgreSQL", "MongoDB", "Vercel", "AWS", "Docker", "CI/CD"] },
      { title: "SEO & quality", icon: "✅", tags: ["Core Web Vitals", "Schema markup", "Sitemaps", "Accessibility", "Responsive design", "SonarQube"] },
    ],
    gets: ["Design and build to a fixed scope and price", "Mobile-first, responsive layouts", "On-page SEO setup and analytics", "Admin area so you can edit content yourself", "Deployment, hosting guidance and handover docs", "30 days of post-launch support"],
    faqs: [
      { q: "How long does a website take?", a: "A focused business site usually takes two to four weeks. Larger portals and stores take longer, and you get a timeline before we start." },
      { q: "Can I edit the content myself?", a: "Yes. We can add an admin panel or a simple content system so you can update text, images and listings without a developer." },
      { q: "Do you handle hosting and domains?", a: "We deploy to modern hosting such as Vercel or AWS, connect your domain and walk you through renewals so you stay in control." },
    ],
    projects: ["sqamer", "zayvarat", "ivory-estate"],
  },
  {
    slug: "app",
    icon: "📱",
    short: "Mobile app development",
    blurb: "iOS and Android apps from one codebase, built around real user journeys.",
    tagline: "Cross-platform iOS and Android apps with smooth UX, push notifications and a solid backend behind them.",
    cover: ["#1FB5A9", "#4F8CFF"],
    chips: ["React Native", "iOS & Android", "Push alerts", "Firebase"],
    offers: [
      { icon: "📲", title: "Cross-platform apps", text: "One React Native codebase shipped to both the App Store and Google Play, which keeps cost and timelines down." },
      { icon: "📅", title: "Booking & membership apps", text: "Class schedules, appointments, memberships and reminders for studios, clinics and salons." },
      { icon: "🛒", title: "Shopping & on-demand apps", text: "Catalogues, carts, orders and delivery tracking for retail and service businesses." },
      { icon: "💪", title: "Fitness & lifestyle apps", text: "Workout plans, progress tracking and habit loops that keep users coming back." },
      { icon: "🧰", title: "Internal & field-team apps", text: "Simple mobile tools for staff: forms, checklists, approvals and live updates." },
      { icon: "🔔", title: "Notifications & integrations", text: "Push alerts, payments, maps and third-party APIs wired in properly." },
    ],
    skills: [
      { title: "Mobile", icon: "📱", tags: ["React Native", "Expo", "React Navigation", "Redux", "Offline storage", "Deep links", "Push notifications"] },
      { title: "Backend & APIs", icon: "⚙️", tags: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "WebSockets", "Firebase Auth", "Firestore"] },
      { title: "Release & quality", icon: "🚢", tags: ["App Store release", "Google Play release", "EAS Build", "OTA updates", "Crash reporting", "Analytics"] },
      { title: "Design to code", icon: "🎨", tags: ["Figma to app", "Responsive layouts", "Dark mode", "Accessibility", "Animations"] },
    ],
    gets: ["Clickable prototype before development", "iOS and Android builds from one codebase", "Backend, database and admin dashboard", "Store listing support and release", "Analytics and crash reporting set up", "Source code and documentation handed over"],
    faqs: [
      { q: "Do I need two separate apps for iPhone and Android?", a: "No. We build with React Native, so one codebase produces both apps and you pay for the work once." },
      { q: "Can you publish the app for me?", a: "Yes. We prepare the builds, screenshots and listing details, and guide you through the App Store and Google Play submission." },
      { q: "Will the app need a backend?", a: "Most apps do. We build the API, database and an admin dashboard alongside the mobile app so you can manage users and content." },
    ],
    projects: ["lumora", "velocity-motors"],
  },
  {
    slug: "llm",
    icon: "🧠",
    short: "LLM & AI apps",
    blurb: "Chatbots, document Q&A and AI features that work on your own data.",
    tagline: "Chatbots, copilots and document Q&A built on large language models, grounded in your own data and wrapped in a clean product.",
    cover: ["#4F8CFF", "#34E3D6"],
    chips: ["RAG", "Chatbots", "Claude / GPT APIs", "Computer vision"],
    offers: [
      { icon: "💬", title: "Support & sales chatbots", text: "Assistants that answer customer questions from your FAQs, policies and product catalogue, and hand over to a human when needed." },
      { icon: "📚", title: "Chat with your documents (RAG)", text: "Upload PDFs, manuals or knowledge bases and get cited answers instead of scrolling through files." },
      { icon: "✨", title: "AI features inside your product", text: "Summaries, smart search, recommendations and drafting tools added to an app you already have." },
      { icon: "🧾", title: "Data extraction", text: "Pull structured fields out of invoices, forms, emails and resumes, then push them into your system." },
      { icon: "👁️", title: "Computer vision apps", text: "Detection and segmentation models turned into web apps with uploads, result views and PDF reports." },
      { icon: "🛡️", title: "Evaluation & guardrails", text: "Test sets, safety checks and logging so the assistant stays accurate and on-topic." },
    ],
    skills: [
      { title: "LLM engineering", icon: "🤖", tags: ["OpenAI API", "Anthropic Claude API", "Prompt engineering", "Function calling", "Structured outputs", "Streaming", "Evaluation"] },
      { title: "RAG & data", icon: "🗂️", tags: ["Embeddings", "Vector search", "pgvector", "LangChain", "Chunking & retrieval", "PDF parsing"] },
      { title: "Backend", icon: "⚙️", tags: ["Python", "FastAPI", "Node.js", "REST APIs", "WebSockets", "PostgreSQL", "MongoDB"] },
      { title: "Computer vision", icon: "👁️", tags: ["YOLOv8 / v11", "Mask R-CNN", "UNet", "SAM", "Roboflow", "Model-to-web apps", "PDF reports"] },
    ],
    gets: ["A working prototype on your real data, fast", "Answers with sources so users can verify them", "Admin view for conversations and feedback", "Cost and latency kept under control", "Privacy-conscious setup with clear data handling", "Documentation and a handover session"],
    faqs: [
      { q: "Will the AI make things up?", a: "We ground answers in your documents, show sources and add checks, which cuts down wrong answers a lot. We also test it on real questions before launch." },
      { q: "Is my data safe?", a: "We agree on exactly what data goes to which provider, strip what does not need to leave, and can use providers that do not train on your data." },
      { q: "Can it plug into my existing website or app?", a: "Yes. We ship it as an embeddable widget, an API or a feature inside your current product." },
    ],
    projects: ["marketai"],
  },
  {
    slug: "automation",
    icon: "⚡",
    short: "AI automation",
    blurb: "Automate lead handling, reporting and repetitive admin with workflows and AI agents.",
    tagline: "Connect your tools, remove repetitive admin and let AI agents handle the first pass, with a human in control of the important decisions.",
    cover: ["#1E54C4", "#1FB5A9"],
    chips: ["n8n", "Zapier / Make", "WhatsApp & email", "AI agents"],
    offers: [
      { icon: "🎯", title: "Lead capture to follow-up", text: "Form or ad lead lands in your CRM, gets a reply, a task and a reminder, automatically." },
      { icon: "💌", title: "Email, WhatsApp & Slack workflows", text: "Confirmations, reminders and alerts sent at the right moment without anyone pressing send." },
      { icon: "🧮", title: "Document & invoice processing", text: "Read incoming documents with AI, extract the data and post it to Sheets, your accounting tool or your database." },
      { icon: "📈", title: "Reporting automation", text: "Daily and weekly reports compiled from your tools and delivered to your inbox or dashboard." },
      { icon: "🤖", title: "AI agents for triage & replies", text: "Agents that classify requests, draft replies and escalate the tricky ones to your team." },
      { icon: "🔗", title: "Tool-to-tool data sync", text: "APIs and webhooks that keep your website, CRM, store and spreadsheets in step." },
    ],
    skills: [
      { title: "Workflow tools", icon: "🧭", tags: ["n8n", "Zapier", "Make", "Webhooks", "Cron scheduling", "Retries & error handling"] },
      { title: "Integrations", icon: "🔌", tags: ["REST APIs", "Google Sheets API", "Gmail", "Slack", "WhatsApp Business API", "HubSpot", "Stripe", "Shopify"] },
      { title: "AI layer", icon: "🧠", tags: ["LLM classification", "Summarisation", "AI agents with tools", "OCR & document parsing", "Human-in-the-loop approvals"] },
      { title: "Engineering", icon: "🛠️", tags: ["Node.js", "Python", "PostgreSQL", "Docker", "Logging & alerts", "CI/CD"] },
    ],
    gets: ["A process map of what is automated and why", "Workflows built, tested and documented", "Alerts when something fails, so nothing is silent", "Approval steps where a human must decide", "Training for your team on how to run it", "Optional monthly monitoring and improvements"],
    faqs: [
      { q: "What should I automate first?", a: "Start with the task that is repetitive, rule-based and happens often, like lead follow-up or weekly reports. We help you pick during discovery." },
      { q: "Do I need to change the tools I use?", a: "Usually not. We connect what you already use, so your team keeps working in familiar tools." },
      { q: "What happens if an automation breaks?", a: "Workflows have error handling and alerts, and we can monitor them for you on a monthly plan." },
    ],
    projects: ["marketai", "sqamer"],
  },
];

// ----- PROJECTS (each one gets a case study at #/projects/<slug>) -----
// The case studies are written in a client-business style but contain NO invented numbers.
// Only sqamer.com is based on real project details; for the others check names, features and outcomes against the live site.
// To use a real screenshot, add image: "/shots/<name>.png" (file in your /public folder).
const siteProjects = [
  {
    slug: "sqamer",
    name: "S.Qamer & Co. Consultants",
    category: "Corporate website",
    industry: "Tax, legal, corporate & immigration consultancy",
    url: "https://sqamer.com",
    tagline: "One firm for tax, legal, corporate and visa services, with online onboarding.",
    brief: "S.Qamer & Co. is a Lahore consultancy that has served individuals and businesses since 2002. Its team of chartered accountants, legal practitioners and immigration agents handles NTN registration, tax filing, company incorporation, court matters and visa applications.",
    goals: ["Present four very different service lines clearly on one site", "Turn website visitors into consultation requests", "Give the team one place to manage enquiries and testimonials"],
    challenge: "Most of the firm's clients arrived by word of mouth and phone calls. The firm offers dozens of services across tax, legal, corporate and immigration work, and a visitor who could not find their service within seconds simply called a competitor. Enquiries also landed in several inboxes, so follow-ups were slow.",
    approach: [
      "Organised every service into four categories with a dropdown that opens a dedicated page for each one.",
      "Built guided request flows for NTN registration, SECP filing and visa consultations, so clients arrive with the right details.",
      "Created an admin panel where staff manage enquiries, testimonials and content without a developer.",
      "Added real-time notifications so a new enquiry reaches the team the moment it is submitted.",
    ],
    features: [
      { title: "Service pages by category", text: "Tax, legal, corporate and immigration services each have their own pages and a clear next step." },
      { title: "Guided onboarding", text: "Request flows for NTN registration, SECP filing and visa consultations." },
      { title: "Admin panel", text: "Staff manage inquiries, testimonials and content on their own." },
      { title: "Real-time notifications", text: "The team is alerted immediately when an enquiry arrives." },
      { title: "Trust builders", text: "Client testimonials, professional credentials, free first consultation, and phone, email and WhatsApp contact." },
      { title: "SEO & mobile", text: "Search-optimised, mobile-responsive pages and a blog for ongoing content." },
    ],
    results: ["Four service lines presented clearly in one place", "Enquiries handled in a single admin panel", "Delivered on the client's deadline"],
    outcome: "S.Qamer & Co. now has a professional online front door. Visitors find their service quickly, request a consultation in a few steps, and the team sees every enquiry in one place. The project was delivered on the agreed deadline.",
    stack: ["React.js", "Spring Boot", "Node.js", "Express.js", "Firebase"],
    services: ["web", "automation"],
    c1: "#1B4F8A", c2: "#0F8F86",
    featured: true,
  },
  {
    slug: "lumora",
    name: "LUMORA Fitness & Wellness",
    category: "Health & wellness",
    industry: "Fitness, yoga and wellness studio",
    url: "https://lumora-fitness-rn6y.vercel.app/",
    tagline: "A premium studio website that moves visitors from browsing to booking a first class.",
    brief: "LUMORA is a premium fitness, yoga and wellness studio focused on strength, balance and mindful movement. Its members are busy professionals who discover studios on Instagram, check them on their phones and decide within minutes.",
    goals: ["Communicate a calm, premium brand from the first screen", "Make classes and programmes easy to understand", "Increase trial-class and membership enquiries"],
    challenge: "Boutique studios compete on feeling as much as on price. A cluttered or generic site makes a premium studio look ordinary, and a slow mobile page loses visitors who arrived from a social link. LUMORA needed a site that looked as considered as the studio itself and led naturally to a booking.",
    approach: [
      "Defined a warm, dark visual language with generous spacing to match the studio's calm tone.",
      "Structured the page around the questions new members ask first: what is offered, who teaches it, and how to join.",
      "Placed trial-class and enquiry calls to action at every decision point.",
      "Designed mobile-first and kept animations light, so the page loads quickly on phones.",
    ],
    features: [
      { title: "Class & programme showcase", text: "Strength, yoga and wellness offerings explained clearly." },
      { title: "Booking-focused calls to action", text: "Trial-class and enquiry entry points throughout the page." },
      { title: "Trainer & studio story", text: "Space to build trust through the people and the place." },
      { title: "Premium dark theme", text: "A warm, understated palette that matches the brand." },
      { title: "Mobile-first layout", text: "Comfortable on small screens and quick to load." },
      { title: "Ready for an app", text: "A content structure that extends naturally into a booking mobile app." },
    ],
    results: ["A premium first impression on every device", "A clear path from interest to trial class", "Foundation ready for a booking app"],
    outcome: "LUMORA now has a website that matches the quality of its classes. New visitors understand the offer quickly and always have a clear next step, and the structure is ready to grow into online booking and a member app.",
    stack: ["React.js", "Tailwind CSS", "Vercel"],
    services: ["web", "app"],
    c1: "#3A2F22", c2: "#C79245",
  },
  {
    slug: "marketai",
    name: "MarketAI",
    category: "AI SaaS website",
    industry: "AI marketing automation for e-commerce",
    url: "https://market-ai-henna.vercel.app/",
    tagline: "A product website that explains AI marketing automation in plain language to online store owners.",
    brief: "MarketAI is an AI marketing automation product for e-commerce brands. Its buyers are store owners who are short on time, are wary of AI buzzwords and want to know one thing: will this bring me more sales?",
    goals: ["Explain a technical product in plain language", "Build trust with first-time visitors", "Drive demo requests and sign-ups"],
    challenge: "The AI tools market is crowded and full of vague promises. Visitors decide in seconds whether a product is for them, and a page full of jargon sends them straight back to search results. MarketAI needed to show concrete outcomes for store owners before it explained any technology.",
    approach: [
      "Led with the result for store owners, then showed how the product delivers it.",
      "Broke the product into clear feature blocks for campaigns, audiences and performance reporting.",
      "Chose a modern SaaS design that signals credibility and technical depth.",
      "Repeated demo and sign-up calls to action at the points where interest is highest.",
    ],
    features: [
      { title: "Clear value proposition", text: "A headline and hero that state what the product does and who it is for." },
      { title: "Feature sections", text: "Campaign, audience and performance automation explained one block at a time." },
      { title: "Demo & sign-up CTAs", text: "Conversion points placed throughout the page." },
      { title: "Modern SaaS design", text: "Clean typography, strong contrast and subtle motion." },
      { title: "Fast and responsive", text: "A lightweight page that holds up on mobile networks." },
      { title: "Built to grow", text: "A structure that can take pricing, documentation and a blog later." },
    ],
    results: ["A clear, jargon-free product story", "Demo and sign-up path on every section", "Room to add pricing and docs later"],
    outcome: "MarketAI now has a site that explains the product in a way store owners understand, builds trust quickly and gives interested visitors an obvious route to request a demo.",
    stack: ["React.js", "Tailwind CSS", "Vercel"],
    services: ["web", "llm", "automation"],
    c1: "#1E54C4", c2: "#34E3D6",
  },
  {
    slug: "zayvarat",
    name: "ZAYVARAT Jewellery",
    category: "E-commerce",
    industry: "Heritage jewellery brand, est. 1984",
    url: "https://jewlery-one.vercel.app/",
    tagline: "An online storefront that carries four decades of jewellery heritage.",
    brief: "ZAYVARAT is a jewellery house established in 1984, known for fine pieces for weddings and celebrations. Its customers buy with the eyes and on trust, and many still prefer to visit a showroom.",
    goals: ["Bring the brand's heritage and craftsmanship online", "Let shoppers browse the catalogue by collection", "Move interested shoppers to an enquiry or order"],
    challenge: "Jewellery is a high-value, trust-driven purchase. Poor photography, a confusing catalogue or a generic template makes a respected brand look like a stranger. ZAYVARAT needed an online presence worthy of its name that still felt personal.",
    approach: [
      "Designed a refined, gold-accented look that reflects the brand's heritage.",
      "Organised the catalogue by collection, the way customers browse in a showroom.",
      "Gave every piece room with large imagery, clear details and an obvious next step.",
      "Optimised images and layout so the store stays quick on mobile phones.",
    ],
    features: [
      { title: "Collection browsing", text: "Categories and collections that make a large catalogue easy to explore." },
      { title: "Product detail pages", text: "Large imagery and clear product information." },
      { title: "Heritage storytelling", text: "A brand story that builds trust and supports the price." },
      { title: "Enquiry & order flow", text: "A simple route from liking a piece to buying or asking about it." },
      { title: "Luxury visual style", text: "Gold accents, elegant type and generous whitespace." },
      { title: "Mobile-optimised", text: "Looks and loads well on phones, where most shoppers browse." },
    ],
    results: ["An online presence in line with the brand's heritage", "Catalogue organised by collection", "Fast, mobile-friendly browsing"],
    outcome: "ZAYVARAT now has a storefront that looks and feels like the brand: elegant, trustworthy and easy to browse, with a clean base for selling online.",
    stack: ["React.js", "Tailwind CSS", "Node.js", "Vercel"],
    services: ["web"],
    c1: "#5A3A10", c2: "#C79245",
  },
  {
    slug: "glow-theory",
    name: "Glow Theory",
    category: "E-commerce",
    industry: "Skincare brand",
    url: "https://glow-theory-store-three.vercel.app/",
    tagline: "Skincare, considered. A calm, editorial store built for everyday routines.",
    brief: "Glow Theory is a skincare brand built on the idea of \"Skincare, considered.\" Its customers read ingredients, compare routines and want to feel sure before they add anything to the cart.",
    goals: ["Reflect a calm, clean and trustworthy brand", "Help shoppers choose products with confidence", "Keep the path from product to checkout short"],
    challenge: "Skincare shoppers are careful. They hesitate when a store looks crowded, when ingredients are hard to find, or when checkout feels long. The store needed to educate gently without slowing the purchase.",
    approach: [
      "Used soft neutrals and editorial typography to create a calm, premium feel.",
      "Presented products through routines and ingredients, not only price and photo.",
      "Kept navigation simple so first-time visitors never feel lost.",
      "Designed product cards and the cart for fast, one-handed shopping on mobile.",
    ],
    features: [
      { title: "Product catalogue", text: "Clean product cards with clear names, prices and imagery." },
      { title: "Routine-led merchandising", text: "Ways to discover products as part of a daily ritual." },
      { title: "Ingredient & brand story", text: "Content that builds trust in the formulas." },
      { title: "Smooth cart experience", text: "Quick add-to-cart and a short path to checkout." },
      { title: "Editorial design", text: "A cream palette, generous space and refined type." },
      { title: "Responsive & fast", text: "Built mobile-first with lightweight pages." },
    ],
    results: ["A calm store that matches the brand promise", "Products presented by routine and ingredient", "Short, mobile-friendly checkout path"],
    outcome: "Glow Theory now has a store that feels as considered as its products: easy to browse, reassuring to read and quick to buy from on a phone.",
    stack: ["React.js", "Tailwind CSS", "Vercel"],
    services: ["web"],
    c1: "#8C6A55", c2: "#D9B99B",
  },
  {
    slug: "ivory-estate",
    name: "The Ivory Estate",
    category: "Hospitality",
    industry: "Wedding venue",
    url: "https://wedding-venue-three.vercel.app/",
    tagline: "A venue website that turns a first look into a viewing request.",
    brief: "The Ivory Estate is a wedding venue. Couples make an emotional and high-value decision, usually after browsing many venues on their phones in the evenings.",
    goals: ["Help couples picture their day at the venue", "Explain spaces and packages clearly", "Generate date and viewing enquiries"],
    challenge: "Venue websites often look alike. Couples want to imagine the day and know quickly whether their date and guest count fit. The site needed strong imagery and a low-friction way to ask, or couples would move on to the next venue.",
    approach: [
      "Built the page around large imagery and soft, elegant typography to set the mood.",
      "Presented spaces, packages and inclusions in a clear, scannable order.",
      "Kept a date and viewing enquiry within reach on every screen.",
      "Tested the layout on phones, where couples often start their search.",
    ],
    features: [
      { title: "Venue gallery", text: "Immersive imagery of the grounds and event spaces." },
      { title: "Spaces & packages", text: "What is available and what each option includes." },
      { title: "Date & viewing enquiry", text: "A simple form that goes straight to the venue team." },
      { title: "Testimonials", text: "Social proof from couples who have celebrated there." },
      { title: "Elegant visual identity", text: "Ivory tones and refined type that suit the name." },
      { title: "Mobile-ready", text: "Comfortable to browse and enquire from a phone." },
    ],
    results: ["A venue story told through imagery", "Clear spaces and packages", "Enquiry within reach on every screen"],
    outcome: "The Ivory Estate now has a website that sets the mood from the first screen and gives couples a simple way to ask about dates and book a viewing.",
    stack: ["React.js", "Tailwind CSS", "Vercel"],
    services: ["web"],
    c1: "#7A4A55", c2: "#E2B7AE",
  },
  {
    slug: "velocity-motors",
    name: "Velocity Motors",
    category: "Automotive",
    industry: "Car dealership",
    url: "https://velocity-motors-nine.vercel.app/",
    tagline: "A dealership website built around the inventory and the test drive.",
    brief: "Velocity Motors is a car dealership. Buyers research online first, compare many listings and only visit once they have a shortlist, so the website is the real showroom.",
    goals: ["Let buyers scan and shortlist vehicles quickly", "Show the facts buyers look for on each vehicle", "Drive test-drive bookings and enquiries"],
    challenge: "Car buyers compare many dealerships in a single evening. A slow site, a hard-to-scan inventory or hidden contact options cost the dealer leads to a competitor. The site had to make browsing fast and the next step obvious.",
    approach: [
      "Designed a high-energy look with strong imagery that suits the product.",
      "Organised the inventory so buyers can scan and narrow down quickly.",
      "Gave each vehicle a detail view with the specifications buyers check first.",
      "Added test-drive and enquiry entry points throughout the site.",
    ],
    features: [
      { title: "Inventory listing", text: "Browsable vehicle cards with the key facts at a glance." },
      { title: "Vehicle detail pages", text: "Specifications, imagery and clear next steps." },
      { title: "Test drive & enquiry", text: "Simple forms that reach the sales team." },
      { title: "Bold automotive design", text: "A high-contrast layout with confident typography." },
      { title: "Fast on mobile", text: "Optimised imagery and layout for phone browsing." },
      { title: "Ready for an app", text: "A structure that can extend to a dealer mobile app." },
    ],
    results: ["Inventory that is quick to scan", "Test-drive enquiry on every page", "Fast, mobile-friendly browsing"],
    outcome: "Velocity Motors now has a site that puts the stock and the test-drive call to action front and centre, so a buyer with a shortlist can act in a few taps.",
    stack: ["React.js", "Tailwind CSS", "Vercel"],
    services: ["web", "app"],
    c1: "#1A1A22", c2: "#E0422B",
  },
];

const projectCategories = ["All", ...Array.from(new Set(siteProjects.map((p) => p.category)))];

const processSteps = [
  { title: "Discovery", text: "A free 30-minute call to understand your goals, users and existing systems. You get a clear scope and quote." },
  { title: "Plan & design", text: "Architecture, user flows and a fixed timeline that you approve before any code is written." },
  { title: "Build in sprints", text: "Weekly demos and updates, so you see progress early and can steer the product." },
  { title: "Launch & support", text: "Deployment, testing, documentation and ongoing support after go-live." },
];

const skillGroups = [
  { title: "Frontend", icon: "🖥️", tags: ["React.js", "Next.js", "JavaScript (ES6+)", "Redux", "Tailwind CSS", "HTML5", "CSS3"] },
  { title: "Backend & APIs", icon: "🧩", tags: ["Node.js", "Spring Boot", "Java Core", "Python", "Express.js", "REST APIs"] },
  { title: "AI & automation", icon: "🧠", tags: ["LLM APIs", "RAG", "n8n", "Zapier / Make", "YOLOv8", "Mask R-CNN"] },
  { title: "Data, cloud & tools", icon: "☁️", tags: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "AWS", "Docker", "Git / GitHub", "CI/CD"] },
];

const aboutValues = [
  { icon: "🎯", title: "Outcome first", text: "We start from what the project should achieve, whether that is more enquiries, fewer manual hours or a smoother customer journey, and build backwards from there." },
  { icon: "🧱", title: "Clean, maintainable code", text: "Clear architecture, code reviews, SonarQube inspections and CI/CD, so your product stays easy to change long after launch." },
  { icon: "🤝", title: "Straight communication", text: "Fixed-scope quotes, weekly demos and a direct line to the person building your product. No account-manager layers in between." },
];

const whoWeServe = ["Startups", "Small & medium businesses", "Consultancies & law firms", "E-commerce brands", "Fitness & wellness studios", "Hospitality & venues", "Clinics & salons", "Agencies needing a build partner"];

const heroStats = [
  { target: 7, suffix: "", label: "Live projects" },
  { target: 4, suffix: "", label: "Core services" },
  { target: 24, suffix: "h", label: "Reply time" },
];

const industries = [
  { icon: "⚖️", label: "Consulting & legal" },
  { icon: "💪", label: "Fitness & wellness" },
  { icon: "🛍️", label: "E-commerce" },
  { icon: "💍", label: "Weddings & venues" },
  { icon: "🚗", label: "Automotive" },
  { icon: "🤖", label: "AI products" },
];


// ===== HOOKS =====
function useSpotlight() {
  const onMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return { onMouseMove, className: "aq-spotlight" };
}

function useMagnetic(strength = 0.25) {
  const ref = useRef(null);
  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };
  const onMouseLeave = () => { if (ref.current) ref.current.style.transform = "translate(0, 0)"; };
  return { ref, onMouseMove, onMouseLeave, className: "aq-magnetic" };
}

function useCountUp(target, duration = 1400, startDelay = 400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf; let startTime;
    const timeout = setTimeout(() => {
      const step = (ts) => {
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        setValue(Math.round((1 - Math.pow(1 - progress, 3)) * target));
        if (progress < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, startDelay);
    return () => { clearTimeout(timeout); if (raf) cancelAnimationFrame(raf); };
  }, [target]);
  return value;
}

function useTypewriter(words, { typeSpeed = 65, deleteSpeed = 35, pause = 1400 } = {}) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = words[index % words.length];
    let timeout;
    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      const next = deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1);
      timeout = setTimeout(() => setText(next), deleting ? deleteSpeed : typeSpeed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);
  return text;
}

// ===== SMALL COMPONENTS =====
function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("aq-in"); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("aq-in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`aq-reveal ${className}`}>{children}</div>;
}

function ScrollProgress() {
  const fillRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const height = doc.scrollHeight - doc.clientHeight;
      const pct = height > 0 ? doc.scrollTop / height : 0;
      if (fillRef.current) fillRef.current.style.setProperty("--scroll-pct", pct.toFixed(4));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="aq-scroll-progress" aria-hidden="true">
      <div ref={fillRef} className="aq-scroll-progress-fill" />
    </div>
  );
}

function HeroStat({ target, suffix = "", label }) {
  const value = useCountUp(target);
  return (
    <div className="aq-stat-item">
      <div className="aq-stat-number">{value}{suffix}</div>
      <div className="aq-stat-label">{label}</div>
    </div>
  );
}

function SkillsMarquee() {
  const loop = [...allSkills, ...allSkills];
  return (
    <div className="aq-marquee" aria-hidden="true">
      <div className="aq-marquee-track">
        {loop.map((skill, i) => (
          <span className="aq-marquee-item" key={`${skill}-${i}`}>
            <span className="aq-marquee-dot" />
            {skill}
            <span className="aq-marquee-sep" />
          </span>
        ))}
      </div>
    </div>
  );
}

// ===== CINEMATIC BACKGROUND (video-style animated backdrop) =====
const SPARKS = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 4.3 + (i % 3) * 7) % 100,
  dur: 9 + ((i * 1.7) % 9),
  delay: -((i * 1.3) % 12),
  dx: ((i % 5) - 2) * 18,
}));

function CinematicBackground({ video }) {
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

function HeroVideo({ src, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.pause(); return; }
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }, [src]);
  return (
    <div className="aq-herovid" aria-hidden="true">
      <video ref={ref} src={src} poster={poster || undefined} autoPlay muted loop playsInline preload="auto" />
      <div className="aq-herovid-veil" />
    </div>
  );
}

// ===== HERO STAGE: two human-character scenes that cross-fade back to back =====
const SCREEN_LINES = [
  { x: 0, segs: [[26, "k"], [58, "p"], [34, "s"]] },
  { x: 12, segs: [[18, "p"], [64, "f"], [28, "p"]] },
  { x: 12, segs: [[44, "c"], [52, "c"]] },
  { x: 24, segs: [[22, "k"], [40, "p"], [46, "s"]] },
  { x: 12, segs: [[30, "f"], [20, "p"]] },
  { x: 0, segs: [[12, "p"]] },
  { x: 0, segs: [[34, "k"], [48, "s"], [22, "p"]] },
  { x: 12, segs: [[56, "f"], [30, "p"]] },
  { x: 24, segs: [[26, "s"], [38, "p"], [40, "c"]] },
  { x: 12, segs: [[16, "k"], [60, "p"]] },
  { x: 0, segs: [[12, "p"]] },
  { x: 0, segs: [[40, "k"], [36, "f"]] },
];

const STAGE_MS = 9000;
const og = (x, y) => ({ transformOrigin: x + "px " + y + "px" });

// ---------- Scene 1: developer building a product ----------
function SceneDeveloper() {
  return (
    <svg className="aq-scene" viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="saFrame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4A5490" /><stop offset="1" stopColor="#141829" /></linearGradient>
        <linearGradient id="saScreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#121838" /><stop offset="1" stopColor="#090C1B" /></linearGradient>
        <linearGradient id="saHoodie" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8FB8FF" /><stop offset="1" stopColor="#2459C9" /></linearGradient>
        <linearGradient id="saHair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4A3566" /><stop offset="1" stopColor="#1B1230" /></linearGradient>
        <linearGradient id="saSkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F8D3AE" /><stop offset="1" stopColor="#E9B28A" /></linearGradient>
        <linearGradient id="saDesk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--sc-desk-a)" }} />
          <stop offset="1" style={{ stopColor: "var(--sc-desk-b)" }} />
        </linearGradient>
        <linearGradient id="saGlare" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <radialGradient id="saGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#34E3D6" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#4F8CFF" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#4F8CFF" stopOpacity="0" />
        </radialGradient>
        <filter id="saBlur"><feGaussianBlur stdDeviation="8" /></filter>
        <filter id="saShadow" x="-20%" y="-20%" width="140%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000" floodOpacity="0.35" /></filter>
        <clipPath id="saScreenClip"><rect x="309" y="129" width="182" height="126" rx="5" /></clipPath>
        <clipPath id="saCodeClip"><rect x="331" y="146" width="160" height="100" /></clipPath>
      </defs>

      <ellipse cx="400" cy="190" rx="165" ry="120" fill="url(#saGlow)" className="aq-sc-pulse" />
      <ellipse cx="290" cy="414" rx="250" ry="12" className="aq-sc-floor" />

      {/* desk legs */}
      <rect x="214" y="314" width="10" height="98" rx="3" className="aq-sc-desk" />
      <rect x="500" y="314" width="10" height="98" rx="3" className="aq-sc-desk" />

      {/* chair */}
      <rect x="60" y="232" width="16" height="110" rx="8" className="aq-sc-chair" />
      <rect x="68" y="338" width="126" height="12" rx="6" className="aq-sc-chair" />
      <rect x="126" y="348" width="8" height="42" className="aq-sc-chair" />
      <rect x="86" y="388" width="88" height="8" rx="4" className="aq-sc-chair" />
      <circle cx="94" cy="402" r="5" className="aq-sc-chair" />
      <circle cx="166" cy="402" r="5" className="aq-sc-chair" />

      {/* legs */}
      <line x1="124" y1="330" x2="214" y2="328" strokeWidth="22" strokeLinecap="round" style={{ stroke: "var(--sc-pants)" }} />
      <line x1="214" y1="328" x2="219" y2="390" strokeWidth="18" strokeLinecap="round" style={{ stroke: "var(--sc-pants)" }} />
      <rect x="206" y="388" width="48" height="13" rx="6.5" fill="#FF7A68" />
      <rect x="206" y="396" width="48" height="4" rx="2" fill="#fff" opacity="0.35" />

      {/* neck */}
      <rect x="128" y="198" width="14" height="32" rx="6" fill="#E3AE86" />

      {/* torso */}
      <g className="aq-pv aq-p-breathe" style={og(124, 340)}>
        <ellipse cx="112" cy="226" rx="20" ry="11" fill="#2F5FB8" />
        <path d="M 98 340 C 90 300 94 254 112 232 C 124 218 150 220 158 240 C 166 266 160 304 152 340 Z" fill="url(#saHoodie)" />
        <path d="M 104 304 C 101 280 105 258 114 242" stroke="#fff" strokeOpacity="0.2" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M 142 236 q 4 20 2 36" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 148 238 q 5 20 3 38" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      {/* head */}
      <g className="aq-pv aq-p-head" style={og(136, 216)}>
        <circle cx="124" cy="172" r="28" fill="url(#saHair)" />
        <circle cx="106" cy="148" r="12" fill="url(#saHair)" />
        <ellipse cx="141" cy="178" rx="22" ry="25" fill="url(#saSkin)" />
        <ellipse cx="127" cy="182" rx="5" ry="7" fill="#EBB88F" />
        <path d="M 118 168 C 120 146 150 140 162 160 C 150 156 138 158 130 172 Z" fill="url(#saHair)" />
        <path d="M 148 167 q 7 -4 14 -1" stroke="#1B1230" strokeWidth="2" strokeLinecap="round" fill="none" />
        <ellipse className="aq-sc-eye" cx="154" cy="175" rx="3" ry="3.6" fill="#1B2036" />
        <circle cx="155" cy="174" r="0.9" fill="#fff" />
        <circle cx="154" cy="175" r="9" fill="rgba(255,255,255,0.08)" stroke="#34E3D6" strokeWidth="2" />
        <path d="M 145 175 L 128 177" stroke="#34E3D6" strokeWidth="2" strokeLinecap="round" />
        <path d="M 163 178 q 4 5 0 8" stroke="#C98A68" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M 150 192 q 5 4 11 0" stroke="#B86A4B" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="150" cy="186" r="5" fill="#FF8F7A" opacity="0.25" />
        <path d="M 124 170 C 112 134 164 128 166 158" stroke="#34E3D6" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="119" y="173" width="13" height="20" rx="6.5" fill="#34E3D6" />
        <rect x="121" y="176" width="3" height="12" rx="1.5" fill="#fff" opacity="0.5" />
        <text className="aq-sc-note" x="100" y="140" fontSize="13" fill="#34E3D6">♪</text>
        <text className="aq-sc-note" x="88" y="150" fontSize="10" fill="#4F8CFF" style={{ animationDelay: "1.4s" }}>♫</text>
      </g>

      {/* desk top */}
      <rect x="190" y="298" width="340" height="16" rx="5" fill="url(#saDesk)" filter="url(#saShadow)" />
      <rect x="192" y="298" width="336" height="2" rx="1" fill="#fff" opacity="0.2" />
      <ellipse cx="400" cy="300" rx="115" ry="7" fill="#34E3D6" opacity="0.25" filter="url(#saBlur)" className="aq-sc-pulse" />

      {/* keyboard */}
      <rect x="222" y="290" width="106" height="9" rx="3" className="aq-sc-kb" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} className="aq-sc-key" style={{ animationDelay: ((i * 0.17) % 1) + "s" }} x={227 + i * 12} y="293" width="8" height="4" rx="1" />
      ))}

      {/* monitor */}
      <rect x="392" y="260" width="16" height="40" className="aq-sc-stand" />
      <rect x="366" y="294" width="68" height="6" rx="3" className="aq-sc-stand" />
      <rect x="300" y="120" width="200" height="144" rx="10" fill="url(#saFrame)" stroke="rgba(255,255,255,0.14)" filter="url(#saShadow)" />
      <g clipPath="url(#saScreenClip)">
        <rect x="309" y="129" width="182" height="126" fill="url(#saScreen)" />
        <rect x="309" y="129" width="182" height="16" fill="#171E42" />
        <circle cx="319" cy="137" r="3" fill="#FF7A68" />
        <circle cx="330" cy="137" r="3" fill="#FFC15E" />
        <circle cx="341" cy="137" r="3" fill="#34D399" />
        <text x="356" y="140" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#99A0C2">App.jsx</text>
        <rect x="309" y="145" width="22" height="101" fill="#0D1230" />
        <rect x="331" y="230" width="160" height="14" fill="#34E3D6" opacity="0.07" />
        <g clipPath="url(#saCodeClip)">
          <g className="aq-sc-scroll">
            {[0, 1].map((copy) =>
              SCREEN_LINES.map((ln, i) => {
                const y = 152 + (copy * SCREEN_LINES.length + i) * 14;
                let cx = 338 + ln.x;
                return (
                  <g key={copy + "-" + i}>
                    <rect x="316" y={y} width="8" height="4" rx="2" fill="#3A4272" />
                    {ln.segs.map((sg, j) => {
                      const rx = cx;
                      cx += sg[0] + 6;
                      return <rect key={j} x={rx} y={y} width={sg[0]} height="5" rx="2.5" className={"aq-sc-" + sg[1]} />;
                    })}
                  </g>
                );
              })
            )}
          </g>
        </g>
        <rect className="aq-sc-cursor" x="338" y="232" width="5" height="10" fill="#34E3D6" />
        <rect x="309" y="246" width="182" height="9" fill="#171E42" />
        <circle cx="318" cy="250.5" r="2" fill="#34D399" className="aq-sc-pulse" />
        <text x="324" y="253" fontFamily="JetBrains Mono, monospace" fontSize="5.5" fill="#99A0C2">running · localhost:3000</text>
        <polygon className="aq-sc-glare" points="309,129 362,129 322,255 309,255" fill="url(#saGlare)" />
      </g>

      {/* mug + steam */}
      <rect x="462" y="274" width="24" height="26" rx="5" fill="#FFC15E" />
      <rect x="465" y="277" width="4" height="20" rx="2" fill="#fff" opacity="0.35" />
      <path d="M 486 280 q 10 2 0 14" stroke="#FFC15E" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path className="aq-sc-steam" d="M 469 268 q -4 -6 0 -12" stroke="#99A0C2" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path className="aq-sc-steam aq-sc-steam-2" d="M 478 268 q -4 -6 0 -12" stroke="#99A0C2" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* plant */}
      <rect x="508" y="284" width="18" height="15" rx="3" fill="#FF7A68" />
      <g className="aq-sc-leaf">
        <path d="M 517 284 C 510 270 506 266 504 258 C 512 262 517 270 517 284 Z" fill="#34D399" />
        <path d="M 517 284 C 522 268 528 264 532 258 C 524 262 519 272 517 284 Z" fill="#1FB58A" />
        <path d="M 517 284 C 515 266 517 256 517 250 C 521 258 520 272 517 284 Z" fill="#5BE3B0" />
      </g>

      {/* arms (upper arm static, forearm taps) */}
      <line x1="138" y1="244" x2="162" y2="292" stroke="#3D74E6" strokeWidth="17" strokeLinecap="round" />
      <circle cx="162" cy="292" r="8.5" fill="#3D74E6" />
      <g className="aq-pv aq-p-forearm" style={og(162, 292)}>
        <line x1="162" y1="292" x2="236" y2="289" stroke="#4F8CFF" strokeWidth="14" strokeLinecap="round" />
        <rect x="226" y="281" width="9" height="16" rx="3.5" fill="#2F5FB8" />
        <g className="aq-sc-hand"><ellipse cx="246" cy="289" rx="9" ry="7" fill="#F2C6A0" /></g>
        <g className="aq-sc-hand aq-sc-hand-2"><ellipse cx="256" cy="291" rx="6" ry="4.5" fill="#E8B88F" /></g>
      </g>
    </svg>
  );
}

// ---------- Scene 2: writer on a laptop at night ----------
const STARS = [[352, 52], [378, 78], [402, 44], [436, 66], [498, 48], [512, 92], [366, 112], [420, 96], [488, 120], [344, 140]];
const SKYLINE = [[322, 168, 22, 32], [346, 150, 18, 50], [366, 174, 26, 26], [394, 140, 20, 60], [416, 166, 24, 34], [442, 154, 18, 46], [462, 176, 28, 24], [492, 146, 20, 54], [514, 168, 16, 32]];

function SceneWriter() {
  return (
    <svg className="aq-scene" viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1030" /><stop offset="1" stopColor="#24357A" /></linearGradient>
        <linearGradient id="sbSweater" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFB08A" /><stop offset="1" stopColor="#E0533C" /></linearGradient>
        <linearGradient id="sbSkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#DDA37C" /><stop offset="1" stopColor="#B97F5A" /></linearGradient>
        <linearGradient id="sbDesk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--sc-desk-a)" }} />
          <stop offset="1" style={{ stopColor: "var(--sc-desk-b)" }} />
        </linearGradient>
        <linearGradient id="sbSpill" gradientUnits="userSpaceOnUse" x1="326" y1="0" x2="130" y2="0"><stop offset="0" stopColor="#34E3D6" stopOpacity="0.32" /><stop offset="1" stopColor="#34E3D6" stopOpacity="0" /></linearGradient>
        <linearGradient id="sbCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC15E" stopOpacity="0.38" /><stop offset="1" stopColor="#FFC15E" stopOpacity="0" /></linearGradient>
        <radialGradient id="sbMoon" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFF3D0" stopOpacity="0.55" /><stop offset="100%" stopColor="#FFF3D0" stopOpacity="0" /></radialGradient>
        <radialGradient id="sbHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFC15E" stopOpacity="0.30" /><stop offset="100%" stopColor="#FFC15E" stopOpacity="0" /></radialGradient>
        <filter id="sbShadow" x="-20%" y="-20%" width="140%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000" floodOpacity="0.35" /></filter>
        <clipPath id="sbWin"><rect x="318" y="30" width="210" height="170" rx="14" /></clipPath>
      </defs>

      <ellipse cx="400" cy="210" rx="180" ry="130" fill="url(#sbHalo)" className="aq-sc-pulse" />
      <ellipse cx="290" cy="414" rx="250" ry="12" className="aq-sc-floor" />

      {/* window */}
      <rect x="312" y="24" width="222" height="182" rx="18" fill="#1B2036" stroke="rgba(255,255,255,0.14)" />
      <g clipPath="url(#sbWin)">
        <rect x="318" y="30" width="210" height="170" fill="url(#sbSky)" />
        <circle cx="470" cy="80" r="46" fill="url(#sbMoon)" className="aq-sc-pulse" />
        <circle cx="470" cy="80" r="17" fill="#FFF3D0" />
        <circle cx="464" cy="75" r="3" fill="#E9DDB5" />
        <circle cx="476" cy="86" r="2" fill="#E9DDB5" />
        {STARS.map((s, i) => (
          <circle key={i} className="aq-p-twinkle" cx={s[0]} cy={s[1]} r={i % 3 === 0 ? 1.8 : 1.2} fill="#fff" style={{ animationDelay: i * 0.4 + "s" }} />
        ))}
        <circle className="aq-p-shoot" cx="404" cy="58" r="1.6" fill="#fff" />
        {SKYLINE.map((b, i) => (
          <g key={i}>
            <rect x={b[0]} y={200 - b[3]} width={b[2]} height={b[3]} fill="#0E1636" />
            <rect className="aq-p-twinkle" x={b[0] + 4} y={200 - b[3] + 8} width="3" height="4" fill="#FFC15E" style={{ animationDelay: i * 0.7 + "s" }} />
            <rect className="aq-p-twinkle" x={b[0] + b[2] - 8} y={200 - b[3] + 18} width="3" height="4" fill="#FFC15E" style={{ animationDelay: i * 0.5 + 0.3 + "s" }} />
          </g>
        ))}
        <rect x="318" y="114" width="210" height="1.5" fill="rgba(255,255,255,0.06)" />
      </g>
      <line x1="423" y1="30" x2="423" y2="200" stroke="#1B2036" strokeWidth="4" />
      <rect x="306" y="200" width="234" height="8" rx="4" fill="url(#sbDesk)" />

      {/* desk legs */}
      <rect x="196" y="314" width="10" height="98" rx="3" className="aq-sc-desk" />
      <rect x="520" y="314" width="10" height="98" rx="3" className="aq-sc-desk" />

      {/* chair */}
      <rect x="36" y="236" width="16" height="108" rx="8" className="aq-sc-chair" />
      <rect x="44" y="342" width="126" height="12" rx="6" className="aq-sc-chair" />
      <rect x="102" y="352" width="8" height="38" className="aq-sc-chair" />
      <rect x="62" y="388" width="88" height="8" rx="4" className="aq-sc-chair" />
      <circle cx="70" cy="402" r="5" className="aq-sc-chair" />
      <circle cx="142" cy="402" r="5" className="aq-sc-chair" />

      {/* legs */}
      <line x1="94" y1="334" x2="178" y2="332" strokeWidth="22" strokeLinecap="round" style={{ stroke: "var(--sc-pants)" }} />
      <line x1="178" y1="332" x2="184" y2="392" strokeWidth="18" strokeLinecap="round" style={{ stroke: "var(--sc-pants)" }} />
      <rect x="170" y="390" width="50" height="13" rx="6.5" fill="#34E3D6" />
      <rect x="170" y="398" width="50" height="4" rx="2" fill="#fff" opacity="0.35" />

      {/* neck */}
      <rect x="98" y="204" width="14" height="30" rx="6" fill="#B97F5A" />

      {/* torso */}
      <g className="aq-pv aq-p-breathe" style={og(98, 344)}>
        <path d="M 70 344 C 62 304 66 258 86 236 C 98 224 124 226 132 246 C 140 272 134 308 126 344 Z" fill="url(#sbSweater)" />
        <path d="M 78 306 C 75 282 79 262 88 248" stroke="#fff" strokeOpacity="0.22" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M 92 234 q 12 12 28 6" stroke="#B93E2A" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>

      {/* head */}
      <g className="aq-pv aq-p-head" style={og(106, 220)}>
        <ellipse cx="97" cy="171" rx="13" ry="17" fill="#17131E" />
        <ellipse cx="113" cy="184" rx="22" ry="25" fill="url(#sbSkin)" />
        <ellipse cx="93" cy="187" rx="5" ry="7" fill="#C98E69" />
        <path d="M 88 176 C 86 150 112 142 130 150 C 140 154 142 164 140 170 C 130 160 112 160 96 172 Z" fill="#17131E" />
        <path d="M 96 192 C 98 216 128 220 136 198 C 132 206 124 210 114 208 C 106 206 100 200 96 192 Z" fill="#17131E" />
        <path d="M 121 199 q 4 2 9 0" stroke="#7A3E2E" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 120 173 q 7 -4 14 -1" stroke="#17131E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <ellipse className="aq-sc-eye" cx="127" cy="181" rx="3" ry="3.6" fill="#1B2036" />
        <circle cx="128" cy="180" r="0.9" fill="#fff" />
        <path d="M 135 184 q 4 5 0 8" stroke="#9A6444" strokeWidth="2" fill="none" strokeLinecap="round" />
        <ellipse cx="128" cy="186" rx="14" ry="18" fill="#34E3D6" className="aq-p-facelight" />
      </g>

      {/* desk top */}
      <rect x="150" y="300" width="392" height="16" rx="5" fill="url(#sbDesk)" filter="url(#sbShadow)" />
      <rect x="152" y="300" width="388" height="2" rx="1" fill="#fff" opacity="0.2" />

      {/* lamp light on the desk */}
      <polygon className="aq-sc-pulse" points="462,222 504,222 548,300 430,300" fill="url(#sbCone)" />

      {/* screen glow spilling onto the writer */}
      <polygon className="aq-sc-pulse" points="326,178 304,294 128,262 132,168" fill="url(#sbSpill)" />

      {/* laptop */}
      <rect x="190" y="291" width="118" height="8" rx="3" fill="#2E3558" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} className="aq-sc-key" style={{ animationDelay: ((i * 0.13) % 1) + "s" }} x={198 + i * 12} y="293" width="8" height="3" rx="1" />
      ))}
      <polygon points="302,296 313,296 340,176 329,174" fill="#3A4270" stroke="rgba(255,255,255,0.16)" />
      <line x1="302" y1="295" x2="329" y2="175" stroke="#34E3D6" strokeWidth="1.6" className="aq-sc-pulse" />
      <circle cx="323" cy="238" r="7" fill="#34E3D6" opacity="0.9" className="aq-sc-pulse" />

      {/* books, mug, plant, lamp */}
      <rect x="352" y="288" width="66" height="12" rx="2" fill="#FF7A68" />
      <rect x="356" y="276" width="58" height="12" rx="2" fill="#FFC15E" />
      <rect x="350" y="264" width="68" height="12" rx="2" fill="#34D399" />
      <rect x="354" y="268" width="60" height="2" rx="1" fill="#fff" opacity="0.35" />

      <rect x="436" y="274" width="24" height="26" rx="5" fill="#E9EEF8" />
      <rect x="439" y="277" width="4" height="20" rx="2" fill="#fff" opacity="0.6" />
      <path d="M 460 280 q 10 2 0 14" stroke="#E9EEF8" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path className="aq-sc-steam" d="M 443 268 q -4 -6 0 -12" stroke="#99A0C2" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path className="aq-sc-steam aq-sc-steam-2" d="M 452 268 q -4 -6 0 -12" stroke="#99A0C2" strokeWidth="2" fill="none" strokeLinecap="round" />

      <rect x="522" y="284" width="18" height="15" rx="3" fill="#4F8CFF" />
      <g className="aq-sc-leaf">
        <path d="M 531 284 C 524 270 520 266 518 258 C 526 262 531 270 531 284 Z" fill="#34D399" />
        <path d="M 531 284 C 536 268 542 264 546 258 C 538 262 533 272 531 284 Z" fill="#1FB58A" />
        <path d="M 531 284 C 529 266 531 256 531 250 C 535 258 534 272 531 284 Z" fill="#5BE3B0" />
      </g>

      <ellipse cx="494" cy="299" rx="18" ry="4" fill="#2E3558" />
      <polyline points="494,298 506,238 470,212" fill="none" stroke="#99A0C2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="448,206 480,196 490,224 456,232" fill="#FFC15E" />
      <polygon points="456,232 490,224 488,228 458,236" fill="#FFE29A" className="aq-sc-pulse" />

      {/* arms (upper arm static, forearm types) */}
      <line x1="112" y1="248" x2="138" y2="296" stroke="#D9573F" strokeWidth="17" strokeLinecap="round" />
      <circle cx="138" cy="296" r="8.5" fill="#D9573F" />
      <g className="aq-pv aq-p-forearm" style={og(138, 296)}>
        <line x1="138" y1="296" x2="204" y2="291" stroke="#E8694F" strokeWidth="14" strokeLinecap="round" />
        <rect x="194" y="283" width="9" height="16" rx="3.5" fill="#B93E2A" />
        <g className="aq-sc-hand"><ellipse cx="214" cy="291" rx="9" ry="7" fill="#C98E69" /></g>
        <g className="aq-sc-hand aq-sc-hand-2"><ellipse cx="224" cy="293" rx="6" ry="4.5" fill="#B97F5A" /></g>
      </g>
    </svg>
  );
}

const BAR_H = [38, 55, 42, 70, 58, 82, 96];

function HeroStage() {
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


function TagCard({ icon, title, tags }) {
  const spotlight = useSpotlight();
  return (
    <div className={`aq-skill-card ${spotlight.className}`} onMouseMove={spotlight.onMouseMove}>
      <div className="aq-skill-card-header">
        <div className="aq-skill-icon">{icon}</div>
        <h4>{title}</h4>
      </div>
      <div className="aq-skill-list">
        {tags.map((tag) => <span className="aq-skill-tag" key={tag}>{tag}</span>)}
      </div>
    </div>
  );
}

function ProcessCard({ step, index }) {
  const spotlight = useSpotlight();
  return (
    <div className={`aq-skill-card ${spotlight.className}`} onMouseMove={spotlight.onMouseMove}>
      <div className="aq-skill-card-header">
        <div className="aq-skill-icon aq-step-num">{index + 1}</div>
        <h4>{step.title}</h4>
      </div>
      <p className="aq-process-text">{step.text}</p>
    </div>
  );
}

const CopyIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>;
const CheckIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>;

const ArrowIcon = () => <svg className="aq-btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>;
const WhatsAppIcon = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2Zm0 18.13h-.01a8.22 8.22 0 0 1-4.19-1.15l-.3-.18-3.14.82.84-3.06-.2-.32a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.55-3.7 8.25-8.23 8.25Z" /></svg>;
const MailIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 5L2 7" /></svg>;

function AboutCard({ children }) {
  const spotlight = useSpotlight();
  return <div className={`aq-about-card ${spotlight.className}`} onMouseMove={spotlight.onMouseMove}>{children}</div>;
}

// ===== LOGO =====
function LogoMark({ size = 42 }) {
  return (
    <svg className="aq-logo-mark" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Ideoera Solutions logo">
      <defs>
        <linearGradient id="iqg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4F8CFF" /><stop offset="1" stopColor="#1FB5A9" /></linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#iqg)" />
      <path d="M10 18C16 8 30 4 42 8" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="33" r="19" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" strokeDasharray="94 25.4" transform="rotate(-48 32 33)" />
      <rect x="28.5" y="30" width="7" height="19" rx="3.5" fill="#fff" />
      <circle cx="32" cy="21.5" r="4.7" fill="#FFC15E" />
    </svg>
  );
}

function LogoWord() {
  return (
    <span className="aq-logo-word">
      <span className="aq-logo-name">Ideoera</span>
      <span className="aq-logo-sub">SOLUTIONS</span>
    </span>
  );
}



// ===== ROUTING (hash based, so it works on any static host) =====
function parseRoute(hash) {
  const h = (hash || "").replace(/^#/, "");
  if (h === "/projects") return { name: "projects" };
  if (h.startsWith("/projects/")) {
    const slug = h.split("/")[2];
    if (siteProjects.some((p) => p.slug === slug)) return { name: "project", slug };
    return { name: "projects" };
  }
  if (h.startsWith("/services/")) {
    const slug = h.split("/")[2];
    if (servicePages.some((s) => s.slug === slug)) return { name: "service", slug };
  }
  return { name: "home", anchor: h.startsWith("/") ? "" : h };
}

function useRoute() {
  const read = () => parseRoute(typeof window === "undefined" ? "" : window.location.hash);
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onHash = () => setRoute(read());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const key = route.name + ":" + (route.slug || "") + ":" + (route.anchor || "");
  useEffect(() => {
    if (route.name === "home" && route.anchor) {
      const id = route.anchor;
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView();
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [key]);
  return route;
}

// ===== SHARED PIECES =====
function hostOf(url) {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return url; }
}

// Browser-frame preview: gradient mock-up underneath, live screenshot on top when it loads.
function SiteShot({ project, tall }) {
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

function ProjectCard({ project }) {
  const spotlight = useSpotlight();
  return (
    <article className={"aq-web-card " + spotlight.className} onMouseMove={spotlight.onMouseMove}>
      <a className="aq-web-shot" href={"#/projects/" + project.slug} aria-label={project.name + " case study"}>
        <SiteShot project={project} />
      </a>
      <div className="aq-web-body">
        <div className="aq-web-cat">{project.category}</div>
        <h3 className="aq-web-name">{project.name}</h3>
        <p className="aq-web-desc">{project.tagline}</p>
        <div className="aq-svc-tags">{project.stack.slice(0, 4).map((s) => <span className="aq-stack-chip" key={s}>{s}</span>)}</div>
        <div className="aq-web-foot">
          <a className="aq-web-link" href={"#/projects/" + project.slug}>Case study <ArrowIcon /></a>
          <a className="aq-web-link aq-web-live" href={project.url} target="_blank" rel="noopener noreferrer">Live site <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}

function Crumbs({ items }) {
  return (
    <nav className="aq-crumbs" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <span key={it.label}>
          {it.href ? <a href={it.href}>{it.label}</a> : <span aria-current="page">{it.label}</span>}
          {i < items.length - 1 && <em>/</em>}
        </span>
      ))}
    </nav>
  );
}

function CtaBand({ openContact, title, text }) {
  return (
    <section className="aq-section aq-cta-section">
      <div className="aq-wrap">
        <Reveal>
          <div className="aq-cta-band">
            <div>
              <h2>{title || "Have a project in mind?"}</h2>
              <p>{text || "Tell us what you are building. You get a clear scope, a fixed quote and a reply within 24 hours."}</p>
            </div>
            <div className="aq-cta-actions">
              <button className="aq-btn-grad" type="button" onClick={openContact}>Get a free quote </button>
              <a className="aq-btn-outline" href="#/projects">See our projects</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceCard({ s }) {
  const spotlight = useSpotlight();
  return (
    <a className={"aq-svc-card " + spotlight.className} href={"#/services/" + s.slug} onMouseMove={spotlight.onMouseMove}>
      <div className="aq-svc-card-top">
        <span className="aq-skill-icon">{s.icon}</span>
        <span className="aq-svc-go" aria-hidden="true"><ArrowIcon /></span>
      </div>
      <h3 className="aq-svc-card-title">{s.short}</h3>
      <p className="aq-svc-card-text">{s.blurb}</p>
      <div className="aq-svc-tags">{s.chips.map((c) => <span className="aq-skill-tag" key={c}>{c}</span>)}</div>
    </a>
  );
}

// ===== SERVICE PAGE =====
function ServicePage({ slug, openContact }) {
  const s = servicePages.find((x) => x.slug === slug);
  const related = siteProjects.filter((p) => s.projects.includes(p.slug));
  const others = servicePages.filter((x) => x.slug !== slug);
  return (
    <main className="aq-page">
      <section className="aq-page-hero" style={{ "--c1": s.cover[0], "--c2": s.cover[1] }}>
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "#top" }, { label: "Services", href: "#services" }, { label: s.short }]} />
          <div className="aq-ph-grid">
            <div className="aq-ph-copy">
              <div className="aq-eyebrow"><span className="dot" />Service</div>
              <h1>{s.short}</h1>
              <p className="aq-ph-lead">{s.tagline}</p>
              <div className="aq-hero-ctas" style={{ opacity: 1, animation: "none" }}>
                <button className="aq-btn-grad" type="button" onClick={openContact}>Get a free quote </button>
                <a className="aq-btn-outline" href="#/projects">See related work</a>
              </div>
            </div>
            <div className="aq-ph-visual" aria-hidden="true">
              <div className="aq-phf-orb"><span>{s.icon}</span></div>
              <div className="aq-ph-ring" />
              {s.chips.map((c, i) => <span key={c} className={"aq-ph-chip c" + i}>{c}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <Reveal className="aq-section-label">What we build</Reveal>
          <Reveal><h2 className="aq-section-title">What {s.short.toLowerCase()} looks like with us.</h2></Reveal>
          <div className="aq-offer-grid">
            {s.offers.map((o) => (
              <Reveal key={o.title}>
                <div className="aq-offer">
                  <span className="aq-offer-icon" aria-hidden="true">{o.icon}</span>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <Reveal className="aq-section-label">Skills & technologies</Reveal>
          <Reveal><h2 className="aq-section-title">The skills behind this service.</h2></Reveal>
          <div className="aq-skills-grid">
            {s.skills.map((g) => <Reveal key={g.title}><TagCard {...g} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <div className="aq-gets-grid">
            <div>
              <Reveal className="aq-section-label">What you get</Reveal>
              <Reveal><h2 className="aq-section-title">Everything needed to go live and keep going.</h2></Reveal>
              <Reveal>
                <ul className="aq-checklist">
                  {s.gets.map((g) => <li key={g}>{g}</li>)}
                </ul>
              </Reveal>
            </div>
            <div>
              <Reveal className="aq-section-label">Questions</Reveal>
              <Reveal>
                <div className="aq-faq">
                  {s.faqs.map((f) => (
                    <details key={f.q}>
                      <summary>{f.q}</summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="aq-section">
          <div className="aq-wrap">
            <Reveal className="aq-section-label">Related work</Reveal>
            <Reveal><h2 className="aq-section-title">Projects that use this service.</h2></Reveal>
            <div className="aq-web-grid">
              {related.map((p) => <Reveal key={p.slug}><ProjectCard project={p} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      <section className="aq-section">
        <div className="aq-wrap">
          <Reveal className="aq-section-label">More services</Reveal>
          <div className="aq-more-svc">
            {others.map((o) => (
              <Reveal key={o.slug}>
                <a className="aq-more-link" href={"#/services/" + o.slug}><span aria-hidden="true">{o.icon}</span>{o.short}<ArrowIcon /></a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <Reveal className="aq-section-label">How we work</Reveal>
          <Reveal><h2 className="aq-section-title">From first call to launch in four steps.</h2></Reveal>
          <div className="aq-skills-grid">
            {processSteps.map((st, i) => <Reveal key={st.title}><ProcessCard step={st} index={i} /></Reveal>)}
          </div>
        </div>
      </section>

      <CtaBand openContact={openContact} title={"Let's talk about your " + s.short.toLowerCase() + " project."} />
    </main>
  );
}

// ===== PROJECTS INDEX =====
function ProjectsPage({ openContact }) {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? siteProjects : siteProjects.filter((p) => p.category === cat);
  return (
    <main className="aq-page">
      <section className="aq-page-hero aq-page-hero-slim">
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "#top" }, { label: "Projects" }]} />
          <div className="aq-eyebrow"><span className="dot" />Our work</div>
          <h1>Projects we have designed and built.</h1>
          <p className="aq-ph-lead">Seven live products across consulting, wellness, e-commerce, hospitality, automotive and AI. Open a case study for the story, or visit the live site.</p>
          <div className="aq-filter" role="tablist" aria-label="Filter projects">
            {projectCategories.map((c) => (
              <button key={c} type="button" role="tab" aria-selected={cat === c} className={"aq-filter-btn " + (cat === c ? "aq-on" : "")} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-section aq-section-flush">
        <div className="aq-wrap">
          <div className="aq-web-grid">
            {list.map((p) => <Reveal key={p.slug}><ProjectCard project={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <CtaBand openContact={openContact} title="Want a site like one of these?" />
    </main>
  );
}

// ===== CASE STUDY PAGE =====
function ProjectPage({ slug, openContact }) {
  const idx = siteProjects.findIndex((p) => p.slug === slug);
  const p = siteProjects[idx];
  const next = siteProjects[(idx + 1) % siteProjects.length];
  const prev = siteProjects[(idx - 1 + siteProjects.length) % siteProjects.length];
  const used = servicePages.filter((s) => p.services.includes(s.slug));
  return (
    <main className="aq-page">
      <section className="aq-cs-cover" style={{ "--c1": p.c1, "--c2": p.c2 }}>
        <div className="aq-cs-pattern" aria-hidden="true" />
        <div className="aq-wrap">
          <Crumbs items={[{ label: "Home", href: "#top" }, { label: "Projects", href: "#/projects" }, { label: p.name }]} />
          <div className="aq-cs-grid">
            <div className="aq-cs-copy">
              <span className="aq-cs-pill">{p.category}{p.featured ? " · Featured" : ""}</span>
              <h1>{p.name}</h1>
              <p className="aq-cs-lead">{p.tagline}</p>
              <div className="aq-cs-chips">{p.stack.slice(0, 4).map((t) => <span key={t}>{t}</span>)}</div>
              <div className="aq-cs-actions">
                <a className="aq-cs-btn" href={p.url} target="_blank" rel="noopener noreferrer">Visit live site <span aria-hidden="true">↗</span></a>
                <button className="aq-cs-btn aq-cs-btn-ghost" type="button" onClick={() => { const el = document.getElementById("cs-story"); if (el) el.scrollIntoView({ behavior: "smooth" }); }}>Read the case study</button>
              </div>
            </div>
            <div className="aq-cs-shot">
              <SiteShot project={p} tall />
            </div>
          </div>
        </div>
      </section>

      <section className="aq-cs-meta">
        <div className="aq-wrap">
          <dl className="aq-cs-meta-grid">
            <div><dt>Industry</dt><dd>{p.industry}</dd></div>
            <div><dt>Type</dt><dd>{p.category}</dd></div>
            <div><dt>Services</dt><dd>{used.map((s) => s.short).join(" · ")}</dd></div>
            <div><dt>Live site</dt><dd><a href={p.url} target="_blank" rel="noopener noreferrer">Open the website ↗</a></dd></div>
          </dl>
        </div>
      </section>

      <section className="aq-section aq-section-flush" id="cs-story">
        <div className="aq-wrap">
          <div className="aq-cs-body">
            <div className="aq-cs-text">
              <Reveal className="aq-section-label">About the client</Reveal>
              <Reveal><p className="aq-cs-para">{p.brief}</p></Reveal>
              <Reveal className="aq-section-label aq-cs-gap">Project goals</Reveal>
              <ul className="aq-checklist aq-cs-goals">
                {p.goals.map((g) => <li key={g}>{g}</li>)}
              </ul>
              <Reveal className="aq-section-label aq-cs-gap">The problem</Reveal>
              <Reveal><p className="aq-cs-para">{p.challenge}</p></Reveal>
              <Reveal className="aq-section-label aq-cs-gap">Our solution</Reveal>
              <div className="aq-cs-steps">
                {p.approach.map((a, i) => (
                  <Reveal key={a}><div className="aq-cs-step"><span>{i + 1}</span><p>{a}</p></div></Reveal>
                ))}
              </div>
            </div>
            <aside className="aq-cs-side">
              <div className="aq-about-card">
                <div className="aq-about-card-header"><span aria-hidden="true">🛠️</span><h3>Tech stack</h3></div>
                <div className="aq-skill-list">{p.stack.map((s) => <span className="aq-skill-tag" key={s}>{s}</span>)}</div>
              </div>
              <div className="aq-about-card">
                <div className="aq-about-card-header"><span aria-hidden="true">🧩</span><h3>Services used</h3></div>
                <div className="aq-cs-svc-links">
                  {used.map((s) => <a key={s.slug} href={"#/services/" + s.slug}><span aria-hidden="true">{s.icon}</span>{s.short}<ArrowIcon /></a>)}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <Reveal className="aq-section-label">What we built</Reveal>
          <Reveal><h2 className="aq-section-title">Key features.</h2></Reveal>
          <div className="aq-offer-grid">
            {p.features.map((f, i) => (
              <Reveal key={f.title}>
                <div className="aq-offer">
                  <span className="aq-offer-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="aq-section">
        <div className="aq-wrap">
          <Reveal>
            <div className="aq-outcome" style={{ "--c1": p.c1, "--c2": p.c2 }}>
              <span className="aq-section-label">The result</span>
              <p>{p.outcome}</p>
              <ul className="aq-results">
                {p.results.map((r) => <li key={r}>{r}</li>)}
              </ul>
              <a className="aq-cs-btn" href={p.url} target="_blank" rel="noopener noreferrer">Visit the live website <span aria-hidden="true">↗</span></a>
            </div>
          </Reveal>
          <div className="aq-cs-pager">
            <a href={"#/projects/" + prev.slug}><small>Previous</small><b>{prev.name}</b></a>
            <a href="#/projects" className="aq-cs-all">All projects</a>
            <a href={"#/projects/" + next.slug} className="aq-next"><small>Next</small><b>{next.name}</b></a>
          </div>
        </div>
      </section>

      <CtaBand openContact={openContact} title="Want something like this for your business?" />
    </main>
  );
}


// ===== MAIN PAGE =====
export default function AgencyPortfolio() {
  const [theme, setTheme] = useState("dark");
  const [systemTheme, setSystemTheme] = useState("dark");
  const [contactOpen, setContactOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [contactForm, setContactForm] = useState({ firstName: "", lastName: "", email: "", phone: "", need: "", budget: "", message: "" });
  const [copied, setCopied] = useState({});
  const contactFormRef = useRef(null);
  const typedRole = useTypewriter(heroRoles);
  const ctaMagnetic = useMagnetic(0.2);
  const quoteMagnetic = useMagnetic(0.15);
  const route = useRoute();

  const resolvedTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const update = () => setSystemTheme(mq.matches ? "light" : "dark");
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!contactOpen) return;
    const onKey = (e) => { if (e.key === "Escape") setContactOpen(false); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [contactOpen]);

  // close menus whenever the route changes
  useEffect(() => { setMenuOpen(false); setDdOpen(false); }, [route.name, route.slug, route.anchor]);

  useEffect(() => {
    if (!ddOpen) return;
    const onDoc = (e) => { if (!e.target.closest || !e.target.closest(".aq-dd")) setDdOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setDdOpen(false); };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onDoc); document.removeEventListener("keydown", onKey); };
  }, [ddOpen]);

  const goHome = (e) => {
    if (route.name === "home") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };

  const openContact = () => { setSent(false); setContactOpen(true); };
  const setField = (field) => (e) => setContactForm((p) => ({ ...p, [field]: e.target.value }));
  const setModalField = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  const buildMessage = () => {
    const lines = [];
    const fullName = [contactForm.firstName, contactForm.lastName].filter(Boolean).join(" ");
    lines.push(`Hi ${AGENCY.name}, I'm ${fullName || "reaching out from your website"}.`);
    if (contactForm.need) lines.push(`What I need: ${contactForm.need}`);
    if (contactForm.budget) lines.push(`Budget: ${contactForm.budget}`);
    if (contactForm.message) lines.push("", contactForm.message);
    const reach = [contactForm.email, contactForm.phone].filter(Boolean).join(" / ");
    if (reach) lines.push("", `Reach me at: ${reach}`);
    return lines.join("\n");
  };

  const sendViaWhatsApp = () => {
    if (contactFormRef.current && !contactFormRef.current.reportValidity()) return;
    window.open(`https://wa.me/${AGENCY.whatsapp}?text=${encodeURIComponent(buildMessage())}`, "_blank", "noopener,noreferrer");
  };

  const sendViaEmail = () => {
    if (contactFormRef.current && !contactFormRef.current.reportValidity()) return;
    const subject = `Project inquiry from ${contactForm.firstName || "your website"}`;
    window.location.href = `mailto:${AGENCY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    const subject = `Project inquiry from ${form.name || "your website"}`;
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    setSent(true);
    window.location.href = `mailto:${AGENCY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copyToClipboard = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied((p) => ({ ...p, [key]: true }));
      setTimeout(() => setCopied((p) => ({ ...p, [key]: false })), 1500);
    } catch (err) { /* clipboard unavailable */ }
  };

  const themeButtons = [
    { id: "light", label: "Light mode", icon: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></> },
    { id: "system", label: "System theme", icon: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></> },
    { id: "dark", label: "Dark mode", icon: <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z" /> },
  ];

  return (
    <div className={`aq-root ${resolvedTheme === "light" ? "aq-light" : ""}`}>
      <style>{styles}</style>
      <ScrollProgress />

      <div className="aq-bg-container" aria-hidden="true">
        <CinematicBackground video={AGENCY.bgVideo} />
      </div>

      <div className="aq-content">
        <div className="aq-nav-outer">
          <div className="aq-nav-shell">
            <a className="aq-logo" href="#top" onClick={goHome}>
              <LogoMark size={42} />
              <LogoWord />
            </a>
            <nav className="aq-nav" aria-label="Main">
              <div className="aq-nav-links">
                <a href="#top" onClick={goHome} aria-current={route.name === "home" ? "page" : undefined}>Home</a>
                <a href="#about">About</a>
                <div className={"aq-dd " + (ddOpen ? "aq-open" : "")} onMouseEnter={() => setDdOpen(true)} onMouseLeave={() => setDdOpen(false)}>
                  <button className="aq-dd-trigger" type="button" aria-haspopup="true" aria-expanded={ddOpen} onClick={() => setDdOpen((v) => !v)}>
                    Services
                    <svg className="aq-dd-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div className="aq-dd-menu" role="menu">
                    {servicePages.map((s) => (
                      <a key={s.slug} className="aq-dd-item" role="menuitem" href={"#/services/" + s.slug}>
                        <span className="aq-dd-ic" aria-hidden="true">{s.icon}</span>
                        <span className="aq-dd-tx"><b>{s.short}</b><small>{s.blurb}</small></span>
                      </a>
                    ))}
                    <a className="aq-dd-all" role="menuitem" href="#services">See all services <ArrowIcon /></a>
                  </div>
                </div>
                <a href="#/projects">Projects</a>
                <a href="#process">Process</a>
                <a href="#contact">Contact</a>
              </div>
            </nav>
            <div className="aq-nav-right">
              <div className="aq-theme-toggle">
                {themeButtons.map((b) => (
                  <button key={b.id} className={`aq-theme-btn ${theme === b.id ? "aq-active" : ""}`} type="button" aria-label={b.label} onClick={() => setTheme(b.id)}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{b.icon}</svg>
                  </button>
                ))}
              </div>
              <button ref={ctaMagnetic.ref} className={`aq-nav-cta ${ctaMagnetic.className}`} type="button" onClick={openContact} onMouseMove={ctaMagnetic.onMouseMove} onMouseLeave={ctaMagnetic.onMouseLeave}>
                Get a quote
              </button>
              <button className="aq-burger" type="button" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="aq-mobile-menu">
            <a className="aq-mm-link" href="#top" onClick={goHome}>Home</a>
            <a className="aq-mm-link" href="#about">About</a>
            <div className="aq-mm-label">Services</div>
            {servicePages.map((s) => <a key={s.slug} className="aq-mm-link" href={"#/services/" + s.slug}><span aria-hidden="true">{s.icon}</span> {s.short}</a>)}
            <div className="aq-mm-label">Explore</div>
            <a className="aq-mm-link" href="#/projects">Projects</a>
            <a className="aq-mm-link" href="#process">Process</a>
            <a className="aq-mm-link" href="#contact">Contact</a>
            <div className="aq-mm-theme">
              {themeButtons.map((b) => (
                <button key={b.id} className={`aq-theme-btn ${theme === b.id ? "aq-active" : ""}`} type="button" aria-label={b.label} onClick={() => setTheme(b.id)}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{b.icon}</svg>
                </button>
              ))}
            </div>
          </div>
        )}

        {route.name === "service" && <ServicePage slug={route.slug} openContact={openContact} />}
        {route.name === "projects" && <ProjectsPage openContact={openContact} />}
        {route.name === "project" && <ProjectPage slug={route.slug} openContact={openContact} />}

        {route.name === "home" && (
          <>
            <header className="aq-hero" id="top">
              {AGENCY.heroVideo && <HeroVideo src={AGENCY.heroVideo} poster={AGENCY.heroPoster} />}
              <div className="aq-wrap">
                <div className="aq-hero-left">
                  <div className="aq-eyebrow"><span className="dot" /><span className="aq-wave" aria-hidden="true">👋</span> Hi, we are {AGENCY.name} · Booking new projects</div>
                  <h1>We build websites, apps and AI automations that <span className="aq-grad-text">grow</span> your business.</h1>
                  <div className="aq-role-typer">
                    <span className="aq-prompt">{AGENCY.name.toLowerCase()} ~ $</span>
                    <span className="aq-role-text">{typedRole}</span>
                    <span className="aq-caret" aria-hidden="true" />
                  </div>
                  <p className="aq-hero-sub">
                    {AGENCY.name} is a founder-led digital studio in Lahore. We design and build <strong>fast websites, mobile apps, LLM-powered products and AI automations</strong> for startups and growing businesses around the world.
                  </p>
                  <div className="aq-hero-ctas">
                    <button ref={quoteMagnetic.ref} className={`aq-btn-grad ${quoteMagnetic.className}`} type="button" onClick={openContact} onMouseMove={quoteMagnetic.onMouseMove} onMouseLeave={quoteMagnetic.onMouseLeave}>
                      Get a free quote
                    </button>
                    <a className="aq-btn-outline" href="#/projects">View our projects</a>
                  </div>
                  <ul className="aq-hero-trust">
                    <li>Free 30-minute call</li>
                    <li>Fixed-price quote</li>
                    <li>Reply within 24 hours</li>
                  </ul>
                  <div className="aq-social-icons-container">
                    <a href={AGENCY.github} target="_blank" rel="noopener noreferrer" className="aq-social-icon" aria-label="GitHub">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                    </a>
                    <a href={AGENCY.linkedin} target="_blank" rel="noopener noreferrer" className="aq-social-icon" aria-label="LinkedIn">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    </a>
                    <a href={`mailto:${AGENCY.email}`} className="aq-social-icon" aria-label="Email">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 5L2 7" /></svg>
                    </a>
                  </div>
                  <div className="aq-hero-stats">
                    {heroStats.map((s) => <HeroStat key={s.label} {...s} />)}
                  </div>
                </div>
              </div>
              <SkillsMarquee />
              {!AGENCY.heroVideo && <HeroStage />}
            </header>

            <section className="aq-industries" aria-label="Industries we have built for">
              <div className="aq-wrap">
                <Reveal>
                  <div className="aq-ind-row">
                    <span className="aq-ind-label">We have built for</span>
                    {industries.map((i) => <span className="aq-ind-chip" key={i.label}><span aria-hidden="true">{i.icon}</span>{i.label}</span>)}
                  </div>
                </Reveal>
              </div>
            </section>

            <section className="aq-section" id="services">
              <div className="aq-wrap">
                <Reveal className="aq-section-label">Services</Reveal>
                <Reveal><h2 className="aq-section-title">Everything you need to <span className="aq-grad-text">launch</span> and grow online.</h2></Reveal>
                <div className="aq-svc-cards">
                  {servicePages.map((s) => <Reveal key={s.slug}><ServiceCard s={s} /></Reveal>)}
                </div>
              </div>
            </section>

            <section className="aq-section" id="work">
              <div className="aq-wrap">
                <Reveal className="aq-section-label">Projects</Reveal>
                <Reveal><h2 className="aq-section-title">Recent work, live on the web.</h2></Reveal>
                <div className="aq-web-grid">
                  {siteProjects.slice(0, 3).map((p) => <Reveal key={p.slug}><ProjectCard project={p} /></Reveal>)}
                </div>
                <Reveal>
                  <div className="aq-center-cta">
                    <a className="aq-btn-outline" href="#/projects">View all {siteProjects.length} projects <ArrowIcon /></a>
                  </div>
                </Reveal>
              </div>
            </section>

            <section className="aq-section" id="process">
              <div className="aq-wrap">
                <Reveal className="aq-section-label">How we work</Reveal>
                <Reveal><h2 className="aq-section-title">A clear process from first call to launch.</h2></Reveal>
                <div className="aq-skills-grid">
                  {processSteps.map((s, i) => <Reveal key={s.title}><ProcessCard step={s} index={i} /></Reveal>)}
                </div>
              </div>
            </section>

            <section className="aq-section" id="about">
              <div className="aq-wrap">
                <Reveal className="aq-section-label">About the studio</Reveal>
                <Reveal><h2 className="aq-section-title">A small studio that ships like a <span className="aq-grad-text">big</span> one.</h2></Reveal>
                <div className="aq-about-grid">
                  <Reveal>
                    <div className="aq-about-text">
                      <p className="aq-about-paragraph">
                        <strong>{AGENCY.name}</strong> is a digital studio based in Lahore, Pakistan. We help businesses get online and work smarter with <strong>websites, mobile apps, LLM-powered products and AI automation</strong>, from the first sketch to launch and beyond.
                      </p>
    
                      <p className="aq-about-paragraph">
                        Whether you are a startup validating an idea, a consultancy that needs a credible website, or a business drowning in manual admin, we start with the outcome you want and pick the simplest technology that gets you there.
                      </p>
                      <div className="aq-who">
                        <div className="aq-who-label">Who we work with</div>
                        <div className="aq-skill-list">{whoWeServe.map((w) => <span className="aq-skill-tag" key={w}>{w}</span>)}</div>
                      </div>
                    </div>
                  </Reveal>
                  <Reveal>
                    <div className="aq-about-side">
                      <AboutCard>
                        <div className="aq-about-card-header"><span aria-hidden="true">⚡</span><h3>Studio facts</h3></div>
                        <ul className="aq-about-facts">
                          <li><span className="aq-fact-label">Based in</span><span className="aq-fact-value">Lahore, Pakistan</span></li>
                          <li><span className="aq-fact-label">Works with</span><span className="aq-fact-value">Clients worldwide, remote</span></li>
                          <li><span className="aq-fact-label">Team</span><span className="aq-fact-value">Founder-led, hands-on</span></li>
                          <li><span className="aq-fact-label">Services</span><span className="aq-fact-value">Web · App · LLM · Automation</span></li>
                          <li><span className="aq-fact-label">Engagements</span><span className="aq-fact-value">Fixed-price or monthly retainer</span></li>
                        </ul>
                      </AboutCard>
                      <div className="aq-about-quote">
                        <blockquote>&ldquo;The best code is the one that makes the complex feel simple: connecting systems, people and ideas.&rdquo;</blockquote>
                      </div>
                    </div>
                  </Reveal>
                </div>
                <div className="aq-values">
                  {aboutValues.map((v) => (
                    <Reveal key={v.title}>
                      <div className="aq-value">
                        <span className="aq-offer-icon" aria-hidden="true">{v.icon}</span>
                        <h3>{v.title}</h3>
                        <p>{v.text}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            <section className="aq-section" id="stack">
              <div className="aq-wrap">
                <Reveal className="aq-section-label">Technology</Reveal>
                <Reveal><h2 className="aq-section-title">The stack we build products with.</h2></Reveal>
                <div className="aq-skills-grid">
                  {skillGroups.map((g) => <Reveal key={g.title}><TagCard {...g} /></Reveal>)}
                </div>
              </div>
            </section>

            <CtaBand openContact={openContact} title="Let's build something lovely together." text="Tell us about your idea over a free 30-minute call. No pressure, no jargon, just a clear plan and a fixed quote." />

        <section className="aq-section" id="contact">
          <div className="aq-wrap">
            <Reveal className="aq-section-label">Contact</Reveal>
            <Reveal><h2 className="aq-section-title">Tell us about your project.</h2></Reveal>
            <div className="aq-contact-grid">
              <Reveal>
                <div className="aq-contact-form-card">
                  <form ref={contactFormRef} onSubmit={(e) => e.preventDefault()}>
                    <div className="aq-form-row">
                      <div className="aq-field"><label htmlFor="cf-first">First name *</label><input id="cf-first" type="text" placeholder="Ada" value={contactForm.firstName} onChange={setField("firstName")} required /></div>
                      <div className="aq-field"><label htmlFor="cf-last">Last name</label><input id="cf-last" type="text" placeholder="Lovelace" value={contactForm.lastName} onChange={setField("lastName")} /></div>
                    </div>
                    <div className="aq-form-row">
                      <div className="aq-field"><label htmlFor="cf-email">Email *</label><input id="cf-email" type="email" placeholder="you@company.com" value={contactForm.email} onChange={setField("email")} required /></div>
                      <div className="aq-field"><label htmlFor="cf-phone">Phone</label><input id="cf-phone" type="tel" placeholder="+92 300 0000000" value={contactForm.phone} onChange={setField("phone")} /></div>
                    </div>
                    <div className="aq-form-row">
                      <div className="aq-field">
                        <label htmlFor="cf-need">What do you need?</label>
                        <select id="cf-need" value={contactForm.need} onChange={setField("need")}>
                          <option value="">Select an option</option>
                          <option>Website or web app</option>
                          <option>API / systems integration</option>
                          <option>Computer vision / AI</option>
                          <option>Dashboard or admin panel</option>
                          <option>Code audit / consulting</option>
                          <option>Something else</option>
                        </select>
                      </div>
                      <div className="aq-field">
                        <label htmlFor="cf-budget">Budget</label>
                        <select id="cf-budget" value={contactForm.budget} onChange={setField("budget")}>
                          <option value="">Select a range</option>
                          <option>Under $1k</option>
                          <option>$1k – $5k</option>
                          <option>$5k – $15k</option>
                          <option>$15k+</option>
                          <option>Not sure yet</option>
                        </select>
                      </div>
                    </div>
                    <div className="aq-field aq-field-full">
                      <label htmlFor="cf-message">Project details *</label>
                      <textarea id="cf-message" rows={5} placeholder="What are you building, when do you need it, and what does success look like?" value={contactForm.message} onChange={setField("message")} required />
                    </div>
                    <div className="aq-contact-actions-row">
                      <button className="aq-btn-grad" type="button" onClick={sendViaWhatsApp}><WhatsAppIcon /> Send via WhatsApp</button>
                      <button className="aq-btn-outline" type="button" onClick={sendViaEmail}><MailIcon /> Send as email</button>
                    </div>
                    <p className="aq-contact-note">Nothing is stored on this site. The form writes a message and hands it to WhatsApp or your email app.</p>
                  </form>
                </div>
              </Reveal>
              <Reveal>
                <div className="aq-contact-side">
                  <div className="aq-info-card">
                    <div className="aq-info-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></svg></div>
                    <div className="aq-info-text"><div className="aq-info-label">Email</div><div className="aq-info-value">{AGENCY.email}</div></div>
                    <button className="aq-copy-btn" type="button" aria-label="Copy email" onClick={() => copyToClipboard(AGENCY.email, "email")}>{copied.email ? <CheckIcon /> : <CopyIcon />}</button>
                  </div>
                  <div className="aq-info-card">
                    <div className="aq-info-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" /></svg></div>
                    <div className="aq-info-text"><div className="aq-info-label">Phone / WhatsApp</div><div className="aq-info-value">{AGENCY.phone}</div></div>
                    <button className="aq-copy-btn" type="button" aria-label="Copy phone number" onClick={() => copyToClipboard(AGENCY.phone, "phone")}>{copied.phone ? <CheckIcon /> : <CopyIcon />}</button>
                  </div>
                  <div className="aq-info-card">
                    <div className="aq-info-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg></div>
                    <div className="aq-info-text"><div className="aq-info-label">Location</div><div className="aq-info-value">Lahore, Pakistan · PKT (UTC+5)</div></div>
                  </div>
                  <div className="aq-availability-card">
                    <div className="aq-avail-top"><span className="aq-avail-dot" />Booking new projects</div>
                    <p>Open to project work, retainers and long-term partnerships where systems need to talk to each other.</p>
                    <div className="aq-avail-divider" />
                    <div className="aq-avail-row"><span>Response time</span><b>Within 24 hours</b></div>
                    <div className="aq-avail-row"><span>Working hours</span><b>10:00 – 19:00 PKT</b></div>
                    <div className="aq-avail-row"><span>Remote</span><b>Worldwide</b></div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
          </>
        )}

        <footer className="aq-footer">
          <div className="aq-wrap">
            <div className="aq-footer-brand"><LogoMark size={30} /><div className="aq-footer-note">© 2026 {AGENCY.name} · Lahore, Pakistan</div></div>
            <div className="aq-footer-links">
              <a href="#services">Services</a>
              <a href="#/projects">Projects</a>
              <a href={`mailto:${AGENCY.email}`}>Email</a>
              <a href={`tel:+${AGENCY.whatsapp}`}>Phone</a>
              <a href={AGENCY.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={AGENCY.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </footer>
      </div>

      {contactOpen && (
        <div className="aq-modal-backdrop" onClick={() => setContactOpen(false)}>
          <div className="aq-modal" role="dialog" aria-modal="true" aria-labelledby="aq-modal-title" onClick={(e) => e.stopPropagation()}>
            <button className="aq-modal-close" type="button" aria-label="Close" onClick={() => setContactOpen(false)}>×</button>
            {sent ? (
              <div className="aq-modal-success">
                <div className="aq-modal-success-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></div>
                <h3 id="aq-modal-title">Almost there</h3>
                <p className="aq-modal-sub" style={{ margin: "0 auto" }}>Your email app should be opening with everything filled in. Just press send.</p>
                <button className="aq-modal-submit" type="button" style={{ marginTop: 24 }} onClick={() => setContactOpen(false)}>Done</button>
              </div>
            ) : (
              <>
                <h3 id="aq-modal-title">Get a free quote</h3>
                <p className="aq-modal-sub">Tell us what you are building. We read every message and reply within one business day.</p>
                <form onSubmit={handleModalSubmit}>
                  <div className="aq-field"><label htmlFor="aq-name">Name</label><input id="aq-name" type="text" placeholder="Your name" value={form.name} onChange={setModalField("name")} required /></div>
                  <div className="aq-field"><label htmlFor="aq-email">Email</label><input id="aq-email" type="email" placeholder="you@company.com" value={form.email} onChange={setModalField("email")} required /></div>
                  <div className="aq-field"><label htmlFor="aq-message">Project details</label><textarea id="aq-message" rows={4} placeholder="What are you building, and what do you need help with?" value={form.message} onChange={setModalField("message")} required /></div>
                  <button className="aq-modal-submit" type="submit">Request quote</button>
                  <p className="aq-modal-note">This opens your email app with the message pre-filled, addressed to {AGENCY.email}.</p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}