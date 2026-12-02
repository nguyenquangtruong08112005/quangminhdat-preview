// Phương án 4 · Workshop. Photo-led, condensed uppercase headlines, red only for actions.
(function () {
  const { D, C, $, $$, esc, cats, catName, img, video, specRows, machineOptions, tel, zalo } = window.L;

  $("#logo").innerHTML = L.logo();
  $("#top-tel").href = tel; $("#top-tel").setAttribute("aria-label", `Gọi ${C.phone}`);
  $("#top-tel").innerHTML = `${window.icon("phone")}<span>${C.phone}</span>`;

  // confirmed facts only (the sample catalogue's widths and machine count are not)
  $("#strip").innerHTML = [[C.founded, "Năm thành lập xưởng tại Bình Chánh"], ["1–4 màu", "In logo, chữ trên khăn, túi, màng"], ["Làm theo mẫu", "Khổ in, số màu theo sản phẩm của bạn"], ["In thử", "Mang mẫu đến xưởng, xem máy chạy thật"]]
    .map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join("");

  // application tiles -> filter the machine list
  $("#apps").innerHTML = cats.map((c) => {
    const m = D.machines.find((x) => x.cat === c.id);
    return `<button type="button" class="app" data-app="${c.id}">${img(m.video, "")}<span><b>${esc(c.short)}</b><small>${c.count} dòng máy</small></span></button>`;
  }).join("");

  let filter = "all", current = D.machines[0].id;
  $("#tabs").innerHTML = [{ id: "all", short: "Tất cả" }, ...cats].map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${c.id === "all"}">${esc(c.short)}</button>`).join("");
  function setFilter(id) { filter = id; $$("#tabs button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === id)); renderGrid(); }
  function renderGrid() {
    $("#grid").innerHTML = D.machines.filter((m) => filter === "all" || m.cat === filter).map((m) => `
      <article class="card">
        <button type="button" class="card-img" data-show="${m.id}" aria-label="Xem ${esc(m.name)}">${img(m.video, m.name)}</button>
        <div class="card-body">
          <p class="model">${m.code}</p>
          <h3>${esc(m.name)}</h3>
          <p class="specs"><span>${m.colors} màu</span><span>${m.width} mm</span><span>${esc(m.auto)}</span></p>
          <div class="card-ctas"><button type="button" data-show="${m.id}">Xem máy</button><a href="#lien-he" data-quote="${m.id}">Báo giá</a></div>
        </div>
      </article>`).join("");
  }
  $("#tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) setFilter(b.dataset.cat); });
  $("#apps").addEventListener("click", (e) => {
    const b = e.target.closest("[data-app]"); if (!b) return;
    setFilter(b.dataset.app); $("#may").scrollIntoView({ behavior: "smooth" });
  });

  function show(id, scroll) {
    current = id;
    const m = D.machines.find((x) => x.id === id);
    $("#spot-media").innerHTML = video(m.video, m.name, `<span class="yt-label">Xem máy chạy</span>`);
    $("#spot-code").textContent = `${m.code} · ${catName(m.cat)}`;
    $("#spot-title").textContent = m.name;
    $("#spec").innerHTML = specRows(m).map(([k, v]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join("");
    $("#spot-btns").innerHTML = `<a class="btn red" href="#lien-he" data-quote="${m.id}">Nhận báo giá</a><a class="btn dark" href="${zalo}" target="_blank" rel="noopener" data-zalo="${m.id}">Nhắn Zalo</a>`;
    if (scroll) $("#thong-so").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  document.addEventListener("click", (e) => { const s = e.target.closest("[data-show]"); if (s) show(s.dataset.show, true); });

  // parts the company sells (client answers, 02/12), photographed by the client
  $("#parts").innerHTML = [["p-shaft", 925, 1000, "Trục phim in", "Trục dán phim (bản in) cho máy in Flexo."], ["p-blade", 1000, 555, "Dao gạt mực", "Bản 30 mm và 50 mm."], ["p-tape", 571, 900, "Băng keo dán bản", "Băng keo hai mặt dán bản in lên trục."]]
    .map(([f, w, h, n, d]) => `<a class="part" href="#lien-he" data-quote="phu-tung"><img src="../v1/assets/img/${f}.webp" width="${w}" height="${h}" alt="" loading="lazy" decoding="async">
    <span><b>${esc(n)}</b><small>${esc(d)}</small><em>Hỏi giá →</em></span></a>`).join("");

  const vids = [...D.extraVideos.map((v) => ({ id: v.video, t: v.title })), ...D.machines.slice(0, 6).map((m) => ({ id: m.video, t: m.name }))];
  $("#rail").innerHTML = vids.map((v) => `<figure>${video(v.id, v.t)}<figcaption>${esc(v.t)}</figcaption></figure>`).join("");
  $$("[data-rail]").forEach((b) => b.addEventListener("click", () => { const r = $("#rail"); r.scrollBy({ left: +b.dataset.rail * r.clientWidth * 0.8, behavior: "smooth" }); }));
  $("#yt-link").href = C.youtube;

  $("#facts").innerHTML = [["Thành lập", C.founded], ["Xưởng", "Bình Chánh, TP.HCM"], ["Mã số thuế", C.taxCode], ["Giờ làm việc", C.hours]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");

  $("#big-tel").href = tel; $("#big-tel").textContent = C.phone;
  $("#cfacts").innerHTML = [["Địa chỉ", esc(C.address)], ["Email", `<a href="mailto:${C.email}">${C.email}</a>`], ["Giờ làm việc", esc(C.hours)]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("#zalo-btn").href = zalo;
  $("#map-link").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.address);
  $("#machine-select").innerHTML = machineOptions();


  // footer: company, machine groups, contact, then the map at the very bottom
  const ic = (n) => window.icon(n), q = encodeURIComponent(C.address);
  $("#foot-logo").innerHTML = L.logo();
  $("#foot-text").innerHTML = `Thiết kế, chế tạo máy in Flexo 1–4 màu tại xưởng Bình Chánh từ năm ${C.founded}. Bán phụ tùng tại xưởng.<br><span class="legal">${esc(C.fullName)} · MST ${C.taxCode}</span>`;
  $("#foot-social").innerHTML = [[C.facebook, "facebook", "Facebook"], [C.youtube, "play", "YouTube"]].map(([u, i, t]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${t}" title="${t}">${ic(i)}</a>`).join("") + `<a href="${zalo}" target="_blank" rel="noopener" title="Zalo">Zalo</a>`;
  $("#foot-cats").innerHTML = cats.map((c) => `<li><a href="#may" data-foot-cat="${c.id}">${esc(c.name)}</a></li>`).join("") + `<li><a href="#phu-tung">Phụ tùng máy in</a></li><li><a href="#video">Video máy chạy</a></li>`;
  $("#foot-cats").addEventListener("click", (e) => { const a = e.target.closest("[data-foot-cat]"); if (a) $(`#tabs [data-cat="${a.dataset.footCat}"]`)?.click(); });
  $("#foot-tel").href = tel; $("#foot-tel").innerHTML = `${ic("phone")}${C.phone}`;
  $("#foot-contact").innerHTML = [["pin", esc(C.address)], ["clock", esc(C.hours)], ["mail", `<a href="mailto:${C.email}">${C.email}</a>`]].map(([i, t]) => `<li>${ic(i)}<span>${t}</span></li>`).join("");
  $("#foot-map").innerHTML = `<iframe loading="lazy" title="Bản đồ xưởng Quang Minh Đạt" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe><a class="btn red" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${q}">${ic("map")}Chỉ đường đến xưởng</a>`;
  $("#foot-bottom").textContent = `© ${new Date().getFullYear()} ${C.fullName} · Bản demo giao diện, số liệu mẫu.`;
  // floating contact: a call pill + Zalo on wide screens, a bottom bar on phones
  $("#fab").innerHTML = `<a class="fab-zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="">Zalo</a><a class="fab-call" href="${tel}" aria-label="Gọi ${C.phone}">${ic("phone")}<span>${C.phone}</span></a>`;
  $("#dock").innerHTML = `<a class="d-call" href="${tel}">${ic("phone")}Gọi</a><a class="d-zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}Zalo</a><a class="d-quote" href="#lien-he" data-quote="">Báo giá</a>`;

  renderGrid(); show(current, false); L.bind();
})();
