"use client";

const POSTS = [
  {
    tag: "Dinh dưỡng",
    date: "12 Tháng 5, 2026",
    title: "5 nguyên tắc ăn uống lành mạnh bạn cần biết",
    excerpt: "Xây dựng chế độ ăn cân bằng không nhất thiết phải phức tạp. Cùng HealthPath khám phá những nguyên tắc đơn giản nhưng hiệu quả nhất.",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    readTime: "4 phút đọc",
    color: "var(--hp-primary)",
  },
  {
    tag: "Luyện tập",
    date: "8 Tháng 5, 2026",
    title: "Tập thể dục bao nhiêu là đủ? Khoa học nói gì",
    excerpt: "WHO khuyến cáo ít nhất 150 phút vận động vừa phải mỗi tuần. Nhưng con số đó có phù hợp với mọi người không?",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    readTime: "5 phút đọc",
    color: "var(--hp-accent)",
  },
  {
    tag: "Giấc ngủ",
    date: "3 Tháng 5, 2026",
    title: "Mối liên hệ bí ẩn giữa giấc ngủ và cân nặng",
    excerpt: "Thiếu ngủ không chỉ làm bạn mệt mỏi — nó còn trực tiếp ảnh hưởng đến hormone kiểm soát cảm giác đói và no.",
    img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=80",
    readTime: "6 phút đọc",
    color: "var(--hp-primary-dark)",
  },
];

export default function BlogSection() {
  return (
    <section style={{ background: "var(--hp-bg-page)", padding: "100px 2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "52px", flexWrap: "wrap", gap: "20px" }}>
          <div>
            <span style={{
              display: "inline-block", marginBottom: "14px",
              background: "rgba(54,208,126,0.12)", color: "var(--hp-primary)",
              border: "1px solid rgba(54,208,126,0.25)", borderRadius: "var(--hp-radius-pill)",
              padding: "5px 16px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.8px",
              textTransform: "uppercase" as const,
            }}>Kiến thức sức khỏe</span>
            <h2 style={{
              fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem,3vw,2.6rem)",
              fontWeight: 800, color: "var(--hp-text-dark)", lineHeight: 1.2,
            }}>
              Bài viết mới nhất
            </h2>
          </div>
          <button style={{
            background: "none", border: "1.5px solid var(--hp-primary)",
            borderRadius: "var(--hp-radius-pill)", padding: "10px 24px",
            color: "var(--hp-primary)", fontWeight: 700, fontSize: "14px", cursor: "pointer",
          }}>
            Xem tất cả →
          </button>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px,1fr))", gap: "24px" }}>
          {POSTS.map((p, i) => (
            <article key={i} style={{
              background: "var(--hp-bg-page)", borderRadius: "var(--hp-radius-lg)",
              border: "1px solid rgba(0,0,0,0.07)", overflow: "hidden",
              boxShadow: "var(--hp-shadow-sm)", transition: "transform 0.25s, box-shadow 0.25s",
              cursor: "pointer",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "var(--hp-shadow-md)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "var(--hp-shadow-sm)"; }}
            >
              {/* Image */}
              <div style={{ height: "210px", overflow: "hidden", position: "relative" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <span style={{
                  position: "absolute", top: "14px", left: "14px",
                  background: p.color, color: p.color === "var(--hp-primary)" || p.color === "var(--hp-primary-dark)" ? "#fff" : "#0A0A0A",
                  borderRadius: "var(--hp-radius-pill)", padding: "4px 12px",
                  fontSize: "11px", fontWeight: 700,
                }}>{p.tag}</span>
              </div>

              {/* Body */}
              <div style={{ padding: "22px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <span style={{ color: "var(--hp-text-muted)", fontSize: "12px" }}>{p.date}</span>
                  <span style={{ color: "var(--hp-text-muted)", fontSize: "12px" }}>{p.readTime}</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "17px", fontWeight: 700, color: "var(--hp-text-dark)", lineHeight: 1.35, marginBottom: "10px" }}>
                  {p.title}
                </h3>
                <p style={{ color: "var(--hp-text-muted)", fontSize: "14px", lineHeight: 1.65, margin: 0 }}>
                  {p.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
