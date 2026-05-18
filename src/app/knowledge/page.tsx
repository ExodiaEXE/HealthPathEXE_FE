"use client";

import { useState } from "react";

const CATEGORIES = [
  { id: "all", label: "Tất cả", emoji: "🌿" },
  { id: "nutrition", label: "Dinh dưỡng", emoji: "🥗" },
  { id: "fitness", label: "Luyện tập", emoji: "💪" },
  { id: "mental", label: "Sức khỏe tinh thần", emoji: "🧘" },
  { id: "sleep", label: "Giấc ngủ", emoji: "😴" },
  { id: "disease", label: "Phòng bệnh", emoji: "🛡️" },
];

const ARTICLES = [
  {
    id: 1, cat: "nutrition", emoji: "🥑", accent: "var(--hp-primary)",
    title: "Chỉ số GI và GL là gì? Tại sao quan trọng hơn đếm calo?",
    desc: "Glycemic Index (GI) và Glycemic Load (GL) là hai chỉ số quan trọng giúp bạn hiểu cách thực phẩm ảnh hưởng đến đường huyết — quan trọng hơn nhiều so với việc chỉ đếm calo.",
    readTime: "8 phút", level: "Cơ bản", tags: ["Đường huyết", "Carbs", "Dinh dưỡng"],
  },
  {
    id: 2, cat: "fitness", emoji: "🏋️", accent: "var(--hp-accent)",
    title: "Zone 2 Training: Bí quyết cardio của các vận động viên elite",
    desc: "Tập luyện Zone 2 — cường độ thấp, thời gian dài — đang được các chuyên gia sức khỏe khuyến nghị như là nền tảng cardio tốt nhất cho đa số người.",
    readTime: "10 phút", level: "Trung bình", tags: ["Cardio", "VO2 Max", "Endurance"],
  },
  {
    id: 3, cat: "mental", emoji: "🧠", accent: "#8B5CF6",
    title: "Neuroplasticity: Não bộ thay đổi ra sao khi bạn tập thể dục đều đặn?",
    desc: "Nghiên cứu khoa học thần kinh cho thấy chỉ 30 phút vận động mỗi ngày có thể tái cấu trúc não bộ, cải thiện trí nhớ và giảm nguy cơ trầm cảm đến 30%.",
    readTime: "7 phút", level: "Nâng cao", tags: ["Não bộ", "BDNF", "Tâm lý"],
  },
  {
    id: 4, cat: "sleep", emoji: "🌙", accent: "#3B82F6",
    title: "Vì sao 7-9 tiếng ngủ không phải là đủ — Chất lượng giấc ngủ mới quan trọng",
    desc: "Deep sleep và REM sleep là hai giai đoạn phục hồi quan trọng nhất. Tìm hiểu cách tối ưu hóa chúng và tại sao đồng hồ sinh học ảnh hưởng đến sức khỏe tổng thể.",
    readTime: "6 phút", level: "Cơ bản", tags: ["Circadian", "REM", "Phục hồi"],
  },
  {
    id: 5, cat: "disease", emoji: "❤️", accent: "#EF4444",
    title: "Tiểu đường Type 2: Phòng ngừa và đảo ngược bằng lối sống — Bằng chứng khoa học",
    desc: "Các nghiên cứu mới nhất cho thấy tiểu đường Type 2 có thể được phòng ngừa và trong nhiều trường hợp đảo ngược hoàn toàn thông qua thay đổi lối sống.",
    readTime: "12 phút", level: "Nâng cao", tags: ["Tiểu đường", "Insulin", "Lối sống"],
  },
  {
    id: 6, cat: "nutrition", emoji: "🫐", accent: "var(--hp-primary)",
    title: "Antioxidants: Thực phẩm nào thực sự chống oxy hóa tốt nhất?",
    desc: "Từ việt quất đến matcha — không phải thực phẩm nào được gọi là 'superfood' đều thực sự tốt như quảng cáo. Chúng tôi phân tích dựa trên dữ liệu ORAC.",
    readTime: "9 phút", level: "Trung bình", tags: ["Antioxidants", "ORAC", "Superfood"],
  },
];

const LEVEL_COLOR: Record<string, string> = {
  "Cơ bản": "var(--hp-primary)",
  "Trung bình": "var(--hp-accent)",
  "Nâng cao": "#8B5CF6",
};

