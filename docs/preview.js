const THEMES = [
  {
    name: "iOS 26 Liquid Glass", isLight: false,
    bg: ["#040817", "#0D1C45", "#22144C"], orbs: ["#0A84FF", "#BF5AF2", "#32ADE6"],
    accent: "#0A84FF", accentBright: "#64D2FF", accentSecondary: "#5E5CE6",
    glass: "rgba(22, 27, 44, 0.56)", elevated: "rgba(40, 48, 74, 0.68)",
    dock: "rgba(20, 24, 40, 0.66)", sliderTrack: "rgba(10, 12, 20, 0.46)",
    border: "rgba(255,255,255,0.22)", specular: "rgba(255,255,255,0.42)",
    text: "#FFFFFF", textSub: "rgba(235,235,245,0.72)",
    weather: "linear-gradient(155deg, rgba(25, 97, 208, 0.82), rgba(13, 43, 112, 0.80))",
    homeBar: "rgba(255,255,255,0.62)", divider: "rgba(255,255,255,0.28)"
  },
  {
    name: "iPhone 16 Pro Titanium", isLight: false,
    bg: ["#0A0908", "#1D1814", "#2F231B"], orbs: ["#CFAF92", "#8F6A4A", "#E8D6C3"],
    accent: "#D8B899", accentBright: "#F6E3CF", accentSecondary: "#9B7B5C",
    glass: "rgba(30, 27, 25, 0.60)", elevated: "rgba(49, 44, 40, 0.72)",
    dock: "rgba(26, 23, 21, 0.68)", sliderTrack: "rgba(14, 12, 10, 0.50)",
    border: "rgba(255,244,232,0.22)", specular: "rgba(255,245,235,0.38)",
    text: "#FFFFFF", textSub: "rgba(245,238,230,0.72)",
    weather: "linear-gradient(155deg, rgba(64, 88, 128, 0.80), rgba(32, 42, 64, 0.82))",
    homeBar: "rgba(255,245,235,0.58)", divider: "rgba(255,245,235,0.26)"
  },
  {
    name: "iPhone 16 Ultramarine", isLight: false,
    bg: ["#070B2A", "#152774", "#3D1862"], orbs: ["#3B82F6", "#FF375F", "#00C7BE"],
    accent: "#32ADE6", accentBright: "#8CE7FF", accentSecondary: "#FF375F",
    glass: "rgba(20, 26, 58, 0.54)", elevated: "rgba(38, 46, 92, 0.66)",
    dock: "rgba(18, 24, 54, 0.64)", sliderTrack: "rgba(10, 12, 28, 0.48)",
    border: "rgba(255,255,255,0.25)", specular: "rgba(255,255,255,0.46)",
    text: "#FFFFFF", textSub: "rgba(235,240,255,0.76)",
    weather: "linear-gradient(155deg, rgba(36, 114, 232, 0.82), rgba(44, 54, 152, 0.82))",
    homeBar: "rgba(255,255,255,0.65)", divider: "rgba(255,255,255,0.30)"
  },
  {
    name: "iOS 26 Daylight Glass", isLight: true,
    bg: ["#DAE9FF", "#EAF2FF", "#F5E8FF"], orbs: ["#60A5FA", "#A78BFA", "#38BDF8"],
    accent: "#007AFF", accentBright: "#32ADE6", accentSecondary: "#5856D6",
    glass: "rgba(255, 255, 255, 0.72)", elevated: "rgba(255, 255, 255, 0.86)",
    dock: "rgba(255, 255, 255, 0.78)", sliderTrack: "rgba(15, 23, 42, 0.20)",
    border: "rgba(255,255,255,0.92)", specular: "rgba(255,255,255,0.98)",
    text: "#0F172A", textSub: "rgba(15,23,42,0.66)",
    weather: "linear-gradient(155deg, rgba(46, 134, 244, 0.90), rgba(32, 92, 206, 0.88))",
    homeBar: "rgba(15,23,42,0.45)", divider: "rgba(15,23,42,0.24)"
  },
  {
    name: "CarPlay Ultra Night", isLight: false,
    bg: ["#000000", "#07080D", "#0F121C"], orbs: ["#0A84FF", "#30D158", "#64D2FF"],
    accent: "#0A84FF", accentBright: "#FFFFFF", accentSecondary: "#30D158",
    glass: "rgba(22, 24, 31, 0.78)", elevated: "rgba(34, 38, 48, 0.86)",
    dock: "rgba(18, 20, 27, 0.86)", sliderTrack: "rgba(0, 0, 0, 0.56)",
    border: "rgba(255,255,255,0.16)", specular: "rgba(255,255,255,0.28)",
    text: "#FFFFFF", textSub: "rgba(235,235,245,0.66)",
    weather: "linear-gradient(155deg, rgba(24, 52, 112, 0.86), rgba(12, 24, 56, 0.88))",
    homeBar: "rgba(255,255,255,0.52)", divider: "rgba(255,255,255,0.24)"
  }
];

const DIALS = [
  { key: "meridian", label: "Apple Meridian" },
  { key: "chrono", label: "Luxury Chrono" },
  { key: "minimal", label: "Solar Minimal" },
  { key: "sport_chrono", label: "Sport Chrono" },
  { key: "ultra_night", label: "Ultra Wayfinder" }
];

const CITIES = [
  { name: "Mumbai", temp: "29°", cond: "Partly Cloudy", hl: "H:33°  L:24° · Feels 31°" },
  { name: "Ahmedabad", temp: "31°", cond: "Clear Sky", hl: "H:35°  L:21° · Feels 32°" },
  { name: "New Delhi", temp: "24°", cond: "Mostly Clear", hl: "H:27°  L:13° · Feels 23°" },
  { name: "Pune", temp: "27°", cond: "Fair", hl: "H:31°  L:19° · Feels 27°" },
  { name: "Bengaluru", temp: "25°", cond: "Partly Cloudy", hl: "H:28°  L:18° · Feels 25°" }
];

const BADGES = ["SCORPIO-N"];
const TRACKS = [
  ["Blinding Lights", "The Weeknd · Apple Music"],
  ["Kesariya (Spatial Audio)", "Arijit Singh · Apple Music"],
  ["Starboy", "The Weeknd · Daft Punk"]
];

const SPORT_RED = "#E11D48";
const ULTRA_CRIMSON = "#FF3B30";
const ULTRA_CRIMSON_BRIGHT = "#FF6961";

const isEmbed = new URLSearchParams(window.location.search).get("embed") === "1";
if (isEmbed) document.body.classList.add("embed-mode");

let layoutMode = "iphone", heroMode = "clock", dialIdx = 0;
let themeIdx = 0, lastDarkThemeIdx = 0, badgeIdx = 0, trackIdx = 0, cityIdx = 0;
let usbConnected = false, isPlaying = true, islandTimer = null;
let brightnessFrac = 0.85, preDimBrightness = 0.85, volumeFrac = 0.68, ccOpen = false;
let oledOpen = false, oledElapsed = 0;
let currentScale = 1;

