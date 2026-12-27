# Hướng dẫn cài đặt & đưa **NhanWeb Studio** lên mạng

## 1. Cấu trúc thư mục
```text
nhanweb-studio/
├── index.html          # 01. Trang chủ
├── services.html       # 02. Dịch vụ (Doanh nghiệp, Landing Page, Cá nhân, Thiệp online)
├── projects.html       # 03. Dự án mẫu (có bộ lọc theo loại + modal chi tiết + link demo thật)
├── pricing.html        # 04. Bảng giá & so sánh gói + FAQ
├── about.html          # 05. Giới thiệu người thực hiện, kỹ năng & quy trình
├── contact.html        # 06. Liên hệ & form yêu cầu báo giá gửi dữ liệu thật
├── css/style.css       # Hệ thống giao diện responsive (điện thoại + máy tính)
├── js/
│   ├── config.js       # ⭐ File duy nhất để sửa Zalo, Email, địa chỉ & API nhận form
│   ├── data.js         # Danh sách 8 dự án mẫu
│   ├── main.js         # Menu di động, nút Zalo nổi, FAQ, hiệu ứng cuộn
│   ├── projects.js     # Bộ lọc danh mục + modal xem chi tiết
│   └── contact.js      # Kiểm tra form + gửi dữ liệu thật (Web3Forms/Formspree/Google Forms)
├── demos/              # 8 trang demo xem thử trực tiếp
│   ├── moc-cafe.html
│   ├── an-spa.html
│   ├── la-boutique.html
│   ├── personal-portfolio.html
│   ├── thiep-cuoi-xanh.html
│   ├── thiep-cuoi-vang.html
│   ├── thiep-cuoi-hong.html
│   └── thiep-tot-nghiep.html
├── robots.txt          # SEO cơ bản
└── sitemap.xml         # Sơ đồ trang cho Google (đổi domain khi có tên miền thật)
```

## 2. Đổi thông tin Zalo, SĐT, Email
Mở file `js/config.js` và chỉnh các dòng:
```js
phoneDisplay: "0799 661 531",
phoneRaw: "0799661531",
zaloUrl: "https://zalo.me/0799661531",
email: "nhanweb.studio@gmail.com",
location: "Đà Nẵng, Việt Nam (Nhận dự án toàn quốc)",
workingHours: "08:00 – 21:00 (Thứ 2 – Chủ Nhật)",
```
Toàn bộ header, footer, nút Zalo nổi, trang Giới thiệu và trang Liên hệ sẽ **tự động cập nhật**.

## 3. Kích hoạt **Form gửi dữ liệu thật** (MIỄN PHÍ)

Website hỗ trợ sẵn cả 3 dịch vụ miễn phí. Bạn chỉ cần chọn **1 cách**:

### Cách 1: Web3Forms (Khuyên dùng — mất 1 phút)
1. Truy cập https://web3forms.com/
2. Nhập email của bạn -> nhận `Access Key` miễn phí gửi về hộp thư.
3. Mở `js/config.js` và điền:
   ```js
   formProvider: "web3forms",
   web3formsKey: " dán-access-key-cua-ban-vao-day ",
   ```
4. Khi khách bấm **Gửi yêu cầu báo giá**, thông tin sẽ gửi **ngay về email** của bạn!

### Cách 2: Formspree
1. Tạo tài khoản miễn phí tại https://formspree.io/ -> **New Form**.
2. Copy Endpoint URL (dạng `https://formspree.io/f/xxxxxxxx`).
3. Mở `js/config.js` và điền:
   ```js
   formProvider: "formspree",
   formspreeEndpoint: "https://formspree.io/f/xxxxxxxx",
   ```

### Cách 3: FormSubmit.co (Không cần đăng ký tài khoản, chỉ cần email thật)
1. Mở `js/config.js` và điền:
   ```js
   formProvider: "formsubmit",
   formsubmitEmail: "email-that-cua-ban@gmail.com",
   ```
2. Đưa website lên mạng (hoặc mở qua HTTP server) rồi gửi thử 1 lần.
3. Mở hộp thư bấm **Activate Form** — từ đó mọi yêu cầu báo giá sẽ đổ thẳng về email của bạn!

### Cách 4: Google Forms (Không giới hạn lượt gửi, lưu thẳng vào Google Sheets)
1. Tạo 1 Google Form có các câu hỏi: Họ tên, SĐT/Zalo, Email, Dịch vụ, Gói, Ngân sách, Nội dung.
2. Bấm `⋮` -> **Lấy đường dẫn điền trước** -> điền chữ thử rồi bấm **Lấy đường dẫn** -> copy `actionUrl` (đổi `/viewform` thành `/formResponse`) và từng mã `entry.xxxxxxx`.
3. Điền vào mục `googleForm` trong `js/config.js`:
   ```js
   formProvider: "google-form",
   googleForm: {
     actionUrl: "https://docs.google.com/forms/d/e/XXXX/formResponse",
     entries: {
       name: "entry.111111111",
       phone: "entry.222222222",
       email: "entry.333333333",
       service: "entry.444444444",
       package: "entry.555555555",
       budget: "entry.666666666",
       message: "entry.777777777"
     }
   }
   ```

> **Lưu ý:** Khi chưa điền key/endpoint thật, form vẫn kiểm tra dữ liệu hợp lệ và hiển thị thông báo rõ ràng kèm nút **Sao chép & Gửi qua Zalo** và **Gửi qua Email** để không làm mất khách hàng!

## 4. Đưa website lên mạng miễn phí
- **Netlify Drop (nhanh nhất):** Vào https://app.netlify.com/drop và kéo cả thư mục `nhanweb-studio/` vào.
- **GitHub Pages:** Đẩy thư mục `nhanweb-studio/` lên repo GitHub -> **Settings → Pages → Branch `main`**.
- **Cloudflare Pages / Vercel:** Kết nối repo GitHub để tự động cập nhật mỗi lần sửa code.

Sau khi có link thật (hoặc tên miền riêng), nhớ cập nhật domain trong `robots.txt` và `sitemap.xml` để Google lập chỉ mục tốt hơn.
