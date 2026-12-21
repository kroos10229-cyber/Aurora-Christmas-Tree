const ctx = scene.getContext("2d"),
  { sin, cos, PI, abs, hypot } = Math,
  tau = 2 * PI;
let seed = 521,
  R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function sprite(n, draw) {
  let a = document.createElement("canvas");
  a.width = a.height = n;
  let c = a.getContext("2d");
  c.translate(n / 2, n / 2);
  c.scale(n / 2, n / 2);
  draw(c);
  return a;
}
function radial(c, colors, x = 0, y = 0) {
  let g = c.createRadialGradient(x, y, 0, 0, 0, 1);
  colors.forEach(([s, k]) => g.addColorStop(s, k));
  c.fillStyle = g;
  c.beginPath();
  c.arc(0, 0, 1, 0, tau);
  c.fill();
}
let light = sprite(96, (c) =>
    radial(c, [
      [0, "white"],
      [0.07, "white"],
      [0.15, "#dfffffca"],
      [0.36, "#76dfff55"],
      [1, "#51caff00"],
    ]),
  ),
  warm = sprite(64, (c) =>
    radial(c, [
      [0, "white"],
      [0.11, "#fffbe5"],
      [0.28, "#ffd99b80"],
      [1, "#ffc37900"],
    ]),
  ),
  shade = sprite(200, (c) =>
    radial(c, [
      [0, "#001124ef"],
      [1, "#00122400"],
    ]),
  ),
  balls = ["#d71642", "#9adcff", "#f9f7ec"].map((k) =>
    sprite(96, (c) =>
      radial(
        c,
        [
          [0, "white"],
          [0.1, "#fff"],
          [0.24, k],
          [0.7, "#190929"],
          [0.91, k],
          [1, "#fff"],
        ],
        -0.37,
        -0.46,
      ),
    ),
  );
let pine = Array.from({ length: 12 }, (_, i) =>
  sprite(160, (c) => {
    for (let j = 0; j < 220; j++) {
      let x = R() * 1.5 - 0.84,
        y = (R() - 0.5) * (0.66 - 0.45 * x),
        l = 0.12 + R() * 0.27;
      c.strokeStyle = [
        "#03182a",
        "#062639",
        "#0a3950",
        "#20506b",
        "#498597",
        "#8dc2d5",
        "#e0faff",
      ][
        Math.min(
          6,
          Math.floor(R() * 3 + (i % 3) + (y < 0 ? 1 : 0) + (j > 190 ? 1 : 0)),
        )
      ];
      c.lineWidth = 0.008 + R() * 0.027;
      c.beginPath();
      c.moveTo(x, y * 0.48);
      c.lineTo(x + l, y * 1.3 - 0.12);
      c.stroke();
    }
  }),
);
let parts = [],
  photos = [],
  snow = Array.from({ length: 420 }, () => [R(), R(), R(), R() * tau]);
function add(a, r, y, size, img, kind = 0) {
  parts.push({ a, r, y, size, img, kind, u: R(), v: R(), w: R() });
}
for (let j = 0; j < 24; j++) {
  let h = (j + 1) / 25,
    r = 15 + 258 * h ** 0.88;
  for (let b = 0; b < 12 + j; b++) {
    let a = b * 2.4 + j * 1.75,
      L = r * (0.76 + 0.28 * R()),
      dy = R() * 25;
    for (let k = 0; k <= 9; k++) {
      let f = k / 9;
      add(
        a + 0.14 * sin(k * 0.6),
        L * f,
        h * 720 - (1 - f) * (44 + 60 * h) + dy - 14 * f ** 6,
        (36 + h * 47) * (1.3 - 0.65 * f),
        pine[Math.floor(R() * 4) * 3 + Math.floor(f * 2.9)],
      );
    }
    if (R() < 0.7)
      add(a, L, h * 720 + dy, 10 + R() * 23, R() < 0.35 ? warm : light, 1);
    if (j > 1 && R() < 0.14)
      add(
        a,
        L + 6,
        h * 720 + dy + 8,
        10 + R() * 14,
        balls[R() < 0.55 ? 0 : R() < 0.6 ? 1 : 2],
        2,
      );
  }
}
for (let i = 0; i < 2100; i++) {
  let h = R();
  add(
    h * 41,
    27 + h * 269 + R() * 13,
    h * 707 + R() * 10,
    R() < 0.09 ? 25 : 3 + R() * 8,
    R() < 0.25 ? warm : light,
    1,
  );
}
parts.sort((a, b) => a.kind - b.kind);
let W,
  H,
  X,
  Y,
  S,
  D,
  angle = 0,
  mix = 0,
  openTree = false,
  focus = null,
  hover = null,
  drag,
  last = 0,
  zoom = 1;
