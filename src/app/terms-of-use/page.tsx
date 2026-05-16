export default function TermsOfUse() {
  const sections = [
    {
      num: "01",
      title: "Chấp nhận Điều khoản",
      content: `Bằng cách tải xuống, cài đặt hoặc sử dụng ứng dụng HealthPath ("Ứng dụng"), bạn đồng ý bị ràng buộc bởi các Điều khoản Sử dụng này. Nếu bạn không đồng ý với bất kỳ phần nào của điều khoản, vui lòng không sử dụng Ứng dụng.

HealthPath có quyền cập nhật và thay đổi Điều khoản này bất kỳ lúc nào. Chúng tôi sẽ thông báo cho bạn qua email hoặc thông báo trong ứng dụng khi có thay đổi quan trọng. Việc tiếp tục sử dụng Ứng dụng sau khi thay đổi có hiệu lực đồng nghĩa với việc bạn chấp nhận điều khoản mới.`,
    },
    {
      num: "02",
      title: "Điều kiện sử dụng",
      content: `Để sử dụng HealthPath, bạn phải:
• Từ 13 tuổi trở lên (hoặc có sự đồng ý của phụ huynh/người giám hộ nếu dưới 18 tuổi)
• Cung cấp thông tin đăng ký chính xác và cập nhật
• Chịu trách nhiệm về mọi hoạt động xảy ra dưới tài khoản của bạn
• Không chia sẻ thông tin đăng nhập với người khác
• Không sử dụng Ứng dụng cho mục đích bất hợp pháp hoặc vi phạm quyền của người khác`,
    },
    {
      num: "03",
      title: "Mục đích sức khỏe & Tuyên bố miễn trách",
      content: `HealthPath là công cụ hỗ trợ theo dõi và cải thiện lối sống, KHÔNG phải là thiết bị y tế hoặc thay thế tư vấn y tế chuyên nghiệp.

Nội dung và thông tin trong Ứng dụng chỉ mang tính chất thông tin giáo dục và không nên được hiểu là lời khuyên y tế, chẩn đoán hoặc điều trị bệnh. Luôn tham khảo ý kiến bác sĩ hoặc chuyên gia sức khỏe có chuyên môn trước khi thực hiện bất kỳ thay đổi nào về chế độ ăn uống, tập luyện hoặc lối sống, đặc biệt nếu bạn có bất kỳ tình trạng bệnh lý nào.`,
    },
    {
      num: "04",
      title: "Tài khoản và Bảo mật",
      content: `Bạn chịu trách nhiệm duy trì tính bảo mật của mật khẩu và tài khoản. HealthPath không chịu trách nhiệm về bất kỳ tổn thất nào phát sinh từ việc tài khoản của bạn bị sử dụng trái phép.

Nếu phát hiện hoạt động đáng ngờ, vui lòng thay đổi mật khẩu ngay lập tức và thông báo cho chúng tôi qua support@healthpath.vn.`,
    },
    {
      num: "05",
      title: "Sở hữu trí tuệ",
      content: `Toàn bộ nội dung trong Ứng dụng, bao gồm nhưng không giới hạn ở: văn bản, hình ảnh, logo, biểu tượng, giao diện người dùng, mã nguồn và dữ liệu, là tài sản của HealthPath hoặc các đối tác cấp phép và được bảo vệ bởi luật sở hữu trí tuệ.

Bạn không được: sao chép, phân phối, sửa đổi, tạo tác phẩm phái sinh, trình bày công khai hoặc khai thác thương mại bất kỳ phần nào của Ứng dụng mà không có sự cho phép rõ ràng bằng văn bản từ HealthPath.`,
    },
    {
      num: "06",
      title: "Gói dịch vụ và Thanh toán",
      content: `HealthPath cung cấp cả gói miễn phí và gói trả phí (HealthPath Pro). Bằng cách đăng ký gói trả phí, bạn đồng ý trả phí theo chu kỳ được chọn (hàng tháng hoặc hàng năm).

Bạn có thể hủy đăng ký bất cứ lúc nào. Phí đã thanh toán sẽ không được hoàn lại ngoại trừ trường hợp quy định bởi luật pháp hoặc khi có lỗi từ phía HealthPath. Chúng tôi có quyền thay đổi giá dịch vụ với thông báo trước 30 ngày.`,
    },
    {
      num: "07",
      title: "Chấm dứt dịch vụ",
      content: `HealthPath có quyền đình chỉ hoặc chấm dứt tài khoản của bạn nếu bạn vi phạm Điều khoản này. Bạn cũng có thể xóa tài khoản bất kỳ lúc nào trong phần Cài đặt của ứng dụng.

Sau khi chấm dứt, dữ liệu cá nhân của bạn sẽ được xóa theo Chính sách Bảo mật của chúng tôi.`,
    },
    {
      num: "08",
      title: "Liên hệ",
      content: `Nếu bạn có câu hỏi về Điều khoản Sử dụng này, vui lòng liên hệ:

📧 Email: legal@healthpath.vn
📍 Địa chỉ: 123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh, Việt Nam
📞 Hotline: 1800 xxxx (Thứ 2–6, 8:00–18:00)`,
    },
  ];

  return (
    <main style={{ background: "var(--hp-bg-page)" }}>
      {/* Hero */}
      <section style={{ background: "var(--hp-gradient-hero)", padding: "152px 2rem 70px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "-100px", right: "-60px", width: "450px", height: "450px", background: "radial-gradient(circle, rgba(54,208,126,0.10) 0%, transparent 70%)", borderRadius: "50%" }} />
        </div>
        <div style={{ maxWidth: "720px", margin: "0 auto", position: "relative" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(54,208,126,0.15)", border: "1px solid rgba(54,208,126,0.3)",
            borderRadius: "var(--hp-radius-pill)", padding: "6px 18px",
            color: "var(--hp-primary)", fontSize: "13px", fontWeight: 700,
            marginBottom: "24px",
          }}>
            📋 ĐIỀU KHOẢN SỬ DỤNG
          </span>
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.2,
            color: "#fff", marginBottom: "18px",
          }}>
            Điều khoản Sử dụng HealthPath
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "16px", lineHeight: 1.7 }}>
            Cập nhật lần cuối: <strong style={{ color: "var(--hp-primary)" }}>01 Tháng 5, 2026</strong> · Phiên bản 3.1
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: "72px 2rem 100px", background: "var(--hp-bg-page)" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {/* Quick summary */}
          <div style={{
            background: "rgba(54,208,126,0.08)", border: "1.5px solid rgba(54,208,126,0.25)",
            borderRadius: "var(--hp-radius-lg)", padding: "28px 32px", marginBottom: "56px",
          }}>
            <h2 style={{ fontSize: "16px", fontWeight: 700, color: "var(--hp-primary)", marginBottom: "12px" }}>
              📌 Tóm tắt ngắn gọn
            </h2>
            <ul style={{ margin: 0, padding: "0 0 0 18px", color: "var(--hp-text-body)", fontSize: "15px", lineHeight: 2 }}>
              <li>HealthPath là công cụ hỗ trợ sức khỏe, không thay thế tư vấn y tế</li>
              <li>Dữ liệu của bạn được bảo mật và không bao giờ bán cho bên thứ ba</li>
              <li>Bạn có thể hủy đăng ký bất cứ lúc nào</li>
              <li>Bạn phải từ 13 tuổi trở lên để sử dụng</li>
            </ul>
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
            Bằng cách sử dụng HealthPath, bạn xác nhận rằng bạn đã đọc, hiểu và đồng ý với các Điều khoản Sử dụng này.
          </div>
        </div>
      </section>
    </main>
  );
}
