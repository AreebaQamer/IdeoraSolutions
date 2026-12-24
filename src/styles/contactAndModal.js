const contactAndModal = `  /* contact */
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
#contact .aq-contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}
#contact .aq-contact-side {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
@media (max-width: 900px) {
  #contact .aq-contact-grid { grid-template-columns: 1fr; }
}
`;

export default contactAndModal;