let topSafe = 70,
  baseSafe = 0,
  gridLeft = 0,
  gridWidth = 0,
  layoutKey = "";
function resize() {
  W = innerWidth;
  H = innerHeight;
  D = Math.min(devicePixelRatio, 2);
  scene.width = W * D;
  scene.height = H * D;
  fitCard();
}
function fitCard() {
  let stack = W / H <= 1.16,
    art = titleText;
  document.body.classList.toggle("stack", stack);
  const bounds = (sel) => document.querySelector(sel)?.getBoundingClientRect();
  topSafe =
    Math.max(bounds("header")?.bottom || 0, bounds("aside")?.bottom || 0, 44) +
    10;
  baseSafe = (bounds("footer")?.top || H - 24) - 10;
  if (baseSafe < topSafe + 130) baseSafe = H - 45;
  const space = baseSafe - topSafe;
  art.style.transform = "translate(-50%,-50%)";
  const scale = Math.min(
    1,
    (stack ? space * 0.35 : space * 0.85) / Math.max(art.offsetHeight, 1),
  );
  art.style.transform = "translate(-50%,-50%) scale(" + scale + ")";
  const th = art.offsetHeight * scale;
  art.style.top =
    (stack ? topSafe + th / 2 + 4 : topSafe + space * 0.46) + "px";
  const upper = stack ? topSafe + th + 16 : topSafe;
  S = Math.max(
    0.08,
    Math.min((baseSafe - upper) / 852, W * (stack ? 0.00138 : 0.000697)),
  );
  X = W * (stack ? 0.5 : 0.666);
  Y = (upper + baseSafe) / 2 - 349 * S;
  const camera = bounds("#watch");
  gridLeft = W * 0.045;
  gridWidth =
    (camera?.width && camera.top < baseSafe ? camera.left - 10 : W - gridLeft) -
    gridLeft;
  if (gridWidth < W * 0.48) gridWidth = W * 0.91;
}
function syncLayout() {
  const key = [
    !!focus,
    openTree,
    typeof stream !== "undefined" && !!stream,
    document.querySelector("#watch")?.className,
    document.querySelector("footer").hidden,
  ].join("|");
  if (layoutKey === key) return;
  layoutKey = key;
  document.body.classList.toggle("zoomPhoto", !!focus);
  document.body.classList.toggle(
    "taking",
    !!document.querySelector("#watch:not([hidden])"),
  );
  fitCard();
}
onresize = resize;
resize();
document.fonts.ready.then(fitCard);
new ResizeObserver(() => fitCard()).observe(document.querySelector("footer"));
new ResizeObserver(() => fitCard()).observe(titleText);