function updateResponsiveScale() {
  const viewport = document.getElementById("stageViewport");
  const bezel = document.getElementById("headUnitBezel");
  if (!viewport || !bezel) return;

  if (isEmbed) {
    const naturalW = 1024;
    const naturalH = 600;
    const availW = Math.max(240, window.innerWidth);
    const availH = Math.max(140, window.innerHeight);
    currentScale = Math.min(availW / naturalW, availH / naturalH);
    viewport.style.width = Math.round(naturalW * currentScale) + "px";
    viewport.style.height = Math.round(naturalH * currentScale) + "px";
    viewport.style.margin = "0 auto";
    bezel.style.transform = `scale(${currentScale})`;
  } else {
    const naturalW = 1060;
    const naturalH = 630;
    const availW = Math.max(280, window.innerWidth - 20);
    currentScale = Math.min(1, availW / naturalW);
    viewport.style.width = Math.round(naturalW * currentScale) + "px";
    viewport.style.height = Math.round(naturalH * currentScale) + "px";
    bezel.style.transform = `scale(${currentScale})`;
  }
}

function syncBrightnessUI(frac, announce) {
  brightnessFrac = Math.max(0.05, Math.min(1, frac));
  const pct = `${(brightnessFrac * 100).toFixed(1)}%`;
  ["brightnessFill", "ccBrightnessFill"].forEach(id => document.getElementById(id).style.height = pct);
  ["brightnessIcon", "ccBrightnessIcon"].forEach(id => document.getElementById(id).classList.toggle("light-icon", brightnessFrac < 0.22));
  document.getElementById("dimmer").style.opacity = ((1 - brightnessFrac) * 0.62).toFixed(2);
  document.getElementById("ccDimCircle").classList.toggle("active", brightnessFrac <= 0.24);
  if (announce) flashIsland("Display Brightness", `${Math.round(brightnessFrac * 100)}%`);
}

function syncVolumeUI(frac, announce) {
  volumeFrac = Math.max(0, Math.min(1, frac));
  const pct = `${(volumeFrac * 100).toFixed(1)}%`;
  ["volumeFill", "ccVolumeFill"].forEach(id => document.getElementById(id).style.height = pct);
  ["volumeIcon", "ccVolumeIcon"].forEach(id => document.getElementById(id).classList.toggle("light-icon", volumeFrac < 0.22));
  ["", "cc"].forEach(prefix => {
    const k = prefix ? prefix + "VolW" : "volW";
    document.getElementById(k + "1").style.opacity = volumeFrac > 0.03 ? "1" : "0.15";
    document.getElementById(k + "2").style.opacity = volumeFrac > 0.32 ? "1" : "0.15";
    document.getElementById(k + "3").style.opacity = volumeFrac > 0.66 ? "1" : "0.15";
  });
  if (announce) flashIsland("Car Volume", `${Math.round(volumeFrac * 100)}%`);
}

function wireIosSlider(elId, onChange) {
  const el = document.getElementById(elId);
  let active = false;
  function applyFromClientY(clientY) {
    const rect = el.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
    onChange(frac);
  }
  el.addEventListener("pointerdown", e => {
    e.stopPropagation();
    active = true; el.classList.add("dragging"); el.setPointerCapture(e.pointerId); applyFromClientY(e.clientY);
  });
  el.addEventListener("pointermove", e => { if (active) { e.stopPropagation(); applyFromClientY(e.clientY); } });
  const end = () => { active = false; el.classList.remove("dragging"); };
  el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
}

wireIosSlider("brightnessSlider", f => syncBrightnessUI(f, true));
wireIosSlider("ccBrightnessSlider", f => syncBrightnessUI(f, true));
wireIosSlider("volumeSlider", f => syncVolumeUI(f, true));
wireIosSlider("ccVolumeSlider", f => syncVolumeUI(f, true));

function openControlCenter() {
  if (oledOpen) closeOledNightClock();
  ccOpen = true;
  document.getElementById("ccOverlay").classList.add("open");
  document.getElementById("screen").classList.add("cc-open");
}
function closeControlCenter() {
  ccOpen = false;
  document.getElementById("ccOverlay").classList.remove("open");
  document.getElementById("screen").classList.remove("cc-open");
}
function toggleControlCenter() { if (ccOpen) closeControlCenter(); else openControlCenter(); }
function toggleDaylightFromCC() {
  if (THEMES[themeIdx].isLight) setTheme(lastDarkThemeIdx);
  else { lastDarkThemeIdx = themeIdx; setTheme(3); }
}
function toggleNightDim() {
  if (brightnessFrac > 0.24) { preDimBrightness = brightnessFrac; syncBrightnessUI(0.18, true); }
  else { syncBrightnessUI(Math.max(preDimBrightness, 0.72), true); }
}

function openOledNightClock() {
  if (ccOpen) closeControlCenter();
  oledOpen = true;
  oledElapsed = 0;
  document.getElementById("oledOverlay").classList.add("open");
  document.getElementById("oledWakeHint").classList.remove("dimmed");
  resizeCanvases();
}
function closeOledNightClock() {
  if (!oledOpen) return;
  oledOpen = false;
  document.getElementById("oledOverlay").classList.remove("open");
  flashIsland("OLED Night Clock", "Woke up · Brightness restored");
}

(function wireSwipeGestures() {
  const screenEl = document.getElementById("screen");
  const ccEl = document.getElementById("ccOverlay");
  let downX = 0, downY = 0, trackingDown = false;
  let ccDownX = 0, ccDownY = 0, trackingUp = false;

  screenEl.addEventListener("pointerdown", e => {
    if (ccOpen || oledOpen || e.target.closest(".ios-slider")) return;
    const rect = screenEl.getBoundingClientRect();
    if (e.clientY - rect.top <= rect.height * 0.28) {
      trackingDown = true; downX = e.clientX; downY = e.clientY;
    }
  });
  screenEl.addEventListener("pointermove", e => {
    if (!trackingDown || ccOpen || oledOpen) return;
    const dx = e.clientX - downX, dy = e.clientY - downY;
    const threshold = Math.max(16, 36 * currentScale);
    if (dy >= threshold && dy > Math.abs(dx) * 1.25) { trackingDown = false; openControlCenter(); }
  });
  const endDown = () => { trackingDown = false; };
  screenEl.addEventListener("pointerup", endDown); screenEl.addEventListener("pointercancel", endDown);

  ccEl.addEventListener("pointerdown", e => {
    if (!ccOpen || e.target.closest(".ios-slider")) return;
    trackingUp = true; ccDownX = e.clientX; ccDownY = e.clientY;
  });
  ccEl.addEventListener("pointermove", e => {
    if (!trackingUp || !ccOpen) return;
    const dx = e.clientX - ccDownX, dy = e.clientY - ccDownY;
    const threshold = Math.max(16, 38 * currentScale);
    if (dy <= -threshold && Math.abs(dy) > Math.abs(dx) * 1.25) { trackingUp = false; closeControlCenter(); }
  });
  const endUp = () => { trackingUp = false; };
  ccEl.addEventListener("pointerup", endUp); ccEl.addEventListener("pointercancel", endUp);
})();

