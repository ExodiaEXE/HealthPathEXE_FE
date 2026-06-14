const ITEMS = [
  { text: "Bắt đầu hành trình", bg: "var(--hp-primary)", color: "#0A0A0A" },
  { text: "Thư giãn mỗi ngày", bg: "var(--hp-secondary)", color: "#0A0A0A" },
  { text: "Hít thở – Buông bỏ", bg: "var(--hp-accent)", color: "#0A0A0A" },
  { text: "Âm nhạc chữa lành", bg: "var(--hp-primary)", color: "#0A0A0A" },
  { text: "Tâm an – Trí sáng", bg: "var(--hp-secondary)", color: "#0A0A0A" },
  { text: "Bạn đồng hành luôn bên", bg: "var(--hp-accent)", color: "#0A0A0A" },
  { text: "Sức khỏe tinh thần", bg: "var(--hp-primary)", color: "#0A0A0A" },
  { text: "HealthPath cùng bạn", bg: "var(--hp-secondary)", color: "#0A0A0A" },
];

// Duplicate for seamless looping
const DOUBLED = [...ITEMS, ...ITEMS];

export default function MarqueeBanner() {
  return (
    <div style={{ overflow: "hidden", padding: "18px 0", background: "var(--hp-bg-dark)" }}>
      <div className="hp-marquee-track">
        {DOUBLED.map((item, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              margin: "0 10px",
              background: item.bg,
              color: item.color,
              borderRadius: "var(--hp-radius-pill)",
              padding: "8px 22px",
              fontWeight: 700,
              fontSize: "15px",
              whiteSpace: "nowrap",
              letterSpacing: "0.2px",
            }}
          >
            <span style={{ fontSize: "18px" }}>✦</span>
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}
