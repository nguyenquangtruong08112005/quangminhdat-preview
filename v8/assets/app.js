// Option 8 · "Tổ ong". Shared helpers and sample data come from window.L (../v3/assets/landing.js).
(function () {
  const { D, C, $, esc, video, machineOptions, tel, zalo } = window.L;
  const ic = (n) => window.icon(n);
  const IMG = "../v1/assets/img/";
  const img = (f, w, h, alt, lazy = true) => `<img src="${IMG}${f}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""} decoding="async">`;
  const callBtn = (cls = "red") => `<a class="btn ${cls}" href="${tel}">${ic("phone")}Gọi ${C.phone}</a>`;
  const zaloBtn = (cls = "line") => `<a class="btn ${cls}" href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}Nhắn Zalo</a>`;

  $("#logo").innerHTML = window.damecoLogo();
  $("#foot-logo").innerHTML = window.damecoLogo();
  const tc = $("#top-call");
  tc.href = tel; tc.setAttribute("aria-label", `Gọi ${C.phone}`); tc.innerHTML = `${ic("phone")}<span>${C.phone}</span>`;
  $("#hero-tel").href = tel; $("#hero-tel-num").textContent = C.phone;
  $("#hero-zalo").href = zalo; $("#hero-zalo").insertAdjacentHTML("afterbegin", ic("message"));
  $("#band-tel").href = tel; $("#band-tel").textContent = C.phone;
  $("#band-btns").innerHTML = callBtn("navy") + zaloBtn("line-navy");
  $("#machine-select").innerHTML = machineOptions();
  $("#yt-link").href = C.youtube;

  // hero honeycomb: centre cell + a ring of six, all real photos (cut-outs sit on white, scenes fill the cell)
  const COMB = [
    ["m2-btd", 1014, 1600, "fit"], ["w-wide", 1800, 810, "fill"], ["p-shaft", 925, 1000, "fit"], ["m1-350-front", 998, 1400, "fit"],
    ["w-line", 630, 1400, "fill"], ["p-tape", 571, 900, "fit"], ["m2-350-nilon", 748, 1305, "fit"],
  ];
  $("#comb").innerHTML = COMB.map(([f, w, h, k], i) => `<span class="hx c${i} ${k}" style="--d:${i}">${img(f, w, h, "", false)}</span>`).join("");

  // machines photographed at the workshop (names from the client's photo folders)
  const MACHINES = [
    ["m1-btd", 920, 1203, "Máy in Flexo 1 màu bán tự động", ["1 màu", "Bán tự động"]],
    ["m1-350", 985, 1400, "Máy 1 màu bán tự động khổ 350 mm", ["1 màu", "Khổ 350 mm"]],
    ["m1-nilon", 949, 1400, "Máy in Flexo 1 màu in túi nilon", ["1 màu", "Túi nilon"]],
    ["m2-btd-b", 855, 1247, "Máy in Flexo 2 màu bán tự động", ["2 màu", "Bán tự động"]],
    ["m2-350-nilon", 748, 1305, "Máy 2 màu khổ 350 mm in nilon", ["2 màu", "Khổ 350 mm"]],
    ["m1-350-nilon", 1015, 1184, "Máy 1 màu khổ 350 mm in nilon", ["1 màu", "Khổ 350 mm"]],
  ];
  $("#mx").innerHTML = MACHINES.map(([f, w, h, name, chips]) => `
    <article class="m">
      <div class="m-hex">${img(f, w, h, name)}</div>
      <h3>${esc(name)}</h3>
      <p class="chips">${chips.map((c) => `<span>${esc(c)}</span>`).join("")}</p>
      <a class="link" href="#lien-he" data-quote="">Hỏi giá máy này</a>
    </article>`).join("");

  // what the machines print: the five product groups, each with a video of a machine printing it (sample data)
  $("#in-list").innerHTML = D.categories.map((c) => {
    const m = D.machines.find((x) => x.cat === c.id && x.video);
    return `<li><span>${esc(c.short)}</span>${m ? `<a class="link light" href="https://www.youtube.com/watch?v=${m.video}" target="_blank" rel="noopener">Xem máy chạy</a>` : ""}</li>`;
  }).join("");

  // parts the company sells (client answers, 02/12)
  const PARTS = [
    ["p-shaft", 925, 1000, "Trục phim in", "Trục dán phim (bản in) cho máy in Flexo."],
    ["p-blade", 1000, 555, "Dao gạt mực", "Bản 30 mm và 50 mm."],
    ["p-tape", 571, 900, "Băng keo dán bản", "Băng keo hai mặt dán bản in lên trục."],
  ];
  $("#parts").innerHTML = PARTS.map(([f, w, h, n, d]) =>
    `<article class="part"><div class="part-hex">${img(f, w, h, n)}</div><div><h3>${esc(n)}</h3><p>${esc(d)}</p><a class="link" href="#lien-he" data-quote="phu-tung">Hỏi giá</a></div></article>`).join("");

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.address)}`;
  const facts = [`<li>${ic("pin")}<span>${esc(C.address)}</span><a class="link" href="${mapUrl}" target="_blank" rel="noopener">Chỉ đường</a></li>`,
    `<li>${ic("clock")}<span>Giờ làm việc: ${esc(C.hours)}</span></li>`];
  $("#xuong-facts").innerHTML = facts.join("");
  $("#contact-facts").innerHTML = facts.join("") + `<li>${ic("mail")}<a class="link" href="mailto:${C.email}">${esc(C.email)}</a></li>` + `<li class="facts-btns">${callBtn()}${zaloBtn()}</li>`;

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