function paint(img, x, y, s, h = s) {
  ctx.drawImage(img, x - s / 2, y - h / 2, s, h);
}
function star(x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#fffee4";
  ctx.shadowColor = "#baffff";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    let r = s * (i % 2 ? 0.425 : 1);
    ctx.lineTo(sin((i * PI) / 5) * r, -cos((i * PI) / 5) * r);
  }
  ctx.fill();
  ctx.restore();
  paint(light, x, y, s * 5);
}
function draw(t) {
  syncLayout();
  advance(t);
  let dt = Math.min(0.06, (t - last) / 1000);
  last = t;
  if (!drag && !focus && !hover && !tracking) angle += dt * 0.115;
  mix += (+openTree - mix) * (1 - Math.exp(-dt * 4));
  ctx.setTransform(D, 0, 0, D, 0, 0);
  ctx.clearRect(0, 0, W, H);
  ctx.globalAlpha = 1;
  backdrop();
  ctx.save();
  zoom += ((locked && !focus ? 1.38 : 1) - zoom) * (1 - Math.exp(-dt * 10));
  ctx.translate(X, Y + 360 * S * (1 - zoom));
  ctx.scale(S * zoom, S * zoom);
  ctx.globalAlpha = (1 - mix) * ramp(elapsed, 0, 0.38);
  paint(shade, 0, 728, 810, 118);
  paint(shade, 0, 728, 530, 73);
  if (!theme) {
    ctx.globalAlpha *= ramp(elapsed, 2.6, 3.3);
    ctx.fillStyle = "#102333";
    ctx.fillRect(-14, 605, 28, 120);
  } else {
    ctx.globalCompositeOperation = "lighter";
    let soft = clouds[theme === 1 ? 0 : 2];
    ctx.globalAlpha *= ramp(elapsed, 0.55, 2.5);
    paint(soft, 0, 724, 810, 78);
    for (let i = 1; i < 9; i++) {
      ctx.globalAlpha =
        (1 - mix) * 0.48 * ramp(elapsed, 4.9 - i * 0.28, 5.6 - i * 0.28);
      paint(soft, 0, i * 82, 60 + i * 75, 190);
    }
  }
  if (elapsed > 2.3)
    for (let p of parts) {
      let start = 2.46 + (1 - p.y / 720) * 2.11 + p.v * 0.28;
      let settle = active ? ramp(elapsed, start, start + 0.61) : 1;
      if (!settle) continue;
      let a = p.a + angle,
        z = sin(a) * p.r,
        x = cos(a) * p.r,
        y = p.y + z * 0.11;
      if (
        p.kind === 0 &&
        ((z < 0 && abs(x) < p.r * 0.7) ||
          (p.r < p.y * 0.12 && p.y > 140 && p.u < 0.7))
      )
        continue;
      let m = mix * (0.75 + 0.25 * p.u);
      if (p.kind === 0 && mix > 0.97) continue;
      x +=
        (((((p.u - 0.5) * cos(orbit) + (p.w - 0.5) * sin(orbit)) * W) / S) *
          1.65 +
          35 * sin(t * 0.0006 + p.v * 9) -
          x) *
        m;
      y += (((p.v - 0.5) * H) / S + 360 - y) * m;
      if (settle < 1) {
        x += (1 - settle) * cos(p.u * tau + elapsed * 3) * 175;
        y += (1 - settle) * (785 - y);
      }
      let s = p.size * (1 + z * 0.00065) * (0.45 + 0.55 * settle);
      ctx.globalAlpha =
        settle *
        (p.kind
          ? Math.min(1, 0.69 + z * 0.002 + 0.23 * sin(t * 0.003 + p.w * 94))
          : (1 - mix) * 0.95);
      if (p.kind === 0) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(cos(a) < 0 ? -1 : 1, 1);
        ctx.rotate(0.35 + 0.24 * sin(a) + 0.64 * (p.u - 0.5));
        paint(p.img, 0, 0, s, s * 0.84);
        ctx.restore();
      } else {
        if (theme) {
          ctx.globalAlpha =
            settle *
            Math.min(
              1,
              (0.65 + 0.32 * sin(t * 0.002 + p.u * 90)) * (z < 0 ? 0.56 : 1),
            );
          if (p.kind === 4 && z < 0) ctx.globalAlpha *= 0.25;
          if (s < 5) {
            ctx.fillStyle = theme === 1 ? "#ffaccf" : "#99abff";
            ctx.fillRect(x, y, s * 0.42, s * 0.42);
          } else paint(p.img, x, y, s);
          if (s > 26) {
            paint(p.img, x, y, s * 1.9, 2.7);
            paint(p.img, x, y, 2.7, s * 2);
          }
          continue;
        }
        if (z < 0 && mix < 0.4) continue;
        paint(p.img, x, y, s);
        if (p.kind === 1 && s > 26 && p.u > 0.76) {
          paint(p.img, x, y, s * 2, 3);
          paint(p.img, x, y, 3, s * 2);
        }
      }
    }
  if (elapsed > 4.76) trim(t);
  if (active) arrival(elapsed);
  ctx.restore();
  for (let [x, y, r, a] of snow) {
    ctx.globalAlpha = r * 0.8;
    paint(
      theme === 1 ? blush : light,
      (x * W + sin(a + t * 0.0005) * 24 + W) % W,
      (y * H + t * (0.009 + r * 0.026)) % H,
      2 + r ** 4 * 15,
    );
  }
  ctx.globalAlpha = ramp(elapsed, 5.45, 6.22);
  // Balance the rings so the last row never holds a lone leftover photo.
  const count = photos.length;
  const height = baseSafe - topSafe;
  const rows = Math.min(count, Math.max(Math.ceil(count / 6),
    Math.round(Math.sqrt(count * height / gridWidth))));
  const band = height / Math.max(1, rows);
  for (let [i, p] of photos.entries()) {
    const a = i * 2.4 + angle;
    const lane = Math.floor(i * rows / count);
    const first = Math.ceil(lane * count / rows);
    const slots = Math.ceil((lane + 1) * count / rows) - first;
    const phase = orbit + (i - first) * tau / slots + lane * 0.75
      + (slots === 2 ? PI / 3 : 0);
    const depth = cos(phase);
    const size = Math.min(278, gridWidth * 0.55, band * (slots === 1 ? 0.68 : 0.56));
    const rx = (gridWidth - size - 16) * (slots === 1 ? 0.42 : 0.49);
    const ry = band * (slots === 1 ? 0.1 : 0.195);
    const cx = gridLeft + gridWidth / 2 + rx * sin(phase);
    const cy = topSafe + band * (lane + 0.5) + ry * depth;
    // Limit projected size where two neighbors pass each other.
    let span = size * (0.81 + 0.19 * depth);
    for (let j = 1; j < slots; j++) {
      const other = phase + j * tau / slots;
      const gap = Math.max(abs(rx * (sin(phase) - sin(other))),
        abs(ry * (depth - cos(other))));
      span = Math.min(span, Math.max(12, gap - 12));
    }
    let tiers =
      photos.length > 8 ? Math.ceil(photos.length / 2) : photos.length;
    let row = photos.length > 8 ? Math.floor(i / 2) : i;
    let level = (row + 0.5) / tiers;
    let radius = (46 + level * 195) * S;
    let pair = photos.length > 8 && !(i === photos.length - 1 && i % 2 === 0);
    let offset = pair
      ? ((i % 2 ? 0.55 : -0.55) + 0.36 * cos(angle + row * 2.4)) * radius
      : cos(a) * radius * 0.92;
    p.x = (X + offset) * (1 - mix) + cx * mix;
    p.y = (Y + (98 + level * 594) * S) * (1 - mix) + cy * mix;
    p.s = Math.max(9, Math.min(54 * S, (594 * S) / tiers - 15, 1.1 * radius - 15))
      * (1 - mix) + span * mix;
    p.depth = depth;
  }
  const ordered = mix > 0.01 ? photos.slice().sort((a,b) => a.depth - b.depth) : photos;
  for (const p of ordered) {
    ctx.save();
    if (p !== hover) ctx.globalAlpha *= 1 - mix * (1 - p.depth) * 0.14;
    card(p, p.x, p.y, p.s);
    ctx.restore();
  }
  if (tracking && !focus && hover && photos.includes(hover)) {
    let p = hover,
      y = p.y - p.s / 2 - 27,
      x = Math.max(66, Math.min(W - 66, p.x));
    ctx.save();
    ctx.fillStyle = "#043430";
    ctx.beginPath();
    ctx.roundRect(x - 60, y - 13, 120, 26, 13);
    ctx.fill();
    ctx.textAlign = "center";
    ctx.font = "bold 12px system-ui";
    ctx.fillStyle = "#acffdf";
    ctx.fillText("已选中 · 捏合放大", x, y + 4);
    ctx.restore();
  }
  if (focus) {
    ctx.fillStyle = "#001024db";
    ctx.fillRect(0, 0, W, H);
    card(
      focus,
      gridLeft + gridWidth / 2,
      (topSafe + baseSafe) / 2,
      Math.min(gridWidth - 18, baseSafe - topSafe - 22),
    );
  }
  requestAnimationFrame(draw);
}
function card(p, x, y, s) {
  let k = Math.max(p.img.width, p.img.height),
    w = (s * p.img.width) / k,
    h = (s * p.img.height) / k;
  let rim = Math.min(4, s * 0.105);
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = p === hover ? "#60ffec" : "#001526";
  ctx.shadowBlur = p === hover ? 28 : 9;
  ctx.fillStyle = p === hover ? "#92ffec" : "#fffaf2";
  ctx.fillRect(-w / 2 - rim, -h / 2 - rim, w + 2 * rim, h + 2.5 * rim);
  ctx.shadowBlur = 0;
  paint(p.img, 0, 0, w, h);
  ctx.restore();
}
function pick(x, y, pad = 14) {
  let best = Infinity,
    q = null;
  for (let p of photos) {
    let d = hypot(x - p.x, y - p.y);
    if (
      d < best &&
      Math.abs(x - p.x) <
        (p.s * 0.5 * p.img.width) / Math.max(p.img.width, p.img.height) + pad &&
      Math.abs(y - p.y) <
        (p.s * 0.5 * p.img.height) / Math.max(p.img.width, p.img.height) + pad
    ) {
      best = d;
      q = p;
    }
  }
  return q;
}
function set(v) {
  document.body.classList.toggle("scattered", v);
  candidate = target = focus = hover = null;
  locked = false;
  aimTime = -Infinity;
  openTree = v;
  spread.textContent = v ? "✧　聚合" : "✧　散开";
  titleText.style.opacity = v ? 0 : 1;
}
spread.onclick = () => set(!openTree);
upload.onclick = () => files.click();
scene.onpointerdown = (e) => {
  scene.setPointerCapture(e.pointerId);
  drag = [e.clientX, e.clientY, angle, orbit];
};
scene.onpointermove = (e) => {
  if (drag) {
    const turn = ((e.clientX - drag[0]) * 5) / W;
    angle = drag[2] + turn;
    orbit = drag[3] + turn;
    hover = null;
  } else if (!tracking) hover = pick(e.clientX, e.clientY);
};
scene.onpointerup = (e) => {
  if (drag && hypot(e.clientX - drag[0], e.clientY - drag[1]) < 7) {
    let p = pick(e.clientX, e.clientY);
    if (focus) focus = null;
    else if (p) focus = p;
    else set(!openTree);
  }
  drag = null;
  hover = null;
};
scene.onpointercancel = () => (drag = null);
full.onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen();
function clean(v) {
  document.body.classList.toggle("immersive", v);
  watch.hidden = v || !stream;
  for (let el of document.querySelectorAll("header,aside,footer"))
    el.hidden = v;
}
hideUI.onclick = () => clean(true);
scene.ondblclick = () => clean(false);
onkeydown = (e) => {
  if (personal.open || e.target.matches("button,input,textarea")) return;
  if (e.key === "Escape") {
    clean(false);
    focus = null;
  }
  if (e.key === " ") set(!openTree);
};
let tracking = false,
  model,
  stream,
  mode = "",
  since = 0,
  px,
  py,
  prevX,
  locked = false,
  latched = "",
  target,
  seen = 0;