function setHeroMode(mode) {
  heroMode = mode;
  const clkBtn = document.getElementById("btnClockHero");
  const gpsBtn = document.getElementById("btnGpsHero");
  if (clkBtn) clkBtn.classList.toggle("active", mode === "clock");
  if (gpsBtn) gpsBtn.classList.toggle("active", mode === "gps");
  flashIsland("Center Hero", mode === "clock" ? `Analog · ${DIALS[dialIdx].label}` : "GPS Speedometer");
}

function cycleAnalogDial() {
  if (heroMode !== "clock") setHeroMode("clock");
  dialIdx = (dialIdx + 1) % DIALS.length;
  const dialBtn = document.getElementById("btnCycleDial");
  if (dialBtn) dialBtn.textContent = `Dial: ${DIALS[dialIdx].label}`;
  flashIsland("Analog Watch Dial", DIALS[dialIdx].label);
}

function onHeroTap() {
  if (heroMode === "clock") cycleAnalogDial();
  else flashIsland("GPS Cluster", "Demo Cruise Active");
}

function nextCity() {
  cityIdx = (cityIdx + 1) % CITIES.length;
  const c = CITIES[cityIdx];
  document.getElementById("wCity").textContent = c.name;
  document.getElementById("wTemp").textContent = c.temp;
  document.getElementById("wCond").textContent = c.cond;
  document.getElementById("wHL").textContent = c.hl;
  document.getElementById("topCityChip").textContent = `${c.name} · ${c.temp}`;
  document.getElementById("ccCityLbl").textContent = c.name;
  flashIsland("Weather City (No GPS)", `${c.name} · ${c.temp} ${c.cond}`);
}

function setLayout(mode) {
  layoutMode = mode;
  document.getElementById("screen").classList.toggle("ipad-mode", mode === "ipad");
  setTimeout(resizeCanvases, 30);
  flashIsland("Display Style", mode === "ipad" ? "iPadOS 26 Floating Dock" : "iPhone 26 Full View");
}
function toggleLayout() { setLayout(layoutMode === "iphone" ? "ipad" : "iphone"); }

function applyThemeVars() {
  const t = THEMES[themeIdx], r = document.documentElement.style;
  r.setProperty("--bg-1", t.bg[0]); r.setProperty("--bg-2", t.bg[1]); r.setProperty("--bg-3", t.bg[2]);
  r.setProperty("--glass-bg", t.glass); r.setProperty("--glass-elevated", t.elevated);
  r.setProperty("--dock-bg", t.dock); r.setProperty("--slider-track", t.sliderTrack);
  r.setProperty("--glass-border", t.border); r.setProperty("--glass-specular", t.specular);
  r.setProperty("--accent", t.accent); r.setProperty("--accent-bright", t.accentBright);
  r.setProperty("--accent-secondary", t.accentSecondary); r.setProperty("--text-primary", t.text);
  r.setProperty("--text-secondary", t.textSub); r.setProperty("--weather-grad", t.weather);
  r.setProperty("--home-bar", t.homeBar); r.setProperty("--divider", t.divider);
  document.getElementById("screen").classList.toggle("light-mode", t.isLight);
  document.getElementById("ccDaylightCircle").className = "cc-big-circle " + (t.isLight ? "amber" : "indigo");
  document.getElementById("ccDaylightLbl").textContent = t.isLight ? "Dark Mode" : "Daylight";
}

function setTheme(idx) {
  themeIdx = idx;
  if (!THEMES[idx].isLight) lastDarkThemeIdx = idx;
  applyThemeVars();
  document.querySelectorAll(".toolbar-controls .theme-btn")
    .forEach((b, i) => b.classList.toggle("active", i === idx));
  flashIsland("Theme", THEMES[idx].name);
}
function nextTheme() { setTheme((themeIdx + 1) % THEMES.length); }

function toggleUsb() {
  usbConnected = !usbConnected;
  const btn = document.getElementById("btnUsb"), card = document.getElementById("carplayCard");
  const status = document.getElementById("cpStatus"), desc = document.getElementById("cpDesc");
  const cpBtn = document.getElementById("cpBtn"), dot = document.getElementById("dockCpDot");
  if (btn) {
    btn.classList.toggle("active", usbConnected);
    btn.textContent = usbConnected ? "Unplug iPhone" : "Plug iPhone USB";
  }
  card.classList.toggle("highlighted", usbConnected);
  dot.className = usbConnected ? "dock-dot connected" : "dock-dot ready";
  if (usbConnected) {
    status.textContent = "iPhone Connected · USB Ready";
    desc.textContent = "Apple iPhone detected on USB (0x05AC). Tap to enter CarPlay immediately.";
    cpBtn.textContent = "Enter CarPlay Now"; cpBtn.className = "ios-btn connected";
  } else {
    status.textContent = "CarPlay ScorpioN · Ready";
    desc.textContent = "Plug in iPhone via USB for auto-launch or tap below.";
    cpBtn.textContent = "Open CarPlay"; cpBtn.className = "ios-btn primary";
  }
  restoreIsland();
}

function togglePlay() {
  isPlaying = !isPlaying;
  const svgMarkup = isPlaying
    ? '<rect x="6" y="5" width="4.4" height="14" rx="2"/><rect x="13.6" y="5" width="4.4" height="14" rx="2"/>'
    : '<polygon points="7,5 20,12 7,19"/>';
  document.getElementById("playSvg").innerHTML = svgMarkup;
  document.getElementById("ccPlaySvg").innerHTML = svgMarkup;
}
function nextTrack() { trackIdx = (trackIdx + 1) % TRACKS.length; syncTrack(); }
function prevTrack() { trackIdx = (trackIdx + TRACKS.length - 1) % TRACKS.length; syncTrack(); }
function syncTrack() {
  document.getElementById("trackTitle").textContent = TRACKS[trackIdx][0];
  document.getElementById("trackArtist").textContent = TRACKS[trackIdx][1];
  document.getElementById("ccTrackTitle").textContent = TRACKS[trackIdx][0];
  document.getElementById("ccTrackArtist").textContent = TRACKS[trackIdx][1];
  restoreIsland();
}
function flashIsland(title, detail) {
  document.getElementById("islandDot").textContent = "●";
  document.getElementById("islandPrimary").textContent = detail;
  document.getElementById("islandSecondary").textContent = `${title} · ${BADGES[badgeIdx]}`;
  clearTimeout(islandTimer);
  islandTimer = setTimeout(restoreIsland, 2200);
}
function restoreIsland() {
  const dot = document.getElementById("islandDot"), primary = document.getElementById("islandPrimary");
  const secondary = document.getElementById("islandSecondary");
  if (usbConnected) {
    dot.textContent = "▶"; dot.style.background = "linear-gradient(135deg,#30D158,#00C7BE)";
    primary.textContent = "iPhone Connected · CarPlay"; secondary.textContent = "Tap Dynamic Island to launch";
  } else {
    const t = THEMES[themeIdx];
    dot.textContent = "♫"; dot.style.background = `linear-gradient(135deg,${t.accent},${t.accentSecondary})`;
    primary.textContent = TRACKS[trackIdx][0]; secondary.textContent = `${BADGES[badgeIdx]} · CarPlay Ready`;
  }
}

