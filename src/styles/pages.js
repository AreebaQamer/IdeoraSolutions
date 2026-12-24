const pages = `  /* ==========================================================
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


`;

export default pages;
