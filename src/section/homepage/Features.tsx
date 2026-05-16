"use client";

const FEATURES = [
  {
    tag: "AI Cá nhân hóa", accent: "var(--hp-primary)",
    title: "Kế hoạch sức khỏe được thiết kế riêng cho bạn",
    desc: "Dựa trên dữ liệu cơ thể và lối sống, AI của HealthPath xây dựng lộ trình dinh dưỡng và luyện tập chính xác — không phải công thức chung chung.",
    points: ["Phân tích BMI, TDEE cá nhân", "Thích nghi theo tiến trình thực tế", "Gợi ý thực đơn theo vị giác"],
    emoji: "🤖", reversed: false, bg: "var(--hp-bg-light)",
  },
  {
    tag: "Theo dõi dinh dưỡng", accent: "var(--hp-accent)",
    title: "Ghi lại bữa ăn chỉ trong vài giây",
    desc: "Chụp ảnh hoặc tìm kiếm món ăn — HealthPath tự động nhận diện và ghi nhận đầy đủ macro, calo, vitamin giúp bạn luôn trong kiểm soát.",
    points: ["500,000+ món ăn trong cơ sở dữ liệu", "Nhận diện ảnh thực phẩm bằng AI", "Biểu đồ dinh dưỡng theo tuần"],
    emoji: "🥗", reversed: true, bg: "var(--hp-bg-page)",
  },
  {
    tag: "Phân tích tiến trình", accent: "var(--hp-primary-dark)",
    title: "Nhìn thấy sự thay đổi của bạn mỗi ngày",
    desc: "Dashboard trực quan theo dõi cân nặng, calo, vận động và giấc ngủ — để bạn luôn biết mình đang ở đâu trên hành trình sức khỏe.",
    points: ["Biểu đồ theo tuần / tháng", "Nhắc nhở thông minh theo thói quen", "Báo cáo xuất PDF chia sẻ chuyên gia"],
    emoji: "📊", reversed: false, bg: "var(--hp-bg-light)",
  },
];

export default function Features() {
  return (
    <section>
      {FEATURES.map((f, i) => (
        <div key={i} style={{ background: f.bg, padding: "90px 2rem" }}>
          <div style={{
            maxWidth: "1200px", margin: "0 auto",
            display: "flex", alignItems: "center", gap: "80px",
            flexWrap: "wrap", flexDirection: f.reversed ? "row-reverse" : "row",
          }}>
            {/* Text */}
            <div style={{ flex: "1 1 380px", maxWidth: "520px" }}>
              <span style={{
                display: "inline-block", marginBottom: "18px",
                background: `${f.accent}18`, color: f.accent,
                border: `1px solid ${f.accent}35`, borderRadius: "var(--hp-radius-pill)",
                padding: "5px 16px", fontSize: "12px", fontWeight: 700,
                letterSpacing: "0.8px", textTransform: "uppercase" as const,
              }}>{f.tag}</span>

              <h2 style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.7rem, 3vw, 2.5rem)", fontWeight: 800,
                lineHeight: 1.22, color: "var(--hp-text-dark)", marginBottom: "18px",
              }}>{f.title}</h2>

              <p style={{ color: "var(--hp-text-muted)", fontSize: "16px", lineHeight: 1.75, marginBottom: "26px" }}>
                {f.desc}
              </p>

              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column" as const, gap: "11px" }}>
                {f.points.map((pt) => (
                  <li key={pt} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{
                      width: "22px", height: "22px", borderRadius: "50%",
                      background: f.accent, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "12px", color: "#fff",
                    }}>✓</span>
                    <span style={{ color: "var(--hp-text-body)", fontSize: "15px", fontWeight: 500 }}>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual */}
            <div style={{
              flex: "0 0 auto", width: "320px", height: "320px",
              borderRadius: "var(--hp-radius-xl)", background: `${f.accent}12`,
              border: `1.5px solid ${f.accent}28`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "110px", boxShadow: `0 20px 60px ${f.accent}18`,
            }}>
              {f.emoji}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
