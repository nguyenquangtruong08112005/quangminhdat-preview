// Option 8 · "Tổ ong" (chosen design). Shared helpers and sample data come from window.L (assets/landing.js).
// One script for every page: each block runs only if its element is on the page.
(function () {
  const { D, C, $, $$, esc, video, photo, machineOptions, specRows, tel, zalo } = window.L;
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
  // company mark in the corner of every product photo (client 04/12): the header logo as one data-URI background (--mark),
  // with the brand colours written in, so a page of photos doesn't repeat the SVG markup
  const rootCss = getComputedStyle(document.documentElement);
  const markSvg = window.damecoLogo().replace(' class="dmc"', ' xmlns="http://www.w3.org/2000/svg"')
    .replace(/class="lg-r"/g, `fill="${rootCss.getPropertyValue("--lg-red").trim()}"`).replace(/class="lg-b"/g, `fill="${rootCss.getPropertyValue("--lg-blue").trim()}"`);
  document.documentElement.style.setProperty("--mark", `url("data:image/svg+xml,${encodeURIComponent(markSvg)}")`);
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

  set("#foot-text", `<span class="legal">${esc(C.fullName)}<br>MST ${C.taxCode}</span>`); // client 04/12: the "Chế tạo… phụ tùng" sentence is gone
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

  // workshop bento (About + Contact): order = importance; CSS gives the first cell the most space
  set("#bento", [
    ["w-wide", 1800, 810, "Xưởng Công ty Quang Minh Đạt với máy tiện CNC và máy in đang lắp ráp"],
    ["w-front", 1800, 810, "Mặt tiền xưởng với bảng tên Công ty TNHH Cơ điện tử Quang Minh Đạt"],
    ["w-line", 630, 1400, "Máy in hoàn thiện trong xưởng"],
    ["w-gate", 1800, 904, "Cổng và nhà xưởng tại Bình Chánh, TP. Hồ Chí Minh"],
    ["m2-studio", 855, 1249, "Máy in Flexo 2 màu bán tự động"],
  ].map(([f, w, h, alt]) => `<figure class="ph">${img(f, w, h, alt)}</figure>`).join(""));

  // hero: photos only. One large machine cell is the focal point; two workshop photos (inside, outside) next, two small cells last (decorative, aria-hidden)
  set("#comb", [["main", "m2-btd", 1014, 1600], ["inside", "w-wide", 1800, 810], ["outside", "w-front", 1800, 810], ["part", "p-shaft", 925, 1000], ["line", "w-line", 630, 1400]]
    .map(([k, f, w, h], i) => `<span class="hc hc-${k}" style="--d:${i}"><span>${img(f, w, h, "", false)}</span></span>`).join(""));

  // about (client R1-02, R1-15): only facts we have, no claims
  set("#about", `<p>${esc(C.fullName)} (thương hiệu DAMECO) thiết kế và chế tạo máy in Flexo cho ngành in ấn bao bì từ năm ${C.founded}, tại xưởng của công ty.</p>
    <p>Thế mạnh của công ty là máy in Flexo khăn lạnh, khăn ướt. Mỗi máy làm theo sản phẩm của khách: số màu, khổ in và bộ phận đi kèm. Công ty bán cả linh kiện, phụ tùng cho máy in.</p>`);
  // about facts (client R2-03): three facts of the same kind, the company's identity, in one format
  set("#ab-years", new Date().getFullYear() - C.founded + 1); // counts the founding year as year one
  set("#about-facts",[["file", "Mã số thuế", C.taxCode], ["calendar", "Thành lập", `Năm ${C.founded}`], ["factory", "Xưởng sản xuất", "Bình Chánh, TP. Hồ Chí Minh"]]
    .map(([i, k, v]) => `<li>${ic(i)}<span><small>${k}</small>${esc(v)}</span></li>`).join(""));

  const byId = (id) => D.machines.find((m) => m.id === id);
  const spec = (m) => [m.colors ? `${m.colors} màu` : m.tech, m.width && `Khổ ${m.width} mm`, m.auto].filter(Boolean);
  // one machine card everywhere (featured, products, related): the whole card opens the machine page, "Hỏi giá" sits above that link
  const mcard = (m, lazy = true) => `
    <article class="mc">
      <div class="mc-pic">${photo(m.photos[0], m.name, lazy)}</div>
      <div class="mc-body">
        <h3><a class="mc-link" href="${mLink(m)}">${esc(m.name)}</a></h3>
        <p class="mc-spec">${spec(m).map(esc).join('<i aria-hidden="true"></i>')}</p>
        <a class="btn red sm mc-quote" href="#lien-he" data-quote="${m.id}">Hỏi giá</a>
      </div>
    </article>`;
  // featured (client R2-05): 4 machines, so the row divides evenly on the 2 / 6 / 12-column grids
  set("#feat", ["flexo-1-mau-ban-tu-dong", "flexo-2-mau-ban-tu-dong", "flexo-2-mau-350-nilon", "may-nhuom-nen-giay-650"].map(byId).filter(Boolean).map((m) => mcard(m)).join(""));

  // product groups (client R2-02): an index list, one icon style for every row, no mixed photos
  const groupRows = [...D.categories, { ...PARTS_CAT, icon: "gears", kw: "Trục phim in, dao gạt mực, băng keo dán bản" }];
  set("#cats", groupRows.map((c) => `<a class="gi" href="san-pham.html?nhom=${c.id}"><span class="gi-ic">${ic(c.icon)}</span><span class="gi-t"><b>${esc(c.name)}</b><span>${esc(c.kw)}</span></span><span class="gi-n" aria-hidden="true"></span></a>`).join(""));

  // workshop machines (client R2-06): one connected sheet, every cell opens its machine page; the last cell is the made-to-order offer
  set("#mx", D.machines.map((m) => `<a class="sh" href="${mLink(m)}"><span class="sh-pic">${photo(m.photos[0], m.name)}</span><span class="sh-name">${esc(m.name)}</span><span class="sh-go">Xem máy</span></a>`).join("")
    + `<a class="sh sh-cta" href="#lien-he" data-quote=""><b>Cần máy theo sản phẩm riêng?</b><span>Gửi mẫu sản phẩm cần in, công ty chế tạo theo số màu và khổ in bạn cần.</span><span class="sh-go">Gửi yêu cầu</span></a>`);

  const vid = (v) => `<div class="vid">${video(v.video, v.title)}<h3>${v.id ? `<a href="may.html?id=${v.id}">${esc(v.title)}</a>` : esc(v.title)}</h3></div>`;
  set("#vids", D.videos.filter((v) => ["__wu6QOo7-w", "P2dr-ehfIIQ", "mGqMhAmn2Jo"].includes(v.video)).map(vid).join(""));

  // buying process: the client asked for it; the steps are a draft until the company confirms them
  // shown as one flow: hexagon nodes on a line that fills in when the list scrolls into view
  set("#steps", [
    ["message", "Gửi mẫu sản phẩm", "Gửi ảnh hoặc mẫu sản phẩm cần in, số màu, khổ in qua Zalo hoặc form báo giá."],
    ["receipt", "Tư vấn, báo giá", "Kỹ thuật tư vấn cấu hình máy phù hợp và gửi báo giá."],
    ["play", "Xem máy chạy thử", "Hẹn lịch đến xưởng xem máy chạy thật với mẫu của bạn."],
    ["factory", "Chế tạo, lắp đặt", "Chế tạo, giao máy, lắp đặt và hướng dẫn công nhân vận hành."],
  ].map(([i, t, d], n) => `<li class="step" style="--n:${n}"><span class="step-n">${ic(i)}</span><span class="step-k">Bước ${n + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join(""));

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

  // article sidebar (client R2-08): groups and machines, so the column is never empty
  set("#side-groups", groupRows.map((c) => `<li><a href="san-pham.html?nhom=${c.id}"><span>${esc(c.name)}</span></a></li>`).join(""));
  set("#side-machines", D.machines.slice(0, 4).map((m) => `<li><a class="side-m" href="${mLink(m)}"><span class="side-m-pic">${photo(m.photos[0], "")}</span><span>${esc(m.name)}</span></a></li>`).join(""));

  // jobs (sample positions until the company sends real ones)
  set("#jobs", D.jobs.map((j) => `
    <article class="job"><div><h3>${esc(j.title)}</h3>${chips([j.type, j.place])}<p>${esc(j.desc)}</p></div>
      <div class="fm-acts"><a class="btn red sm" href="${zalo}" target="_blank" rel="noopener">Ứng tuyển qua Zalo</a><a class="btn line sm" href="mailto:${C.email}?subject=${encodeURIComponent("Ứng tuyển: " + j.title)}">Gửi email</a></div></article>`).join(""));

  // video page: every machine clip plus the channel's other videos, filtered by group
  const vlist = $("#vlist");
  if (vlist) {
    const all = [...D.videos, ...D.extraVideos.map((v) => ({ ...v, cat: "khac" }))];
    const groups = [{ id: "", short: "Tất cả" }, ...D.categories.filter((c) => all.some((v) => v.cat === c.id)), { id: "khac", short: "Video khác" }];
    let cur = "";
    const render = () => {
      set("#v-filter", groups.map((g) => `<button type="button" class="fchip" data-vg="${g.id}" aria-pressed="${g.id === cur}">${esc(g.short)}</button>`).join(""));
      vlist.innerHTML = all.filter((v) => !cur || v.cat === cur).map(vid).join("");
    };
    $("#v-filter").addEventListener("click", (e) => { const b = e.target.closest("[data-vg]"); if (b) { cur = b.dataset.vg; render(); } });
    render();
  }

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
      // one carousel for every photo and the video; thumbnails show all angles at a glance
      const slides = [...m.photos.map((p, i) => `<li><button type="button" class="md-ph" data-ph="${i}" aria-label="Phóng to ảnh ${i + 1}/${m.photos.length}">${photo(p, i ? "" : m.name, i > 0)}</button></li>`), ...(m.video ? [`<li class="car-v">${video(m.video, m.name)}</li>`] : [])];
      const thumbs = [...m.photos.map((p, i) => `<button type="button" class="car-th" data-go="${i}" aria-label="Xem ảnh ${i + 1}">${photo(p, "", true)}</button>`), ...(m.video ? [`<button type="button" class="car-th car-th-v" data-go="${m.photos.length}" aria-label="Xem video"><img src="https://i.ytimg.com/vi/${m.video}/mqdefault.jpg" alt="" loading="lazy"></button>`] : [])];
      md.innerHTML = `
        <div class="md">
          <div class="md-media car">
            <div class="car-stage">
              <ul class="car-track" tabindex="0" aria-label="Ảnh và video ${esc(m.name)}">${slides.join("")}</ul>
              ${slides.length > 1 ? `<button type="button" class="lbx-btn lbx-prev" data-car="-1" aria-label="Ảnh trước"></button><button type="button" class="lbx-btn lbx-next" data-car="1" aria-label="Ảnh sau"></button>` : ""}
            </div>
            ${slides.length > 1 ? `<div class="car-thumbs">${thumbs.join("")}</div>` : ""}
          </div>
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
          <p class="note">${m.specs ? "Thông số theo bảng của công ty, là số liệu mẫu, có thể khác tùy yêu cầu." : "Thông số mẫu, chờ công ty gửi số liệu thật."}</p>
        </div>`;
      const same = D.machines.filter((x) => x.cat === m.cat && x !== m);
      set("#related", (same.length ? same : D.machines.filter((x) => x !== m)).slice(0, 3).map((x) => mcard(x)).join(""));
      // carousel: swipe or scroll natively (scroll-snap); arrows and thumbnails jump, and the thumbnail of the slide in view is marked
      const track = $(".car-track", md), ths = $$(".car-th", md);
      if (ths.length) {
        let at = 0;
        const go = (i) => track.scrollTo({ left: ((i + ths.length) % ths.length) * track.clientWidth });
        const mark = () => { at = Math.round(track.scrollLeft / track.clientWidth); ths.forEach((t, j) => t.setAttribute("aria-current", j === at)); };
        track.addEventListener("scroll", mark, { passive: true });
        mark();
        md.addEventListener("click", (e) => { const b = e.target.closest("[data-car],[data-go]"); if (b) go(b.dataset.go ? +b.dataset.go : at + +b.dataset.car); });
      }
      // a click on a photo opens a large viewer (native <dialog>: Esc closes, focus is kept inside)
      const n = m.photos.length;
      md.insertAdjacentHTML("beforeend", `<dialog class="lbx" id="lbx" aria-label="Ảnh ${esc(m.name)}">
        <figure class="lbx-pic"><img id="lbx-img" alt=""><figcaption id="lbx-n"></figcaption></figure>
        <button type="button" class="lbx-btn lbx-x" data-lb="x" aria-label="Đóng"></button>
        ${n > 1 ? `<button type="button" class="lbx-btn lbx-prev" data-lb="-1" aria-label="Ảnh trước"></button><button type="button" class="lbx-btn lbx-next" data-lb="1" aria-label="Ảnh sau"></button>` : ""}
      </dialog>`);
      const lbx = $("#lbx");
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
    const st = { nhom: qs.get("nhom") || "", colors: 0, width: 0, auto: "", q: "" };
    if (!GROUPS.some((g) => g.id === st.nhom)) st.nhom = "";
    const chip = (key, val, label) => `<button type="button" data-f="${key}" data-v="${esc(val)}" aria-pressed="${st[key] === val}">${esc(label)}</button>`;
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
      if (!inGroup.length) { // a group built to order with no machine on the site yet: say so and show its channel clips
        $("#prod-filters").hidden = true;
        $("#prod-count").textContent = "Chế tạo theo yêu cầu";
        const clips = D.videos.filter((v) => v.cat === st.nhom);
        set("#prod-grid", `<div class="empty made"><h3>Máy làm theo mẫu sản phẩm của bạn</h3><p>Nhóm này chưa có máy mẫu trên website. Gửi mẫu sản phẩm cần in, số màu và khổ in qua Zalo hoặc form báo giá, kỹ thuật tư vấn cấu hình máy phù hợp.</p><div class="fm-acts"><a class="btn red sm" href="#lien-he" data-quote="">Gửi yêu cầu</a>${zaloBtn("line sm")}</div></div>`
          + (clips.length ? `<h3 class="grid-sub">Video trên kênh của công ty</h3>${clips.map(vid).join("")}` : ""));
        return;
      }
      const vals = (k) => [...new Set(inGroup.map((m) => m[k]).filter(Boolean))];
      const colors = vals("colors").sort((a, b) => a - b), widths = vals("width").sort((a, b) => a - b), autos = vals("auto");
      if (!colors.includes(st.colors)) st.colors = 0;
      if (!widths.includes(st.width)) st.width = 0;
      if (!autos.includes(st.auto)) st.auto = "";
      set("#f-colors", chip("colors", 0, "Tất cả") + colors.map((c) => chip("colors", c, `${c} màu`)).join(""));
      set("#f-widths", chip("width", 0, "Tất cả") + widths.map((w) => chip("width", w, `${w} mm`)).join(""));
      set("#f-auto", chip("auto", "", "Tất cả") + autos.map((a) => chip("auto", a, a)).join(""));
      $("#prod-filters").hidden = false;
      $("#f-reset").hidden = !(st.colors || st.width || st.auto || st.q);
      $$(".fg", prod).forEach((g) => { g.hidden = g.querySelector(".seg").childElementCount < 3; }); // one value: nothing to choose
      const words = plain(st.q).split(/\s+/).filter(Boolean);
      const list = inGroup.filter((m) => (!st.colors || m.colors === st.colors) && (!st.width || m.width === st.width) && (!st.auto || m.auto === st.auto)
        && words.every((w) => plain(`${m.name} ${m.colors} mau ${m.width} ${m.code}`).includes(w)));
      $("#prod-count").textContent = `${list.length} máy · thông số mẫu, giá liên hệ`;
      set("#prod-grid", list.length ? list.map((m) => mcard(m)).join("")
        : `<p class="empty">Chưa có máy đúng bộ lọc này. Nhắn Zalo để hỏi máy làm theo yêu cầu.</p>`);
    };
    prod.addEventListener("click", (e) => {
      const b = e.target.closest("[data-g],[data-f],#f-reset");
      if (!b) return;
      if (b.id === "f-reset") { st.colors = st.width = 0; st.auto = st.q = ""; $("#f-q").value = ""; render(); return; }
      if (b.dataset.g !== undefined) { st.nhom = b.dataset.g; st.colors = st.width = 0; st.auto = ""; }
      else st[b.dataset.f] = b.dataset.f === "auto" ? b.dataset.v : +b.dataset.v;
      render();
    });
    $(".fsearch-w")?.insertAdjacentHTML("afterbegin", ic("search"));
    $("#f-q").addEventListener("input", (e) => { st.q = e.target.value; render(); });
    render();
  }

  window.L.bind();

  // scroll-in motion for every page: blocks below the fold rise in once; cards that enter together follow each other.
  // The first screen is left to CSS (hero pop, page-head rise), so nothing visible is hidden by script (no flash),
  // and `translate` is used so card hover transforms stay untouched.
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const GRIDS = ".feat,.prod-grid,.cats,.mx,.why,.posts,.vids,.bento,.parts,.idfacts,.post-side";
    const items = [];
    // a wrapper that holds a grid is split down to it (product filter, machine page, article sidebar)
    const walk = (el) => (el.matches(GRIDS) ? items.push(...el.children) : el.querySelector(GRIDS) ? [...el.children].forEach(walk) : items.push(el));
    $$("main section:not(.hero) .wrap > *").forEach(walk);
    const io = new IntersectionObserver((list) => {
      let k = 0;
      list.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        if (el.matches(".steps")) return el.classList.add("go");
        el.style.setProperty("--i", Math.min(k++, 5));
        el.classList.add("in");
        const done = (ev) => { if (ev.target !== el) return; el.classList.remove("rv", "in"); el.removeEventListener("transitionend", done); };
        el.addEventListener("transitionend", done);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach((el) => {
      if (el.matches(".steps") || el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add("rv");
      io.observe(el);
    });
    $$(".steps").forEach((s) => io.observe(s));
  } else $$(".steps").forEach((s) => s.classList.add("go"));
})();