export default function Knowledge() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = ARTICLES.filter((a) => {
    const matchCat = activeCategory === "all" || a.cat === activeCategory;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main style={{ background: "var(--hp-bg-page)" }}>
      {/* Hero */}
      <section style={{ background: "var(--hp-gradient-hero)", padding: "152px 2rem 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "-100px", right: "10%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(54,208,126,0.10) 0%, transparent 70%)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", bottom: "-80px", left: "5%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(230,254,116,0.07) 0%, transparent 70%)", borderRadius: "50%" }} />
        </div>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(54,208,126,0.15)", border: "1px solid rgba(54,208,126,0.3)",
            borderRadius: "var(--hp-radius-pill)", padding: "6px 18px",
            color: "var(--hp-primary)", fontSize: "13px", fontWeight: 700,
            marginBottom: "24px",
          }}>
            🔬 KIẾN THỨC SỨC KHỎE
          </span>
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4.5vw, 3.4rem)", fontWeight: 800, lineHeight: 1.18,
            color: "#fff", marginBottom: "18px",
          }}>
            Khoa học sức khỏe,{" "}
            <span style={{ background: "var(--hp-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontStyle: "italic" }}>
              giải thích dễ hiểu
            </span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "17px", lineHeight: 1.7, marginBottom: "40px", maxWidth: "580px", margin: "0 auto 40px" }}>
            Từ dinh dưỡng đến tập luyện, từ giấc ngủ đến sức khỏe tinh thần — tất cả đều được giải thích dựa trên bằng chứng khoa học.
          </p>
          {/* Search */}
          <div style={{ position: "relative", maxWidth: "500px", margin: "0 auto" }}>
            <span style={{ position: "absolute", left: "18px", top: "50%", transform: "translateY(-50%)", fontSize: "18px" }}>🔍</span>
            <input
              type="text"
              placeholder="Tìm kiếm kiến thức..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%", padding: "14px 18px 14px 50px",
                borderRadius: "var(--hp-radius-pill)", border: "1.5px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.1)", color: "#fff",
                fontSize: "15px", outline: "none", boxSizing: "border-box",
                backdropFilter: "blur(8px)",
              }}
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ background: "#fff", padding: "24px 2rem", borderBottom: "1px solid var(--hp-bg-card)", position: "sticky", top: "72px", zIndex: 40 }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", gap: "12px", overflowX: "auto", flexWrap: "wrap" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "9px 20px", borderRadius: "var(--hp-radius-pill)",
                border: "1.5px solid",
                borderColor: activeCategory === cat.id ? "var(--hp-primary)" : "rgba(0,0,0,0.12)",
                background: activeCategory === cat.id ? "var(--hp-primary)" : "transparent",
                color: activeCategory === cat.id ? "#fff" : "var(--hp-text-muted)",
                fontSize: "13px", fontWeight: 600, cursor: "pointer",
                transition: "all 0.2s", whiteSpace: "nowrap" as const,
              }}
            >
              <span>{cat.emoji}</span> {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Stats Banner */}
      <section style={{ background: "var(--hp-bg-light)", padding: "40px 2rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", gap: "32px", flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { v: "200+", l: "Bài viết khoa học" },
            { v: "15+", l: "Chuyên gia đóng góp" },
            { v: "50,000+", l: "Người đọc hàng tháng" },
            { v: "100%", l: "Có trích dẫn khoa học" },
          ].map((s) => (
            <div key={s.l} style={{ textAlign: "center", minWidth: "180px" }}>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 800, background: "var(--hp-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.v}</div>
              <div style={{ color: "var(--hp-text-muted)", fontSize: "13px", fontWeight: 500, marginTop: "4px" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section style={{ padding: "64px 2rem 96px", background: "var(--hp-bg-page)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--hp-text-muted)" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
              <p style={{ fontSize: "17px" }}>Không tìm thấy kiến thức phù hợp.</p>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: "28px" }}>
            {filtered.map((a) => (
              <article
                key={a.id}
                style={{
                  background: "#fff", borderRadius: "var(--hp-radius-lg)",
                  padding: "32px", boxShadow: "var(--hp-shadow-sm)",
                  border: "1.5px solid transparent",
                  transition: "all 0.25s", cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = a.accent;
                  e.currentTarget.style.boxShadow = "var(--hp-shadow-md)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "transparent";
                  e.currentTarget.style.boxShadow = "var(--hp-shadow-sm)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontSize: "48px", marginBottom: "20px" }}>{a.emoji}</div>
                <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap" as const }}>
                  <span style={{
                    background: `${LEVEL_COLOR[a.level]}18`, color: LEVEL_COLOR[a.level],
                    border: `1px solid ${LEVEL_COLOR[a.level]}35`,
                    borderRadius: "var(--hp-radius-pill)", padding: "3px 10px", fontSize: "11px", fontWeight: 700,
                  }}>{a.level}</span>
                  <span style={{ color: "var(--hp-text-muted)", fontSize: "12px", lineHeight: "22px" }}>⏱ {a.readTime} đọc</span>
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--hp-text-dark)", lineHeight: 1.42, marginBottom: "12px" }}>{a.title}</h3>
                <p style={{ color: "var(--hp-text-muted)", fontSize: "14px", lineHeight: 1.7, marginBottom: "20px" }}>{a.desc}</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" as const }}>
                  {a.tags.map((tag) => (
                    <span key={tag} style={{
                      background: "var(--hp-bg-card)", color: "var(--hp-text-muted)",
                      borderRadius: "var(--hp-radius-sm)", padding: "3px 10px", fontSize: "11px", fontWeight: 600,
                    }}>#{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "var(--hp-gradient-hero)", padding: "80px 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div style={{ fontSize: "48px", marginBottom: "20px" }}>🤖</div>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 800, color: "#fff", marginBottom: "16px" }}>
            Để AI cá nhân hóa kiến thức cho bạn
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "16px", lineHeight: 1.7, marginBottom: "32px" }}>
            HealthPath AI sẽ phân tích hồ sơ sức khỏe của bạn và đề xuất những kiến thức phù hợp nhất với mục tiêu của bạn.
          </p>
          <button style={{
            background: "var(--hp-gradient)", border: "none", borderRadius: "var(--hp-radius-pill)",
            padding: "16px 40px", fontSize: "16px", fontWeight: 700, color: "#0A0A0A",
            cursor: "pointer", boxShadow: "var(--hp-shadow-green)",
            transition: "transform 0.2s",
          }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            Bắt đầu ngay miễn phí →
          </button>
        </div>
      </section>
    </main>
  );
}