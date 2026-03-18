
// lookup tables for petal/center colors per species
const FLOWER_COLORS = {
  "Rose": { "petal": "#e85d7a", "center": "#f9c74f" },
  "Tulip": { "petal": "#e84a5f", "center": "#ffd166" },
  "Daisy": { "petal": "#f8f8f0", "center": "#ffd166" },
  "Sunflower": { "petal": "#f9c74f", "center": "#7b4c1e" },
  "Orchid": { "petal": "#c77dff", "center": "#ffd166" },
  "Jasmine": { "petal": "#fffdf0", "center": "#f9c74f" },
  "Lavender": { "petal": "#b08fd4", "center": "#9b72cf" },
  "Marigold": { "petal": "#f4a261", "center": "#e76f51" },
  "Chrysanthemum": { "petal": "#f4d03f", "center": "#e67e22" },
  "Daffodil": { "petal": "#ffd166", "center": "#f4a261" },
  "Freesia": { "petal": "#f9a8d4", "center": "#ffd166" },
  "Iris": { "petal": "#7c6fcd", "center": "#ffd166" },
  "Lily": { "petal": "#fff0e0", "center": "#f9c74f" },
  "Peony": { "petal": "#f48fb1", "center": "#ffd166" },
  "Gardenia": { "petal": "#fffdf0", "center": "#ffd166" },
  "Gladiolus": { "petal": "#f06292", "center": "#ffd166" },
  "Hyacinth": { "petal": "#9fa8da", "center": "#7986cb" },
  "Lilac": { "petal": "#ce93d8", "center": "#ba68c8" },
  "Narcissus": { "petal": "#fff9c4", "center": "#f4a261" },
  "Poppy": { "petal": "#ef5350", "center": "#1a1208" },
  "Snapdragon": { "petal": "#f48fb1", "center": "#ffd166" },
  "Violet": { "petal": "#7e57c2", "center": "#ffd166" },
  "Zinnia": { "petal": "#ff7043", "center": "#ffd166" },
  "Alstroemeria": { "petal": "#f06292", "center": "#ffd166" },
  "Anemone": { "petal": "#ef9a9a", "center": "#1a1208" },
  "Asters": { "petal": "#b39ddb", "center": "#ffd166" },
  "Calendula": { "petal": "#f4a261", "center": "#e67e22" },
  "Carnation": { "petal": "#f48fb1", "center": "#f06292" },
  "Cosmos": { "petal": "#f48fb1", "center": "#ffd166" },
  "Dandelion": { "petal": "#ffd166", "center": "#f9a825" },
  "Delphinium": { "petal": "#5c6bc0", "center": "#fffdf0" },
  "Foxglove": { "petal": "#ce93d8", "center": "#fffdf0" },
  "Heliotrope": { "petal": "#9575cd", "center": "#ffd166" },
  "Hollyhock": { "petal": "#f48fb1", "center": "#ffd166" },
  "Larkspur": { "petal": "#7986cb", "center": "#fffdf0" },
  "Monkshood": { "petal": "#5c6bc0", "center": "#ffd166" },
  "Verbena": { "petal": "#ab47bc", "center": "#ffd166" },
  "Pansies": { "petal": "#7e57c2", "center": "#ffd166" },
  "Forget-me-nots": { "petal": "#64b5f6", "center": "#ffd166" },
  "Primroses": { "petal": "#fff176", "center": "#ffd166" },
  "Cyclamen": { "petal": "#f06292", "center": "#ffd166" },
  "Bluebell": { "petal": "#7986cb", "center": "#9fa8da" },
  "Crocus": { "petal": "#b39ddb", "center": "#ffd166" },
  "Scilla": { "petal": "#64b5f6", "center": "#ffd166" },
  "Honeysuckle": { "petal": "#ffd166", "center": "#f4a261" },
  "Ylang-ylang": { "petal": "#fff176", "center": "#f9c74f" },
  "Tuberose": { "petal": "#fffdf0", "center": "#f9c74f" },
  "Frangipani": { "petal": "#fffdf0", "center": "#ffd166" },
  "Cactus": { "petal": "#f48fb1", "center": "#ffd166" },
  "Geranium": { "petal": "#ef5350", "center": "#ffd166" },
  "default": { "petal": "#f9a8d4", "center": "#ffd166" },
};

// Climate badge and soil strip colors
const GROUND_COLORS = {
  "Temperate": "#6b9e6b", "Tropical": "#e07c40",
  "Mixed": "#c4b030", "Cold": "#6090b8", "Desert": "#c89050",
};

// Zone display info. The label gets printed inside the colored pill
const ZONE_INFO = {
  Cold: { label: "  Cold", color: "#6090b8" },
  Temperate: { label: "  Temperate", color: "#6b9e6b" },
  Mixed: { label: "  Temp ↔ Trop", color: "#c4b030" },
  Tropical: { label: "  Tropical", color: "#e07c40" },
  Desert: { label: "  Desert", color: "#c89050" },
};

// These thresholds drive the wilt animation in the slider section.
// "start" = the anomaly where stress begins showing
// "full" = the anomaly where the flower is fully wilted
// Cold flowers start suffering earliest; desert flowers can take the most heat.
const CLIMATE_STRESS = {
  "Cold": { start: 0.3, full: 0.9 },
  "Temperate": { start: 0.5, full: 1.2 },
  "Mixed": { start: 0.7, full: 1.5 },
  "Tropical": { start: 0.9, full: 1.8 },
  "Desert": { start: 1.3, full: 2.5 },
};

