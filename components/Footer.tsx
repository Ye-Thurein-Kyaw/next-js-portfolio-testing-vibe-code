export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid rgba(180,77,255,0.1)",
      padding: "32px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 16,
    }}>
      <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, background: "linear-gradient(135deg, #b44dff, #00e5ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        &lt;DEV /&gt;
      </span>
      <p style={{ color: "var(--text-muted)", fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>
        // Designed & Built by Ye Thurein Kyaw · {new Date().getFullYear()}
      </p>
      <p style={{ color: "var(--text-muted)", fontSize: 12 }}>
        Made with <span style={{ color: "#ff4dc4" }}>♥</span> in Yangon 🇲🇲
      </p>
    </footer>
  );
}
