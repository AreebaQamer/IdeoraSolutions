const heroEffects = `  /* ===== HERO COPY + CTA ===== */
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

`;

export default heroEffects;
