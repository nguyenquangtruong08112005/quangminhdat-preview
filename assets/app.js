// Option 8 · "Tổ ong" (chosen design). Shared helpers and sample data come from window.L (assets/landing.js).
// One script for both pages: each block runs only if its element is on the page.
(function () {
  const { D, C, $, esc, video, machineOptions, tel, zalo } = window.L;
  const ic = (n) => window.icon(n);
  const IMG = "assets/img/";
  const img = (f, w, h, alt, lazy = true) => `<img src="${IMG}${f}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""} decoding="async">`;
  const zaloBtn = (cls = "line", id = "") => `<a class="btn ${cls}" href="${zalo}" target="_blank" rel="noopener" data-zalo="${id}">${ic("message")}Nhắn Zalo</a>`;
  const chips = (list) => `<p class="chips">${list.filter(Boolean).map((c) => `<span>${esc(c)}</span>`).join("")}</p>`;
  const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; return el; };
  const PARTS_CAT = { id: "phu-tung", name: "Linh kiện – phụ tùng", short: "Linh kiện, phụ tùng" };

  // ---- shared: header, contact, footer, floating buttons (client: phone only in header, floating buttons, footer)
  set("#logo", window.damecoLogo());
  set("#foot-logo", window.damecoLogo());
  const tc = $("#top-call");
  tc.href = tel; tc.setAttribute("aria-label", `Gọi ${C.phone}`); tc.innerHTML = `${ic("phone")}<span>${C.phone}</span>`;
  set("#machine-select", machineOptions());

  const q = encodeURIComponent(C.address);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${q}`;
  set("#contact-facts", [
    `<li class="facts-name">${ic("factory")}<span>${esc(C.fullName)}</span></li>`,
    `<li>${ic("pin")}<span>${esc(C.address)}</span><a class="link" href="${mapUrl}" target="_blank" rel="noopener">Chỉ đường</a></li>`,
    `<li>${ic("clock")}<span>Giờ làm việc: ${esc(C.hours)}</span></li>`,
    `<li>${ic("mail")}<a class="link" href="mailto:${C.email}">${esc(C.email)}</a></li>`,
    `<li class="facts-btns">${zaloBtn()}</li>`,
  ].join(""));

  set("#foot-text", `Chế tạo máy in Flexo cho ngành in ấn bao bì từ năm ${C.founded}. Bán linh kiện, phụ tùng máy in.<br><span class="legal">${esc(C.fullName)} · MST ${C.taxCode}</span>`);
  set("#foot-social", [[C.facebook, "facebook", "Facebook"], [C.youtube, "play", "YouTube"]].map(([u, i, t]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${t}" title="${t}">${ic(i)}</a>`).join("") + `<a href="${zalo}" target="_blank" rel="noopener" title="Zalo">Zalo</a>`);
  set("#foot-care", `<a class="care-box" href="mailto:${C.email}">${ic("mail")}<span><small>Gửi email cho công ty</small>${esc(C.email)}</span></a>
    <ul><li>${ic("clock")}<span>${esc(C.hours)}</span></li><li>${ic("message")}<a href="${zalo}" target="_blank" rel="noopener" data-zalo="">Nhắn Zalo để được tư vấn</a></li></ul>`);
  set("#foot-name", esc(C.fullName));
  set("#foot-contact", `<li>${ic("pin")}<span>${esc(C.address)}</span></li><li>${ic("phone")}<a href="${tel}">${C.phone}</a></li>`);
  set("#foot-map", `<iframe loading="lazy" title="Bản đồ xưởng Quang Minh Đạt" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe><a class="foot-dir" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${q}">${ic("map")}Chỉ đường đến xưởng</a>`);
  set("#foot-bottom", `© ${new Date().getFullYear()} ${esc(C.fullName)} · Bản demo giao diện, số liệu mẫu.`);
  // corner buttons (client R1-14): Zalo, Facebook, phone, YouTube; phones get the bottom bar instead
  set("#fab", [
    [zalo, "fab-zalo", "Nhắn Zalo", "Zalo", ' data-zalo=""'],
    [C.facebook, "fab-fb", "Facebook công ty", ic("facebook"), ""],
    [tel, "fab-call", `Gọi ${C.phone}`, ic("phone"), ""],
    [C.youtube, "fab-yt", "Kênh YouTube công ty", ic("play"), ""],
  ].map(([h, c, l, inner, extra]) => `<a class="${c}" href="${h}"${h === tel ? "" : ' target="_blank" rel="noopener"'} aria-label="${l}" title="${l}"${extra}>${inner}</a>`).join(""));
  set("#dock", `<a class="d-call" href="${tel}">${ic("phone")}Gọi</a><a class="d-zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}Zalo</a><a class="d-quote" href="#lien-he" data-quote="">Báo giá</a>`);

  // ---- homepage
  if ($("#hero-zalo")) { $("#hero-zalo").href = zalo; $("#hero-zalo").insertAdjacentHTML("afterbegin", ic("message")); }
  if ($("#yt-link")) $("#yt-link").href = C.youtube;

  // hero honeycomb: centre cell + a ring of six, all real photos (cut-outs sit on white, scenes fill the cell)
  const COMB = [
    ["m2-btd", 1014, 1600, "fit"], ["w-wide", 1800, 810, "fill"], ["p-shaft", 925, 1000, "fit"], ["m1-350-front", 998, 1400, "fit"],
    ["w-line", 630, 1400, "fill"], ["p-tape", 571, 900, "fit"], ["m2-350-nilon", 748, 1305, "fit"],
  ];
  set("#comb", COMB.map(([f, w, h, k], i) => `<span class="hx c${i} ${k}" style="--d:${i}">${img(f, w, h, "", false)}</span>`).join(""));

  // about (client R1-02, R1-15): only facts we have, no claims
  set("#about", `<p>${esc(C.fullName)} (thương hiệu DAMECO) thiết kế và chế tạo máy in Flexo cho ngành in ấn bao bì từ năm ${C.founded}, tại xưởng của công ty.</p>
    <p>Thế mạnh của công ty là máy in Flexo khăn lạnh, khăn ướt. Mỗi máy làm theo sản phẩm của khách: số màu, khổ in và bộ phận đi kèm. Công ty bán cả linh kiện, phụ tùng cho máy in.</p>`);
  set("#about-facts", [
    `<li>${ic("file")}<span>Mã số thuế ${C.taxCode}</span></li>`,
    `<li>${ic("factory")}<span>Xưởng chế tạo riêng, xem máy chạy thật khi hẹn trước</span></li>`,
    `<li>${ic("video")}<span>Video máy chạy trên kênh YouTube của công ty</span><a class="link" href="${C.youtube}" target="_blank" rel="noopener">Xem kênh</a></li>`,
  ].join(""));

  // featured machines with their clips (client R1-04; sample picks until the company chooses)
  const byId = (id) => D.machines.find((m) => m.id === id);
  const spec = (m) => [`${m.colors} màu`, `Khổ ${m.width} mm`, m.auto];
  set("#feat", ["khan-lanh-1-mau-tu-dong", "khan-uot-2-mau-2025", "tui-banh-mi-bao-dua"].map(byId).filter(Boolean).map((m) => `
    <article class="fm">
      ${video(m.video, m.name)}
      <div class="fm-body">
        <h3>${esc(m.name)}</h3>
        ${chips(spec(m))}
        <div class="fm-acts"><a class="btn red sm" href="#lien-he" data-quote="${m.id}">Hỏi giá máy này</a>${zaloBtn("line sm", m.id)}</div>
      </div>
    </article>`).join(""));

  // product groups (client R1-12): each opens the products page on that group
  const tile = (href, pic, name, note) => `<a class="cat" href="${href}"><span class="cat-pic">${pic}</span><span class="cat-body"><b>${esc(name)}</b><span>${esc(note)}</span></span></a>`;
  set("#cats", D.categories.map((c) => {
    const ms = D.machines.filter((m) => m.cat === c.id);
    return tile(`san-pham.html?nhom=${c.id}`, ms[0] ? window.L.img(ms[0].video, "") : "", c.name, `${ms.length} máy · xem máy`);
  }).join("") + tile(`san-pham.html?nhom=${PARTS_CAT.id}`, img("p-shaft", 925, 1000, ""), PARTS_CAT.name, "Trục phim in, dao gạt mực, băng keo"));

  // machines photographed at the workshop (names from the client's photo folders)
  const MACHINES = [
    ["m1-btd", 920, 1203, "Máy in Flexo 1 màu bán tự động", ["1 màu", "Bán tự động"]],
    ["m1-350", 985, 1400, "Máy 1 màu bán tự động khổ 350 mm", ["1 màu", "Khổ 350 mm"]],
    ["m1-nilon", 949, 1400, "Máy in Flexo 1 màu in túi nilon", ["1 màu", "Túi nilon"]],
    ["m2-btd-b", 855, 1247, "Máy in Flexo 2 màu bán tự động", ["2 màu", "Bán tự động"]],
    ["m2-350-nilon", 748, 1305, "Máy 2 màu khổ 350 mm in nilon", ["2 màu", "Khổ 350 mm"]],
    ["m1-350-nilon", 1015, 1184, "Máy 1 màu khổ 350 mm in nilon", ["1 màu", "Khổ 350 mm"]],
  ];
  set("#mx", MACHINES.map(([f, w, h, name, c]) => `
    <article class="m">
      <div class="m-hex">${img(f, w, h, name)}</div>
      <h3>${esc(name)}</h3>
      ${chips(c)}
      <a class="link" href="#lien-he" data-quote="">Hỏi giá máy này</a>
    </article>`).join(""));

  set("#vids", ["khan-lanh-3-mau", "tui-nilon-800", "mang-ep-mieng-ly"].map(byId).filter(Boolean)
    .map((m) => `<div class="vid">${video(m.video, m.name)}<h3>${esc(m.name)}</h3></div>`).join(""));

  // ---- products page (client R1-12, R1-13): groups incl. spare parts, then filter by colours and print width
  const prod = $("#prod");
  if (prod) {
    const GROUPS = [{ id: "", name: "Tất cả máy in" }, ...D.categories, PARTS_CAT];
    const st = { nhom: new URLSearchParams(location.search).get("nhom") || "", colors: 0, width: 0 };
    if (!GROUPS.some((g) => g.id === st.nhom)) st.nhom = "";
    const chip = (key, val, label) => `<button type="button" class="fchip" data-f="${key}" data-v="${val}" aria-pressed="${st[key] === val}">${esc(label)}</button>`;

    const render = () => {
      const g = GROUPS.find((x) => x.id === st.nhom);
      set("#prod-groups", GROUPS.map((x) => `<button type="button" class="pg" data-g="${x.id}" aria-pressed="${x.id === st.nhom}">${esc(x.name)}</button>`).join(""));
      $("#prod-title").textContent = g.name;
      history.replaceState(null, "", st.nhom ? `?nhom=${st.nhom}` : location.pathname);

      if (st.nhom === PARTS_CAT.id) {
        $("#prod-filters").hidden = true;
        $("#prod-count").textContent = `${D.parts.length} loại · hỏi thêm loại khác qua Zalo`;
        set("#prod-grid", D.parts.map((p) => `
          <article class="pc part-card"><div class="pc-pic"><img src="${p.photo}" width="${p.w}" height="${p.h}" alt="${esc(p.name)}" loading="lazy"></div>
            <div class="pc-body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="fm-acts"><a class="btn red sm" href="#lien-he" data-quote="phu-tung">Hỏi giá</a></div></div></article>`).join(""));
        return;
      }
      const inGroup = D.machines.filter((m) => !st.nhom || m.cat === st.nhom);
      const colors = [...new Set(inGroup.map((m) => m.colors))].sort((a, b) => a - b);
      const widths = [...new Set(inGroup.map((m) => m.width))].sort((a, b) => a - b);
      if (!colors.includes(st.colors)) st.colors = 0;
      if (!widths.includes(st.width)) st.width = 0;
      $("#prod-filters").hidden = false;
      set("#f-colors", chip("colors", 0, "Tất cả") + colors.map((c) => chip("colors", c, `${c} màu`)).join(""));
      set("#f-widths", chip("width", 0, "Tất cả") + widths.map((w) => chip("width", w, `${w} mm`)).join(""));
      const list = inGroup.filter((m) => (!st.colors || m.colors === st.colors) && (!st.width || m.width === st.width));
      $("#prod-count").textContent = `${list.length} máy · thông số mẫu, giá liên hệ`;
      set("#prod-grid", list.length ? list.map((m) => `
        <article class="pc">${video(m.video, m.name)}
          <div class="pc-body"><h3>${esc(m.name)}</h3>${chips(spec(m))}
            <div class="fm-acts"><a class="btn red sm" href="#lien-he" data-quote="${m.id}">Hỏi giá</a>${zaloBtn("line sm", m.id)}</div></div></article>`).join("")
        : `<p class="empty">Chưa có máy đúng bộ lọc này. Nhắn Zalo để hỏi máy làm theo yêu cầu.</p>`);
    };
    prod.addEventListener("click", (e) => {
      const b = e.target.closest("[data-g],[data-f]");
      if (!b) return;
      if (b.dataset.g !== undefined) { st.nhom = b.dataset.g; st.colors = st.width = 0; }
      else st[b.dataset.f] = +b.dataset.v;
      render();
    });
    render();
  }

  window.L.bind();
})();
