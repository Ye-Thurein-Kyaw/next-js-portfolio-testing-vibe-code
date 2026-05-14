"use client";

const PROJECTS = [
  {
    title: "NexaShop",
    desc: "Full-stack e-commerce platform with real-time inventory, Stripe payments, and admin dashboard. Handles 10K+ monthly users.",
    tags: ["Next.js", "TypeScript", "Prisma", "Stripe", "PostgreSQL"],
    accent: "#00e5ff",
    icon: "🛒",
    featured: true,
    github: "#",
    live: "#",
    year: "2024",
  },
  {
    title: "AuraAI",
    desc: "GPT-powered chat assistant with streaming responses, multi-session memory, and markdown rendering.",
    tags: ["React", "OpenAI API", "Node.js", "Redis"],
    accent: "#b44dff",
    icon: "🤖",
    featured: true,
    github: "#",
    live: "#",
    year: "2024",
  },
  {
    title: "FlowBoard",
    desc: "Drag-and-drop project management tool with Kanban, Gantt charts, and team collaboration.",
    tags: ["Next.js", "dnd-kit", "Supabase"],
    accent: "#ff4dc4",
    icon: "📋",
    featured: false,
    github: "#",
    live: "#",
    year: "2023",
  },
  {
    title: "DevMetrics",
    desc: "Real-time DevOps monitoring dashboard for Docker containers and CI/CD pipelines.",
    tags: ["React", "WebSocket", "Docker", "Chart.js"],
    accent: "#50fa7b",
    icon: "📊",
    featured: false,
    github: "#",
    live: "#",
    year: "2023",
  },
  {
    title: "LinkVault",
    desc: "Personal bookmark manager with AI-powered tagging and full-text search.",
    tags: ["Next.js", "OpenAI", "SQLite"],
    accent: "#f1fa8c",
    icon: "🔖",
    featured: false,
    github: "#",
    live: "#",
    year: "2023",
  },
  {
    title: "CryptoWatch",
    desc: "Crypto portfolio tracker with live prices, alerts, and historical performance charts.",
    tags: ["React", "CoinGecko API", "Recharts"],
    accent: "#ffb86c",
    icon: "💹",
    featured: false,
    github: "#",
    live: "#",
    year: "2022",
  },
];

export default function Projects() {
  const featured = PROJECTS.filter(p => p.featured);
  const rest = PROJECTS.filter(p => !p.featured);

  return (
    <section id="projects" style={{ padding: "120px 40px", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="sec-label">03 — projects</div>
        <h2 className="sec-heading">
          Featured <span className="grad-text">Work</span>
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 64, maxWidth: 480 }}>
          // Things I've built — from side projects to production apps
        </p>

        {/* Featured */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(440px, 1fr))", gap: 28, marginBottom: 28 }}>
          {featured.map(p => (
            <div
              key={p.title}
              className="proj-card glass"
              style={{
                borderRadius: 20,
                padding: "36px",
                border: `1px solid ${p.accent}22`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", top: 0, right: 0, width: 200, height: 200, background: `radial-gradient(circle at top right, ${p.accent}12, transparent 70%)` }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div style={{ fontSize: 40 }}>{p.icon}</div>
                <span style={{ fontSize: 11, color: "var(--text-muted)", border: "1px solid rgba(255,255,255,0.08)", padding: "4px 10px", borderRadius: 20 }}>{p.year}</span>
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 26, color: "#fff", marginBottom: 12 }}>{p.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.8, marginBottom: 24 }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
                {p.tags.map(t => <span key={t} className="tag" style={{ borderColor: `${p.accent}33`, color: p.accent, background: `${p.accent}0d` }}>{t}</span>)}
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <a href={p.github} className="btn-primary" style={{ fontSize: 11, padding: "8px 18px", borderColor: p.accent, color: p.accent }}>GitHub ↗</a>
                <a href={p.live} className="btn-secondary" style={{ fontSize: 11, padding: "8px 18px" }}>Live Demo →</a>
              </div>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
          {rest.map(p => (
            <div
              key={p.title}
              className="proj-card glass"
              style={{ borderRadius: 16, padding: "28px", border: `1px solid rgba(255,255,255,0.06)`, position: "relative", overflow: "hidden" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <span style={{ fontSize: 28 }}>{p.icon}</span>
                <div style={{ display: "flex", gap: 12 }}>
                  <a href={p.github} style={{ color: "var(--text-muted)", fontSize: 20, textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => (e.currentTarget.style.color = p.accent)} onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}>⌥</a>
                  <a href={p.live} style={{ color: "var(--text-muted)", fontSize: 20, textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => (e.currentTarget.style.color = p.accent)} onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}>↗</a>
                </div>
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, color: "#fff", marginBottom: 10 }}>{p.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.tags.map(t => <span key={t} className="tag" style={{ fontSize: 10 }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
