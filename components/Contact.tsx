"use client";
import { useState } from "react";

const SOCIALS = [
  { label: "GitHub", handle: "@alexdev", icon: "⌥", url: "#" },
  { label: "LinkedIn", handle: "in/alexdev", icon: "🔗", url: "#" },
  { label: "Twitter/X", handle: "@alexdev_mm", icon: "𝕏", url: "#" },
  { label: "Email", handle: "alex@devfolio.me", icon: "✉", url: "mailto:alex@devfolio.me" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" style={{ padding: "120px 40px 160px", position: "relative" }}>
      {/* Orbs */}
      <div style={{ position: "absolute", bottom: 0, left: "20%", width: 400, height: 400, background: "radial-gradient(circle, rgba(180,77,255,0.07) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "30%", right: "5%", width: 300, height: 300, background: "radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="sec-label">06 — contact</div>
        <h2 className="sec-heading">
          Let's <span className="grad-text">Connect</span>
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 64, maxWidth: 480 }}>
          // Have a project in mind? Let's build something extraordinary together.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 60, alignItems: "start" }}>
          {/* Left: Info */}
          <div>
            <div className="glass" style={{ borderRadius: 16, padding: "32px", marginBottom: 24, border: "1px solid rgba(0,229,255,0.15)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#50fa7b", boxShadow: "0 0 12px #50fa7b", animation: "blink 2s ease-in-out infinite" }} />
                <span style={{ color: "#50fa7b", fontSize: 13 }}>Available for new projects</span>
              </div>
              <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.8 }}>
                I'm currently open to freelance projects and full-time opportunities. Response time is usually within 24 hours.
              </p>
            </div>

            <div style={{ display: "grid", gap: 12 }}>
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.url}
                  className="glass"
                  style={{
                    display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", borderRadius: 12,
                    textDecoration: "none", border: "1px solid rgba(180,77,255,0.12)",
                    transition: "all 0.25s",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(180,77,255,0.4)"; (e.currentTarget as HTMLElement).style.transform = "translateX(6px)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(180,77,255,0.12)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}
                >
                  <span style={{ fontSize: 20, width: 32, textAlign: "center" }}>{s.icon}</span>
                  <div>
                    <div style={{ color: "var(--text)", fontSize: 13, fontWeight: 500 }}>{s.label}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: 12 }}>{s.handle}</div>
                  </div>
                  <span style={{ marginLeft: "auto", color: "var(--text-muted)", fontSize: 16 }}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="glass" style={{ borderRadius: 20, padding: "40px", border: "1px solid rgba(180,77,255,0.15)" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "60px 0" }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>✅</div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 24, color: "#fff", marginBottom: 12 }}>Message sent!</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 14 }}>I'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="btn-primary" style={{ marginTop: 32 }}>Send another →</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "grid", gap: 20 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label style={{ display: "block", color: "var(--text-muted)", fontSize: 11, letterSpacing: 2, marginBottom: 8 }}>NAME</label>
                    <input className="form-field" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div>
                    <label style={{ display: "block", color: "var(--text-muted)", fontSize: 11, letterSpacing: 2, marginBottom: 8 }}>EMAIL</label>
                    <input className="form-field" type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                  </div>
                </div>
                <div>
                  <label style={{ display: "block", color: "var(--text-muted)", fontSize: 11, letterSpacing: 2, marginBottom: 8 }}>SUBJECT</label>
                  <input className="form-field" placeholder="Project idea / Job offer / Just saying hi" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required />
                </div>
                <div>
                  <label style={{ display: "block", color: "var(--text-muted)", fontSize: 11, letterSpacing: 2, marginBottom: 8 }}>MESSAGE</label>
                  <textarea className="form-field" rows={6} placeholder="Tell me about your project, timeline, and budget..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
                </div>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={loading}
                  style={{ width: "100%", justifyContent: "center", padding: "16px", fontSize: 14, opacity: loading ? 0.7 : 1 }}
                >
                  {loading ? "Sending..." : "Send Message →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