// The raw climate strings in our dataset aren't consistent
function normalizeClimate(c) {
  if (!c) return "Temperate";
  const l = c.toLowerCase();
  if (l.includes("cold")) return "Cold";
  if (c === "Desert") return "Desert";
  if (c === "Tropical") return "Tropical";
  if (l.includes("tropical") || l.includes("tropical to temperate") || l.includes("temperate to tropical")) return "Mixed";
  return "Temperate";
}

// The petals field in our data comes in as 5-8 or just 6 or "Variable"
// We split on the dash, average the endpoints, then clamp between 5 and 10
// so we don't end up drawing flowers with 100 petals.
function getPetalCount(s) {
  if (!s || s === "Variable") return 6;
  const p = s.split("-");
  return Math.min(10, Math.max(5, Math.round(p.reduce((a, v) => a + parseFloat(v), 0) / p.length)));
}

// Builds a single petal as an SVG cubic bezier path.
function petalPath(r, scale) {
  const w = r * 0.9;
  const h = r * 1.3;
  return `M 0 0 C ${w} ${-h * 0.3}, ${w} ${-h * 0.9}, 0 ${-h} C ${-w} ${-h * 0.9}, ${-w} ${-h * 0.3}, 0 0 Z`;
}

// Converts a hex color into {r, g, b} integers
function hexToRgb(hex) {
  const m = hex.replace('#', '').match(/.{2}/g);
  return m ? { r: parseInt(m[0], 16), g: parseInt(m[1], 16), b: parseInt(m[2], 16) } : null;
}

// Lerp = linear interpolation. t=0 gives you c1, t=1 gives you c2
function lerpColor(c1, c2, t) {
  const a = hexToRgb(c1), b = hexToRgb(c2);
  if (!a || !b) return c1;
  return `rgb(${Math.round(a.r + (b.r - a.r) * t)},${Math.round(a.g + (b.g - a.g) * t)},${Math.round(a.b + (b.b - a.b) * t)})`;
}

// Same idea as lerpColor, but we're always blending toward a neutral gray (172,172,172).
function toGray(colorStr, t) {
  try {
    const c = d3.color(colorStr); if (!c) return colorStr;
    const g = 172;
    return `rgb(${Math.round(c.r + (g - c.r) * t)},${Math.round(c.g + (g - c.g) * t)},${Math.round(c.b + (g - c.b) * t)})`;
  } catch (e) { return colorStr; }
}

