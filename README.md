# NHANWEB STUDIO — Website Bán Dịch Vụ Thiết Kế Website (Giai đoạn 1)

Website giới thiệu dịch vụ thiết kế website dành cho **quán cà phê, spa, cửa hàng nhỏ, freelancer và các cặp đôi**, tối ưu để gửi đường link trực tiếp cho khách hàng xem mẫu, tham khảo bảng giá và gửi yêu cầu báo giá hoặc nhắn Zalo ngay.

## Công nghệ sử dụng (Giai đoạn 1 — chưa cần framework)
- **HTML5**: cấu trúc ngữ nghĩa rõ ràng, chuẩn SEO cơ bản.
- **CSS3**: chia thành 3 file dễ bảo trì (`style.css`, `components.css`, `responsive.css`).
- **JavaScript (ES6+)**: menu di động, bộ lọc dự án, modal chi tiết, FAQ và gửi form báo giá thật.
- **Giai đoạn 2 (mở rộng sau)**: Backend **PHP + MySQL** (đã có sẵn bản thiết kế database trong `backend-roadmap/schema.sql`).

## Cấu trúc thư mục
```text
nhanweb-studio/
│
├── index.html              # 01. Trang chủ (8 khu vực chuẩn chuyển đổi)
├── services.html           # 02. Dịch vụ thiết kế website
├── projects.html           # 03. Dự án mẫu + bộ lọc theo loại + xem demo thật
├── pricing.html            # 04. Bảng giá, bảng so sánh gói & FAQ
├── about.html              # 05. Giới thiệu người thực hiện, kỹ năng & quy trình
├── contact.html            # 06. Nhận đơn hàng / báo giá + Zalo + thông tin liên hệ
│
├── css/
│   ├── style.css           # Biến màu, reset, typography, layout & footer
│   ├── components.css      # Header, button, card, mockup, filter, pricing, form, modal, Zalo
│   └── responsive.css      # Toàn bộ quy tắc hiển thị điện thoại & máy tính bảng
│
├── js/
│   ├── config.js           # Cấu hình trung tâm (Zalo, Gmail, MB Bank, formProvider)
│   ├── data.js             # Danh sách 8 dự án mẫu
│   ├── main.js             # Menu di động, sticky header, FAQ, nút Zalo nổi
│   ├── projects.js         # Bộ lọc dự án & modal xem chi tiết
│   └── contact.js          # Validate 6 trường, tạo mã NW-XXXXXX & gửi dữ liệu thật
│
├── assets/
│   ├── images/             # Thư mục ảnh dự án / chân dung
│   ├── icons/              # favicon.svg & icon hệ thống
│   └── logo/               # nhanweb-logo.svg
│
├── demos/                  # 8 bản demo xem thử trực tiếp (Cafe, Spa, Boutique, Portfolio, 4 Thiệp online)
├── backend-roadmap/        # Thiết kế MySQL schema.sql & hướng dẫn nâng cấp PHP (Giai đoạn 2)
├── robots.txt              # SEO cơ bản
├── sitemap.xml             # Sơ đồ trang cho Google
├── HUONG_DAN_CAI_DAT.md    # Hướng dẫn cấu hình form miễn phí & deploy GitHub Pages / Netlify
└── README.md
```

## Chức năng chính
- **Responsive**: chạy mượt trên điện thoại, máy tính bảng và máy tính.
- **Menu điều hướng**: đồng bộ cả 6 trang, có drawer riêng trên màn hình nhỏ.
- **Portfolio & Bộ lọc dự án**: lọc theo loại website (*Doanh nghiệp, Landing Page, Cá nhân, Thiệp Online*) kèm nút **Xem thử** mở demo thật.
- **Bảng giá & CTA**: chọn gói tự động điền sẵn sang `contact.html`.
- **Form nhận đơn hàng gửi dữ liệu thật**: đủ 6 trường (*Họ và tên, SĐT, Email, Loại website, Ngân sách, Mô tả yêu cầu*), tự sinh mã `NW-XXXXXX`, đang kết nối **FormSubmit.co** về `lenguyengianhan@gmail.com` (hỗ trợ chuyển sang **Google Forms / Web3Forms / Formspree / PHP API** trong `js/config.js`).
- **Nút Zalo nổi**: liên hệ nhanh toàn trang.
- **SEO cơ bản**: `<title>`, `meta description`, Open Graph, JSON-LD, `favicon.svg`, `robots.txt`, `sitemap.xml`.

## Thông tin liên hệ cấu hình sẵn
- **Email:** `lenguyengianhan@gmail.com`
- **SĐT / Zalo:** `0799 661 531`
- **MB Bank:** `0799661531` — Chủ TK: **LÊ NGUYỄN GIA NHÂN**

*(Thay đổi 1 chỗ duy nhất tại `js/config.js` để cập nhật toàn bộ website.)*
