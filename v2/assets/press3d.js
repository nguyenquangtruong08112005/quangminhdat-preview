// Interactive cutaway of a flexo press: unwind -> N print units -> dryer -> rewind.
// three.js pinned to 0.160.0 via the import map in index.html.
import * as THREE from "three";
import { CSS2DRenderer, CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";

const INKS = ["#e3262d", "#1e6fe0", "#f2b705", "#1b1d21"]; // red, blue, yellow, black
const INK_NAMES = ["Đỏ", "Xanh", "Vàng", "Đen"];
const WEB_Y = 1.6;      // film height
const WEB_W = 1.15;     // film width (z)
const UNIT_GAP = 1.55;  // spacing between print units
const TILE = 2.3;       // length of one printed repeat on the film

export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch { return false; }
}

// ---- printed film artwork: layer k adds one ink ----
function artwork(colors) {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#f7f9fc"; g.fillRect(0, 0, 512, 256);
  if (colors >= 1) { // red: brand band + name
    g.fillStyle = INKS[0];
    g.beginPath(); g.roundRect(28, 28, 210, 200, 22); g.fill();
    g.fillStyle = "#f7f9fc"; g.font = "800 30px 'Be Vietnam Pro', Arial"; g.textAlign = "center";
    g.fillText("KHĂN", 133, 118); g.fillText("LẠNH", 133, 156);
  }
  if (colors >= 2) { // blue: waves
    g.strokeStyle = INKS[1]; g.lineWidth = 9; g.lineCap = "round";
    for (let r = 0; r < 3; r++) {
      g.beginPath();
      for (let x = 262; x <= 490; x += 4) g.lineTo(x, 70 + r * 46 + Math.sin(x / 19) * 9);
      g.stroke();
    }
  }
  if (colors >= 3) { // yellow: dots
    g.fillStyle = INKS[2];
    for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(282 + i * 46, 214, 12, 0, Math.PI * 2); g.fill(); }
  }
  if (colors >= 4) { // black: text + barcode
    g.fillStyle = INKS[3]; g.font = "700 20px 'Be Vietnam Pro', Arial"; g.textAlign = "left";
    g.fillText("QUANG MINH ĐẠT", 262, 40);
    for (let i = 0; i < 22; i++) g.fillRect(60 + i * 7, 236, i % 3 ? 3 : 5, 14);
  }
  return c;
}

