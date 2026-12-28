/**
 * NhanWeb Studio — Cấu hình trung tâm
 * Chỉ cần sửa file này để cập nhật Zalo, email, địa chỉ và kết nối Form thật.
 */
window.STUDIO_CONFIG = {
  brandName: "NhanWeb Studio",
  ownerName: "Lê Nguyễn Gia Nhân",
  tagline: "Thiết kế website hiện đại cho quán cà phê, spa, cửa hàng & thiệp online.",

  // Thông tin liên hệ công khai của NHANWEB STUDIO
  // Lưu ý: Không hiển thị số tài khoản ngân hàng công khai trên website;
  // chỉ gửi riêng cho khách sau khi xác nhận đơn hàng.
  phoneDisplay: "0799 661 531",
  phoneRaw: "0799661531",
  zaloUrl: "https://zalo.me/0799661531",
  email: "lenguyengianhan@gmail.com",
  location: "Đà Nẵng, Việt Nam (Nhận dự án toàn quốc)",
  workingHours: "08:00 – 21:00 (Thứ 2 – Chủ Nhật)",

  /**
   * Cấu hình GỬI DỮ LIỆU THẬT cho form liên hệ (contact.html)
   * Đã cấu hình FormSubmit.co gửi về Gmail: lenguyengianhan@gmail.com
   * Lưu ý: Ở lần gửi thử đầu tiên sau khi đưa web lên mạng, mở hộp thư Gmail
   * bấm "Activate Form" một lần duy nhất để kích hoạt nhận đơn tự động!
   *
   * Bạn cũng có thể đổi sang: "web3forms", "formspree", hoặc "google-form".
   */
  formProvider: "formsubmit",
  web3formsKey: "",
  formspreeEndpoint: "",
  formsubmitEmail: "lenguyengianhan@gmail.com",
  phpApiEndpoint: "", // Giai đoạn 2: VD "/api/orders.php"
  googleForm: {
    actionUrl: "",
    entries: {
      name: "",
      phone: "",
      email: "",
      service: "",
      budget: "",
      message: "",
      orderCode: ""
    }
  }
};