// fr = "face radius" — all coordinates inside here are expressed as
function drawFace(faceG, fr, mood = 0) {
  faceG.selectAll("*").remove();
  const excited = mood < 0;
  const happy = mood >= 0 && mood < 0.35;
  const worried = mood >= 0.35 && mood < 0.7;

  // ── Eyes ──────────────────────────────────────────────────────
  if (excited) {
    // Big wide open excited star-shine eyes
    [-fr * 0.34, fr * 0.34].forEach((ex, i) => {
      faceG.append("ellipse").attr("cx", ex).attr("cy", -fr * 0.22)
        .attr("rx", fr * 0.32).attr("ry", fr * 0.38)
        .attr("fill", "white").attr("stroke", "#1a1208").attr("stroke-width", fr * 0.09);
      faceG.append("circle").attr("cx", ex).attr("cy", -fr * 0.20)
        .attr("r", fr * 0.22).attr("fill", "#1a1208");
      faceG.append("circle").attr("cx", ex + (i === 0 ? fr * 0.08 : -fr * 0.08)).attr("cy", -fr * 0.30)
        .attr("r", fr * 0.10).attr("fill", "white");
      faceG.append("circle").attr("cx", ex + (i === 0 ? fr * 0.18 : -fr * 0.18)).attr("cy", -fr * 0.14)
        .attr("r", fr * 0.05).attr("fill", "white");
    });
  } else if (happy) {
    // Big round rubber-hose eyes with double shine highlights.
    // The two shine dots at different positions give that classic cartoon gleam.
    [-fr * 0.34, fr * 0.34].forEach((ex, i) => {
      faceG.append("ellipse").attr("cx", ex).attr("cy", -fr * 0.20)
        .attr("rx", fr * 0.30).attr("ry", fr * 0.35)
        .attr("fill", "white").attr("stroke", "#1a1208").attr("stroke-width", fr * 0.09);
      faceG.append("circle").attr("cx", ex + (i === 0 ? fr * 0.07 : -fr * 0.07)).attr("cy", -fr * 0.18)
        .attr("r", fr * 0.18).attr("fill", "#1a1208");
      // main shine dot
      faceG.append("circle").attr("cx", ex + (i === 0 ? fr * 0.16 : -fr * 0.04)).attr("cy", -fr * 0.27)
        .attr("r", fr * 0.08).attr("fill", "white");
      // tiny second shine — that extra dot is what separates rubber-hose from clipart
      faceG.append("circle").attr("cx", ex + (i === 0 ? fr * 0.05 : -fr * 0.15)).attr("cy", -fr * 0.13)
        .attr("r", fr * 0.04).attr("fill", "white");
    });
  } else if (worried) {
    // Oval eyes with pupils shifted up, plus angled brows pointing inward
    [-fr * 0.34, fr * 0.34].forEach((ex, i) => {
      faceG.append("ellipse").attr("cx", ex).attr("cy", -fr * 0.20)
        .attr("rx", fr * 0.27).attr("ry", fr * 0.31)
        .attr("fill", "white").attr("stroke", "#1a1208").attr("stroke-width", fr * 0.09);
      faceG.append("circle").attr("cx", ex).attr("cy", -fr * 0.22)
        .attr("r", fr * 0.15).attr("fill", "#1a1208");
      faceG.append("circle").attr("cx", ex + fr * 0.08).attr("cy", -fr * 0.28)
        .attr("r", fr * 0.06).attr("fill", "white");
      // bDir flips the brow angle: left brow tilts one way, right brow the other
      const bDir = i === 0 ? 1 : -1;
      faceG.append("path")
        .attr("d", `M ${ex - fr * 0.26} ${-fr * 0.56 - bDir * fr * 0.04} L ${ex + fr * 0.26} ${-fr * 0.56 + bDir * fr * 0.12}`)
        .attr("stroke", "#1a1208").attr("stroke-width", fr * 0.12).attr("stroke-linecap", "round");
    });
  } else {
    // Sad: heavy-lidded half-closed eyes with droopy brows and teardrops.
    [-fr * 0.34, fr * 0.34].forEach((ex, i) => {
      faceG.append("ellipse").attr("cx", ex).attr("cy", -fr * 0.20)
        .attr("rx", fr * 0.27).attr("ry", fr * 0.31)
        .attr("fill", "white").attr("stroke", "#1a1208").attr("stroke-width", fr * 0.09);
      // drooping eyelid covers top half of the eye
      faceG.append("ellipse").attr("cx", ex).attr("cy", -fr * 0.32)
        .attr("rx", fr * 0.30).attr("ry", fr * 0.18).attr("fill", "#1a1208");
      faceG.append("circle").attr("cx", ex).attr("cy", -fr * 0.14)
        .attr("r", fr * 0.13).attr("fill", "#1a1208");
      // exaggerated drooping brow — note bDir is reversed from the worried case
      const bDir = i === 0 ? 1 : -1;
      faceG.append("path")
        .attr("d", `M ${ex - fr * 0.28} ${-fr * 0.50 + bDir * fr * 0.14} L ${ex + fr * 0.28} ${-fr * 0.50 - bDir * fr * 0.06}`)
        .attr("stroke", "#1a1208").attr("stroke-width", fr * 0.13).attr("stroke-linecap", "round");
      // teardrop — a vertically stretched ellipse placed just below the eye
      faceG.append("ellipse").attr("cx", ex + (i === 0 ? fr * 0.14 : -fr * 0.14)).attr("cy", fr * 0.04)
        .attr("rx", fr * 0.07).attr("ry", fr * 0.14)
        .attr("fill", "#74b9ff").attr("opacity", 0.85);
    });
  }

  // nose
  faceG.append("circle").attr("cx", 0).attr("cy", fr * 0.06)
    .attr("r", fr * 0.09).attr("fill", "#1a1208");

  // mouth
  if (excited) {
    // Wide open excited cheer mouth
    const mx = fr * 0.45, my1 = fr * 0.10, myCtrl = fr * 0.85, my2 = fr * 0.10;
    faceG.append("path")
      .attr("d", `M ${-mx} ${my1} Q 0 ${myCtrl} ${mx} ${my2} Z`)
      .attr("fill", "#1a1208").attr("stroke", "#1a1208").attr("stroke-width", fr * 0.08)
      .attr("stroke-linejoin", "round");
    // a little tongue
    faceG.append("path")
      .attr("d", `M ${-mx * 0.5} ${my1 + (myCtrl - my1) * 0.4} Q 0 ${myCtrl * 0.9} ${mx * 0.5} ${my2 + (myCtrl - my1) * 0.4} Z`)
      .attr("fill", "#f06292").attr("stroke", "#f06292");
    // rosy cheeks
    [-fr * 0.48, fr * 0.48].forEach(cx => {
      faceG.append("ellipse").attr("cx", cx).attr("cy", fr * 0.18)
        .attr("rx", fr * 0.22).attr("ry", fr * 0.14)
        .attr("fill", "#f48fb1").attr("opacity", 0.70);
    });
  } else if (happy) {
    // Filled toothy grin: we draw the smile shape twice — once as a closed wedge
    const mx = fr * 0.40, my1 = fr * 0.22, myCtrl = fr * 0.60, my2 = fr * 0.22;
    faceG.append("path")
      .attr("d", `M ${-mx} ${my1} Q 0 ${myCtrl} ${mx} ${my2} Z`)  // Z closes the shape -> filled teeth area
      .attr("fill", "white").attr("stroke", "#1a1208").attr("stroke-width", fr * 0.08)
      .attr("stroke-linejoin", "round");
    faceG.append("path")
      .attr("d", `M ${-mx} ${my1} Q 0 ${myCtrl} ${mx} ${my2}`)    // same curve, no Z -> just the lip line
      .attr("fill", "none").attr("stroke", "#1a1208")
      .attr("stroke-width", fr * 0.09).attr("stroke-linecap", "round");
    // vertical tooth dividers — the quadratic falloff keeps them shorter at the edges
    [-fr * 0.14, 0, fr * 0.14].forEach(tx => {
      const ty = my1 + (myCtrl - my1) * (1 - (tx / (mx || 1)) ** 2) * 0.5;
      faceG.append("line")
        .attr("x1", tx).attr("y1", ty - fr * 0.01)
        .attr("x2", tx).attr("y2", ty + fr * 0.14)
        .attr("stroke", "#1a1208").attr("stroke-width", fr * 0.065).attr("stroke-linecap", "round");
    });
    // rosy cheeks — slightly transparent pink ellipses on either side
    [-fr * 0.48, fr * 0.48].forEach(cx => {
      faceG.append("ellipse").attr("cx", cx).attr("cy", fr * 0.18)
        .attr("rx", fr * 0.20).attr("ry", fr * 0.12)
        .attr("fill", "#f48fb1").attr("opacity", 0.60);
    });
  } else if (worried) {
    // Wobbly unsure mouth — a cubic bezier that wiggles up and down gives that
    faceG.append("path")
      .attr("d", `M ${-fr * 0.32} ${fr * 0.34} C ${-fr * 0.14} ${fr * 0.24} ${fr * 0.14} ${fr * 0.44} ${fr * 0.32} ${fr * 0.30}`)
      .attr("fill", "none").attr("stroke", "#1a1208")
      .attr("stroke-width", fr * 0.10).attr("stroke-linecap", "round");
    faceG.append("ellipse").attr("cx", fr * 0.52).attr("cy", -fr * 0.10)
      .attr("rx", fr * 0.06).attr("ry", fr * 0.11)
      .attr("fill", "#74b9ff").attr("opacity", 0.80);
  } else {
    // Deep frown — a simple quadratic bezier that curves downward
    faceG.append("path")
      .attr("d", `M ${-fr * 0.36} ${fr * 0.50} Q 0 ${fr * 0.28} ${fr * 0.36} ${fr * 0.50}`)
      .attr("fill", "none").attr("stroke", "#1a1208")
      .attr("stroke-width", fr * 0.11).attr("stroke-linecap", "round");
  }
}

