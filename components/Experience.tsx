"use client";

const EXPERIENCES = [
  {
    role: "Senior Frontend Developer",
    company: "TechNova Studio",
    period: "2023 — Present",
    type: "Full-time",
    desc: "Leading the frontend architecture for a SaaS analytics platform serving 50K+ users. Migrated legacy codebase to Next.js 14, reducing load times by 60%.",
    highlights: ["Built reusable component library with Storybook", "Improved Core Web Vitals scores by 40%", "Mentored 3 junior developers"],
    tags: ["Next.js", "TypeScript", "Tailwind", "AWS"],
    color: "#b44dff",
  },
  {
    role: "Full-Stack Developer",
    company: "Pixel Craft Agency",
    period: "2022 — 2023",
    type: "Full-time",
    desc: "Built custom web applications for 12+ clients across e-commerce, fintech, and healthcare sectors. Delivered projects 15% under budget on average.",
    highlights: ["Developed REST APIs serving 100K+ req/day", "Integrated Stripe, PayPal, and Wave payments", "Deployed and managed 8 production servers"],
    tags: ["React", "Node.js", "PostgreSQL", "Docker"],
    color: "#00e5ff",
  },
  {
    role: "Junior Developer",
    company: "StartUp Hub Yangon",
    period: "2021 — 2022",
    type: "Full-time",
    desc: "Worked on an early-stage edtech startup, building interactive learning modules and student dashboards.",
    highlights: ["Built quiz engine with real-time scoring", "Integrated video streaming with HLS", "Reduced API response time by 35%"],
    tags: ["React", "Firebase", "Python"],
    color: "#ff4dc4",
  },
  {
    role: "Freelance Developer",
    company: "Self-Employed",
    period: "2020 — 2021",
    type: "Freelance",
    desc: "Designed and developed websites and mobile-responsive web apps for local businesses in Yangon.",
    highlights: ["Completed 15+ freelance projects", "Built first e-commerce site with WooCommerce", "Learned full deployment workflow"],
    tags: ["HTML/CSS", "JavaScript", "WordPress"],
    color: "#50fa7b",
  },
];

const EDUCATION = [
  {
    degree: "B.Sc. in Computer Science",
    school: "University of Computer Studies, Yangon",
    period: "2017 — 2021",
    gpa: "3.8 / 4.0",
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "120px 40px", position: "relative", background: "rgba(180,77,255,0.02)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="sec-label">04 — experience</div>
        <h2 className="sec-heading">
          My <span className="grad-text">Journey</span>
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 64, maxWidth: 480 }}>
          // Places I've worked and things I've learned
        </p>

        {/* Timeline */}
        <div style={{ position: "relative", paddingLeft: 52 }}>
          <div className="timeline-line" />

          {EXPERIENCES.map((exp, i) => (
            <div key={i} style={{ position: "relative", marginBottom: 48 }}>
              {/* Dot */}
              <div style={{
                position: "absolute",
                left: -45,
                top: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <div style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: exp.color,
                  boxShadow: `0 0 20px ${exp.color}`,
                  border: `3px solid var(--bg)`,
                }} />
              </div>

              {/* Card */}
              <div
                className="glass"
                style={{
                  borderRadius: 16,
                  padding: "28px 32px",
                  border: `1px solid ${exp.color}18`,
                  transition: "border-color 0.3s",
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = `${exp.color}44`)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = `${exp.color}18`)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6, flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, color: "#fff" }}>{exp.role}</h3>
                    <p style={{ color: exp.color, fontSize: 14, marginTop: 2 }}>{exp.company}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontSize: 12, color: "var(--text-muted)", display: "block" }}>{exp.period}</span>
                    <span style={{ fontSize: 11, padding: "2px 10px", border: `1px solid ${exp.color}33`, borderRadius: 20, color: exp.color, marginTop: 6, display: "inline-block" }}>{exp.type}</span>
                  </div>
                </div>

                <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.8, marginTop: 14, marginBottom: 16 }}>{exp.desc}</p>

                <ul style={{ listStyle: "none", marginBottom: 20 }}>
                  {exp.highlights.map((h, j) => (
                    <li key={j} style={{ color: "var(--text)", fontSize: 13, padding: "4px 0", display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ color: exp.color, marginTop: 2 }}>▸</span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {exp.tags.map(t => <span key={t} className="tag" style={{ borderColor: `${exp.color}33`, color: exp.color, background: `${exp.color}0d`, fontSize: 11 }}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div style={{ marginTop: 60 }}>
          <div className="sec-label" style={{ marginBottom: 24 }}>// education</div>
          {EDUCATION.map((e, i) => (
            <div key={i} className="glass" style={{ borderRadius: 16, padding: "28px 32px", border: "1px solid rgba(180,77,255,0.15)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
              <div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, color: "#fff", marginBottom: 4 }}>{e.degree}</h3>
                <p style={{ color: "var(--purple)", fontSize: 14 }}>{e.school}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ color: "var(--text-muted)", fontSize: 13 }}>{e.period}</p>
                <p style={{ color: "var(--cyan)", fontSize: 13, marginTop: 4 }}>GPA: {e.gpa}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
