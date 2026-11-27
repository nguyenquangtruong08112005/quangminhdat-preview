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
  const logo = `<a class="logo" href="index.html" aria-label="Trang chủ Quang Minh Đạt"><span class="mark">${C.logo}</span><span class="nm"><small>Công ty TNHH Cơ điện tử</small><b>QUANG MINH ĐẠT</b></span></a>`;
  const NAV = [
    ["Trang chủ", "index.html", "home"],
    ["Sản phẩm", "index.html#may", "products"],
    ["Phụ tùng", V1 + "phu-tung.html"],
    ["Video", V1 + "video.html"],
    ["Tin tức", V1 + "tin-tuc.html"],
    ["Giới thiệu", V1 + "gioi-thieu.html"],
    ["Liên hệ", "#bao-gia"],
  ];
  document.body.insertAdjacentHTML("afterbegin", `
    <header class="hdr" id="hdr"><div class="wrap">
      ${logo}
      <nav class="nav" id="nav" aria-label="Menu chính">${NAV.map(([t, h, k]) => `<a href="${h}"${k && k === (page === "detail" ? "products" : page) ? ' class="on"' : ""}>${t}</a>`).join("")}</nav>
      <a class="hdr-call" href="tel:${C.phoneRaw}">${ic("phone")} ${C.phone}</a>
      <button class="burger" id="burger" aria-label="Mở menu" aria-expanded="false">${ic("menu")}</button>
    </div></header>`);
  document.body.insertAdjacentHTML("beforeend", `
    <footer class="ftr"><div class="wrap">
      <div class="cols">
        <div>${logo}<p>${C.fullName}. Thiết kế và chế tạo máy in flexo 1–4 màu tại TP. Hồ Chí Minh từ ${C.founded}.</p></div>
        <div><h4>Sản phẩm</h4><ul>${D.categories.map((c) => `<li><a href="index.html?cat=${c.id}#may">${c.short}</a></li>`).join("")}</ul></div>
        <div><h4>Công ty</h4><ul>
          <li><a href="${V1}gioi-thieu.html">Giới thiệu</a></li><li><a href="${V1}phu-tung.html">Phụ tùng – vật tư</a></li>
          <li><a href="${V1}video.html">Video máy chạy</a></li><li><a href="${V1}tin-tuc.html">Tin tức</a></li><li><a href="${V1}tuyen-dung.html">Tuyển dụng</a></li></ul></div>
        <div><h4>Liên hệ</h4><ul>
          <li class="ci">${ic("pin")}<span>${C.address}</span></li>
          <li class="ci">${ic("phone")}<a href="tel:${C.phoneRaw}">${C.phone} (Zalo)</a></li>
          <li class="ci">${ic("mail")}<a href="mailto:${C.email}">${C.email}</a></li>
          <li class="ci">${ic("clock")}<span>${C.hours}</span></li></ul></div>
      </div>
      <div class="bottom"><span>© ${new Date().getFullYear()} ${C.fullName} · MST ${C.taxCode}</span>
        <span><a href="${C.youtube}" target="_blank" rel="noopener">YouTube</a> · <a href="${C.facebook}" target="_blank" rel="noopener">Facebook</a> · <a href="${zalo}" target="_blank" rel="noopener">Zalo</a></span></div>
    </div></footer>
    <div class="fab"><a class="zalo" href="${zalo}" target="_blank" rel="noopener" aria-label="Nhắn Zalo">Zalo</a><a class="call" href="tel:${C.phoneRaw}" aria-label="Gọi ${C.phone}">${ic("phone")}</a></div>
    <div class="ver">Phương án 2 · <a href="${V1}">xem phương án 1</a></div>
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
      if (filter) { state.colors = n; state.cat = "all"; render(); }
    }
    $("#inks").addEventListener("click", (e) => { const b = e.target.closest("[data-ink]"); if (b) setInk(+b.dataset.ink); });
    $("#stage-cap").addEventListener("click", () => { state.colors = ink; state.cat = "all"; render(); });
    setInk(ink, false);

    const fallback = () => {
      $("#stage-3d").innerHTML = `<div class="stage-fallback">${thumb(D.machines[0].video, D.machines[0].name)}</div>`;
      $("#stage-hint").remove();
    };
    const webgl = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } })();
    if (webgl) {
      Promise.all([import("./press3d.js"), document.fonts ? document.fonts.ready : null])
        .then(([mod]) => { press = mod.createPress($("#stage-3d"), { colors: ink }); window.__press = press; })
        .catch((err) => { console.warn("3D không tải được, dùng ảnh thay thế:", err); fallback(); });
    } else fallback();

    // strengths
    const S = [
      ["factory", "Sản xuất tại Việt Nam", "Tự thiết kế cơ khí, điện, điều khiển và lắp ráp tại xưởng Bình Chánh."],
      ["wrench", "Chế tạo theo yêu cầu", "Điều chỉnh khổ in, số màu, bộ phận theo sản phẩm của khách."],
      ["thumbsUp", "Dễ sử dụng", "Thiết kế đơn giản, công nhân làm quen nhanh."],
      ["package", "Phụ tùng có sẵn", "Không phải chờ nhập khẩu khi cần thay thế."],
      ["tag", "Giá hợp lý", "Rẻ hơn máy nhập khẩu cùng tính năng."],
      ["shield", "Hậu mãi tận tâm", "Lắp đặt, hướng dẫn vận hành, bảo hành, hỗ trợ kỹ thuật nhanh."],
    ];
    $("#bento").innerHTML =
      `<div class="tile big">${thumb("PXKbq3YgRm8", "Máy in tại xưởng")}<div class="ic">${ic(S[0][0])}</div><h3>${S[0][1]}</h3><p>${S[0][2]} Khách có thể đến xưởng xem máy chạy với mẫu của mình.</p></div>` +
      S.slice(1).map(([i, t, p], k) => `<div class="tile${k === 0 ? " red" : k === 4 ? " wide" : ""}"><div class="ic">${ic(i)}</div><h3>${t}</h3><p>${p}</p></div>`).join("") +
      `<div class="tile wide visit"><div class="ic">${ic("map")}</div><h3>Hẹn lịch đến xưởng xem máy chạy</h3><p>${C.address}. Mang mẫu sản phẩm của bạn để chạy thử.</p><a class="btn btn-red btn-sm" href="#bao-gia">Đặt lịch xem máy</a></div>`;

    // videos rail
    const vids = [...D.machines.slice(0, 5).map((m) => ({ id: m.video, t: m.name })), ...D.extraVideos.map((v) => ({ id: v.id || v.video || v, t: v.title || "Video máy chạy thực tế" }))];
    $("#rail").innerHTML = vids.map((v) => `<div class="vid">${yt(v.id, v.t)}<h3>${v.t}</h3></div>`).join("");
    $$("[data-rail]").forEach((b) => b.addEventListener("click", () => { const r = $("#rail"); r.scrollBy({ left: (+b.dataset.rail) * r.clientWidth * 0.8, behavior: "smooth" }); }));

    // parts + news
    $("#parts").innerHTML = D.parts.map((p) => `<div class="part">${ic(p.icon)}<div><b>${p.name}</b><span>${p.desc}</span></div></div>`).join("");
    $("#posts").innerHTML = D.posts.map((p) => `<a class="post" href="${V1}tin-tuc.html">${thumb(p.video, "")}<div><small>${p.date}</small><h3>${p.title}</h3></div></a>`).join("");

    $("#quote-form").innerHTML = quoteForm();
  }

  // =====================================================================
  if (page === "detail") {
    const id = new URLSearchParams(location.search).get("id");
    const m = D.machines.find((x) => x.id === id) || D.machines[0];
    const cat = catOf(m.cat);
    document.title = `${m.name} – Quang Minh Đạt`;
    $("#crumb").innerHTML = `<a href="index.html">Trang chủ</a><span>/</span><a href="index.html?cat=${cat.id}#may">${cat.short}</a><span>/</span><span>${m.name}</span>`;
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

  if (window.hydrateIcons) window.hydrateIcons();
})();
