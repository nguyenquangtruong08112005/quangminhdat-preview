// Phương án 3 · Spec sheet. Renders the landing page from the shared data (window.L, see landing.js).
(function () {
  const { D, C, $, $$, esc, cats, catName, img, video, specRows, machineOptions, tel, zalo } = window.L;
  const mono = (s) => `<span class="mono">${s}</span>`;

  $("#logo").innerHTML = L.logo();
  $("#top-tel").href = tel; $("#top-tel").textContent = C.phone;

  // hero
  const widths = D.machines.map((m) => m.width);
  $("#hero-data").innerHTML =
    `<div><dt>Số màu</dt><dd>1–4</dd></div><div><dt>Khổ in</dt><dd>${Math.min(...widths)}–${Math.max(...widths)} mm</dd></div><div><dt>Dòng máy</dt><dd>${D.machines.length}</dd></div>`;
  const heroM = D.machines.find((m) => m.colors === 4) || D.machines[0];
  $("#hero-shot").innerHTML = img(heroM.video, heroM.name + " tại xưởng", { lazy: false });
  $("#hero-cap").textContent = `${heroM.code} · ${heroM.name}`;

  // machine grid + filter
  let filter = "all", current = D.machines[0].id;
  $("#seg").innerHTML = [{ id: "all", short: "Tất cả", count: D.machines.length }, ...cats]
    .map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${c.id === "all"}">${esc(c.short)}<small>${c.count}</small></button>`).join("");
  function renderGrid() {
    const list = D.machines.filter((m) => filter === "all" || m.cat === filter);
    $("#count-line").textContent = `${list.length} máy · giá liên hệ, tùy cấu hình`;
    $("#grid").innerHTML = list.map((m) => `
      <article class="card${m.id === current ? " is-on" : ""}">
        <div class="img">${img(m.video, m.name)}</div>
        <div class="body">
          ${mono(m.code)}
          <h3>${esc(m.name)}</h3>
          <table class="mini"><tr><td>Số màu</td><td>${m.colors}</td></tr><tr><td>Khổ in</td><td>${m.width} mm</td></tr><tr><td>Vận hành</td><td>${esc(m.auto)}</td></tr></table>
          <div class="card-ctas"><a href="#thong-so" data-show="${m.id}">Xem thông số →</a><a href="#lien-he" data-quote="${m.id}">Báo giá</a></div>
        </div>
      </article>`).join("");
  }
  $("#seg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]"); if (!b) return;
    filter = b.dataset.cat;
    $$("#seg button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderGrid();
  });

  // spotlight: the selected machine + its family side by side
  function show(id) {
    current = id;
    const m = D.machines.find((x) => x.id === id);
    const fam = D.machines.filter((x) => x.cat === m.cat);
    $("#spot-kicker").textContent = `${m.code} · ${catName(m.cat)}`;
    $("#spot-title").textContent = m.name;
    $("#spot-media").innerHTML = video(m.video, m.name);
    const rows = specRows(fam[0]).map((r, i) => r[0]);
    $("#spec").innerHTML =
      `<thead><tr><th scope="col">Thông số</th>${fam.map((x) => `<th scope="col" class="${x.id === id ? "on" : ""}">${x.code}</th>`).join("")}</tr></thead><tbody>` +
      rows.map((label, i) => `<tr><th scope="row">${label}</th>${fam.map((x) => `<td class="${x.id === id ? "on" : ""}">${esc(specRows(x)[i][1])}</td>`).join("")}</tr>`).join("") +
      `</tbody>`;
    $("#qb-title").textContent = `Báo giá ${m.code}`;
    $("#qb-btns").innerHTML = `<a class="btn red" href="#lien-he" data-quote="${m.id}">Nhận báo giá</a><a class="btn line" href="${zalo}" target="_blank" rel="noopener" data-zalo="${m.id}">Nhắn Zalo</a><a class="btn line" href="${tel}">Gọi ${C.phone}</a>`;
    $$("#grid .card").forEach((c) => c.classList.toggle("is-on", c.querySelector("[data-show]")?.dataset.show === id));
  }
  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-show]"); if (!s) return;
    e.preventDefault(); show(s.dataset.show);
    $("#thong-so").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  // what it prints: one row per product group, computed from the catalogue
  const range = (a) => (Math.min(...a) === Math.max(...a) ? `${a[0]}` : `${Math.min(...a)}–${Math.max(...a)}`);
  const MAT = { "khan-lanh": "Khăn giấy ướt, khăn lạnh", "tui-nilon": "Màng PE, PP", "tui-banh-mi": "Túi giấy, màng mỏng", "mang-ly": "Màng ép miệng ly", "giay-vai": "Giấy cuộn, vải không dệt" };
  $("#apps").innerHTML = `<thead><tr><th>Sản phẩm in</th><th>Vật liệu</th><th>Số màu</th><th>Khổ in (mm)</th><th>Số máy</th></tr></thead><tbody>` +
    cats.map((c) => { const ms = D.machines.filter((m) => m.cat === c.id);
      return `<tr data-cat-row="${c.id}" tabindex="0"><th scope="row">${esc(c.short)}</th><td>${MAT[c.id] || ""}</td><td class="n">${range(ms.map((m) => m.colors))}</td><td class="n">${range(ms.map((m) => m.width))}</td><td class="n">${ms.length} →</td></tr>`; }).join("") + `</tbody>`;
  const pickRow = (r) => { $(`#seg [data-cat="${r.dataset.catRow}"]`).click(); $("#may").scrollIntoView({ behavior: "smooth" }); };
  $("#apps").addEventListener("click", (e) => { const r = e.target.closest("[data-cat-row]"); if (r) pickRow(r); });
  $("#apps").addEventListener("keydown", (e) => { const r = e.target.closest("[data-cat-row]"); if (r && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pickRow(r); } });

  // parts
  $("#parts").innerHTML = D.parts.map((p) => `
    <article class="part"><div class="img"><img src="${p.photo}" alt="${esc(p.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=this.src.replace(/maxres(\\d)/,'hq$1')"></div>
    <div class="body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><a href="#lien-he" data-quote="phu-tung">Hỏi giá →</a></div></article>`).join("");

  // videos: one large + the rest small
  const vids = [...D.extraVideos.map((v) => ({ id: v.video, t: v.title })), ...D.machines.slice(0, 1).map((m) => ({ id: m.video, t: m.name }))];
  $("#vids").innerHTML = vids.map((v, i) => `<figure class="${i === 0 ? "big" : ""}">${video(v.id, v.t)}<figcaption>${esc(v.t)}</figcaption></figure>`).join("");
  $("#yt-link").href = C.youtube;

  // about + contact facts
  $("#facts").innerHTML = [["Thành lập", C.founded], ["Mã số thuế", C.taxCode], ["Xưởng", "Bình Chánh, TP.HCM"], ["Sản phẩm", `${D.machines.length} dòng máy, 1–4 màu`]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  $("#contact-facts").innerHTML = [["Hotline / Zalo", `<a href="${tel}">${C.phone}</a>`], ["Email", `<a href="mailto:${C.email}">${C.email}</a>`], ["Địa chỉ xưởng", esc(C.address)], ["Giờ làm việc", esc(C.hours)]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("#map-link").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.address);
  $("#machine-select").innerHTML = machineOptions();

  $("#foot-logo").innerHTML = L.logo();
  $("#foot-text").innerHTML = `${esc(C.fullName)} · MST ${C.taxCode}<br>${esc(C.address)} · ${C.phone}<br>© ${new Date().getFullYear()} · Bản demo giao diện, số liệu mẫu.`;

  renderGrid(); show(current); L.bind();
})();
