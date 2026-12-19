import { useState } from "react";
import { Github, Linkedin, Send } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ state: "idle", text: "" });

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setStatus({ state: "sending", text: "Sending message…" });
    try {
      const res = await fetch(PROFILE.formspree, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Unable to deliver message right now.");
      setForm(INITIAL_FORM);
      setStatus({ state: "sent", text: "Message sent! I'll get back to you shortly." });
    } catch (err) {
      setStatus({ state: "error", text: err?.message || "Submission failed. Please use LinkedIn or GitHub." });
    }
  };

  return (
    <section id="connect" className="section-block">
      <div className="contact-bento-grid">
        <article className="bento-card contact-aside">
          <p className="eyebrow">CONTACT // 05</p>
          <h2 className="section-title">Let&apos;s Build Something Reliable</h2>
          <p className="muted-copy">
            Open to senior full-stack engineering roles, AI/ML platform systems, Dockerized enterprise architectures, and
            interactive 3D product work.
          </p>
          <div className="contact-links">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="contact-tile">
              <Github size={18} />
              <div>
                <strong>GitHub</strong>
                <span>github.com/faizalkhan87</span>
              </div>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="contact-tile">
              <Linkedin size={18} />
              <div>
                <strong>LinkedIn</strong>
                <span>faizal-khan-bb2a971a7</span>
              </div>
            </a>
          </div>
        </article>

        <article className="bento-card contact-form-card">
          <h3>Send a Direct Message</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-two">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                required
              />
            </div>
            <div className="form-two">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone (optional)"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
              />
            </div>
            <textarea
              rows={5}
              name="message"
              placeholder="Tell me about your project, team, or role…"
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              required
            />
            <div className="form-actions">
              <button type="submit" className="primary-btn" disabled={status.state === "sending"}>
                <span>{status.state === "sending" ? "Sending…" : "Send Message"}</span>
                <Send size={16} />
              </button>
              {status.text && (
                <p className={`form-status ${status.state === "error" ? "is-err" : "is-ok"}`} role="status">
                  {status.text}
                </p>
              )}
            </div>
          </form>
        </article>
      </div>
    </section>
  );
}
