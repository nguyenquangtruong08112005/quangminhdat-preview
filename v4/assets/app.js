// Phương án 4 · Workshop. Photo-led, condensed uppercase headlines, red only for actions.
(function () {
  const { D, C, $, $$, esc, cats, catName, img, video, specRows, machineOptions, tel, zalo } = window.L;

  $("#logo").innerHTML = L.logo();
  $("#top-tel").href = tel; $("#top-tel").textContent = C.phone;
  $("#fab").href = tel; $("#fab").innerHTML = window.icon("phone");
  $("#hero-bg").innerHTML = img("PXKbq3YgRm8", "Bảng điều khiển máy in tại xưởng", { lazy: false });

  const widths = D.machines.map((m) => m.width);
  $("#strip").innerHTML = [[C.founded, "Thành lập xưởng"], ["1–4 màu", "Flexo và trục đồng"], [`${Math.min(...widths)}–${Math.max(...widths)}`, "mm khổ in"], [D.machines.length, "dòng máy đang sản xuất"]]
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

  $("#parts").innerHTML = D.parts.map((p) => `
    <a class="part" href="#lien-he" data-quote="phu-tung"><img src="${p.photo}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=this.src.replace(/maxres(\\d)/,'hq$1')">
    <span><b>${esc(p.name)}</b><small>${esc(p.desc)}</small><em>Hỏi giá →</em></span></a>`).join("");

  const vids = [...D.extraVideos.map((v) => ({ id: v.video, t: v.title })), ...D.machines.slice(0, 6).map((m) => ({ id: m.video, t: m.name }))];
  $("#rail").innerHTML = vids.map((v) => `<figure>${video(v.id, v.t)}<figcaption>${esc(v.t)}</figcaption></figure>`).join("");
  $$("[data-rail]").forEach((b) => b.addEventListener("click", () => { const r = $("#rail"); r.scrollBy({ left: +b.dataset.rail * r.clientWidth * 0.8, behavior: "smooth" }); }));
  $("#yt-link").href = C.youtube;

  $("#about-img").innerHTML = img("fXVvqJlfAjE", "Máy in flexo 4 màu tại xưởng Bình Chánh");
  $("#facts").innerHTML = [["Thành lập", C.founded], ["Xưởng", "Bình Chánh, TP.HCM"], ["Mã số thuế", C.taxCode], ["Giờ làm việc", C.hours]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");

  $("#big-tel").href = tel; $("#big-tel").textContent = C.phone;
  $("#cfacts").innerHTML = [["Địa chỉ", esc(C.address)], ["Email", `<a href="mailto:${C.email}">${C.email}</a>`], ["Giờ làm việc", esc(C.hours)]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("#zalo-btn").href = zalo;
  $("#map-link").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.address);
  $("#machine-select").innerHTML = machineOptions();

  $("#foot-logo").innerHTML = L.logo();
  $("#foot-text").innerHTML = `${esc(C.fullName)} · MST ${C.taxCode}<br>${esc(C.address)}<br>© ${new Date().getFullYear()} · Bản demo giao diện, số liệu mẫu.`;

  renderGrid(); show(current, false); L.bind();
})();
