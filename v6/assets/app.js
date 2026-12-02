// Option 6 · "Bản in". Fills the page from the shared sample data (window.L, see ../v3/assets/landing.js).
(function () {
  const { D, C, $, esc, video, machineOptions, tel, zalo } = window.L;
  const ic = (n) => window.icon(n);
  const callBtn = (cls = "red") => `<a class="btn ${cls}" href="${tel}">${ic("phone")}Gọi ${C.phone}</a>`;
  const zaloBtn = () => `<a class="btn line" href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}Nhắn Zalo</a>`;
  const img = (f, w, h, alt) => `<img src="../v1/assets/img/${f}.webp" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async">`;

  $("#logo").innerHTML = window.damecoLogo();
  $("#foot-logo").innerHTML = window.damecoLogo();
  $("#top-call").href = tel;
  $("#top-call").innerHTML = `${ic("phone")}<span>${C.phone}</span>`;
  $("#top-call").setAttribute("aria-label", `Gọi ${C.phone}`);
  $("#hero-btns").innerHTML = callBtn() + zaloBtn();
  $("#contact-btns").innerHTML = zaloBtn() + `<a class="btn line" href="#quote-form" data-quote="">Gửi yêu cầu báo giá</a>`;
  $("#big-tel").href = tel;
  $("#big-tel").innerHTML = `<span class="plates" data-text="${C.phone}">${C.phone}</span>`;
  $("#machine-select").innerHTML = machineOptions();
  $("#yt-link").href = C.youtube;

  // 01 · number of colours: each step adds one printing plate to the wet-tissue pack
  const STEPS = {
    1: { t: "1 màu: logo, tên quán, số điện thoại", d: "Một bản in, một trạm in. Máy gọn, dễ vận hành, chi phí thấp hơn các loại nhiều màu.", photo: ["m1-btd", 920, 1203, "Máy in Flexo 1 màu bán tự động"] },
    2: { t: "2 màu: chữ và hình khác màu", d: "Thường gặp ở khăn lạnh nhà hàng và túi nilon: logo một màu, chữ một màu.", photo: ["m2-btd-b", 855, 1247, "Máy in Flexo 2 màu bán tự động"] },
    3: { t: "3 màu: thêm nền hoặc hình", d: "In một lần ra thành phẩm, không phải chạy lại cuộn.", vid: "khan-lanh-3-mau" },
    4: { t: "4 màu: hình nhiều màu", d: "Cho giấy, vải không dệt và bao bì cần hình in nhiều màu.", vid: "flexo-4-mau" },
  };
  const pack = $("#pack"), seg = $("#seg");
  function setColours(n, animate = true) {
    pack.querySelectorAll(".pl").forEach((g) => {
      const on = +g.dataset.plate <= n;
      if (on && animate && !g.classList.contains("on")) { g.classList.remove("in"); void g.getBBox(); g.classList.add("in"); }
      g.classList.toggle("on", on);
    });
    $("#plates-row").querySelectorAll("li").forEach((li, i) => li.classList.toggle("on", i < n));
    seg.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.n === n)));
    pack.setAttribute("aria-label", `Bao khăn lạnh in ${n} màu (hình minh họa)`);
    const s = STEPS[n], m = s.vid && D.machines.find((x) => x.id === s.vid);
    $("#pick-info").innerHTML = `<h3>${s.t}</h3><p>${s.d}</p>` + (s.photo
      ? `<figure class="pick-photo">${img(...s.photo)}</figure><a class="link" href="#may">Xem các dòng máy</a>`
      : `<div class="pick-vid">${video(m.video, m.name)}</div>`);
  }
  seg.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setColours(+b.dataset.n); });
  setColours(1, false);

  // 02 · machines photographed at the workshop (names from the client's photo folders)
  const LINEUP = [
    ["m1-btd", 920, 1203, "Máy in Flexo 1 màu bán tự động", ["1 màu", "Bán tự động"]],
    ["m1-350", 985, 1400, "Máy 1 màu bán tự động khổ 350 mm", ["1 màu", "Khổ 350 mm"]],
    ["m1-nilon", 949, 1400, "Máy in Flexo 1 màu in túi nilon", ["1 màu", "Túi nilon"]],
    ["m2-btd", 1014, 1600, "Máy in Flexo 2 màu bán tự động", ["2 màu", "Bán tự động"]],
    ["m2-350-nilon", 748, 1305, "Máy 2 màu khổ 350 mm in nilon", ["2 màu", "Khổ 350 mm", "Nilon"]],
    ["dye-650", 1268, 760, "Máy nhuộm nền giấy khổ 650 mm", ["Giấy", "Khổ 650 mm"]],
  ];
  $("#lineup").innerHTML = LINEUP.map(([f, w, h, name, chips], i) => `
    <article class="frame">
      <span class="crop tl"></span><span class="crop tr"></span><span class="crop bl"></span><span class="crop br"></span>
      <p class="frame-no">Tờ ${String(i + 1).padStart(2, "0")}</p>
      <div class="frame-img${w > h ? " wide" : ""}">${img(f, w, h, name)}</div>
      <h3>${esc(name)}</h3>
      <p class="chips">${chips.map((c) => `<span>${esc(c)}</span>`).join("")}</p>
      <a class="link" href="#lien-he" data-quote="">Hỏi giá máy này</a>
    </article>`).join("");

  // 03 · materials, set like a print job ticket
  // colour range per material = the sample machines' range (labelled as sample on the page)
  const range = (cat) => {
    const c = D.machines.filter((m) => m.cat === cat).map((m) => m.colors);
    if (!c.length) return "Hỏi kỹ thuật";
    const lo = Math.min(...c), hi = Math.max(...c);
    return lo === hi ? `${lo} màu` : `${lo}–${hi} màu`;
  };
  const TICKET = [
    ["Khăn lạnh, khăn ướt", range("khan-lanh")],
    ["Túi nilon PE, PP", range("tui-nilon")],
    ["Túi bánh mì, bao đũa, bao tăm", range("tui-banh-mi")],
    ["Màng ép miệng ly trà sữa", range("mang-ly")],
    ["Màng BOPP, OPP, túi chống ẩm", "Hỏi kỹ thuật"],
    ["Giấy, vải không dệt", range("giay-vai")],
  ];
  $("#ticket").innerHTML = TICKET.map(([t, n], i) => `<li><span class="no">${String(i + 1).padStart(2, "0")}</span><span class="what plates" data-text="${esc(t)}">${esc(t)}</span><span class="n">${esc(n)}</span></li>`).join("");

  // 04 · parts the company really sells (client answers, 02/12)
  const PARTS = [
    ["p-shaft", 925, 1000, "Trục phim in (trục dán phim)", "Trục để dán bản in (phim) lên máy in Flexo."],
    ["p-blade", 1000, 555, "Dao gạt mực", "Bản 30 mm và 50 mm. Thay khi lưỡi mẻ để hết vệt sọc trên sản phẩm."],
    ["p-tape", 571, 900, "Băng keo dán bản", "Băng keo hai mặt để dán bản in lên trục phim."],
  ];
  $("#parts").innerHTML = PARTS.map(([f, w, h, name, d]) => `
    <article class="part"><div class="part-img">${img(f, w, h, name)}</div><h3>${esc(name)}</h3><p>${esc(d)}</p>
    <a class="link" href="#lien-he" data-quote="phu-tung">Hỏi giá phụ tùng</a></article>`).join("");

  // 05 · workshop + 07 · contact facts
  const facts = [
    [ic("pin"), esc(C.address), `<a class="link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.address)}" target="_blank" rel="noopener">Chỉ đường</a>`],
    [ic("clock"), `Giờ làm việc: ${esc(C.hours)}`, ""],
  ];
  const factList = (rows) => rows.map(([i, t, a]) => `<li>${i}<span>${t}</span>${a}</li>`).join("");
  $("#xuong-facts").innerHTML = factList(facts);
  $("#contact-facts").innerHTML = factList([...facts, [ic("mail"), `<a class="link" href="mailto:${C.email}">${esc(C.email)}</a>`, ""]]);

  // 06 · videos from the company's YouTube channel
  $("#vids").innerHTML = ["khan-lanh-3-mau", "tui-nilon-800", "mang-ep-mieng-ly"]
    .map((id) => D.machines.find((m) => m.id === id)).filter(Boolean)
    .map((m) => `<div class="vid">${video(m.video, m.name)}<h3>${esc(m.name)}</h3></div>`).join("");

  // footer: company, machine groups, contact, then the map at the very bottom
  const q = encodeURIComponent(C.address);
  $("#foot-text").innerHTML = `Thiết kế, chế tạo máy in Flexo 1–4 màu tại xưởng Bình Chánh từ năm ${C.founded}. Bán phụ tùng tại xưởng.<br><span class="legal">${esc(C.fullName)} · MST ${C.taxCode}</span>`;
  $("#foot-social").innerHTML = [[C.facebook, "facebook", "Facebook"], [C.youtube, "play", "YouTube"]].map(([u, i, t]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${t}" title="${t}">${ic(i)}</a>`).join("") + `<a href="${zalo}" target="_blank" rel="noopener" title="Zalo">Zalo</a>`;
  $("#foot-cats").innerHTML = D.categories.map((c) => `<li><a href="#may">${esc(c.name)}</a></li>`).join("") + `<li><a href="#phu-tung">Phụ tùng máy in</a></li><li><a href="#video">Video máy chạy</a></li>`;
  $("#foot-tel").href = tel; $("#foot-tel").innerHTML = `${ic("phone")}${C.phone}`;
  $("#foot-contact").innerHTML = [["pin", esc(C.address)], ["clock", esc(C.hours)], ["mail", `<a href="mailto:${C.email}">${C.email}</a>`]].map(([i, t]) => `<li>${ic(i)}<span>${t}</span></li>`).join("");
  $("#foot-map").innerHTML = `<iframe loading="lazy" title="Bản đồ xưởng Quang Minh Đạt" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe><a class="foot-dir" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${q}">${ic("map")}Chỉ đường đến xưởng</a>`;
  $("#foot-bottom").textContent = `© ${new Date().getFullYear()} ${C.fullName} · Bản demo giao diện, số liệu mẫu.`;
  // floating contact: a call pill + Zalo on wide screens, a bottom bar on phones
  $("#fab").innerHTML = `<a class="fab-zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="">Zalo</a><a class="fab-call" href="${tel}" aria-label="Gọi ${C.phone}">${ic("phone")}<span>${C.phone}</span></a>`;
  $("#dock").innerHTML = `<a class="d-call" href="${tel}">${ic("phone")}Gọi</a><a class="d-zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}Zalo</a><a class="d-quote" href="#lien-he" data-quote="">Báo giá</a>`;
  L.bind();
})();
