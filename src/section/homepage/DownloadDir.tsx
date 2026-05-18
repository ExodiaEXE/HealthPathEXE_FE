"use client";

export default function DownloadDir() {
    return (
        <div style={{
            background: "var(--hp-gradient-hero)",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            padding: "72px 2rem",
            textAlign: "center",
        }}>
            <div style={{ maxWidth: "680px", margin: "0 auto" }}>
                <h2 style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                    fontWeight: 800, lineHeight: 1.2,
                    color: "var(--hp-text-white)", marginBottom: "16px",
                }}>
                    Sẵn sàng bắt đầu hành trình{" "}
                    <span style={{ background: "var(--hp-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                        sức khỏe của bạn?
                    </span>
                </h2>
                <p style={{ color: "rgba(255,255,255,0.60)", fontSize: "16px", lineHeight: 1.7, marginBottom: "36px" }}>
                    Tải HealthPath miễn phí và nhận kế hoạch sức khỏe cá nhân hóa đầu tiên của bạn ngay hôm nay.
                </p>
                <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
                    <button style={{
                        background: "var(--hp-gradient)", border: "none",
                        borderRadius: "var(--hp-radius-pill)", padding: "14px 32px",
                        color: "var(--hp-text-dark)", fontWeight: 800, fontSize: "16px", cursor: "pointer",
                    }}>🍎 App Store</button>
                    <button style={{
                        background: "rgba(255,255,255,0.10)", border: "1.5px solid rgba(255,255,255,0.20)",
                        borderRadius: "var(--hp-radius-pill)", padding: "14px 32px",
                        color: "var(--hp-text-white)", fontWeight: 800, fontSize: "16px", cursor: "pointer",
                    }}>▶ Google Play</button>
                </div>
            </div>
        </div>
    )
}   