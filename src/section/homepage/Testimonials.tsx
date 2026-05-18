"use client";

const TESTIMONIALS = [
  { name: "Nguyễn Minh Tú", tag: "Giảm 8kg trong 3 tháng", quote: "HealthPath thực sự thay đổi cách mình nhìn nhận sức khỏe. Kế hoạch cá nhân hóa rất phù hợp với lịch làm việc bận rộn của mình.", avatar: "MT", color: "#36D07E" },
  { name: "Trần Khánh Linh", tag: "Cải thiện sức bền +40%", quote: "Mình đã thử nhiều app khác nhưng chỉ có HealthPath giúp mình duy trì được thói quen lành mạnh hơn 6 tháng liên tục.", avatar: "KL", color: "#FFA53E" },
  { name: "Phạm Đức Anh", tag: "Kiểm soát đường huyết", quote: "Là người bị tiểu đường type 2, mình cần theo dõi dinh dưỡng chặt chẽ. HealthPath giúp mình làm điều đó một cách dễ dàng và chính xác.", avatar: "ĐA", color: "#5FEC6C" },
  { name: "Lê Thị Hương", tag: "Giảm 12kg sau sinh", quote: "Sau sinh mình rất lo lắng về cân nặng. HealthPath đã giúp mình có kế hoạch phù hợp, an toàn và hiệu quả.", avatar: "TH", color: "#E6FE74" },
  { name: "Võ Thanh Nam", tag: "Tăng cơ đồng đều", quote: "App duy nhất giúp mình cân bằng được cả dinh dưỡng và lịch tập gym. Kết quả rõ ràng sau 2 tháng.", avatar: "TN", color: "#FFA53E" },
  { name: "Đinh Thu Hà", tag: "Ngủ ngon hơn, nhiều năng lượng hơn", quote: "Không chỉ theo dõi ăn uống, HealthPath còn giúp mình tối ưu giấc ngủ. Mình cảm thấy tràn đầy năng lượng mỗi sáng.", avatar: "TH", color: "#36D07E" },
];

export default function Testimonials() {
  return (
    <section style={{ background: "var(--hp-bg-dark)", padding: "100px 2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <span style={{
            display: "inline-block", marginBottom: "16px",
            background: "rgba(54,208,126,0.15)", color: "var(--hp-primary)",
            border: "1px solid rgba(54,208,126,0.30)", borderRadius: "var(--hp-radius-pill)",
            padding: "5px 18px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px",
            textTransform: "uppercase" as const,
          }}>Câu chuyện thành công</span>
          <h2 style={{
            fontFamily: "var(--font-heading)", fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
            fontWeight: 800, color: "var(--hp-text-white)", lineHeight: 1.2, marginBottom: "16px",
          }}>
            Hành trình thay đổi của{" "}
            <span style={{ background: "var(--hp-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              người dùng thực
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "16px", maxWidth: "500px", margin: "0 auto", lineHeight: 1.7 }}>
            Hàng nghìn người đã thay đổi cuộc sống với HealthPath. Đây là câu chuyện của họ.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "20px" }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "var(--hp-radius-lg)", padding: "28px",
              transition: "transform 0.25s, box-shadow 0.25s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.3)`; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              {/* Stars */}
              <div style={{ color: "#F3B828", fontSize: "14px", marginBottom: "14px", letterSpacing: "2px" }}>★★★★★</div>

              <p style={{ color: "rgba(255,255,255,0.80)", fontSize: "15px", lineHeight: 1.75, marginBottom: "22px", fontStyle: "italic" }}>
                "{t.quote}"
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{
                  width: "42px", height: "42px", borderRadius: "50%",
                  background: t.color, display: "flex", alignItems: "center",
                  justifyContent: "center", fontWeight: 800, fontSize: "13px", color: "#0A0A0A", flexShrink: 0,
                }}>{t.avatar}</div>
                <div>
                  <div style={{ color: "var(--hp-text-white)", fontWeight: 700, fontSize: "14px" }}>{t.name}</div>
                  <div style={{ color: t.color, fontSize: "12px", fontWeight: 600, marginTop: "2px" }}>{t.tag}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