// we store per-flower animation state in a Map keyed by the actual DOM node.
const swayState = new Map();

// we run a single shared RAF loop for the whole garden rather than one per flower.
let rafId = null;

function startSway(node, cx, stemBaseY) {
  // On hover: boost existing state or create a fresh entry
  const existing = swayState.get(node);
  swayState.set(node, {
    active: true,
    hovered: true,
    startTime: existing ? existing.startTime : Date.now(),
    freq: existing ? existing.freq : 1.8,
    amp: 10,
    scale: existing ? existing.scale : 1,
    targetScale: 1.25,
    ambientAmp: existing ? existing.ambientAmp : 3,
    cx, stemBaseY,
  });
  if (!rafId) rafLoop();
}

function stopSway(node) {
  const s = swayState.get(node);
  if (!s) return;
  // Return to gentle ambient sway rather than stopping cold
  s.hovered = false;
  s.amp = s.ambientAmp || 3;
  s.targetScale = 1;
}

function initAmbientSway() {
  document.querySelectorAll("#garden-svg .flower-group").forEach((node, i) => {
    // Multiplying i by 0.41 (close to the golden ratio conjugate) spreads
    const phase = i * 0.41;
    const freq = 1.3 + (i % 7) * 0.14;
    const amp = 2.5 + (i % 4) * 0.8;

    swayState.set(node, {
      active: true,
      hovered: false,
      startTime: Date.now() - phase * 1000,
      freq,
      amp,
      ambientAmp: amp,
      scale: 1,
      targetScale: 1,
      cx: node.__cx || 0,
      stemBaseY: node.__stemBaseY || 0,
    });
  });
  if (!rafId) rafLoop();
}

// raf loop
function rafLoop() {
  let anyActive = false;
  const now = Date.now();

  swayState.forEach((s, node) => {
    if (!node.isConnected) { swayState.delete(node); return; } // clean up removed flowers

    const elapsed = (now - s.startTime) / 1000;
    const freq = s.freq || 1.8;
    const amp = s.amp || 4;

    // sine wave gives us the back-and-forth angle in degrees
    s.angle = Math.sin(elapsed * freq) * amp;
    s.scale += (s.targetScale - s.scale) * 0.12;
    anyActive = true;

    // rotate and scale the whole flower group around the base of the stem (cx, stemBaseY)
    d3.select(node).attr("transform", `translate(${s.cx},${s.stemBaseY}) rotate(${s.angle}) scale(${s.scale}) translate(${-s.cx},${-s.stemBaseY})`);
  });

  // stop the loop entirely when nothing needs animating
  rafId = anyActive ? requestAnimationFrame(rafLoop) : null;
}

