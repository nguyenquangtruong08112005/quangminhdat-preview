// Demo switcher on every preview page (v1–v8): jump to another option or back to the overview.
// Loaded from each version's main script as ../v1/assets/demo-nav.js. Not part of the real site.
(function () {
  const V = [[1, "Truyền thống"], [2, "Máy in 3D"], [3, "Bảng thông số"], [4, "Xưởng chế tạo"], [5, "Gần gũi, dễ gọi"], [6, "Bản in"], [7, "Cuộn màng"], [8, "Tổ ong"]];
  const m = location.pathname.match(/\/v(\d)\//);
  const cur = m ? +m[1] : 0;
  if (!cur || cur > V.length || /[?&]shot\b/.test(location.search)) return; // ?shot: overview screenshots

  const st = document.createElement("style");
  st.textContent = `
.dn{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:12px;z-index:80;display:flex;align-items:center;gap:4px;padding:5px;border-radius:999px;background:rgba(14,18,28,.92);box-shadow:0 8px 24px rgba(0,0,0,.25);font:600 13px/1 system-ui,"Segoe UI",Arial,sans-serif;color:#fff;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.dn a{color:#fff;text-decoration:none;display:grid;place-items:center;min-width:30px;height:30px;padding:0 8px;border-radius:999px}
.dn a:hover{background:rgba(255,255,255,.14)}
.dn a[aria-current]{background:#fff;color:#111}
.dn .dn-all{padding:0 12px;background:rgba(255,255,255,.1)}
.dn .dn-name{padding:0 10px 0 6px;color:#c9d1de;font-weight:500;white-space:nowrap}
@media (max-width:640px){.dn .dn-name{display:none}.dn a{min-width:28px;height:28px}}
@media (max-width:400px){.dn{gap:2px;padding:4px}.dn a{min-width:25px;height:28px;padding:0 5px}.dn .dn-all{padding:0 9px}}`;
  document.head.appendChild(st);

  const nav = document.createElement("nav");
  nav.className = "dn";
  nav.setAttribute("aria-label", "Chọn phương án demo");
  nav.innerHTML = `<a class="dn-all" href="../" title="Xem tất cả phương án">Tất cả</a><span class="dn-name">Phương án ${cur} · ${V[cur - 1][1]}</span>` +
    [1, 6, 7, 8, 5, 4, 2, 3].map((n) => [n, V[n - 1][1]]).map(([n, t]) => `<a href="../v${n}/" title="Phương án ${n}: ${t}"${n === cur ? ' aria-current="page"' : ""}>${n}</a>`).join("");
  document.body.appendChild(nav);

  // sit above the phone contact bar when one is showing
  const place = () => {
    const dock = document.querySelector(".dock");
    const h = dock && getComputedStyle(dock).display !== "none" ? dock.getBoundingClientRect().height : 0;
    nav.style.bottom = (h ? h + 10 : 12) + "px";
  };
  place();
  addEventListener("resize", place);
})();
