"use client";

const SOCIALS = [
  { label: "Facebook", icon: "f", href: "https://www.facebook.com/profile.php?id=61590243824278" },
  // { label: "YouTube", icon: "▶", href: "#" },
  { label: "TikTok", icon: "♪", href: "https://www.tiktok.com/@conduongsuckhoe20" },
  // { label: "Zalo", icon: "Z", href: "#" },
];

const COLS = [
  {
    title: "Sản phẩm",
    links: [
      { label: "Tính năng", href: "/#features" },
      // { label: "Bảng giá", href: "/#pricing" },
      { label: "Tải ứng dụng", href: "/#download" },
      { label: "Cập nhật mới", href: "/blog" },
    ],
  },
  {
    title: "Công ty",
    links: [
      { label: "Giới thiệu", href: "/about" },
      { label: "Blog", href: "/blog" },
      // { label: "Tuyển dụng", href: "/#careers" },
      { label: "Liên hệ", href: "/support" },
    ],
  },
  {
    title: "Hỗ trợ",
    links: [
      { label: "Trung tâm trợ giúp", href: "/support" },
      // { label: "Cộng đồng", href: "/#community" },
      { label: "Chính sách bảo mật", href: "/privacy-policy" },
      { label: "Điều khoản sử dụng", href: "/terms-of-use" },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--hp-bg-dark)", color: "var(--hp-text-white)" }}>
      {/* CTA Banner */}
      

      {/* Main Footer */}
      <div style={{ padding: "64px 2rem 40px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "48px", flexWrap: "wrap" as const, marginBottom: "56px" }}
          className="grid-cols-footer">
          {/* Brand col */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
              <div style={{
                width: "38px", height: "38px", borderRadius: "11px",
                background: "var(--hp-gradient)", display: "flex", alignItems: "center",
                justifyContent: "center", fontWeight: 900, color: "#0A0A0A", fontSize: "17px",
              }}>H</div>
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "20px", color: "#fff" }}>
                HealthPath
              </span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.50)", fontSize: "14px", lineHeight: 1.75, marginBottom: "24px", maxWidth: "260px" }}>
              Đồng hành cùng hơn 50,000 người Việt trên hành trình sống khỏe mạnh và hạnh phúc hơn mỗi ngày.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} style={{
                  width: "38px", height: "38px", borderRadius: "50%",
                  background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "rgba(255,255,255,0.70)", fontSize: "13px", fontWeight: 700,
                  textDecoration: "none", transition: "background 0.2s",
                }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(54,208,126,0.25)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
                >{s.icon}</a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 style={{ color: "#fff", fontWeight: 700, fontSize: "14px", marginBottom: "18px", letterSpacing: "0.3px" }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column" as const, gap: "10px" }}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} style={{
                      color: "rgba(255,255,255,0.50)", fontSize: "14px", textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--hp-primary)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.50)")}
                    >{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "28px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: "12px",
        }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "13px", margin: 0 }}>
            © 2026 HealthPath. Bảo lưu mọi quyền.
          </p>
          <div style={{ display: "flex", gap: "20px" }}>
            {["Chính sách bảo mật", "Điều khoản", "Cookie"].map((l) => (
              <a key={l} href="#" style={{ color: "rgba(255,255,255,0.35)", fontSize: "13px", textDecoration: "none" }}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Zalo chat button */}
      <a href="#" aria-label="Chat Zalo" style={{
        position: "fixed", bottom: "28px", right: "28px", zIndex: 200,
        width: "52px", height: "52px", borderRadius: "50%",
        background: "var(--hp-gradient)", display: "flex",
        alignItems: "center", justifyContent: "center",
        boxShadow: "var(--hp-shadow-green)", textDecoration: "none",
        fontSize: "20px", fontWeight: 900, color: "#0A0A0A",
        transition: "transform 0.2s",
      }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >Z</a>
    </footer>
  );
}
