"use client";
import { useEffect, useRef, useState } from "react";

const SKILL_GROUPS = [
  {
    label: "Frontend",
    color: "#b44dff",
    glow: "rgba(180,77,255,0.4)",
    skills: [
      { name: "React / Next.js", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "CSS / Tailwind", level: 88 },
      { name: "Framer Motion", level: 75 },
    ],
  },
  {
    label: "Backend",
    color: "#00e5ff",
    glow: "rgba(0,229,255,0.4)",
    skills: [
      { name: "Node.js / Express", level: 80 },
      { name: "Python / FastAPI", level: 72 },
      { name: "PostgreSQL", level: 78 },
      { name: "REST / GraphQL", level: 82 },
    ],
  },
  {
    label: "DevOps & Tools",
    color: "#ff4dc4",
    glow: "rgba(255,77,196,0.4)",
    skills: [
      { name: "Docker", level: 68 },
      { name: "Git / GitHub", level: 90 },
      { name: "AWS (EC2, S3)", level: 62 },
      { name: "CI/CD Pipelines", level: 65 },
    ],
  },
];

function SkillBar({ name, level, color, glow, animate }: { name: string; level: number; color: string; glow: string; animate: boolean }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: "var(--text)" }}>{name}</span>
        <span style={{ fontSize: 12, color, fontWeight: 500 }}>{level}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{
            width: animate ? `${level}%` : "0%",
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: animate ? `0 0 12px ${glow}` : "none",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimate(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" style={{ padding: "120px 40px", position: "relative" }} ref={ref}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="sec-label">02 — skills</div>
        <h2 className="sec-heading">
          Tech <span className="grad-text">Arsenal</span>
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 64, maxWidth: 480 }}>
          // Tools and technologies I use to build robust, scalable applications
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="glass"
              style={{ borderRadius: 16, padding: "32px", border: `1px solid ${group.color}22` }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${group.color}22`, border: `1px solid ${group.color}44`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: group.color, boxShadow: `0 0 12px ${group.color}` }} />
                </div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: "#fff" }}>{group.label}</span>
              </div>
              {group.skills.map(s => (
                <SkillBar key={s.name} {...s} color={group.color} glow={group.glow} animate={animate} />
              ))}
            </div>
          ))}
        </div>

        {/* Tool icons row */}
        <div style={{ marginTop: 64, textAlign: "center" }}>
          <p style={{ color: "var(--text-muted)", fontSize: 12, letterSpacing: 3, marginBottom: 24 }}>ALSO WORKED WITH</p>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 12 }}>
            {["Prisma", "Redis", "Supabase", "Vercel", "Figma", "Linux", "Nginx", "MongoDB"].map(t => (
              <span key={t} style={{ padding: "6px 16px", border: "1px solid rgba(180,77,255,0.15)", borderRadius: 6, color: "var(--text-muted)", fontSize: 12, background: "rgba(180,77,255,0.04)" }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
