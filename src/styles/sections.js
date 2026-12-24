const sections = `  /* sections */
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
  /* ===== process timeline ===== */
  /* ===== capabilities tabs ===== */
.aq-cap{ display:grid; grid-template-columns:300px minmax(0,1fr); gap:24px; }
.aq-cap-menu{ display:flex; flex-direction:column; gap:10px; }
.aq-cap-menu button{ display:flex; align-items:center; gap:12px; padding:16px 18px; border-radius:16px; border:1px solid var(--card-border); background:var(--card); color:var(--text); font:500 14.5px var(--body); text-align:left; cursor:pointer; transition:transform .25s, border-color .25s, background .25s; }
.aq-cap-menu button small{ margin-left:auto; font:600 11px var(--mono); color:var(--muted); }
.aq-cap-menu button:hover{ border-color:var(--cyan); }
.aq-cap-menu button.on{ background:linear-gradient(135deg,#0F8F86,#0B6F68); border-color:#0B6F68; color:#fff; transform:translateX(6px); }
.aq-cap-menu button.on small{ color:#fff; }
.aq-cap-panel{ padding:32px; border-radius:26px; border:1px solid var(--card-border); background:linear-gradient(150deg,var(--card),rgba(52,227,214,.10)); }
.aq-cap-panel h3{ margin:0 0 26px; font:700 24px var(--display); }
.aq-cap-tiles{ display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:14px; }
.aq-cap-tiles span{ display:grid; place-items:center; min-height:76px; padding:12px; border-radius:16px; text-align:center; font-weight:600; font-size:14px; background:var(--chip); border:1px solid var(--card-border); animation:aq-rise .4s ease both; transition:border-color .25s, box-shadow .25s; }
.aq-cap-tiles span:hover{ border-color:var(--cyan); box-shadow:0 12px 26px var(--shadow); }
.aq-root.aq-light .aq-cap-menu button:not(.on),
.aq-root.aq-light .aq-cap-tiles span{ background:#fff; box-shadow:0 8px 22px rgba(30,60,130,.08); }
@media (max-width:800px){
  .aq-cap{ grid-template-columns:1fr; }
  .aq-cap-menu{ flex-direction:row; flex-wrap:wrap; }
  .aq-cap-menu button{ padding:11px 14px; }
  .aq-cap-menu button.on{ transform:none; }
  .aq-cap-panel{ padding:22px; }
}
  .aq-tl{ position:relative; display:grid; grid-template-columns:repeat(4,1fr); gap:20px; list-style:none; margin:0; padding:0; }
  .aq-tl::before,.aq-tl::after{ content:''; position:absolute; top:26px; left:12%; height:3px; width:76%; border-radius:3px; background:var(--card-border); }
  .aq-tl::after{ background:linear-gradient(90deg,var(--violet),var(--cyan)); transform:scaleX(var(--p)); transform-origin:left; transition:transform .7s ease; }
  .aq-tl-step{ display:flex; flex-direction:column; align-items:center; gap:22px; text-align:center; }
  .aq-tl-dot{ position:relative; z-index:1; width:54px; height:54px; border-radius:50%; display:grid; place-items:center; font:800 20px var(--display); background:var(--bg-2); border:2px solid var(--card-border); transition:all .4s; }
  .aq-tl-step.done .aq-tl-dot{ border-color:var(--cyan); color:var(--cyan); }
  .aq-tl-step.on .aq-tl-dot{ background:linear-gradient(135deg,#4F8CFF,#0F8F86); color:#fff; transform:scale(1.15); animation:aq-tl-ring 1.6s ease-out infinite; }
  .aq-tl-card{ flex:1; width:100%; padding:26px 20px; border-radius:22px; background:var(--card); border:1px solid var(--card-border); transition:transform .4s,border-color .4s,box-shadow .4s; }
  .aq-tl-card h3{ margin:0 0 10px; font:700 19px var(--display); }

/* Add horizontal breathing space to process cards */
.aq-tl {
  padding-left: 24px;
  padding-right: 24px;
  box-sizing: border-box;
}

/* Tablet and mobile */
@media (max-width: 900px) {
  .aq-tl {
    padding-left: 18px;
    padding-right: 18px;
  }
}

/* Small mobile */
@media (max-width: 480px) {
  .aq-tl {
    padding-left: 14px;
    padding-right: 14px;
  }
}

  .aq-tl-card p{ margin:0; font-size:14.5px; line-height:1.7; color:var(--muted); }
  .aq-tl-step.on .aq-tl-card{ transform:translateY(-10px); border-color:var(--cyan); box-shadow:0 22px 46px var(--shadow); }
  @keyframes aq-tl-ring{ from{ box-shadow:0 0 0 0 rgba(52,227,214,.5); } to{ box-shadow:0 0 0 16px rgba(52,227,214,0); } }

  @media (max-width:900px){
    .aq-tl{ grid-template-columns:1fr; }
    .aq-tl::before,.aq-tl::after{ display:none; }
    .aq-tl-step{ flex-direction:row; align-items:flex-start; gap:16px; text-align:left; }
    .aq-tl-dot{ flex-shrink:0; width:44px; height:44px; font-size:17px; }
    .aq-tl-step.on .aq-tl-card{ transform:none; }
  }
  @media (prefers-reduced-motion: reduce){ .aq-root .aq-tl-step.on .aq-tl-dot{ animation:none; } }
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
/* cards ka size */
.aq-page .aq-sv-grid { max-width: 1040px; margin-inline: auto; gap: 18px; }
.aq-page .aq-sv-grid .aq-sv-card { height: 100%; padding: 22px; border-radius: 20px; }
.aq-page .aq-sv-card .aq-sv-icon { width: 46px; height: 46px; font-size: 21px; }
.aq-page .aq-sv-card h3 { font-size: 19px; margin: 0; }
.aq-page .aq-sv-card .aq-sv-text { font-size: 14px; line-height: 1.6; margin: 12px 0 16px; }
.aq-page .aq-sv-card .aq-sv-list { gap: 10px; }
.aq-page .aq-sv-card .aq-sv-list li { padding: 10px 14px; }
.aq-page .aq-sv-card .aq-sv-list h4 { font-size: 13px; margin: 0; }

/* arrow, neeche wali line ke baghair */
.aq-page .aq-sv-card a.aq-sv-arrow {
  margin-left: auto;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid rgba(255,255,255,.18);
  border-radius: 50%;
  color: inherit;
  text-decoration: none;
}
.aq-page .aq-sv-card a.aq-sv-arrow:hover { color: #2ee6d6; border-color: #2ee6d6; }
/* chhote item boxes, halka text, bold nahi */
.aq-page .aq-sv-card .aq-sv-list { gap: 8px; }
.aq-page .aq-sv-card .aq-sv-list li {
  padding: 6px 12px;
  min-height: 0;
  border-radius: 9px;
}
.aq-page .aq-sv-card .aq-sv-list h4 {
  font-size: 12.5px;
  font-weight: 400;
  line-height: 1.4;
  color: #b4bccd;
  margin: 0;
}
  /* box ka size text ke mutabiq */
.aq-page .aq-sv-card .aq-sv-list {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 8px;
}
.aq-page .aq-sv-card .aq-sv-list li {
  flex: 0 0 auto;
  width: auto;
  max-width: 100%;
}
  /* items 2 x 2 ki tarteeb mein, box text ke qareeb */
.aq-page .aq-sv-card .aq-sv-list {
  display: grid;
  grid-template-columns: repeat(2, max-content);
  justify-content: start;
  gap: 8px;
}

/* cards heading ke saath left se shuru hon */
.aq-page .aq-sv-grid {
  max-width: none;
  margin-inline: 0;
}

@media (max-width: 480px) {
  .aq-page .aq-sv-card .aq-sv-list { grid-template-columns: 1fr; }
}
`
;

export default sections;