export function createPress(container, opts = {}) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const size = () => ({ w: container.clientWidth, h: container.clientHeight });
  let { w, h } = size();

  // lite = phones / weaker PCs: no anti-aliasing, no shadows, lower resolution (much less GPU work)
  const lite = !!opts.lite;
  const renderer = new THREE.WebGLRenderer({ antialias: !lite, alpha: true, powerPreference: lite ? "low-power" : "default" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2));
  renderer.setSize(w, h);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = !lite;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = "press-canvas";
  container.appendChild(renderer.domElement);

  const labels = new CSS2DRenderer();
  labels.setSize(w, h);
  labels.domElement.className = "press-labels";
  container.appendChild(labels.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, w / h, 0.1, 200);

  // lights
  scene.add(new THREE.HemisphereLight(0xdbe9ff, 0x0b1830, 1.35));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(5, 11, 9);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 8, bottom: -8, near: 1, far: 40 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x5aa8ff, 1.6);
  rim.position.set(-8, 5, -9);
  scene.add(rim);

  const ground = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.ShadowMaterial({ opacity: 0.38 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // materials
  const M = {
    frame: new THREE.MeshStandardMaterial({ color: 0xeef1f5, roughness: 0.42, metalness: 0.15 }),
    blue: new THREE.MeshStandardMaterial({ color: 0x0b5cc4, roughness: 0.38, metalness: 0.2 }),
    red: new THREE.MeshStandardMaterial({ color: 0xe3262d, roughness: 0.4 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xc3ccd6, roughness: 0.22, metalness: 0.92, flatShading: true }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2b3542, roughness: 0.45, metalness: 0.6, flatShading: true }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.85, flatShading: true }),
    roll: new THREE.MeshStandardMaterial({ color: 0xf3f6fa, roughness: 0.3, metalness: 0.05 }),
    core: new THREE.MeshStandardMaterial({ color: 0x8a6a45, roughness: 0.8 }),
    heat: new THREE.MeshStandardMaterial({ color: 0xff7a1a, emissive: 0xff5a00, emissiveIntensity: 2.2 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x0d1b2e, emissive: 0x2a8cff, emissiveIntensity: 0.55, roughness: 0.3 }),
  };
  const inkMats = INKS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.25, metalness: 0.1 }));

  const box = (wx, hy, dz, mat, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(wx, hy, dz), mat);
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
  };
  const cyl = (r, len, mat, x, y, segs = 18) => {
    const geo = new THREE.CylinderGeometry(r, r, len, segs); geo.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, 0); m.castShadow = true; return m;
  };
  const label = (text, x, y, color) => {
    const el = document.createElement("div");
    el.className = "press-label";
    el.innerHTML = color ? `<i style="background:${color}"></i>${text}` : text;
    const o = new CSS2DObject(el); o.position.set(x, y, 0); return o;
  };

  let machine = null, spinners = [], filmTextures = [], rewindRoll = null, rewindR = 0.32, len = 10;

  function build(n) {
    if (machine) {
      scene.remove(machine);
      machine.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.isCSS2DObject) o.element.remove(); });
      filmTextures.forEach((t) => t.dispose());
    }
    machine = new THREE.Group(); spinners = []; filmTextures = [];
    const xU = 0, x1 = 2.35, xD = x1 + (n - 1) * UNIT_GAP + 1.75, xR = xD + 2.05;
    len = xR + 0.9;

    // base
    machine.add(box(len + 0.6, 0.38, 1.95, M.frame, len / 2 - 0.45, 0.19, 0));
    machine.add(box(len + 0.62, 0.08, 1.97, M.blue, len / 2 - 0.45, 0.42, 0));
    machine.add(box(len + 0.4, 0.06, 0.02, M.red, len / 2 - 0.45, 0.28, 0.99));

    // unwind stand + roll
    [-0.78, 0.78].forEach((z) => machine.add(box(0.5, 1.75, 0.1, M.frame, xU, 1.2, z)));
    const unwind = new THREE.Group();
    unwind.add(cyl(0.72, 1.3, M.roll, 0, 0, 48), cyl(0.12, 1.5, M.core, 0, 0, 12));
    unwind.position.set(xU, 1.45, 0);
    machine.add(unwind);
    spinners.push({ obj: unwind, r: 0.72, dir: -1 });
    machine.add(label("Cuộn xả", xU, 2.55));

    // guide roller after unwind
    const g1 = cyl(0.09, 1.3, M.steel, x1 - 1.1, WEB_Y - 0.09, 12);
    machine.add(g1); spinners.push({ obj: g1, r: 0.09, dir: 1 });

    // print units
    for (let i = 0; i < n; i++) {
      const x = x1 + i * UNIT_GAP;
      machine.add(box(0.95, 2.75, 0.1, M.frame, x, 1.75, -0.8));             // back frame
      machine.add(box(0.95, 0.85, 0.1, M.frame, x, 0.85, 0.8));             // front: open cutaway above
      [-0.43, 0.43].forEach((dx) => machine.add(box(0.09, 2.75, 0.09, M.frame, x + dx, 1.75, 0.8)));
      machine.add(box(0.95, 0.12, 1.7, M.blue, x, 3.12, 0));                 // top bar
      machine.add(box(0.52, 0.36, 0.06, M.screen, x, 0.9, 0.86));          // control panel
      machine.add(box(0.07, 0.07, 0.04, M.red, x + 0.33, 0.9, 0.86));      // stop button
      const imp = cyl(0.3, 1.25, M.steel, x, WEB_Y - 0.3, 22);              // impression
      const plate = cyl(0.25, 1.15, inkMats[i], x, WEB_Y + 0.25, 16);       // plate (ink colour)
      const anilox = cyl(0.15, 1.15, M.dark, x - 0.06, WEB_Y + 0.65, 14);   // anilox
      machine.add(imp, plate, anilox);
      spinners.push({ obj: imp, r: 0.3, dir: 1 }, { obj: plate, r: 0.25, dir: -1 }, { obj: anilox, r: 0.15, dir: 1 });
      machine.add(box(0.34, 0.24, 1.05, inkMats[i], x - 0.12, WEB_Y + 0.97, 0)); // ink chamber
      machine.add(label(`Màu ${i + 1}`, x, 3.5, INKS[i]));
    }

    // dryer
    machine.add(box(1.25, 0.72, 1.5, M.frame, xD, WEB_Y + 0.62, 0));
    machine.add(box(1.27, 0.1, 1.52, M.blue, xD, WEB_Y + 1.02, 0));
    machine.add(box(1.0, 0.05, 1.15, M.heat, xD, WEB_Y + 0.24, 0));
    [-0.7, 0.7].forEach((z) => machine.add(box(1.0, WEB_Y - 0.4, 0.08, M.frame, xD, (WEB_Y - 0.4) / 2 + 0.45, z)));
    const glow = new THREE.PointLight(0xff7a1a, 3, 3.2); glow.position.set(xD, WEB_Y + 0.1, 0); machine.add(glow);
    machine.add(label("Sấy khô", xD, 2.75));

    // rewind stand + roll
    const g2 = cyl(0.09, 1.3, M.steel, xR - 1.0, WEB_Y - 0.09, 12);
    machine.add(g2); spinners.push({ obj: g2, r: 0.09, dir: 1 });
    [-0.78, 0.78].forEach((z) => machine.add(box(0.5, 1.75, 0.1, M.frame, xR, 1.2, z)));
    rewindRoll = new THREE.Group();
    rewindRoll.add(cyl(1, 1.3, M.roll, 0, 0, 48), cyl(0.12, 1.5, M.core, 0, 0, 12));
    rewindRoll.position.set(xR, 1.45, 0);
    machine.add(rewindRoll);
    spinners.push({ obj: rewindRoll, r: 0.5, dir: -1 });
    machine.add(label("Cuộn thu", xR, 2.55));

    // film path: list of points with the number of colours printed on each segment
    const pts = [
      [xU, 1.45 + 0.72, 0], [x1 - 1.1, WEB_Y, 0],
      ...Array.from({ length: n }, (_, i) => [x1 + i * UNIT_GAP, WEB_Y, i + 1]),
      [xR - 1.0, WEB_Y, n], [xR, 1.45 + 0.5, n],
    ];
    // segment k goes pts[k] -> pts[k+1]; printed colours = colours already applied at its start
    for (let k = 0; k < pts.length - 1; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1];
      const printed = k < 2 ? 0 : pts[k][2];
      const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy);
      const tex = new THREE.CanvasTexture(artwork(printed));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.repeat.set(L / TILE, 1);
      tex.anisotropy = 4;
      filmTextures.push(tex);
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, side: THREE.DoubleSide });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(L, WEB_W), mat);
      plane.rotation.x = -Math.PI / 2;
      plane.receiveShadow = true;
      const pivot = new THREE.Group();
      pivot.position.set((ax + bx) / 2, (ay + by) / 2, 0);
      pivot.rotation.z = Math.atan2(dy, dx);
      pivot.add(plane);
      machine.add(pivot);
    }

    machine.position.x = -len / 2 + 0.45;
    scene.add(machine);
    fit();
  }

  // ---- camera: orbit around the target, horizontal drag only ----
  const target = new THREE.Vector3(0, 1.25, 0);
  const POLAR = 1.16;
  const AZ_DEFAULT = -0.42;
  let az = AZ_DEFAULT, azGoal = AZ_DEFAULT, radius = 18, radiusGoal = 18, lastInput = -1e9;

  function fit() {
    const aspect = w / h;
    const half = (len + 1.2) / 2;
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * aspect);
    radiusGoal = Math.max(half / Math.tan(hfov / 2) * 1.06, 3.4 / Math.tan(vfov / 2));
    if (!machine || radius === 18) radius = radiusGoal;
  }
  function placeCamera() {
    camera.position.set(
      target.x + radius * Math.sin(POLAR) * Math.sin(az),
      target.y + radius * Math.cos(POLAR),
      target.z + radius * Math.sin(POLAR) * Math.cos(az),
    );
    camera.lookAt(target);
  }

  const el = renderer.domElement;
  let dragging = false, lastX = 0;
  el.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; el.setPointerCapture(e.pointerId); container.classList.add("grabbing"); });
  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    azGoal = THREE.MathUtils.clamp(azGoal - (e.clientX - lastX) * 0.006, -1.25, 1.25);
    lastX = e.clientX; lastInput = performance.now(); kick();
  });
  const end = () => { dragging = false; container.classList.remove("grabbing"); };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);

  // ---- render loop (only while visible) ----
  let visible = true, raf = 0, prev = performance.now(), t = 0;
  const clock = () => {
    const now = performance.now(); const dt = Math.min((now - prev) / 1000, 0.05); prev = now; return dt;
  };
  function frame() {
    raf = 0;
    const dt = clock(); t += dt;
    const idle = performance.now() - lastInput > 3500;
    if (idle && !reduced) azGoal += ((AZ_DEFAULT + Math.sin(t * 0.25) * 0.22) - azGoal) * 0.02;
    az += (azGoal - az) * 0.12;
    radius += (radiusGoal - radius) * 0.1;
    if (!reduced) {
      const speed = 0.55; // film speed (units/s)
      spinners.forEach((s) => (s.obj.rotation.z += (s.dir * speed * dt) / s.r));
      filmTextures.forEach((tx) => (tx.offset.x -= (speed * dt) / TILE));
      rewindR = rewindR > 0.75 ? 0.32 : rewindR + dt * 0.012;
      if (rewindRoll) rewindRoll.children[0].scale.set(rewindR, 1, rewindR);
    }
    placeCamera();
    renderer.render(scene, camera);
    labels.render(scene, camera);
    const settling = Math.abs(azGoal - az) > 0.001 || Math.abs(radiusGoal - radius) > 0.01;
    if (visible && (!reduced || settling || dragging)) kick();
  }
  function kick() { if (!raf) { prev = performance.now() - 16; raf = requestAnimationFrame(frame); } }

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting && !document.hidden; if (visible) kick(); });
  io.observe(container);
  document.addEventListener("visibilitychange", () => { visible = !document.hidden; if (visible) kick(); });

  const ro = new ResizeObserver(() => {
    ({ w, h } = size());
    if (!w || !h) return;
    renderer.setSize(w, h); labels.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix(); fit(); kick();
  });
  ro.observe(container);

  build(opts.colors || 2);
  radius = radiusGoal;
  kick();

  return {
    setColors(n) { build(n); kick(); },
    inkNames: INK_NAMES,
    inks: INKS,
  };
}