// draw flower
function drawFlower(parent, flower, cx, stemBaseY, scale = 1, delayMs = 0) {
  const colors = FLOWER_COLORS[flower.name] || FLOWER_COLORS.default;
  const petalCount = getPetalCount(flower.petals);
  const stemH = (28 + Math.random() * 14) * scale;
  const r = (18 + Math.random() * 7) * scale;
  const stemTipY = stemBaseY - stemH;
  const FR = r * 0.72;

  const g = parent.append("g").attr("class", "flower-group").attr("data-name", flower.name);

  // attach cx and stemBaseY directly onto the DOM node as custom properties
  g.node().__cx = cx;
  g.node().__stemBaseY = stemBaseY;

  const stemEl = g.append("line").attr("class", "flower-stem")
    .attr("x1", cx).attr("y1", stemBaseY).attr("x2", cx).attr("y2", stemTipY)
    .attr("stroke", "#5a8c50").attr("stroke-width", 2.5 * scale)
    .attr("stroke-linecap", "round").attr("opacity", 0);
  stemEl.transition().delay(delayMs).duration(500).attr("opacity", 1);

  const leafY = stemBaseY - stemH * 0.5;
  const lSide = Math.random() > 0.5 ? 1 : -1;
  const leafEl = g.append("ellipse")
    .attr("cx", cx + lSide * 8 * scale).attr("cy", leafY)
    .attr("rx", 8 * scale).attr("ry", 4.5 * scale)
    .attr("fill", "#5a8c50").attr("stroke", "#1a1208").attr("stroke-width", 1.5)
    .attr("transform", `rotate(${lSide * 38},${cx + lSide * 8 * scale},${leafY})`)
    .attr("opacity", 0);
  leafEl.transition().delay(delayMs + 100).duration(450).attr("opacity", 1);

  // petal-layer is a <g> translated to the stem tip
  const pg = g.append("g").attr("class", "petal-layer")
    .attr("transform", `translate(${cx},${stemTipY})`);

  const petalEls = [];
  for (let i = 0; i < petalCount; i++) {
    const angle = (360 / petalCount) * i + (Math.random() * 6 - 3); // slight random jitter per petal
    const pr = r * 0.9;
    const p = pg.append("path").attr("class", "flower-petal")
      .attr("d", petalPath(r, scale)).attr("fill", colors.petal)
      .attr("stroke", "#1a1208").attr("stroke-width", 1.8)
      .attr("transform", `rotate(${angle}) translate(0,${-pr})`).attr("opacity", 0);
    // attrTween lets us interpolate the whole transform string as it blooms in
    p.transition().delay(delayMs + 200 + i * 30).duration(450)
      .attr("opacity", 1)
      .attrTween("transform", () => d3.interpolateString(
        `rotate(${angle}) translate(0,${-pr * 0.1}) scale(0.05)`,
        `rotate(${angle}) translate(0,${-pr})`
      ));
    petalEls.push({ el: p, angle, pr });
  }

  const centerEl = pg.append("circle").attr("class", "flower-center")
    .attr("r", FR).attr("fill", colors.center)
    .attr("stroke", "#1a1208").attr("stroke-width", 2).attr("opacity", 0);
  centerEl.transition().delay(delayMs + 400).duration(350).attr("opacity", 1);

  const faceG = pg.append("g").attr("class", "flower-face");
  let currentWilt = 0;
  let isHovered = false;
  // setTimeout here because the face needs to appear after the center fades in
  setTimeout(() => drawFace(faceG, FR, currentWilt), delayMs + 450);

  g.on("mouseenter", function (event) {
    isHovered = true;
    d3.select(this).raise();
    startSway(this, cx, stemBaseY);
    showTooltip(flower, event);
    drawFace(faceG, FR, -1);
  })
    .on("mousemove", positionTooltip)
    .on("mouseleave", function () {
      isHovered = false;
      stopSway(this);
      hideTooltip();
      drawFace(faceG, FR, currentWilt);
    })
    .on("click", function (event) {
      event.stopPropagation();
      showTooltip(flower, event);
    });

  // updateWilt is returned so the slider section can call it externally.
  // wilt is a 0–1 value where 0 = healthy and 1 = fully wilted.
  function updateWilt(wilt) {
    currentWilt = wilt;
    petalEls.forEach(({ el, angle, pr }) => {
      // normalize angle into 0–360 range first, then check if the petal
      const norm = ((angle % 360) + 360) % 360;
      const isBottom = norm > 90 && norm < 270;
      const droopExtra = wilt * (isBottom ? 35 : 18);
      const newAngle = angle + droopExtra;
      const droopY = isBottom ? pr + wilt * r * 0.4 : pr + wilt * r * 0.15;
      el.transition().duration(300)
        .attr("transform", `rotate(${newAngle}) translate(0,${-droopY + wilt * r * 0.3 * (isBottom ? 1 : 0.3)})`)
        .attr("fill", toGray(colors.petal, wilt * 0.65))
        .attr("opacity", 1 - wilt * 0.5);
    });
    // the stem tip droops off to the side — x shifts right, y drops down
    const droopX = cx + wilt * 15 * scale;
    const droopY2 = stemTipY + wilt * 8 * scale;
    stemEl.transition().duration(300)
      .attr("x2", droopX).attr("y2", droopY2)
      .attr("stroke", wilt > 0.4 ? "#8a7a50" : "#5a8c50"); // stem yellows past 40% wilt
    pg.transition().duration(300).attr("transform", `translate(${droopX},${droopY2})`);
    centerEl.attr("fill", toGray(colors.center, wilt * 0.55));
    drawFace(faceG, FR, isHovered ? -1 : wilt);
    leafEl.transition().duration(300)
      .attr("fill", wilt > 0.3 ? lerpColor("#5a8c50", "#c4a050", wilt) : "#5a8c50") // leaf goes from green to yellow
      .attr("opacity", 1 - wilt * 0.4);
  }

  return { g: g.node(), updateWilt, cx, stemBaseY };
}

// tooltip
const tooltip = document.getElementById("flower-tooltip");

function showTooltip(flower, event) {
  clearTimeout(_tooltipHideTimer);
  const climate = normalizeClimate(flower.climate);
  const gc = GROUND_COLORS[climate] || "#6b9e6b";
  tooltip.querySelector(".tooltip-name").textContent = flower.name;
  const badge = tooltip.querySelector(".tooltip-climate-badge");
  badge.textContent = climate === "Mixed" ? "Temp ↔ Tropical" : climate;
  badge.style.color = gc; badge.style.borderColor = gc;
  tooltip.querySelector(".fact-height").textContent = flower.height + " cm";
  tooltip.querySelector(".fact-longevity").textContent = flower.longevity + " yrs";
  tooltip.querySelector(".fact-origin").textContent = flower.origin;
  tooltip.querySelector(".fact-petals").textContent = flower.petals;
  tooltip.querySelector(".fact-color").textContent = flower.color;
  const u = tooltip.querySelector(".tooltip-uses");
  u.innerHTML = "";
  if (flower.perfumes) u.innerHTML += `<span class="use-tag">Perfume</span>`;
  if (flower.medicine) u.innerHTML += `<span class="use-tag">Medicine</span>`;
  u.innerHTML += `<span class="use-tag">Cut flower</span>`;
  positionTooltip(event);
  tooltip.classList.add("visible");
}

function positionTooltip(event) {
  const xPad = 100, yPad = 24, tw = 270, th = 295;
  let x = event.clientX + xPad;
  let y = event.clientY - th / 2;
  // flip to the left side of the cursor if the tooltip would overflow the right edge
  if (x + tw > window.innerWidth) x = event.clientX - tw - xPad;
  // clamp vertically so it never goes off the top or bottom of the viewport
  if (y < yPad) y = yPad;
  if (y + th > window.innerHeight) y = window.innerHeight - th - yPad;
  tooltip.style.left = x + "px"; tooltip.style.top = y + "px";
}

