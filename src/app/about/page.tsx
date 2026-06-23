"use client";

import { GooglePlayIcon } from "@/components/icons";
import { APP_URL } from "@/lib/appUrl";
import type { Metadata } from "next";
import Link from "next/link";

const TEAM = [
  { name: "Nguyễn Minh Khoa", role: "CEO & Co-founder", emoji: "👨‍💼", desc: "10+ năm kinh nghiệm trong lĩnh vực công nghệ sức khỏe và AI." },
  { name: "Trần Thị Thu Hà", role: "CTO & Co-founder", emoji: "👩‍💻", desc: "Chuyên gia ML/AI với nền tảng từ các tập đoàn công nghệ hàng đầu." },
  { name: "Lê Anh Dũng", role: "Head of Product", emoji: "🎨", desc: "Thiết kế sản phẩm lấy người dùng làm trung tâm với 8 năm kinh nghiệm." },
  { name: "Phạm Lan Anh", role: "Head of Nutrition", emoji: "🥗", desc: "Chuyên gia dinh dưỡng lâm sàng với 12 năm nghiên cứu và tư vấn." },
];

const MILESTONES = [
  { year: "2022", title: "Khởi đầu", desc: "HealthPath ra đời từ ý tưởng đơn giản: mỗi người xứng đáng có một kế hoạch sức khỏe riêng." },
  { year: "2023", title: "Ra mắt Beta", desc: "10,000 người dùng đầu tiên trải nghiệm và cho phản hồi quý giá trong suốt 6 tháng Beta." },
  { year: "2024", title: "Tăng trưởng", desc: "Đạt mốc 100,000 người dùng, ra mắt tính năng AI Coach và nhận Series A." },
  { year: "2025", title: "Mở rộng", desc: "Vươn ra thị trường Đông Nam Á với 500,000 người dùng tại 5 quốc gia." },
  { year: "2026", title: "Hôm nay", desc: "Hơn 50,000 người Việt đang sống khỏe hơn mỗi ngày cùng HealthPath." },
];

const VALUES = [
  { emoji: "🎯", title: "Cá nhân hóa", desc: "Không có giải pháp sức khỏe nào phù hợp cho tất cả. Chúng tôi tin vào sức mạnh của dữ liệu để tạo ra hành trình riêng biệt." },
  { emoji: "🔬", title: "Khoa học", desc: "Mọi tính năng đều được xây dựng dựa trên bằng chứng khoa học và kiểm chứng bởi các chuyên gia hàng đầu." },
  { emoji: "❤️", title: "Tận tâm", desc: "Chúng tôi đặt sức khỏe và hạnh phúc của người dùng lên trên tất cả — đó là lý do chúng tôi làm việc mỗi ngày." },
  { emoji: "🌱", title: "Bền vững", desc: "Không áp lực nhất thời mà hướng đến thay đổi lâu dài, bền vững trong lối sống của từng người." },
];

