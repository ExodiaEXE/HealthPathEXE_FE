"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "HealthPath có miễn phí không?",
    a: "Có! HealthPath cung cấp gói miễn phí với các tính năng cơ bản. Bạn có thể nâng cấp lên HealthPath Pro để trải nghiệm đầy đủ AI Coach và phân tích nâng cao.",
  },
  {
    q: "Ứng dụng có hoạt động offline không?",
    a: "Một số tính năng cơ bản hoạt động offline như xem lịch sử và nhật ký. Tuy nhiên, AI Coach và đồng bộ dữ liệu cần kết nối internet.",
  },
  {
    q: "Dữ liệu sức khỏe của tôi có được bảo mật không?",
    a: "Chúng tôi sử dụng mã hóa AES-256 và tuân thủ GDPR/PDPV. Dữ liệu của bạn thuộc về bạn và không bao giờ được bán cho bên thứ ba.",
  },
  {
    q: "Tôi có thể hủy đăng ký bất cứ lúc nào không?",
    a: "Có, bạn có thể hủy đăng ký bất kỳ lúc nào mà không mất phí. Tài khoản vẫn hoạt động đến hết chu kỳ thanh toán hiện tại.",
  },
  {
    q: "HealthPath có kết nối với thiết bị đeo tay không?",
    a: "Hiện tại HealthPath chưa có chức năng kết nối với thiết bị đeo tay. Tính năng này sẽ sớm có trong các bản cập nhật tới.",
  },
  {
    q: "Tôi có thể dùng HealthPath nếu có bệnh mãn tính không?",
    a: "HealthPath được thiết kế để hỗ trợ lối sống lành mạnh, không phải thay thế tư vấn y tế. Nếu có bệnh mãn tính, hãy tham khảo bác sĩ trước khi áp dụng kế hoạch.",
  },
];

const CONTACT_OPTIONS = [
  // {
  //   emoji: "💬",
  //   title: "Chat trực tiếp",
  //   desc: "Phản hồi trong vòng 5 phút",
  //   action: "Bắt đầu chat",
  //   accent: "var(--hp-primary)",
  //   available: "Thứ 2–6 · 8:00–22:00",
  // },
  {
    emoji: "📧",
    title: "Email",
    desc: "conduongsuckhoe2026@gmail.com",
    action: "Gửi email",
    accent: "var(--hp-accent)",
    available: "Phản hồi trong 24 giờ",
  },
  // {
  //   emoji: "📞",
  //   title: "Hotline",
  //   desc: "1800 xxxx (miễn phí)",
  //   action: "Gọi ngay",
  //   accent: "#8B5CF6",
  //   available: "Thứ 2–6 · 8:00–18:00",
  // },
];

