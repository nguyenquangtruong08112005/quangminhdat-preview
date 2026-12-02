(function () {
  const D = window.DAMECO;
  const icon = window.icon;
  const C = D.company;
  const $ = (s, el = document) => el.querySelector(s);
  const catName = (id) => (D.categories.find((c) => c.id === id) || {}).short || "";
  const thumb = (v) => `https://i.ytimg.com/vi/${v}/hqdefault.jpg`;
  const page = document.body.dataset.page;

  // ---------- header / footer ----------
  const nav = [
    ["index.html", "Trang chủ", "home"],
    ["san-pham.html", "Sản phẩm", "products"],
    ["phu-tung.html", "Phụ tùng", "parts"],
    ["video.html", "Video", "video"],
    ["tin-tuc.html", "Tin tức", "news"],
    ["gioi-thieu.html", "Giới thiệu", "about"],
    ["lien-he.html", "Liên hệ", "contact"],
  ];
  const active = (k) => k === page || (k === "products" && page === "detail");
  const logo = (dark) => `
    <a class="logo${dark ? " dark" : ""}" href="index.html">
      <span class="mark">${window.damecoLogo()}</span>
      <span class="name"><small>Công ty TNHH Cơ điện tử</small>QUANG MINH ĐẠT</span>
    </a>`;

  const header = `
  <div class="sample">${icon("alert")} Bản demo giao diện — thông số, hình ảnh là <b>dữ liệu mẫu</b>, sẽ thay bằng thông tin thật của công ty.</div>
  <div class="topbar"><div class="wrap">
    <span>${icon("factory")}Sản xuất máy in Flexo tại Việt Nam — chế tạo theo yêu cầu</span>
    <span>Hotline / Zalo: <b>${C.phone}</b><span class="hide-sm"> &nbsp;·&nbsp; ${C.hours}</span></span>
  </div></div>
  <header class="site"><div class="wrap">
    ${logo()}
    <nav class="main">${nav.map(([h, t, k]) => `<a href="${h}" class="${active(k) ? "active" : ""}">${t}</a>`).join("")}</nav>
    <div class="hdr-cta"><a class="btn btn-primary" href="lien-he.html#bao-gia">Nhận báo giá</a></div>
    <button class="menu-btn" aria-label="Menu">${icon("menu")}</button>
  </div></header>`;

  const mapQ = encodeURIComponent(C.address);
  const footer = `
  <footer class="site"><div class="wrap">
    <div class="cols">
      <div>${logo(true)}
        <p>Thiết kế, chế tạo máy in Flexo, máy in trục đồng cho ngành khăn lạnh, túi nilon, bao bì giấy. Thành lập năm ${C.founded}, máy sản xuất tại Việt Nam, bán phụ tùng tại xưởng.</p>
        <p class="legal">${C.fullName}<br>MST ${C.taxCode}</p>
        <div class="social"><a href="${C.facebook}" target="_blank" rel="noopener" title="Facebook" aria-label="Facebook">${icon("facebook")}</a><a href="${C.youtube}" target="_blank" rel="noopener" title="YouTube" aria-label="YouTube">${icon("play")}</a><a href="https://zalo.me/${C.phoneRaw}" target="_blank" rel="noopener" title="Zalo">Zalo</a></div></div>
      <div><h4>Máy in Flexo</h4><ul>${D.categories.map((c) => `<li><a href="san-pham.html?cat=${c.id}">${c.short}</a></li>`).join("")}<li><a href="san-pham.html">Tất cả máy</a></li></ul></div>
      <div><h4>Thông tin</h4><ul><li><a href="phu-tung.html">Phụ tùng máy in</a></li><li><a href="video.html">Video máy chạy</a></li><li><a href="tin-tuc.html">Tin tức – kiến thức</a></li><li><a href="gioi-thieu.html">Giới thiệu</a></li><li><a href="lien-he.html">Liên hệ</a></li><li><a href="admin.html">Trang quản trị (demo)</a></li></ul></div>
      <div><h4>Liên hệ</h4>
        <a class="foot-tel" href="tel:${C.phoneRaw}">${icon("phone")}${C.phone}</a>
        <ul>
          <li>${icon("pin")}<span>${C.address}</span></li>
          <li>${icon("clock")}<span>${C.hours}</span></li>
          <li>${icon("mail")}<span>${C.email}</span></li>
        </ul>
        <div class="foot-btns"><a class="z" href="https://zalo.me/${C.phoneRaw}" target="_blank" rel="noopener">Nhắn Zalo</a><a class="q" href="lien-he.html#bao-gia">Nhận báo giá</a></div></div>
    </div>
    ${page === "contact" ? "" : `<div class="foot-map"><iframe loading="lazy" title="Bản đồ xưởng Quang Minh Đạt" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${mapQ}&output=embed"></iframe><a class="btn btn-primary" href="https://www.google.com/maps/dir/?api=1&destination=${mapQ}" target="_blank" rel="noopener">${icon("pin")} Chỉ đường đến xưởng</a></div>`}
    <div class="bottom">© 2026 ${C.fullName} · MST ${C.taxCode}. Mockup giao diện.</div>
  </div></footer>
  <div class="float">
    <a class="yt" href="${C.youtube}" target="_blank" rel="noopener" title="Kênh YouTube" aria-label="Kênh YouTube">${icon("play")}</a>
    <a class="fb" href="${C.facebook}" target="_blank" rel="noopener" title="Facebook" aria-label="Facebook">${icon("facebook")}</a>
    <a class="zalo" href="https://zalo.me/${C.phoneRaw}" target="_blank" rel="noopener" title="Chat Zalo">Zalo</a>
    <a class="call" href="tel:${C.phoneRaw}" title="Gọi ngay" aria-label="Gọi ${C.phone}">${icon("phone")}<span>${C.phone}</span></a>
  </div>
  <nav class="dock" aria-label="Liên hệ nhanh"><a class="call" href="tel:${C.phoneRaw}">${icon("phone")}Gọi</a><a class="zalo" href="https://zalo.me/${C.phoneRaw}" target="_blank" rel="noopener">${icon("message")}Zalo</a><a class="quote" href="lien-he.html#bao-gia">Báo giá</a></nav>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);
  $(".menu-btn").addEventListener("click", () => $("header.site").classList.toggle("open"));

  // ---------- helpers ----------
  const card = (m) => `
    <a class="card" href="may.html?id=${m.id}">
      <div class="thumb"><img loading="lazy" src="${thumb(m.video)}" alt="${m.name}" onerror="this.remove()">
        ${m.tag ? `<span class="tag">${m.tag}</span>` : ""}<span class="play">${icon("play")}Video</span></div>
      <div class="body">
        <h3>${m.name}</h3>
        <div class="chips"><span class="chip">${m.colors} màu</span><span class="chip">Khổ ${m.width}mm</span><span class="chip">${m.auto}</span></div>
        <div class="foot"><span class="price">Liên hệ báo giá</span><span>Xem chi tiết →</span></div>
      </div>
    </a>`;
  const vid = (v, t) => `
    <div class="vid" data-v="${v}"><div class="thumb"><img loading="lazy" src="${thumb(v)}" alt="" onerror="this.remove()"><span class="play">${icon("play")}Xem</span></div><p>${t}</p></div>`;
  const embed = (v, auto) => `<iframe src="https://www.youtube-nocookie.com/embed/${v}?rel=0${auto ? "&autoplay=1" : ""}" title="Video máy in" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  window.DM = { card, vid, embed, thumb, catName };

  // play video inline when a .vid tile is clicked
  document.addEventListener("click", (e) => {
    const v = e.target.closest(".vid");
    if (!v || v.dataset.playing) return;
    v.dataset.playing = 1;
    v.querySelector(".thumb").outerHTML = `<div class="media" style="border-radius:0">${embed(v.dataset.v, true)}</div>`;
  });

  // fake form submit
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("form.demo");
    if (!f) return;
    e.preventDefault();
    const ok = f.querySelector(".ok");
    if (ok) ok.style.display = "block";
    f.querySelectorAll("input,textarea").forEach((i) => (i.value = ""));
  });

  // category tabs + machine grid (home)
  const tabsGrid = (tabsEl, gridEl) => {
    const tabs = [["all", "Tất cả máy"], ...D.categories.map((c) => [c.id, c.short])];
    tabsEl.innerHTML = tabs.map(([id, t], i) => {
      const n = id === "all" ? D.machines.length : D.machines.filter((m) => m.cat === id).length;
      return `<button data-cat="${id}" class="${i ? "" : "on"}">${t} <span>${n}</span></button>`;
    }).join("");
    const show = (cat) => (gridEl.innerHTML = D.machines.filter((m) => cat === "all" || m.cat === cat).map(card).join(""));
    tabsEl.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      tabsEl.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      show(b.dataset.cat);
    });
    show("all");
  };

  // ---------- page: home ----------
  if (page === "home") {
    tabsGrid($("#cat-tabs"), $("#machines"));
    $("#videos").innerHTML = D.extraVideos.map((x) => vid(x.video, x.title)).join("");
  }

  // ---------- page: catalog ----------
  if (page === "products") {
    const params = new URLSearchParams(location.search);
    const fCat = $("#f-cat"), fCol = $("#f-colors"), fAuto = $("#f-auto");
    fCat.innerHTML = D.categories.map((c) => `<label><input type="checkbox" value="${c.id}" ${params.get("cat") === c.id ? "checked" : ""}> ${c.short}</label>`).join("");
    fCol.innerHTML = [1, 2, 3, 4].map((n) => `<label><input type="checkbox" value="${n}"> ${n} màu</label>`).join("");
    fAuto.innerHTML = ["Bán tự động", "Tự động", "Bám hình tự động"].map((a) => `<label><input type="checkbox" value="${a}"> ${a}</label>`).join("");
    const vals = (el) => [...el.querySelectorAll("input:checked")].map((i) => i.value);
    const render = () => {
      const cats = vals(fCat), cols = vals(fCol).map(Number), autos = vals(fAuto);
      const q = $("#q").value.trim().toLowerCase();
      const list = D.machines.filter((m) =>
        (!cats.length || cats.includes(m.cat)) && (!cols.length || cols.includes(m.colors)) &&
        (!autos.length || autos.includes(m.auto)) && (!q || m.name.toLowerCase().includes(q)));
      $("#count").textContent = `${list.length} mẫu máy`;
      $("#list").innerHTML = list.length ? list.map(card).join("") : `<div class="empty">Không có máy phù hợp. Gọi <b>${C.phone}</b> để được tư vấn máy theo yêu cầu.</div>`;
    };
    document.querySelectorAll(".filters input").forEach((i) => i.addEventListener("change", render));
    $("#q").addEventListener("input", render);
    $("#reset").addEventListener("click", () => { document.querySelectorAll(".filters input").forEach((i) => (i.checked = false)); $("#q").value = ""; render(); });
    render();
  }

  // ---------- page: video ----------
  if (page === "video") {
    const all = [...D.machines.map((m) => ({ video: m.video, title: m.name, cat: m.cat })), ...D.extraVideos.map((x) => ({ ...x, cat: "khac" }))];
    const tabs = $("#vid-tabs");
    tabs.innerHTML = [["all", "Tất cả"], ...D.categories.map((c) => [c.id, c.short]), ["khac", "Khác"]]
      .map(([id, t], i) => `<button data-cat="${id}" class="${i ? "" : "on"}">${t}</button>`).join("");
    const show = (cat) => ($("#videos").innerHTML = all.filter((x) => cat === "all" || x.cat === cat).map((x) => vid(x.video, x.title)).join(""));
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      tabs.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      show(b.dataset.cat);
    });
    show("all");
  }

  // ---------- page: parts ----------
  if (page === "parts") {
    $("#parts").innerHTML = D.parts.map((p) => `
      <div class="part"><div class="part-img"><img src="${p.photo}" width="${p.w}" height="${p.h}" alt="${p.name}" loading="lazy" decoding="async"><span class="ic">${icon(p.icon)}</span></div><h3>${p.name}</h3><p>${p.desc}</p>
        <div class="part-actions"><a class="btn btn-ghost" href="https://zalo.me/${C.phoneRaw}" target="_blank" rel="noopener">Hỏi giá qua Zalo</a></div></div>`).join("");
  }

  // ---------- page: news ----------
  if (page === "news") {
    $("#posts").innerHTML = D.posts.map((p) => `
      <a class="post" href="bai-viet.html?id=${p.id}"><div class="thumb"><img loading="lazy" src="${thumb(p.video)}" alt="" onerror="this.remove()"></div>
        <div class="body"><span class="date">${icon("calendar")} ${p.date}</span><h3>${p.title}</h3><p>${p.excerpt}</p><span class="more">Đọc tiếp →</span></div></a>`).join("");
  }

  // ---------- page: single post ----------
  if (page === "post") {
    const p = D.posts.find((x) => x.id === new URLSearchParams(location.search).get("id")) || D.posts[0];
    document.title = p.title + " – Quang Minh Đạt";
    $("#post-title").textContent = p.title;
    $("#post-crumb").textContent = p.title;
    $("#post").innerHTML = `<p class="date">${icon("calendar")} ${p.date}</p>
      <div class="media"><iframe src="https://www.youtube-nocookie.com/embed/${p.video}?rel=0" title="${p.title}" allowfullscreen loading="lazy"></iframe></div>
      ${p.body.map((t) => `<p>${t}</p>`).join("")}
      <p class="note-confirm">Bài viết mẫu, công ty sẽ tự viết và đăng bài thật từ trang quản trị.</p>
      <p><a class="btn btn-primary" href="tin-tuc.html">← Tất cả bài viết</a></p>`;
  }

  // ---------- page: jobs ----------
  if (page === "jobs") {
    $("#jobs").innerHTML = D.jobs.map((j) => `
      <div class="job"><div><h3>${j.title}</h3><div class="chips"><span class="chip">${j.type}</span><span class="chip">${j.place}</span></div><p>${j.desc}</p></div>
        <a class="btn btn-primary" href="tel:${C.phoneRaw}">Ứng tuyển</a></div>`).join("");
  }

  // ---------- page: detail ----------
  if (page === "detail") {
    const id = new URLSearchParams(location.search).get("id");
    const m = D.machines.find((x) => x.id === id) || D.machines[0];
    document.title = `${m.name} – Quang Minh Đạt`;
    $("#crumb-cat").textContent = catName(m.cat);
    $("#crumb-cat").href = `san-pham.html?cat=${m.cat}`;
    $("#crumb-name").textContent = m.name;
    $("#media").innerHTML = embed(m.video);
    $("#name").textContent = m.name;
    $("#quick").innerHTML = [["Số màu in", `${m.colors} màu`], ["Khổ in tối đa", `${m.width} mm`], ["Công nghệ", m.tech], ["Mức tự động", m.auto]]
      .map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join("");
    $("#spec").innerHTML = [
      ["Model", `QMD-${m.id.toUpperCase().slice(0, 12)}`], ["Số màu in", `${m.colors} màu`], ["Khổ in tối đa", `${m.width} mm`],
      ["Chiều dài bước in", "190 – 380 mm"], ["Tốc độ in", m.speed], ["Công nghệ in", m.tech], ["Mức tự động", m.auto],
      ["Vật liệu in", "Màng PE, PP, BOPP, OPP, giấy, vải không dệt"], ["Loại mực", "Mực nước / mực dầu"],
      ["Nguồn điện", "220V / 380V – 3 pha"], ["Công suất", "3 – 5 kW"], ["Kích thước máy (D×R×C)", "2.200 × 1.100 × 1.500 mm"],
      ["Trọng lượng", "~ 650 kg"], ["Bảo hành", "Theo chính sách công ty"], ["Thời gian giao máy", "Liên hệ"],
    ].map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join("");
    $("#f-machine").value = m.name;
    const related = D.machines.filter((x) => x.cat === m.cat && x.id !== m.id).slice(0, 4);
    $("#related").innerHTML = (related.length ? related : D.machines.slice(0, 4)).map(card).join("");
    document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll(".tabs button, .tab").forEach((x) => x.classList.remove("on"));
      b.classList.add("on"); $("#" + b.dataset.t).classList.add("on");
    }));
  }

  // select options for quote forms
  document.querySelectorAll("select[data-machines]").forEach((s) => {
    s.innerHTML = `<option value="">— Chọn loại máy / sản phẩm cần in —</option>` +
      D.categories.map((c) => `<optgroup label="${c.name}">${D.machines.filter((m) => m.cat === c.id).map((m) => `<option>${m.name}</option>`).join("")}</optgroup>`).join("") +
      `<option>Phụ tùng máy in</option><option>Máy theo yêu cầu riêng</option>`;
  });
})();

// demo-only switcher between the preview options
document.body.appendChild(Object.assign(document.createElement("script"), { src: "../v1/assets/demo-nav.js" }));
