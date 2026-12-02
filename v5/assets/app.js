// Phương án 5 · Close to home. Mobile-first, big contact buttons, machines as quick rows with a detail sheet.
(function () {
  const { D, C, $, $$, esc, cats, catName, img, video, specRows, machineOptions, tel, zalo } = window.L;
  const ic = (n) => window.icon(n);
  const callBtn = (cls = "red") => `<a class="btn ${cls}" href="${tel}">${ic("phone")}Gọi ${C.phone}</a>`;
  const zaloBtn = (id = "") => `<a class="btn zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="${id}">${ic("message")}Nhắn Zalo</a>`;

  $("#info").innerHTML = `<span>${ic("pin")}Xưởng: 167 Hương lộ 11, Bình Chánh, TP.HCM</span><span>${ic("phone")}Hotline / Zalo <a href="${tel}"><b>${C.phone}</b></a> · 7:30–17:00</span>`;
  $("#logo").innerHTML = L.logo();
  $("#hero-btns").innerHTML = callBtn() + zaloBtn() + `<a class="btn soft" href="#may">Xem các dòng máy</a>`;
  $("#hero-photo").innerHTML = `<img src="../v1/assets/img/m2-studio.webp" width="855" height="1249" alt="Máy in Flexo 2 màu bán tự động chụp tại xưởng Bình Chánh" fetchpriority="high">`;

  // product chooser -> jump to that group
  $("#need").innerHTML = cats.map((c) => {
    const m = D.machines.find((x) => x.cat === c.id);
    return `<a href="#g-${c.id}"><span class="img">${img(m.video, "")}</span><span class="t">${esc(c.short)}<small>${c.count} máy</small></span></a>`;
  }).join("");

  // machines grouped by product, as rows
  $("#may-sub").textContent = `Giá liên hệ, tùy cấu hình. Bấm "Xem máy" để xem thông số mẫu và video.`;
  $("#groups").innerHTML = cats.map((c) => `
    <div class="group" id="g-${c.id}">
      <h3>${esc(c.name)}<small>${c.count} máy</small></h3>
      ${D.machines.filter((m) => m.cat === c.id).map((m) => `
        <div class="row">
          <button type="button" class="row-img" data-open="${m.id}" aria-label="Xem ${esc(m.name)}">${img(m.video, "")}</button>
          <div class="row-txt"><h4>${esc(m.name)}</h4><p>${m.colors} màu · khổ ${m.width} mm · ${esc(m.auto.toLowerCase())}</p></div>
          <button type="button" class="go" data-open="${m.id}">Xem máy →</button>
        </div>`).join("")}
    </div>`).join("");

  // detail sheet (dialog)
  const sheet = $("#sheet");
  function open(id) {
    const m = D.machines.find((x) => x.id === id);
    $("#sheet-media").innerHTML = video(m.video, m.name);
    $("#sheet-code").textContent = `${m.code} · ${catName(m.cat)}`;
    $("#sheet-title").textContent = m.name;
    $("#sheet-spec").innerHTML = specRows(m).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#sheet-btns").innerHTML = callBtn() + zaloBtn(m.id) + `<a class="btn soft" href="#lien-he" data-quote="${m.id}" data-close>Nhận báo giá</a>`;
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", "");
  }
  const close = () => { $("#sheet-media").innerHTML = ""; sheet.close ? sheet.close() : sheet.removeAttribute("open"); };
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]"); if (o) { open(o.dataset.open); return; }
    if (e.target.closest("[data-close]")) close();
  });
  $("#sheet-close").addEventListener("click", close);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) close(); });
  sheet.addEventListener("cancel", () => { $("#sheet-media").innerHTML = ""; });

  $("#parts").innerHTML = D.parts.map((p) => `
    <article class="part"><span class="img"><img src="${p.photo}" width="${p.w}" height="${p.h}" alt="${esc(p.name)}" loading="lazy" decoding="async"></span>
    <div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><a href="#lien-he" data-quote="phu-tung">Hỏi giá phụ tùng →</a></div></article>`).join("");

  $("#vids").innerHTML = D.extraVideos.map((v) => `<figure>${video(v.video, v.title)}<figcaption>${esc(v.title)}</figcaption></figure>`).join("");
  $("#yt-link").href = C.youtube;

  // FAQ: only answers the company has already confirmed
  const FAQ = [
    ["Giá máy in bao nhiêu?", "Giá tùy cấu hình: số màu, khổ in, mức tự động và bộ phận đi kèm. Gọi hoặc nhắn Zalo, gửi mẫu sản phẩm để được báo giá đúng máy bạn cần."],
    ["Có được xem máy chạy trước khi mua không?", "Có. Bạn mang mẫu sản phẩm đến xưởng ở Bình Chánh để chạy thử trên máy thật trước khi đặt."],
    ["Có chế tạo máy theo yêu cầu không?", "Có. Công ty tự thiết kế và chế tạo, nên có thể đổi khổ in, số màu và bộ phận theo sản phẩm của bạn."],
    ["Có bán phụ tùng không?", "Có bán trục phim in (trục dán phim), bộ trục lấy mực, dao gạt mực bản 30 mm và 50 mm, băng keo dán bản. Cần loại khác thì gọi hoặc nhắn Zalo để hỏi."],
    ["Giờ làm việc của xưởng?", `${C.hours}. Nên gọi trước khi đến để kỹ thuật chuẩn bị máy chạy thử.`],
  ];
  $("#faq").innerHTML = FAQ.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${esc(a)}</p></details>`).join("");

  $("#clist").innerHTML = [["phone", `Hotline / Zalo: <a href="${tel}"><b>${C.phone}</b></a>`], ["pin", esc(C.address)], ["clock", esc(C.hours)], ["mail", `<a href="mailto:${C.email}">${C.email}</a>`]]
    .map(([i, t]) => `<li>${ic(i)}<span>${t}</span></li>`).join("");
  $("#contact-btns").innerHTML = callBtn() + zaloBtn() + `<a class="btn soft" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.address)}">${ic("map")}Chỉ đường</a>`;
  $("#machine-select").innerHTML = machineOptions();

  $("#dock").innerHTML = `<a class="btn red" href="${tel}">${ic("phone")}Gọi</a><a class="btn zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}Zalo</a><a class="btn soft" href="#lien-he" data-quote="">Báo giá</a>`;
  $("#visit-btns").innerHTML = callBtn() + `<a class="btn soft" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(C.address)}">${ic("map")}Chỉ đường đến xưởng</a>`;

  // footer: company, machine groups, contact, then the map at the very bottom
  $("#foot-logo").innerHTML = L.logo();
  $("#foot-text").innerHTML = `Thiết kế, chế tạo máy in Flexo 1–4 màu tại xưởng Bình Chánh từ năm ${C.founded}. Bán phụ tùng tại xưởng.<br><span class="legal">${esc(C.fullName)} · MST ${C.taxCode}</span>`;
  $("#foot-social").innerHTML = [[C.facebook, "facebook", "Facebook"], [C.youtube, "play", "YouTube"]].map(([u, i, t]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${t}" title="${t}">${ic(i)}</a>`).join("") + `<a href="${zalo}" target="_blank" rel="noopener" title="Zalo">Zalo</a>`;
  $("#foot-cats").innerHTML = cats.map((c) => `<li><a href="#g-${c.id}">${esc(c.name)}</a></li>`).join("") + `<li><a href="#phu-tung">Phụ tùng máy in</a></li><li><a href="#video">Video máy chạy</a></li>`;
  $("#foot-tel").href = tel; $("#foot-tel").innerHTML = `${ic("phone")}${C.phone}`;
  $("#foot-contact").innerHTML = [["pin", esc(C.address)], ["clock", esc(C.hours)], ["mail", `<a href="mailto:${C.email}">${C.email}</a>`]].map(([i, t]) => `<li>${ic(i)}<span>${t}</span></li>`).join("");
  $("#foot-map").innerHTML = `<iframe loading="lazy" title="Bản đồ xưởng Quang Minh Đạt" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(C.address)}&output=embed"></iframe><a class="btn red" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(C.address)}">${ic("map")}Chỉ đường đến xưởng</a>`;
  $("#foot-bottom").textContent = `© ${new Date().getFullYear()} ${C.fullName} · Bản demo giao diện, số liệu mẫu.`;
  // floating contact on wide screens (phones get the dock)
  $("#fab").innerHTML = `<a class="fab-zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="">Zalo</a><a class="fab-call" href="${tel}" aria-label="Gọi ${C.phone}">${ic("phone")}<span>${C.phone}</span></a>`;

  L.bind();
})();