function updateClock() {
  const now = new Date();
  document.getElementById("clockTime").textContent = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
  document.getElementById("clockDate").textContent = now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}
updateClock();
setInterval(updateClock, 15000);

const bgCanvas = document.getElementById("backdrop"), bgCtx = bgCanvas.getContext("2d");
const clCanvas = document.getElementById("cluster"), clCtx = clCanvas.getContext("2d");
const eqCanvas = document.getElementById("equalizer"), eqCtx = eqCanvas.getContext("2d");
const oledCanvas = document.getElementById("oledClockCanvas"), oledCtx = oledCanvas.getContext("2d");

function resizeCanvases() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  [bgCanvas, clCanvas, eqCanvas, oledCanvas].forEach(c => {
    if (!c) return;
    const w = c.clientWidth || 1;
    const h = c.clientHeight || 1;
    c.width = Math.max(1, Math.floor(w * dpr));
    c.height = Math.max(1, Math.floor(h * dpr));
    c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
  });
}

function handleViewportResize() {
  updateResponsiveScale();
  resizeCanvases();
}

window.addEventListener("resize", handleViewportResize);
window.addEventListener("orientationchange", () => setTimeout(handleViewportResize, 80));
handleViewportResize();

const blocks = Array.from({ length: 14 }, (_, i) => ({
  x: ((i * 21 + 9) % 100) / 100, y: ((i * 27 + 13) % 90) / 100,
  w: 62 + (i % 5) * 22, h: 40 + (i % 4) * 16, r: 15 + (i % 3) * 5,
  vx: (0.009 + (i % 4) * 0.0036) * (0.5 + (i % 5) * 0.12) * (i % 2 === 0 ? 1 : -1),
  vy: (0.003 + (i % 3) * 0.0018) * (i % 3 === 0 ? -1 : 1),
  ang: ((i % 7) - 3) * 4.5, vang: ((i % 5) - 2) * 1.4,
  depth: 0.48 + (i % 5) * 0.13, phase: i * 0.85
}));

let time = 0, speed = 0, lastTs = performance.now();
function drawRoundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

function animate(ts) {
  const dt = Math.min((ts - lastTs) / 1000, 0.05); lastTs = ts; time += dt;
  speed += ((heroMode === "gps" ? 68 + 48 * Math.sin(time * 0.82) : 0) - speed) * Math.min(dt * 6, 1);

  if (oledOpen) {
    oledElapsed += dt;
    const angle = (oledElapsed / 90) * Math.PI * 2;
    const dx = Math.sin(angle) * 22;
    const dy = Math.sin(angle * 2) * 11;
    oledCanvas.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    if (oledElapsed > 3.5) {
      document.getElementById("oledWakeHint").classList.add("dimmed");
    }
    drawLuxuryAnalogClock(oledCtx, oledCanvas.clientWidth, oledCanvas.clientHeight, true);
  } else {
    drawBackdrop(dt);
    if (heroMode === "clock") drawLuxuryAnalogClock(clCtx, clCanvas.clientWidth, clCanvas.clientHeight, false);
    else drawSpeedCluster();
    drawEqualizer();
  }
  requestAnimationFrame(animate);
}

function drawBackdrop(dt) {
  const t = THEMES[themeIdx], w = bgCanvas.clientWidth, h = bgCanvas.clientHeight;
  const grad = bgCtx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, t.bg[0]); grad.addColorStop(0.52, t.bg[1]); grad.addColorStop(1, t.bg[2]);
  bgCtx.fillStyle = grad; bgCtx.fillRect(0, 0, w, h);

  [
    [w * (0.24 + 0.12 * Math.sin(time * 0.28)), h * (0.30 + 0.10 * Math.cos(time * 0.22)), w * 0.44, t.orbs[0]],
    [w * (0.78 + 0.11 * Math.cos(time * 0.24)), h * (0.68 + 0.12 * Math.sin(time * 0.20)), w * 0.42, t.orbs[1]],
    [w * (0.52 + 0.14 * Math.sin(time * 0.18 + 2)), h * (0.18 + 0.10 * Math.cos(time * 0.26)), w * 0.34, t.orbs[2]]
  ].forEach(([cx, cy, rad, col]) => {
    const g = bgCtx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    g.addColorStop(0, col + (t.isLight ? "55" : "66")); g.addColorStop(0.5, col + "20"); g.addColorStop(1, col + "00");
    bgCtx.fillStyle = g; bgCtx.beginPath(); bgCtx.arc(cx, cy, rad, 0, Math.PI * 2); bgCtx.fill();
  });

  const ribGrad = bgCtx.createLinearGradient(0, 0, w, 0);
  ribGrad.addColorStop(0, "transparent"); ribGrad.addColorStop(0.25, t.orbs[0] + "66");
  ribGrad.addColorStop(0.52, t.accentBright + "80"); ribGrad.addColorStop(0.80, t.orbs[1] + "66"); ribGrad.addColorStop(1, "transparent");
  bgCtx.strokeStyle = ribGrad; bgCtx.lineCap = "round";

  for (let r = 0; r < 5; r++) {
    const baseY = h * (0.20 + r * 0.16); bgCtx.lineWidth = 2.0 + (r % 2) * 0.9; bgCtx.beginPath();
    for (let s = 0; s <= 32; s++) {
      const f = s / 32, x = f * w;
      const y = baseY + Math.sin(f * Math.PI * 2.2 + time * (0.42 + r * 0.08) + r) * (24 + r * 6) + Math.cos(f * Math.PI * 1.1 - time * 0.25) * 14;
      if (s === 0) bgCtx.moveTo(x, y); else bgCtx.lineTo(x, y);
    }
    bgCtx.stroke();
  }

  blocks.forEach(b => {
    b.x += b.vx * dt; b.y += b.vy * dt; b.ang += b.vang * dt;
    if (b.x > 1.16) b.x = -0.16; if (b.x < -0.16) b.x = 1.16;
    if (b.y > 1.14) b.y = -0.14; if (b.y < -0.14) b.y = 1.14;
    const bw = b.w * b.depth, bh = b.h * b.depth, br = Math.min(b.r * b.depth, Math.min(bw, bh) * 0.45);
    const pulse = 0.74 + 0.26 * Math.sin(time * 1.1 + b.phase);
    bgCtx.save(); bgCtx.translate(b.x * w, b.y * h); bgCtx.rotate((b.ang * Math.PI) / 180);
    drawRoundRect(bgCtx, -bw / 2, -bh / 2, bw, bh, br);
    bgCtx.fillStyle = `rgba(255,255,255,${(t.isLight ? 0.34 : 0.11) * b.depth * pulse})`; bgCtx.fill();
    bgCtx.strokeStyle = `rgba(255,255,255,${(t.isLight ? 0.65 : 0.26) * b.depth * pulse})`; bgCtx.lineWidth = 1.1; bgCtx.stroke();
    bgCtx.restore();
  });
}