let candidate = null,
  aimStart = 0,
  aimTime = -Infinity,
  aimX = 0,
  aimY = 0,
  rotating = false,
  readout = "等待手掌进入画面",
  pinchLevel = 0,
  orbit = 0;
function gesture(l, t) {
  if (personal.open) return;
  if (active) {
    readout = "开场播放中";
    return;
  }
  if (!l) {
    candidate = null;
    aimTime = -Infinity;
    if (!locked) {
      target = hover = null;
      mode = "";
    }
    if (t - seen > 200) {
      if (locked) focus = null;
      tracking = locked = rotating = false;
      ring.hidden = true;
      mode = latched = "";
      hover = px = py = prevX = target = candidate = null;
      readout = "等待手掌进入画面";
      pinchLevel = 0;
    }
    return;
  }
  tracking = true;
  seen = t;
  const dist = (i, j) =>
    hypot(
      ((l[i].x - l[j].x) * cam.videoWidth) / cam.videoHeight,
      l[i].y - l[j].y,
    );
  const palm = Math.max(0.035, dist(5, 17), dist(0, 9) * 0.78);
  const ratio = dist(4, 8) / palm;
  pinchLevel = Math.max(0, Math.min(1, (0.87 - ratio) / 0.51));
  const up = (i) =>
    dist(i, 0) > dist(i - 2, 0) * 1.105 &&
    dist(i, i - 3) > dist(i - 2, i - 3) * 1.35;
  const [index, middle, third, little] = [8, 12, 16, 20].map(up);
  const n = +index + middle + third + little;
  let x = W * (0.5 + (0.5 - l[8].x) * 1.65),
    y = H * (0.5 + (l[8].y - 0.5) * 1.55);
  let k = px == null ? 1 : Math.min(0.87, 0.25 + hypot(x - px, y - py) / 140);
  px = Math.max(0, Math.min(W, (px ?? 0) * (1 - k) + x * k));
  py = Math.max(0, Math.min(H, (py ?? 0) * (1 - k) + y * k));
  const curled =
    n === 0 && dist(8, 5) < palm * 0.55 && dist(8, 0) < dist(5, 0) * 1.15;
  const settled = openTree ? mix > 0.96 : mix < 0.04;
  const pinching =
    ratio < (locked ? 0.58 : mode === "pinch" ? 0.45 : 0.36) && !curled;
  const g = pinching
    ? "pinch"
    : n === 4
      ? "open"
      : n === 0
        ? "fist"
        : index && middle && !(third && little)
          ? "rotate"
          : "point";
  if (mode !== g) {
    mode = g;
    since = t;
    prevX = null;
    rotating = false;
    if (g === "pinch") {
      target =
        settled &&
        candidate &&
        hover === candidate &&
        t - aimTime <= 160 &&
        hypot(px - aimX, py - aimY) < 54
          ? candidate
          : null;
      candidate = null;
      aimTime = -Infinity;
    }
  }
  if (locked && !pinching) {
    focus = null;
    locked = false;
  }
  ring.hidden = g !== "point" && g !== "pinch";
  ring.style.left = px + "px";
  ring.style.top = py + "px";
  if (g === "point") {
    const hit =
      settled && index && n === 1 && ratio > 0.42
        ? pick(px, py, openTree ? 0 : 5)
        : null;
    if (hit !== candidate || hypot(px - aimX, py - aimY) > 38) {
      candidate = hit;
      aimStart = t;
      aimX = px;
      aimY = py;
    }
    if (hit && t - aimStart >= 260) {
      hover = hit;
      aimTime = t;
    } else if (
      !hit &&
      hover &&
      ratio <= 0.42 &&
      t - aimTime < 130 &&
      hypot(px - aimX, py - aimY) < 48
    ) {
      candidate = hover;
    } else {
      hover = null;
      aimTime = -Infinity;
    }
    readout = hover
      ? "已选照片 " + (photos.indexOf(hover) + 1) + " · 捏合放大"
      : hit
        ? "食指停稳，等待绿框"
        : !photos.length
          ? "食指定位 · 捏合放大"
          : settled
            ? "食指停在照片上"
            : "等待照片停稳";
  } else if (g === "pinch") {
    if (!locked && target && hypot(px - aimX, py - aimY) > 74) target = null;
    hover = target;
    if (t - since >= 130 && !locked && (target || !photos.length)) {
      locked = true;
      focus = target;
    }
    readout =
      photos.length && !target
        ? "未选图 · 松手后重新指向"
        : !locked
          ? "正在捏合"
          : target
            ? "照片 " + (photos.indexOf(target) + 1) + " · 松手还原"
            : "画面放大 · 松手还原";
  } else {
    hover = candidate = null;
    aimTime = -Infinity;
    if (g === "rotate") {
      let center = (l[9].x + l[5].x + l[12].x + l[8].x) / 4;
      if (prevX == null) prevX = center;
      let dx = prevX - center;
      if (abs(dx) > 0.004) {
        let step = Math.max(-0.32, Math.min(0.32, dx * 6.5));
        angle += step;
        orbit += step;
        prevX -= step / 9;
        rotating = true;
      }
      readout = rotating
        ? "旋转中 · " +
          Math.round(((((angle * 180) / Math.PI) % 360) + 360) % 360) +
          "°"
        : "比 V 左右移动";
    } else {
      if (t - since >= 155 && latched !== g) {
        set(g === "open");
        latched = g;
      }
      readout = g === "open" ? "张手 · 散开" : "握拳 · 聚合";
    }
  }
  if (g !== "open" && g !== "fist" && t - since > 100) latched = "";
  ring.style.background = locked ? "#fff" : hover ? "#acfff744" : "transparent";
  ring.style.borderColor = hover ? "#70ffca" : candidate ? "#ffe4a3" : "white";
  ring.style.boxShadow = hover ? "0 0 12px #60ffcd" : "0 0 5px #002338";
}
const bones = [
  [0, 1, 2, 3, 4],
  [0, 5, 6, 7, 8],
  [5, 9, 10, 11, 12],
  [9, 13, 14, 15, 16],
  [13, 17, 18, 19, 20],
  [17, 0],
];
function monitorHand(l) {
  statusText.textContent = readout;
  meter.style.width = pinchLevel * 100 + "%";
  let c = points.getContext("2d"),
    w = points.width,
    h = points.height;
  c.clearRect(0, 0, w, h);
  if (!l || watch.classList.contains("mini")) return;
  const xy = (i) => [(1 - l[i].x) * w, l[i].y * h];
  c.strokeStyle = "#79ffe0";
  c.lineWidth = 4;
  c.shadowColor = "#001e2c";
  c.shadowBlur = 5;
  for (let line of bones) {
    c.beginPath();
    for (let i of line) c.lineTo(...xy(i));
    c.stroke();
  }
  c.strokeStyle = locked ? "#ffcd78" : "white";
  c.setLineDash([8, 6]);
  c.beginPath();
  c.moveTo(...xy(4));
  c.lineTo(...xy(8));
  c.stroke();
  c.setLineDash([]);
  l.forEach((_, i) => {
    let tip = i === 4 || i === 8;
    c.beginPath();
    c.arc(...xy(i), tip ? 11 : 6, 0, tau);
    c.fillStyle = tip ? "#ffd581" : "white";
    c.fill();
  });
}
collapse.onclick = () => {
  collapse.textContent = watch.classList.toggle("mini") ? "＋" : "−";
};
let frame = -1;
function scan() {
  if (!stream) return;
  try {
    if (cam.readyState >= 2 && cam.currentTime !== frame) {
      frame = cam.currentTime;
      let t = performance.now();
      let l = model.detectForVideo(cam, t).landmarks[0];
      gesture(l, t);
      monitorHand(l);
    }
    requestAnimationFrame(scan);
  } catch (e) {
    stopCam();
    hint.textContent = "识别中断，请重试";
    console.error(e);
  }
}
function stopCam() {
  watch.hidden = true;
  frame = -1;
  stream?.getTracks().forEach((a) => a.stop());
  stream = null;
  gesture(null, Infinity);
  hand.className = "";
  hand.textContent = "开启手势";
  hint.textContent = "拖动旋转 · 轻点散开或聚合";
}
async function init() {
  let { HandLandmarker } = await import("./vision_bundle.mjs");
  return HandLandmarker.createFromOptions(
    {
      wasmLoaderPath: "./vision_wasm_internal.js",
      wasmBinaryPath: "./vision_wasm_internal.wasm",
    },
    {
      baseOptions: { modelAssetPath: "./hand.task" },
      runningMode: "VIDEO",
      numHands: 1,
      minTrackingConfidence: 0.5,
      minHandPresenceConfidence: 0.52,
      minHandDetectionConfidence: 0.55,
    },
  );
}
hand.onclick = async () => {
  if (stream) return stopCam();
  if (location.protocol === "file:") {
    hint.textContent = "请通过 HTTPS 或 localhost 开启手势";
    return;
  }
  hand.disabled = true;
  hint.textContent = "正在准备本地手势识别…";
  try {
    model ??= await init();
    stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480 },
      audio: false,
    });
    cam.srcObject = stream;
    await cam.play();
    watch.hidden = false;
    hand.className = "active";
    hand.textContent = "关闭手势";
    hint.textContent = "张手散开 · 握拳聚合 · 比 V 左右转 · 食指停至绿框后捏合";
    scan();
  } catch (e) {
    console.error(e);
    stopCam();
    hint.textContent = "请检查网络、摄像头权限和浏览器支持";
  } finally {
    hand.disabled = false;
  }
};
