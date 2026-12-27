/**
 * NhanWeb Studio — Portfolio Renderer, Category Filter & Quick-View Modal
 */
(function () {
  const projects = window.STUDIO_PROJECTS || [];

  function renderCard(p) {
    return `
      <article class="project-card reveal in" data-category="${p.category}" data-id="${p.id}">
        <div class="project-thumb ${p.thumbClass}">
          <span class="project-badge">${p.categoryLabel}</span>
          <div class="mock-window" aria-hidden="true">
            <div class="mock-bar"><i></i><i></i><i></i><span>${p.domain}</span></div>
            <div class="mock-body" style="padding:0;">${p.previewHtml}</div>
          </div>
        </div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.shortDesc}</p>
          <div class="project-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
          <div class="project-actions">
            <a href="${p.demoUrl}" class="btn btn-primary" target="_blank" rel="noopener">Xem thử</a>
            <button type="button" class="btn btn-outline" data-preview="${p.id}">Chi tiết</button>
          </div>
        </div>
      </article>
    `;
  }

  // Modal helpers
  let modalEl = null;
  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.className = "modal-backdrop";
    modalEl.id = "projectModal";
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    modalEl.setAttribute("aria-labelledby", "modalProjectTitle");
    modalEl.innerHTML = `
      <div class="modal-dialog">
        <button type="button" class="modal-close" aria-label="Đóng hộp thoại">&times;</button>
        <div class="modal-preview" id="modalPreview"></div>
        <div class="modal-content" id="modalContent"></div>
      </div>
    `;
    document.body.appendChild(modalEl);

    const close = () => {
      modalEl.classList.remove("open");
      document.body.style.overflow = "";
    };
    modalEl.querySelector(".modal-close").addEventListener("click", close);
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalEl.classList.contains("open")) close();
    });
    return modalEl;
  }

  function openModal(id) {
    const p = projects.find((item) => item.id === id);
    if (!p) return;
    const modal = ensureModal();
    const preview = modal.querySelector("#modalPreview");
    const content = modal.querySelector("#modalContent");

    preview.className = `modal-preview ${p.thumbClass}`;
    preview.innerHTML = `
      <div class="mock-window">
        <div class="mock-bar"><i></i><i></i><i></i><span>${p.domain}</span></div>
        <div class="mock-body" style="padding:0;">${p.previewHtml}</div>
      </div>
    `;

    const contactHref = `contact.html?service=${encodeURIComponent(p.categoryLabel)}&template=${encodeURIComponent(p.title)}`;
    content.innerHTML = `
      <span class="chip chip-accent">${p.categoryLabel}</span>
      <h3 id="modalProjectTitle">${p.title}</h3>
      <p style="color:var(--muted);margin:0;">${p.fullDesc}</p>
      <div class="modal-meta">
        <div><small>Chi phí tham khảo</small><strong>${p.priceEstimate}</strong></div>
        <div><small>Thời gian hoàn thành</small><strong>${p.timeline}</strong></div>
        <div><small>Công nghệ</small><strong style="font-size:13px;">Responsive Web</strong></div>
      </div>
      <h4 style="margin-bottom:10px;font-size:15px;">Chức năng nổi bật</h4>
      <ul class="check-list" style="margin-bottom:24px;">
        ${p.features.map((f) => `
          <li>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            <span>${f}</span>
          </li>`).join("")}
      </ul>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <a href="${p.demoUrl}" target="_blank" rel="noopener" class="btn btn-primary">Mở bản xem thử ↗</a>
        <a href="${contactHref}" class="btn btn-dark">Đặt mẫu tương tự</a>
      </div>
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function bindPreviewButtons(scope) {
    scope.querySelectorAll("[data-preview]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.getAttribute("data-preview")));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Featured projects on Home page (4 transparent demo items)
    const featuredGrid = document.getElementById("featuredProjectsGrid");
    if (featuredGrid) {
      const demoLabels = {
        "moc-cafe": { title: "Coffee House", sub: "Website quán cà phê demo" },
        "an-spa": { title: "Beauty Spa", sub: "Website spa demo" },
        "personal-portfolio": { title: "Personal Portfolio", sub: "Website cá nhân demo" },
        "thiep-cuoi-xanh": { title: "Wedding Invitation", sub: "Thiệp cưới online demo" }
      };
      const picks = ["moc-cafe", "an-spa", "personal-portfolio", "thiep-cuoi-xanh"]
        .map((id) => projects.find((p) => p.id === id))
        .filter(Boolean);
      featuredGrid.innerHTML = picks
        .map((p) => {
          const override = demoLabels[p.id];
          return renderCard({
            ...p,
            title: override ? override.title : p.title,
            categoryLabel: override ? override.sub : p.categoryLabel
          });
        })
        .join("");
      bindPreviewButtons(featuredGrid);
    }

    // Full portfolio + category filter on projects.html
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const filterBtns = document.querySelectorAll("[data-filter]");
    const countEl = document.getElementById("projectCount");

    function applyFilter(cat, updateUrl) {
      const filtered = cat === "all" ? projects : projects.filter((p) => p.category === cat);
      grid.innerHTML = filtered.map(renderCard).join("");
      bindPreviewButtons(grid);

      filterBtns.forEach((btn) => {
        const active = btn.getAttribute("data-filter") === cat;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      if (countEl) {
        countEl.textContent = `Hiển thị ${filtered.length} / ${projects.length} dự án mẫu`;
      }
      if (updateUrl && window.history && history.replaceState) {
        const url = new URL(location.href);
        if (cat === "all") url.searchParams.delete("category");
        else url.searchParams.set("category", cat);
        history.replaceState(null, "", url.toString());
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.getAttribute("data-filter"), true));
    });

    const params = new URLSearchParams(location.search);
    const initialCat = params.get("category") || "all";
    const valid = ["all", "doanh-nghiep", "landing-page", "ca-nhan", "thiep-online"].includes(initialCat)
      ? initialCat
      : "all";
    applyFilter(valid, false);
  });
})();
