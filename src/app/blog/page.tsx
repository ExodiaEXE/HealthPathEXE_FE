"use client";

import { useState } from "react";

const CATEGORIES = ["Tất cả", "Dinh dưỡng", "Luyện tập", "Sức khỏe tinh thần", "Giấc ngủ", "AI & Công nghệ"];

const POSTS = [
  {
    id: 1,
    category: "Dinh dưỡng",
    date: "14 Tháng 5, 2026",
    readTime: "5 phút đọc",
    emoji: "🥗",
    accent: "var(--hp-primary)",
    title: "10 thực phẩm giàu protein giúp bạn no lâu và phục hồi cơ nhanh hơn",
    desc: "Protein không chỉ dành cho người tập gym. Khám phá danh sách thực phẩm giàu protein dễ tìm tại Việt Nam giúp bạn duy trì năng lượng và kiểm soát cân nặng hiệu quả.",
    featured: true,
  },
  {
    id: 2,
    category: "Luyện tập",
    date: "11 Tháng 5, 2026",
    readTime: "4 phút đọc",
    emoji: "🏃",
    accent: "var(--hp-accent)",
    title: "Bài tập HIIT 20 phút hiệu quả hơn 1 giờ cardio — Đây là lý do khoa học",
    desc: "Nghiên cứu mới nhất từ Đại học McMaster cho thấy HIIT ngắn có thể đốt cháy nhiều mỡ hơn cardio cường độ thấp kéo dài.",
    featured: false,
  },
  {
    id: 3,
    category: "Sức khỏe tinh thần",
    date: "8 Tháng 5, 2026",
    readTime: "6 phút đọc",
    emoji: "🧘",
    accent: "#8B5CF6",
    title: "Stress ảnh hưởng đến cân nặng như thế nào — và cách HealthPath giúp bạn",
    desc: "Cortisol — hormone căng thẳng — là nguyên nhân ẩn khiến nhiều người không thể giảm cân dù ăn uống đúng cách.",
    featured: false,
  },
  {
    id: 4,
    category: "Giấc ngủ",
    date: "5 Tháng 5, 2026",
    readTime: "4 phút đọc",
    emoji: "😴",
    accent: "#3B82F6",
    title: "Ngủ đủ giấc là bí quyết giảm cân số 1 mà ít ai biết",
    desc: "Thiếu ngủ làm tăng hormone đói ghrelin và giảm leptin, khiến bạn ăn nhiều hơn mà không biết. Cải thiện giấc ngủ ngay hôm nay.",
    featured: false,
  },
  {
    id: 5,
    category: "AI & Công nghệ",
    date: "2 Tháng 5, 2026",
    readTime: "7 phút đọc",
    emoji: "🤖",
    accent: "var(--hp-primary)",
    title: "Cách AI của HealthPath học hỏi từ thói quen của bạn để đưa ra gợi ý tốt hơn",
    desc: "Tìm hiểu về mô hình học sâu đằng sau HealthPath AI Coach — từ cách thu thập dữ liệu đến cách đưa ra kế hoạch phù hợp.",
    featured: false,
  },
  {
    id: 6,
    category: "Dinh dưỡng",
    date: "28 Tháng 4, 2026",
    readTime: "5 phút đọc",
    emoji: "🍚",
    accent: "var(--hp-accent)",
    title: "Cơm trắng hay cơm lứt? Sự thật khoa học về tinh bột và đường huyết",
    desc: "Nhiều người Việt ăn cơm 3 bữa/ngày. Nhưng loại cơm nào thực sự tốt hơn cho sức khỏe? Chúng tôi phân tích dựa trên chỉ số GI và GL.",
    featured: false,
  },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = POSTS.filter((p) => {
    const matchCat = activeCategory === "Tất cả" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = POSTS.find((p) => p.featured);
  const regular = filtered.filter((p) => !p.featured || activeCategory !== "Tất cả" || searchTerm);

  return (
    <main style={{ background: "var(--hp-bg-page)" }}>
      {/* Hero */}
      <section style={{ background: "var(--hp-gradient-hero)", padding: "152px 2rem 70px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(54,208,126,0.12) 0%, transparent 70%)", borderRadius: "50%" }} />
        </div>
        <div style={{ position: "relative", maxWidth: "700px", margin: "0 auto" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(54,208,126,0.15)", border: "1px solid rgba(54,208,126,0.3)",
            borderRadius: "var(--hp-radius-pill)", padding: "6px 18px",
            color: "var(--hp-primary)", fontSize: "13px", fontWeight: 700,
            marginBottom: "24px",
          }}>
            ✍️ TIN TỨC & KIẾN THỨC
          </span>
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4.5vw, 3.4rem)", fontWeight: 800, lineHeight: 1.18,
            color: "#fff", marginBottom: "18px",
          }}>
            Blog sức khỏe từ{" "}
            <span style={{ background: "var(--hp-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontStyle: "italic" }}>
              chuyên gia
            </span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "17px", lineHeight: 1.7, marginBottom: "40px" }}>
            Khám phá hàng trăm bài viết khoa học về dinh dưỡng, luyện tập, sức khỏe tinh thần và công nghệ AI sức khỏe.
          </p>
          {/* Search */}
          <div style={{ position: "relative", maxWidth: "480px", margin: "0 auto" }}>
            <span style={{ position: "absolute", left: "18px", top: "50%", transform: "translateY(-50%)", fontSize: "18px" }}>🔍</span>
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%", padding: "14px 18px 14px 50px",
                borderRadius: "var(--hp-radius-pill)", border: "none", outline: "none",
                fontSize: "15px", fontWeight: 500, background: "rgba(255,255,255,0.1)",
                color: "#fff", backdropFilter: "blur(10px)",
                boxSizing: "border-box",
              }}
              onFocus={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.18)"}
              onBlur={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
            />
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section style={{ background: "#fff", borderBottom: "1px solid var(--hp-bg-card)", padding: "20px 2rem", position: "sticky", top: "72px", zIndex: 50 }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", gap: "10px", overflowX: "auto", flexWrap: "wrap" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "8px 20px", borderRadius: "var(--hp-radius-pill)", border: "1.5px solid",
                borderColor: activeCategory === cat ? "var(--hp-primary)" : "rgba(0,0,0,0.12)",
                background: activeCategory === cat ? "var(--hp-primary)" : "transparent",
                color: activeCategory === cat ? "#fff" : "var(--hp-text-muted)",
                fontSize: "13px", fontWeight: 600, cursor: "pointer",
                transition: "all 0.2s", whiteSpace: "nowrap" as const,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Post */}
      {featured && activeCategory === "Tất cả" && !searchTerm && (
        <section style={{ padding: "64px 2rem 0", background: "var(--hp-bg-light)" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <p style={{ color: "var(--hp-primary)", fontWeight: 700, fontSize: "13px", letterSpacing: "0.5px", marginBottom: "20px" }}>
              ⚡ BÀI VIẾT NỔI BẬT
            </p>
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0",
              borderRadius: "var(--hp-radius-xl)", overflow: "hidden",
              boxShadow: "var(--hp-shadow-lg)", background: "#fff",
            }}
              className="featured-grid"
            >
              {/* Visual */}
              <div style={{
                background: "linear-gradient(135deg, #0D1F15, #1A4530)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "120px", padding: "60px",
              }}>
                {featured.emoji}
              </div>
              {/* Content */}
              <div style={{ padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "flex", gap: "10px", marginBottom: "18px", flexWrap: "wrap" as const }}>
                  <span style={{ background: `${featured.accent}18`, color: featured.accent, border: `1px solid ${featured.accent}35`, borderRadius: "var(--hp-radius-pill)", padding: "4px 12px", fontSize: "12px", fontWeight: 700 }}>{featured.category}</span>
                  <span style={{ color: "var(--hp-text-muted)", fontSize: "13px", padding: "4px 0" }}>{featured.date} · {featured.readTime}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 800, color: "var(--hp-text-dark)", lineHeight: 1.28, marginBottom: "16px" }}>{featured.title}</h2>
                <p style={{ color: "var(--hp-text-muted)", fontSize: "15px", lineHeight: 1.75, marginBottom: "28px" }}>{featured.desc}</p>
                <button style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: "var(--hp-gradient)", border: "none", borderRadius: "var(--hp-radius-pill)",
                  padding: "12px 28px", fontSize: "14px", fontWeight: 700, color: "#0A0A0A",
                  cursor: "pointer", width: "fit-content", transition: "transform 0.2s",
                }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
                >
                  Đọc bài viết →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Posts Grid */}
      <section style={{ padding: "60px 2rem 96px", background: "var(--hp-bg-light)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {regular.length === 0 && (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--hp-text-muted)" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
              <p style={{ fontSize: "17px" }}>Không tìm thấy bài viết phù hợp.</p>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: "28px" }}>
            {regular.map((post) => (
              <article
                key={post.id}
                style={{
                  background: "#fff", borderRadius: "var(--hp-radius-lg)",
                  overflow: "hidden", boxShadow: "var(--hp-shadow-sm)",
                  transition: "box-shadow 0.25s, transform 0.25s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "var(--hp-shadow-md)";
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "var(--hp-shadow-sm)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {/* Card visual */}
                <div style={{
                  height: "160px", background: `linear-gradient(135deg, ${post.accent}20, ${post.accent}08)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "64px", borderBottom: `2px solid ${post.accent}15`,
                }}>
                  {post.emoji}
                </div>
                <div style={{ padding: "24px" }}>
                  <div style={{ display: "flex", gap: "10px", marginBottom: "14px", alignItems: "center" }}>
                    <span style={{ background: `${post.accent}18`, color: post.accent, border: `1px solid ${post.accent}35`, borderRadius: "var(--hp-radius-pill)", padding: "3px 10px", fontSize: "11px", fontWeight: 700 }}>{post.category}</span>
                    <span style={{ color: "var(--hp-text-muted)", fontSize: "12px" }}>{post.readTime}</span>
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--hp-text-dark)", lineHeight: 1.4, marginBottom: "10px" }}>{post.title}</h3>
                  <p style={{ color: "var(--hp-text-muted)", fontSize: "14px", lineHeight: 1.65, marginBottom: "18px" }}>{post.desc}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "var(--hp-text-muted)", fontSize: "12px" }}>{post.date}</span>
                    <span style={{ color: post.accent, fontSize: "13px", fontWeight: 700 }}>Đọc tiếp →</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ background: "var(--hp-bg-dark)", padding: "80px 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: "560px", margin: "0 auto" }}>
          <div style={{ fontSize: "40px", marginBottom: "20px" }}>📬</div>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, color: "#fff", marginBottom: "14px" }}>
            Nhận bài viết mới mỗi tuần
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "15px", marginBottom: "32px" }}>
            Cùng hơn 20,000 người đăng ký nhận kiến thức sức khỏe chất lượng từ HealthPath.
          </p>
          <div style={{ display: "flex", gap: "10px", maxWidth: "420px", margin: "0 auto" }}>
            <input
              type="email"
              placeholder="Email của bạn..."
              style={{
                flex: 1, padding: "14px 18px", borderRadius: "var(--hp-radius-pill)",
                border: "1.5px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.07)",
                color: "#fff", fontSize: "14px", outline: "none",
              }}
            />
            <button style={{
              background: "var(--hp-gradient)", border: "none", borderRadius: "var(--hp-radius-pill)",
              padding: "14px 24px", fontWeight: 700, fontSize: "14px", color: "#0A0A0A",
              cursor: "pointer", whiteSpace: "nowrap" as const,
            }}>
              Đăng ký
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}