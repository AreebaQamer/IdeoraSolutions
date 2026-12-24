const overrides = `  /* ===== NAVBAR v2 (overrides) ===== */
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
.aq-stk-grid{ display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); grid-auto-rows:1fr; gap:20px; }
.aq-stk{ grid-column:span 2; padding:26px; border-radius:24px; background:var(--card); border:1px solid var(--card-border); }
.aq-stk:nth-child(4){ grid-column:2 / span 2; }
.aq-stk.hot{ background:linear-gradient(135deg,rgba(79,140,255,.16),rgba(52,227,214,.10)); border-color:rgba(52,227,214,.4); }
.aq-root.aq-light .aq-stk:not(.hot){ background:#fff; box-shadow:0 10px 30px rgba(30,60,130,.08); }
.aq-stk-head{ display:flex; align-items:center; gap:12px; margin-bottom:20px; }
.aq-stk-head h3{ margin:0; font:700 18px var(--display); }
.aq-stk-head small{ margin-left:auto; font:600 11px var(--mono); color:var(--muted); white-space:nowrap; }

/* tablet: 2 box aik line mein */
@media (max-width:1000px){
  .aq-stk, .aq-stk:nth-child(4){ grid-column:span 3; }
  .aq-stk:nth-child(5){ grid-column:2 / span 4; }
}

/* mobile: 1 box aik line mein */
@media (max-width:640px){
  .aq-stk-grid{ grid-auto-rows:auto; }
  .aq-stk, .aq-stk:nth-child(4), .aq-stk:nth-child(5){ grid-column:1 / -1; }
}
`;

export default overrides;