export default function About() {
  return (
    <main style={{ background: "var(--hp-bg-page)" }}>
      {/* Hero */}
      <section
        style={{
          background: "var(--hp-gradient-hero)",
          padding: "212px 2rem 100px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "-100px", left: "50%", transform: "translateX(-50%)", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(54,208,126,0.12) 0%, transparent 70%)", borderRadius: "50%" }} />
        </div>
        <div style={{ position: "relative", maxWidth: "700px", margin: "0 auto" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(54,208,126,0.15)", border: "1px solid rgba(54,208,126,0.3)",
            borderRadius: "var(--hp-radius-pill)", padding: "6px 18px",
            color: "var(--hp-primary)", fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px",
            marginBottom: "28px",
          }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--hp-primary)", display: "inline-block" }} />
            VỀ CHÚNG TÔI
          </span>
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
            fontWeight: 800, lineHeight: 1.15,
            color: "var(--hp-text-white)", marginBottom: "22px",
          }}>
            Sứ mệnh của{" "}
            <span style={{
              background: "var(--hp-gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontStyle: "italic",
            }}>
              HealthPath
            </span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "18px", lineHeight: 1.75, maxWidth: "560px", margin: "0 auto" }}>
            Chúng tôi tin rằng mỗi người xứng đáng được sống khỏe mạnh theo cách của riêng mình — và công nghệ AI là chìa khóa để biến điều đó thành hiện thực.
          </p>
        </div>
      </section>

      {/* Stats */}
      {/* <section style={{ background: "var(--hp-bg-dark)", padding: "60px 2rem" }}>
        <div style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "32px",
          textAlign: "center",
        }}>
          {[
            { value: "50,000+", label: "Người dùng tích cực" },
            { value: "500,000+", label: "Món ăn trong CSDL" },
            { value: "4.9★", label: "Đánh giá trên App Store" },
            { value: "5 quốc gia", label: "Phủ sóng tại Đông Nam Á" },
          ].map((s) => (
            <div key={s.label}>
              <div style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800,
                background: "var(--hp-gradient)", WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent", marginBottom: "8px",
              }}>{s.value}</div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px", fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section> */}

      {/* Mission */}
      <section style={{ padding: "96px 2rem", background: "var(--hp-bg-light)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 800,
            color: "var(--hp-text-dark)", marginBottom: "20px",
          }}>Chúng tôi là ai?</h2>
          <p style={{ color: "var(--hp-text-muted)", fontSize: "17px", lineHeight: 1.85, marginBottom: "24px" }}>
            HealthPath được thành lập năm 2022 bởi nhóm kỹ sư và chuyên gia sức khỏe với niềm đam mê chung: sử dụng trí tuệ nhân tạo để cá nhân hóa hành trình sức khỏe cho từng người Việt Nam.
          </p>
          <p style={{ color: "var(--hp-text-muted)", fontSize: "17px", lineHeight: 1.85 }}>
            Khác với các ứng dụng đếm calo thông thường, HealthPath học hỏi từ dữ liệu của bạn — thói quen ăn uống, thể chất, giấc ngủ — để xây dựng kế hoạch không ngừng tiến hóa theo bạn.
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: "96px 2rem", background: "var(--hp-bg-page)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800,
              color: "var(--hp-text-dark)", marginBottom: "14px",
            }}>Giá trị cốt lõi</h2>
            <p style={{ color: "var(--hp-text-muted)", fontSize: "16px" }}>
              Những nguyên tắc dẫn đường cho mọi quyết định của chúng tôi
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "28px" }}>
            {VALUES.map((v) => (
              <div
                key={v.title}
                style={{
                  background: "var(--hp-bg-card)", borderRadius: "var(--hp-radius-lg)",
                  padding: "36px 28px", border: "1.5px solid transparent",
                  transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--hp-primary)";
                  e.currentTarget.style.boxShadow = "var(--hp-shadow-green)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "transparent";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontSize: "40px", marginBottom: "18px" }}>{v.emoji}</div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--hp-text-dark)", marginBottom: "12px" }}>{v.title}</h3>
                <p style={{ color: "var(--hp-text-muted)", fontSize: "15px", lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      {/* <section style={{ padding: "96px 2rem", background: "var(--hp-bg-dark)" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800,
              color: "var(--hp-text-white)", marginBottom: "14px",
            }}>Hành trình của chúng tôi</h2>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{
              position: "absolute", left: "50%", top: 0, bottom: 0,
              width: "2px", background: "rgba(54,208,126,0.25)", transform: "translateX(-50%)",
            }} />
            {MILESTONES.map((m, i) => (
              <div key={m.year} style={{
                display: "flex", justifyContent: i % 2 === 0 ? "flex-end" : "flex-start",
                paddingLeft: i % 2 !== 0 ? "calc(50% + 36px)" : 0,
                paddingRight: i % 2 === 0 ? "calc(50% + 36px)" : 0,
                marginBottom: "48px", position: "relative",
              }}>
                //{ Dot }
                <div style={{
                  position: "absolute", left: "50%", top: "20px",
                  width: "14px", height: "14px", borderRadius: "50%",
                  background: "var(--hp-primary)", transform: "translateX(-50%)",
                  boxShadow: "0 0 0 4px rgba(54,208,126,0.2)",
                }} />
                <div style={{
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "var(--hp-radius-md)", padding: "22px 24px", maxWidth: "300px",
                }}>
                  <span style={{
                    display: "inline-block",
                    background: "var(--hp-gradient)", borderRadius: "var(--hp-radius-pill)",
                    padding: "3px 12px", fontSize: "12px", fontWeight: 800, color: "#0A0A0A",
                    marginBottom: "10px",
                  }}>{m.year}</span>
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "16px", marginBottom: "8px" }}>{m.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px", lineHeight: 1.65 }}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Team */}
      <section style={{ padding: "96px 2rem", background: "var(--hp-bg-light)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {/* <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800,
              color: "var(--hp-text-dark)", marginBottom: "14px",
            }}>Đội ngũ sáng lập</h2>
            <p style={{ color: "var(--hp-text-muted)", fontSize: "16px" }}>
              Những con người tâm huyết đứng sau HealthPath
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "28px" }}>
            {TEAM.map((t) => (
              <div key={t.name} style={{
                background: "#fff", borderRadius: "var(--hp-radius-lg)", padding: "36px 24px",
                textAlign: "center", boxShadow: "var(--hp-shadow-sm)",
                transition: "box-shadow 0.25s, transform 0.25s",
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
                <div style={{
                  width: "72px", height: "72px", borderRadius: "50%",
                  background: "var(--hp-gradient)", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  fontSize: "32px", margin: "0 auto 18px",
                }}>{t.emoji}</div>
                <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--hp-text-dark)", marginBottom: "4px" }}>{t.name}</h3>
                <p style={{ color: "var(--hp-primary)", fontSize: "13px", fontWeight: 600, marginBottom: "14px" }}>{t.role}</p>
                <p style={{ color: "var(--hp-text-muted)", fontSize: "14px", lineHeight: 1.65 }}>{t.desc}</p>
              </div>
            ))}
          </div> */}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: "var(--hp-gradient-hero)", padding: "80px 2rem", textAlign: "center",
        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column",
      }}>
        <h2 style={{
          fontFamily: "var(--font-heading)",
          fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 800,
          color: "#fff", marginBottom: "16px",
        }}>Bắt đầu hành trình của bạn ngay hôm nay</h2>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "17px", marginBottom: "36px" }}>
          Miễn phí · Không cần thẻ tín dụng · Cá nhân hóa ngay lập tức
        </p>
        <button style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          background: "var(--hp-gradient)", border: "none", borderRadius: "var(--hp-radius-pill)",
          padding: "16px 42px", fontSize: "16px", fontWeight: 700,
          color: "var(--hp-text-dark)", cursor: "pointer",
          boxShadow: "var(--hp-shadow-green)", transition: "transform 0.2s",
        }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
        >
          <Link href={APP_URL} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", color: "inherit", textDecoration: "none" }}>
            <GooglePlayIcon size={24} />
            <span >Tải ứng dụng →</span>
          </Link>
        </button>
      </section>
    </main>
  );
}