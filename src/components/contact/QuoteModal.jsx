import { AGENCY } from "../../config/agency";

export default function QuoteModal({ setContactOpen, sent, form, setModalField, handleModalSubmit }) {
  return (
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
  );
}
