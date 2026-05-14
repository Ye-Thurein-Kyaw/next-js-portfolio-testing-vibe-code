"use client";

const POSTS = [
  {
    title: "Building a Real-Time Chat App with Next.js 14 and WebSockets",
    excerpt: "Step-by-step guide to implementing server-sent events and WebSocket connections in Next.js App Router, with Redis pub/sub for scaling.",
    date: "Dec 12, 2024",
    readTime: "8 min read",
    tags: ["Next.js", "WebSocket", "Redis"],
    accent: "#b44dff",
    emoji: "⚡",
  },
  {
    title: "TypeScript Patterns I Wish I Knew Earlier",
    excerpt: "Deep dive into advanced TypeScript patterns — discriminated unions, conditional types, template literals — with real-world examples from production code.",
    date: "Nov 28, 2024",
    readTime: "6 min read",
    tags: ["TypeScript", "Patterns"],
    accent: "#00e5ff",
    emoji: "🧩",
  },
  {
    title: "From Zero to Docker: Containerizing Your Node.js App",
    excerpt: "A practical guide to Dockerizing Node.js applications with multi-stage builds, environment management, and deployment to AWS ECS.",
    date: "Oct 15, 2024",
    readTime: "10 min read",
    tags: ["Docker", "Node.js", "AWS"],
    accent: "#ff4dc4",
    emoji: "🐳",
  },
  {
    title: "The Art of Clean API Design",
    excerpt: "Principles I follow when designing RESTful APIs — versioning, error handling, pagination, and the HATEOAS approach explained with examples.",
    date: "Sep 3, 2024",
    readTime: "7 min read",
    tags: ["API Design", "REST", "Backend"],
    accent: "#50fa7b",
    emoji: "🏗️",
  },
  {
    title: "Optimizing React Performance: Beyond memo() and useMemo",
    excerpt: "Advanced techniques for React performance — code splitting, lazy loading, virtual lists, and Web Workers for heavy computations.",
    date: "Aug 20, 2024",
    readTime: "9 min read",
    tags: ["React", "Performance"],
    accent: "#f1fa8c",
    emoji: "🚀",
  },
  {
    title: "My Development Setup in 2024",
    excerpt: "A tour of my terminal, VS Code config, browser extensions, and productivity tools that make me ship faster.",
    date: "Jul 10, 2024",
    readTime: "5 min read",
    tags: ["Productivity", "Setup"],
    accent: "#ffb86c",
    emoji: "🛠️",
  },
];

export default function Blog() {
  return (
    <section id="blog" style={{ padding: "120px 40px", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="sec-label">05 — blog</div>
        <h2 className="sec-heading">
          Thoughts & <span className="grad-text">Writing</span>
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 64, maxWidth: 480 }}>
          // I write about web development, tools, and lessons from the trenches
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
          {POSTS.map(post => (
            <article
              key={post.title}
              className="blog-card glass"
              style={{ borderRadius: 16, padding: "28px", border: "1px solid rgba(255,255,255,0.06)", cursor: "pointer", position: "relative", overflow: "hidden" }}
            >
              <div style={{ position: "absolute", top: 0, right: 0, width: 100, height: 100, background: `radial-gradient(circle at top right, ${post.accent}0f, transparent 70%)` }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <span style={{ fontSize: 32 }}>{post.emoji}</span>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{post.readTime}</span>
              </div>

              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: "#fff", lineHeight: 1.4, marginBottom: 14 }}>{post.title}</h3>

              <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>{post.excerpt}</p>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {post.tags.map(t => (
                    <span key={t} className="tag" style={{ fontSize: 10, borderColor: `${post.accent}33`, color: post.accent, background: `${post.accent}0d` }}>{t}</span>
                  ))}
                </div>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{post.date}</span>
              </div>

              <div style={{ marginTop: 20, borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: post.accent, fontSize: 13, cursor: "pointer" }}>Read more →</span>
              </div>
            </article>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 56 }}>
          <a href="#" className="btn-primary">View All Posts →</a>
        </div>
      </div>
    </section>
  );
}