let _tooltipHideTimer = null;
function hideTooltip() {
  // short delay before hiding so the tooltip doesn't vanish if the mouse briefly
  _tooltipHideTimer = setTimeout(() => tooltip.classList.remove("visible"), 80);
}
tooltip.querySelector(".tooltip-close").addEventListener("click", hideTooltip);
document.addEventListener("click", e => { if (!tooltip.contains(e.target)) hideTooltip(); });

// draw zone panel
function drawZonePanel(svg, zoneKey, flowers, x, y, panelW, panelH, delayOffset, isSlider = false, multiRow = false) {
  const info = ZONE_INFO[zoneKey];
  const SOIL_H = isSlider ? 16 : 20;
  const rgb = hexToRgb(info.color);
  const results = [];

  const g = svg.append("g").attr("class", "zone-band");

  // rounded rect with a semi-transparent fill tinted to the zone color
  g.append("rect")
    .attr("x", x + 2).attr("y", y + 2)
    .attr("width", panelW - 4).attr("height", panelH - 4)
    .attr("rx", 14)
    .attr("fill", rgb ? `rgba(${rgb.r},${rgb.g},${rgb.b},0.09)` : "transparent")
    .attr("stroke", info.color).attr("stroke-width", 2.5);

  // soil strip at the bottom of the panel
  const soilY = y + panelH - SOIL_H - 4;
  g.append("rect")
    .attr("x", x + 4).attr("y", soilY)
    .attr("width", panelW - 8).attr("height", SOIL_H)
    .attr("rx", 6).attr("fill", info.color).attr("opacity", 0.38);
  // small dots across the soil to give it a textured look
  for (let dx = x + 10; dx < x + panelW - 8; dx += 8) {
    g.append("circle").attr("cx", dx).attr("cy", soilY + SOIL_H / 2)
      .attr("r", 0.9).attr("fill", "rgba(26,18,8,0.28)");
  }

  // zone label pill in the top-left corner of the panel
  const labelW = 140, labelH = 24;
  g.append("rect")
    .attr("x", x + 14).attr("y", y + 10)
    .attr("width", labelW).attr("height", labelH)
    .attr("rx", 12).attr("fill", info.color)
    .attr("stroke", "#1a1208").attr("stroke-width", 1.5);
  g.append("text")
    .attr("x", x + 14 + labelW / 2).attr("y", y + 10 + labelH / 2 + 5)
    .attr("text-anchor", "middle")
    .attr("font-family", "'Fredoka One',cursive")
    .attr("font-size", "12px").attr("fill", "#fffdf8")
    .text(info.label);
  g.append("text")
    .attr("x", x + 14 + labelW + 10).attr("y", y + 10 + labelH / 2 + 5)
    .attr("font-family", "'Nunito',sans-serif")
    .attr("font-size", "10px").attr("fill", "rgba(92,61,30,0.45)")
    .text(`${flowers.length} species`);

  const baseScale = isSlider ? 0.58 : 0.72;
  const scaleVar = isSlider ? 0.24 : 0.30;

  if (multiRow) {
    // Sort tallest flowers to the back row so shorter ones in front don't obscure them
    const getMaxH = f => parseInt((f.height || "50").split("-")[1] || (f.height || "50")) || 50;
    const sorted = [...flowers].sort((a, b) => getMaxH(b) - getMaxH(a));
    const NUM_ROWS = 3;
    const rowSize = Math.ceil(sorted.length / NUM_ROWS);
    const rows = [
      sorted.slice(0, rowSize),
      sorted.slice(rowSize, rowSize * 2),
      sorted.slice(rowSize * 2),
    ];
    const usableH = panelH - SOIL_H - 50;
    // back row sits highest in the panel, front row sits at the soil line
    const rowYPositions = [
      soilY - usableH * 0.62,
      soilY - usableH * 0.34,
      soilY - usableH * 0.08,
    ];
    const rowScales = [1.0, 0.76, 0.56]; // back row flowers are drawn larger (they're "farther away")

    rows.forEach((rowFlowers, ri) => {
      if (!rowFlowers.length) return;
      const stemBaseY = rowYPositions[ri];
      const usableW = panelW - 28;
      const spacing = usableW / (rowFlowers.length + 1);
      // odd rows are offset by half a spacing unit — this staggers the flowers
      const xOffset = ri % 2 === 0 ? 0 : spacing * 0.48;
      rowFlowers.forEach((flower, i) => {
        const cx = x + 14 + xOffset + spacing * (i + 1) + (Math.random() - 0.5) * spacing * 0.28;
        const sc = rowScales[ri] + Math.random() * 0.08;
        const d = delayOffset + (ri * rowSize + i) * 45;
        const result = drawFlower(g, flower, cx, stemBaseY, sc, d);
        results.push({ updateWilt: result.updateWilt, climate: zoneKey });
      });
    });
  } else {
    // single row — evenly space flowers across the panel width
    const stemBaseY = soilY + 3;
    const usableW = panelW - 28;
    const spacing = usableW / (flowers.length + 1);
    flowers.forEach((flower, i) => {
      const cx = x + 14 + spacing * (i + 1) + (Math.random() - 0.5) * spacing * 0.22;
      const sc = baseScale + Math.random() * scaleVar;
      const result = drawFlower(g, flower, cx, stemBaseY, sc, delayOffset + i * 55);
      results.push({ updateWilt: result.updateWilt, climate: zoneKey });
    });
  }

  return results;
}

