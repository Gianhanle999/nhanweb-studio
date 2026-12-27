# Lộ trình nâng cấp Backend PHP + MySQL (Giai đoạn 2)

Hiện tại (**Giai đoạn 1**), form báo giá ở `contact.html` đã hỗ trợ gửi dữ liệu thật miễn phí qua:
- **FormSubmit.co** (đang bật sẵn gửi thẳng về `lenguyengianhan@gmail.com`)
- **Google Forms** (lưu trực tiếp vào Google Sheets, không giới hạn lượt gửi)
- **Web3Forms** / **Formspree**

Khi chuyển sang **Giai đoạn 2** (backend PHP + MySQL + trang quản trị đơn hàng):
1. Import file `schema.sql` vào MySQL để tạo bảng `orders` khớp 100% với 6 trường trên form.
2. Tạo endpoint `api/orders.php` nhận dữ liệu JSON (`POST`):
   - `order_code`
   - `full_name`
   - `phone`
   - `email`
   - `website_type`
   - `budget`
   - `requirements`
   và trả về `{ "success": true, "order_code": "NW-..." }` (dùng **PDO prepared statements** để chống SQL Injection).
3. Mở `js/config.js` và đổi **2 dòng** duy nhất:
   ```js
   formProvider: "php-api",
   phpApiEndpoint: "/api/orders.php",
   ```
4. Xây dựng trang quản trị (`admin/orders.php`) có đăng nhập để lọc theo trạng thái (`moi`, `da_tu_van`, `da_bao_gia`, `chot_don`, `huy`) và ghi chú chăm sóc khách hàng.
