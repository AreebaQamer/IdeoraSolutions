import { useState } from "react";
import Reveal from "../common/Reveal";
import { CopyIcon, CheckIcon, WhatsAppIcon, MailIcon } from "../icons";
import { AGENCY } from "../../config/agency";

export default function ContactSection({ contactForm, contactFormRef, setField, sendViaWhatsApp, sendViaEmail }) {
  const [copied, setCopied] = useState({});

  const copyToClipboard = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied((p) => ({ ...p, [key]: true }));
      setTimeout(() => setCopied((p) => ({ ...p, [key]: false })), 1500);
    } catch (err) { /* clipboard unavailable */ }
  };

  return (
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
  );
}