function drawDateWindow(ctx, cx, cy, dialR, t, now, accentCol, forceDark) {
  const darkPlate = forceDark || !t.isLight;
  const bw = dialR * 0.34, bh = dialR * 0.21;
  drawRoundRect(ctx, cx - bw / 2, cy - bh / 2, bw, bh, 7);
  ctx.fillStyle = darkPlate ? "rgba(14,18,28,0.72)" : "rgba(255,255,255,0.9)";
  ctx.fill();
  ctx.strokeStyle = forceDark ? "rgba(255,255,255,0.28)" : t.border; ctx.lineWidth = 1; ctx.stroke();
  const wk = now.toLocaleDateString("en-IN", { weekday: "short" }).toUpperCase();
  const day = now.getDate().toString();
  ctx.textAlign = "center";
  ctx.font = `700 ${Math.max(8.5, dialR * 0.088)}px -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.fillStyle = accentCol || "#FF9F0A";
  ctx.fillText(wk, cx - bw * 0.18, cy + 3.2);
  ctx.font = `700 ${Math.max(9.5, dialR * 0.105)}px -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.fillStyle = darkPlate ? "#FFFFFF" : t.text;
  ctx.fillText(day, cx + bw * 0.25, cy + 3.6);
}

function drawSubDial(ctx, sx, sy, sr, t, now, accentOverride, forceDark) {
  const darkPlate = forceDark || !t.isLight;
  ctx.fillStyle = darkPlate ? "rgba(0,0,0,0.46)" : "rgba(15,23,42,0.14)";
  ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = t.specular; ctx.lineWidth = 0.8; ctx.stroke();

  const sec = now.getSeconds() + now.getMilliseconds() / 1000;
  ctx.lineCap = "round"; ctx.lineWidth = 1.8;
  ctx.strokeStyle = accentOverride || (usbConnected ? "#30D158" : t.accentBright);
  ctx.beginPath(); ctx.arc(sx, sy, sr * 0.78, -Math.PI / 2, -Math.PI / 2 + (sec / 60) * Math.PI * 2); ctx.stroke();

  ctx.textAlign = "center";
  ctx.font = `700 ${Math.max(8, sr * 0.5)}px -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.fillStyle = darkPlate ? "#FFFFFF" : t.text;
  ctx.fillText(now.getHours() < 12 ? "AM" : "PM", sx, sy + sr * 0.18);
}

function draw24hSubDial(ctx, sx, sy, sr, t, now, forceDark) {
  const darkPlate = forceDark || !t.isLight;
  ctx.fillStyle = darkPlate ? "rgba(0,0,0,0.46)" : "rgba(15,23,42,0.12)";
  ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = t.specular; ctx.lineWidth = 0.8; ctx.stroke();
  const h24 = now.getHours() + now.getMinutes() / 60;
  const a = (h24 * 15 - 90) * Math.PI / 180;
  ctx.lineCap = "round"; ctx.lineWidth = 1.6; ctx.strokeStyle = t.accentBright;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a) * sr * 0.68, sy + Math.sin(a) * sr * 0.68); ctx.stroke();
  ctx.fillStyle = t.accentBright; ctx.beginPath(); ctx.arc(sx, sy, 2, 0, Math.PI * 2); ctx.fill();
  ctx.textAlign = "center"; ctx.font = `700 ${Math.max(7.5, sr * 0.38)}px -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.fillStyle = darkPlate ? "rgba(235,240,255,0.7)" : t.textSub; ctx.fillText("24H", sx, sy + sr * 0.56);
}

function drawSculptedHand(ctx, cx, cy, deg, len, tail, baseW, tipW, outerCol, lumeCol, shadowCol) {
  function traceHand() {
    ctx.beginPath();
    ctx.moveTo(-baseW * 0.72, tail);
    ctx.lineTo(-baseW, -len * 0.16);
    ctx.lineTo(-tipW, -len);
    ctx.lineTo(0, -len - tipW * 1.6);
    ctx.lineTo(tipW, -len);
    ctx.lineTo(baseW, -len * 0.16);
    ctx.lineTo(baseW * 0.72, tail);
    ctx.closePath();
  }
  ctx.save();
  ctx.translate(cx, cy + 3);
  ctx.rotate(deg * Math.PI / 180);
  traceHand(); ctx.fillStyle = shadowCol; ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(deg * Math.PI / 180);
  traceHand(); ctx.fillStyle = outerCol; ctx.fill();
  ctx.lineCap = "round"; ctx.lineWidth = Math.max(1.2, baseW * 0.54);
  ctx.strokeStyle = lumeCol;
  ctx.beginPath(); ctx.moveTo(0, -len * 0.24); ctx.lineTo(0, -len * 0.84); ctx.stroke();
  ctx.restore();
}

