"use client";
// Pure-CSS phone mockup + floating stat cards — no external images needed
import Link from "next/link";
import { GooglePlayIcon, AppStoreIcon } from "@/components/icons";

function PhoneMockup() {
  return (
    <div style={{ position: "relative", width: "280px", height: "560px", flexShrink: 0 }}>
      {/* Glow behind phone */}
      <div
        style={{
          position: "absolute",
          inset: "-40px",
          background: "radial-gradient(ellipse at center, var(--hp-primary-glow) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(20px)",
        }}
      />

      {/* Phone frame */}
      <div
        className="hp-float"
        style={{
          position: "relative",
          width: "280px",
          height: "560px",
          background: "#131F18",
          borderRadius: "44px",
          border: "2px solid rgba(255,255,255,0.12)",
          boxShadow: "0 40px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
          overflow: "hidden",
          padding: "20px 16px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {/* Notch */}
        <div
          style={{
            width: "90px",
            height: "28px",
            background: "#0D0D0D",
            borderRadius: "0 0 18px 18px",
            margin: "-20px auto 0",
            flexShrink: 0,
          }}
        />

        {/* App header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 4px" }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px", margin: 0 }}>Xin chào 👋</p>
            <p style={{ color: "#FFFFFF", fontSize: "15px", fontWeight: 700, margin: 0 }}>Minh Tú</p>
          </div>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "var(--hp-gradient)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "14px",
              color: "#0A0A0A",
            }}
          >
            MT
          </div>
        </div>

        {/* Progress ring card */}
        <div
          style={{
            background: "rgba(54,208,126,0.12)",
            border: "1px solid rgba(54,208,126,0.25)",
            borderRadius: "var(--hp-radius-md)",
            padding: "16px",
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <svg width="56" height="56" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
            <circle
              cx="28" cy="28" r="22" fill="none"
              stroke="var(--hp-primary)" strokeWidth="5"
              strokeDasharray="138" strokeDashoffset="42"
              strokeLinecap="round"
              transform="rotate(-90 28 28)"
            />
            <text x="28" y="33" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">72%</text>
          </svg>
          <div>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "11px", margin: "0 0 2px" }}>Mục tiêu hôm nay</p>
            <p style={{ color: "#FFFFFF", fontSize: "16px", fontWeight: 800, margin: 0 }}>1,450 <span style={{ fontSize: "12px", fontWeight: 500 }}>kcal</span></p>
            <p style={{ color: "var(--hp-primary)", fontSize: "11px", margin: "2px 0 0" }}>Còn 400 kcal</p>
          </div>
        </div>

        {/* Stat row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
          {[
            { label: "Bước chân", value: "6,240", icon: "👟" },
            { label: "Nước uống", value: "1.8L", icon: "💧" },
            { label: "Giấc ngủ", value: "7.5h", icon: "😴" },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "var(--hp-radius-sm)",
                padding: "10px 6px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "18px" }}>{s.icon}</div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: "12px" }}>{s.value}</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "10px" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Meal log */}
        <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: "var(--hp-radius-md)", padding: "12px" }}>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px", margin: "0 0 8px", fontWeight: 600 }}>Bữa ăn gần nhất</p>
          {[
            { meal: "Phở gà", cal: "320 kcal", tag: "Sáng" },
            { meal: "Salad rau củ", cal: "180 kcal", tag: "Trưa" },
          ].map((m) => (
            <div key={m.meal} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <span style={{ color: "#fff", fontSize: "12px", fontWeight: 600 }}>{m.meal}</span>
              <span style={{ color: "var(--hp-primary)", fontSize: "11px", fontWeight: 700 }}>{m.cal}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating card 1 */}
      <div
        className="hp-float-slow"
        style={{
          position: "absolute",
          top: "60px",
          right: "-90px",
          background: "rgba(255,255,255,0.96)",
          borderRadius: "var(--hp-radius-md)",
          padding: "12px 16px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
          minWidth: "140px",
          animationDelay: "1s",
        }}
      >
        <p style={{ margin: 0, fontSize: "11px", color: "var(--hp-text-muted)", fontWeight: 600 }}>🔥 Calo đốt cháy</p>
        <p style={{ margin: "2px 0 0", fontSize: "20px", fontWeight: 800, color: "var(--hp-accent)" }}>524 kcal</p>
      </div>

      {/* Floating card 2 */}
      <div
        className="hp-float-slow"
        style={{
          position: "absolute",
          bottom: "100px",
          right: "-80px",
          background: "var(--hp-gradient)",
          borderRadius: "var(--hp-radius-md)",
          padding: "12px 16px",
          boxShadow: "var(--hp-shadow-green)",
          minWidth: "130px",
          animationDelay: "2s",
        }}
      >
        <p style={{ margin: 0, fontSize: "11px", color: "rgba(0,0,0,0.7)", fontWeight: 600 }}>⚡ Streak</p>
        <p style={{ margin: "2px 0 0", fontSize: "20px", fontWeight: 800, color: "#0A0A0A" }}>14 ngày 🎯</p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      style={{
        background: "var(--hp-gradient-hero)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "120px 2rem 80px",
        position: "relative",
        overflow: "hidden",
        maxWidth: "100vw",
      }}
    >
      {/* Background blobs */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-120px", right: "-120px", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(54,208,126,0.15) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "-80px", left: "-80px", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(230,254,116,0.10) 0%, transparent 70%)", borderRadius: "50%" }} />
      </div>

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "60px",
          flexWrap: "wrap",
        }}
      >
        {/* Left: Text */}
        <div style={{ flex: "1 1 440px", maxWidth: "580px" }} className="hp-fadeup">
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(54,208,126,0.15)",
              border: "1px solid rgba(54,208,126,0.3)",
              borderRadius: "var(--hp-radius-pill)",
              padding: "6px 16px",
              marginBottom: "28px",
            }}
          >
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--hp-primary)", display: "inline-block" }} />
            <span style={{ color: "var(--hp-primary)", fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px" }}>BẠN ĐÃ SẴN SÀNG?</span>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              color: "var(--hp-text-white)",
              marginBottom: "24px",
            }}
          >
            Hành trình sức khỏe{" "}
            <span
              style={{
                background: "var(--hp-gradient)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontStyle: "italic",
              }}
            >
              cá nhân hóa
            </span>{" "}
            với Gen AI
          </h1>

          <p
            style={{
              color: "rgba(255,255,255,0.70)",
              fontSize: "17px",
              lineHeight: 1.7,
              marginBottom: "40px",
              maxWidth: "480px",
            }}
          >
            HealthPath phân tích cơ thể bạn và xây dựng kế hoạch dinh dưỡng, luyện tập được cá nhân hóa hoàn toàn — giúp bạn đạt mục tiêu bền vững.
          </p>

          {/* App Store Buttons */}
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            {[
              // {
              //   icon: <AppStoreIcon size={26} style={{ color: "#fff" }} />,
              //   label: "App Store",
              //   sub: "Download on the",
              //   href: "#",
              // },
              {
                icon: <GooglePlayIcon size={26} />,
                label: "Google Play",
                sub: "Get it on",
                href: "https://play.google.com/store/apps/details?id=com.healthpath.app",
              },
            ].map((btn) => (
              <Link
                href={btn.href}
                key={btn.label}
                target={btn.href.startsWith("http") ? "_blank" : undefined}
                rel={btn.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  background: "rgba(255,255,255,0.08)",
                  border: "1.5px solid rgba(255,255,255,0.18)",
                  borderRadius: "var(--hp-radius-md)",
                  padding: "12px 22px",
                  cursor: "pointer",
                  transition: "background 0.2s, transform 0.2s",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.15)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {btn.icon}
                <div style={{ textAlign: "left" }}>
                  <div style={{ color: "rgba(255,255,255,0.60)", fontSize: "10px" }}>{btn.sub}</div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: "16px" }}>{btn.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right: Phone mockup */}
        <div style={{ flex: "0 0 auto", display: "flex", justifyContent: "center" }}>
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}