// build garden
function buildGarden() {
  const byClimate = { Cold: [], Temperate: [], Mixed: [], Tropical: [], Desert: [] };
  FLOWERS_DATA.forEach(f => {
    const nc = normalizeClimate(f.climate);
    (byClimate[nc] || byClimate.Temperate).push(f);
  });

  const container = document.getElementById("garden-svg-container");
  const W = container.clientWidth || 1100;
  // Layout: Cold + Desert share the top row, Temperate gets the wide middle (taller, multiRow)
  const ROW_H = 230, TEMP_H = 460, GAP = 16, halfW = W / 2;
  const row1Y = 0, row2Y = ROW_H + GAP, row3Y = row2Y + TEMP_H + GAP;
  const totalH = row3Y + ROW_H + 10;

  const svg = d3.select("#garden-svg")
    .attr("viewBox", `0 0 ${W} ${totalH}`)
    .attr("preserveAspectRatio", "xMidYMid meet");

  // stagger the bloom-in delay so each zone finishes before the next starts
  let delay = 0;
  drawZonePanel(svg, "Cold", byClimate.Cold, 0, row1Y, halfW, ROW_H, delay);
  delay += byClimate.Cold.length * 55 + 100;
  drawZonePanel(svg, "Desert", byClimate.Desert, halfW, row1Y, halfW, ROW_H, delay);
  delay += byClimate.Desert.length * 55 + 150;
  drawZonePanel(svg, "Temperate", byClimate.Temperate, 0, row2Y, W, TEMP_H, delay, false, true);
  delay += byClimate.Temperate.length * 45 + 200;
  drawZonePanel(svg, "Mixed", byClimate.Mixed, 0, row3Y, halfW, ROW_H, delay);
  delay += byClimate.Mixed.length * 55 + 100;
  drawZonePanel(svg, "Tropical", byClimate.Tropical, halfW, row3Y, halfW, ROW_H, delay);

  // wait for all bloom animations to finish before starting ambient sway
  const maxDelay = delay + byClimate.Tropical.length * 55 + 800;
  setTimeout(initAmbientSway, maxDelay);
}

// temperature chart
function buildTempChart() {
  const container = document.getElementById("temp-chart-container");
  const W = container.clientWidth || 780;
  const H = 340, margin = { top: 30, right: 30, bottom: 50, left: 55 };
  const innerW = W - margin.left - margin.right, innerH = H - margin.top - margin.bottom;
  const svg = d3.select("#temp-chart-svg").attr("viewBox", `0 0 ${W} ${H}`).attr("preserveAspectRatio", "xMidYMid meet");
  const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);
  const xScale = d3.scaleLinear().domain([1880, 2025]).range([0, innerW]);
  const yScale = d3.scaleLinear().domain([-0.6, 1.4]).range([innerH, 0]);
  g.append("line").attr("class", "zero-line").attr("x1", 0).attr("x2", innerW).attr("y1", yScale(0)).attr("y2", yScale(0));
  // two separate area fills — one for years below baseline (blue/cool), one above (red/warm)
  const areaCool = d3.area().x(d => xScale(d.year)).y0(yScale(0)).y1(d => d.anomaly < 0 ? yScale(d.anomaly) : yScale(0)).curve(d3.curveCatmullRom);
  const areaWarm = d3.area().x(d => xScale(d.year)).y0(yScale(0)).y1(d => d.anomaly > 0 ? yScale(d.anomaly) : yScale(0)).curve(d3.curveCatmullRom);
  g.append("path").datum(CLIMATE_DATA).attr("class", "area-fill").attr("fill", "#6090b8").attr("d", areaCool);
  g.append("path").datum(CLIMATE_DATA).attr("class", "area-fill").attr("fill", "#a84040").attr("d", areaWarm);
  const line = d3.line().x(d => xScale(d.year)).y(d => yScale(d.anomaly)).curve(d3.curveCatmullRom);
  const path = g.append("path").datum(CLIMATE_DATA).attr("class", "chart-line").attr("stroke", "#5c3d1e").attr("stroke-width", 2).attr("d", line);
  // stroke-dasharray trick: set dasharray = total path length, then set dashoffset = total length
  const tl = path.node().getTotalLength();
  path.attr("stroke-dasharray", tl).attr("stroke-dashoffset", tl);
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) path.transition().duration(2800).ease(d3.easeLinear).attr("stroke-dashoffset", 0);
  }, { threshold: 0.3 }).observe(document.getElementById("section-chart"));
  g.append("g").attr("class", "axis").attr("transform", `translate(0,${innerH})`).call(d3.axisBottom(xScale).tickValues([1880, 1900, 1920, 1940, 1960, 1980, 2000, 2025]).tickFormat(d3.format("d")).tickSize(-innerH)).selectAll(".tick line").attr("stroke", "rgba(92,61,30,0.05)");
  g.append("g").attr("class", "axis").call(d3.axisLeft(yScale).tickValues([-0.5, -0.25, 0, 0.25, 0.5, 0.75, 1.0, 1.25]).tickFormat(d => d > 0 ? `+${d}°C` : `${d}°C`).tickSize(-innerW)).selectAll(".tick line").attr("stroke", "rgba(92,61,30,0.05)");
  g.append("text").attr("class", "chart-annotation").attr("x", innerW / 2).attr("y", innerH + 42).attr("text-anchor", "middle").text("Year");
  g.append("text").attr("class", "chart-annotation").attr("transform", "rotate(-90)").attr("x", -innerH / 2).attr("y", -44).attr("text-anchor", "middle").text("Temperature Anomaly (°C)");
  g.append("line").attr("x1", 0).attr("x2", innerW).attr("y1", yScale(1.5)).attr("y2", yScale(1.5)).attr("stroke", "#c4922a").attr("stroke-width", 1).attr("stroke-dasharray", "5 3").attr("opacity", 0.7);
  g.append("text").attr("class", "chart-annotation").attr("x", innerW - 4).attr("y", yScale(1.5) - 5).attr("text-anchor", "end").attr("fill", "#c4922a").text("Paris 1.5°C target");
  const peak = CLIMATE_DATA.find(d => d.year === 2023);
  if (peak) g.append("text").attr("class", "chart-annotation").attr("x", xScale(2010)).attr("y", yScale(peak.anomaly) - 12).attr("text-anchor", "middle").attr("fill", "#a84040").text("2023: +1.17°C");
}