export default function Support() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main style={{ background: "var(--hp-bg-page)" }}>
      {/* Hero */}
      <section style={{ background: "var(--hp-gradient-hero)", padding: "152px 2rem 70px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "-80px", left: "50%", transform: "translateX(-50%)", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(54,208,126,0.10) 0%, transparent 70%)", borderRadius: "50%" }} />
        </div>
        <div style={{ maxWidth: "640px", margin: "0 auto", position: "relative" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(54,208,126,0.15)", border: "1px solid rgba(54,208,126,0.3)",
            borderRadius: "var(--hp-radius-pill)", padding: "6px 18px",
            color: "var(--hp-primary)", fontSize: "13px", fontWeight: 700, marginBottom: "24px",
          }}>
            🛟 HỖ TRỢ KHÁCH HÀNG
          </span>
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4.5vw, 3.4rem)", fontWeight: 800, lineHeight: 1.18,
            color: "#fff", marginBottom: "18px",
          }}>
            Chúng tôi luôn{" "}
            <span style={{ background: "var(--hp-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontStyle: "italic" }}>
              ở đây
            </span>{" "}
            cho bạn
          </h1>
          <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "17px", lineHeight: 1.7 }}>
            Bất kỳ câu hỏi nào về ứng dụng, tài khoản hay sức khỏe — đội ngũ HealthPath luôn sẵn sàng hỗ trợ bạn.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section style={{ padding: "64px 2rem", background: "var(--hp-bg-light)" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
          {CONTACT_OPTIONS.map((opt) => (
            <div
              key={opt.title}
              style={{
                background: "#fff", borderRadius: "var(--hp-radius-lg)",
                padding: "36px 28px", textAlign: "center",
                boxShadow: "var(--hp-shadow-sm)",
                border: "1.5px solid transparent",
                transition: "all 0.25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = opt.accent;
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "var(--hp-shadow-md)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "var(--hp-shadow-sm)";
              }}
            >
              <div style={{
                width: "64px", height: "64px", borderRadius: "50%",
                background: `${opt.accent}15`, border: `2px solid ${opt.accent}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "28px", margin: "0 auto 18px",
              }}>
                {opt.emoji}
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--hp-text-dark)", marginBottom: "6px" }}>{opt.title}</h3>
              <p style={{ color: opt.accent, fontSize: "14px", fontWeight: 600, marginBottom: "6px" }}>{opt.desc}</p>
              <p style={{ color: "var(--hp-text-muted)", fontSize: "12px", marginBottom: "20px" }}>{opt.available}</p>
              <button style={{
                background: opt.accent, border: "none", borderRadius: "var(--hp-radius-pill)",
                padding: "10px 24px", fontSize: "13px", fontWeight: 700,
                color: "#fff", cursor: "pointer", transition: "opacity 0.2s",
              }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = "0.85"}
                onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
              >
                {opt.action}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "80px 2rem", background: "var(--hp-bg-page)" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "var(--hp-text-dark)", marginBottom: "12px" }}>
              Câu hỏi thường gặp
            </h2>
            <p style={{ color: "var(--hp-text-muted)", fontSize: "16px" }}>Tìm câu trả lời nhanh cho các thắc mắc phổ biến nhất</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {FAQS.map((faq, i) => (
              <div
                key={i}
                style={{
                  background: "#fff", borderRadius: "var(--hp-radius-md)",
                  border: `1.5px solid ${openFaq === i ? "var(--hp-primary)" : "rgba(0,0,0,0.08)"}`,
                  overflow: "hidden", transition: "border-color 0.25s",
                  boxShadow: openFaq === i ? "var(--hp-shadow-green)" : "none",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: "100%", padding: "20px 24px", display: "flex",
                    justifyContent: "space-between", alignItems: "center",
                    background: "none", border: "none", cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span style={{ fontSize: "15px", fontWeight: 600, color: "var(--hp-text-dark)", paddingRight: "16px" }}>{faq.q}</span>
                  <span style={{
                    width: "28px", height: "28px", borderRadius: "50%",
                    background: openFaq === i ? "var(--hp-primary)" : "var(--hp-bg-card)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "16px", fontWeight: 700, flexShrink: 0,
                    color: openFaq === i ? "#fff" : "var(--hp-text-muted)",
                    transition: "all 0.25s", transform: openFaq === i ? "rotate(180deg)" : "none",
                  }}>
                    ↓
                  </span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: "0 24px 20px" }}>
                    <p style={{ color: "var(--hp-text-muted)", fontSize: "15px", lineHeight: 1.75 }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section style={{ padding: "80px 2rem", background: "var(--hp-bg-light)" }}>
        <div style={{ maxWidth: "620px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)", fontWeight: 800, color: "var(--hp-text-dark)", marginBottom: "12px" }}>
              Gửi yêu cầu hỗ trợ
            </h2>
            <p style={{ color: "var(--hp-text-muted)", fontSize: "16px" }}>Không tìm thấy câu trả lời? Để lại tin nhắn và chúng tôi sẽ phản hồi trong 24 giờ.</p>
          </div>

          {submitted ? (
            <div style={{
              background: "rgba(54,208,126,0.1)", border: "1.5px solid var(--hp-primary)",
              borderRadius: "var(--hp-radius-lg)", padding: "48px", textAlign: "center",
            }}>
              <div style={{ fontSize: "56px", marginBottom: "18px" }}>✅</div>
              <h3 style={{ fontWeight: 700, color: "var(--hp-text-dark)", fontSize: "20px", marginBottom: "10px" }}>Đã nhận yêu cầu!</h3>
              <p style={{ color: "var(--hp-text-muted)", fontSize: "15px" }}>Chúng tôi sẽ phản hồi email của bạn trong vòng 24 giờ làm việc.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {[
                { key: "name", label: "Họ và tên", type: "text", placeholder: "Nguyễn Văn A" },
                { key: "email", label: "Email", type: "email", placeholder: "example@email.com" },
                { key: "subject", label: "Chủ đề", type: "text", placeholder: "Vấn đề bạn cần hỗ trợ" },
              ].map((field) => (
                <div key={field.key}>
                  <label style={{ display: "block", fontSize: "14px", fontWeight: 600, color: "var(--hp-text-dark)", marginBottom: "8px" }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    required
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    style={{
                      width: "100%", padding: "13px 18px",
                      borderRadius: "var(--hp-radius-md)", border: "1.5px solid rgba(0,0,0,0.12)",
                      fontSize: "15px", outline: "none", background: "#fff",
                      boxSizing: "border-box", color: "var(--hp-text-dark)",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => e.currentTarget.style.borderColor = "var(--hp-primary)"}
                    onBlur={(e) => e.currentTarget.style.borderColor = "rgba(0,0,0,0.12)"}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 600, color: "var(--hp-text-dark)", marginBottom: "8px" }}>
                  Nội dung tin nhắn
                </label>
                <textarea
                  placeholder="Mô tả chi tiết vấn đề bạn gặp phải..."
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{
                    width: "100%", padding: "13px 18px",
                    borderRadius: "var(--hp-radius-md)", border: "1.5px solid rgba(0,0,0,0.12)",
                    fontSize: "15px", outline: "none", background: "#fff",
                    boxSizing: "border-box", color: "var(--hp-text-dark)",
                    resize: "vertical" as const, fontFamily: "inherit",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = "var(--hp-primary)"}
                  onBlur={(e) => e.currentTarget.style.borderColor = "rgba(0,0,0,0.12)"}
                />
              </div>
              <button type="submit" style={{
                background: "var(--hp-gradient)", border: "none", borderRadius: "var(--hp-radius-pill)",
                padding: "15px", fontSize: "15px", fontWeight: 700, color: "var(--hp-text-dark)",
                cursor: "pointer", boxShadow: "var(--hp-shadow-green)",
                transition: "transform 0.2s",
              }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                Gửi yêu cầu hỗ trợ →
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}