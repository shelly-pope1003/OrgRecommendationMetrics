import { useState } from "react";

const SESSION_TYPES = ["Team Package", "Senior Athlete Session", "Tournament / Event Coverage", "Single Game Coverage", "Other"];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  date: "",
  sportTeam: "",
  sessionType: SESSION_TYPES[0],
  location: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const update = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section contact">
      <div className="section-head">
        <span className="eyebrow">Contact</span>
        <h2>Book Your Shoot</h2>
        <p className="section-sub">Tell us about your game, team, or session and we'll follow up to lock in the details.</p>
      </div>

      <div className="contact-grid">
        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="form-confirmation">
              <h3>Thanks, {form.name.split(" ")[0] || "there"}! 🎉</h3>
              <p>We've got your request and will be in touch within 1-2 business days to confirm your session.</p>
              <button type="button" className="btn btn-outline" onClick={() => { setForm(INITIAL_FORM); setSubmitted(false); }}>
                Submit Another Request
              </button>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label>
                  Name
                  <input type="text" required value={form.name} onChange={update("name")} placeholder="Your full name" />
                </label>
                <label>
                  Email
                  <input type="email" required value={form.email} onChange={update("email")} placeholder="you@example.com" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Phone
                  <input type="tel" value={form.phone} onChange={update("phone")} placeholder="(555) 555-5555" />
                </label>
                <label>
                  Event / Session Date
                  <input type="date" value={form.date} onChange={update("date")} />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Sport / Team Name
                  <input type="text" value={form.sportTeam} onChange={update("sportTeam")} placeholder="e.g. Lincoln High Varsity Football" />
                </label>
                <label>
                  Session Type
                  <select value={form.sessionType} onChange={update("sessionType")}>
                    {SESSION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </label>
              </div>
              <label>
                Location / Venue
                <input type="text" value={form.location} onChange={update("location")} placeholder="Field, gym, or venue name" />
              </label>
              <label>
                Details
                <textarea rows="4" value={form.message} onChange={update("message")} placeholder="Anything else we should know?" />
              </label>
              <button type="submit" className="btn btn-accent">Request Booking</button>
            </>
          )}
        </form>

        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p><strong>Email:</strong> booking@srjphotography.com</p>
          <p><strong>Phone:</strong> (555) 019-2837</p>
          <p><strong>Service Area:</strong> Metro area &amp; surrounding counties</p>
          <div className="social-links">
            <a href="#top" aria-label="Instagram">Instagram</a>
            <a href="#top" aria-label="Facebook">Facebook</a>
            <a href="#top" aria-label="Twitter">Twitter</a>
          </div>
          <p className="contact-note">(Contact details above are placeholders — update with real info before launch.)</p>
        </div>
      </div>
    </section>
  );
}