function drawLuxuryAnalogClock(ctx, w, h, ambientOled) {
  const t = ambientOled && THEMES[themeIdx].isLight ? THEMES[4] : THEMES[themeIdx];
  ctx.clearRect(0, 0, w, h);
  const now = new Date();
  const cx = w * 0.5, cy = ambientOled ? h * 0.48 : h * 0.455;
  const dialR = Math.min(w * 0.435, h * (ambientOled ? 0.435 : 0.395));
  const innerR = dialR * 0.942;
  const dial = DIALS[dialIdx];
  const isUltraNight = dial.key === "ultra_night";
  const isSport = dial.key === "sport_chrono";
  const darkPlate = ambientOled || isUltraNight || isSport || !t.isLight;

  if (!ambientOled) {
    const breath = 0.82 + 0.18 * Math.sin(time * 1.25);
    const aura = ctx.createRadialGradient(cx, cy, dialR * 0.55, cx, cy, dialR * 1.32);
    const auraCol = isUltraNight ? ULTRA_CRIMSON : isSport ? SPORT_RED : usbConnected ? "#30D158" : t.accent;
    aura.addColorStop(0, auraCol + (t.isLight ? "2C" : "4C"));
    aura.addColorStop(0.65, t.accentSecondary + "1C");
    aura.addColorStop(1, "transparent");
    ctx.save(); ctx.globalAlpha = breath;
    ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(cx, cy, dialR * 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    ctx.fillStyle = t.isLight ? "rgba(15,23,42,0.18)" : "rgba(0,0,0,0.58)";
    ctx.beginPath(); ctx.arc(cx, cy + 5, dialR * 1.01, 0, Math.PI * 2); ctx.fill();
  }

  const bezelG = ctx.createLinearGradient(cx - dialR, cy - dialR, cx + dialR, cy + dialR);
  if (isUltraNight) {
    bezelG.addColorStop(0, "#381214"); bezelG.addColorStop(0.5, "#190708"); bezelG.addColorStop(1, "#3A1012");
  } else if (isSport) {
    bezelG.addColorStop(0, "#646978"); bezelG.addColorStop(0.42, "#242730"); bezelG.addColorStop(1, "#4D5160");
  } else if (!darkPlate) {
    bezelG.addColorStop(0, "#FFFFFF"); bezelG.addColorStop(0.38, "#D4E0F2");
    bezelG.addColorStop(0.68, "#FFFFFF"); bezelG.addColorStop(1, "#A5B6D0");
  } else {
    bezelG.addColorStop(0, ambientOled ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.72)");
    bezelG.addColorStop(0.32, ambientOled ? "rgba(90,100,120,0.24)" : t.accentBright + "76");
    bezelG.addColorStop(0.70, "rgba(255,255,255,0.12)");
    bezelG.addColorStop(1, ambientOled ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.48)");
  }
  ctx.fillStyle = bezelG; ctx.beginPath(); ctx.arc(cx, cy, dialR, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = !darkPlate ? "rgba(15,23,42,0.16)" : "rgba(0,0,0,0.85)";
  ctx.beginPath(); ctx.arc(cx, cy, innerR + 1.4, 0, Math.PI * 2); ctx.fill();

  const dialG = ctx.createRadialGradient(cx - dialR * 0.16, cy - dialR * 0.22, 0, cx, cy, dialR * 1.12);
  if (ambientOled || isUltraNight) {
    dialG.addColorStop(0, "#0A0A0D"); dialG.addColorStop(0.7, "#030305"); dialG.addColorStop(1, "#000000");
  } else if (isSport) {
    dialG.addColorStop(0, "#1E222B"); dialG.addColorStop(0.65, "#101218"); dialG.addColorStop(1, "#06070A");
  } else if (!darkPlate) {
    dialG.addColorStop(0, "#FAFCFF"); dialG.addColorStop(0.62, "#E9F0FA"); dialG.addColorStop(1, "#D5E1F2");
  } else {
    dialG.addColorStop(0, dial.key === "minimal" ? t.bg[1] : "#1A2540");
    dialG.addColorStop(0.62, "#0B1121"); dialG.addColorStop(1, "#04060D");
  }
  ctx.fillStyle = dialG; ctx.beginPath(); ctx.arc(cx, cy, innerR, 0, Math.PI * 2); ctx.fill();

  const vig = ctx.createRadialGradient(cx, cy, innerR * 0.78, cx, cy, innerR);
  vig.addColorStop(0, "transparent");
  vig.addColorStop(1, !darkPlate ? "rgba(15,23,42,0.14)" : "rgba(0,0,0,0.52)");
  ctx.fillStyle = vig; ctx.beginPath(); ctx.arc(cx, cy, innerR, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = isUltraNight ? "rgba(255,59,48,0.28)" : !darkPlate ? "rgba(15,23,42,0.15)" : "rgba(255,255,255,0.14)";
  ctx.lineWidth = 0.85; ctx.beginPath(); ctx.arc(cx, cy, innerR * 0.82, 0, Math.PI * 2); ctx.stroke();

  ctx.lineCap = "round";
  if (dial.key === "meridian") {
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 - 90) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
      const isH = i % 5 === 0, isC = i % 15 === 0;
      if (isH) {
        const rO = innerR * 0.935, rI = innerR * (isC ? 0.775 : 0.815);
        ctx.lineWidth = isC ? 4.4 : 3.0;
        ctx.strokeStyle = !darkPlate ? "#1E293B" : "rgba(240,245,255,0.92)";
        ctx.beginPath(); ctx.moveTo(cx + ca * rI, cy + sa * rI); ctx.lineTo(cx + ca * rO, cy + sa * rO); ctx.stroke();
        if (isC) {
          ctx.lineWidth = 1.6; ctx.strokeStyle = !darkPlate ? t.accent : t.accentBright;
          ctx.beginPath(); ctx.moveTo(cx + ca * (rI + 2.5), cy + sa * (rI + 2.5)); ctx.lineTo(cx + ca * (rO - 2.5), cy + sa * (rO - 2.5)); ctx.stroke();
        }
      } else {
        ctx.lineWidth = 0.95; ctx.strokeStyle = !darkPlate ? "rgba(15,23,42,0.28)" : "rgba(255,255,255,0.34)";
        ctx.beginPath(); ctx.moveTo(cx + ca * innerR * 0.885, cy + sa * innerR * 0.885); ctx.lineTo(cx + ca * innerR * 0.935, cy + sa * innerR * 0.935); ctx.stroke();
      }
    }
    ctx.textAlign = "center"; ctx.fillStyle = darkPlate ? "#FFFFFF" : t.text;
    ctx.font = `700 ${Math.round(innerR * 0.185)}px -apple-system, BlinkMacSystemFont, sans-serif`;
    const numR = innerR * 0.635;
    ctx.fillText("12", cx, cy - numR + 7); ctx.fillText("9", cx - numR, cy + 7); ctx.fillText("6", cx, cy + numR + 7);
    ctx.font = "700 9px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = darkPlate ? "rgba(255,255,255,0.72)" : t.textSub; ctx.fillText(BADGES[badgeIdx], cx, cy - innerR * 0.31);
    drawDateWindow(ctx, cx + innerR * 0.455, cy, innerR, t, now, "#FF9F0A", darkPlate);
    drawSubDial(ctx, cx, cy + innerR * 0.315, innerR * 0.155, t, now, null, darkPlate);
  } else if (dial.key === "chrono") {
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 - 90) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), is5 = i % 5 === 0;
      ctx.lineWidth = is5 ? 2.2 : 0.9;
      ctx.strokeStyle = i === 0 ? "#FF9F0A" : is5 ? (darkPlate ? "#FFFFFF" : t.text) : (darkPlate ? "rgba(255,255,255,0.38)" : t.textSub);
      ctx.beginPath(); ctx.moveTo(cx + ca * innerR * (is5 ? 0.84 : 0.895), cy + sa * innerR * (is5 ? 0.84 : 0.895));
      ctx.lineTo(cx + ca * innerR * 0.94, cy + sa * innerR * 0.94); ctx.stroke();
    }
    ctx.textAlign = "center"; ctx.font = `700 ${Math.round(innerR * 0.105)}px -apple-system, BlinkMacSystemFont, sans-serif`;
    for (let m = 5; m <= 60; m += 5) {
      const a = (m * 6 - 90) * Math.PI / 180;
      ctx.fillStyle = m === 60 ? "#FF9F0A" : (darkPlate ? "rgba(235,240,255,0.72)" : t.textSub);
      ctx.fillText(m.toString().padStart(2, "0"), cx + Math.cos(a) * innerR * 0.725, cy + Math.sin(a) * innerR * 0.725 + 4);
    }
    ctx.font = "700 9px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = darkPlate ? "#FFFFFF" : t.text; ctx.fillText(BADGES[badgeIdx], cx, cy - innerR * 0.36);
    draw24hSubDial(ctx, cx - innerR * 0.37, cy, innerR * 0.185, t, now, darkPlate);
    drawDateWindow(ctx, cx + innerR * 0.38, cy, innerR, t, now, "#FF9F0A", darkPlate);
    drawSubDial(ctx, cx, cy + innerR * 0.38, innerR * 0.185, t, now, null, darkPlate);
  } else if (dial.key === "minimal") {
    ctx.lineWidth = 2; ctx.strokeStyle = (usbConnected ? "#30D158" : t.accentBright) + "82";
    ctx.beginPath(); ctx.arc(cx, cy, innerR * 0.90, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), isC = i % 3 === 0;
      ctx.lineWidth = isC ? 3.6 : 2.0; ctx.strokeStyle = isC ? (darkPlate ? "#FFFFFF" : t.text) : (darkPlate ? "rgba(255,255,255,0.62)" : t.textSub);
      ctx.beginPath(); ctx.moveTo(cx + ca * innerR * (isC ? 0.70 : 0.76), cy + sa * innerR * (isC ? 0.70 : 0.76));
      ctx.lineTo(cx + ca * innerR * 0.855, cy + sa * innerR * 0.855); ctx.stroke();
    }
    ctx.textAlign = "center"; ctx.font = "700 9.5px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = darkPlate ? "rgba(235,240,255,0.72)" : t.textSub; ctx.fillText(BADGES[badgeIdx], cx, cy - innerR * 0.32);
    ctx.font = "700 10.5px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#FF9F0A";
    ctx.fillText(now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }).toUpperCase(), cx, cy + innerR * 0.42);
  } else if (isSport) {
    ctx.lineWidth = 2.6; ctx.strokeStyle = SPORT_RED;
    ctx.beginPath(); ctx.arc(cx, cy, innerR * 0.945, -Math.PI / 2, 0); ctx.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i * 6 - 90) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
      const isH = i % 5 === 0, isC = i % 15 === 0;
      const rO = innerR * 0.92, rI = innerR * (isC ? 0.77 : isH ? 0.81 : 0.875);
      ctx.lineWidth = isC ? 3.6 : isH ? 2.4 : 1.0;
      ctx.strokeStyle = i === 0 ? SPORT_RED : (i <= 15 && isH) ? "#FCA5A5" : isH ? "#FFFFFF" : "rgba(226,232,240,0.45)";
      ctx.beginPath(); ctx.moveTo(cx + ca * rI, cy + sa * rI); ctx.lineTo(cx + ca * rO, cy + sa * rO); ctx.stroke();
    }

    const triY = cy - innerR * 0.88;
    ctx.fillStyle = SPORT_RED;
    ctx.beginPath(); ctx.moveTo(cx, triY + 9); ctx.lineTo(cx - 5.5, triY); ctx.lineTo(cx + 5.5, triY); ctx.closePath(); ctx.fill();

    ctx.textAlign = "center";
    ctx.font = `700 ${Math.round(innerR * 0.145)}px -apple-system, BlinkMacSystemFont, sans-serif`;
    const numR = innerR * 0.65;
    ctx.fillStyle = SPORT_RED; ctx.fillText("60", cx, cy - numR + 5);
    ctx.fillStyle = "#FFFFFF"; ctx.fillText("30", cx, cy + numR + 5); ctx.fillText("45", cx - numR, cy + 5);

    ctx.font = "700 9px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "#FFFFFF"; ctx.fillText(BADGES[badgeIdx], cx, cy - innerR * 0.34);
    ctx.font = "700 7.5px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = SPORT_RED; ctx.fillText("SPORT CHRONO", cx, cy - innerR * 0.22);

    drawDateWindow(ctx, cx + innerR * 0.44, cy, innerR, t, now, SPORT_RED, true);
    drawSubDial(ctx, cx, cy + innerR * 0.33, innerR * 0.155, t, now, SPORT_RED, true);
  } else {
    ctx.lineWidth = 1.2; ctx.strokeStyle = "rgba(255,59,48,0.46)";
    ctx.beginPath(); ctx.arc(cx, cy, innerR * 0.94, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, innerR * 0.77, 0, Math.PI * 2); ctx.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i * 6 - 90) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), isH = i % 5 === 0;
      ctx.lineWidth = isH ? 2.5 : 1.0;
      ctx.strokeStyle = isH ? ULTRA_CRIMSON : "rgba(255,59,48,0.42)";
      ctx.beginPath(); ctx.moveTo(cx + ca * innerR * (isH ? 0.84 : 0.89), cy + sa * innerR * (isH ? 0.84 : 0.89));
      ctx.lineTo(cx + ca * innerR * 0.93, cy + sa * innerR * 0.93); ctx.stroke();
    }

    ctx.textAlign = "center";
    ctx.font = `700 ${Math.round(innerR * 0.135)}px -apple-system, BlinkMacSystemFont, sans-serif`;
    const compR = innerR * 0.655;
    ctx.fillStyle = ULTRA_CRIMSON_BRIGHT; ctx.fillText("N", cx, cy - compR + 5);
    ctx.fillStyle = ULTRA_CRIMSON;
    ctx.fillText("S", cx, cy + compR + 5); ctx.fillText("W", cx - compR, cy + 5); ctx.fillText("E", cx + compR, cy + 5);

    ctx.font = "700 9px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = ULTRA_CRIMSON_BRIGHT; ctx.fillText(BADGES[badgeIdx], cx, cy - innerR * 0.32);
    ctx.font = "700 7.5px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = "rgba(255,69,58,0.72)"; ctx.fillText("WAYFINDER NIGHT", cx, cy - innerR * 0.21);
    ctx.font = "700 9.8px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillStyle = ULTRA_CRIMSON_BRIGHT;
    ctx.fillText(now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }).toUpperCase(), cx, cy + innerR * 0.36);
  }

  const sec = now.getSeconds() + now.getMilliseconds() / 1000;
  const minV = now.getMinutes() + sec / 60;
  const hrV = (now.getHours() % 12) + minV / 60;
  const outerCol = isUltraNight ? ULTRA_CRIMSON : !darkPlate ? "#0F172A" : "#F4F7FF";
  const lumeCol = isUltraNight ? ULTRA_CRIMSON_BRIGHT : isSport ? "#FFFFFF" : !darkPlate ? "rgba(255,255,255,0.88)" : t.accentBright;
  const shadowCol = !darkPlate ? "rgba(15,23,42,0.18)" : "rgba(0,0,0,0.48)";
  const secCol = isUltraNight ? ULTRA_CRIMSON_BRIGHT : isSport ? SPORT_RED : "#FF6B00";

  drawSculptedHand(ctx, cx, cy, hrV * 30, innerR * 0.52, innerR * 0.10, 4.2, 1.8, outerCol, lumeCol, shadowCol);
  drawSculptedHand(ctx, cx, cy, minV * 6, innerR * 0.77, innerR * 0.12, 3.2, 1.2, outerCol, lumeCol, shadowCol);

  const secRad = (sec * 6) * Math.PI / 180;
  ctx.save(); ctx.translate(cx, cy + 2.2); ctx.rotate(secRad);
  ctx.strokeStyle = shadowCol; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(0, innerR * 0.20); ctx.lineTo(0, -innerR * 0.85); ctx.stroke();
  ctx.restore();

  ctx.save(); ctx.translate(cx, cy); ctx.rotate(secRad);
  ctx.strokeStyle = secCol; ctx.lineWidth = 1.75;
  ctx.beginPath(); ctx.moveTo(0, innerR * 0.19); ctx.lineTo(0, -innerR * 0.855); ctx.stroke();
  ctx.fillStyle = !darkPlate ? "#E9F0FA" : "#0A0F1D";
  ctx.beginPath(); ctx.arc(0, innerR * 0.145, 3.3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = secCol; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();

  ctx.fillStyle = outerCol; ctx.beginPath(); ctx.arc(cx, cy, 5.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = secCol; ctx.beginPath(); ctx.arc(cx, cy, 4.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = !darkPlate ? "#fff" : "#0A0D14"; ctx.beginPath(); ctx.arc(cx, cy, 1.8, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, innerR, 0, Math.PI * 2); ctx.clip();
  const sheenG = ctx.createLinearGradient(cx - innerR * 0.85, cy - innerR * 0.95, cx + innerR * 0.35, cy + innerR * 0.35);
  sheenG.addColorStop(0, ambientOled ? "rgba(255,255,255,0.06)" : !darkPlate ? "rgba(255,255,255,0.44)" : "rgba(255,255,255,0.16)");
  sheenG.addColorStop(0.45, "rgba(255,255,255,0.03)");
  sheenG.addColorStop(0.82, "transparent");
  ctx.fillStyle = sheenG;
  ctx.beginPath(); ctx.ellipse(cx - innerR * 0.06, cy - innerR * 0.49, innerR * 0.98, innerR * 0.62, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  ctx.strokeStyle = isUltraNight ? "rgba(255,59,48,0.45)" : ambientOled ? "rgba(255,255,255,0.22)" : t.specular;
  ctx.lineWidth = 1.0;
  ctx.beginPath(); ctx.arc(cx, cy, dialR - 0.5, 0, Math.PI * 2); ctx.stroke();

  if (!ambientOled) {
    const c = CITIES[cityIdx];
    const statusStr = usbConnected ? "iPhone Connected · CarPlay Active" : `${c.name} · ${c.temp} · ${dial.label}`;
    ctx.font = "700 11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    const pw = Math.min(w - 26, ctx.measureText(statusStr).width + 32), ph = 25, py = h * 0.905;
    drawRoundRect(ctx, cx - pw / 2, py - ph / 2, pw, ph, ph / 2);
    ctx.fillStyle = usbConnected ? "rgba(48,209,88,0.22)" : t.elevated; ctx.fill();
    ctx.strokeStyle = usbConnected ? "#30D158" : t.border; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = usbConnected ? "#30D158" : (isUltraNight ? ULTRA_CRIMSON : isSport ? SPORT_RED : t.accent);
    ctx.beginPath(); ctx.arc(cx - pw / 2 + 13, py, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = t.text; ctx.fillText(statusStr, cx + 4, py + 3.8);
  }
}

function drawSpeedCluster() {
  const t = THEMES[themeIdx], w = clCanvas.clientWidth, h = clCanvas.clientHeight;
  clCtx.clearRect(0, 0, w, h);
  const cx = w * 0.5, cy = h * 0.44, radius = Math.max(60, Math.min(w, h) * 0.39);
  const startDeg = 148, sweepDeg = 244, frac = Math.min(Math.max(speed / 220, 0), 1);
  const startRad = (startDeg * Math.PI) / 180, endRad = ((startDeg + sweepDeg) * Math.PI) / 180;
  const activeEndRad = ((startDeg + sweepDeg * frac) * Math.PI) / 180;
  clCtx.lineCap = "round"; clCtx.lineWidth = 13.5;
  clCtx.strokeStyle = t.isLight ? "rgba(15,23,42,0.11)" : "rgba(255,255,255,0.14)";
  clCtx.beginPath(); clCtx.arc(cx, cy, radius, startRad, endRad); clCtx.stroke();
  if (frac > 0.005) {
    const g = clCtx.createLinearGradient(cx - radius, cy + radius, cx + radius, cy - radius);
    g.addColorStop(0, t.accentSecondary); g.addColorStop(0.55, t.accent); g.addColorStop(1, t.accentBright);
    clCtx.lineWidth = 13; clCtx.strokeStyle = g;
    clCtx.beginPath(); clCtx.arc(cx, cy, radius, startRad, activeEndRad); clCtx.stroke();
  }
  clCtx.textAlign = "center";
  clCtx.fillStyle = t.textSub; clCtx.font = "700 12px -apple-system, BlinkMacSystemFont, sans-serif";
  clCtx.fillText(BADGES[badgeIdx], cx, cy - radius * 0.42);
  clCtx.fillStyle = t.text; clCtx.font = "700 66px -apple-system, BlinkMacSystemFont, sans-serif";
  clCtx.fillText(Math.round(speed).toString(), cx, cy + radius * 0.14);
  clCtx.fillStyle = t.accent; clCtx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
  clCtx.fillText("km/h  ·  Optional GPS", cx, cy + radius * 0.32);
}

function drawEqualizer() {
  const t = THEMES[themeIdx], w = eqCanvas.clientWidth, h = eqCanvas.clientHeight;
  eqCtx.clearRect(0, 0, w, h);
  const bars = 24, gap = 3.2, bw = (w - gap * (bars - 1)) / bars;
  for (let i = 0; i < bars; i++) {
    const phase = i * 0.52;
    const amp = isPlaying ? 0.22 + 0.72 * Math.abs(Math.sin(time * (2.6 + (i % 4) * 0.5) + phase)) : 0.16;
    const bh = Math.max(5, h * amp), x = i * (bw + gap), y = (h - bh) * 0.5;
    eqCtx.fillStyle = i % 3 === 0 ? t.accentBright : t.accent;
    drawRoundRect(eqCtx, x, y, bw, bh, bw / 2); eqCtx.fill();
  }
}

applyThemeVars();
syncBrightnessUI(brightnessFrac, false);
syncVolumeUI(volumeFrac, false);
requestAnimationFrame(animate);
