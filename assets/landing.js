// Shared helpers for option 8 (first written for the v3–v5 landing pages, now in archive/).
// Needs assets/data.js (window.DAMECO) and assets/icons.js (icon, damecoLogo) loaded first.
(function () {
  const D = window.DAMECO, C = D.company, UI = D.ui || {};
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LITE = REDUCED
    || Boolean(conn?.saveData)
    || /^(slow-2g|2g|3g)$/i.test(conn?.effectiveType || "")
    || (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4)
    || (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4);
  if (LITE) document.documentElement.classList.add("is-lite");
  D.machines = D.machines.filter((m) => !m.hidden); // client R3-15: a machine can be hidden without deleting its data
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // YouTube thumbnails with black bars top and bottom (measured): crop them by zooming in.
  const LETTERBOX = new Set(["siLbgOfpt1I", "x_SBAmoq2ro", "PXKbq3YgRm8", "HXao0EEIjkw", "P2dr-ehfIIQ", "-m8XE3yv6IE",
    "OroVUAWEVgw", "g6PSZqQLUqA", "mGqMhAmn2Jo", "WLXIO_UuB7o", "uRwdKGs2Lbc", "s5TPIlN188I", "VXmNPtMBR2k", "WWNcTV877OE"]);

  const cats = D.categories.map((c) => ({ ...c, count: D.machines.filter((m) => m.cat === c.id).length }));
  const catName = (id) => (cats.find((c) => c.id === id) || {}).short || "";

  const img = (video, alt = "", { frame = "hqdefault", lazy = true, cls = "" } = {}) =>
    `<img class="${[cls, LETTERBOX.has(video) ? "lb" : ""].join(" ").trim()}" src="https://i.ytimg.com/vi/${video}/${frame}.jpg" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async" onerror="this.onerror=null;this.src=this.src.replace('${frame}','mqdefault')">`;

  // video facade: a thumbnail button; the real player loads only on click
  const video = (id, title, extra = "") =>
    `<button type="button" class="yt" data-yt="${id}" aria-label="Xem video: ${esc(title)}">${img(id, title)}<span class="yt-play" aria-hidden="true">${window.icon("play")}</span>${extra}</button>`;

  // rows with no known value are left out; a machine with rows from the company's spec sheet uses those for size and speed
  const specRows = (m) => [
    ["Số màu in", m.colors && `${m.colors} màu`],
    ["Công nghệ", m.tech],
    ["Khổ in tối đa", !m.specs && m.width && `${m.width} mm`],
    ["Tốc độ in", !m.specs && m.speed],
    ["Vận hành", m.auto],
    ["Sản phẩm in", catName(m.cat)],
    ...(m.specs || []),
  ].filter(([, v]) => v);

  // machine cut-out on white, shifted so the machine body (not the image box) sits in the middle
  const photo = ([f, w, h, centre = 50], alt = "", lazy = true) =>
    `<img class="cut" src="assets/img/${f}.webp" width="${w}" height="${h}" alt="${esc(alt)}" style="--dx:${(50 - centre).toFixed(1)}%"${lazy ? ' loading="lazy"' : ""} decoding="async">`;

  let toastTimer;
  function toast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3600);
  }

  // machine & spare-part options for the quote form
  const machineOptions = (sel = "") => {
    const parts = D.parts || [];
    return `<option value="">Chưa chọn, cần tư vấn</option>` +
      cats.map((c) => `<optgroup label="${esc(c.short)}">${D.machines.filter((m) => m.cat === c.id)
        .map((m) => `<option value="${m.id}"${m.id === sel ? " selected" : ""}>${esc(m.name)}</option>`).join("")}</optgroup>`).join("") +
      `<optgroup label="Linh kiện – phụ tùng">` +
      parts.map((p) => `<option value="${p.id}"${p.id === sel ? " selected" : ""}>${esc(p.name)}</option>`).join("") +
      `<option value="phu-tung"${sel === "phu-tung" ? " selected" : ""}>Phụ tùng, vật tư khác</option></optgroup>`;
  };

  function syncQuoteProduct(form, productId) {
    if (!form || !productId) return;
    const sel = form.querySelector("select[name=machine]");
    if (sel && [...sel.options].some((o) => o.value === productId)) sel.value = productId;
    const m = D.machines.find((x) => x.id === productId);
    const colSel = form.querySelector("select[name=colors]");
    if (m?.colors && colSel) {
      const colVal = `${m.colors} màu`;
      if ([...colSel.options].some((o) => o.value === colVal || o.textContent.trim() === colVal)) {
        colSel.value = colVal;
        colSel.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    form.dispatchEvent(new CustomEvent("dameco:quote-sync"));
  }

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
        const form = $("#quote-form");
        // pages without the form send the visitor to the contact page, machine preselected
        if (!form) { location.href = "lien-he.html" + (q.dataset.quote ? `?may=${encodeURIComponent(q.dataset.quote)}` : ""); return; }
        if (q.dataset.quote) syncQuoteProduct(form, q.dataset.quote);
        form.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
        setTimeout(() => form.querySelector("input")?.focus({ preventScroll: true }), 450);
        return;
      }
      const z = e.target.closest("[data-zalo]");
      if (z) {
        const m = D.machines.find((x) => x.id === z.dataset.zalo);
        const tplMay = UI.zaloMsgMachine || "Chào Quang Minh Đạt, tôi quan tâm {name}. Nhờ tư vấn giúp tôi.";
        const tplDef = UI.zaloMsgDefault || "Xin chào Quang Minh Đạt, tôi cần được tư vấn máy in Flexo.";
        const msg = m ? tplMay.replace("{name}", m.name) : tplDef;
        navigator.clipboard?.writeText(msg).then(() => toast("Tin nhắn đã được chép sẵn, quý khách vui lòng dán vào Zalo để gửi."), () => {});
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
      const consent = f.querySelector("[name=consent]");
      if (consent && !consent.checked) { consent.focus(); toast("Quý khách vui lòng đánh dấu đồng ý Chính sách bảo mật."); return; }
      const may = f.querySelector("[name=machine]")?.value; // only the machine id travels in the URL, never personal data
      location.href = "cam-on.html" + (may ? "?may=" + encodeURIComponent(may) : ""); // demo: the real site saves the entry and emails the company first
    });
  }

  // Phone menu (client feedback 02/12): under 900px the top nav is replaced by a "Menu" button that opens a
  // panel of big section links, so visitors can jump instead of scrolling through every section.
  // The links are copied from the page's own <nav class="nav">; the current section is highlighted.
  // Colours come from --mm-* variables, set per version in its style.css.
  function mobileMenu() {
    const top = $(".top"), row = $(".top-row"), nav = $(".top .nav");
    if (!top || !row || !nav) return;
    const pair = (a) => [a.getAttribute("href"), a.textContent.trim(), a.hasAttribute("aria-current")];
    const links = $$(":scope > a, :scope > .dd > a", nav).map(pair);
    const subs = $$(".dd-menu a", nav).map(pair); // the Sản phẩm dropdown, listed under the main links

    const css = document.createElement("style");
    css.textContent = `
.mm-btn,.mm-panel{display:none}
@media (max-width:900px){
  .top .nav{display:none!important}
  .mm-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin-left:8px;padding:0 12px;border:1px solid var(--mm-rule,rgba(0,0,0,.2));border-radius:var(--mm-radius,8px);background:transparent;color:inherit;font:inherit;font-size:15px;font-weight:600;cursor:pointer}
  .mm-bars{display:grid;gap:4px;width:18px}.mm-bars i{display:block;height:2px;background:currentColor;transition:transform .2s,opacity .2s}
  .mm-btn.on .mm-bars i:nth-child(1){transform:translateY(6px) rotate(45deg)}
  .mm-btn.on .mm-bars i:nth-child(2){opacity:0}
  .mm-btn.on .mm-bars i:nth-child(3){transform:translateY(-6px) rotate(-45deg)}
  .mm-panel:not([hidden]){display:block;position:absolute;top:100%;left:0;right:0;width:auto;margin:0;padding:12px 20px 16px;background:var(--bg,#fff);border-top:1px solid var(--mm-rule,rgba(0,0,0,.12));box-shadow:0 18px 30px rgba(0,0,0,.14);max-height:calc(100dvh - 136px);overflow-y:auto;overscroll-behavior:contain} /* overlays under sticky header and clears 64px bottom dock */
  .mm-panel ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .mm-panel ul a{display:flex;align-items:center;min-height:52px;padding:0 14px;border:1px solid var(--mm-rule,rgba(0,0,0,.15));border-radius:var(--mm-radius,8px);color:inherit;text-decoration:none;font-size:16px;font-weight:600}
  .mm-panel ul a.is-on{border-color:var(--mm-accent,#1d3fd8);color:var(--mm-accent,#1d3fd8);box-shadow:inset 3px 0 0 var(--mm-accent,#1d3fd8)}
  .mm-sub-lbl{margin:14px 0 6px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
  .mm-panel ul.mm-sub{grid-template-columns:minmax(0,1fr);gap:0}
  .mm-panel ul.mm-sub a{min-height:44px;border:0;border-bottom:1px solid var(--mm-rule,rgba(0,0,0,.12));border-radius:0;font-weight:500;font-size:15.5px}
  .mm-acts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}
  .mm-acts a{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:var(--mm-radius,8px);font-size:15.5px;font-weight:700;text-decoration:none}
  .mm-call{background:var(--red,#e30613);color:#fff}
  .mm-quote{border:1.5px solid currentColor;color:inherit}
}`;
    document.head.appendChild(css);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mm-btn";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "mm-panel");
    const menuOpenLbl = UI.menuOpen || "Menu";
    const menuCloseLbl = UI.menuClose || "Đóng";
    btn.innerHTML = `<span class="mm-bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="mm-label">${esc(menuOpenLbl)}</span>`;
    row.appendChild(btn);

    const panel = document.createElement("div");
    panel.id = "mm-panel";
    panel.className = "wrap mm-panel";
    panel.hidden = true;
    const li = ([h, t, cur]) => `<li><a href="${esc(h)}"${cur ? ' class="is-on" aria-current="page"' : ""}>${esc(t)}</a></li>`;
    panel.innerHTML = `<nav aria-label="Menu"><ul>${links.map(li).join("")}</ul>${subs.length ? `<p class="mm-sub-lbl">Sản phẩm</p><ul class="mm-sub">${subs.map(li).join("")}</ul>` : ""}</nav>
      <div class="mm-acts"><a class="mm-call" href="tel:${C.phoneRaw}">Gọi ${esc(C.phone)}</a><a class="mm-quote" href="lien-he.html" data-quote="">${esc(UI.dockQuote || "Nhận báo giá")}</a></div>`;
    top.appendChild(panel);

    const label = $(".mm-label", btn);
    const set = (open) => {
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.classList.toggle("on", open);
      label.textContent = open ? menuCloseLbl : menuOpenLbl;
    };
    btn.addEventListener("click", () => set(panel.hidden));
    panel.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { set(false); btn.focus(); } });
    document.addEventListener("click", (e) => { if (!panel.hidden && !e.target.closest(".top")) set(false); });
    matchMedia("(min-width:901px)").addEventListener("change", (e) => { if (e.matches) set(false); });

    // Highlight the section currently in the middle of the screen, in both menus.
    const secs = links.map(([h]) => h.startsWith("#") && document.getElementById(h.slice(1))).filter(Boolean);
    if (!("IntersectionObserver" in window) || !secs.length) return;
    const menuLinks = $$(".top .nav a, .mm-panel ul a");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const h = "#" + en.target.id;
        menuLinks.forEach((a) => {
          const on = a.getAttribute("href") === h;
          a.classList.toggle("is-on", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach((s) => io.observe(s));
    const hero = $(".hero"); if (hero) io.observe(hero); // no menu link points here, so reaching it clears the highlight
  }
  mobileMenu();

  // Per-cell 3D parallax/tilt for honeycomb clusters (.comb in hero and thank-you pages)
  function initCombTilt() {
    if (LITE || !matchMedia("(hover: hover)").matches) return;
    $$(".comb, .done-comb").forEach((comb) => {
      let tiltRaf = 0, lastE = null;
      const reset = () => {
        if (tiltRaf) { cancelAnimationFrame(tiltRaf); tiltRaf = 0; }
        lastE = null;
        $$(".hc", comb).forEach((c) => {
          c.style.transform = "";
          c.classList.remove("is-tilted");
          const inn = c.firstElementChild;
          if (inn) { inn.style.transform = ""; inn.style.setProperty("--glare", "0"); }
        });
        $$(".hx", comb).forEach((x) => { x.style.transform = ""; });
      };
      const renderTilt = () => {
        tiltRaf = 0;
        if (!lastE) return;
        const px = lastE.clientX, py = lastE.clientY;
        $$(".hc", comb).forEach((c) => {
          const r = c.getBoundingClientRect();
          const dx = px - (r.left + r.width / 2);
          const dy = py - (r.top + r.height / 2);
          const dist = Math.hypot(dx, dy);
          const inside = px >= r.left && px <= r.right && py >= r.top && py <= r.bottom;
          const inn = c.firstElementChild;
          if (inside) {
            const nx = Math.max(-1, Math.min(1, dx / (r.width * 0.5 || 1)));
            const ny = Math.max(-1, Math.min(1, dy / (r.height * 0.5 || 1)));
            c.style.transform = `rotateX(${(-ny * 14).toFixed(2)}deg) rotateY(${(nx * 14).toFixed(2)}deg) translateZ(18px) scale(1.045)`;
            c.classList.add("is-tilted");
            if (inn && inn.tagName !== "svg") {
              inn.style.transform = `translate(${(-nx * 5).toFixed(2)}px,${(-ny * 5).toFixed(2)}px)`;
              inn.style.setProperty("--mx", `${((px - r.left) / (r.width || 1) * 100).toFixed(1)}%`);
              inn.style.setProperty("--my", `${((py - r.top) / (r.height || 1) * 100).toFixed(1)}%`);
              inn.style.setProperty("--glare", "1");
            }
          } else {
            const w = Math.max(0.15, 1 - dist / 420);
            const nx = Math.max(-1, Math.min(1, dx / 180));
            const ny = Math.max(-1, Math.min(1, dy / 180));
            c.style.transform = `rotateX(${(-ny * 5 * w).toFixed(2)}deg) rotateY(${(nx * 5 * w).toFixed(2)}deg)`;
            c.classList.remove("is-tilted");
            if (inn) { inn.style.transform = ""; inn.style.setProperty("--glare", "0"); }
          }
        });
        $$(".hx", comb).forEach((x) => {
          const r = x.getBoundingClientRect();
          const tx = Math.max(-1, Math.min(1, (px - (r.left + r.width / 2)) / 240)) * 5;
          const ty = Math.max(-1, Math.min(1, (py - (r.top + r.height / 2)) / 240)) * 5;
          x.style.transform = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px)`;
        });
      };
      comb.addEventListener("pointermove", (e) => {
        lastE = e;
        if (!tiltRaf) tiltRaf = requestAnimationFrame(renderTilt);
      }, { passive: true });
      comb.addEventListener("pointerleave", reset);
    });
  }
  initCombTilt();

  // Streamlined mobile quote form, collapsible process steps, FAQ show-more, and footer map toggle
  function initMobileUX() {
    const form = $("#quote-form");
    if (form && !form.dataset.mInit) {
      form.dataset.mInit = "1";
      const colorsSel = form.querySelector('select[name="colors"]');
      const colorsLbl = colorsSel?.closest("label");
      const provLbl = form.querySelector('input[name="province"]')?.closest("label");
      const machSel = form.querySelector('select[name="machine"]');
      const machLbl = machSel?.closest("label");
      const noteLbl = form.querySelector('textarea[name="note"]')?.closest("label");
      if (colorsLbl) colorsLbl.classList.add("m-colors-lbl");
      [provLbl, machLbl, noteLbl].forEach((l) => l && l.classList.add("m-opt-field"));

      if (colorsSel) {
        const opts = [...colorsSel.options].map((o) => ({ val: o.value, label: o.textContent.trim() }));
        const chipsBox = document.createElement("div");
        chipsBox.className = "m-color-chips vp-mobile";
        chipsBox.innerHTML = `<span class="m-chip-lbl">${esc(UI.formColorsLbl || "Số màu cần in")}</span><div class="m-chips-row">${opts.map((o) => `<button type="button" class="m-cchip" data-cval="${esc(o.val)}" aria-pressed="${colorsSel.value === o.val}">${esc(o.label)}</button>`).join("")}</div>`;
        const anchor = colorsLbl.closest(".row2") || colorsLbl;
        anchor.insertAdjacentElement("afterend", chipsBox);
        const syncChips = () => $$(".m-cchip", chipsBox).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cval === colorsSel.value)));
        chipsBox.addEventListener("click", (e) => {
          const b = e.target.closest("[data-cval]");
          if (!b) return;
          colorsSel.value = b.dataset.cval;
          syncChips();
        });
        colorsSel.addEventListener("change", syncChips);

        if (provLbl || machLbl || noteLbl) {
          const formOpenLbl = UI.formOpen || "Thêm thông tin (tùy chọn)";
          const formCloseLbl = UI.formClose || "Thu gọn thông tin";
          const toggle = document.createElement("button");
          toggle.type = "button";
          toggle.className = "m-form-toggle vp-mobile";
          toggle.setAttribute("aria-expanded", "false");
          toggle.innerHTML = `<span class="m-tog-ic" aria-hidden="true"></span><span class="m-tog-txt">${esc(formOpenLbl)}</span>`;
          chipsBox.insertAdjacentElement("afterend", toggle);

          const wrap = document.createElement("div");
          wrap.className = "m-extra-wrap";
          const inner = document.createElement("div");
          inner.className = "m-extra-inner";
          wrap.appendChild(inner);
          toggle.insertAdjacentElement("afterend", wrap);
          const provBlock = provLbl ? (provLbl.closest(".row2") || provLbl) : null;
          [provBlock, machLbl, noteLbl].filter(Boolean).forEach((el) => {
            if (!inner.contains(el)) inner.appendChild(el);
          });

          const lbl = $(".m-tog-txt", toggle);
          const mq = matchMedia("(max-width: 900px)");
          const setOpen = (open) => {
            form.classList.toggle("is-extra-open", open);
            toggle.setAttribute("aria-expanded", String(open));
            if (mq.matches) wrap.setAttribute("aria-hidden", String(!open));
            else wrap.removeAttribute("aria-hidden");
            if (lbl) lbl.textContent = open ? formCloseLbl : formOpenLbl;
          };
          setOpen(false);
          toggle.addEventListener("click", () => setOpen(!form.classList.contains("is-extra-open")));
          if (machSel?.value) setOpen(true);
          form.addEventListener("dameco:quote-sync", () => { if (machSel?.value) setOpen(true); });
          document.addEventListener("click", (e) => {
            const q = e.target.closest("[data-quote]");
            if (q && (q.dataset.quote || machSel?.value)) setOpen(true);
          });
        }
      }
    }

    $$("#quy-trinh .steps").forEach((list) => {
      const steps = $$(".step", list);
      if (steps[0] && !$(".step.is-open", list)) steps[0].classList.add("is-open");
      if (list.dataset.mInit) return;
      list.dataset.mInit = "1";
      list.addEventListener("click", (e) => {
        if (!matchMedia("(max-width: 900px)").matches) return;
        const st = e.target.closest(".step");
        if (!st) return;
        st.classList.toggle("is-open");
      });
    });

    const faq = $("#cau-hoi .faq");
    if (faq && !faq.dataset.mInit) {
      const rawLimit = faq.dataset.mLimit !== undefined ? +faq.dataset.mLimit : (UI.faqMobileLimit ?? 4);
      const limit = Number.isFinite(rawLimit) && rawLimit >= 0 ? rawLimit : 4;
      if (limit === 0) {
        faq.dataset.mInit = "1";
        faq.classList.add("is-all");
      } else if (faq.children.length > limit) {
        faq.dataset.mInit = "1";
        [...faq.children].forEach((li, idx) => li.classList.toggle("m-faq-extra", idx >= limit));
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "m-faq-more vp-mobile";
        const moreTpl = UI.faqMore || "Xem thêm {n} câu hỏi";
        btn.innerHTML = `<span class="m-more-txt">${esc(moreTpl.replace("{n}", String(faq.children.length - limit)))}</span><span class="m-more-ic" aria-hidden="true"></span>`;
        faq.insertAdjacentElement("afterend", btn);
        btn.addEventListener("click", () => {
          faq.classList.add("is-all");
          if (matchMedia("(prefers-reduced-motion: reduce)").matches) { btn.remove(); return; }
          btn.classList.add("is-leaving");
          setTimeout(() => btn.remove(), 280);
        });
      }
    }

    // Live center-synced indicator dots for mobile horizontal snap-carousels (.feat, .home #may .mx, .home #vids)
    const reducedM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    $$(".home .feat, .home #may .mx, .home #vids").forEach((track) => {
      const items = [...track.children].filter((el) => !el.hidden);
      if (items.length < 2 || track.dataset.mDotsInit) return;
      track.dataset.mDotsInit = "1";
      const dots = document.createElement("div");
      dots.className = "m-dots vp-mobile";
      dots.innerHTML = items.map((_, i) => `<button type="button"${i === 0 ? ' class="is-on"' : ""} aria-label="Xem mục ${i + 1}"></button>`).join("");
      track.insertAdjacentElement("afterend", dots);
      const pills = [...dots.children];
      const sync = () => {
        const viewCenter = track.scrollLeft + track.clientWidth / 2;
        let idx = 0, best = Infinity;
        items.forEach((el, i) => {
          const center = el.offsetLeft + el.offsetWidth / 2;
          const d = Math.abs(center - viewCenter);
          if (d < best) { best = d; idx = i; }
        });
        items.forEach((el, i) => el.classList.toggle("is-center", i === idx));
        pills.forEach((p, i) => {
          p.classList.toggle("is-on", i === idx);
          p.setAttribute("aria-pressed", String(i === idx));
        });
      };
      let dotTimer = 0, onEnd = null;
      dots.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        const i = pills.indexOf(b);
        if (i < 0) return;
        const el = items[i];
        const targetLeft = Math.max(0, el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2);
        if (reducedM) { track.scrollLeft = targetLeft; sync(); return; }
        clearTimeout(dotTimer);
        if (onEnd) track.removeEventListener("scrollend", onEnd);
        track.style.scrollSnapType = "none";
        const restore = () => { clearTimeout(dotTimer); onEnd = null; track.style.scrollSnapType = ""; sync(); };
        onEnd = restore;
        track.addEventListener("scrollend", restore, { once: true });
        dotTimer = setTimeout(restore, 850);
        track.scrollTo({ left: targetLeft, behavior: "smooth" });
      });
      sync();
      let raf = 0;
      track.addEventListener("scroll", () => {
        if (raf) return;
        raf = requestAnimationFrame(() => { raf = 0; sync(); });
      }, { passive: true });
    });

    const mountMap = (mapEl) => {
      if (!mapEl || mapEl.dataset.mapMounted || !mapEl.dataset.mapSrc) return;
      mapEl.dataset.mapMounted = "1";
      const f = document.createElement("iframe");
      f.loading = "lazy";
      f.title = mapEl.dataset.mapTitle || "Bản đồ xưởng Quang Minh Đạt";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.src = mapEl.dataset.mapSrc;
      $(".foot-map-load", mapEl)?.replaceWith(f);
      if (!f.parentNode) mapEl.prepend(f);
    };

    const footMap = $(".foot-map");
    if (footMap && footMap.dataset.mapSrc && !footMap.dataset.mapInit) {
      footMap.dataset.mapInit = "1";
      footMap.addEventListener("click", (e) => {
        if (e.target.closest(".foot-map-load")) mountMap(footMap);
      });
      if (!LITE && !matchMedia("(max-width: 900px)").matches && "IntersectionObserver" in window) {
        const mio = new IntersectionObserver((entries) => {
          if (entries.some((en) => en.isIntersecting)) {
            mio.disconnect();
            mountMap(footMap);
          }
        }, { rootMargin: "250px 0px" });
        mio.observe(footMap);
      }
    }

    if (!document.body.dataset.mMapInit) {
      document.body.dataset.mMapInit = "1";
      document.addEventListener("click", (e) => {
        const mb = e.target.closest(".m-map-btn");
        if (!mb) return;
        const map = mb.nextElementSibling;
        if (!map || !map.classList.contains("foot-map")) return;
        const open = !map.classList.contains("is-open");
        if (open) mountMap(map);
        map.classList.toggle("is-open", open);
        mb.setAttribute("aria-expanded", String(open));
        const lbl = $("span", mb);
        if (lbl) lbl.textContent = open ? (UI.mapClose || "Thu gọn bản đồ") : (UI.mapOpen || "Xem bản đồ xưởng");
      });
    }
  }

  // Site-wide micro-interactions: streamlined scroll progress, back-to-top, steps reveal, consent pop, and ripples (skipped in LITE mode)
  function initEffects() {
    if (document.body.dataset.fxInit) return;
    document.body.dataset.fxInit = "1";
    if (!LITE) document.documentElement.classList.add("has-fx");

    let prog = $("#scroll-prog");
    if (!prog) {
      prog = document.createElement("div");
      prog.id = "scroll-prog";
      prog.className = "scroll-prog";
      prog.setAttribute("aria-hidden", "true");
      document.body.appendChild(prog);
    }

    let topBtn = $("#to-top");
    if (!topBtn) {
      topBtn = document.createElement("button");
      topBtn.id = "to-top";
      topBtn.type = "button";
      topBtn.className = "to-top";
      topBtn.setAttribute("aria-label", "Lên đầu trang");
      topBtn.title = "Lên đầu trang";
      topBtn.innerHTML = '<svg viewBox="0 0 24 24" class="i" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
      document.body.appendChild(topBtn);
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: LITE ? "auto" : "smooth" }));
    }

    const topbar = $(".top");
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.addEventListener("resize", () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }, { passive: true });
    const updateScroll = () => {
      const y = window.scrollY || 0;
      const p = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      document.documentElement.style.setProperty("--prog", p.toFixed(4));
      if (!LITE && y <= 600) document.documentElement.style.setProperty("--sy", `${y}px`);
      topbar?.classList.toggle("is-scrolled", y > 12);
      topBtn.classList.toggle("is-on", y > 360);
    };
    let sRaf = 0;
    window.addEventListener("scroll", () => {
      if (sRaf) return;
      sRaf = requestAnimationFrame(() => { sRaf = 0; updateScroll(); });
    }, { passive: true });
    updateScroll();

    if (!LITE) {
      const RIP_SEL = ".btn,.dock a,.mm-btn,.pg,.fchip,.m-cchip,.m-quick-contact a,.m-faq-more,.m-form-toggle,.m-map-btn,.m-all-btn,.dir-ic,.to-top";
      document.addEventListener("pointerdown", (e) => {
        if (e.button > 0) return;
        const target = e.target.closest(RIP_SEL);
        if (!target || target.disabled) return;
        const r = target.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const size = Math.max(r.width, r.height) * 2.1;
        const rip = document.createElement("span");
        rip.className = "rip";
        rip.style.width = rip.style.height = `${size}px`;
        rip.style.left = `${(e.clientX || r.left + r.width / 2) - r.left}px`;
        rip.style.top = `${(e.clientY || r.top + r.height / 2) - r.top}px`;
        target.appendChild(rip);
        const drop = () => rip.remove();
        rip.addEventListener("animationend", drop, { once: true });
        setTimeout(drop, 600);
      });
    }

    document.addEventListener("change", (e) => {
      const cb = e.target;
      if (cb?.matches('.form .chk input[type="checkbox"]')) cb.closest(".chk")?.classList.toggle("is-checked", cb.checked);
    });
    $$('.form .chk input[type="checkbox"]').forEach((cb) => cb.closest(".chk")?.classList.toggle("is-checked", cb.checked));

    const stepsList = $$(".steps:not(.go)");
    if (stepsList.length) {
      if (LITE || !("IntersectionObserver" in window)) {
        stepsList.forEach((s) => s.classList.add("go"));
      } else {
        const sio = new IntersectionObserver((entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting && en.boundingClientRect.top >= innerHeight) return;
            en.target.classList.add("go");
            sio.unobserve(en.target);
          });
        }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
        stepsList.forEach((s) => {
          if (s.getBoundingClientRect().top < innerHeight - 20) s.classList.add("go");
          else sio.observe(s);
        });
      }
    }
  }

  // Image loading skeletons (scoped explicitly without global DOM MutationObserver)
  function initSkeletons() {
    $$(".mc-pic img, .sh-pic img, .ab-photo img, .yt img, .post-pic img, .md-ph img, .ph img").forEach((img) => {
      const box = img.closest(".mc-pic, .sh-pic, .ab-photo, .yt, .post-pic, .md-ph, .ph");
      if (!box || img.dataset.skelDone) return;
      if (img.complete) {
        img.dataset.skelDone = "1";
        box.classList.remove("is-skel");
        return;
      }
      if (LITE) {
        img.dataset.skelDone = "1";
        return;
      }
      box.classList.add("is-skel");
      const clear = () => {
        img.dataset.skelDone = "1";
        box.classList.remove("is-skel");
      };
      img.addEventListener("load", clear, { once: true });
      img.addEventListener("error", clear, { once: true });
      setTimeout(clear, 1800);
    });
  }

  // Staggered card pop-in entrance after interactive filtering (skipped in LITE / reduced motion)
  function stagger(container, sel = ":scope > *") {
    if (!container || LITE) return;
    const els = $$(sel, container);
    els.forEach((el) => el.classList.remove("pop-in"));
    if (els.length) void container.offsetWidth;
    els.forEach((el, i) => {
      el.style.setProperty("--si", Math.min(i, 10));
      el.classList.add("pop-in");
      const done = () => { el.classList.remove("pop-in"); el.style.removeProperty("--si"); };
      el.addEventListener("animationend", done, { once: true });
      setTimeout(done, 650);
    });
  }

  initEffects();
  initSkeletons();
  initMobileUX();

  window.L = { D, C, $, $$, esc, cats, catName, img, video, specRows, photo, toast, machineOptions, syncQuoteProduct, bind, initCombTilt, initMobileUX, initEffects, initSkeletons, stagger,
    tel: `tel:${C.phoneRaw}`, zalo: `https://zalo.me/${C.phoneRaw}`, logo: (full = true) => window.damecoLogo(full) };
})();
