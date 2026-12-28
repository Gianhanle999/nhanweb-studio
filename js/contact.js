/**
 * NhanWeb Studio — Order Intake & Real Contact Form Handler
 * 6 trường chuẩn: Họ và tên, Số điện thoại, Email, Loại website, Ngân sách, Mô tả yêu cầu.
 * Hỗ trợ: FormSubmit.co / Web3Forms / Formspree / Google Forms / PHP+MySQL API (Giai đoạn 2).
 */
(function () {
  const cfg = window.STUDIO_CONFIG || {};
  let preselectedPackage = "";

  function generateOrderCode() {
    const num = Math.floor(100000 + Math.random() * 900000);
    return `NW-${num}`;
  }

  function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  function getFieldValues(form) {
    return {
      orderCode: generateOrderCode(),
      name: form.querySelector("#cfName").value.trim(),
      phone: form.querySelector("#cfPhone").value.trim(),
      email: form.querySelector("#cfEmail").value.trim(),
      service: form.querySelector("#cfService").value,
      budget: form.querySelector("#cfBudget").value,
      message: form.querySelector("#cfMessage").value.trim(),
      package: preselectedPackage,
      websiteUrl: form.querySelector("#cfHoneypot")?.value || "" // chống spam
    };
  }

  function buildPlainSummary(data) {
    return [
      `YÊU CẦU ĐẶT LÀM WEBSITE — ${cfg.brandName || "NHANWEB STUDIO"}`,
      data.orderCode ? `• Mã yêu cầu: ${data.orderCode}` : null,
      `• Họ và tên: ${data.name}`,
      `• Số điện thoại / Zalo: ${data.phone}`,
      data.email ? `• Email: ${data.email}` : null,
      `• Loại website: ${data.service}`,
      data.package ? `• Gói tham khảo: ${data.package}` : null,
      `• Ngân sách: ${data.budget}`,
      `• Mô tả yêu cầu: ${data.message}`
    ].filter(Boolean).join("\n");
  }

  function isConfigured() {
    if (cfg.formProvider === "formsubmit") return Boolean(cfg.formsubmitEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.formsubmitEmail.trim()));
    if (cfg.formProvider === "web3forms") return Boolean(cfg.web3formsKey && cfg.web3formsKey.trim());
    if (cfg.formProvider === "formspree") return Boolean(cfg.formspreeEndpoint && cfg.formspreeEndpoint.trim());
    if (cfg.formProvider === "php-api") return Boolean(cfg.phpApiEndpoint && cfg.phpApiEndpoint.trim());
    if (cfg.formProvider === "google-form") {
      const urlOk = Boolean(cfg.googleForm?.actionUrl && cfg.googleForm.actionUrl.trim().includes("/formResponse"));
      const hasEntry = Object.values(cfg.googleForm?.entries || {}).some((v) => Boolean(v && v.trim()));
      return urlOk && hasEntry;
    }
    return false;
  }

  async function submitToProvider(data) {
    if (cfg.formProvider === "formsubmit") {
      const targetEmail = encodeURIComponent(cfg.formsubmitEmail.trim());
      const res = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `[${data.orderCode}] Yêu cầu ${data.service} — ${data.name}`,
          _template: "table",
          "Mã yêu cầu": data.orderCode,
          "Họ và tên": data.name,
          "Số điện thoại / Zalo": data.phone,
          "Email": data.email || "(không nhập)",
          "Loại website": data.service,
          "Gói tham khảo": data.package || "(không chọn sẵn)",
          "Ngân sách": data.budget,
          "Mô tả yêu cầu": data.message
        })
      });
      const json = await res.json().catch(() => null);
      const okFlag = json && (json.success === true || json.success === "true");
      if (!res.ok || !okFlag) {
        const msg = (json && json.message) || "Máy chủ nhận form chưa xác nhận yêu cầu (nếu mới triển khai, hãy kiểm tra email kích hoạt FormSubmit).";
        throw new Error(msg);
      }
      return { serverConfirmed: true, message: json.message || "" };
    }

    if (cfg.formProvider === "web3forms") {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: cfg.web3formsKey.trim(),
          subject: `[${data.orderCode}] Yêu cầu báo giá mới từ ${data.name}`,
          from_name: "NHANWEB STUDIO",
          order_code: data.orderCode,
          name: data.name,
          phone: data.phone,
          email: data.email || "khong-cung-cap@nhanweb.local",
          website_type: data.service,
          budget: data.budget,
          message: data.message
        })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Không thể gửi yêu cầu qua Web3Forms.");
      }
      return true;
    }

    if (cfg.formProvider === "formspree") {
      const res = await fetch(cfg.formspreeEndpoint.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `[${data.orderCode}] Yêu cầu mới từ ${data.name}`,
          "Mã yêu cầu": data.orderCode,
          "Họ và tên": data.name,
          "Số điện thoại": data.phone,
          "Email": data.email || "(không nhập)",
          "Loại website": data.service,
          "Ngân sách": data.budget,
          "Mô tả yêu cầu": data.message
        })
      });
      if (!res.ok) {
        throw new Error("Không thể gửi yêu cầu qua Formspree. Vui lòng thử lại hoặc nhắn Zalo.");
      }
      return true;
    }

    if (cfg.formProvider === "google-form") {
      const entries = cfg.googleForm.entries || {};
      const params = new URLSearchParams();
      Object.keys(entries).forEach((key) => {
        if (entries[key] && data[key]) params.append(entries[key], data[key]);
      });
      await fetch(cfg.googleForm.actionUrl.trim(), {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString()
      });
      return true;
    }

    if (cfg.formProvider === "php-api") {
      const res = await fetch(cfg.phpApiEndpoint.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          order_code: data.orderCode,
          full_name: data.name,
          phone: data.phone,
          email: data.email,
          website_type: data.service,
          budget: data.budget,
          requirements: data.message
        })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) {
        throw new Error(json.message || "Không thể lưu đơn hàng lên hệ thống.");
      }
      return true;
    }

    throw new Error("Chưa cấu hình dịch vụ nhận form.");
  }

  function showStatus(type, html) {
    const box = document.getElementById("formStatus");
    if (!box) return;
    box.className = `form-status show ${type}`;
    box.innerHTML = html;
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function setError(id, msg) {
    const input = document.getElementById(id);
    const err = document.querySelector(`[data-err="${id}"]`);
    if (input) input.classList.toggle("invalid", Boolean(msg));
    if (err) err.textContent = msg || "";
  }

  function validate(data) {
    let ok = true;
    if (data.name.length < 2) {
      setError("cfName", "Vui lòng nhập họ và tên.");
      ok = false;
    } else setError("cfName", "");

    const phoneDigits = data.phone.replace(/\D/g, "");
    if (phoneDigits.length < 9 || phoneDigits.length > 12) {
      setError("cfPhone", "Vui lòng nhập số điện thoại hợp lệ (9–11 số).");
      ok = false;
    } else setError("cfPhone", "");

    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setError("cfEmail", "Địa chỉ email chưa đúng định dạng.");
      ok = false;
    } else setError("cfEmail", "");

    if (!data.service) {
      setError("cfService", "Vui lòng chọn loại website bạn cần.");
      ok = false;
    } else setError("cfService", "");

    if (!data.budget) {
      setError("cfBudget", "Vui lòng chọn mức ngân sách dự kiến.");
      ok = false;
    } else setError("cfBudget", "");

    if (data.message.length < 8) {
      setError("cfMessage", "Vui lòng mô tả ngắn yêu cầu (ít nhất 8 ký tự).");
      ok = false;
    } else setError("cfMessage", "");

    return ok;
  }

  async function copyAndOpenZalo(text) {
    try {
      await navigator.clipboard.writeText(text);
      window.showToast("Đã sao chép nội dung yêu cầu — dán vào Zalo gửi ngay nhé!");
    } catch {
      window.showToast("Đang mở Zalo...");
    }
    window.open(cfg.zaloUrl || "https://zalo.me/0799661531", "_blank", "noopener");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("quoteForm");
    if (!form) return;

    // Pre-fill từ URL (?service=..., ?package=..., ?template=...)
    const params = new URLSearchParams(location.search);
    const qService = params.get("service");
    const qPackage = params.get("package");
    const qTemplate = params.get("template");
    const preBanner = document.getElementById("preselectBanner");
    const preText = document.getElementById("preselectText");

    if (qPackage) preselectedPackage = qPackage;

    if (qService) {
      const sel = form.querySelector("#cfService");
      const norm = qService.toLowerCase();
      [...sel.options].forEach((opt) => {
        const val = opt.value.toLowerCase();
        if (val && (val.includes(norm) || norm.includes(val))) {
          sel.value = opt.value;
        }
      });
      if (!sel.value && norm.includes("theo yêu cầu")) {
        sel.value = "Website bán hàng";
      }
      if (!sel.value && norm.includes("thiệp")) {
        sel.value = "Thiệp cưới online";
      }
    }

    if (qTemplate) {
      const msgBox = form.querySelector("#cfMessage");
      if (!msgBox.value) {
        msgBox.value = `Mình muốn tư vấn làm website dựa trên mẫu "${qTemplate}". `;
      }
    }

    if ((qPackage || qTemplate) && preBanner && preText) {
      const parts = [qPackage && `Gói: ${qPackage}`, qTemplate && `Mẫu: ${qTemplate}`].filter(Boolean);
      preText.textContent = `Đã chọn sẵn — ${parts.join(" • ")}`;
      preBanner.classList.add("show");
    }

    // Xoá lỗi ngay khi người dùng sửa
    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.addEventListener("input", () => { if (el.id) setError(el.id, ""); });
      el.addEventListener("change", () => { if (el.id) setError(el.id, ""); });
    });

    // Nút gửi nhanh qua Zalo
    const zaloBtn = document.getElementById("sendViaZaloBtn");
    if (zaloBtn) {
      zaloBtn.addEventListener("click", () => {
        const data = getFieldValues(form);
        const summary = data.name || data.message
          ? buildPlainSummary(data)
          : `Chào ${cfg.brandName || "NHANWEB STUDIO"}, mình muốn tư vấn thiết kế website!`;
        copyAndOpenZalo(summary);
      });
    }

    // Submit form
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = getFieldValues(form);
      if (data.websiteUrl) return;
      if (!validate(data)) return;

      const submitBtn = document.getElementById("submitQuoteBtn");
      const originalLabel = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang gửi yêu cầu...";

      const summary = buildPlainSummary(data);
      const mailtoHref = `mailto:${cfg.email || ""}?subject=${encodeURIComponent(
        `[${data.orderCode}] Yêu cầu ${data.service} — ${data.name}`
      )}&body=${encodeURIComponent(summary)}`;

      if (!isConfigured()) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
        showStatus(
          "warning",
          `<strong>Form hợp lệ nhưng chưa kết nối hộp thư nhận dữ liệu thật.</strong><br>
          Vui lòng gửi nhanh thông tin này qua Zalo hoặc Email:<br>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
            <button type="button" class="btn btn-zalo btn-sm" id="fallbackZaloBtn">Sao chép &amp; Gửi qua Zalo</button>
            <a href="${mailtoHref}" class="btn btn-outline btn-sm">Gửi qua Email</a>
          </div>`
        );
        document.getElementById("fallbackZaloBtn")?.addEventListener("click", () => copyAndOpenZalo(summary));
        return;
      }

      try {
        await submitToProvider(data);
        form.reset();
        preselectedPackage = "";
        if (preBanner) preBanner.classList.remove("show");

        const nowStr = new Date().toLocaleString("vi-VN");
        showStatus(
          "success",
          `<strong>Máy chủ đã tiếp nhận yêu cầu thành công! 🎉</strong>
          <div class="order-summary-box">
            <strong>Mã yêu cầu:</strong> ${escapeHtml(data.orderCode)}<br>
            <strong>Thời gian gửi:</strong> ${escapeHtml(nowStr)}<br>
            <strong>Khách hàng:</strong> ${escapeHtml(data.name)} · ${escapeHtml(data.phone)}<br>
            <strong>Loại website:</strong> ${escapeHtml(data.service)}<br>
            <strong>Ngân sách:</strong> ${escapeHtml(data.budget)}
          </div>
          <div style="margin-top:10px;">NhanWeb Studio sẽ liên hệ tư vấn và gửi báo giá sau khi tiếp nhận yêu cầu trong thời gian làm việc. Nếu cần trao đổi ngay, bạn có thể nhắn Zalo kèm mã đơn:</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
            <button type="button" class="btn btn-zalo btn-sm" id="okZaloBtn">Nhắn Zalo kèm mã ${escapeHtml(data.orderCode)}</button>
            <a href="${mailtoHref}" class="btn btn-outline btn-sm">Gửi thêm bản sao Email</a>
          </div>`
        );
        document.getElementById("okZaloBtn")?.addEventListener("click", () => copyAndOpenZalo(summary));
        window.showToast(`Đã gửi yêu cầu ${data.orderCode}!`);
      } catch (err) {
        showStatus(
          "error",
          `<strong>Chưa gửi được yêu cầu:</strong> ${escapeHtml(err.message)}<br>
          Bạn vui lòng gửi trực tiếp qua Zalo để không bị trễ hỗ trợ nhé.<br>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
            <button type="button" class="btn btn-zalo btn-sm" id="errZaloBtn">Sao chép &amp; Gửi qua Zalo</button>
            <a href="${mailtoHref}" class="btn btn-outline btn-sm">Gửi qua Email</a>
          </div>`
        );
        document.getElementById("errZaloBtn")?.addEventListener("click", () => copyAndOpenZalo(summary));
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
      }
    });
  });
})();
