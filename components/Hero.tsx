"use client";
import { useEffect, useRef, useState } from "react";

const ROLES = [
    "Full-Stack Developer",
    "Flutter Developer",
    "UI/UX Craftsman",
    "Open Source Contributor"
];

export default function Hero() {
  const [typed, setTyped] = useState("");
  const roleIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const tick = () => {
      const current = ROLES[roleIdx.current];
      if (!deleting.current) {
        charIdx.current++;
        setTyped(current.slice(0, charIdx.current));
        if (charIdx.current === current.length) {
          deleting.current = true;
          timeout.current = setTimeout(tick, 1800);
          return;
        }
      } else {
        charIdx.current--;
        setTyped(current.slice(0, charIdx.current));
        if (charIdx.current === 0) {
          deleting.current = false;
          roleIdx.current = (roleIdx.current + 1) % ROLES.length;
        }
      }
      timeout.current = setTimeout(tick, deleting.current ? 35 : 65);
    };
    timeout.current = setTimeout(tick, 400);
    return () => { if (timeout.current) clearTimeout(timeout.current); };
  }, []);

  return (
    <section
      id="about"
      className="grid-bg"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "100px 40px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Orbs */}
      <div className="orb" style={{ width: 500, height: 500, background: "rgba(180,77,255,0.12)", top: "10%", left: "-10%", animationDelay: "0s" }} />
      <div className="orb" style={{ width: 400, height: 400, background: "rgba(0,229,255,0.08)", bottom: "5%", right: "-5%", animationDelay: "3s" }} />
      <div className="orb" style={{ width: 250, height: 250, background: "rgba(255,77,196,0.07)", top: "50%", right: "25%", animationDelay: "5s" }} />

      {/* Scanline */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", opacity: 0.03,
      }}>
        <div style={{
          position: "absolute", left: 0, right: 0, height: 2,
          background: "linear-gradient(transparent, rgba(0,229,255,0.8), transparent)",
          animation: "scanline 6s linear infinite",
        }} />
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        {/* Left: Text */}
        <div>
          <div className="sec-label fade-up delay-1">// hello world</div>

          <h1
            className="fade-up delay-2"
            style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(48px, 6vw, 80px)", lineHeight: 1.0, color: "#fff", marginBottom: 20 }}
          >
            I'm <span className="grad-text">Ye Thurein Kyaw</span>
            <br />
            <span style={{ color: "rgba(255,255,255,0.15)", fontSize: "0.75em" }}>—</span>
          </h1>

          <div className="fade-up delay-2" style={{ height: 36, marginBottom: 28, display: "flex", alignItems: "center" }}>
            <span style={{ color: "var(--cyan)", fontFamily: "'JetBrains Mono', monospace", fontSize: 20 }}>
              {typed}<span className="cursor" />
            </span>
          </div>

          <p className="fade-up delay-3" style={{
            color: "var(--text-muted)", lineHeight: 1.9, fontSize: 15, maxWidth: 480, marginBottom: 40,
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            Building digital experiences that live at the intersection of{" "}
            <span style={{ color: "var(--purple)" }}>elegant code</span> and{" "}
            <span style={{ color: "var(--cyan)" }}>stunning design</span>.
            3+ years crafting web apps that scale and delight.
          </p>

          <div className="fade-up delay-4" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="#projects" className="btn-primary">View My Work →</a>
            <a href="#contact" className="btn-secondary">Let's Talk</a>
          </div>

          {/* Stats */}
          <div className="fade-up delay-4" style={{ display: "flex", gap: 40, marginTop: 60 }}>
            {[["3+", "Years Exp."], ["20+", "Projects"], ["10+", "Happy Clients"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 32, background: "linear-gradient(135deg, #b44dff, #00e5ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
                <div style={{ color: "var(--text-muted)", fontSize: 12, letterSpacing: 1 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Code card */}
        <div className="fade-up delay-3">
          <div
            className="glass"
            style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(180,77,255,0.2)" }}
          >
            {/* Window bar */}
            <div style={{ padding: "12px 20px", background: "rgba(180,77,255,0.08)", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(180,77,255,0.1)" }}>
              {["#ff5f57", "#febc2e", "#28c840"].map(c => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
              ))}
              <span style={{ marginLeft: 12, color: "var(--text-muted)", fontSize: 12 }}>about.ts</span>
            </div>
            {/* Code */}
            <div style={{ padding: "24px 28px", fontFamily: "'JetBrains Mono', monospace", fontSize: 13, lineHeight: 2 }}>
              <div><span style={{ color: "#ff79c6" }}>const</span> <span style={{ color: "var(--cyan)" }}>developer</span> <span style={{ color: "#fff" }}>= &#123;</span></div>
              <div style={{ paddingLeft: 24 }}><span style={{ color: "#b44dff" }}>name</span><span style={{ color: "#fff" }}>: </span><span style={{ color: "#f1fa8c" }}>"Ye Thurein Kyaw"</span>,</div>
              <div style={{ paddingLeft: 24 }}><span style={{ color: "#b44dff" }}>location</span><span style={{ color: "#fff" }}>: </span><span style={{ color: "#f1fa8c" }}>"Yangon, Myanmar 🇲🇲"</span>,</div>
              <div style={{ paddingLeft: 24 }}><span style={{ color: "#b44dff" }}>role</span><span style={{ color: "#fff" }}>: </span><span style={{ color: "#f1fa8c" }}>"Full-Stack Engineer"</span>,</div>
              <div style={{ paddingLeft: 24 }}><span style={{ color: "#b44dff" }}>skills</span><span style={{ color: "#fff" }}>: [</span><span style={{ color: "#f1fa8c" }}>"React"</span>, <span style={{ color: "#f1fa8c" }}>"Next.js"</span>, <span style={{ color: "#f1fa8c" }}>"Node"</span><span style={{ color: "#fff" }}>],</span></div>
              <div style={{ paddingLeft: 24 }}><span style={{ color: "#b44dff" }}>available</span><span style={{ color: "#fff" }}>: </span><span style={{ color: "#50fa7b" }}>true</span>,</div>
              <div style={{ paddingLeft: 24 }}><span style={{ color: "#b44dff" }}>coffee</span><span style={{ color: "#fff" }}>: </span><span style={{ color: "#bd93f9" }}>Infinity</span>,</div>
              <div><span style={{ color: "#fff" }}>&#125;;</span></div>
            </div>
          </div>

          {/* Tech badges */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
            {["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS"].map(t => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
