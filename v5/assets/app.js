// Phương án 5 · Close to home. Mobile-first, big contact buttons, machines as quick rows with a detail sheet.
(function () {
  const { D, C, $, $$, esc, cats, catName, img, video, specRows, machineOptions, tel, zalo } = window.L;
  const ic = (n) => window.icon(n);
  const callBtn = (cls = "red") => `<a class="btn ${cls}" href="${tel}">${ic("phone")}Gọi ${C.phone}</a>`;
  const zaloBtn = (id = "") => `<a class="btn zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="${id}">${ic("message")}Nhắn Zalo</a>`;

  $("#info").innerHTML = `<span>${ic("pin")}Xưởng: 167 Hương lộ 11, Bình Chánh, TP.HCM</span><span>${ic("phone")}Hotline / Zalo <a href="${tel}"><b>${C.phone}</b></a> · 7:30–17:00</span>`;
  $("#logo").innerHTML = L.logo();
  $("#hero-btns").innerHTML = callBtn() + zaloBtn() + `<a class="btn soft" href="#may">Xem các dòng máy</a>`;
  $("#hero-photo").innerHTML = img("fXVvqJlfAjE", "Máy in Flexo 4 màu tại xưởng Bình Chánh", { lazy: false });

  // product chooser -> jump to that group
  $("#need").innerHTML = cats.map((c) => {
    const m = D.machines.find((x) => x.cat === c.id);
    return `<a href="#g-${c.id}"><span class="img">${img(m.video, "")}</span><span class="t">${esc(c.short)}<small>${c.count} máy</small></span></a>`;
  }).join("");

  // machines grouped by product, as rows
  $("#may-sub").textContent = `${D.machines.length} dòng máy. Giá liên hệ, tùy cấu hình. Bấm "Xem máy" để xem thông số và video.`;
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
    <article class="part"><span class="img"><img src="${p.photo}" alt="${esc(p.name)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=this.src.replace(/maxres(\\d)/,'hq$1')"></span>
    <div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><a href="#lien-he" data-quote="phu-tung">Hỏi giá phụ tùng →</a></div></article>`).join("");

  $("#vids").innerHTML = D.extraVideos.map((v) => `<figure>${video(v.video, v.title)}<figcaption>${esc(v.title)}</figcaption></figure>`).join("");
  $("#yt-link").href = C.youtube;

  // FAQ: only answers the company has already confirmed
  const FAQ = [
    ["Giá máy in bao nhiêu?", "Giá tùy cấu hình: số màu, khổ in, mức tự động và bộ phận đi kèm. Gọi hoặc nhắn Zalo, gửi mẫu sản phẩm để được báo giá đúng máy bạn cần."],
    ["Có được xem máy chạy trước khi mua không?", "Có. Bạn mang mẫu sản phẩm đến xưởng ở Bình Chánh để chạy thử trên máy thật trước khi đặt."],
    ["Có chế tạo máy theo yêu cầu không?", "Có. Công ty tự thiết kế và chế tạo, nên có thể đổi khổ in, số màu và bộ phận theo sản phẩm của bạn."],
    ["Có bán phụ tùng, vật tư không?", "Có bán trục phim in (trục dán phim), bộ trục lấy mực, dao gạt mực bản 30 mm và 50 mm, băng keo dán bản. Cần loại khác thì gọi hoặc nhắn Zalo để hỏi."],
    ["Giờ làm việc của xưởng?", `${C.hours}. Nên gọi trước khi đến để kỹ thuật chuẩn bị máy chạy thử.`],
  ];
  $("#faq").innerHTML = FAQ.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${esc(a)}</p></details>`).join("");

  $("#clist").innerHTML = [["phone", `Hotline / Zalo: <a href="${tel}"><b>${C.phone}</b></a>`], ["pin", esc(C.address)], ["clock", esc(C.hours)], ["mail", `<a href="mailto:${C.email}">${C.email}</a>`]]
    .map(([i, t]) => `<li>${ic(i)}<span>${t}</span></li>`).join("");
  $("#contact-btns").innerHTML = callBtn() + zaloBtn() + `<a class="btn soft" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.address)}">${ic("map")}Chỉ đường</a>`;
  $("#machine-select").innerHTML = machineOptions();

  $("#dock").innerHTML = `<a class="btn red" href="${tel}">${ic("phone")}Gọi</a><a class="btn zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}Zalo</a><a class="btn soft" href="#lien-he" data-quote="">Báo giá</a>`;
  $("#foot-logo").innerHTML = L.logo();
  $("#foot-text").innerHTML = `${esc(C.fullName)} · MST ${C.taxCode}<br>${esc(C.address)} · ${C.phone}<br>© ${new Date().getFullYear()} · Bản demo giao diện, số liệu mẫu.`;

  L.bind();
})();
