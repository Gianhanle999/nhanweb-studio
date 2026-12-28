/**
 * NhanWeb Studio — Dữ liệu danh mục dự án mẫu
 */
window.STUDIO_PROJECTS = [
  {
    id: "moc-cafe",
    title: "Mộc Roastery & Café",
    category: "doanh-nghiep",
    categoryLabel: "Website Doanh nghiệp",
    thumbClass: "thumb-cafe",
    domain: "nhanweb-studio.3120224105.workers.dev/demos/moc-cafe",
    demoUrl: "demos/moc-cafe.html",
    priceEstimate: "Từ 2.500.000đ",
    timeline: "5 – 7 ngày",
    shortDesc: "Website mẫu quán cà phê với menu phân nhóm, không gian quán và phiếu đặt bàn minh họa (lưu cục bộ).",
    fullDesc: "Thiết kế ấm áp, tôn lên hương vị cà phê thủ công và không gian quán. Demo hiển thị menu, giá đồ uống và luồng tạo phiếu đặt bàn cục bộ; chưa gửi dữ liệu đến quán. Kết nối nhận đặt bàn thật theo yêu cầu.",
    tags: ["Menu số", "Responsive", "SEO địa phương"],
    features: [
      "Hero kể chuyện thương hiệu kèm nút Xem Menu & Đặt bàn",
      "Thực đơn lọc nhanh theo nhóm: Cà phê, Trà trái cây, Bánh ngọt",
      "Khối giới thiệu không gian, giờ mở cửa & chỉ đường",
      "Phiếu đặt bàn lưu cục bộ; liên hệ NhanWeb Studio qua Zalo"
    ],
    tech: "HTML5, CSS3, JavaScript, Responsive Mobile-first",
    previewHtml: `
      <div style="background:#231812;color:#FAF4EC;padding:14px;height:100%;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;font-size:9px;opacity:.8;"><b>MỘC ROASTERY</b><span>Menu · Đặt bàn</span></div>
        <div>
          <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:18px;line-height:1.15;color:#FFEBD2;">Hương rang thủ công<br>mỗi sáng Đà Nẵng</div>
          <div style="margin-top:8px;display:inline-block;padding:4px 10px;border-radius:999px;background:#D8A46C;color:#1D140E;font-size:9px;font-weight:700;">Xem thực đơn →</div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
          <div style="background:rgba(255,255,255,.09);border-radius:6px;padding:6px;font-size:8.5px;"><b>Cà phê muối</b><div style="color:#E3B57E;">35k</div></div>
          <div style="background:rgba(255,255,255,.09);border-radius:6px;padding:6px;font-size:8.5px;"><b>Cold Brew</b><div style="color:#E3B57E;">45k</div></div>
          <div style="background:rgba(255,255,255,.09);border-radius:6px;padding:6px;font-size:8.5px;"><b>Matcha Latte</b><div style="color:#E3B57E;">48k</div></div>
        </div>
      </div>`
  },
  {
    id: "an-spa",
    title: "An Yên Wellness Spa",
    category: "doanh-nghiep",
    categoryLabel: "Website Doanh nghiệp",
    thumbClass: "thumb-spa",
    domain: "nhanweb-studio.3120224105.workers.dev/demos/an-spa",
    demoUrl: "demos/an-spa.html",
    priceEstimate: "Từ 2.500.000đ",
    timeline: "5 – 8 ngày",
    shortDesc: "Website mẫu spa với bảng giá liệu trình, phiếu đặt lịch minh họa (lưu cục bộ) và nút tư vấn Zalo.",
    fullDesc: "Tông màu xanh sage & kem thư thái giúp khách hàng cảm nhận sự chuyên nghiệp ngay khi mở trang. Cấu trúc từ bảng giá đến phiếu hẹn minh họa lưu cục bộ; chưa kết nối hệ thống quản lý lịch thật.",
    tags: ["Đặt lịch", "Bảng liệu trình", "Zalo CTA"],
    features: [
      "Bảng giá liệu trình chăm sóc da & massage cổ vai gáy rõ ràng",
      "Phiếu minh họa chọn ngày/giờ & dịch vụ, lưu trên trình duyệt",
      "Khối đánh giá khách hàng sử dụng dữ liệu minh họa",
      "Liên kết Zalo tư vấn thiết kế website"
    ],
    tech: "HTML5, CSS3, JavaScript, Form Booking",
    previewHtml: `
      <div style="background:#F7FAF8;color:#1D382F;padding:14px;height:100%;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;font-size:9px;color:#4B6E62;"><b>AN YÊN SPA</b><span>Liệu trình · Đặt lịch</span></div>
        <div>
          <div style="font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:#0F5C4D;font-weight:700;">Chăm sóc toàn diện</div>
          <div style="font-family:'Playfair Display',serif;font-size:17px;line-height:1.2;margin-top:4px;">Khoảnh khắc dịu êm<br>cho làn da &amp; tâm trí</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <div style="background:#E6F0EB;border-radius:8px;padding:7px;font-size:8.5px;"><b>Gội đầu dưỡng sinh</b><div style="color:#0F5C4D;font-weight:700;">290.000đ</div></div>
          <div style="background:#0F5C4D;color:#fff;border-radius:8px;padding:7px;font-size:8.5px;display:flex;align-items:center;justify-content:center;font-weight:700;">Đặt lịch ngay</div>
        </div>
      </div>`
  },
  {
    id: "la-boutique",
    title: "Lá Boutique — Hoa & Quà tặng",
    category: "landing-page",
    categoryLabel: "Landing Page",
    thumbClass: "thumb-boutique",
    domain: "nhanweb-studio.3120224105.workers.dev/demos/la-boutique",
    demoUrl: "demos/la-boutique.html",
    priceEstimate: "Từ 1.500.000đ",
    timeline: "3 – 5 ngày",
    shortDesc: "Landing page mẫu giới thiệu hoa & quà tặng theo mùa, chọn sản phẩm, sao chép yêu cầu và mở Zalo.",
    fullDesc: "Trang mẫu một trang giới thiệu bộ sưu tập, ưu đãi minh họa và tính năng chọn mẫu, sao chép yêu cầu rồi mở Zalo; người dùng tự gửi tin nhắn.",
    tags: ["CTA rõ ràng", "Đặt nhanh", "Mobile-first"],
    features: [
      "Hero nổi bật bộ sưu tập kèm CTA đặt ngay trong 1 chạm",
      "Lưới sản phẩm hoa & hộp quà có nhãn minh họa",
      "Khối ưu đãi theo dịp (khai trương, sinh nhật, 8/3, 20/10)",
      "Tạo nội dung đơn mẫu, sao chép rồi mở Zalo để người dùng tự gửi"
    ],
    tech: "HTML5, CSS3, JavaScript, Landing Conversion",
    previewHtml: `
      <div style="background:#FDF7F3;color:#3E2720;padding:14px;height:100%;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;font-size:9px;color:#8E5B46;"><b>LÁ BOUTIQUE</b><span>Giao nhanh 2h</span></div>
        <div style="text-align:center;">
          <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:18px;line-height:1.15;">Gửi trọn yêu thương<br>qua từng đóa hoa</div>
          <div style="margin-top:7px;display:inline-block;padding:4px 11px;border-radius:999px;background:#C86D3B;color:#fff;font-size:9px;font-weight:700;">Chọn mẫu quà →</div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
          <div style="height:40px;border-radius:7px;background:linear-gradient(135deg,#F1D2C5,#DEAA94);"></div>
          <div style="height:40px;border-radius:7px;background:linear-gradient(135deg,#E2E9DC,#C2D2B8);"></div>
          <div style="height:40px;border-radius:7px;background:linear-gradient(135deg,#F4E1C6,#E1BE8D);"></div>
        </div>
      </div>`
  },
  {
    id: "personal-portfolio",
    title: "Minh Khôi — Nhiếp ảnh & Creative",
    category: "ca-nhan",
    categoryLabel: "Website Cá nhân",
    thumbClass: "thumb-portfolio",
    domain: "nhanweb-studio.3120224105.workers.dev/demos/personal-portfolio",
    demoUrl: "demos/personal-portfolio.html",
    priceEstimate: "Từ 1.800.000đ",
    timeline: "4 – 6 ngày",
    shortDesc: "Website portfolio tối giản cho nhiếp ảnh gia, freelancer, stylist hoặc chuyên gia tự do.",
    fullDesc: "Bố cục editorial hiện đại giúp làm nổi bật năng lực cá nhân, dự án đã thực hiện, bảng gói chụp/dịch vụ và form đặt lịch hợp tác minh họa (chưa gửi máy chủ) khi gửi cho khách hàng hoặc nhà tuyển dụng.",
    tags: ["Portfolio", "Tối giản", "Booking"],
    features: [
      "Hồ sơ cá nhân & câu chuyện làm nghề ấn tượng",
      "Thư viện album lọc theo thể loại (Chân dung, Cưới, Sản phẩm)",
      "Bảng gói dịch vụ & quy trình làm việc minh bạch",
      "Liên kết mạng xã hội & form đặt lịch minh họa chưa gửi máy chủ"
    ],
    tech: "HTML5, CSS3, JavaScript, Editorial Grid",
    previewHtml: `
      <div style="background:#141618;color:#F5F5F3;padding:14px;height:100%;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;font-size:9px;color:#A5ACB2;"><b>MINH KHÔI</b><span>Work · About</span></div>
        <div style="display:grid;grid-template-columns:1.1fr 0.9fr;gap:8px;align-items:center;">
          <div>
            <div style="font-size:15px;font-weight:700;line-height:1.15;">Visual Storyteller<br>&amp; Photographer</div>
            <div style="font-size:8.5px;color:#9CA3AA;margin-top:5px;">Đà Nẵng · Portfolio mẫu</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
            <div style="height:44px;border-radius:6px;background:linear-gradient(145deg,#3A4046,#1F2327);"></div>
            <div style="height:44px;border-radius:6px;background:linear-gradient(145deg,#5D656C,#2E3338);"></div>
            <div style="height:30px;border-radius:6px;background:linear-gradient(145deg,#474E54,#25292D);grid-column:span 2;"></div>
          </div>
        </div>
        <div style="font-size:8.5px;color:#9EE0CE;">● Đang nhận lịch chụp quý I</div>
      </div>`
  },
  {
    id: "thiep-cuoi-xanh",
    title: "Thiệp Cưới Online — Botanical Green",
    category: "thiep-online",
    categoryLabel: "Thiệp Online",
    thumbClass: "thumb-invite-green",
    domain: "nhanweb-studio.3120224105.workers.dev/demos/thiep-cuoi-xanh",
    demoUrl: "demos/thiep-cuoi-xanh.html",
    priceEstimate: "Từ 299.000đ",
    timeline: "1 – 2 ngày",
    shortDesc: "Thiệp cưới mẫu theme xanh thiên nhiên có đếm ngược, bản đồ tiệc và RSVP minh họa (lưu cục bộ).",
    fullDesc: "Mẫu thiệp do NhanWeb Studio xây dựng để minh họa cách cá nhân hóa tên, lịch trình và chỉ đường. RSVP minh họa chỉ lưu trên trình duyệt; danh sách khách mời trực tuyến cần tích hợp riêng.",
    tags: ["Đếm ngược", "Bản đồ", "Nhạc nền"],
    features: [
      "Mở phong bì hiệu ứng mượt mà, sang trọng",
      "Đồng hồ đếm ngược thời gian thực tới ngày cưới",
      "Tích hợp nút chỉ đường Google Maps đến nhà hàng",
      "Tùy chọn nhạc nền có quyền sử dụng & link riêng từng cặp đôi"
    ],
    tech: "HTML5, CSS3, JavaScript, Template Automation",
    previewHtml: `
      <div style="background:linear-gradient(170deg,#EEF5F0,#D9E7DE);color:#1B3E2F;padding:14px;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
        <div style="font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;color:#4E7665;">Save The Date</div>
        <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:21px;line-height:1.15;margin:8px 0;">Minh &amp; Anh</div>
        <div style="font-size:10px;letter-spacing:.16em;padding:4px 12px;border-top:1px solid rgba(27,62,47,.25);border-bottom:1px solid rgba(27,62,47,.25);">18 . 12 . 2027</div>
        <div style="margin-top:10px;font-size:8.5px;padding:4px 11px;border-radius:999px;background:#0F5C4D;color:#fff;">Mở thiệp &amp; Chỉ đường</div>
      </div>`
  },
  {
    id: "thiep-cuoi-vang",
    title: "Thiệp Cưới Online — Royal Gold",
    category: "thiep-online",
    categoryLabel: "Thiệp Online",
    thumbClass: "thumb-invite-gold",
    domain: "nhanweb-studio.3120224105.workers.dev/demos/thiep-cuoi-vang",
    demoUrl: "demos/thiep-cuoi-vang.html",
    priceEstimate: "Từ 299.000đ",
    timeline: "1 – 2 ngày",
    shortDesc: "Thiệp cưới mẫu sắc vàng champagne, có đếm ngược và RSVP minh họa (lưu cục bộ).",
    fullDesc: "Phiên bản theme vàng hoàng gia nổi bật với đường viền tinh tế, phông chữ serif thanh lịch, thông tin lễ Vu Quy – Thành Hôn, đếm ngược và bản đồ chỉ đường; RSVP chỉ lưu trên trình duyệt.",
    tags: ["Hoàng gia", "Nhạc nền", "Gửi qua Zalo"],
    features: [
      "Bảng màu vàng champagne & kem cổ điển đầy sang trọng",
      "Hiển thị rõ ràng thông tin lễ gia tiên & tiệc nhà hàng",
      "Đếm ngược tự động đến giờ đón khách",
      "Tối ưu kích thước màn hình điện thoại & tốc độ tải nhanh"
    ],
    tech: "HTML5, CSS3, JavaScript, Responsive Mobile",
    previewHtml: `
      <div style="background:linear-gradient(165deg,#FCF7EC,#EFE0BF);color:#5E4212;padding:14px;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
        <div style="font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;color:#9B742E;">Trân trọng kính mời</div>
        <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:20px;line-height:1.15;margin:8px 0;">Thu Hà &amp; Quốc Bảo</div>
        <div style="font-size:10px;letter-spacing:.14em;padding:4px 12px;border:1px solid rgba(155,116,46,.35);border-radius:4px;">Theme Royal Gold</div>
      </div>`
  },
  {
    id: "thiep-cuoi-hong",
    title: "Thiệp Cưới Online — Rose Romance",
    category: "thiep-online",
    categoryLabel: "Thiệp Online",
    thumbClass: "thumb-invite-rose",
    domain: "nhanweb-studio.3120224105.workers.dev/demos/thiep-cuoi-hong",
    demoUrl: "demos/thiep-cuoi-hong.html",
    priceEstimate: "Từ 299.000đ",
    timeline: "1 – 2 ngày",
    shortDesc: "Thiệp cưới mẫu sắc hồng pastel, có bản đồ và RSVP minh họa (lưu cục bộ).",
    fullDesc: "Theme Rose Romance được chăm chút từng chi tiết typography, khoảng trắng và màu sắc dịu mắt, có bản đồ chỉ đường và RSVP minh họa lưu cục bộ; thu thập RSVP trực tuyến cần tích hợp riêng.",
    tags: ["Pastel", "Lãng mạn", "Bản đồ"],
    features: [
      "Tông hồng phấn dịu nhẹ, ảnh xem trước đẹp khi chia sẻ link",
      "Trình phát nhạc nền tích hợp nút bật/tắt gọn gàng",
      "Lịch trình ngày cưới trình bày rõ ràng, dễ đọc cho người lớn tuổi",
      "Có thể cá nhân hóa tên khách mời theo từng link"
    ],
    tech: "HTML5, CSS3, JavaScript, Template Automation",
    previewHtml: `
      <div style="background:linear-gradient(165deg,#FDF3F4,#F2D4D9);color:#6B2C38;padding:14px;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
        <div style="font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;color:#A15362;">Wedding Invitation</div>
        <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:21px;line-height:1.15;margin:8px 0;">Linh &amp; Khoa</div>
        <div style="font-size:10px;padding:4px 11px;border-radius:999px;background:#A64457;color:#fff;">Rose Romance</div>
      </div>`
  },
  {
    id: "thiep-tot-nghiep",
    title: "Thiệp Mời Lễ Tốt Nghiệp",
    category: "thiep-online",
    categoryLabel: "Thiệp Online",
    thumbClass: "thumb-grad",
    domain: "nhanweb-studio.3120224105.workers.dev/demos/thiep-tot-nghiep",
    demoUrl: "demos/thiep-tot-nghiep.html",
    priceEstimate: "Từ 149.000đ",
    timeline: "1 – 2 ngày (dự kiến)",
    shortDesc: "Thiệp tốt nghiệp mẫu có đếm ngược và RSVP minh họa (lưu cục bộ), dễ chia sẻ qua Zalo.",
    fullDesc: "Mẫu thiệp điện tử tối giản, trẻ trung giúp bạn chia sẻ thời gian, địa điểm tổ chức lễ tốt nghiệp, lời mời chân thành và hướng dẫn di chuyển tới trường chỉ với một đường link.",
    tags: ["1 – 2 ngày", "Trẻ trung", "Gửi Zalo"],
    features: [
      "Tông xanh navy học thuật trang trọng và hiện đại",
      "Hiển thị rõ ngày giờ, cổng vào & khoa/ngành tốt nghiệp",
      "Giao diện gọn nhẹ, tối ưu cho thiết bị di động",
      "Dễ dàng chỉnh sửa tên người gửi & ảnh kỷ niệm"
    ],
    tech: "HTML5, CSS3, JavaScript",
    previewHtml: `
      <div style="background:linear-gradient(160deg,#16243A,#243C5E);color:#F3F6FA;padding:14px;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
        <div style="font-size:8.5px;letter-spacing:.18em;text-transform:uppercase;color:#C8D8EC;">Class of 2026</div>
        <div style="font-family:'Playfair Display',serif;font-size:19px;line-height:1.2;margin:8px 0;">Lễ Tốt Nghiệp<br>Thân Mời</div>
        <div style="font-size:9.5px;padding:4px 11px;border-radius:999px;background:#D9B25F;color:#16243A;font-weight:700;">Xem thông tin</div>
      </div>`
  }
];
