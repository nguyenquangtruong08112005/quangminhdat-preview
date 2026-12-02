// DAMECO phương án 2 — shared layout + page logic. Data comes from ../v1/assets/data.js (window.DAMECO).
(function () {
  const D = window.DAMECO;
  const C = D.company;
  const INKS = ["#e3262d", "#1e6fe0", "#f2b705", "#1b1d21"];
  const V1 = "../v1/";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = (n) => window.icon(n);
  const catOf = (id) => D.categories.find((c) => c.id === id);
  const page = document.body.dataset.page;
  const zalo = `https://zalo.me/${C.phoneRaw}`;

  // ---------- thumbnails: maxres when it exists, else 16:9 mq ----------
  const thumb = (id, alt = "") =>
    `<img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="${alt}" loading="lazy" decoding="async"
      onload="if(this.naturalWidth<=120)this.src='https://i.ytimg.com/vi/${id}/mqdefault.jpg'"
      onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/mqdefault.jpg'">`;
  const dots = (n) => `<span class="inkdots" aria-hidden="true">${INKS.slice(0, n).map((c) => `<i style="background:${c}"></i>`).join("")}</span>`;

  // ---------- layout ----------
  const logo = `<a class="logo" href="index.html" aria-label="Trang chủ Quang Minh Đạt"><span class="mark">${window.damecoLogo()}</span><span class="nm"><small>Công ty TNHH Cơ điện tử</small><b>QUANG MINH ĐẠT</b></span></a>`;
  const NAV = [
    ["Trang chủ", "index.html", "home"],
    ["Sản phẩm", "san-pham.html", "products"],
    ["Phụ tùng", "phu-tung.html", "parts"],
    ["Video", "video.html", "video"],
    ["Tin tức", "tin-tuc.html", "news"],
    ["Giới thiệu", "gioi-thieu.html", "about"],
    ["Liên hệ", "lien-he.html", "contact"],
  ];
  document.body.insertAdjacentHTML("afterbegin", `
    <header class="hdr" id="hdr"><div class="wrap">
      ${logo}
      <nav class="nav" id="nav" aria-label="Menu chính">${NAV.map(([t, h, k]) => `<a href="${h}"${k && k === ({ detail: "products", post: "news", jobs: "about" }[page] || page) ? ' class="on"' : ""}>${t}</a>`).join("")}</nav>
      <a class="hdr-call" href="tel:${C.phoneRaw}">${ic("phone")} ${C.phone}</a>
      <button class="burger" id="burger" aria-label="Mở menu" aria-expanded="false">${ic("menu")}</button>
    </div></header>`);
  document.body.insertAdjacentHTML("beforeend", `
    <footer class="ftr"><div class="wrap">
      <div class="cols">
        <div>${logo}<p>Thiết kế và chế tạo máy in Flexo 1–4 màu tại xưởng Bình Chánh từ ${C.founded}. Bán phụ tùng tại xưởng.</p><p class="legal">${C.fullName}<br>MST ${C.taxCode}</p>
          <div class="social"><a href="${C.facebook}" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">${ic("facebook")}</a><a href="${C.youtube}" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">${ic("play")}</a><a href="${zalo}" target="_blank" rel="noopener" title="Zalo">Zalo</a></div></div>
        <div><h4>Máy in Flexo</h4><ul>${D.categories.map((c) => `<li><a href="san-pham.html?cat=${c.id}">${c.short}</a></li>`).join("")}<li><a href="san-pham.html">Tất cả máy</a></li></ul></div>
        <div><h4>Công ty</h4><ul>
          <li><a href="gioi-thieu.html">Giới thiệu</a></li><li><a href="phu-tung.html">Phụ tùng máy in</a></li>
          <li><a href="video.html">Video máy chạy</a></li><li><a href="tin-tuc.html">Tin tức</a></li><li><a href="lien-he.html">Liên hệ</a></li></ul></div>
        <div><h4>Liên hệ</h4><a class="ftr-tel" href="tel:${C.phoneRaw}">${ic("phone")}${C.phone}</a><ul>
          <li class="ci">${ic("pin")}<span>${C.address}</span></li>
          <li class="ci">${ic("mail")}<a href="mailto:${C.email}">${C.email}</a></li>
          <li class="ci">${ic("clock")}<span>${C.hours}</span></li></ul>
          <div class="ftr-btns"><a class="z" href="${zalo}" target="_blank" rel="noopener">Nhắn Zalo</a><a class="q" href="#bao-gia">Nhận báo giá</a></div></div>
      </div>
      ${page === "contact" ? "" : `<div class="ftr-map"><iframe loading="lazy" title="Bản đồ xưởng Quang Minh Đạt" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(C.address)}&output=embed"></iframe><a class="btn btn-red" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(C.address)}" target="_blank" rel="noopener">${ic("map")} Chỉ đường đến xưởng</a></div>`}
      <div class="bottom"><span>© ${new Date().getFullYear()} ${C.fullName} · MST ${C.taxCode}</span>
        <span><a href="${C.youtube}" target="_blank" rel="noopener">YouTube</a> · <a href="${C.facebook}" target="_blank" rel="noopener">Facebook</a> · <a href="${zalo}" target="_blank" rel="noopener">Zalo</a></span></div>
    </div></footer>
    <div class="fab"><a class="zalo" href="${zalo}" target="_blank" rel="noopener" aria-label="Nhắn Zalo">Zalo</a><a class="call" href="tel:${C.phoneRaw}" aria-label="Gọi ${C.phone}">${ic("phone")}<span>${C.phone}</span></a></div>
    <nav class="dock" aria-label="Liên hệ nhanh"><a class="call" href="tel:${C.phoneRaw}">${ic("phone")}Gọi</a><a class="zalo" href="${zalo}" target="_blank" rel="noopener">${ic("message")}Zalo</a><a class="quote" href="#bao-gia">Báo giá</a></nav>
    <div class="toast" id="toast" role="status">${ic("checkCircle")}<span></span></div>`);

  const hdr = $("#hdr");
  const onScroll = () => hdr.classList.toggle("solid", scrollY > 40 || $("#nav").classList.contains("open"));
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  $("#burger").addEventListener("click", (e) => {
    const open = $("#nav").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
    onScroll();
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => { $("#nav").classList.remove("open"); onScroll(); }));

  function toast(msg) {
    const t = $("#toast");
    $("span", t).textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.h);
    toast.h = setTimeout(() => t.classList.remove("show"), 4200);
  }

  // ---------- YouTube facade ----------
  const yt = (id, title) => `<button class="yt" data-yt="${id}" aria-label="Xem video: ${title}">${thumb(id, title)}<span class="pb">${ic("play")}</span></button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-yt]");
    if (!b) return;
    b.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    b.removeAttribute("data-yt");
  });

  // ---------- quote form (demo) ----------
  const quoteForm = (selected) => `
    <form class="form" data-quote>
      <label>Họ tên<input name="name" required placeholder="Nguyễn Văn A" autocomplete="name"></label>
      <label>Số điện thoại / Zalo<input name="phone" required type="tel" inputmode="tel" placeholder="09xx xxx xxx" autocomplete="tel"></label>
      <label class="full">Máy quan tâm<select name="machine">
        <option value="">Chưa chọn – cần tư vấn</option>
        ${D.categories.map((c) => `<optgroup label="${c.short}">${D.machines.filter((m) => m.cat === c.id).map((m) => `<option${m.id === selected ? " selected" : ""}>${m.name}</option>`).join("")}</optgroup>`).join("")}
      </select></label>
      <label class="full">Sản phẩm cần in, số lượng<textarea name="note" placeholder="VD: in logo 2 màu lên khăn lạnh, khoảng 20.000 cái/ngày"></textarea></label>
      <button class="btn btn-red full" type="submit">Gửi yêu cầu báo giá</button>
      <small>Công ty gọi lại trong giờ làm việc (${C.hours}).</small>
    </form>`;
  document.addEventListener("submit", (e) => {
    if (!e.target.matches("[data-quote]")) return;
    e.preventDefault();
    e.target.reset();
    toast("Bản demo: form thật sẽ gửi yêu cầu về Gmail công ty và lưu trong trang quản trị.");
  });

  // ---------- the client's own photos (../v1/assets/img, built by scripts/build-photos.py) ----------
  const photo = (f, w, h, alt = "", lazy = true) => `<img src="${V1}assets/img/${f}.webp" width="${w}" height="${h}" alt="${alt}"${lazy ? ' loading="lazy"' : ""} decoding="async">`;
  // parts the company sells (client answers, 02/12)
  const PARTS = [
    ["p-shaft", 925, 1000, "cog", "Trục phim in", "Trục dán phim (bản in) cho máy in Flexo."],
    ["p-blade", 1000, 555, "wrench", "Dao gạt mực", "Bản 30 mm và 50 mm."],
    ["p-tape", 571, 900, "layers", "Băng keo dán bản", "Băng keo hai mặt dán bản in lên trục."],
  ];
  // the "strengths" tiles: only what the company has confirmed
  const STRENGTHS = [
    ["factory", "Sản xuất tại Việt Nam", "Tự thiết kế cơ khí, điện, điều khiển và lắp ráp tại xưởng Bình Chánh."],
    ["wrench", "Chế tạo theo yêu cầu", "Điều chỉnh khổ in, số màu, bộ phận theo sản phẩm của khách."],
    ["video", "Xem máy chạy thật", "Video trên kênh YouTube, hoặc hẹn giờ đến xưởng xem máy."],
    ["package", "Phụ tùng tại xưởng", "Trục phim in, bộ trục lấy mực, dao gạt mực 30 và 50 mm, băng keo dán bản."],
    ["tag", "Giá theo cấu hình máy", "Giá phụ thuộc khổ in, số màu và bộ phận đi kèm. Gửi mẫu qua Zalo để được báo giá đúng máy."],
    ["shield", "Lắp đặt, hướng dẫn vận hành", "Kỹ thuật lắp máy, hướng dẫn công nhân vận hành, sau đó hỗ trợ, bảo hành qua điện thoại và Zalo."],
  ];

  // ---------- machine card ----------
  const card = (m) => `
    <a class="mc" href="may.html?id=${m.id}">
      <div class="mc-img">${thumb(m.video, m.name)}${m.tag ? `<span class="mc-tag">${m.tag}</span>` : ""}<span class="mc-play">${ic("play")}</span></div>
      <div class="mc-body">
        <div class="mc-cat">${catOf(m.cat).short}</div>
        <h3>${m.name}</h3>
        <div class="mc-specs"><span>${dots(m.colors)} ${m.colors} màu</span><span>Khổ ${m.width} mm</span><span>${m.auto}</span></div>
        <div class="mc-foot"><b>Liên hệ báo giá</b><span>Chi tiết →</span></div>
      </div>
    </a>`;

  // =====================================================================
  if (page === "home") {
    const params = new URLSearchParams(location.search);
    const state = { cat: params.get("cat") || "all", colors: 0 };

    // category chips
    const catChips = [{ id: "all", short: "Tất cả" }, ...D.categories];
    $("#cats").innerHTML = catChips.map((c) => {
      const n = c.id === "all" ? D.machines.length : D.machines.filter((m) => m.cat === c.id).length;
      return `<button class="chip" data-cat="${c.id}" aria-pressed="${c.id === state.cat}">${c.short} <span class="n">${n}</span></button>`;
    }).join("");
    // colour segment
    $("#colors").innerHTML = `<span>Số màu</span>` + [0, 1, 2, 3, 4].map((n) => `<button data-c="${n}" aria-pressed="${n === state.colors}">${n ? n : "Tất cả"}</button>`).join("");

    function render() {
      const list = D.machines.filter((m) => (state.cat === "all" || m.cat === state.cat) && (!state.colors || m.colors === state.colors));
      $("#grid").innerHTML = list.length ? list.map(card).join("") : `<div class="empty">Chưa có máy phù hợp bộ lọc. Công ty nhận <b>chế tạo theo yêu cầu</b>, hãy <a href="#bao-gia" style="color:var(--blue);font-weight:600">gửi yêu cầu</a>.</div>`;
      const cat = state.cat === "all" ? "" : ` · ${catOf(state.cat).short}`;
      $("#count").innerHTML = `Đang hiển thị <b>${list.length}</b> dòng máy${state.colors ? ` in <b>${state.colors} màu</b>` : ""}${cat}`;
      $$("#cats .chip").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === state.cat));
      $$("#colors button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.c === state.colors));
    }
    $("#cats").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { state.cat = b.dataset.cat; render(); } });
    $("#colors").addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (b) { state.colors = +b.dataset.c; render(); if (state.colors) setInk(state.colors, false); } });
    render();

    // hero ink picker <-> 3D press <-> catalogue
    let press = null, ink = 2;
    $("#inks").innerHTML = [1, 2, 3, 4].map((n) => `<button class="ink" data-ink="${n}" aria-pressed="${n === ink}"><span class="dots">${INKS.slice(0, n).map((c) => `<i style="background:${c}"></i>`).join("")}</span>${n}<span class="u"> màu</span></button>`).join("");
    function setInk(n, filter = true) {
      ink = n;
      $$("#inks .ink").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.ink === n));
      const count = D.machines.filter((m) => m.colors === n).length;
      $("#stage-cap").innerHTML = `${count} máy ${n} màu →`;
      if (press) press.setColors(n);
      else { const p = $("#stage-poster"); if (p) { p.src = `assets/press-poster-${n}.webp`; p.alt = `Mô hình máy in Flexo ${n} màu`; } }
      if (filter) { state.colors = n; state.cat = "all"; render(); }
    }
    $("#inks").addEventListener("click", (e) => { const b = e.target.closest("[data-ink]"); if (b) setInk(+b.dataset.ink); });
    $("#stage-cap").addEventListener("click", () => { state.colors = ink; state.cat = "all"; render(); });
    setInk(ink, false);

    // 3D press. The still poster (press-poster-N.webp, in the HTML) shows at once. The live 3D loads only
    // on capable devices, after the page has loaded and the browser is idle, and only once the stage is on screen.
    // "off"  = keep the poster: data saver, slow network (2G/3G), very weak device, or no WebGL
    // "lite" = phones / mid-range PCs: no shadows or anti-aliasing, lower resolution
    // "full" = everything else. Force one with ?3d=off|lite|full (for testing).
    const stage = $("#stage-3d");
    const mode3d = (() => {
      const force = new URLSearchParams(location.search).get("3d");
      if (["off", "lite", "full"].includes(force)) return force;
      const n = navigator, net = n.connection || {};
      if (net.saveData || /2g|3g/.test(net.effectiveType || "")) return "off";
      if ((n.deviceMemory && n.deviceMemory < 2) || (n.hardwareConcurrency && n.hardwareConcurrency < 4)) return "off";
      try { const c = document.createElement("canvas"); if (!(c.getContext("webgl2") || c.getContext("webgl"))) return "off"; } catch { return "off"; }
      const small = matchMedia("(max-width: 900px), (pointer: coarse)").matches;
      const mid = (n.deviceMemory && n.deviceMemory <= 4) || (n.hardwareConcurrency && n.hardwareConcurrency <= 4);
      return small || mid ? "lite" : "full";
    })();
    stage.dataset.mode = mode3d;
    const posterOnly = () => { stage.removeAttribute("aria-label"); $("#stage-hint")?.remove(); };
    const load3d = () =>
      Promise.all([import("./press3d.js"), document.fonts ? document.fonts.ready : null])
        .then(([mod]) => {
          press = mod.createPress(stage, { colors: ink, lite: mode3d === "lite" });
          window.__press = press;
          requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add("live"))); // fade the poster out
        })
        .catch((err) => { console.warn("3D không tải được, giữ ảnh tĩnh:", err); posterOnly(); });
    if (mode3d === "off") posterOnly();
    else {
      const whenVisible = () => {
        const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); load3d(); } });
        io.observe(stage);
      };
      const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300));
      const go = () => idle(whenVisible, { timeout: 2000 });
      if (document.readyState === "complete") go(); else addEventListener("load", go, { once: true });
    }

    // real machines under the 3D model (names from the client's photo folders)
    const REAL = [
      ["m1-btd", 920, 1203, "1 màu bán tự động"], ["m1-nilon", 949, 1400, "1 màu in túi nilon"], ["m1-350-nilon", 1015, 1184, "1 màu khổ 350 mm in nilon"],
      ["m2-studio", 855, 1249, "2 màu bán tự động"], ["m2-350-nilon", 748, 1305, "2 màu khổ 350 mm in nilon"], ["m2-350-side", 1055, 1128, "2 màu khổ 350 mm, nhìn ngang"],
    ];
    $("#real-row").innerHTML = REAL.map(([f, w, h, n]) =>
      `<a class="real" href="#bao-gia"><span class="real-img">${photo(f, w, h, "Máy in Flexo " + n)}</span><b>${n}</b><small>Hỏi giá →</small></a>`).join("");

    // strengths
    const S = STRENGTHS;
    $("#bento").innerHTML =
      `<div class="tile big">${photo("w-wide", 1800, 810, "Xưởng Quang Minh Đạt tại Bình Chánh")}<div class="ic">${ic(S[0][0])}</div><h3>${S[0][1]}</h3><p>${S[0][2]} Khách có thể đến xưởng xem máy chạy với mẫu của mình.</p></div>` +
      S.slice(1).map(([i, t, p], k) => `<div class="tile${k === 0 ? " red" : k === 4 ? " wide" : ""}"><div class="ic">${ic(i)}</div><h3>${t}</h3><p>${p}</p></div>`).join("") +
      `<div class="tile wide visit"><div class="ic">${ic("map")}</div><h3>Hẹn lịch đến xưởng xem máy chạy</h3><p>${C.address}. Mang mẫu sản phẩm của bạn để chạy thử.</p><a class="btn btn-red btn-sm" href="#bao-gia">Đặt lịch xem máy</a></div>`;

    // videos rail
    const vids = [...D.machines.slice(0, 5).map((m) => ({ id: m.video, t: m.name })), ...D.extraVideos.map((v) => ({ id: v.id || v.video || v, t: v.title || "Video máy chạy thực tế" }))];
    $("#rail").innerHTML = vids.map((v) => `<div class="vid">${yt(v.id, v.t)}<h3>${v.t}</h3></div>`).join("");
    $$("[data-rail]").forEach((b) => b.addEventListener("click", () => { const r = $("#rail"); r.scrollBy({ left: (+b.dataset.rail) * r.clientWidth * 0.8, behavior: "smooth" }); }));

    // parts + news
    $("#parts").innerHTML = PARTS.map(([f, w, h, , n, d]) => `<div class="part"><span class="pth">${photo(f, w, h, n)}</span><div><b>${n}</b><span>${d}</span></div></div>`).join("");
    $("#posts").innerHTML = D.posts.map((p) => `<a class="post" href="bai-viet.html?id=${p.id}">${thumb(p.video, "")}<div><small>${p.date}</small><h3>${p.title}</h3></div></a>`).join("");

    $("#quote-form").innerHTML = quoteForm();
  }

  // =====================================================================
  if (page === "detail") {
    const id = new URLSearchParams(location.search).get("id");
    const m = D.machines.find((x) => x.id === id) || D.machines[0];
    const cat = catOf(m.cat);
    document.title = `${m.name} – Quang Minh Đạt`;
    $("#crumb").innerHTML = `<a href="index.html">Trang chủ</a><span>/</span><a href="san-pham.html?cat=${cat.id}">${cat.short}</a><span>/</span><span>${m.name}</span>`;
    $("#media").innerHTML = yt(m.video, m.name);
    $("#info").innerHTML = `
      <div class="mc-cat">${cat.name}</div>
      <h1>${m.name}${m.tag ? `<span class="d-tag">${m.tag}</span>` : ""}</h1>
      <div class="kv">
        <div><span>Số màu in</span><b>${dots(m.colors)} ${m.colors} màu</b></div>
        <div><span>Khổ in tối đa</span><b>${m.width} mm</b></div>
        <div><span>Tốc độ</span><b>${m.speed}</b></div>
        <div><span>Vận hành</span><b>${m.auto}</b></div>
      </div>
      <div class="price">Giá: <b>Liên hệ báo giá</b></div>
      <div class="d-ctas">
        <a class="btn btn-red" href="tel:${C.phoneRaw}">${ic("phone")} Gọi ${C.phone}</a>
        <a class="btn btn-ghost" href="${zalo}" target="_blank" rel="noopener">${ic("message")} Nhắn Zalo</a>
      </div>`;
    $("#spec").innerHTML = [
      ["Công nghệ in", m.tech], ["Số màu", `${m.colors} màu`], ["Khổ in tối đa", `${m.width} mm`], ["Tốc độ in", m.speed],
      ["Mức tự động", m.auto], ["Vật liệu in", cat.short], ["Điện áp", "220V / 380V (theo yêu cầu)"], ["Bảo hành", "Theo hợp đồng"],
    ].map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("");
    $("#quote-form").innerHTML = quoteForm(m.id);
    const rel = D.machines.filter((x) => x.id !== m.id && (x.cat === m.cat || x.colors === m.colors)).slice(0, 4);
    $("#related").innerHTML = rel.map(card).join("");
  }

  // =====================================================================
  // inner pages: each HTML shell has <main id="main"> and a data-page; content is built here
  const main = $("#main");
  const head = (title, lead, crumbs = []) => `
    <section class="p-head"><div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Trang chủ</a>${crumbs.map((c) => `<span>/</span>${c}`).join("")}</nav>
      <h1>${title}</h1>${lead ? `<p>${lead}</p>` : ""}
    </div></section>`;
  const ctaBand = (title = "Chưa chọn được máy?", text = "Gửi mô tả sản phẩm cần in, công ty tư vấn dòng máy phù hợp và báo giá.") => `
    <section class="sec" style="padding-bottom:0"><div class="wrap"><div class="band">
      <div><h2>${title}</h2><p>${text}</p></div>
      <div class="band-ctas"><a class="btn btn-red" href="lien-he.html#bao-gia">Nhận báo giá</a><a class="btn btn-ghost" href="tel:${C.phoneRaw}">${ic("phone")} ${C.phone}</a></div>
    </div></div></section>`;
  const vidsAll = [
    ...D.machines.map((m) => ({ id: m.video, t: m.name, cat: m.cat })),
    ...D.extraVideos.map((v) => ({ id: v.video, t: v.title, cat: "khac" })),
  ];

  // ---------- products ----------
  if (page === "products") {
    const q = new URLSearchParams(location.search);
    const st = { cat: q.get("cat") || "all", colors: +(q.get("colors") || 0), auto: "all", text: "" };
    main.innerHTML = head("Máy in Flexo", "Máy in 1–4 màu cho từng loại sản phẩm. Giá thay đổi theo cấu hình, liên hệ để được báo giá.", ["<span>Sản phẩm</span>"]) + `
      <section class="sec" style="padding-top:40px"><div class="wrap">
        <div class="toolbar">
          <label class="search">${ic("search")}<input id="q" type="search" placeholder="Tìm máy: khăn lạnh, túi nilon, 2 màu…" aria-label="Tìm máy"></label>
          <div class="seg" id="colors" role="group" aria-label="Số màu"></div>
          <div class="seg" id="auto" role="group" aria-label="Mức tự động"></div>
        </div>
        <div class="chips" id="cats" role="group" aria-label="Sản phẩm cần in" style="margin-bottom:24px"></div>
        <p class="count" id="count" aria-live="polite"></p>
        <div class="grid" id="grid"></div>
      </div></section>` + ctaBand();
    $("#cats").innerHTML = [{ id: "all", short: "Tất cả" }, ...D.categories].map((c) => `<button class="chip" data-cat="${c.id}">${c.short} <span class="n">${c.id === "all" ? D.machines.length : D.machines.filter((m) => m.cat === c.id).length}</span></button>`).join("");
    $("#colors").innerHTML = `<span>Số màu</span>` + [0, 1, 2, 3, 4].map((n) => `<button data-c="${n}">${n || "Tất cả"}</button>`).join("");
    $("#auto").innerHTML = `<span>Vận hành</span>` + ["all", "Tự động", "Bán tự động"].map((a) => `<button data-a="${a}">${a === "all" ? "Tất cả" : a}</button>`).join("");
    const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
    const render = () => {
      const t = norm(st.text.trim());
      const list = D.machines.filter((m) => (st.cat === "all" || m.cat === st.cat) && (!st.colors || m.colors === st.colors) && (st.auto === "all" || m.auto === st.auto)
        && (!t || norm(`${m.name} ${catOf(m.cat).name} ${m.colors} mau ${m.tech}`).includes(t)));
      $("#grid").innerHTML = list.length ? list.map(card).join("") : `<div class="empty">Chưa có máy phù hợp. Công ty nhận <b>chế tạo theo yêu cầu</b>, <a href="lien-he.html#bao-gia" style="color:var(--blue);font-weight:600">gửi yêu cầu</a> hoặc <button class="linkbtn" id="reset">xóa bộ lọc</button>.</div>`;
      $("#count").innerHTML = `<b>${list.length}</b> / ${D.machines.length} dòng máy`;
      $$("#cats .chip").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === st.cat));
      $$("#colors button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.c === st.colors));
      $$("#auto button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.a === st.auto));
    };
    main.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.cat) st.cat = b.dataset.cat;
      else if (b.dataset.c !== undefined) st.colors = +b.dataset.c;
      else if (b.dataset.a) st.auto = b.dataset.a;
      else if (b.id === "reset") { Object.assign(st, { cat: "all", colors: 0, auto: "all", text: "" }); $("#q").value = ""; }
      else return;
      render();
    });
    $("#q").addEventListener("input", (e) => { st.text = e.target.value; render(); });
    render();
  }

  // ---------- parts ----------
  if (page === "parts") {
    main.innerHTML = head("Phụ tùng máy in Flexo", "Trục phim in, bộ trục lấy mực, dao gạt mực 30 mm và 50 mm, băng keo dán bản. Bán tại xưởng Bình Chánh.", ["<span>Phụ tùng</span>"]) + `
      <section class="sec" style="padding-top:40px"><div class="wrap">
        <div class="parts-grid">${PARTS.map(([f, w, h, i, n, d]) => `
          <article class="pcard"><div class="pimg">${photo(f, w, h, n)}<span class="ic">${ic(i)}</span></div><div class="pbody"><h3>${n}</h3><p>${d}</p>
            <div class="pcard-ctas"><a class="btn btn-blue btn-sm" href="${zalo}" target="_blank" rel="noopener">${ic("message")} Hỏi giá qua Zalo</a><a class="btn btn-line btn-sm" href="#bao-gia" data-part="${n}">Gửi yêu cầu</a></div></div></article>`).join("")}
        </div>
        <span class="note">${ic("alert")} Bộ trục lấy mực chưa có ảnh; loại khác: gọi hoặc nhắn Zalo để hỏi</span>
      </div></section>
      <section id="bao-gia"><div class="wrap"><div class="quote">
        <div><div class="kicker" style="color:#ff9ea2">Phụ tùng</div><h2>Cần phụ tùng cho máy của bạn?</h2><p>Gửi tên phụ tùng, khổ máy hoặc ảnh chụp bộ phận cần thay qua Zalo để được báo giá nhanh nhất.</p>
          <div class="direct"><a class="btn btn-red" href="tel:${C.phoneRaw}">${ic("phone")} ${C.phone}</a><a class="btn btn-ghost" href="${zalo}" target="_blank" rel="noopener">${ic("message")} Gửi ảnh qua Zalo</a></div></div>
        <div>${quoteForm()}</div></div></div></section>`;
    main.addEventListener("click", (e) => {
      const a = e.target.closest("[data-part]"); if (!a) return;
      const ta = $("#bao-gia textarea"); ta.value = `Cần báo giá: ${a.dataset.part}. Máy đang dùng: `; setTimeout(() => ta.focus(), 400);
    });
  }

  // ---------- video ----------
  if (page === "video") {
    const cats = [{ id: "all", short: "Tất cả" }, ...D.categories, { id: "khac", short: "Khác" }];
    main.innerHTML = head("Video máy chạy thực tế", "Quay tại xưởng, đăng trên kênh YouTube của công ty. Bấm để xem ngay trên trang.", ["<span>Video</span>"]) + `
      <section class="sec" style="padding-top:40px"><div class="wrap">
        <div class="filters"><div class="chips" id="vcats" role="group" aria-label="Lọc video">${cats.map((c) => `<button class="chip" data-v="${c.id}" aria-pressed="${c.id === "all"}">${c.short} <span class="n">${c.id === "all" ? vidsAll.length : vidsAll.filter((v) => v.cat === c.id).length}</span></button>`).join("")}</div>
          <a class="btn btn-red btn-sm" href="${C.youtube}" target="_blank" rel="noopener">${ic("video")} Kênh YouTube</a></div>
        <div class="vgrid" id="vgrid"></div>
      </div></section>` + ctaBand("Muốn xem máy chạy với mẫu của bạn?", "Hẹn lịch đến xưởng Bình Chánh, mang theo mẫu sản phẩm để chạy thử trực tiếp.");
    const render = (c) => {
      $("#vgrid").innerHTML = vidsAll.filter((v) => c === "all" || v.cat === c).map((v) => `<div class="vid">${yt(v.id, v.t)}<h3>${v.t}</h3></div>`).join("");
      $$("#vcats .chip").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === c));
    };
    $("#vcats").addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (b) render(b.dataset.v); });
    render("all");
  }

  // ---------- news list ----------
  if (page === "news") {
    const [first, ...rest] = D.posts;
    const meta = (p) => `<small>${ic("calendar")} ${p.date}</small>`;
    main.innerHTML = head("Tin tức – kiến thức in Flexo", "Kinh nghiệm chọn máy, vận hành và bảo dưỡng máy in.", ["<span>Tin tức</span>"]) + `
      <section class="sec" style="padding-top:40px"><div class="wrap">
        <a class="feat" href="bai-viet.html?id=${first.id}">${thumb(first.video, "")}<div>${meta(first)}<h2>${first.title}</h2><p>${first.excerpt}</p><span class="more">Đọc bài →</span></div></a>
        <div class="ngrid">${rest.map((p) => `<a class="ncard" href="bai-viet.html?id=${p.id}"><div class="ni">${thumb(p.video, "")}</div><div class="nb">${meta(p)}<h3>${p.title}</h3><p>${p.excerpt}</p></div></a>`).join("")}</div>
        <span class="note">${ic("alert")} Bài viết mẫu, nhân viên công ty tự đăng bài từ trang quản trị</span>
      </div></section>`;
  }

  // ---------- single post ----------
  if (page === "post") {
    const p = D.posts.find((x) => x.id === new URLSearchParams(location.search).get("id")) || D.posts[0];
    document.title = `${p.title} – Quang Minh Đạt`;
    const list = p.id === "bao-duong-may-in-flexo";
    main.innerHTML = head(p.title, "", [`<a href="tin-tuc.html">Tin tức</a>`]) + `
      <section class="sec" style="padding-top:40px"><div class="wrap post-wrap">
        <article class="prose"><p class="pmeta">${ic("calendar")} ${p.date} · Quang Minh Đạt</p>
          <p class="lead">${p.excerpt}</p>
          ${yt(p.video, p.title)}
          ${list ? `<ol>${p.body.map((t) => `<li>${t}</li>`).join("")}</ol>` : p.body.map((t) => `<p>${t}</p>`).join("")}
          <span class="note">${ic("alert")} Bài viết mẫu, công ty sẽ viết nội dung thật</span>
        </article>
        <aside class="side">
          <div class="panel"><h3>Cần tư vấn chọn máy?</h3><p>Gọi hoặc nhắn Zalo, kỹ thuật viên trả lời trong giờ làm việc.</p>
            <a class="btn btn-red" href="tel:${C.phoneRaw}">${ic("phone")} ${C.phone}</a><a class="btn btn-line" href="${zalo}" target="_blank" rel="noopener">${ic("message")} Nhắn Zalo</a></div>
          <div class="panel"><h3>Bài khác</h3>${D.posts.filter((x) => x !== p).map((x) => `<a class="post" href="bai-viet.html?id=${x.id}">${thumb(x.video, "")}<div><small>${x.date}</small><h3>${x.title}</h3></div></a>`).join("")}</div>
        </aside>
      </div></section>`;
  }

  // ---------- about ----------
  if (page === "about") {
    main.innerHTML = head("Về Quang Minh Đạt", `Thiết kế và chế tạo máy in Flexo tại TP. Hồ Chí Minh từ năm ${C.founded}.`, ["<span>Giới thiệu</span>"]) + `
      <section class="sec" style="padding-top:56px"><div class="wrap about">
        <div><div class="kicker">Câu chuyện</div><h2>Máy in Flexo “made in Vietnam”</h2>
          <p>${C.fullName} (thương hiệu DAMECO) thành lập năm ${C.founded}, chuyên thiết kế và chế tạo máy in Flexo, máy in trục đồng cho các xưởng sản xuất khăn lạnh, khăn ướt, túi nilon, túi bánh mì, màng ép miệng ly, giấy và vải không dệt.</p>
          <p>Máy được thiết kế và lắp ráp tại xưởng ở Bình Chánh, phụ tùng bán ngay tại xưởng. Công ty nhận chế tạo máy theo yêu cầu riêng của từng khách hàng.</p>
          <span class="note">${ic("alert")} Đoạn giới thiệu mẫu, công ty sẽ viết lại theo câu chuyện thật</span></div>
        <div>${yt("PcAxmCDHRiQ", "Máy in Flexo 2 màu")}</div>
      </div></section>
      <section class="sec" style="padding-top:0"><div class="wrap">
        <div class="timeline">
          <div><b>${C.founded}</b><span>Thành lập công ty, xưởng tại Bình Chánh</span></div>
          <div><b>1–4 màu</b><span>Máy Flexo, máy kết hợp trục đồng</span></div>
          <div><b>Làm theo mẫu</b><span>Khổ in, số màu, bộ phận đổi theo sản phẩm của khách</span></div>
          <div><b>In thử tại xưởng</b><span>Khách mang mẫu đến xem máy chạy trước khi đặt</span></div>
        </div>
      </div></section>
      <section class="sec" style="padding-top:0"><div class="wrap">
        <div class="sec-head"><div><div class="kicker">Thế mạnh</div><h2>Vì sao khách chọn Quang Minh Đạt</h2></div></div>
        <div class="bento" id="bento"></div>
      </div></section>
      <section class="sec" style="padding-top:0"><div class="wrap">
        <div class="sec-head"><div><div class="kicker">Hình ảnh</div><h2>Xưởng và đội ngũ</h2></div></div>
        <div class="gallery real-gal">${[["w-wide", 1800, 810, "Xưởng sản xuất tại Bình Chánh"], ["w-machine", 1050, 1400, "Máy in đang lắp ráp"], ["w-line", 630, 1400, "Máy hoàn thiện trong xưởng"], ["m2-studio-b", 886, 1400, "Máy in Flexo 2 màu bán tự động"]].map(([f, w, h, t]) => `<figure>${photo(f, w, h, t)}</figure>`).join("")}</div>
        <span class="note">${ic("alert")} Còn thiếu ảnh đội ngũ kỹ thuật và ảnh bàn giao máy</span>
      </div></section>` + ctaBand("Đến xưởng xem máy chạy", `${C.address}. Gọi trước để được hẹn giờ.`);
    $("#bento").innerHTML = STRENGTHS.map(([i, t, p], k) => `<div class="tile${k === 1 ? " red" : ""}"><div class="ic">${ic(i)}</div><h3>${t}</h3><p>${p}</p></div>`).join("");
    $("#bento").classList.add("b3");
  }

  // ---------- jobs ----------
  if (page === "jobs") {
    main.innerHTML = head("Tuyển dụng", "Cùng chế tạo máy in Flexo “made in Vietnam”. Môi trường xưởng thực tế, được đào tạo nghề, thu nhập theo năng lực.", [`<a href="gioi-thieu.html">Giới thiệu</a>`, "<span>Tuyển dụng</span>"]) + `
      <section class="sec" style="padding-top:40px"><div class="wrap">
        <div class="jobs">${D.jobs.map((j, i) => `
          <details class="job"${i === 0 ? " open" : ""}><summary><div><h3>${j.title}</h3><div class="mc-specs"><span>${ic("briefcase")} ${j.type}</span><span>${ic("pin")} ${j.place}</span></div></div><span class="btn btn-line btn-sm">Xem &amp; ứng tuyển</span></summary>
            <div class="job-body"><p>${j.desc}</p>
              <form class="form" data-apply><label>Họ tên<input required autocomplete="name"></label><label>Số điện thoại<input required type="tel" inputmode="tel" autocomplete="tel"></label>
                <label class="full">Kinh nghiệm (ngắn gọn)<textarea placeholder="VD: 3 năm lắp ráp máy bao bì"></textarea></label>
                <button class="btn btn-red full" type="submit">Gửi hồ sơ</button><small>Hoặc gọi ${C.phone} để hẹn phỏng vấn.</small></form></div></details>`).join("")}
        </div>
        <span class="note">${ic("alert")} Vị trí mẫu, công ty cập nhật vị trí thật từ trang quản trị</span>
      </div></section>`;
    main.addEventListener("submit", (e) => { if (!e.target.matches("[data-apply]")) return; e.preventDefault(); e.target.reset(); toast("Bản demo: hồ sơ ứng tuyển sẽ gửi về Gmail công ty."); });
  }

  // ---------- contact ----------
  if (page === "contact") {
    const map = "https://www.google.com/maps?q=167+H%C6%B0%C6%A1ng+l%E1%BB%99+11,+B%C3%ACnh+Ch%C3%A1nh,+H%E1%BB%93+Ch%C3%AD+Minh&output=embed";
    main.innerHTML = head("Liên hệ & báo giá", "Gọi, nhắn Zalo hoặc gửi yêu cầu. Có thể hẹn lịch đến xưởng xem máy chạy thử.", ["<span>Liên hệ</span>"]) + `
      <section class="sec" style="padding-top:40px"><div class="wrap">
        <div class="cgrid">
          <a class="ccard hot" href="tel:${C.phoneRaw}">${ic("phone")}<span>Hotline</span><b>${C.phone}</b></a>
          <a class="ccard" href="${zalo}" target="_blank" rel="noopener">${ic("message")}<span>Zalo</span><b>${C.phone}</b></a>
          <a class="ccard" href="mailto:${C.email}">${ic("mail")}<span>Email</span><b class="sm">${C.email}</b></a>
          <div class="ccard">${ic("clock")}<span>Giờ làm việc</span><b>${C.hours}</b></div>
        </div>
        <div class="contact">
          <div class="panel"><h2>${C.fullName}</h2>
            <p class="ci">${ic("pin")} ${C.address}</p><p class="ci">${ic("receipt")} MST ${C.taxCode}</p>
            <div class="map"><iframe loading="lazy" title="Bản đồ đến xưởng Quang Minh Đạt" referrerpolicy="no-referrer-when-downgrade" src="${map}"></iframe></div>
            <a class="btn btn-line btn-sm" href="https://www.google.com/maps/dir/?api=1&destination=167+H%C6%B0%C6%A1ng+l%E1%BB%99+11+B%C3%ACnh+Ch%C3%A1nh" target="_blank" rel="noopener">${ic("map")} Chỉ đường</a>
            <span class="note">${ic("alert")} Ghim bản đồ tìm theo địa chỉ, sẽ thay bằng Google Maps chính thức của công ty</span></div>
          <div id="bao-gia"><h2 style="font-size:26px;margin-bottom:6px">Gửi yêu cầu báo giá</h2><p style="color:var(--muted);margin-bottom:16px">Kỹ thuật viên gọi lại tư vấn chọn máy phù hợp.</p>${quoteForm()}</div>
        </div>
      </div></section>`;
    // extra fields only on the contact page: province, colours, visit booking
    $("#bao-gia [data-quote] label.full").insertAdjacentHTML("beforebegin", `
      <label>Tỉnh / thành phố<input name="province" placeholder="TP. Hồ Chí Minh"></label>
      <label>Số màu cần in<select name="colors"><option>Chưa rõ</option><option>1 màu</option><option>2 màu</option><option>3 màu</option><option>4 màu</option></select></label>`);
    $("#bao-gia [data-quote] button").insertAdjacentHTML("beforebegin", `<label class="full check"><input type="checkbox" name="visit"> Tôi muốn hẹn lịch đến xưởng xem máy chạy thử</label>`);
  }

  if (window.hydrateIcons) window.hydrateIcons();
})();

// demo-only switcher between the preview options
document.body.appendChild(Object.assign(document.createElement("script"), { src: "../v1/assets/demo-nav.js" }));
