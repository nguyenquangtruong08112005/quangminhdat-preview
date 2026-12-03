// Option 8 · "Tổ ong" (chosen design). Shared helpers and sample data come from window.L (assets/landing.js).
// One script for every page: each block runs only if its element is on the page.
(function () {
  const { D, C, $, $$, esc, video, machineOptions, specRows, tel, zalo } = window.L;
  const qs = new URLSearchParams(location.search);
  const mLink = (m) => `may.html?id=${m.id}`;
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
  set("#machine-select", machineOptions(qs.get("may") || qs.get("id") || "")); // ?may= from "Hỏi giá" on another page, ?id= on a machine page
  $$("a[data-zalo]:not([href])").forEach((a) => { a.href = zalo; });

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
  set("#foot-bottom", `© ${new Date().getFullYear()} ${esc(C.fullName)} · Bản demo giao diện, số liệu mẫu. · <a href="tuyen-dung.html">Tuyển dụng</a> · <a href="chinh-sach-bao-mat.html">Chính sách bảo mật</a>`);
  set("#pp-email", `<a href="mailto:${C.email}">${esc(C.email)}</a>`);
  // corner buttons (client R1-14): Zalo, Facebook, phone, YouTube; phones get the bottom bar instead
  set("#fab", [
    [zalo, "fab-zalo", "Nhắn Zalo", "Zalo", ' data-zalo=""'],
    [C.facebook, "fab-fb", "Facebook công ty", ic("facebook"), ""],
    [tel, "fab-call", `Gọi ${C.phone}`, ic("phone"), ""],
    [C.youtube, "fab-yt", "Kênh YouTube công ty", ic("play"), ""],
  ].map(([h, c, l, inner, extra]) => `<a class="${c}" href="${h}"${h === tel ? "" : ' target="_blank" rel="noopener"'} aria-label="${l}" title="${l}"${extra}>${inner}</a>`).join(""));
  set("#dock", `<a class="d-call" href="${tel}">${ic("phone")}Gọi</a><a class="d-zalo" href="${zalo}" target="_blank" rel="noopener" data-zalo="">${ic("message")}Zalo</a><a class="d-quote" href="lien-he.html" data-quote="">Báo giá</a>`);

  // ---- homepage
  if ($("#hero-zalo")) $("#hero-zalo").insertAdjacentHTML("afterbegin", ic("message"));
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
        <h3><a href="${mLink(m)}">${esc(m.name)}</a></h3>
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

  const vid = (v) => `<div class="vid">${video(v.video, v.title)}<h3>${v.id ? `<a href="may.html?id=${v.id}">${esc(v.title)}</a>` : esc(v.title)}</h3></div>`;
  const asVid = (m) => ({ video: m.video, title: m.name, id: m.id, cat: m.cat });
  set("#vids", ["khan-lanh-3-mau", "tui-nilon-800", "mang-ep-mieng-ly"].map(byId).filter(Boolean).map(asVid).map(vid).join(""));

  // buying process: the client asked for it; the steps are a draft until the company confirms them
  set("#steps", [
    ["Gửi mẫu sản phẩm", "Gửi ảnh hoặc mẫu sản phẩm cần in, số màu, khổ in qua Zalo hoặc form báo giá."],
    ["Tư vấn, báo giá", "Kỹ thuật tư vấn cấu hình máy phù hợp và gửi báo giá."],
    ["Xem máy chạy thử", "Hẹn lịch đến xưởng xem máy chạy thật với mẫu của bạn."],
    ["Chế tạo, lắp đặt", "Chế tạo, giao máy, lắp đặt và hướng dẫn công nhân vận hành."],
  ].map(([t, d], i) => `<li class="step"><span class="step-n">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join(""));

  // strengths, in the company's words from the requirements meeting (26/11/2026); no numbers sold, no claims beyond that
  set("#why", [
    ["factory", "Sản xuất tại Việt Nam", "Thiết kế, chế tạo và lắp ráp tại xưởng của công ty."],
    ["wrench", "Chế tạo theo yêu cầu", "Số màu, khổ in và bộ phận đi kèm làm theo sản phẩm của khách."],
    ["thumbsUp", "Dễ sử dụng", "Máy dễ vận hành, kỹ thuật hướng dẫn công nhân khi lắp đặt."],
    ["package", "Phụ tùng thay thế nhanh", "Trục phim in, dao gạt mực, băng keo dán bản bán tại xưởng."],
    ["tag", "Giá hợp lý", "So với máy nhập từ Trung Quốc, Nhật Bản. Báo giá theo cấu hình máy."],
    ["shield", "Chăm sóc sau bán hàng", "Hướng dẫn, bảo hành và hỗ trợ kỹ thuật qua điện thoại, Zalo."],
  ].map(([i, t, d]) => `<li>${ic(i)}<h3>${t}</h3><p>${d}</p></li>`).join(""));

  // news (sample posts until the company writes real ones)
  const curPost = D.posts.find((p) => p.id === qs.get("id"));
  const postsEl = $("#posts");
  if (postsEl) postsEl.innerHTML = D.posts.filter((p) => p !== curPost).slice(0, +postsEl.dataset.limit || 12).map((p) => `
    <article class="pc post"><a class="post-pic" href="bai-viet.html?id=${p.id}" tabindex="-1" aria-hidden="true">${window.L.img(p.video, "")}</a>
      <div class="pc-body"><p class="post-date">${p.date}</p><h3><a href="bai-viet.html?id=${p.id}">${esc(p.title)}</a></h3><p>${esc(p.excerpt)}</p></div></article>`).join("");
  if ($("#post")) {
    if (curPost) {
      document.title = `${curPost.title} – ${C.fullName}`;
      $("#post-title").textContent = $("#post-crumb").textContent = curPost.title;
      $("#post-date").textContent = `${curPost.date} · bài viết mẫu`;
      set("#post", video(curPost.video, curPost.title) + curPost.body.map((t) => `<p>${esc(t)}</p>`).join(""));
    } else set("#post", `<p class="empty">Không tìm thấy bài viết. <a class="link" href="tin-tuc.html">Xem tất cả bài viết</a></p>`);
  }

  // jobs (sample positions until the company sends real ones)
  set("#jobs", D.jobs.map((j) => `
    <article class="job"><div><h3>${esc(j.title)}</h3>${chips([j.type, j.place])}<p>${esc(j.desc)}</p></div>
      <div class="fm-acts"><a class="btn red sm" href="${zalo}" target="_blank" rel="noopener">Ứng tuyển qua Zalo</a><a class="btn line sm" href="mailto:${C.email}?subject=${encodeURIComponent("Ứng tuyển: " + j.title)}">Gửi email</a></div></article>`).join(""));

  // video page: every machine clip plus the channel's other videos, filtered by group
  const vlist = $("#vlist");
  if (vlist) {
    const all = [...D.machines.map(asVid), ...D.extraVideos.map((v) => ({ ...v, cat: "khac" }))];
    const groups = [{ id: "", short: "Tất cả" }, ...D.categories.filter((c) => all.some((v) => v.cat === c.id)), { id: "khac", short: "Video khác" }];
    let cur = "";
    const render = () => {
      set("#v-filter", groups.map((g) => `<button type="button" class="fchip" data-vg="${g.id}" aria-pressed="${g.id === cur}">${esc(g.short)}</button>`).join(""));
      vlist.innerHTML = all.filter((v) => !cur || v.cat === cur).map(vid).join("");
    };
    $("#v-filter").addEventListener("click", (e) => { const b = e.target.closest("[data-vg]"); if (b) { cur = b.dataset.vg; render(); } });
    render();
  }

  const card = (m) => `
    <article class="pc">${video(m.video, m.name)}
      <div class="pc-body"><h3><a href="${mLink(m)}">${esc(m.name)}</a></h3>${chips(spec(m))}
        <div class="fm-acts"><a class="btn red sm" href="#lien-he" data-quote="${m.id}">Hỏi giá</a>${zaloBtn("line sm", m.id)}</div></div></article>`;

  // machine detail page (may.html?id=)
  const md = $("#md");
  if (md) {
    const m = byId(qs.get("id"));
    if (!m) {
      md.innerHTML = `<p class="empty">Không tìm thấy máy này. <a class="link" href="san-pham.html">Xem tất cả sản phẩm</a></p>`;
      $("#cung-nhom").hidden = true;
    } else {
      const cat = D.categories.find((c) => c.id === m.cat);
      document.title = `${m.name} – ${C.fullName}`;
      $("#crumbs").insertAdjacentHTML("beforeend", ` › <a href="san-pham.html?nhom=${m.cat}">${esc(cat.name)}</a> › ${esc(m.name)}`);
      md.innerHTML = `
        <div class="md">
          <div class="md-media">${video(m.video, m.name)}</div>
          <div class="md-info">
            <p class="eyebrow">${esc(cat.name)}</p>
            <h1>${esc(m.name)}</h1>
            ${chips(spec(m))}
            <p class="md-lead">Máy do ${esc(C.fullName)} thiết kế và chế tạo tại xưởng. Số màu, khổ in và bộ phận đi kèm làm theo sản phẩm của khách.</p>
            <p class="md-price">Giá: <b>Liên hệ</b></p>
            <div class="fm-acts"><a class="btn red" href="#lien-he" data-quote="${m.id}">Hỏi giá máy này</a>${zaloBtn("line", m.id)}</div>
          </div>
        </div>
        <div class="md-spec">
          <h2 class="h2-sm">Thông số kỹ thuật</h2>
          <table class="spec"><tbody>${[["Mã máy (gợi ý)", m.code], ...specRows(m)].map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
          <p class="note">Thông số mẫu để xem bố cục, chờ công ty gửi số liệu thật.</p>
        </div>`;
      const same = D.machines.filter((x) => x.cat === m.cat && x !== m);
      set("#related", (same.length ? same : D.machines.filter((x) => x !== m)).slice(0, 3).map(card).join(""));
    }
  }

  // ---- products page (client R1-12, R1-13): groups incl. spare parts, then filter by colours and print width
  const prod = $("#prod");
  if (prod) {
    const GROUPS = [{ id: "", name: "Tất cả máy in" }, ...D.categories, PARTS_CAT];
    const st = { nhom: qs.get("nhom") || "", colors: 0, width: 0, auto: "", q: "" };
    if (!GROUPS.some((g) => g.id === st.nhom)) st.nhom = "";
    const chip = (key, val, label) => `<button type="button" class="fchip" data-f="${key}" data-v="${esc(val)}" aria-pressed="${st[key] === val}">${esc(label)}</button>`;
    // search ignores Vietnamese accents, so "khan uot" finds "khăn ướt"
    const plain = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");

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
      const autos = [...new Set(inGroup.map((m) => m.auto))];
      if (!colors.includes(st.colors)) st.colors = 0;
      if (!widths.includes(st.width)) st.width = 0;
      if (!autos.includes(st.auto)) st.auto = "";
      $("#prod-filters").hidden = false;
      set("#f-colors", chip("colors", 0, "Tất cả") + colors.map((c) => chip("colors", c, `${c} màu`)).join(""));
      set("#f-widths", chip("width", 0, "Tất cả") + widths.map((w) => chip("width", w, `${w} mm`)).join(""));
      set("#f-auto", chip("auto", "", "Tất cả") + autos.map((a) => chip("auto", a, a)).join(""));
      const words = plain(st.q).split(/\s+/).filter(Boolean);
      const list = inGroup.filter((m) => (!st.colors || m.colors === st.colors) && (!st.width || m.width === st.width) && (!st.auto || m.auto === st.auto)
        && words.every((w) => plain(`${m.name} ${m.colors} mau ${m.width} ${m.code}`).includes(w)));
      $("#prod-count").textContent = `${list.length} máy · thông số mẫu, giá liên hệ`;
      set("#prod-grid", list.length ? list.map(card).join("")
        : `<p class="empty">Chưa có máy đúng bộ lọc này. Nhắn Zalo để hỏi máy làm theo yêu cầu.</p>`);
    };
    prod.addEventListener("click", (e) => {
      const b = e.target.closest("[data-g],[data-f]");
      if (!b) return;
      if (b.dataset.g !== undefined) { st.nhom = b.dataset.g; st.colors = st.width = 0; st.auto = ""; }
      else st[b.dataset.f] = b.dataset.f === "auto" ? b.dataset.v : +b.dataset.v;
      render();
    });
    $("#f-q").addEventListener("input", (e) => { st.q = e.target.value; render(); });
    render();
  }

  window.L.bind();
})();
