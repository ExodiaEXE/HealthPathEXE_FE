"use client";

const FEATURES = [
  {
    id: "feature-gentle-exercises",
    tag: "Bài tập nhẹ nhàng",
    accent: "var(--hp-primary)",
    title: "Thư giãn cơ thể, giải phóng tâm trí",
    desc: "Các bài tập giãn cơ, hít thở sâu và thiền định được thiết kế bởi chuyên gia — giúp bạn giảm căng thẳng, cải thiện giấc ngủ và lấy lại sự bình yên chỉ trong vài phút mỗi ngày.",
    points: [
      "Bài tập giãn cơ theo từng vùng cơ thể",
      "Hít thở sâu 4-7-8 giảm lo âu tức thì",
      "Thiền hướng dẫn từ 3 đến 20 phút",
    ],
    emoji: "🧘",
    reversed: false,
    bg: "var(--hp-bg-light)",
  },
  {
    id: "feature-relaxing-music",
    tag: "Âm nhạc trị liệu",
    accent: "var(--hp-accent)",
    title: "Giai điệu chữa lành, tần số thư giãn",
    desc: "Thư viện âm nhạc nhẹ nhàng, âm thanh thiên nhiên và tần số thấp (binaural beats) được tuyển chọn kỹ lưỡng — giúp bạn thư giãn sâu, tập trung tốt hơn và ngủ ngon hơn mỗi đêm.",
    points: [
      "Playlist nhạc lo-fi, acoustic thư giãn",
      "Âm thanh tần số thấp (binaural beats)",
      "Tiếng mưa, sóng biển, rừng cây thiên nhiên",
    ],
    emoji: "🎵",
    reversed: true,
    bg: "var(--hp-bg-page)",
  },
  {
    id: "feature-virtual-companion",
    tag: "Người bạn đồng hành",
    accent: "var(--hp-primary-dark)",
    title: "Bạn đồng hành ảo — luôn lắng nghe bạn",
    desc: "Một người bạn ảo dễ thương luôn ở bên bạn — bạn có thể trò chuyện, chăm sóc và cùng nhau vượt qua những lúc khó khăn. Giống như có một Talking Tom biết thấu hiểu cảm xúc của bạn.",
    points: [
      "Trò chuyện tự nhiên, phản hồi cảm xúc",
      "Chăm sóc & tương tác mỗi ngày",
      "Nhận lời khuyên tích cực khi cần",
    ],
    emoji: "🐾",
    reversed: false,
    bg: "var(--hp-bg-light)",
  },
];

export default function Features() {
  return (
    <section id="features" aria-label="Tính năng nổi bật của HealthPath">
      {/* Section header for SEO */}
      <div
        style={{
          textAlign: "center",
          padding: "80px 2rem 0",
          background: "var(--hp-bg-page)",
        }}
      >
        <span
          style={{
            display: "inline-block",
            marginBottom: "14px",
            background: "rgba(54,208,126,0.12)",
            color: "var(--hp-primary)",
            border: "1px solid rgba(54,208,126,0.25)",
            borderRadius: "var(--hp-radius-pill)",
            padding: "6px 18px",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "1px",
            textTransform: "uppercase" as const,
          }}
        >
          Tính năng
        </span>
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
            fontWeight: 800,
            lineHeight: 1.22,
            color: "var(--hp-text-dark)",
            marginBottom: "14px",
            maxWidth: "640px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Chăm sóc sức khỏe{" "}
          <span
            style={{
              background: "var(--hp-gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontStyle: "italic",
            }}
          >
            tâm lý
          </span>{" "}
          toàn diện
        </h2>
        <p
          style={{
            color: "var(--hp-text-muted)",
            fontSize: "16px",
            lineHeight: 1.75,
            maxWidth: "540px",
            margin: "0 auto",
          }}
        >
          HealthPath mang đến bộ công cụ giúp bạn thư giãn, chữa lành và tìm
          lại sự cân bằng trong cuộc sống hàng ngày.
        </p>
      </div>

      {FEATURES.map((f, i) => (
        <article
          key={f.id}
          id={f.id}
          style={{ background: f.bg, padding: "90px 2rem" }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              gap: "80px",
              flexWrap: "wrap",
              flexDirection: f.reversed ? "row-reverse" : "row",
            }}
          >
            {/* Text */}
            <div style={{ flex: "1 1 380px", maxWidth: "520px" }}>
              <span
                style={{
                  display: "inline-block",
                  marginBottom: "18px",
                  background: `${f.accent}18`,
                  color: f.accent,
                  border: `1px solid ${f.accent}35`,
                  borderRadius: "var(--hp-radius-pill)",
                  padding: "5px 16px",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.8px",
                  textTransform: "uppercase" as const,
                }}
              >
                {f.tag}
              </span>

              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.7rem, 3vw, 2.5rem)",
                  fontWeight: 800,
                  lineHeight: 1.22,
                  color: "var(--hp-text-dark)",
                  marginBottom: "18px",
                }}
              >
                {f.title}
              </h3>

              <p
                style={{
                  color: "var(--hp-text-muted)",
                  fontSize: "16px",
                  lineHeight: 1.75,
                  marginBottom: "26px",
                }}
              >
                {f.desc}
              </p>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column" as const,
                  gap: "11px",
                }}
              >
                {f.points.map((pt) => (
                  <li
                    key={pt}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "50%",
                        background: f.accent,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                        color: "#fff",
                      }}
                    >
                      ✓
                    </span>
                    <span
                      style={{
                        color: "var(--hp-text-body)",
                        fontSize: "15px",
                        fontWeight: 500,
                      }}
                    >
                      {pt}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual */}
            <div
              aria-hidden="true"
              style={{
                flex: "0 0 auto",
                width: "320px",
                height: "320px",
                borderRadius: "var(--hp-radius-xl)",
                background: `${f.accent}12`,
                border: `1.5px solid ${f.accent}28`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "110px",
                boxShadow: `0 20px 60px ${f.accent}18`,
              }}
            >
              {f.emoji}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
