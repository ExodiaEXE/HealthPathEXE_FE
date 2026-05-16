const PARTNERS = [
  { name: "Google for Startups", emoji: "🚀" },
  { name: "Startup Wheel", emoji: "🏆" },
  { name: "Y Combinator", emoji: "🔶" },
  { name: "Techfest Vietnam", emoji: "🇻🇳" },
  { name: "VinGroup", emoji: "🏢" },
  { name: "Momo", emoji: "💜" },
];

export default function Partners() {
  return (
    <section
      style={{
        background: "var(--hp-bg-page)",
        padding: "70px 2rem",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontSize: "13px",
          fontWeight: 700,
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "var(--hp-text-muted)",
          marginBottom: "40px",
        }}
      >
        Được tin tưởng bởi các đối tác hàng đầu
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "16px",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {PARTNERS.map((p) => (
          <div
            key={p.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "var(--hp-bg-card)",
              border: "1px solid rgba(0,0,0,0.06)",
              borderRadius: "var(--hp-radius-md)",
              padding: "14px 24px",
              fontWeight: 700,
              fontSize: "15px",
              color: "var(--hp-text-body)",
              boxShadow: "var(--hp-shadow-sm)",
            }}
          >
            <span style={{ fontSize: "22px" }}>{p.emoji}</span>
            {p.name}
          </div>
        ))}
      </div>
    </section>
  );
}
