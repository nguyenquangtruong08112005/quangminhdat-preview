// Option 8 · "Tổ ong" (chosen design). Shared helpers and sample data come from window.L (assets/landing.js).
// One script for every page: each block runs only if its element is on the page.
(function () {
  const { D, C, $, $$, esc, video, photo, machineOptions, specRows, tel, zalo } = window.L;
  const qs = new URLSearchParams(location.search);
  const mLink = (m) => `may.html?id=${m.id}`;
  const ic = (n) => window.icon(n);
  const IMG = "assets/img/";
  const fit = (tag, [w, l, t]) => tag.replace("<img ", `<img class="fit" style="width:${w}%;left:${l}%;top:${t}%" `); // hero cells: place a photo by its measured machine outline
const img = (f, w, h, alt, lazy = true) => `<img src="${IMG}${f}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""} decoding="async">`;
  const zaloBtn = (cls = "line", id = "") => `<a class="btn ${cls}" href="${zalo}" target="_blank" rel="noopener" data-zalo="${id}">${ic("message")}Nhắn Zalo</a>`;
  const chips = (list) => `<p class="chips">${list.filter(Boolean).map((c) => `<span>${esc(c)}</span>`).join("")}</p>`;
  const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; return el; };
  const PARTS_CAT = { id: "phu-tung", name: "Linh kiện – phụ tùng", short: "Linh kiện, phụ tùng" };

  // ---- shared: header, contact, footer, floating buttons (client: phone only in header, floating buttons, footer)
  set("#logo", window.damecoLogo() + `<span class="logo-name" aria-hidden="true">Công Ty TNHH Cơ Điện Tử<br>Quang Minh Đạt</span>`); // client C2-3a: the name by the logo, out of the hero
  set("#foot-logo", window.damecoLogo());
  // company mark in the corner of every product photo (client 04/12): the header logo as one data-URI background (--mark),
  // with the brand colours written in, so a page of photos doesn't repeat the SVG markup
  const rootCss = getComputedStyle(document.documentElement);
  const markSvg = window.damecoLogo().replace(' class="dmc"', ' xmlns="http://www.w3.org/2000/svg"')
    .replace(/class="lg-r"/g, `fill="${rootCss.getPropertyValue("--lg-red").trim()}"`).replace(/class="lg-b"/g, `fill="${rootCss.getPropertyValue("--lg-blue").trim()}"`);
  document.documentElement.style.setProperty("--mark", `url("data:image/svg+xml,${encodeURIComponent(markSvg)}")`);
  const tc = $("#top-call");
  tc.href = tel; tc.setAttribute("aria-label", `Gọi ${C.phone}`); tc.innerHTML = `${ic("phone")}<span><b class="tc-l">Hotline: </b>${C.phone}</span>`;
  set("#machine-select", machineOptions(qs.get("may") || qs.get("id") || "")); // ?may= from "Hỏi giá" on another page, ?id= on a machine page
  $$("a[data-zalo]:not([href])").forEach((a) => { a.href = zalo; });

  const q = encodeURIComponent(C.address);
  const mapUrl = C.mapLink; // client R3-17: the company's own Maps listing
  if ($("#contact-facts") && document.body.classList.contains("pg-contact")) {
    $("#contact-facts").insertAdjacentHTML("beforebegin", `<div class="m-quick-contact vp-mobile">
      <a href="${tel}">${ic("phone")}<span>Gọi điện</span></a>
      <a href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}<span>Nhắn Zalo</span></a>
      <a href="${mapUrl}" target="_blank" rel="noopener" aria-label="Chỉ đường đến xưởng" title="Chỉ đường">${ic("map")}<span>Chỉ đường</span></a>
      <a href="mailto:${C.email}">${ic("mail")}<span>Email</span></a>
    </div>`);
  }
  set("#contact-facts", [
    `<li class="facts-name">${ic("phone")}<span>Hotline: <a href="${tel}">${C.phone}</a></span></li>`, // client C2-15: the name is now the heading
    `<li>${ic("pin")}<span>${esc(C.address)}</span><a class="dir-ic" href="${mapUrl}" target="_blank" rel="noopener" aria-label="Chỉ đường đến xưởng" title="Chỉ đường">${ic("map")}<span class="dir-lbl">Chỉ đường</span></a></li>`,
    `<li>${ic("clock")}<span>Giờ làm việc: ${esc(C.hours)}</span></li>`,
    `<li>${ic("mail")}<a class="link" href="mailto:${C.email}">${esc(C.email)}</a></li>`,
    `<li class="facts-btns">${zaloBtn()}</li>`,
  ].join(""));

  set("#foot-text", `<span class="legal">${esc(C.fullName)}<br>MST ${C.taxCode}</span>`); // client 04/12: the "Chế tạo… phụ tùng" sentence is gone
  set("#foot-social", [[C.facebook, "facebook", "Facebook"], [C.youtube, "play", "YouTube"]].map(([u, i, t]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${t}" title="${t}">${ic(i)}</a>`).join("") + `<a href="${zalo}" target="_blank" rel="noopener" title="Zalo">Zalo</a>`);
  set("#foot-care", `<a class="care-box" href="mailto:${C.email}">${ic("mail")}<span><small>Gửi email cho công ty</small>${esc(C.email)}</span></a>
    <ul><li>${ic("clock")}<span>${esc(C.hours)}</span></li><li>${ic("message")}<a href="${zalo}" target="_blank" rel="noopener" data-zalo="">Nhắn Zalo để được tư vấn</a></li></ul>`);
  set("#foot-name", esc(C.fullName));
  set("#foot-contact", `<li>${ic("pin")}<span>${esc(C.address)}</span><a class="dir-ic vp-mobile" target="_blank" rel="noopener" href="${mapUrl}" aria-label="Chỉ đường đến xưởng" title="Chỉ đường">${ic("map")}</a></li><li>${ic("phone")}<a href="${tel}">${C.phone}</a></li>`);
  if ($("#foot-map")) {
    $("#foot-map").insertAdjacentHTML("beforebegin", `<button type="button" class="m-map-btn vp-mobile" aria-expanded="false">${ic("map")}<span>Xem bản đồ xưởng</span></button>`);
    $("#foot-map").innerHTML = `<iframe loading="lazy" title="Bản đồ xưởng Quang Minh Đạt" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(C.mapPlace)}&ftid=${C.mapFtid}&output=embed"></iframe><a class="foot-dir" target="_blank" rel="noopener" href="${mapUrl}" aria-label="Chỉ đường đến xưởng">${ic("map")}<span class="dir-lbl">Chỉ đường đến xưởng</span></a>`;
  }
  set("#foot-bottom", `<span>© ${new Date().getFullYear()} ${esc(C.fullName)}</span><span>Bản demo giao diện, số liệu mẫu.</span><a href="tuyen-dung.html">Tuyển dụng</a><a href="chinh-sach-bao-mat.html">Chính sách bảo mật</a>`);
  set("#pp-email", `<a href="mailto:${C.email}">${esc(C.email)}</a>`);
  // corner buttons (client R1-14): Zalo, Facebook, phone, YouTube; phones get the bottom bar instead
  set("#fab", [
    [zalo, "fab-zalo", "Nhắn Zalo", "Zalo", ' data-zalo=""'],
    [C.facebook, "fab-fb", "Facebook công ty", ic("facebook"), ""],
    [tel, "fab-call", `Gọi ${C.phone}`, ic("phone"), ""],
    [C.youtube, "fab-yt", "Kênh YouTube công ty", ic("play"), ""],
  ].map(([h, c, l, inner, extra]) => `<a class="${c}" href="${h}"${h === tel ? "" : ' target="_blank" rel="noopener"'} aria-label="${l}" title="${l}"${extra}>${inner}</a>`).join(""));
  set("#dock", `<a class="d-call" href="${tel}">${ic("phone")}Gọi điện</a><a class="d-zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}Nhắn Zalo</a><a class="d-quote" href="lien-he.html" data-quote="">Nhận báo giá</a>`);

  // ---- homepage
  if ($("#hero-zalo")) $("#hero-zalo").insertAdjacentHTML("afterbegin", ic("message"));
  if ($("#yt-link")) $("#yt-link").href = C.youtube;

  // hero (client C2-6a, C2-26, R3-01): seven studio shots in an even flower on a pointy-top hex lattice (step 1, rows .866 apart),
  // mirrored so it reads right to left; R3-01 kept the top two and the dyeing machine and filled the other four with the client's new shots.
  // Small hexes fill the free points next to it on the same lattice at a third of the step.
  {
    const W = 3, H = 2.887, Y = .866, pos = (x, y, w) => `left:${(W - x - w / 2) / W * 100}%;top:${(y - w * .577) / H * 100}%;width:${w / W * 100}%`;
    // R4-01 (redo 10/12): each photo is scaled and moved so its machine just touches the hex walls, centred; [width, left, top] in % of the cell,
    // measured once from the machine outline against the studio grey (redo the numbers if a photo changes)
    const shots = [["s-m1-roll", 952, 1100, [82.3, 12.8, 10.2]], ["s-m2", 953, 1100, [101.7, -7.5, -.6]], ["s-dye", 953, 1100, [99.1, .5, 1.6]], ["s-r3-a", 378, 694, [71, 13, -6.5]], ["s-r3-b", 459, 662, [73, 14.8, 6.2]], ["s-r3-c", 426, 585, [92, 2, -5.6]], ["s-r3-d", 343, 787, [73.7, 14.8, -30.1]]];
    const cells = [[0, 0], [0, 1], [1, 1], [1, 0], [1, -1], [2, 1], [2, 0]].map(([r, c]) => [c + (r % 2) / 2 + 1, r * Y + .577]); // [1,0] is the centre
    let html = cells.map(([x, y], i) => `<span class="hc" style="${pos(x, y, .97)};--d:${i}"><span>${fit(img(shots[i][0], shots[i][1], shots[i][2], "", false), shots[i][3])}</span></span>`).join("");
    const mix = "gwgwogwgwgwgwgw", s = .3; let n = 0; // one tone per free point, in lattice order: w white, g grey, o empty (user 06/12: neutrals only, a calmer first screen)
    for (let j = 0; j <= 10; j++) for (let i = -2; i <= 10; i++) {
      const x = .5 + i / 3 + (j % 2) / 6, y = .577 + j * Y / 3;
      const d = Math.min(...cells.map(([cx, cy]) => Math.hypot(cx - x, cy - y))), free = d > .6 && d < 1.1; // .577 touches a photo's tip, .667 clears; hug the cluster
      if (!free || x < s / 2 || x > W - s / 2 || y < s * .577 || y > H - s * .577) continue;
      const k = mix[n++] || "g";
      if (k !== "o") html += `<span class="hx hx-${k}" style="${pos(x, y, s - .03)};--d:${7 + (i + j) % 5}"></span>`;
    }
    set("#comb", html);
  }

  // about (client C2-10b–d, 05/12): full 3 paragraphs on desktop & dedicated About page; concise summary on mobile homepage
  if ($("#about")) {
    const aboutDesktop = `<p>Công ty được thành lập với định hướng: cung cấp các giải pháp công nghệ, thiết bị và chế tạo máy để đáp ứng yêu cầu phát triển của ngành cơ khí trong nước, đồng thời từng bước nâng cao công nghệ chế tạo máy tại Việt Nam, thay thế các sản phẩm nhập ngoại và xuất khẩu đi các nước.</p>
      <p>Thế mạnh của công ty là máy in Flexo, trục đồng từ 1 đến 4 màu (khăn ướt, túi bánh mì, túi chống ẩm…). Có thể đáp ứng chế tạo máy móc theo yêu cầu in ấn của khách hàng về số màu in, khổ in và các bộ phận đi kèm.</p>
      <p>Ngoài ra, chúng tôi còn cung cấp linh kiện, phụ tùng máy móc thay thế trong ngành in ấn.</p>`;
    const aboutMobile = `<p>Thành lập từ năm 2020 tại Bình Chánh (TP.HCM), DAMECO chuyên thiết kế, chế tạo máy in Flexo và trục đồng 1–4 màu theo mẫu sản phẩm của xưởng (khăn ướt, nilon, túi giấy…), đồng thời cung cấp đầy đủ phụ tùng thay thế trong nước.</p>`;
    const isHome = document.body.classList.contains("home");
    if (isHome) {
      $("#about").classList.remove("about");
      $("#about").innerHTML = `<div class="about vp-desktop">${aboutDesktop}</div><div class="about vp-mobile">${aboutMobile}</div>`
        + `<a class="m-more-link vp-mobile" href="gioi-thieu.html">Xem giới thiệu đầy đủ →</a>`;
    } else {
      $("#about").classList.add("about");
      $("#about").innerHTML = aboutDesktop;
    }
  }

  const byId = (id) => D.machines.find((m) => m.id === id);
  const part = (id) => D.parts.find((p) => p.id === id);
  const spec = (m) => m.cat === PARTS_CAT.id ? [m.spec] : [m.colors ? `${m.colors} màu` : m.tech, m.width && `Khổ ${m.width} mm`, m.auto].filter(Boolean);
  // one card for machines and parts (featured, products, related): the whole card opens the detail page;
  // no "Hỏi giá" outside (client C2-3b, C2-22a), the advice button lives on the detail page
  const mcard = (m, lazy = true) => `
    <article class="mc">
      <div class="mc-pic">${photo(m.photos[0], m.name, lazy)}</div>
      <div class="mc-body">
        <h3><a class="mc-link" href="${mLink(m)}">${esc(m.name)}</a></h3>
        <p class="mc-spec">${spec(m).map((s) => `<span>${esc(s)}</span>`).join("")}</p>
        <span class="mc-more" aria-hidden="true">${m.cat === PARTS_CAT.id ? "Tìm hiểu thêm" : "Xem chi tiết"}</span>
      </div>
    </article>`;
  // featured (client C2-11a + R2-05): one machine per group the client named (khăn ướt, nilon, nhuộm nền) plus one of ours, 4 for the grid
  const breadCard = `<article class="mc"><div class="mc-pic mc-clip">${window.L.img("K6Akm9JhRN0", "")}</div><div class="mc-body"><h3><a class="mc-link" href="san-pham.html?nhom=tui-banh-mi">Máy in túi bánh mì, bao đũa</a></h3><p class="mc-spec"><span>Túi bánh mì</span><span>Bao đũa</span><span>Bao tăm</span></p><span class="mc-more" aria-hidden="true">Xem chi tiết</span></div></article>`;
  const feat = [...new Set([qs.get("may"), "flexo-2-mau-ban-tu-dong", "flexo-1-mau-350-nilon", "may-nhuom-nen-giay-650"])].map(byId).filter(Boolean);
  set("#feat", feat.slice(0, 3).map((m) => mcard(m)).join("") + (feat.length > 3 ? mcard(feat[3]) : breadCard)); // the thank-you page puts the machine asked about first

  // product groups (client R2-02): an index list on desktop, 2x3 icon tiles on mobile
  const groupRows = [...D.categories, { ...PARTS_CAT, icon: "gears", kw: "Trục phim in, dao gạt mực, băng keo dán bản…" }];
  set("#cats", groupRows.map((c) => `<a class="gi" href="san-pham.html?nhom=${c.id}"><span class="gi-ic">${ic(c.icon)}</span><span class="gi-t"><b>${esc(c.name)}</b><b class="gi-s" aria-hidden="true">${esc(c.short)}</b></span><span class="gi-n" aria-hidden="true"></span></a>`).join(""));

  // workshop machines (client R2-06): one connected sheet on desktop; mobile keeps the custom-build CTA + link to /san-pham/
  if ($("#mx")) {
    set("#mx", D.machines.map((m) => `<a class="sh" href="${mLink(m)}"><span class="sh-pic">${photo(m.photos[0], m.name)}</span><span class="sh-name">${esc(m.name)}</span><span class="sh-go">Xem máy</span></a>`).join("")
      + `<a class="sh sh-cta" href="#lien-he" data-quote=""><b>Quý khách cần máy theo sản phẩm riêng?</b><span>Quý khách vui lòng gửi mẫu sản phẩm cần in, công ty sẽ chế tạo máy theo số màu và khổ in quý khách cần.</span><span class="sh-go">Gửi yêu cầu</span></a>`);
    $("#mx").insertAdjacentHTML("afterend", `<a class="m-all-btn vp-mobile" href="san-pham.html">Xem tất cả ${D.machines.length} dòng máy →</a>`);
  }

  const vid = (v) => `<div class="vid">${video(v.video, v.title)}<h3>${v.id ? `<a href="may.html?id=${v.id}">${esc(v.title)}</a>` : esc(v.title)}</h3></div>`;
  set("#vids", D.videos.slice(0, 3).map(vid).join("")); // the first three: current machines, linked to their pages

  // buying process: the client asked for it; the steps are a draft until the company confirms them
  // shown as one flow: hexagon nodes on a line that fills in when the list scrolls into view
  set("#steps", [
    ["message", "Gửi mẫu sản phẩm", "Quý khách gửi ảnh hoặc mẫu sản phẩm cần in, số màu và khổ in qua Zalo, hoặc gửi trực tiếp sản phẩm mẫu đến công ty."],
    ["receipt", "Tư vấn, báo giá", "Bộ phận kỹ thuật tư vấn cấu hình máy phù hợp và gửi báo giá đến quý khách."],
    ["play", "Xem máy trực tiếp", "Hỗ trợ khách hàng xem máy vận hành tùy theo tiến độ sản xuất và bàn giao."],
    ["ruler", "Thiết kế bản vẽ kỹ thuật", "Bộ phận kỹ thuật thiết kế bản vẽ theo mẫu sản phẩm của quý khách, sau đó chế tạo, lắp đặt và chạy thử máy."],
    ["check", "Bàn giao, hướng dẫn vận hành", "Bàn giao máy, hướng dẫn vận hành, sử dụng máy và nghiệm thu sản phẩm cùng quý khách."],
  ].map(([i, t, d], n) => `<li class="step" style="--n:${n}"><span class="step-n">${ic(i)}</span><span class="step-k">Bước ${n + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join(""));

  // why choose us: the company's words (meeting 26/11, client C2-17b–d 05/12); no numbers sold, no claims beyond that
  set("#why", [
    ["gears", "Cải tiến theo công nghệ mới", "Luôn tìm tòi, học hỏi để cải tiến máy theo công nghệ mới và phát triển sản phẩm tốt hơn."],
    ["wrench", "Chế tạo theo yêu cầu", "Số màu, khổ in và bộ phận đi kèm được làm theo sản phẩm của quý khách."],
    ["thumbsUp", "Dễ sử dụng", "Máy dễ vận hành, kỹ thuật viên hướng dẫn công nhân ngay khi lắp đặt."],
    ["package", "Chủ động phụ tùng thay thế", "Máy chế tạo trong nước nên trục phim in, dao gạt mực, trục cao su… thay nhanh, không chờ hàng nhập, giảm thời gian dừng máy."],
    ["tag", "Giá hợp lý", "Hợp lý so với máy nhập từ Trung Quốc, Nhật Bản. Công ty báo giá theo từng cấu hình máy."],
    ["shield", "Chăm sóc khách hàng nhanh chóng", "Hướng dẫn, bảo hành và hỗ trợ kỹ thuật qua điện thoại, Zalo."],
  ].map(([i, t, d]) => `<li>${ic(i)}<h3>${t}</h3><p>${d}</p></li>`).join(""));

  // FAQ (client C2-14): the draft answers use only what the company has told us; the note stays until it confirms them
  set("#faq", D.faq.map(([q, a], i) => `<li><details name="faq"${i ? "" : " open"}><summary>${esc(q)}<span class="faq-x" aria-hidden="true"></span></summary><div class="faq-a"><p>${esc(a)}</p></div></details></li>`).join(""));
  if ($("#faq-zalo")) $("#faq-zalo").href = zalo;

  // thank-you page (user 07/12): a small honeycomb on the hero lattice, the navy cell ticks; the next steps with step 1 done
  if ($("#done-comb")) {
    const W = 3, H = 2.887, pos = (x, y, w) => `left:${(x + 1.5 - w / 2) / W * 100}%;top:${(y + 1.443 - w * .577) / H * 100}%;width:${w / W * 100}%`;
    const cells = [[0, 0, .97, "main"], [.5, -.866, .97, "s-m2"], [-.5, .866, .97, "s-shaft"], [1, 0, .97, "g"], [-1, 0, .6, "w"], [-.5, -.866, .45, "r"], [.5, .866, .6, "w"], [1.25, -.433, .3, "g"]];
    set("#done-comb", cells.map(([x, y, w, k], i) => k === "main" ? `<span class="hc dc-main" style="${pos(x, y, w)};--d:0"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/></svg></span>`
      : k.startsWith("s-") ? `<span class="hc" style="${pos(x, y, w)};--d:${i}"><span>${k === "s-m2" ? fit(img(k, 953, 1100, "", false), [101.7, -7.5, -.6]) : img(k, 953, 1100, "", false)}</span></span>`
      : `<span class="hx hx-${k}" style="${pos(x, y, w)};--d:${i}"></span>`).join(""));
    set("#done-hours", esc(C.hours));
    const asked = byId(qs.get("may"));
    if (asked) { $("#done-may").hidden = false; $("#done-may-link").href = mLink(asked); $("#done-may-link").textContent = asked.name; }
    set("#next-steps", [
      ["check", "Đã nhận yêu cầu", "Yêu cầu tư vấn của quý khách đã được gửi đến công ty."],
      ["phone", "Kỹ thuật gọi lại", "Bộ phận kỹ thuật gọi lại trong giờ làm việc để hỏi thêm về sản phẩm cần in, số màu và khổ in."],
      ["receipt", "Tư vấn, báo giá", "Công ty tư vấn cấu hình máy phù hợp và gửi báo giá đến quý khách."],
    ].map(([i, t, d], n) => `<li class="step" style="--n:${n}"><span class="step-n">${ic(i)}</span><span class="step-k">${n ? "Bước " + (n + 1) : "Đã xong"}</span><h3>${t}</h3><p>${d}</p></li>`).join(""));
  }

  // news (sample posts until the company writes real ones)
  const curPost = D.posts.find((p) => p.id === qs.get("id"));
  const postsEl = $("#posts");
  if (postsEl) postsEl.innerHTML = D.posts.filter((p) => p !== curPost).slice(0, +postsEl.dataset.limit || 12).map((p) => `
    <article class="pc post"><a class="post-pic" href="bai-viet.html?id=${p.id}" tabindex="-1" aria-hidden="true">${window.L.img(p.video, "")}</a>
      <div class="pc-body"><p class="post-date">${p.date}</p><h3><a href="bai-viet.html?id=${p.id}">${esc(p.title)}</a></h3><p>${esc(p.excerpt)}</p></div></article>`).join("");
  set("#xlinks", (D.links || []).map((x) => `<li><a class="xl" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="xl-src"><span class="xl-org">${esc(x.source)}</span><span class="xl-dt">${x.date}</span></span><b>${esc(x.title)}<span class="vh"> (mở trong thẻ mới)</span></b></a></li>`).join(""));
  if ($("#post")) {
    if (curPost) {
      document.title = `${curPost.title} – ${C.fullName}`;
      $("#post-title").textContent = $("#post-crumb").textContent = curPost.title;
      $("#post-date").textContent = `${curPost.date} · bài viết mẫu`;
      set("#post", video(curPost.video, curPost.title) + curPost.body.map((t) => `<p>${esc(t)}</p>`).join(""));
    } else set("#post", `<p class="empty">Rất tiếc, không tìm thấy bài viết này. <a class="link" href="tin-tuc.html">Xem tất cả bài viết</a></p>`);
  }

  // article sidebar (client R2-08): groups and machines, so the column is never empty
  set("#side-groups", groupRows.map((c) => `<li><a href="san-pham.html?nhom=${c.id}"><span>${esc(c.name)}</span></a></li>`).join(""));
  set("#side-machines", D.machines.slice(0, 4).map((m) => `<li><a class="side-m" href="${mLink(m)}"><span class="side-m-pic">${photo(m.photos[0], "")}</span><span>${esc(m.name)}</span></a></li>`).join(""));

  // jobs (sample positions until the company sends real ones)
  set("#jobs", D.jobs.map((j) => `
    <article class="job"><div><h3>${esc(j.title)}</h3>${chips([j.type, j.place])}<p>${esc(j.desc)}</p></div>
      <div class="fm-acts"><a class="btn red sm" href="${zalo}" target="_blank" rel="noopener">Ứng tuyển qua Zalo</a><a class="btn line sm" href="mailto:${C.email}?subject=${encodeURIComponent("Ứng tuyển: " + j.title)}">Gửi email</a></div></article>`).join(""));

  // video page: clips of the machines made now, filtered by group (user 07/12: other machines' clips left out)
  const vlist = $("#vlist");
  if (vlist) {
    const all = D.videos;
    const groups = [{ id: "", short: "Tất cả" }, ...D.categories.filter((c) => all.some((v) => v.cat === c.id))];
    let cur = "";
    const render = (animate) => {
      set("#v-filter", groups.map((g) => `<button type="button" class="fchip" data-vg="${g.id}" aria-pressed="${g.id === cur}">${esc(g.short)}</button>`).join(""));
      vlist.innerHTML = all.filter((v) => !cur || v.cat === cur).map(vid).join("");
      if (animate) window.L.stagger?.(vlist);
      window.L.initSkeletons?.();
    };
    $("#v-filter").addEventListener("click", (e) => { const b = e.target.closest("[data-vg]"); if (b) { cur = b.dataset.vg; render(true); } });
    render(false);
  }

  // machine detail page (may.html?id=)
  const md = $("#md");
  if (md) {
    const m = byId(qs.get("id")) || part(qs.get("id")); // machines and parts share this page (client C2-22b)
    const isPart = m && m.cat === PARTS_CAT.id;
    if (!m) {
      md.innerHTML = `<p class="empty">Rất tiếc, không tìm thấy máy này. <a class="link" href="san-pham.html">Xem tất cả sản phẩm</a></p>`;
      $("#cung-nhom").hidden = true;
    } else {
      const cat = isPart ? PARTS_CAT : D.categories.find((c) => c.id === m.cat);
      document.title = `${m.name} – ${C.fullName}`;
      $("#crumbs").insertAdjacentHTML("beforeend", ` › <a href="san-pham.html?nhom=${m.cat}">${esc(cat.name)}</a> › ${esc(m.name)}`);
      // one carousel for every photo and the video; thumbnails show all angles at a glance
      const slides = [...m.photos.map((p, i) => `<li><button type="button" class="md-ph" data-ph="${i}" aria-label="Phóng to ảnh ${i + 1}/${m.photos.length}">${photo(p, i ? "" : m.name, i > 0)}</button></li>`), ...(m.video ? [`<li class="car-v">${video(m.video, m.name)}</li>`] : [])];
      const thumbs = [...m.photos.map((p, i) => `<button type="button" class="car-th" data-go="${i}" aria-label="Xem ảnh ${i + 1}">${photo(p, "", true)}</button>`), ...(m.video ? [`<button type="button" class="car-th car-th-v" data-go="${m.photos.length}" aria-label="Xem video"><img src="https://i.ytimg.com/vi/${m.video}/mqdefault.jpg" alt="" loading="lazy"></button>`] : [])];
      const specList = spec(m);
      const specRowsList = isPart ? [] : specRows(m);
      const opCards = !isPart && m.details ? [
        m.details.mechanism && ["cog", "Cơ chế hoạt động", m.details.mechanism],
        m.details.structure && ["layers", "Điểm nổi bật về cấu tạo", m.details.structure],
        m.details.audience && ["factory", "Đối tượng phù hợp", m.details.audience],
      ].filter(Boolean) : [];
      const polCards = !isPart && m.policy ? [
        m.policy.warranty && ["shield", "Bảo hành", m.policy.warranty, ""],
        m.policy.install && ["wrench", "Vận chuyển, lắp đặt & chuyển giao", m.policy.install, ""],
        m.policy.parts && ["package", "Linh kiện – phụ tùng thay thế", m.policy.parts,
          m.policy.partsLink ? `<a class="md-pol-link" href="san-pham.html?nhom=phu-tung">Xem linh kiện – phụ tùng →</a>` : ""],
      ].filter(Boolean) : [];
      const toc = [
        specRowsList.length ? ["#thong-so", "Thông số kỹ thuật"] : null,
        opCards.length ? ["#cau-tao-van-hanh", "Cấu tạo & vận hành"] : null,
        polCards.length ? ["#chinh-sach-cam-ket", "Chính sách & cam kết"] : null,
      ].filter(Boolean);
      const hasDetails = !isPart && (specRowsList.length || opCards.length || polCards.length);
      const leadHtml = m.desc
        ? `<p>${esc(m.desc)}</p>`
        : `<p>${isPart ? esc(m.long) : `Máy do ${esc(C.fullName)} thiết kế và chế tạo tại xưởng. Số màu, khổ in và bộ phận đi kèm được làm theo sản phẩm của quý khách.`}</p>`;

      md.innerHTML = `
        <div class="md">
          <div class="md-media car">
            <div class="car-stage">
              <ul class="car-track" tabindex="0" aria-label="Ảnh và video ${esc(m.name)}">${slides.join("")}</ul>
              ${slides.length > 1 ? `<button type="button" class="lbx-btn lbx-prev" data-car="-1" aria-label="Ảnh trước"></button><button type="button" class="lbx-btn lbx-next" data-car="1" aria-label="Ảnh sau"></button><button type="button" class="car-play" id="car-play" aria-pressed="false" aria-label="Tạm dừng tự động chuyển ảnh"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2.5" width="3.5" height="11" rx="1"/><rect x="9.5" y="2.5" width="3.5" height="11" rx="1"/></svg></button>` : ""}
            </div>
            ${slides.length > 1 ? `<div class="car-thumbs">${thumbs.join("")}</div>` : ""}
          </div>
          <div class="md-info">
            <p class="eyebrow md-cat">${esc(cat.name)}</p>
            <h1>${esc(m.name)}</h1>
            ${specList.length ? chips(specList) : ""}
            <div class="md-lead">${leadHtml}</div>
            <div class="md-quote-box">
              <p class="md-price"><span>Giá: <b>Liên hệ</b></span><span class="md-hotline">Hotline <a href="${tel}">${C.phone}</a></span></p>
              <p class="md-trust">Chế tạo theo mẫu sản phẩm &amp; số màu thực tế của xưởng quý khách.</p>
              <div class="fm-acts"><a class="btn red" href="#lien-he" data-quote="${isPart ? "phu-tung" : m.id}">${isPart ? "Nhận tư vấn" : "Nhận tư vấn máy này"}</a>${zaloBtn("line", m.id)}</div>
            </div>
          </div>
        </div>
        ${hasDetails ? `<div class="md-details"><div class="md-layout"><div class="md-main">
          ${toc.length >= 2 ? `<nav class="md-toc" aria-label="Mục lục chi tiết sản phẩm">${toc.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>` : ""}
          ${specRowsList.length ? `<section class="md-block md-spec" id="thong-so" aria-labelledby="spec-title">
            <div class="md-block-head"><div><p class="eyebrow">Thông số kỹ thuật</p><h2 id="spec-title" class="h2-sm">Bảng thông số máy</h2></div><span class="md-count">${specRowsList.length} thông số</span></div>
            <div class="md-spec-card"><table class="spec"><tbody>${specRowsList.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table></div>
            <p class="note">${m.specs ? "Thông số theo bảng của công ty, là số liệu mẫu, có thể khác tùy yêu cầu. Thông số chi tiết sẽ được gửi khi tư vấn." : "Thông số mẫu, chờ công ty gửi số liệu thật."}</p>
          </section>` : ""}
          ${opCards.length ? `<section class="md-block" id="cau-tao-van-hanh" aria-labelledby="op-title">
            <div class="md-block-head"><div><p class="eyebrow">Cấu tạo &amp; vận hành</p><h2 id="op-title" class="h2-sm">Mô tả chi tiết &amp; nguyên lý hoạt động</h2></div></div>
            <div class="md-cards">${opCards.map(([i, t, b]) => `<article class="md-card"><div class="md-card-top"><span class="md-ic" aria-hidden="true">${ic(i)}</span><h3>${t}</h3></div><div class="md-card-body"><p>${esc(b)}</p></div></article>`).join("")}</div>
          </section>` : ""}
          ${polCards.length ? `<section class="md-block" id="chinh-sach-cam-ket" aria-labelledby="pol-title">
            <div class="md-block-head"><div><p class="eyebrow">Chính sách &amp; cam kết</p><h2 id="pol-title" class="h2-sm">Bảo hành, lắp đặt &amp; hậu mãi</h2></div></div>
            <div class="md-cards md-policy">${polCards.map(([i, t, b, extra]) => `<article class="md-card"><div class="md-card-top"><span class="md-ic" aria-hidden="true">${ic(i)}</span><h3>${t}</h3></div><div class="md-card-body"><p>${esc(b)}</p>${extra}</div></article>`).join("")}</div>
          </section>` : ""}
        </div>
        <aside class="md-aside" aria-label="Tư vấn nhanh"><div class="md-aside-card">
          <p class="md-aside-k">Tư vấn cấu hình</p>
          <h3>${esc(m.name)}</h3>
          ${specList.length ? `<p class="md-aside-specs">${esc(specList.join(" · "))}</p>` : ""}
          ${toc.length >= 2 ? `<ul class="md-aside-nav">${toc.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>` : ""}
          <p class="md-aside-tel">Hotline: <a href="${tel}">${C.phone}</a></p>
          <a class="btn red sm" href="#lien-he" data-quote="${m.id}">Nhận báo giá</a>
          ${zaloBtn("line sm", m.id)}
        </div></aside>
        </div></div>` : ""}`;
      const pool = isPart ? D.parts : D.machines;
      if (isPart) $("#cung-nhom h2").textContent = "Phụ tùng khác";
      const same = pool.filter((x) => x.cat === m.cat && x !== m);
      set("#related", (same.length ? same : pool.filter((x) => x !== m)).slice(0, 3).map((x) => mcard(x)).join(""));
      // carousel: swipe or scroll natively (scroll-snap) + mouse drag on desktop + 4 s autoplay with pause/resume rules (plan §3, WCAG 2.2.2)
      const car = $(".car", md), track = $(".car-track", md), ths = $$(".car-th", md), playBtn = $("#car-play", md);
      if (ths.length) {
        let at = 0, autoTimer = 0, idleTimer = 0, hovered = false, focused = false, userPaused = false, dragging = false, dragged = false, startX = 0, startLeft = 0;
        const rmq = matchMedia("(prefers-reduced-motion: reduce)");
        const ICON_PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2.5" width="3.5" height="11" rx="1"/><rect x="9.5" y="2.5" width="3.5" height="11" rx="1"/></svg>';
        const ICON_PLAY  = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 2.4 13.4 8l-9.2 5.6Z"/></svg>';
        const go = (i) => track.scrollTo({ left: ((i + ths.length) % ths.length) * track.clientWidth });
        const mark = () => { at = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1)); ths.forEach((t, j) => t.setAttribute("aria-current", j === at)); };
        const canRun = () => !rmq.matches && !userPaused && !hovered && !focused && !dragging && !document.hidden && !$("#lbx")?.open && !$(".yt-frame", track);
        const stop = () => { clearInterval(autoTimer); autoTimer = 0; };
        const sync = () => {
          stop();
          if (canRun() && !idleTimer) autoTimer = setInterval(() => { if (canRun()) go(at + 1); else stop(); }, 4000);
        };
        const pauseIdle = () => {
          stop();
          clearTimeout(idleTimer);
          idleTimer = setTimeout(() => { idleTimer = 0; sync(); }, 8000);
        };
        const setUserPaused = (v) => {
          userPaused = v;
          if (playBtn) {
            playBtn.setAttribute("aria-pressed", String(v));
            playBtn.setAttribute("aria-label", v ? "Tiếp tục tự động chuyển ảnh" : "Tạm dừng tự động chuyển ảnh");
            playBtn.innerHTML = v ? ICON_PLAY : ICON_PAUSE;
          }
          clearTimeout(idleTimer); idleTimer = 0;
          sync();
        };
        track.classList.add("can-drag");
        track.addEventListener("scroll", mark, { passive: true });
        track.addEventListener("touchstart", pauseIdle, { passive: true });
        track.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > 4) pauseIdle(); }, { passive: true });
        track.addEventListener("pointerdown", (e) => {
          if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("iframe")) return;
          dragging = true; dragged = false; startX = e.clientX; startLeft = track.scrollLeft;
          track.classList.add("is-drag"); stop();
        });
        window.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          const dx = e.clientX - startX;
          if (Math.abs(dx) > 8) dragged = true;
          track.scrollLeft = startLeft - dx;
        });
        const endDrag = () => {
          if (!dragging) return;
          dragging = false;
          track.classList.remove("is-drag");
          if (dragged) { go(Math.round(track.scrollLeft / Math.max(track.clientWidth, 1))); pauseIdle(); setTimeout(() => { dragged = false; }, 0); }
          else sync();
        };
        window.addEventListener("pointerup", endDrag);
        window.addEventListener("pointercancel", endDrag);
        track.addEventListener("click", (e) => { if (dragged) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
        car.addEventListener("mouseenter", () => { hovered = true; stop(); });
        car.addEventListener("mouseleave", () => { hovered = false; sync(); });
        car.addEventListener("focusin", () => { focused = true; stop(); });
        car.addEventListener("focusout", (e) => { if (!car.contains(e.relatedTarget)) { focused = false; sync(); } });
        document.addEventListener("visibilitychange", () => (document.hidden ? stop() : sync()));
        rmq.addEventListener?.("change", sync);
        md.addEventListener("click", (e) => {
          if (e.target.closest("#car-play")) { setUserPaused(!userPaused); return; }
          if (e.target.closest("[data-yt]")) { stop(); return; }
          const b = e.target.closest("[data-car],[data-go]");
          if (b) { go(b.dataset.go ? +b.dataset.go : at + +b.dataset.car); pauseIdle(); }
        });
        car.addEventListener("dameco:sync", sync);
        mark();
        sync();
      }
      // a click on a photo opens a large viewer (native <dialog>: Esc closes, focus is kept inside)
      const n = m.photos.length;
      md.insertAdjacentHTML("beforeend", `<dialog class="lbx" id="lbx" aria-label="Ảnh ${esc(m.name)}">
        <figure class="lbx-pic"><img id="lbx-img" alt=""><figcaption id="lbx-n"></figcaption></figure>
        <button type="button" class="lbx-btn lbx-x" data-lb="x" aria-label="Đóng"></button>
        ${n > 1 ? `<button type="button" class="lbx-btn lbx-prev" data-lb="-1" aria-label="Ảnh trước"></button><button type="button" class="lbx-btn lbx-next" data-lb="1" aria-label="Ảnh sau"></button>` : ""}
      </dialog>`);
      const lbx = $("#lbx");
      lbx.addEventListener("close", () => car?.dispatchEvent(new Event("dameco:sync")));
      let cur = 0;
      const show = (i) => {
        cur = (i + n) % n;
        const [f, w, h] = m.photos[cur];
        Object.assign($("#lbx-img"), { src: `assets/img/${f}.webp`, width: w, height: h, alt: `${m.name}, ảnh ${cur + 1}` });
        $("#lbx-n").textContent = n > 1 ? `${cur + 1} / ${n}` : "";
      };
      md.addEventListener("click", (e) => { const b = e.target.closest("[data-ph]"); if (b) { show(+b.dataset.ph); lbx.showModal(); } });
      lbx.addEventListener("click", (e) => {
        const b = e.target.closest("[data-lb]");
        if (e.target === lbx || b?.dataset.lb === "x") lbx.close();
        else if (b) show(cur + +b.dataset.lb);
      });
      lbx.addEventListener("keydown", (e) => { if (n > 1 && (e.key === "ArrowLeft" || e.key === "ArrowRight")) show(cur + (e.key === "ArrowRight" ? 1 : -1)); });
    }
  }

  // ---- products page (client R1-12, R1-13): groups incl. spare parts, then filter by colours and print width
  const prod = $("#prod");
  if (prod) {
    const GROUPS = [{ id: "", name: "Tất cả máy in" }, ...D.categories, PARTS_CAT];
    const st = { nhom: qs.get("nhom") || "", colors: 0, width: 0, auto: "" };
    if (!GROUPS.some((g) => g.id === st.nhom)) st.nhom = "";
    // one row of toggle chips (user 06/12): a second tap clears the choice; a filter with one value is left out
    const dim = (key, list, label) => list.length < 2 ? "" : list.map((v) => `<button type="button" class="fchip" data-f="${key}" data-v="${esc(v)}" aria-pressed="${st[key] === v}">${esc(label(v))}</button>`).join("");

    const render = (animate) => {
      const finish = () => {
        if (animate) window.L.stagger?.($("#prod-grid"));
        window.L.initSkeletons?.();
      };
      const g = GROUPS.find((x) => x.id === st.nhom);
      set("#prod-groups", GROUPS.map((x) => `<button type="button" class="pg" data-g="${x.id}" aria-pressed="${x.id === st.nhom}"><span class="pg-ic" aria-hidden="true">${ic(x.id ? x.icon : "grid")}</span><span class="pg-l">${esc(x.name)}</span><span class="pg-s" aria-hidden="true">${esc(x.short || "Tất cả")}</span></button>`).join(""));
      $("#prod-title").textContent = g.name;
      history.replaceState(null, "", st.nhom ? `?nhom=${st.nhom}` : location.pathname);

      if (st.nhom === PARTS_CAT.id) {
        $("#prod-filters").hidden = true;
        set("#prod-grid", D.parts.map((p) => mcard(p)).join(""));
        finish();
        return;
      }
      const inGroup = D.machines.filter((m) => !st.nhom || m.cat === st.nhom);
      if (!inGroup.length) { // a group built to order with no machine on the site yet: say so and show its channel clips
        $("#prod-filters").hidden = true;
        const clips = [...D.videos, ...D.otherVideos].filter((v) => v.cat === st.nhom);
        set("#prod-grid", `<div class="empty made"><h3>Máy làm theo mẫu sản phẩm của quý khách</h3><p>Nhóm này hiện chưa có máy mẫu trên website. Quý khách vui lòng gửi mẫu sản phẩm cần in, số màu và khổ in qua Zalo hoặc form báo giá, bộ phận kỹ thuật sẽ tư vấn cấu hình máy phù hợp.</p><div class="fm-acts"><a class="btn red sm" href="#lien-he" data-quote="">Gửi yêu cầu</a>${zaloBtn("line sm")}</div></div>`
          + (clips.length ? `<h3 class="grid-sub">Video trên kênh của công ty</h3>${clips.map(vid).join("")}` : ""));
        finish();
        return;
      }
      const vals = (k) => [...new Set(inGroup.map((m) => m[k]).filter(Boolean))];
      const colors = vals("colors").sort((a, b) => a - b), widths = vals("width").sort((a, b) => a - b), autos = vals("auto");
      if (!colors.includes(st.colors)) st.colors = 0;
      if (!widths.includes(st.width)) st.width = 0;
      if (!autos.includes(st.auto)) st.auto = "";
      const chipsHtml = [dim("colors", colors, (c) => `${c} màu`), dim("width", widths, (w) => `Khổ ${w} mm`), dim("auto", autos, (x) => x)].filter(Boolean);
      set("#f-chips", chipsHtml.join('<span class="fsep" aria-hidden="true"></span>'));
      $("#prod-filters").hidden = !chipsHtml.length;
      $("#f-reset").hidden = !(st.colors || st.width || st.auto);
      const list = inGroup.filter((m) => (!st.colors || m.colors === st.colors) && (!st.width || m.width === st.width) && (!st.auto || m.auto === st.auto));
      set("#prod-grid", list.length ? list.map((m) => mcard(m)).join("")
        : `<p class="empty">Hiện chưa có máy phù hợp với bộ lọc này. Quý khách vui lòng nhắn Zalo để được tư vấn máy làm theo yêu cầu.</p>`);
      finish();
    };
    prod.addEventListener("click", (e) => {
      const b = e.target.closest("[data-g],[data-f],#f-reset");
      if (!b) return;
      if (b.id === "f-reset") { st.colors = st.width = 0; st.auto = ""; render(true); return; }
      if (b.dataset.g !== undefined) { st.nhom = b.dataset.g; st.colors = st.width = 0; st.auto = ""; }
      else { const k = b.dataset.f, v = k === "auto" ? b.dataset.v : +b.dataset.v; st[k] = st[k] === v ? (k === "auto" ? "" : 0) : v; }
      render(true);
    });
    render(false);
  }

  window.L.bind();
  window.L.initEffects?.();
  window.L.initSkeletons?.();
  window.L.initMobileUX?.();

  // scroll-in motion for every page: blocks below the fold rise in once; cards that enter together follow each other.
  // The first screen is left to CSS (hero pop, page-head rise), so nothing visible is hidden by script (no flash),
  // and `translate` is used so card hover transforms stay untouched.
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const GRIDS = ".feat,.prod-grid,.cats,.mx,.why,.posts,.vids,.parts,.faq,.post-side";
    const items = [];
    // a wrapper that holds a grid is split down to it (product filter, machine page, article sidebar)
    const walk = (el) => (el.matches(GRIDS) ? items.push(...el.children) : el.querySelector(GRIDS) ? [...el.children].forEach(walk) : items.push(el));
    $$("main section:not(.hero) .wrap > *").forEach(walk);
    const reveal = (el, delayIdx = 0) => {
      if (!el.classList.contains("rv") || el.classList.contains("in")) return;
      el.style.setProperty("--i", Math.min(delayIdx, 3));
      el.classList.add("in");
      const clear = () => { el.classList.remove("rv", "in"); el.style.removeProperty("--i"); };
      const done = (ev) => { if (ev.target !== el) return; clear(); el.removeEventListener("transitionend", done); };
      el.addEventListener("transitionend", done);
      setTimeout(clear, 550);
    };
    const io = new IntersectionObserver((list) => {
      let k = 0;
      list.forEach((e) => {
        if (!e.isIntersecting && e.boundingClientRect.top >= innerHeight) return;
        const el = e.target;
        io.unobserve(el);
        if (el.matches(".steps")) return el.classList.add("go");
        reveal(el, e.boundingClientRect.top < 0 ? 0 : k++);
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 120px 0px" });
    const checkPassed = () => {
      $$("main .rv:not(.in)").forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight + 80) { io.unobserve(el); reveal(el, 0); }
      });
    };
    window.addEventListener("scroll", checkPassed, { passive: true });
    items.forEach((el) => {
      if (el.matches(".steps") || el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add("rv");
      io.observe(el);
    });
    $$(".steps").forEach((s) => io.observe(s));
  } else $$(".steps").forEach((s) => s.classList.add("go"));
})();
