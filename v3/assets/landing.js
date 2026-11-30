// Shared helpers for the landing-page mockups v3, v4, v5 (one page each, same data as v1/v2).
// Needs ../v1/assets/data.js (window.DAMECO) and ../v1/assets/icons.js (icon, damecoLogo) loaded first.
(function () {
  const D = window.DAMECO, C = D.company;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // YouTube thumbnails with black bars top and bottom (measured): crop them by zooming in.
  const LETTERBOX = new Set(["siLbgOfpt1I", "x_SBAmoq2ro", "PXKbq3YgRm8", "HXao0EEIjkw", "P2dr-ehfIIQ", "-m8XE3yv6IE",
    "OroVUAWEVgw", "g6PSZqQLUqA", "mGqMhAmn2Jo", "WLXIO_UuB7o", "uRwdKGs2Lbc", "s5TPIlN188I", "VXmNPtMBR2k", "WWNcTV877OE"]);

  // suggested model codes: DMC-<product><colours>-<width>, e.g. DMC-KL3-300
  const PRE = { "khan-lanh": "KL", "tui-nilon": "TN", "tui-banh-mi": "BM", "mang-ly": "ML", "giay-vai": "GV" };
  const used = {};
  D.machines.forEach((m) => {
    const base = `DMC-${PRE[m.cat] || "F"}${m.colors}-${m.width}`;
    used[base] = (used[base] || 0) + 1;
    m.code = used[base] > 1 ? base + String.fromCharCode(64 + used[base]) : base;
  });
  const cats = D.categories.map((c) => ({ ...c, count: D.machines.filter((m) => m.cat === c.id).length }));
  const catName = (id) => (cats.find((c) => c.id === id) || {}).short || "";

  const img = (video, alt = "", { frame = "maxresdefault", lazy = true, cls = "" } = {}) =>
    `<img class="${[cls, LETTERBOX.has(video) ? "lb" : ""].join(" ").trim()}" src="https://i.ytimg.com/vi/${video}/${frame}.jpg" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async" onerror="this.onerror=null;this.src=this.src.replace('${frame}','hqdefault')">`;

  // video facade: a thumbnail button; the real player loads only on click
  const video = (id, title, extra = "") =>
    `<button type="button" class="yt" data-yt="${id}" aria-label="Xem video: ${esc(title)}">${img(id, title)}<span class="yt-play" aria-hidden="true">${window.icon("play")}</span>${extra}</button>`;

  const specRows = (m) => [
    ["Số màu in", `${m.colors} màu`],
    ["Công nghệ", m.tech],
    ["Khổ in tối đa", `${m.width} mm`],
    ["Tốc độ in", m.speed],
    ["Vận hành", m.auto],
    ["Sản phẩm in", catName(m.cat)],
  ];

  let toastTimer;
  function toast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3600);
  }

  // machine options for the quote form
  const machineOptions = (sel = "") =>
    `<option value="">Chưa chọn, cần tư vấn</option>` +
    cats.map((c) => `<optgroup label="${esc(c.short)}">${D.machines.filter((m) => m.cat === c.id)
      .map((m) => `<option value="${m.id}"${m.id === sel ? " selected" : ""}>${esc(m.name)} (${m.code})</option>`).join("")}</optgroup>`).join("") +
    `<option value="phu-tung">Phụ tùng, vật tư</option>`;

  function bind() {
    document.addEventListener("click", (e) => {
      const yt = e.target.closest("[data-yt]");
      if (yt) {
        const f = document.createElement("iframe");
        f.src = `https://www.youtube-nocookie.com/embed/${yt.dataset.yt}?autoplay=1&rel=0`;
        f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true; f.title = yt.getAttribute("aria-label");
        f.className = "yt-frame"; yt.replaceWith(f); return;
      }
      const q = e.target.closest("[data-quote]");
      if (q) {
        e.preventDefault();
        const form = $("#quote-form"); if (!form) return;
        const s = form.querySelector("select[name=machine]");
        if (s && q.dataset.quote) s.value = q.dataset.quote;
        form.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
        setTimeout(() => form.querySelector("input")?.focus({ preventScroll: true }), 450);
        return;
      }
      const z = e.target.closest("[data-zalo]");
      if (z) {
        const m = D.machines.find((x) => x.id === z.dataset.zalo);
        const msg = m ? `Chào Quang Minh Đạt, tôi quan tâm ${m.name} (${m.code}). Nhờ tư vấn và báo giá giúp tôi.` : "Chào Quang Minh Đạt, tôi cần tư vấn máy in flexo.";
        navigator.clipboard?.writeText(msg).then(() => toast("Đã chép sẵn tin nhắn, dán vào Zalo để gửi."), () => {});
      }
      const soon = e.target.closest("[data-soon]");
      if (soon) { e.preventDefault(); toast(soon.dataset.soon || "Trang này sẽ làm sau khi chọn phương án."); }
    });
    document.addEventListener("submit", (e) => {
      const f = e.target;
      if (!f.matches("[data-demo-form]")) return;
      e.preventDefault();
      const phone = f.querySelector("[name=phone]");
      if (phone && !/^[0-9 +.]{9,14}$/.test(phone.value.trim())) { phone.focus(); toast("Số điện thoại chưa đúng, vui lòng kiểm tra lại."); return; }
      f.reset(); toast("Đã gửi yêu cầu (bản demo). Kỹ thuật sẽ gọi lại trong giờ làm việc.");
    });
  }

  window.L = { D, C, $, $$, esc, cats, catName, img, video, specRows, toast, machineOptions, bind,
    tel: `tel:${C.phoneRaw}`, zalo: `https://zalo.me/${C.phoneRaw}`, logo: (full = true) => window.damecoLogo(full) };
})();
