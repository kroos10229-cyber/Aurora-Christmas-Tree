const themes = ["极光之夜", "粉色初恋", "星河之约"];
const wishes = [
  "愿你所遇，皆是温柔",
  "把冬天的第一场雪送给你",
  "愿我们在同一片星空下相逢",
];
const accent = ["#a4ffed", "#ffafd3", "#bdb5ff"];
let theme = 0,
  skyCache = [],
  trees = [parts],
  pulse = 0;
const glow = (color) =>
  sprite(72, (c) =>
    radial(c, [
      [0, "white"],
      [0.08, "#fffaff"],
      [0.18, color + "ee"],
      [0.4, color + "60"],
      [1, color + "00"],
    ]),
  );
const ice = glow("#6de7ff"),
  rose = glow("#ff70b5"),
  violet = glow("#956eff"),
  blush = glow("#ffcad8");
const haze = (color) =>
  sprite(128, (c) =>
    radial(c, [
      [0, color + "ac"],
      [0.48, color + "48"],
      [1, color + "00"],
    ]),
  );
const clouds = ["#aa3169", "#ff9fbd", "#5630cc", "#305de4", "#84dfff"].map(
  haze,
);
function skyLayer(i) {
  let b = document.createElement("canvas");
  b.width = 1920;
  b.height = 1080;
  let c = b.getContext("2d"),
    pink = i === 1;
  c.fillStyle = pink ? "#100716" : "#030519";
  c.fillRect(0, 0, 1920, 1080);
  c.globalCompositeOperation = "lighter";
  for (let j = 0; j < 1400; j++) {
    let x = R() * 2000,
      y = pink
        ? 980 + sin(x * 0.005) * 54
        : 900 - 0.43 * x + 95 * sin(x * 0.004),
      s = 20 + R() ** 3 * 510;
    y += (R() + R() - 1) * 280;
    c.globalAlpha = 0.01 + R() * 0.046;
    c.drawImage(
      clouds[(pink ? 0 : 2) + (R() < 0.3 ? 1 : 0)],
      x - s / 2,
      y - s / 2,
      s,
      s * 0.77,
    );
  }
  for (let j = 0; j < 9500; j++) {
    let x = R() * 1920,
      y = R() * 1080;
    if (j > 2400)
      y = pink
        ? 1000 + (R() + R() - 1) * 210
        : 900 - 0.43 * x + 95 * sin(x * 0.004) + (R() + R() - 1) * 260;
    let s = 0.35 + R() ** 5 * 2.1;
    c.globalAlpha = 0.18 + R() * 0.67;
    c.fillStyle = pink ? "#ffd3e1" : "#c3d5ff";
    c.fillRect(x, y, s, s);
    if (j % 43 === 0) c.drawImage(pink ? rose : violet, x - 8, y - 8, 16, 16);
  }
  if (pink)
    for (let j = 0; j < 80; j++) {
      let x = R() * 1920,
        y = R() * 1080,
        r = R() ** 3 * 34 + 3;
      c.globalAlpha = 0.04 + R() * 0.12;
      c.drawImage(clouds[1], x - r, y - r, r * 2, r * 2);
    }
  return b;
}
function choose(i) {
  theme = i;
  parts = trees[i];
  document.body.style.setProperty("--accent", accent[i]);
  renderGreeting();
  document.title = themes[i] + " · Merry Christmas";
  document
    .querySelectorAll("header button")
    .forEach((e, j) => e.setAttribute("aria-pressed", i === j));
  if (i && !skyCache[i]) skyCache[i] = skyLayer(i);
  scene.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 420 });
}
function backdrop() {
  if (!theme) return;
  let k = Math.max(W / 1920, H / 1080);
  ctx.drawImage(
    skyCache[theme],
    (W - 1920 * k) / 2,
    (H - 1080 * k) / 2,
    1920 * k,
    1080 * k,
  );
}
function buildDust(i) {
  parts = [];
  let pink = i === 1;
  for (let j = 0; j < 7600; j++) {
    let f = R() ** 0.68,
      a = R() * tau,
      h = f * 720,
      wave = (f * 8 + a / tau) % 1;
    let r =
      (12 + f * 267) *
      (0.52 + 0.48 * R() ** 0.45) *
      (pink ? 0.84 + 0.18 * wave : 0.95 + 0.12 * sin(f * 38 + a * 2));
    let v = R(),
      size =
        v < 0.012 ? 20 + R() * 17 : v < 0.16 ? 6 + R() * 6 : 1.2 + R() * 4.6;
    add(
      a,
      r,
      h + R() * 17,
      size,
      pink ? (R() < 0.66 ? rose : blush) : R() < 0.5 ? violet : ice,
      3,
    );
  }
  for (let j = 0; j < 2500; j++) {
    let f = R(),
      a = f * (pink ? 32 : 45),
      r = 16 + f * 292 + (R() - 0.5) * 16;
    add(
      a,
      r,
      710 * f + (R() + R() - 1) * (pink ? 35 : 14),
      4 + R() ** 4 * 17,
      pink ? blush : light,
      4,
    );
  }
  trees[i] = parts;
}
buildDust(1);
buildDust(2);
parts = trees[0];
const heart = sprite(256, (c) => {
  const pts = [];
  for (let j = 0; j < 64; j++) {
    let a = (j * tau) / 64;
    pts.push([
      0.92 * sin(a) ** 3,
      -(13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)) / 18 - 0.14,
    ]);
  }
  for (let i = 0; i < 64; i++) {
    let p = pts[i],
      q = pts[(i + 1) % 64];
    for (let f of [1, 0.69, 0.37]) {
      c.beginPath();
      c.moveTo(p[0] * f, p[1] * f);
      c.lineTo(q[0] * f, q[1] * f);
      c.lineTo(0.07, -0.1);
      c.fillStyle = ["#fff5fb", "#ff97c8", "#bd367b", "#ffdeed", "#ff69af"][
        Math.floor(R() * 5)
      ];
      c.fill();
      c.strokeStyle = c.fillStyle;
      c.lineWidth = 0.012;
      c.stroke();
    }
  }
  c.beginPath();
  pts.forEach(([x, y]) => c.lineTo(x, y));
  c.closePath();
  c.strokeStyle = "#fff1fb";
  c.lineWidth = 0.04;
  c.stroke();
});
const planet = sprite(128, (c) =>
  radial(
    c,
    [
      [0, "#fff"],
      [0.25, "#b2f5ff"],
      [0.56, "#8975fe"],
      [0.85, "#20155e"],
      [1, "#bddeff"],
    ],
    -0.44,
    -0.5,
  ),
);
function orbitLine(x, y, r, tilt, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  for (let n = 0; n < 3; n++) {
    let a = t * 0.0005 + n * 2.1;
    ctx.beginPath();
    ctx.ellipse(0, 0, r + n * 4, r * 0.172 + n * 3, 0, a, a + 5.4);
    ctx.strokeStyle = ["#b1dfffbd", "#9579ff75", "#e0d4ff69"][n];
    ctx.lineWidth = n ? 1 : 1.7;
    ctx.stroke();
    paint(
      n ? light : violet,
      cos(a) * (r + n * 4),
      sin(a) * (r * 0.172 + n * 3),
      n ? 22 : 55,
    );
  }
  ctx.restore();
}
function trim(t) {
  ctx.save();
  ctx.globalAlpha = (1 - mix) * ramp(elapsed, 4.76, 5.54);
  ctx.globalCompositeOperation = "lighter";
  let pink = theme === 1;
  if (theme === 2) {
    for (let j = 0; j < 4; j++)
      orbitLine(
        0,
        147 + j * 164,
        98 + j * 78,
        -0.23 + 0.05 * sin(t * 0.0005 + j),
        t + j * 1300,
      );
  } else {
    let turns = pink ? 32 : 41;
    for (let j = 0; j < 4; j++) {
      ctx.beginPath();
      for (let n = 0; n <= 720; n++) {
        let f = n / 720,
          a = angle + f * turns,
          r = (pink ? 16 : 32) + (pink ? 292 : 269) * f + j * 2;
        let x = cos(a) * r,
          y = f * 710 + sin(a) * r * 0.11 + j * 2;
        if (sin(a) < 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = pink
        ? ["#ff57a033", "#ff80ba50", "#ffc6da9c", "#fff1f9ab"][j]
        : ["#65cdff14", "#65cdff21", "#95ecff66", "#fff9"][j];
      ctx.lineWidth = (pink ? [35, 16, 5, 1.5] : [13, 6, 2, 0.65])[j];
      ctx.stroke();
    }
    for (let j = 0; j < 15; j++) {
      let f = (j / 15 + t * 0.00004) % 1,
        a = angle + f * turns,
        r = (pink ? 18 : 34) + (pink ? 292 : 269) * f;
      if (sin(a) < 0) continue;
      let x = cos(a) * r,
        y = f * 710 + sin(a) * r * 0.11 + 5;
      paint(pink ? rose : light, x, y, 38);
      paint(light, x, y, 82, 3);
      paint(light, x, y, 3, 62);
    }
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = (1 - mix) * ramp(elapsed, 5.22, 5.6);
  if (!theme) star(0, -27, 32 + sin(t * 0.002) * 2);
  else if (pink) {
    paint(rose, 0, -24, 230);
    paint(heart, 0, -23, 84 + sin(t * 0.003) * 4);
    paint(light, -20, -45, 48);
  } else {
    paint(violet, 0, -23, 185);
    paint(planet, 0, -23, 54);
    orbitLine(0, -23, 49, -0.4, t);
  }
  ctx.restore();
}
document
  .querySelectorAll("header button")
  .forEach((b, i) => (b.onclick = () => choose(i)));
choose(0);

let birth = null,
  elapsed = 8,
  active = false;
const ramp = (t, a, b) => {
  let u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
const motes = Array.from({ length: 1900 }, () => [R(), R(), R(), R()]);
function finishIntro() {
  if (!active) return;
  active = false;
  elapsed = 8;
  replay.textContent = "↻ 重播";
  titleText.style.opacity = openTree ? 0 : 1;
  titleText.style.clipPath = "";
  document.body.classList.remove("opening");
}
function beginIntro() {
  set(false);
  mix = 0;
  zoom = 1;
  birth = null;
  active = true;
  elapsed = 0;
  replay.textContent = "跳过";
  titleText.style.clipPath = "inset(0 100% 0 0)";
  document.body.classList.add("opening");
  ring.hidden = true;
}
function advance(t) {
  if (!active) return;
  birth ??= t;
  elapsed = (t - birth) / 1000;
  titleText.style.clipPath =
    "inset(-25% " + (100 - 125 * ramp(elapsed, 5.62, 7.05)) + "% -25% -25%)";
  if (elapsed >= 7.1) finishIntro();
}
function present(t, img) {
  ctx.save();
  let lift = ramp(t, 0.44, 1.06),
    bloom = ramp(t, 0.3, 0.74);
  ctx.globalAlpha = 1 - ramp(t, 0.74, 1.35);
  ctx.translate(0, 688 + 5 * sin(t * 6));
  paint(img, 0, 0, 245, 145);
  const col = accent[theme],
    foil = ctx.createLinearGradient(-55, 0, 55, 0);
  ["#fff", col, "#fff", col, "#fff"].forEach((c, i) =>
    foil.addColorStop(i / 4, c),
  );
  ctx.fillStyle = foil;
  ctx.fillRect(-48, -32, 96, 70);
  ctx.fillStyle = ["#127482", "#ba4373", "#5340a3"][theme];
  ctx.fillRect(-8, -32, 16, 70);
  ctx.save();
  ctx.translate(-50 * lift, -37 - lift * 96);
  ctx.rotate(-lift * 0.69);
  ctx.fillStyle = foil;
  ctx.fillRect(-54, -10, 108, 19);
  ctx.fillStyle = ctx.strokeStyle = ["#127482", "#ba4373", "#5340a3"][theme];
  ctx.fillRect(-9, -10, 18, 19);
  ctx.lineWidth = 5;
  for (let d of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.bezierCurveTo(34 * d, -60, 57 * d, -6, 0, -10);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalCompositeOperation = "lighter";
  paint(img, 0, -30, 320 * bloom);
  paint(img, 0, -30, 680 * bloom, 18);
  ctx.restore();
}
function trail(f) {
  let a = f * tau * 3.4,
    r = 315 * (1 - f) * Math.min(1, f * 8);
  return [cos(a) * r, 662 - 690 * f + sin(a) * r * 0.15];
}
function arrival(t) {
  let img = [light, rose, violet][theme];
  ctx.save();
  if (t < 1.36) present(t, img);
  ctx.globalCompositeOperation = "lighter";
  let head = ramp(t, 0.47, 2.85);
  if (t > 0.46 && t < 3.95) {
    ctx.globalAlpha = 1 - ramp(t, 2.7, 3.95);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = accent[theme];
    ctx.beginPath();
    for (let j = 0; j <= 600 * head; j++) ctx.lineTo(...trail(j / 600));
    ctx.stroke();
    for (let [u, v, w, k] of motes) {
      if (u > head) continue;
      let [x, y] = trail(u),
        d = 8 + 38 * (head - u);
      paint(img, x + (v - 0.5) * d, y + (w - 0.5) * d, 2 + k ** 5 * 14);
    }
    let [x, y] = trail(head);
    paint(img, x, y, 145);
    paint(img, x, y, 280, 7);
    paint(img, x, y, 6, 132);
  }
  if (t > 0.65 && t < 5.55) {
    let wave = ramp(t, 0.65, 2.7),
      rise = ramp(t, 2.62, 5.5);
    ctx.globalAlpha = wave * (1 - ramp(t, 4.65, 5.55));
    paint(img, 0, 713, 940 * wave, 146);
    for (let [u, v, w, k] of motes) {
      let a = t * 1.6 + u * tau,
        r = wave * (65 + 320 * v),
        h = rise * (1 - w * 0.27);
      let x = cos(a) * r * (1 - h),
        y = 713 + sin(a) * r * 0.13 - 743 * h + (k - 0.5) * 42;
      paint(img, x, y, 2 + 9 * k ** 4);
    }
  }
  if (t > 5.2) {
    let f = ramp(t, 5.2, 5.65) * (1 - ramp(t, 5.65, 6.55));
    ctx.globalAlpha = f;
    paint(img, 0, -25, 310);
    paint(img, 0, -25, 610, 9);
    paint(img, 0, -25, 7, 240);
    for (let [u, v, w] of motes.slice(0, 190)) {
      let r = ramp(t, 5.35, 6.6) * (60 + v * 167);
      paint(img, r * cos(u * tau), -25 + r * sin(u * tau), w * 11);
    }
  }
  ctx.restore();
}
replay.onclick = () => (active ? finishIntro() : beginIntro());
for (let el of [hand, upload, spread])
  el.addEventListener("click", finishIntro, true);
scene.addEventListener(
  "pointerdown",
  (e) => {
    if (active) {
      finishIntro();
      e.stopImmediatePropagation();
    }
  },
  true,
);
addEventListener(
  "keydown",
  (e) => {
    if (personal.open || e.target.matches("input,textarea")) return;
    if (e.key === "r" || e.key === "R") beginIntro();
    if (active && ["Escape", " "].includes(e.key)) {
      finishIntro();
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  },
  true,
);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("header button").forEach(
  (b, i) =>
    (b.onclick = () => {
      choose(i);
      if (!openTree && !focus && !reduced) beginIntro();
    }),
);
if (!reduced) beginIntro();

song.volume = 0.72;
let wantsMusic = true,
  attempt = 0;
function showMusic(state) {
  const playing = state === "playing",
    waiting = state === "blocked" || state === "error";
  music.classList.toggle("active", playing);
  music.classList.toggle("waiting", waiting);
  const name = playing
    ? "暂停音乐"
    : state === "error"
      ? "重试音乐"
      : waiting
        ? "有声重播"
        : "播放音乐";
  music.title = name + " · " + songName.textContent;
  music.setAttribute("aria-label", name);
  music.textContent = name;
}
async function playSong() {
  if (music.hidden || !song.getAttribute("src")) return;
  wantsMusic = true;
  const id = ++attempt;
  try {
    if (song.error) song.load();
    song.muted = false;
    await song.play();
    if (id === attempt) showMusic("playing");
  } catch (e) {
    if (id === attempt && wantsMusic)
      showMusic(e.name === "NotAllowedError" ? "blocked" : "error");
  }
}
function pauseSong() {
  wantsMusic = false;
  attempt++;
  song.pause();
  showMusic("paused");
}
music.onclick = () => {
  if (!song.paused) return pauseSong();
  if (wantsMusic && !song.error) {
    song.currentTime = 0;
    if (!reduced) beginIntro();
  }
  playSong();
};
song.onplaying = () => showMusic("playing");
song.onpause = () => showMusic(wantsMusic ? "blocked" : "paused");
function startSound() {
  if (music.hidden || !song.getAttribute("src")) return;
  song.preload = "auto";
  playSong();
  function unlock(e) {
    if (!wantsMusic || !song.paused || e.target.closest("#music")) return;
    playSong();
  }
  document.addEventListener("click", unlock, true);
  document.addEventListener("keydown", unlock, true);
  document.addEventListener(
    "WeixinJSBridgeReady",
    () => {
      if (wantsMusic && song.paused) playSong();
    },
    { once: true },
  );
}
replay.addEventListener("click", () => {
  if (active && wantsMusic && !music.hidden) {
    song.currentTime = 0;
    if (song.paused) playSong();
  }
});
files.onchange = async () => {
  upload.disabled = more.disabled = true;
  const batch = Array.from(files.files),
    limit = 16 - photos.length;
  let failed = 0;
  for (const file of batch.slice(0, limit)) {
    try {
      const image = await createImageBitmap(file);
      const scale = Math.min(1, 1440 / Math.max(image.width, image.height));
      const img = document.createElement("canvas");
      img.width = Math.max(1, Math.round(image.width * scale));
      img.height = Math.max(1, Math.round(image.height * scale));
      img.getContext("2d").drawImage(image, 0, 0, img.width, img.height);
      image.close();
      photos.push({ img });
    } catch {
      failed++;
    }
  }
  files.value = "";
  upload.disabled = more.disabled = false;
  if (personal.open) listPhotos();
  else if (photos.length) set(true);
  if (failed || batch.length > limit)
    hint.textContent = failed
      ? failed + " 张图片读取失败，请试试 JPG 或 PNG"
      : "最多可添加 16 张照片";
};

startSound();
requestAnimationFrame(draw);
