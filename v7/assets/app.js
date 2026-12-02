// Option 7 · "Cuộn màng". Shared helpers and sample data come from window.L (../v3/assets/landing.js).
(function () {
  const { D, C, $, $$, esc, video, machineOptions, tel, zalo } = window.L;
  const ic = (n) => window.icon(n);
  const IMG = "../v1/assets/img/";
  const img = (f, w, h, alt, lazy = true) => `<img src="${IMG}${f}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""} decoding="async">`;
  const callBtn = () => `<a class="btn red" href="${tel}">${ic("phone")}Gọi ${C.phone}</a>`;
  const zaloBtn = () => `<a class="btn line" href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}Nhắn Zalo</a>`;

  $("#logo").innerHTML = window.damecoLogo();
  $("#foot-logo").innerHTML = window.damecoLogo();
  const tc = $("#top-call");
  tc.href = tel; tc.setAttribute("aria-label", `Gọi ${C.phone}`); tc.innerHTML = `${ic("phone")}<span>${C.phone}</span>`;
  $("#hero-btns").innerHTML = callBtn() + zaloBtn();
  $("#contact-btns").innerHTML = callBtn() + zaloBtn();
  $("#big-tel").href = tel; $("#big-tel").textContent = C.phone;
  $("#machine-select").innerHTML = machineOptions();
  $("#yt-link").href = C.youtube;

  // the film moves with the page: one CSS variable, read by every .film and .roll
  const root = document.documentElement;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => { root.style.setProperty("--run", scrollY * 0.7); ticking = false; });
    }, { passive: true });
  }

  // machines photographed at the workshop (names from the client's photo folders)
  const MACHINES = [
    ["m1-btd", 920, 1203, "Máy in Flexo 1 màu bán tự động", ["1 màu", "Bán tự động"]],
    ["m1-350", 985, 1400, "Máy 1 màu bán tự động khổ 350 mm", ["1 màu", "Khổ 350 mm"]],
    ["m1-nilon", 949, 1400, "Máy in Flexo 1 màu in túi nilon", ["1 màu", "Túi nilon"]],
    ["m2-btd", 1014, 1600, "Máy in Flexo 2 màu bán tự động", ["2 màu", "Bán tự động"]],
    ["m2-350-nilon", 748, 1305, "Máy 2 màu khổ 350 mm in nilon", ["2 màu", "Khổ 350 mm", "Nilon"]],
    ["m1-350-nilon", 1015, 1184, "Máy 1 màu bán tự động khổ 350 mm in nilon", ["1 màu", "Khổ 350 mm", "Nilon"]],
  ];
  $("#line-up").innerHTML = MACHINES.map(([f, w, h, name], i) =>
    `<button type="button" class="unit" data-i="${i}" aria-pressed="false"><span class="unit-img">${img(f, w, h, "")}</span><span class="unit-no">${String(i + 1).padStart(2, "0")}</span><span class="sr">${esc(name)}</span></button>`).join("");
  function pick(i) {
    const [f, w, h, name, chips] = MACHINES[i];
    $$("#line-up .unit").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.i === i)));
    $("#pick").innerHTML = `
      <div class="pick-img">${img(f, w, h, name, false)}</div>
      <div class="pick-body">
        <p class="pick-no">Máy ${String(i + 1).padStart(2, "0")} / ${String(MACHINES.length).padStart(2, "0")}</p>
        <h3>${esc(name)}</h3>
        <p class="chips">${chips.map((c) => `<span>${esc(c)}</span>`).join("")}</p>
        <p class="pick-note">Khổ in, tốc độ và bộ phận làm theo sản phẩm bạn cần in. Giá liên hệ.</p>
        <div class="btns"><a class="btn red" href="#lien-he" data-quote="">Hỏi giá máy này</a>${zaloBtn()}</div>
      </div>`;
  }
  $("#line-up").addEventListener("click", (e) => { const b = e.target.closest(".unit"); if (b) pick(+b.dataset.i); });
  pick(3);

  // how a Flexo press prints: numbers on the diagram, legend beside it
  const STEPS = [
    ["Cuộn màng chưa in", "Màng nilon, giấy hoặc vải không dệt được lắp vào đầu máy.", 90, 306],
    ["Bộ trục lấy mực", "Lấy mực từ khay và truyền đều lên bản in.", 350, 46, "Bán tại xưởng"],
    ["Dao gạt mực", "Gạt mực thừa trên trục để màu in đều, không vệt sọc.", 448, 14, "30 mm, 50 mm"],
    ["Trục phim in", "Bản in dán lên trục bằng băng keo hai mặt. Mỗi màu một trục.", 470, 136, "Trục và băng keo"],
    ["Trục ép", "Ép màng vào bản in để hình in ra rõ nét.", 470, 252],
    ["Bộ sấy", "Làm khô mực trước khi cuộn lại.", 675, 148],
    ["Cuộn thành phẩm", "Màng đã in cuộn lại, sẵn sàng cắt và làm túi, bao.", 900, 314],
  ];
  $("#nums").innerHTML = STEPS.map(([, , x, y, sold], i) =>
    `<g class="num${sold ? " sold" : ""}" data-k="${i + 1}" transform="translate(${x} ${y})"><circle r="17"/><text y="6">${i + 1}</text></g>`).join("");
  $("#legend").innerHTML = STEPS.map(([t, d, , , sold], i) =>
    `<li><button type="button" data-k="${i + 1}" aria-pressed="false"><span class="k">${i + 1}</span><span class="lt"><b>${esc(t)}</b>${sold ? `<em>${esc(sold)}</em>` : ""}<span>${esc(d)}</span></span></button></li>`).join("");
  const press = $("#press");
  function focusStep(k) {
    const same = press.dataset.on === String(k);
    press.dataset.on = same ? "" : k;
    $$("#press .part, #press .num").forEach((g) => g.classList.toggle("on", !same && g.dataset.k === String(k)));
    $$("#legend button").forEach((b) => b.setAttribute("aria-pressed", String(!same && b.dataset.k === String(k))));
  }
  $("#legend").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) focusStep(+b.dataset.k); });
  press.addEventListener("click", (e) => { const g = e.target.closest(".num"); if (g) focusStep(+g.dataset.k); });

  // parts the company sells (client answers, 02/12)
  const PARTS = [
    ["p-shaft", 925, 1000, "Trục phim in", "Trục dán phim (bản in) cho máy in Flexo."],
    ["p-blade", 1000, 555, "Dao gạt mực", "Bản 30 mm và 50 mm."],
    ["p-tape", 571, 900, "Băng keo dán bản", "Băng keo hai mặt dán bản in lên trục."],
  ];
  $("#parts").innerHTML = PARTS.map(([f, w, h, n, d]) =>
    `<article class="part"><div class="part-img">${img(f, w, h, n)}</div><div class="part-body"><h3>${esc(n)}</h3><p>${esc(d)}</p><a class="link" href="#lien-he" data-quote="phu-tung">Hỏi giá</a></div></article>`).join("");

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.address)}`;
  const facts = [`<li>${ic("pin")}<span>${esc(C.address)}</span><a class="link" href="${mapUrl}" target="_blank" rel="noopener">Chỉ đường</a></li>`,
    `<li>${ic("clock")}<span>Giờ làm việc: ${esc(C.hours)}</span></li>`];
  $("#xuong-facts").innerHTML = facts.join("");
  $("#contact-facts").innerHTML = facts.join("") + `<li>${ic("mail")}<a class="link" href="mailto:${C.email}">${esc(C.email)}</a></li>`;

  $("#vids").innerHTML = ["khan-uot-2-mau-2025", "tui-pe-pp-2-mau-500", "flexo-truc-dong-2in1"]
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