// slider garden
let sliderFlowers = [];

function buildSliderGarden() {
  const byClimate = { Cold: [], Temperate: [], Mixed: [], Tropical: [], Desert: [] };
  FLOWERS_DATA.forEach(f => {
    const nc = normalizeClimate(f.climate);
    (byClimate[nc] || byClimate.Temperate).push(f);
  });

  const container = document.getElementById("slider-svg-container");
  const W = container.clientWidth || 1100;
  // same layout as the garden but everything is scaled down slightly
  const ROW_H = 185, TEMP_H = 380, GAP = 12, halfW = W / 2;
  const row1Y = 0, row2Y = ROW_H + GAP, row3Y = row2Y + TEMP_H + GAP;
  const totalH = row3Y + ROW_H + 10;

  const svg = d3.select("#slider-svg")
    .attr("viewBox", `0 0 ${W} ${totalH}`)
    .attr("preserveAspectRatio", "xMidYMid meet");

  const addZone = (key, x, y, w, h, multi = false) => {
    const res = drawZonePanel(svg, key, byClimate[key], x, y, w, h, 0, true, multi);
    sliderFlowers.push(...res); // collect all wilt handles into a flat array
  };

  addZone("Cold", 0, row1Y, halfW, ROW_H);
  addZone("Desert", halfW, row1Y, halfW, ROW_H);
  addZone("Temperate", 0, row2Y, W, TEMP_H, true);
  addZone("Mixed", 0, row3Y, halfW, ROW_H);
  addZone("Tropical", halfW, row3Y, halfW, ROW_H);
}

function updateSliderGarden(anomaly) {
  sliderFlowers.forEach(({ updateWilt, climate }) => {
    const stress = CLIMATE_STRESS[climate] || CLIMATE_STRESS.Temperate;
    let wilt = 0;
    // linearly ramp wilt from 0 at stress.start to 1 at stress.full
    if (anomaly >= stress.start)
      wilt = Math.min(1, (anomaly - stress.start) / (stress.full - stress.start));
    updateWilt(wilt);
  });
  updateStressBars(anomaly);
}

function updateStressBars(anomaly) {
  // "Mixed" zone maps to "Temperate to tropical" in the HTML data attributes
  [{ key: "Cold" }, { key: "Temperate" }, { key: "Mixed", barKey: "Temperate to tropical" }, { key: "Tropical" }, { key: "Desert" }]
    .forEach(({ key, barKey }) => {
      const stress = CLIMATE_STRESS[key];
      let pct = 0;
      if (anomaly >= stress.start)
        pct = Math.min(100, Math.round((anomaly - stress.start) / (stress.full - stress.start) * 100));
      const bk = barKey || key;
      const fill = document.querySelector(`.stress-bar-fill[data-climate="${bk}"]`);
      // color the bar red past 60%, orange past 30%, otherwise the zone's native color
      if (fill) { fill.style.width = pct + "%"; fill.style.background = pct > 60 ? "#a84040" : pct > 30 ? "#c4922a" : GROUND_COLORS[key] || "#6b9e6b"; }
      const pctEl = document.querySelector(`.stress-pct[data-climate="${bk}"]`);
      if (pctEl) pctEl.textContent = pct + "%";
    });
}

function initSlider() {
  const slider = document.getElementById("year-slider");
  const yearDisplay = document.getElementById("year-display-number");
  const anomalyDisplay = document.getElementById("year-anomaly-display");

  function getAnomaly(yr) {
    const rec = CLIMATE_DATA.find(d => d.year === yr);
    if (rec) return rec.anomaly;
    // Past 2025 we don't have real data, so we project linearly at +0.022°C/year
    if (yr > 2025) return 1.19 + (yr - 2025) * 0.022;
    return CLIMATE_DATA[0].anomaly;
  }

  function update(yr) {
    const a = getAnomaly(yr);
    yearDisplay.textContent = yr;
    const isProjected = yr > 2025;
    anomalyDisplay.textContent = (a >= 0 ? "+" : "") + a.toFixed(2) + "°C anomaly" + (isProjected ? " (Projected)" : "");
    // CSS classes on year-anomaly drive the color: hot = red, cool = blue
    anomalyDisplay.className = "year-anomaly " + (a > 0.5 ? "hot" : a < 0 ? "cool" : "");
    updateSliderGarden(a);
  }

  slider.addEventListener("input", function () { update(+this.value); });
  update(1900); // initialize to match the slider's default position
}

function initConsequences() {
  // stagger the card entrance animations by 110ms each so they cascade in
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => { if (e.isIntersecting) setTimeout(() => e.target.classList.add("visible"), i * 110); });
  }, { threshold: 0.15 });
  document.querySelectorAll(".consequence-card").forEach(c => obs.observe(c));
}

function initScrollFadeIn() {
  // any element with .fade-in-section starts invisible
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("is-visible"); });
  }, { threshold: 0.08 });
  document.querySelectorAll(".fade-in-section").forEach(el => obs.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  buildGarden();
  buildTempChart();
  buildSliderGarden();
  initSlider();
  initConsequences();
  initScrollFadeIn();
});
