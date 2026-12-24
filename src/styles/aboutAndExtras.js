const aboutAndExtras = `  /* ===== animated team flowchart ===== */
.aq-flow{ display:flex; flex-direction:column; align-items:center; }
.aq-flow-row{ display:grid; grid-template-columns:repeat(4,1fr); gap:40px; width:100%; }
.aq-flow-step, .aq-flow-end{ position:relative; border-radius:22px; background:var(--card); border:1px solid var(--card-border); transition:transform .4s, border-color .4s, box-shadow .4s; }
.aq-flow-step{ display:flex; flex-direction:column; padding:26px 22px; }
.aq-flow-step.on, .aq-flow-end.on{ transform:translateY(-8px); border-color:var(--cyan); box-shadow:0 20px 44px rgba(52,227,214,.20); }
.aq-flow-icon{ width:52px; height:52px; border-radius:16px; display:grid; place-items:center; font-size:24px; background:var(--chip); border:1px solid var(--card-border); margin-bottom:16px; }
.aq-flow h3{ margin:0 0 8px; font:700 19px var(--display); }
.aq-flow p{ margin:0; color:var(--muted); font-size:14.5px; line-height:1.7; }
.aq-flow-step small{ margin-top:auto; padding-top:16px; font-size:13px; line-height:1.6; color:var(--muted); }
.aq-flow-step p{ margin-bottom:16px; }

/* connectors with moving dot */
.aq-flow-step:not(:last-child)::after{ content:''; position:absolute; top:50%; left:100%; width:40px; height:2px; background:linear-gradient(90deg,var(--violet),var(--cyan)); }
.aq-flow-step:not(:last-child)::before{ content:''; position:absolute; top:calc(50% - 4px); left:100%; width:10px; height:10px; border-radius:50%; background:var(--cyan); box-shadow:0 0 12px var(--cyan); animation:aq-flow-x 1.4s linear infinite; }
.aq-flow-down{ position:relative; width:2px; height:56px; background:linear-gradient(var(--violet),var(--cyan)); }
.aq-flow-down::after{ content:''; position:absolute; left:-4px; width:10px; height:10px; border-radius:50%; background:var(--cyan); box-shadow:0 0 12px var(--cyan); animation:aq-flow-y 1.4s linear infinite; }
.aq-flow-end{ padding:24px 36px; text-align:center; max-width:420px; background:linear-gradient(135deg,rgba(79,140,255,.18),rgba(52,227,214,.16)); }
@keyframes aq-flow-x{ from{ transform:translateX(0); } to{ transform:translateX(30px); } }
@keyframes aq-flow-y{ from{ top:0; } to{ top:46px; } }
.aq-root.aq-light .aq-flow-step{ background:#fff; box-shadow:0 10px 30px rgba(30,60,130,.08); }
.aq-root.aq-light .aq-flow-step.on{ box-shadow:0 20px 44px rgba(10,118,110,.22); }

/* tablet + mobile: vertical flow */
@media (max-width:900px){
  .aq-flow-row{ grid-template-columns:1fr; }
  .aq-flow-step:not(:last-child)::after{ top:100%; left:50%; width:2px; height:40px; }
  .aq-flow-step:not(:last-child)::before{ top:100%; left:calc(50% - 4px); animation-name:aq-flow-mobile; }
}
@keyframes aq-flow-mobile{ from{ transform:translateY(0); } to{ transform:translateY(30px); } }
/* ===== new footer ===== */
.aq-ft{ padding:64px 0 28px; border-top:1px solid var(--card-border); background:linear-gradient(180deg,transparent,rgba(52,227,214,.07)); }
.aq-ft-grid{ display:grid; grid-template-columns:1.6fr 1fr 1fr 1.3fr; gap:40px; }
.aq-ft p{ max-width:34ch; margin:18px 0 22px; color:var(--muted); font-size:14.5px; line-height:1.75; }
.aq-ft h4{ margin:0 0 18px; font:700 16px var(--display); }
.aq-ft nav, .aq-ft-grid > div{ display:flex; flex-direction:column; align-items:flex-start; }
.aq-root .aq-ft nav a, .aq-ft-grid > div > a[href^="mailto"], .aq-ft-grid > div > a[href^="https"], .aq-ft-grid > div > span{ padding:6px 0; font-size:14px; color:var(--muted); text-decoration:none; overflow-wrap:anywhere; transition:color .2s; }
.aq-root .aq-ft nav a:hover, .aq-root .aq-ft-grid > div > a[href]:not(.aq-logo):not(.aq-btn-grad):hover{ color:var(--cyan); }
.aq-ft-bottom{ display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-top:44px; padding-top:22px; border-top:1px solid var(--card-border); font:500 12px var(--mono); color:var(--muted); }
.aq-ft-bottom div{ display:flex; gap:22px; }
.aq-root .aq-ft-bottom a{ text-decoration:none; }
.aq-root .aq-ft-bottom a:hover{ color:var(--cyan); }
@media (max-width:900px){ .aq-ft-grid{ grid-template-columns:1fr 1fr; } }
@media (max-width:560px){ .aq-ft-grid{ grid-template-columns:1fr; gap:30px; } }
  /* ===== about page ===== */
  .aq-about-stats{ display:grid; grid-template-columns:repeat(3,1fr); gap:20px; max-width:560px; margin-top:34px; }
  .aq-purpose{ display:grid; grid-template-columns:1fr 1fr; gap:24px; }
  .aq-hub{ display:grid; grid-template-columns:1fr auto 1fr; grid-template-areas:"a core b" "c core d"; gap:24px; align-items:center; }
  .aq-hub-core{ grid-area:core; width:180px; height:180px; border-radius:50%; display:grid; place-items:center; text-align:center; font:700 20px var(--display); color:#fff; background:linear-gradient(135deg,#4F8CFF,#0F8F86); animation:aq-hub-pulse 3s ease-in-out infinite; }
  @keyframes aq-hub-pulse{ 0%,100%{ box-shadow:0 0 0 10px rgba(52,227,214,.14); } 50%{ box-shadow:0 0 0 24px rgba(52,227,214,.05); } }
  .aq-hub-node{ display:flex; flex-direction:column; gap:6px; padding:22px; border-radius:22px; background:var(--card); border:1px solid var(--card-border); }
  .aq-hub-node small{ color:var(--muted); font-size:13.5px; }
  .aq-hub-node.n0{ grid-area:a; } .aq-hub-node.n1{ grid-area:b; } .aq-hub-node.n2{ grid-area:c; } .aq-hub-node.n3{ grid-area:d; }
  .aq-founder{ display:flex; align-items:center; gap:26px; max-width:640px; }
  .aq-founder-photo{ flex-shrink:0; width:110px; height:110px; border-radius:50%; display:grid; place-items:center; font:800 34px var(--display); color:#fff; background:linear-gradient(135deg,#4F8CFF,#1FB5A9); }
  @media (max-width:700px){
    .aq-purpose{ grid-template-columns:1fr; }
    .aq-hub{ grid-template-columns:1fr 1fr; grid-template-areas:"core core" "a b" "c d"; gap:16px; }
    .aq-hub-core{ justify-self:center; width:150px; height:150px; margin-bottom:14px; }
    .aq-founder{ flex-direction:column; text-align:center; }
  }


  /* ===== moving dots behind the hero cover ===== */
  .aq-particles{ position:absolute; inset:0; z-index:0; width:100%; height:100%; pointer-events:none; }

  /* ===== home service cards ===== */
  .aq-hs-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:22px; }
  .aq-hs-grid > div{ display:flex; }
  .aq-root .aq-hs-card{ position:relative; overflow:hidden; display:flex; flex-direction:column; align-items:flex-start; width:100%; padding:30px 28px; border-radius:18px; text-decoration:none; color:var(--text); background:var(--card); border:1px solid var(--card-border); transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)); transition:transform .15s ease-out, border-color .3s, box-shadow .3s; }
  .aq-hs-card::before{ content:''; position:absolute; inset:0; opacity:0; background:radial-gradient(320px circle at var(--mx,50%) var(--my,50%),rgba(52,227,214,.16),transparent 65%); transition:opacity .3s; pointer-events:none; }
  .aq-root .aq-hs-card:hover{ border-color:rgba(52,227,214,.45); box-shadow:0 22px 50px var(--shadow); }
  .aq-hs-card:hover::before{ opacity:1; }
  .aq-hs-top{ display:flex; justify-content:space-between; align-items:center; width:100%; margin-bottom:26px; }
  .aq-hs-icon{ width:60px; height:60px; border-radius:14px; display:grid; place-items:center; color:var(--cyan); background:var(--chip); border:1px solid var(--card-border); transition:transform .35s; }
  .aq-hs-card:hover .aq-hs-icon{ transform:rotate(-6deg) scale(1.08); }
  .aq-hs-badge{ font:700 11px var(--mono); color:var(--cyan); padding:6px 12px; border-radius:999px; background:rgba(52,227,214,.10); border:1px solid rgba(52,227,214,.3); }
  .aq-hs-card h3{ font-family:var(--display); font-size:21px; margin:0 0 12px; line-height:1.25; }
  .aq-hs-card p{ margin:0 0 26px; font-size:15px; line-height:1.75; color:var(--muted); }
  .aq-hs-more{ margin-top:auto; font-weight:700; font-size:14.5px; display:inline-flex; gap:10px; transition:color .3s; }
  .aq-hs-card:hover .aq-hs-more{ color:var(--cyan); }
  @media (max-width:1000px){ .aq-hs-grid{ grid-template-columns:repeat(2,1fr); } }
  @media (max-width:640px){ .aq-hs-grid{ grid-template-columns:1fr; } }
/* ===== zigzag journey ===== */
.aq-jr{ position:relative; display:flex; flex-direction:column; gap:28px; }
.aq-jr::before{ content:''; position:absolute; top:0; bottom:0; left:50%; width:3px; margin-left:-1.5px; border-radius:3px; background:linear-gradient(var(--violet),var(--cyan),transparent); }
.aq-jr-row{ position:relative; display:grid; grid-template-columns:1fr 80px 1fr; align-items:center; }
.aq-jr-num{ grid-column:2; grid-row:1; justify-self:center; z-index:1; width:52px; height:52px; border-radius:50%; display:grid; place-items:center; font:800 20px var(--display); color:#fff; background:linear-gradient(135deg,#4F8CFF,#0F8F86); box-shadow:0 0 0 8px var(--bg); }
.aq-jr-card{ grid-column:1; grid-row:1; padding:28px; border-radius:24px; background:var(--card); border:1px solid var(--card-border); transition:transform .3s, border-color .3s, box-shadow .3s; }
.aq-jr-row:nth-child(even) .aq-jr-card{ grid-column:3; }
.aq-jr-card:hover{ transform:translateY(-5px); border-color:var(--cyan); box-shadow:0 20px 44px var(--shadow); }
.aq-jr-icon{ font-size:28px; }
.aq-jr-card h3{ margin:12px 0 8px; font:700 21px var(--display); }
.aq-jr-card p{ margin:0 0 18px; color:var(--muted); font-size:14.5px; line-height:1.75; }
.aq-jr-card small{ display:block; padding:11px 14px; border-radius:12px; font-size:13px; background:rgba(52,227,214,.10); border:1px solid rgba(52,227,214,.3); }
.aq-root.aq-light .aq-jr-card{ background:#fff; box-shadow:0 10px 30px rgba(30,60,130,.08); }
@media (max-width:800px){
  .aq-jr::before{ left:22px; }
  .aq-jr-row{ grid-template-columns:44px minmax(0,1fr); column-gap:16px; align-items:start; }
  .aq-jr-num{ grid-column:1; width:44px; height:44px; font-size:17px; }
  .aq-jr-card, .aq-jr-row:nth-child(even) .aq-jr-card{ grid-column:2; padding:22px; }
}
  /* ===== case study layout v2 ===== */
  .aq-case-hero{ position:relative; padding:64px 0 70px; text-align:center; background:radial-gradient(900px 500px at 50% 0%,color-mix(in srgb,var(--c2) 26%,transparent),transparent 70%); }
  .aq-case-hero .aq-crumbs{ justify-content:center; }
  .aq-case-hero h1{ font-family:var(--display); font-size:clamp(36px,5.4vw,68px); line-height:1.08; letter-spacing:-.025em; margin:0 auto 16px; max-width:18ch; }
  .aq-case-hero p{ font-size:18px; line-height:1.7; color:var(--muted); max-width:56ch; margin:0 auto 28px; }
  .aq-case-actions{ display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }
  .aq-root a.aq-btn-grad{ color:var(--btn-text); }
  .aq-case-frame{ max-width:1000px; margin:52px auto 0; padding:clamp(12px,3vw,40px); border-radius:30px; background:linear-gradient(135deg,var(--c1),var(--c2)); box-shadow:0 34px 80px var(--shadow); }
  .aq-case-frame .aq-browser{ border-radius:14px; border-bottom:1px solid var(--card-border); }
  .aq-case-overview{ display:grid; grid-template-columns:1.5fr 1fr; gap:56px; align-items:start; }
  .aq-case .aq-section-title{ margin-bottom:28px; }
  .aq-case-goals{ margin-top:30px; }
  .aq-case-facts{ position:sticky; top:110px; padding:8px 28px; border-radius:24px; background:var(--card); border:1px solid var(--card-border); }
  .aq-case-facts > div{ padding:22px 0; border-bottom:1px solid var(--card-border); }
  .aq-case-facts > div:last-child{ border-bottom:0; }
  .aq-case-facts small{ display:block; margin-bottom:10px; font:600 11px var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--muted); }
  .aq-case-facts b{ font-size:15.5px; line-height:1.5; }
  .aq-root .aq-case-facts a{ display:block; color:var(--cyan); font-weight:600; text-decoration:none; padding:3px 0; }
  .aq-case-narrow{ max-width:980px; }
  .aq-case-lead{ font-size:19px; line-height:1.85; color:var(--muted); margin:0; max-width:68ch; }
  .aq-case-step{ display:grid; grid-template-columns:110px minmax(200px,.7fr) 1.3fr; gap:24px; align-items:baseline; padding:30px 0; border-top:1px solid var(--card-border); }
  .aq-case-step span{ font:800 40px var(--display); color:var(--cyan); }
  .aq-case-step h3{ font-family:var(--display); font-size:22px; margin:0; }
  .aq-case-step p{ margin:0; font-size:15.5px; line-height:1.8; color:var(--muted); }
  .aq-case-cap{ border-top:3px solid var(--cyan); }
  .aq-case-results{ display:grid; grid-template-columns:repeat(3,1fr); gap:20px; margin-bottom:34px; }
  .aq-case-results > div{ display:flex; }
  .aq-case-result{ width:100%; padding:30px 26px; border-radius:24px; color:#fff; font:700 21px/1.4 var(--display); background:linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,.35)),linear-gradient(135deg,var(--c1),var(--c2)); }
  .aq-case-result span{ display:block; font-size:30px; margin-bottom:14px; }
  .aq-root .aq-case-next{ display:flex; justify-content:space-between; align-items:center; gap:20px; margin-top:56px; padding:30px 34px; border-radius:26px; text-decoration:none; color:var(--text); background:var(--card); border:1px solid var(--card-border); font-size:28px; transition:border-color .3s, transform .3s; }
  .aq-root .aq-case-next:hover{ border-color:var(--cyan); transform:translateY(-4px); }
  .aq-case-next small{ display:block; margin-bottom:8px; font:600 11px var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--muted); }
  .aq-case-next b{ font-family:var(--display); }
  @media (max-width:900px){
    .aq-case-overview{ grid-template-columns:1fr; gap:34px; }
    .aq-case-facts{ position:static; }
    .aq-case-results{ grid-template-columns:1fr; }
    .aq-case-step{ grid-template-columns:64px 1fr; gap:10px 16px; }
    .aq-case-step span{ font-size:28px; }
    .aq-case-step p{ grid-column:2; }
  }
/* ===== stack: light mode ===== */
.aq-root.aq-light .aq-stk-grid .aq-stk{
  --c:47,107,222;
  position:relative; overflow:hidden;
  background:
    radial-gradient(260px circle at 100% 0%, rgba(var(--c),.22), transparent 70%),
    linear-gradient(160deg, #fff 35%, rgba(var(--c),.10));
  border:1px solid rgba(var(--c),.30);
  box-shadow:0 14px 34px rgba(var(--c),.14);
  transition:transform .3s, box-shadow .3s, border-color .3s;
}
.aq-root.aq-light .aq-stk-grid .aq-stk:nth-child(2){ --c:124,77,230; }
.aq-root.aq-light .aq-stk-grid .aq-stk:nth-child(3){ --c:10,150,140; }
.aq-root.aq-light .aq-stk-grid .aq-stk:nth-child(4){ --c:214,120,20; }
.aq-root.aq-light .aq-stk-grid .aq-stk:nth-child(5){ --c:220,75,110; }

.aq-root.aq-light .aq-stk-grid .aq-stk::before{
  content:''; position:absolute; left:0; right:0; top:0; height:4px;
  background:linear-gradient(90deg, rgb(var(--c)), rgba(var(--c),.25));
}
.aq-root.aq-light .aq-stk-grid .aq-stk:hover{
  transform:translateY(-6px);
  border-color:rgb(var(--c));
  box-shadow:0 24px 50px rgba(var(--c),.26);
}
.aq-root.aq-light .aq-stk .aq-skill-icon{
  background:rgb(var(--c)); border-color:transparent;
  box-shadow:0 8px 18px rgba(var(--c),.35);
}
.aq-root.aq-light .aq-stk .aq-stk-head h3{ color:#12142A; }
.aq-root.aq-light .aq-stk .aq-stk-head small{
  color:#14161F; padding:5px 10px; border-radius:999px;
  background:rgba(var(--c),.12);
}
.aq-root.aq-light .aq-stk .aq-skill-tag{
  background:#fff; border-color:rgba(var(--c),.32); color:#2A2D45;
}
.aq-root.aq-light .aq-stk .aq-skill-tag:hover{
  background:rgb(var(--c)); border-color:rgb(var(--c)); color:#fff;
}
  /* ===== home extra sections ===== */
  .aq-x-head{ margin-bottom:40px; }
  .aq-x-head .aq-section-title{ margin-bottom:12px; }
  .aq-x-head p{ margin:0; color:var(--muted); font-size:16.5px; line-height:1.7; max-width:56ch; }
  .aq-x-numbers{ display:grid; grid-template-columns:repeat(4,1fr); gap:20px; text-align:center; }
  .aq-x-numbers b{ display:block; font:800 clamp(34px,4.5vw,56px) var(--display); color:var(--cyan); }
  .aq-x-numbers span{ color:var(--muted); font-size:14px; }
  .aq-x-grid{ display:grid; gap:20px; }
  .aq-x-grid > div{ display:flex; }
  .aq-x-grid.three{ grid-template-columns:repeat(3,1fr); }
  .aq-x-grid.four{ grid-template-columns:repeat(4,1fr); }
  .aq-x-card{ width:100%; display:flex; flex-direction:column; align-items:flex-start; gap:12px; padding:28px 26px; border-radius:22px; background:var(--card); border:1px solid var(--card-border); transition:transform .3s,border-color .3s; }
  .aq-x-card:hover{ transform:translateY(-5px); border-color:var(--cyan); }
  .aq-x-card h3{ margin:0; font:700 20px var(--display); }
  .aq-x-card p{ margin:0; color:var(--muted); font-size:14.5px; line-height:1.75; }
  .aq-x-card small{ font:600 11px var(--mono); letter-spacing:.06em; text-transform:uppercase; color:var(--muted); }
  .aq-root .aq-x-card a{ margin-top:auto; padding-top:8px; color:var(--cyan); font-weight:700; text-decoration:none; }
  .aq-x-step b{ font:800 38px var(--display); color:var(--cyan); }
  .aq-x-hot{ border-color:var(--cyan); }
  .aq-x-ind{ flex-direction:row; align-items:center; gap:18px; }
  .aq-x-ind > span{ font-size:30px; }
  .aq-x-ind h3{ font-size:18px; margin-bottom:4px; }
  .aq-x-row{ display:grid; grid-template-columns:220px 1fr; gap:20px; align-items:center; padding:22px 0; border-top:1px solid var(--card-border); }
  .aq-x-row h3{ margin:0; font:700 17px var(--display); }
  @media (max-width:1000px){ .aq-x-grid.four,.aq-x-grid.three{ grid-template-columns:repeat(2,1fr); } }
  @media (max-width:640px){
    .aq-x-grid.four,.aq-x-grid.three{ grid-template-columns:1fr; }
    .aq-x-numbers{ grid-template-columns:repeat(2,1fr); }
    .aq-x-row{ grid-template-columns:1fr; gap:12px; }
  }
  /* ===== numbers loop ===== */
  .aq-num-loop{ overflow:hidden; padding:40px 0; }
  .aq-num-track{ display:flex; width:max-content; animation:aq-marquee-scroll 30s linear infinite; }
  .aq-num-loop:hover .aq-num-track{ animation-play-state:paused; }
  .aq-num-item{ flex-shrink:0; width:240px; margin-right:20px; padding:24px; text-align:center; border-radius:22px; background:var(--card); border:1px solid var(--card-border); }
  .aq-num-item b{ display:block; font:800 clamp(34px,4.5vw,52px) var(--display); color:var(--cyan); }
  .aq-num-item span{ color:var(--muted); font-size:14px; }
  @media (prefers-reduced-motion: reduce){ .aq-root .aq-num-track{ animation:none; } }
  /* ===== animated industry cards ===== */
  .aq-ia-head{ text-align:center; margin-bottom:48px; }
  .aq-ia-head h2{ margin:0 0 16px; font:700 clamp(30px,4.2vw,50px)/1.15 var(--display); letter-spacing:-.02em; }
  .aq-ia-head p{ margin:0 auto; max-width:52ch; color:var(--muted); font-size:17px; line-height:1.7; }
  .aq-root .aq-ia-card{ width:100%; display:block; padding:22px 22px 26px; border-radius:18px; text-decoration:none; color:var(--text); background:var(--card); border:1px solid var(--card-border); transition:transform .3s,border-color .3s,box-shadow .3s; }
  .aq-root .aq-ia-card:hover{ transform:translateY(-6px); border-color:var(--cyan); box-shadow:0 22px 50px var(--shadow); }
  .aq-ia-art{ border-radius:14px; margin-bottom:22px; background:radial-gradient(ellipse 60% 65% at 50% 50%,rgba(52,227,214,.20),transparent 100%); }
  .aq-ia-art svg{ display:block; width:100%; height:auto; color:var(--cyan); overflow:visible; }
  .aq-ia-card h3{ margin:0 0 8px; font:700 19px var(--display); }
  .aq-ia-card h3 span{ color:var(--muted); font-size:14px; margin-left:6px; }
  .aq-ia-card p{ margin:0; color:var(--muted); font-size:14px; }
  .aq-ia-art svg *{ transform-box:fill-box; transform-origin:center; }
  .ia-line,.ia-draw,.ia-flow,.ia-wheel{ fill:none; stroke:currentColor; stroke-width:2.5; stroke-linecap:round; stroke-linejoin:round; }
  .ia-faint{ opacity:.35; }
  .ia-fill{ fill:currentColor; fill-opacity:.35; stroke:currentColor; stroke-width:2; stroke-linejoin:round; }
  .ia-spark{ fill:currentColor; animation:ia-pulse 2s ease-in-out infinite; }
  .ia-draw{ stroke-dasharray:420; animation:ia-draw 4s ease-in-out infinite; }
  .ia-flow{ stroke-width:1.8; stroke-dasharray:4 8; opacity:.7; animation:ia-flow 1.4s linear infinite; }
  .ia-float{ animation:ia-float 3.6s ease-in-out infinite; }
  .ia-pulse{ animation:ia-pulse 2.4s ease-in-out infinite; }
  .ia-pulse.d1{ animation-delay:.5s; } .ia-pulse.d2{ animation-delay:1s; }
  .ia-beat{ animation:ia-beat 1.6s ease-in-out infinite; }
  .ia-tilt{ animation:ia-tilt 4s ease-in-out infinite; }
  .aq-ia-art svg .ia-tilt{ transform-origin:50% 0; }
  .ia-drive{ animation:ia-drive 3.6s ease-in-out infinite; }
  .ia-wheel{ fill:var(--bg-2); stroke-width:4; stroke-dasharray:14 8; animation:ia-spin 2s linear infinite; }
  @keyframes ia-draw{ 0%{ stroke-dashoffset:420; } 35%,100%{ stroke-dashoffset:0; } }
  @keyframes ia-flow{ to{ stroke-dashoffset:-24; } }
  @keyframes ia-float{ 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-9px); } }
  @keyframes ia-pulse{ 0%,100%{ opacity:.5; transform:scale(1); } 50%{ opacity:1; transform:scale(1.2); } }
  @keyframes ia-beat{ 0%,100%{ transform:scale(1); } 20%{ transform:scale(1.14); } 40%{ transform:scale(1); } }
  @keyframes ia-tilt{ 0%,100%{ transform:rotate(-5deg); } 50%{ transform:rotate(5deg); } }
  @keyframes ia-drive{ 0%,100%{ transform:translateX(-14px); } 50%{ transform:translateX(16px); } }
  @keyframes ia-spin{ to{ transform:rotate(360deg); } }
`;

export default aboutAndExtras;
