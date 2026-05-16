export default function PrivacyPolicy() {
  const sections = [
    {
      num: "01",
      title: "Thông tin chúng tôi thu thập",
      content: `Chúng tôi thu thập các loại thông tin sau để cung cấp và cải thiện dịch vụ:

Thông tin bạn cung cấp trực tiếp:
• Thông tin tài khoản: tên, email, mật khẩu, ngày sinh, giới tính
• Dữ liệu sức khỏe: chiều cao, cân nặng, mục tiêu sức khỏe, thói quen ăn uống, nhật ký tập luyện
• Thông tin thanh toán (được xử lý bảo mật bởi đối tác thanh toán)

Thông tin thu thập tự động:
• Dữ liệu sử dụng ứng dụng, thiết bị và số liệu phân tích
• Dữ liệu từ thiết bị đeo sức khỏe (nếu được kết nối)
• Thông tin vị trí (chỉ khi bạn cấp phép)`,
    },
    {
      num: "02",
      title: "Cách chúng tôi sử dụng thông tin",
      content: `Dữ liệu của bạn được sử dụng cho các mục đích sau:

• Cá nhân hóa kế hoạch sức khỏe và gợi ý AI phù hợp với bạn
• Cải thiện tính năng và trải nghiệm người dùng trong ứng dụng
• Gửi thông báo, nhắc nhở và nội dung sức khỏe có liên quan
• Phân tích xu hướng và hành vi (dưới dạng dữ liệu tổng hợp, ẩn danh)
• Tuân thủ nghĩa vụ pháp lý và bảo vệ quyền lợi hợp pháp của chúng tôi

Chúng tôi KHÔNG bán dữ liệu cá nhân của bạn cho bên thứ ba.`,
    },
    {
      num: "03",
      title: "Chia sẻ dữ liệu",
      content: `Chúng tôi chỉ chia sẻ dữ liệu của bạn trong các trường hợp hạn chế:

• Nhà cung cấp dịch vụ: Các đối tác giúp vận hành ứng dụng (đám mây, phân tích, thanh toán) — họ bị ràng buộc bởi thỏa thuận bảo mật nghiêm ngặt
• Yêu cầu pháp lý: Khi được yêu cầu bởi cơ quan có thẩm quyền theo quy định pháp luật
• Sự đồng ý của bạn: Khi bạn chủ động chia sẻ dữ liệu (ví dụ: chia sẻ tiến trình với chuyên gia dinh dưỡng)
• Chuyển nhượng kinh doanh: Trong trường hợp sáp nhập hoặc mua lại, với sự thông báo trước cho bạn`,
    },
    {
      num: "04",
      title: "Bảo mật dữ liệu",
      content: `Chúng tôi áp dụng các biện pháp bảo mật đa lớp để bảo vệ dữ liệu của bạn:

🔐 Mã hóa AES-256 cho dữ liệu lưu trữ
🔒 TLS/HTTPS cho mọi dữ liệu truyền tải
🛡️ Xác thực hai yếu tố (2FA) tùy chọn
🏢 Trung tâm dữ liệu đạt chuẩn ISO 27001
👁️ Kiểm tra bảo mật định kỳ bởi bên thứ ba độc lập

Mặc dù chúng tôi nỗ lực hết mức để bảo vệ thông tin của bạn, không có phương thức truyền tải qua internet hoặc lưu trữ điện tử nào an toàn tuyệt đối 100%.`,
    },
    {
      num: "05",
      title: "Quyền của bạn",
      content: `Bạn có các quyền sau đối với dữ liệu cá nhân của mình:

• Quyền truy cập: Yêu cầu bản sao dữ liệu cá nhân chúng tôi đang lưu trữ
• Quyền chỉnh sửa: Cập nhật hoặc sửa thông tin không chính xác
• Quyền xóa: Yêu cầu xóa dữ liệu ("Quyền được quên")
• Quyền từ chối: Từ chối một số loại xử lý dữ liệu nhất định
• Quyền di chuyển: Nhận dữ liệu của bạn ở định dạng có thể đọc được

Để thực hiện bất kỳ quyền nào ở trên, vui lòng liên hệ privacy@healthpath.vn hoặc truy cập Cài đặt > Quyền riêng tư trong ứng dụng.`,
    },
    {
      num: "06",
      title: "Cookie và Công nghệ theo dõi",
      content: `Ứng dụng và website của chúng tôi sử dụng cookie và công nghệ tương tự để:

• Duy trì phiên đăng nhập của bạn
• Ghi nhớ tùy chọn và cài đặt
• Phân tích cách người dùng tương tác với ứng dụng (dữ liệu ẩn danh)
• Cải thiện hiệu suất và tốc độ

Bạn có thể điều chỉnh cài đặt cookie trong trình duyệt hoặc trong ứng dụng. Tuy nhiên, một số cookie cần thiết cho hoạt động của ứng dụng và không thể tắt.`,
    },
    {
      num: "07",
      title: "Dữ liệu trẻ em",
      content: `HealthPath không dành cho trẻ em dưới 13 tuổi. Chúng tôi không cố tình thu thập thông tin cá nhân từ trẻ em dưới 13 tuổi.

Đối với người dùng từ 13–17 tuổi, cần có sự đồng ý của phụ huynh hoặc người giám hộ. Nếu bạn là phụ huynh và cho rằng con bạn đã cung cấp thông tin cho chúng tôi mà không có sự đồng ý của bạn, vui lòng liên hệ privacy@healthpath.vn để chúng tôi xóa thông tin đó.`,
    },
    {
      num: "08",
      title: "Thay đổi Chính sách",
      content: `Chúng tôi có thể cập nhật Chính sách Bảo mật này theo thời gian. Khi có thay đổi quan trọng, chúng tôi sẽ:

• Thông báo qua email đến địa chỉ đăng ký của bạn
• Hiển thị thông báo nổi bật trong ứng dụng
• Cập nhật ngày "Cập nhật lần cuối" ở đầu trang này

Chúng tôi khuyến khích bạn xem lại Chính sách này định kỳ. Việc tiếp tục sử dụng dịch vụ sau khi cập nhật đồng nghĩa với việc bạn chấp nhận chính sách mới.`,
    },
    {
      num: "09",
      title: "Liên hệ về Quyền riêng tư",
      content: `Nếu bạn có câu hỏi, lo ngại hoặc khiếu nại về Chính sách Bảo mật hoặc cách chúng tôi xử lý dữ liệu cá nhân của bạn, hãy liên hệ:

Bộ phận Bảo vệ Dữ liệu HealthPath
📧 Email: privacy@healthpath.vn
📍 Địa chỉ: 123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh, Việt Nam
📞 Hotline: 1800 xxxx

Chúng tôi cam kết phản hồi trong vòng 30 ngày làm việc kể từ khi nhận được yêu cầu.`,
    },
  ];

  const principles = [
    { emoji: "🔐", title: "Mã hóa đầu cuối", desc: "Dữ liệu được mã hóa AES-256" },
    { emoji: "🚫", title: "Không bán dữ liệu", desc: "Chúng tôi không bán thông tin bạn" },
    { emoji: "👁️", title: "Minh bạch", desc: "Bạn biết chính xác dữ liệu nào được dùng" },
    { emoji: "✋", title: "Kiểm soát của bạn", desc: "Xóa dữ liệu bất kỳ lúc nào" },
  ];

  return (
    <main style={{ background: "var(--hp-bg-page)" }}>
      {/* Hero */}
      <section style={{ background: "var(--hp-gradient-hero)", padding: "152px 2rem 70px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "-100px", right: "-60px", width: "450px", height: "450px", background: "radial-gradient(circle, rgba(54,208,126,0.10) 0%, transparent 70%)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", bottom: "-60px", left: "-40px", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(230,254,116,0.06) 0%, transparent 70%)", borderRadius: "50%" }} />
        </div>
        <div style={{ maxWidth: "720px", margin: "0 auto", position: "relative" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(54,208,126,0.15)", border: "1px solid rgba(54,208,126,0.3)",
            borderRadius: "var(--hp-radius-pill)", padding: "6px 18px",
            color: "var(--hp-primary)", fontSize: "13px", fontWeight: 700,
            marginBottom: "24px",
          }}>
            🔒 CHÍNH SÁCH BẢO MẬT
          </span>
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.2,
            color: "#fff", marginBottom: "18px",
          }}>
            Chính sách Bảo mật HealthPath
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "16px", lineHeight: 1.7, marginBottom: "0" }}>
            Cập nhật lần cuối: <strong style={{ color: "var(--hp-primary)" }}>01 Tháng 5, 2026</strong> · Phiên bản 2.4
          </p>
        </div>
      </section>

      {/* Privacy Principles */}
      <section style={{ background: "var(--hp-bg-dark)", padding: "48px 2rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px" }}>
          {principles.map((p) => (
            <div key={p.title} style={{ textAlign: "center" }}>
              <div style={{
                width: "56px", height: "56px", borderRadius: "50%",
                background: "rgba(54,208,126,0.15)", border: "1.5px solid rgba(54,208,126,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "24px", margin: "0 auto 14px",
              }}>{p.emoji}</div>
              <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "15px", marginBottom: "6px" }}>{p.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: "72px 2rem 100px", background: "var(--hp-bg-page)" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {/* Intro */}
          <div style={{
            background: "rgba(54,208,126,0.07)", border: "1.5px solid rgba(54,208,126,0.2)",
            borderRadius: "var(--hp-radius-lg)", padding: "28px 32px", marginBottom: "56px",
          }}>
            <p style={{ color: "var(--hp-text-body)", fontSize: "15px", lineHeight: 1.85, margin: 0 }}>
              Tại HealthPath, chúng tôi hiểu rằng dữ liệu sức khỏe của bạn là thông tin vô cùng nhạy cảm và riêng tư. Chính sách Bảo mật này giải thích rõ ràng cách chúng tôi thu thập, sử dụng, lưu trữ và bảo vệ thông tin của bạn. Sự tin tưởng của bạn là nền tảng của mọi điều chúng tôi làm.
            </p>
          </div>

          {/* Sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {sections.map((sec) => (
              <div key={sec.num} style={{ display: "flex", gap: "28px" }}>
                <div style={{
                  flexShrink: 0, width: "48px", height: "48px", borderRadius: "var(--hp-radius-md)",
                  background: "var(--hp-gradient)", display: "flex", alignItems: "center",
                  justifyContent: "center", fontWeight: 800, fontSize: "13px", color: "#0A0A0A",
                }}>
                  {sec.num}
                </div>
                <div>
                  <h2 style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "20px", fontWeight: 700, color: "var(--hp-text-dark)", marginBottom: "14px",
                  }}>
                    {sec.title}
                  </h2>
                  <div style={{
                    color: "var(--hp-text-muted)", fontSize: "15px", lineHeight: 1.85,
                    whiteSpace: "pre-line",
                  }}>
                    {sec.content}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: "64px", paddingTop: "32px",
            borderTop: "1px solid rgba(0,0,0,0.08)",
            color: "var(--hp-text-muted)", fontSize: "14px", textAlign: "center",
          }}>
            Sự tin tưởng của bạn là tài sản quý giá nhất của HealthPath. Chúng tôi cam kết luôn minh bạch về cách chúng tôi sử dụng dữ liệu của bạn.
          </div>
        </div>
      </section>
    </main>
  );
}
