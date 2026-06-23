"use client";
// Pure-CSS phone mockup + floating stat cards — no external images needed
import Link from "next/link";
import { GooglePlayIcon, AppStoreIcon } from "@/components/icons";
import { APP_URL } from "@/lib/appUrl";

function PhoneMockup() {
  return (
    <div style={{ position: "relative", width: "280px", height: "580px", flexShrink: 0 }}>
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
          height: "580px",
          background: "#FFFFFF",
          borderRadius: "40px",
          border: "3px solid #1a1a1a",
          boxShadow: "0 40px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.3)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Status bar */}
        <div style={{
          background: "#fff",
          padding: "6px 20px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "10px",
          fontWeight: 600,
          color: "#1a1a1a",
          flexShrink: 0,
        }}>
          <span>23:22</span>
          <div style={{
            width: "80px", height: "22px",
            background: "#1a1a1a", borderRadius: "0 0 14px 14px",
          }} />
          <span style={{ display: "flex", gap: "2px", alignItems: "center" }}>
            <span>📶</span><span>🔋</span>
          </span>
        </div>

        {/* Scrollable content area */}
        <div style={{
          flex: 1,
          overflowY: "hidden",
          padding: "12px 16px 0",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          background: "#fff",
        }}>
          {/* App header — date + greeting */}
          <div style={{ padding: "4px 0 0" }}>
            <p style={{ color: "#888", fontSize: "10px", margin: "0 0 2px", fontWeight: 500 }}>Thứ Ba, 23 tháng 6</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <p style={{ color: "#1a1a1a", fontSize: "14px", fontWeight: 800, margin: 0 }}>
                Xin chào, User 👋
              </p>
              <span style={{ fontSize: "18px" }}>🌿</span>
            </div>
          </div>

          {/* Mood check card */}
          <div style={{
            background: "#1A5C17",
            borderRadius: "16px",
            padding: "14px",
            color: "#fff",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
              <span style={{ fontSize: "9px", fontWeight: 600, background: "rgba(255,255,255,0.2)", padding: "3px 8px", borderRadius: "10px" }}>✨ Điểm danh hàng ngày</span>
              <span style={{ fontSize: "9px", fontWeight: 700, background: "rgba(255,255,255,0.2)", padding: "3px 7px", borderRadius: "10px" }}>🔥 1</span>
            </div>
            <p style={{ fontSize: "13px", fontWeight: 700, margin: "0 0 10px", textAlign: "center" }}>Hôm nay bạn cảm thấy thế nào?</p>
            <div style={{ display: "flex", gap: "6px", justifyContent: "center" }}>
              {[
                { emoji: "😣", label: "Mệt" },
                { emoji: "😐", label: "Ổn" },
                { emoji: "😫", label: "Căng thẳng" },
              ].map((m) => (
                <div key={m.label} style={{
                  background: "rgba(0,0,0,0.15)",
                  borderRadius: "12px",
                  padding: "03px 12px",
                  textAlign: "center",
                  flex: 1,
                }}>
                  <div style={{ fontSize: "20px", marginBottom: "2px" }}>{m.emoji}</div>
                  <div style={{ fontSize: "9px", fontWeight: 600 }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Energy level */}
          <div>
            <p style={{ fontSize: "12px", fontWeight: 800, color: "#1a1a1a", margin: "4px 0 8px" }}>Mức năng lượng</p>
            <div style={{ display: "flex", gap: "6px" }}>
              {[
                { emoji: "😮‍💨", label: "Mệt" },
                { emoji: "😊", label: "Ổn" },
                { emoji: "💪", label: "Tràn đầy" },
              ].map((e) => (
                <div key={e.label} style={{
                  flex: 1,
                  border: "1.5px solid #eee",
                  borderRadius: "12px",
                  padding: "10px 4px",
                  textAlign: "center",
                  background: "#fff",
                }}>
                  <div style={{ fontSize: "22px", marginBottom: "3px" }}>{e.emoji}</div>
                  <div style={{ fontSize: "9px", fontWeight: 600, color: "#555" }}>{e.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestion card */}
          <div style={{
            background: "#f5f5f5",
            borderRadius: "14px",
            padding: "16px",
            textAlign: "center",
          }}>
            <div style={{ fontSize: "18px", marginBottom: "4px" }}>🌱</div>
            <p style={{ fontSize: "9px", color: "#888", margin: 0, lineHeight: 1.5 }}>Chọn tâm trạng và năng lượng để nhận gợi ý</p>
          </div>

          {/* Routine section */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "2px 0 8px" }}>
              <p style={{ fontSize: "12px", fontWeight: 800, color: "#1a1a1a", margin: 0 }}>Routine gợi ý thêm</p>
              <span style={{ fontSize: "9px", fontWeight: 700, color: "var(--hp-primary)" }}>Xem tất cả →</span>
            </div>
            <div style={{ display: "flex", gap: "6px", overflow: "hidden" }}>
              {[
                { emoji: "📚", title: "Nghe sơn tùng\nMTP", time: "5 phút" },
                { emoji: "🤸", title: "Xem anime", time: "5 phút" },
              ].map((r) => (
                <div key={r.title} style={{
                  flex: "0 0 100px",
                  border: "1.5px solid #eee",
                  borderRadius: "12px",
                  padding: "10px 8px",
                  background: "#fff",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                    <span style={{ fontSize: "22px" }}>{r.emoji}</span>
                    <span style={{
                      width: "18px", height: "18px", borderRadius: "50%",
                      border: "1.5px solid #ccc", display: "flex",
                      alignItems: "center", justifyContent: "center",
                      fontSize: "10px", color: "#aaa",
                    }}>+</span>
                  </div>
                  <p style={{ fontSize: "9px", fontWeight: 700, color: "#1a1a1a", margin: "0 0 2px", lineHeight: 1.3, whiteSpace: "pre-line" }}>{r.title}</p>
                  <p style={{ fontSize: "8px", color: "#999", margin: 0 }}>{r.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom navbar */}
        <div style={{
          background: "#fff",
          borderTop: "1px solid #eee",
          padding: "6px 10px 10px",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "flex-end",
          flexShrink: 0,
          position: "relative",
        }}>
          {[
            { label: "Trang chủ", active: true, icon: (color: string) => (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>
            )},
            { label: "Âm thanh", active: false, icon: (color: string) => (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3v5zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3v5z"/></svg>
            )},
            { label: "Bạn đồng hành", center: true, icon: (_color: string) => (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" stroke="none"><ellipse cx="12" cy="17" rx="4.5" ry="3.5"/><circle cx="6.5" cy="10.5" r="2"/><circle cx="10" cy="7" r="2"/><circle cx="14" cy="7" r="2"/><circle cx="17.5" cy="10.5" r="2"/></svg>
            )},
            { label: "Nhóm", active: false, icon: (color: string) => (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
            )},
            { label: "Cá nhân", active: false, icon: (color: string) => (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            )},
          ].map((tab) => (
            <div key={tab.label} style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              gap: "1px",
              ...(tab.center ? { marginTop: "-18px" } : {}),
            }}>
              {tab.center ? (
                <div style={{
                  width: "40px", height: "40px", borderRadius: "50%",
                  background: "#1F7C1D",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {tab.icon("#fff")}
                </div>
              ) : (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {tab.icon(tab.active ? "#1F7C1D" : "#aaa")}
                </div>
              )}
              <span style={{
                fontSize: "7px",
                fontWeight: tab.active ? 700 : 500,
                color: tab.active ? "#1F7C1D" : "#aaa",
              }}>{tab.label}</span>
              {tab.active && (
                <div style={{
                  width: "4px", height: "4px", borderRadius: "50%",
                  background: "#1F7C1D",
                }} />
              )}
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
        <p style={{ margin: 0, fontSize: "11px", color: "var(--hp-text-muted)", fontWeight: 600 }}>🧘 Tâm trạng</p>
        <p style={{ margin: "2px 0 0", fontSize: "20px", fontWeight: 800, color: "var(--hp-primary)" }}>Tốt 😊</p>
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
                href: APP_URL,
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
