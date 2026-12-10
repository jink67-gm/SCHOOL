/* =====================================================================
   map-island.js — 🏝️ 무인도 맵 (맵 크기·충돌 규칙은 학교 맵과 같음)

   ▸ 걸을 수 있는 곳 = 장소(ROOMS) + 오솔길(CORRIDORS) + 덩굴 문(DOORS)
     나머지는 빽빽한 정글 · 바위 · 바다라서 지나갈 수 없습니다.
   ▸ 장소 id 는 maps.js 의 무인도 미션 정보(missionDefs)와 같게
   ▸ 직접 그린 그림을 쓰고 싶으면 assets/images/map-island.png (2800×1900)
   ===================================================================== */

GameMap.registerMap("island", (() => {
  const { R } = GameMap.API;

  // ═════════════ 무인도 = 여러 섬이 흩어진 군도 (맵 크기 3600×2600) ═════════════
  //  ▸ 장소마다 따로 떨어진 섬 · 섬과 섬은 바다 위 길(다리 · 모래톱 · 징검돌 · 돌둑길)로 연결
  //  ▸ 등대는 먼 바다의 작은 섬 → 구불구불한 돌둑길을 건너야 함
  const SIZE = { W: 3600, H: 2600 };
  const COAST = 60;                     // 섬 둘레 모래사장 폭 (걸을 수 없음)
  // 섬 [id, 가운데 x, y, 가로 반지름, 세로 반지름, 모양 씨앗]
  const ISLES = [
    ["camp", 1650, 1280, 430, 320, 1], ["jungle", 720, 520, 520, 330, 2], ["spring", 1900, 440, 380, 260, 3],
    ["lighthouse", 3230, 400, 270, 240, 4], ["radio", 2960, 1250, 380, 330, 5], ["treasure", 2900, 2120, 430, 300, 6],
    ["beach", 1750, 2200, 520, 280, 7], ["cave", 620, 1990, 430, 330, 8], ["shipwreck", 380, 1240, 300, 200, 9],
  ];
  // 울퉁불퉁한 섬 둘레 (씨앗마다 다른 모양)
  const blob = ([, cx, cy, rx, ry, s]) => Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * Math.PI * 2, k = 1 + 0.11 * Math.sin(3 * a + s * 1.7) + 0.07 * Math.sin(5 * a + s * 2.9) + 0.04 * Math.sin(9 * a + s);
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  });
  const LANDS = ISLES.map((I) => ({ id: I[0], pts: blob(I) }));
  // 바다 위 길 [id, 종류, 출발 섬, 도착 섬, 꺾이는 점들] — 양 끝 구간은 가로/세로로
  //   종류: wood 나무다리 · rope 흔들다리 · sand 모래톱 · stone 돌둑길 · steps 징검돌 · deck 판자길
  const PATHS = [
    ["p1", "wood", "camp", "jungle", [[1340, 1180], [1080, 1180], [1080, 780]]],
    ["p2", "sand", "camp", "spring", [[1700, 1020], [1700, 850], [1850, 850], [1850, 620]]],
    ["p3", "stone", "spring", "lighthouse", [[2220, 440], [2450, 440], [2450, 230], [2700, 230], [2700, 470], [3020, 470]]],
    ["p4", "rope", "camp", "radio", [[2010, 1300], [2640, 1300]]],
    ["p5", "steps", "radio", "treasure", [[2960, 1520], [2960, 1700], [2860, 1700], [2860, 1880]]],
    ["p6", "wood", "camp", "beach", [[1600, 1540], [1600, 1780], [1720, 1780], [1720, 1980]]],
    ["p7", "sand", "beach", "cave", [[1290, 2250], [1110, 2250], [1110, 2080], [960, 2080]]],
    ["p8", "deck", "cave", "shipwreck", [[460, 1640], [460, 1520], [380, 1520], [380, 1400]]],
    ["p9", "deck", "shipwreck", "jungle", [[620, 1160], [700, 1160], [700, 960], [640, 960], [640, 860]]],
    ["p10", "steps", "beach", "treasure", [[2210, 2290], [2340, 2290], [2340, 2150], [2520, 2150]]],
  ];
  const PATH_W = 96;
  // 섬 안의 나무 무리 (걸을 수 없음)
  const CLUMPS = [[560, 470, 60], [940, 420, 50], [1840, 1380, 45], [2000, 360, 40], [3050, 1120, 55], [2780, 2050, 50], [1950, 2150, 45], [520, 2050, 60], [760, 1820, 40]];

  const inPoly = (x, y, P) => {
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const [xi, yi] = P[i], [xj, yj] = P[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const segD = (px, py, ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    const t = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)) : 0;
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  };
  const edgeD = (x, y, P) => { let m = Infinity; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; m = Math.min(m, segD(x, y, a[0], a[1], b[0], b[1])); } return m; };
  const landAt = (x, y) => LANDS.find((L) => inPoly(x, y, L.pts)) || null;
  const onPath = (x, y) => PATHS.some(([, , , , P]) => { for (let i = 0; i < P.length - 1; i++) if (segD(x, y, P[i][0], P[i][1], P[i + 1][0], P[i + 1][1]) < PATH_W / 2) return true; return false; });
  const inClump = (x, y) => CLUMPS.some(([cx, cy, r]) => Math.hypot(x - cx, y - cy) < r);
  // 칸 종류: 0 바다 · 1 바닷가 모래 · 2 숲 · 3 걷는 땅 · 4 바다 위 길
  let KIND = null, KCOLS = 0;
  function computeKinds() {
    const C = GameMap.CELL; KCOLS = SIZE.W / C; const rows = SIZE.H / C;
    KIND = new Uint8Array(KCOLS * rows);
    for (let cy = 0; cy < rows; cy++) for (let cx = 0; cx < KCOLS; cx++) {
      const x = cx * C + C / 2, y = cy * C + C / 2, L = landAt(x, y);
      let k;
      if (L) k = inClump(x, y) ? 2 : edgeD(x, y, L.pts) < COAST ? (onPath(x, y) ? 3 : 1) : 3;
      else k = onPath(x, y) ? 4 : 0;
      KIND[cy * KCOLS + cx] = k;
    }
  }
  const kindAt = (x, y) => { const C = GameMap.CELL; const cx = Math.floor(x / C), cy = Math.floor(y / C); return cx < 0 || cy < 0 || cx >= KCOLS ? 0 : KIND[cy * KCOLS + cx] || 0; };

  function data() {
    computeKinds();
    const NAMES = { camp: "모닥불 캠프", jungle: "열대 정글", spring: "샘물", lighthouse: "등대", radio: "무전기 오두막", treasure: "보물 지도 바위", beach: "해변", cave: "동굴", shipwreck: "난파선" };
    const FL = { camp: "sand", jungle: "grass", spring: "grass2", lighthouse: "rock", radio: "hut", treasure: "rock2", beach: "sand2", cave: "cave", shipwreck: "deck" };
    const ROOMS = ISLES.map(([id, cx, cy, rx, ry]) => ({ id, name: NAMES[id], floor: FL[id], ...R(cx - rx * 1.2, cy - ry * 1.2, cx + rx * 1.2, cy + ry * 1.2), lx: cx, ly: cy + ry * 0.72 }));
    const CORRIDORS = PATHS.map(([id, kind, , , P]) => {
      const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
      return { id, name: kind === "stone" ? "돌둑길" : kind === "rope" ? "흔들다리" : kind === "sand" ? "모래톱" : kind === "steps" ? "징검돌" : "나무다리",
               ...R(Math.min(...xs) - PATH_W / 2, Math.min(...ys) - PATH_W / 2, Math.max(...xs) + PATH_W / 2, Math.max(...ys) + PATH_W / 2) };
    });
    // 덩굴 문: 길이 섬에 닿는 곳 (캠프 쪽 제외) — 방해꾼 「문 잠금」 때 그 길이 막힘
    const DOORS = [];
    PATHS.forEach(([id, , from, to, P]) => {
      [[to, P[P.length - 1], P[P.length - 2]], [from, P[0], P[1]]].forEach(([isle, end, next]) => {
        if (isle === "camp") return;
        const L = LANDS.find((l) => l.id === isle);
        const dx = Math.sign(next[0] - end[0]), dy = Math.sign(next[1] - end[1]);
        let x = end[0], y = end[1];
        for (let k = 0; k < 400 && inPoly(x, y, L.pts); k++) { x += dx * 5; y += dy * 5; }
        x -= dx * 30; y -= dy * 30;                                        // 섬 안쪽 바닷가에 문
        const h = PATH_W / 2 + 6;
        DOORS.push({ id: `d_${id}_${isle}`, room: isle, ...(dx ? R(x - 20, y - h, x + 20, y + h) : R(x - h, y - 20, x + h, y + 20)) });
      });
    });

    const FURNITURE = [];
    const F = (type, x1, y1, x2, y2, solid = true, extra = {}) => FURNITURE.push({ type, ...R(x1, y1, x2, y2), solid, ...extra });
    const T = (type, cx, cy, r = 18, solid = true) => F(type, cx - r, cy - r, cx + r, cy + r, solid);
    PATHS.forEach(([id, kind, , , P]) => F("seaPath", 0, 0, 1, 1, false, { kind, pts: P, pw: PATH_W }));

    // 🔥 모닥불 캠프 (가운데 섬 · 긴급회의 · 시작 위치)
    F("campfire", 1610, 1240, 1690, 1320);
    F("tent", 1380, 1060, 1500, 1150, true, { c: "#e5484d" });
    F("tent", 1800, 1060, 1920, 1150, true, { c: "#3e7bfa" });
    F("log", 1560, 1410, 1750, 1438);
    F("log", 1440, 1240, 1466, 1350, true, { v: true });
    F("log", 1840, 1240, 1866, 1350, true, { v: true });
    F("crate", 1350, 1380, 1400, 1430);
    [[1450, 1180], [1860, 1180], [1450, 1460], [1860, 1460]].forEach(([x, y]) => T("tikiTorch", x, y, 12, false));
    // 🌴 열대 정글
    [[400, 420], [620, 300], [860, 330], [1000, 600], [460, 680], [760, 700], [1120, 470]].forEach(([x, y]) => T("palm", x, y));
    F("bush", 700, 470, 790, 520); F("flowers", 820, 520, 960, 570, false);
    F("herbs", 300, 540, 400, 578); T("coconuts", 980, 760, 18, false); T("parrot", 620, 284, 12, false);
    F("waterfall", 860, 330, 1040, 480);   // 폭포 웅덩이는 들어갈 수 없음
    // 💧 샘물
    F("pond", 1800, 340, 2010, 490); T("rock", 1680, 470, 22); T("rock", 2100, 520, 20); F("bucket", 2040, 330, 2074, 368);
    // 🗼 등대 (먼 바다의 작은 섬)
    F("lighthouse", 3200, 250, 3380, 430); T("rock", 3080, 300, 24); F("generator", 3050, 500, 3140, 558);
    // 📻 무전기 오두막
    F("radioDesk", 2900, 1060, 3080, 1120); F("antenna", 3110, 1060, 3150, 1100);
    F("hammock", 2780, 1360, 2940, 1408, false); F("crate", 3150, 1300, 3220, 1366);
    // 🗺️ 보물 지도 바위
    F("bigRock", 2830, 2000, 3050, 2160); F("xmark", 3020, 2250, 3100, 2330, false); F("chest", 2650, 2180, 2730, 2240); T("rock", 3150, 1990, 22);
    // 🏖️ 해변 (바다를 바라보는 모래밭)
    F("sos", 1520, 2150, 1820, 2250, false); F("umbrella", 1900, 2080, 1980, 2160);
    F("raft", 1360, 2060, 1530, 2145, false); F("footprints", 1880, 2250, 2060, 2310, false);
    T("crab", 1450, 2320, 14, false); T("crab", 2100, 2200, 14, false); T("turtle", 1650, 2350, 20, false); T("bottle", 2150, 2330, 12, false);
    F("boat", 1700, 2520, 1880, 2600, false);
    // 🦇 동굴
    [[480, 1780], [760, 2000], [560, 2180], [820, 2160], [400, 1980]].forEach(([x, y]) => T("stalagmite", x, y, 22));
    F("painting", 520, 1680, 760, 1696, false); F("glowMush", 640, 1880, 720, 1940, false);
    // ⚓ 난파선
    F("hull", 220, 1110, 500, 1240); F("mast", 500, 1120, 600, 1150, false);
    F("barrel", 150, 1170, 195, 1215); F("barrel", 160, 1225, 205, 1270); F("crate", 470, 1300, 530, 1350);

    // 미션 장치 위치 (섬마다 3곳)
    const DEVICE_SPOTS = {
      jungle:     [{ x: 500, y: 560 },  { x: 900, y: 640 }, { x: 760, y: 380 }],
      shipwreck:  [{ x: 380, y: 1300 }, { x: 570, y: 1240 }, { x: 230, y: 1300 }],
      cave:       [{ x: 640, y: 1760 }, { x: 920, y: 1980 }, { x: 680, y: 2140 }],
      spring:     [{ x: 1700, y: 380 }, { x: 2140, y: 420 }, { x: 1950, y: 600 }],
      lighthouse: [{ x: 3080, y: 420 }, { x: 3250, y: 500 }, { x: 3150, y: 330 }],
      radio:      [{ x: 2720, y: 1200 }, { x: 3200, y: 1180 }, { x: 3020, y: 1460 }],
      treasure:   [{ x: 2620, y: 2080 }, { x: 3180, y: 2100 }, { x: 2820, y: 2290 }],
      beach:      [{ x: 1380, y: 2230 }, { x: 2080, y: 2250 }, { x: 1800, y: 2080 }],
    };
    // 🕳️ 비밀 땅굴 (지름길)
    const PORTALS = [
      { id: "t1a", x: 470, y: 2110, to: "t1b", label: "등대", c: "#ffb347" },
      { id: "t1b", x: 3370, y: 480, to: "t1a", label: "동굴", c: "#ffb347" },
      { id: "t2a", x: 340, y: 600, to: "t2b", label: "보물 지도 바위", c: "#7fffd4" },
      { id: "t2b", x: 3200, y: 2120, to: "t2a", label: "열대 정글", c: "#7fffd4" },
    ].map((p) => ({ ...p, icon: "🕳️" }));
    PORTALS.forEach((p) => F("tunnel", p.x - 32, p.y - 32, p.x + 32, p.y + 32, false, { c: p.c, label: p.label }));

    return { ROOMS, CORRIDORS, DOORS, FURNITURE, DEVICE_SPOTS, PORTALS, COURTYARDS: [], SPAWN: { x: 1650, y: 1280, rad: 130 },
             walkFn: (x, y) => { const k = kindAt(x, y); return k === 3 || k === 4; } };
  }

  // ── 바닥 무늬 ──
  const FLOORS = {
    sand:   { base: "#dcbd80", dots: "#c9a764", ripple: "#e8cc92" },
    sand2:  { base: "#e6c98c", dots: "#d1b071", ripple: "#f1d9a4" },
    grass:  { base: "#5a9444", dots: "#4c833a", blades: "#6fae57" },
    grass2: { base: "#63a04c", dots: "#548c40", blades: "#78b85e" },
    rock:   { base: "#868c95", dots: "#737982", cracks: "#6a7079" },
    rock2:  { base: "#938b7e", dots: "#80796c", cracks: "#766f63" },
    deck:   { base: "#93693f", plank: "#704f2f" },
    hut:    { base: "#a27a52", plank: "#7f5d3c" },
    cave:   { base: "#4d475c", dots: "#3f3a4e", cracks: "#38334a" },
  };
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return (h ^ (h >>> 16)) >>> 0; };
  function texture(g, s, x0, y0, x1, y1) {
    const grid = (step, fn) => { for (let gy = Math.floor(y0 / step) * step; gy < y1; gy += step) for (let gx = Math.floor(x0 / step) * step; gx < x1; gx += step) fn(gx, gy, hash(gx, gy)); };
    if (s.plank) {
      g.strokeStyle = s.plank; g.lineWidth = 3;
      for (let y = Math.floor(y0 / 26) * 26; y < y1; y += 26) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
      g.lineWidth = 2;
      for (let y = Math.floor(y0 / 26) * 26; y < y1; y += 26) { const row = Math.round(y / 26); for (let x = Math.floor(x0 / 140) * 140 + (row % 2) * 70; x < x1; x += 140) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 26); g.stroke(); } }
    }
    if (s.dots) { g.fillStyle = s.dots; grid(26, (gx, gy, h) => { if (h % 3) g.fillRect(gx + (h % 22), gy + ((h >>> 6) % 22), 3, 3); }); }
    if (s.ripple) { g.strokeStyle = s.ripple; g.lineWidth = 2; for (let y = Math.floor(y0 / 46) * 46 + 20; y < y1; y += 46) { g.beginPath(); for (let x = Math.floor(x0 / 20) * 20; x <= x1; x += 20) g.lineTo(x, y + Math.sin((x + y) / 40) * 5); g.stroke(); } }
    if (s.blades) { g.strokeStyle = s.blades; g.lineWidth = 2; grid(36, (gx, gy, h) => { if (h % 2) return; const x = gx + (h % 30), y = gy + ((h >>> 7) % 30); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y - 8); g.moveTo(x, y); g.lineTo(x + 3, y - 8); g.stroke(); }); }
    if (s.cracks) { g.strokeStyle = s.cracks; g.lineWidth = 2; grid(96, (gx, gy, h) => { if (h % 3 === 0) return; const x = gx + (h % 60), y = gy + ((h >>> 8) % 60); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18, y + 8); g.lineTo(x + 26, y + 24); g.stroke(); }); }
  }
  // 섬 둘레를 부드러운 곡선으로
  function smooth(pts, grow = 0, cx = 0, cy = 0) {
    const P = new Path2D(), n = pts.length;
    const q = pts.map(([x, y]) => { if (!grow) return [x, y]; const d = Math.hypot(x - cx, y - cy) || 1; return [x + ((x - cx) / d) * grow, y + ((y - cy) / d) * grow]; });
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const m0 = mid(q[n - 1], q[0]); P.moveTo(m0[0], m0[1]);
    for (let i = 0; i < n; i++) { const m = mid(q[i], q[(i + 1) % n]); P.quadraticCurveTo(q[i][0], q[i][1], m[0], m[1]); }
    P.closePath(); return P;
  }

  // ── 그리기: 바다 → 바다 위 길 → 섬(얕은 물 · 모래) → 장소 바닥 → 나무 → 물건 → 이름 ──
  function paint(g, api) {
    const { W, H, CELL, isWalkCell, ROOMS, FURNITURE, roundRect } = api;
    const COLS = W / CELL, ROWS = H / CELL;
    const sea = g.createLinearGradient(0, 0, 0, H);
    sea.addColorStop(0, "#0f5a88"); sea.addColorStop(1, "#0a3a5e");
    g.fillStyle = sea; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(160,220,255,0.2)"; g.lineWidth = 3;
    for (let y = 30; y < H; y += 70) for (let x = (y % 140) / 2; x < W; x += 180) { g.beginPath(); g.arc(x, y, 18, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    // 섬 둘레 얕은 물 → 바다 위 길 → 섬 모래
    //  (얕은 물을 길보다 먼저 그려야 다리 끝이 물에 잠겨 보이지 않음)
    LANDS.forEach((L) => {
      const I = ISLES.find((i) => i[0] === L.id);
      g.fillStyle = "rgba(110,215,235,0.35)"; g.fill(smooth(L.pts, 70, I[1], I[2]));
      g.fillStyle = "rgba(150,230,245,0.5)"; g.fill(smooth(L.pts, 32, I[1], I[2]));
    });
    FURNITURE.filter((f) => f.type === "seaPath").forEach((f) => paintThing(g, f, api));
    LANDS.forEach((L) => { g.fillStyle = "#e2c48a"; g.fill(smooth(L.pts)); });
    // 장소 바닥: 섬 안쪽(모래사장 제외)을 둥글게
    LANDS.forEach((L) => {
      const I = ISLES.find((i) => i[0] === L.id), r = ROOMS.find((x) => x.id === L.id), s = FLOORS[r.floor];
      g.save(); g.clip(smooth(L.pts, -COAST + 6, I[1], I[2]));
      g.fillStyle = s.base; g.fillRect(r.x, r.y, r.w, r.h); texture(g, s, r.x, r.y, r.x + r.w, r.y + r.h);
      g.restore();
    });
    // 나무 무리
    for (let cy = 0; cy < ROWS; cy += 2) for (let cx = 0; cx < COLS; cx += 2) {
      if (KIND[cy * COLS + cx] !== 2) continue;
      const x = cx * CELL + ((cx * 13 + cy * 7) % 10), y = cy * CELL + ((cx * 5 + cy * 11) % 10), r = 22 + ((cx * 31 + cy * 17) % 10);
      g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.arc(x + 5, y + 7, r, 0, 7); g.fill();
      g.fillStyle = (cx + cy) % 4 === 0 ? "#2f7a43" : "#28683a"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = "rgba(120,200,110,0.25)"; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.35, r * 0.45, 0, 7); g.fill();
    }
    // 섬 바닷가를 따라 야자수 몇 그루 (모래사장 위 · 걷는 길은 피함)
    LANDS.forEach((L, li) => L.pts.forEach((p, i) => {
      if ((i + li) % 5) return;
      const I = ISLES.find((x) => x[0] === L.id), d = Math.hypot(p[0] - I[1], p[1] - I[2]) || 1;
      const x = p[0] - ((p[0] - I[1]) / d) * 30, y = p[1] - ((p[1] - I[2]) / d) * 30;
      if (onPath(x, y)) return;
      paintThing(g, { type: "palm", x: x - 18, y: y - 18, w: 36, h: 36 }, api);
    }));
    FURNITURE.filter((f) => !f.solid && f.type !== "seaPath").forEach((f) => paintThing(g, f, api));
    FURNITURE.filter((f) => f.solid).forEach((f) => paintThing(g, f, api));
    g.textAlign = "center"; g.textBaseline = "middle";
    ROOMS.forEach((r) => {
      g.font = "bold 24px 'Jua', 'Noto Sans KR', sans-serif";
      const tw = g.measureText(r.name).width + 32, lx = r.lx, ly = r.ly;
      g.fillStyle = "rgba(0,0,0,0.3)"; roundRect(g, lx - tw / 2 + 3, ly - 14, tw, 34, 8); g.fill();
      g.fillStyle = "#8a5a2e"; roundRect(g, lx - tw / 2, ly - 17, tw, 34, 8); g.fill();
      g.strokeStyle = "#5b3a1c"; g.lineWidth = 2; roundRect(g, lx - tw / 2, ly - 17, tw, 34, 8); g.stroke();
      g.fillStyle = "#fff3d6"; g.fillText(r.name, lx, ly);
    });
  }

  // ── 물건 그리기 ──
  function paintThing(g, f, api) {
    const { box, roundRect } = api;
    const { x, y, w, h } = f;
    const cx = x + w / 2, cy = y + h / 2;
    const shadow = (rx, ry) => { g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(cx + 4, cy + 8, rx, ry, 0, 0, 7); g.fill(); };
    switch (f.type) {
      case "campfire": {
        shadow(46, 38);
        g.fillStyle = "#6b6b6b";
        for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; g.beginPath(); g.arc(cx + Math.cos(a) * 36, cy + Math.sin(a) * 30, 9, 0, 7); g.fill(); }
        g.fillStyle = "#5b3a1c"; g.save(); g.translate(cx, cy);
        [0.6, -0.6].forEach((a) => { g.rotate(a); g.fillRect(-28, -5, 56, 10); g.rotate(-a); });
        g.restore();
        g.fillStyle = "#ff8a1f"; g.beginPath(); g.moveTo(cx - 20, cy + 8); g.quadraticCurveTo(cx - 14, cy - 30, cx, cy - 38); g.quadraticCurveTo(cx + 14, cy - 30, cx + 20, cy + 8); g.closePath(); g.fill();
        g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(cx - 10, cy + 8); g.quadraticCurveTo(cx - 6, cy - 14, cx, cy - 20); g.quadraticCurveTo(cx + 6, cy - 14, cx + 10, cy + 8); g.closePath(); g.fill();
        return true;
      }
      case "tent":
        shadow(w / 2, h / 2.6);
        g.fillStyle = f.c; g.beginPath(); g.moveTo(x, y + h); g.lineTo(cx, y); g.lineTo(x + w, y + h); g.closePath(); g.fill();
        g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.moveTo(cx, y); g.lineTo(x + w, y + h); g.lineTo(cx, y + h); g.closePath(); g.fill();
        g.fillStyle = "#2a1a10"; g.beginPath(); g.moveTo(cx - 14, y + h); g.lineTo(cx, y + h - 36); g.lineTo(cx + 14, y + h); g.closePath(); g.fill();
        return true;
      case "log":
        box(g, f, "#8a5a2e", "#5b3a1c", 10);
        g.strokeStyle = "#5b3a1c"; g.lineWidth = 2;
        if (f.v) { for (let yy = y + 20; yy < y + h; yy += 26) { g.beginPath(); g.moveTo(x + 4, yy); g.lineTo(x + w - 4, yy); g.stroke(); } }
        else { for (let xx = x + 26; xx < x + w; xx += 34) { g.beginPath(); g.moveTo(xx, y + 4); g.lineTo(xx, y + h - 6); g.stroke(); } }
        return true;
      case "crate":
        box(g, f, "#b98a4e", "#7d5a30", 3);
        g.strokeStyle = "#7d5a30"; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 4, y + 4); g.lineTo(x + w - 4, y + h - 8); g.moveTo(x + w - 4, y + 4); g.lineTo(x + 4, y + h - 8); g.stroke();
        return true;
      case "barrel":
        shadow(w / 2, h / 2.4);
        g.fillStyle = "#8a5a2e"; g.beginPath(); g.arc(cx, cy, w / 2, 0, 7); g.fill();
        g.strokeStyle = "#3d2a18"; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, w / 2 - 4, 0, 7); g.stroke();
        g.fillStyle = "#a4703f"; g.beginPath(); g.arc(cx, cy, w / 2 - 9, 0, 7); g.fill();
        return true;
      case "palm": {
        g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(cx + 10, cy + 14, 46, 30, 0, 0, 7); g.fill();
        g.fillStyle = "#7a5332"; g.beginPath(); g.arc(cx, cy, 14, 0, 7); g.fill();
        g.fillStyle = "#2f8a46";
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + 0.3;
          g.beginPath(); g.ellipse(cx + Math.cos(a) * 26, cy + Math.sin(a) * 26, 30, 11, a, 0, 7); g.fill();
        }
        g.fillStyle = "#45a85c"; g.beginPath(); g.arc(cx, cy, 12, 0, 7); g.fill();
        g.fillStyle = "#6b4a2a"; [[-6, 4], [6, 4], [0, -6]].forEach(([dx, dy]) => { g.beginPath(); g.arc(cx + dx, cy + dy, 5, 0, 7); g.fill(); });
        return true;
      }
      case "bush":
        shadow(w / 2, h / 2);
        g.fillStyle = "#2f7a43";
        for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(x + 18 + i * ((w - 36) / 3), cy + (i % 2 ? -6 : 6), 24, 0, 7); g.fill(); }
        return true;
      case "flowers":
        ["#ff6b9a", "#ffd23f", "#ffffff", "#b388ff"].forEach((c, i) => {
          g.fillStyle = c;
          for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(x + ((k * 37 + i * 23) % w), y + ((k * 53 + i * 31) % h), 5, 0, 7); g.fill(); }
        });
        return true;
      case "herbs":
        box(g, f, "#7b5a3a", "#55391f", 6);
        g.fillStyle = "#6fcf5a"; for (let xx = x + 14; xx < x + w - 6; xx += 20) { g.beginPath(); g.arc(xx, y + 14, 9, 0, 7); g.fill(); }
        return true;
      case "pond": {
        g.fillStyle = "#6b6f76"; g.beginPath(); g.ellipse(cx, cy, w / 2 + 8, h / 2 + 8, 0, 0, 7); g.fill();
        const gr = g.createRadialGradient(cx - 20, cy - 20, 10, cx, cy, w / 2);
        gr.addColorStop(0, "#7fe3ff"); gr.addColorStop(1, "#1f8fc4");
        g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, w / 2, h / 2, 0, 0, 7); g.fill();
        g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = 2;
        [30, 55].forEach((r) => { g.beginPath(); g.ellipse(cx + 20, cy + 10, r, r * 0.6, 0, 0, 7); g.stroke(); });
        return true;
      }
      case "rock": case "bigRock":
        shadow(w / 2, h / 2.4);
        g.fillStyle = f.type === "bigRock" ? "#7a7468" : "#80868f";
        g.beginPath(); g.ellipse(cx, cy, w / 2, h / 2, 0.2, 0, 7); g.fill();
        g.fillStyle = "rgba(255,255,255,0.15)"; g.beginPath(); g.ellipse(cx - w / 8, cy - h / 6, w / 4, h / 5, 0.2, 0, 7); g.fill();
        if (f.type === "bigRock") {
          g.fillStyle = "#f1e3c0"; roundRect(g, cx - 50, cy - 34, 100, 64, 6); g.fill();
          g.strokeStyle = "#8a5a2e"; g.lineWidth = 3; g.setLineDash([8, 6]);
          g.beginPath(); g.moveTo(cx - 38, cy + 18); g.quadraticCurveTo(cx - 10, cy - 30, cx + 30, cy - 8); g.stroke(); g.setLineDash([]);
          g.strokeStyle = "#e5484d"; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + 22, cy - 16); g.lineTo(cx + 38, cy); g.moveTo(cx + 38, cy - 16); g.lineTo(cx + 22, cy); g.stroke();
        }
        return true;
      case "bucket":
        box(g, f, "#a4703f", "#6e4a28", 8);
        g.fillStyle = "#4cc9f0"; g.beginPath(); g.ellipse(cx, y + 12, w / 2 - 6, 7, 0, 0, 7); g.fill();
        return true;
      case "lighthouse": {
        shadow(w / 2, h / 2.6);
        g.fillStyle = "#e9edf2"; g.beginPath(); g.arc(cx, cy, w / 2 - 6, 0, 7); g.fill();
        g.strokeStyle = "#e5484d"; g.lineWidth = 16;
        [w / 2 - 22, w / 2 - 54].forEach((r) => { g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); });
        g.fillStyle = "#2a3140"; g.beginPath(); g.arc(cx, cy, 26, 0, 7); g.fill();
        g.fillStyle = "#ffe066"; g.beginPath(); g.arc(cx, cy, 16, 0, 7); g.fill();
        g.fillStyle = "rgba(255,224,102,0.18)"; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 260, -2.6, -2.0); g.closePath(); g.fill();
        return true;
      }
      case "generator":
        box(g, f, "#5d6878", "#39414b", 4);
        g.fillStyle = "#ffd23f"; g.fillRect(x + 10, y + 10, 18, 18);
        g.fillStyle = "#39d98a"; g.fillRect(x + w - 22, y + 12, 8, 8);
        return true;
      case "hull": {
        g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(cx + 6, cy + 10, w / 2, h / 2, -0.15, 0, 7); g.fill();
        g.save(); g.translate(cx, cy); g.rotate(-0.15);
        g.fillStyle = "#5b3a1c"; g.beginPath(); g.moveTo(-w / 2, -h / 2 + 10); g.lineTo(w / 2 - 30, -h / 2); g.quadraticCurveTo(w / 2 + 20, 0, w / 2 - 30, h / 2); g.lineTo(-w / 2, h / 2 - 10); g.closePath(); g.fill();
        g.fillStyle = "#8a5a2e"; g.beginPath(); g.moveTo(-w / 2 + 12, -h / 2 + 22); g.lineTo(w / 2 - 40, -h / 2 + 14); g.quadraticCurveTo(w / 2, 0, w / 2 - 40, h / 2 - 14); g.lineTo(-w / 2 + 12, h / 2 - 22); g.closePath(); g.fill();
        g.strokeStyle = "#5b3a1c"; g.lineWidth = 3;
        for (let yy = -h / 2 + 40; yy < h / 2 - 20; yy += 22) { g.beginPath(); g.moveTo(-w / 2 + 14, yy); g.lineTo(w / 2 - 50, yy); g.stroke(); }
        g.fillStyle = "#1a1208"; g.beginPath(); g.arc(30, 10, 16, 0, 7); g.fill();   // 구멍
        g.restore();
        return true;
      }
      case "mast":
        g.save(); g.translate(cx, cy); g.rotate(0.35);
        g.fillStyle = "#6e4a28"; g.fillRect(-w / 2, -6, w, 12);
        g.fillStyle = "rgba(240,235,220,0.85)"; g.beginPath(); g.moveTo(-20, -6); g.lineTo(30, -6); g.lineTo(10, -50); g.closePath(); g.fill();
        g.restore();
        return true;
      case "radioDesk":
        box(g, f, "#9c7048", "#6a4a2e", 4);
        g.fillStyle = "#2a3140"; roundRect(g, x + 14, y + 8, 70, 34, 4); g.fill();
        g.fillStyle = "#39d98a"; g.fillRect(x + 22, y + 14, 30, 10);
        g.fillStyle = "#e5484d"; g.beginPath(); g.arc(x + 70, y + 26, 6, 0, 7); g.fill();
        g.fillStyle = "#f1eee6"; g.fillRect(x + 110, y + 12, 40, 28);
        return true;
      case "antenna":
        g.strokeStyle = "#c9ced6"; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy + 16); g.lineTo(cx, cy - 26); g.stroke();
        g.strokeStyle = "rgba(76,201,240,0.6)"; g.lineWidth = 2;
        [12, 22].forEach((r) => { g.beginPath(); g.arc(cx, cy - 26, r, -2.4, -0.7); g.stroke(); });
        return true;
      case "hammock":
        g.strokeStyle = "#6e4a28"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, cy); g.lineTo(x + w, cy); g.stroke();
        g.fillStyle = "#ffb347"; g.beginPath(); g.moveTo(x + 14, cy - 12); g.quadraticCurveTo(cx, cy + 26, x + w - 14, cy - 12); g.lineTo(x + w - 14, cy + 4); g.quadraticCurveTo(cx, cy + 34, x + 14, cy + 4); g.closePath(); g.fill();
        return true;
      case "stalagmite":
        shadow(w / 2, h / 3);
        g.fillStyle = "#6a6280"; g.beginPath(); g.moveTo(x, y + h); g.lineTo(cx, y - 6); g.lineTo(x + w, y + h); g.closePath(); g.fill();
        g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.moveTo(cx - 4, y + h - 6); g.lineTo(cx, y + 4); g.lineTo(cx + 6, y + h - 6); g.closePath(); g.fill();
        return true;
      case "painting":
        g.fillStyle = "rgba(255,180,120,0.75)";
        for (let i = 0; i < 6; i++) { const px = x + 20 + i * 40; g.beginPath(); g.arc(px, y + 8, 4, 0, 7); g.fill(); g.fillRect(px - 1, y + 10, 2, 8); }
        return true;
      case "glowMush":
        [[14, 30, 12], [40, 18, 15], [62, 40, 10]].forEach(([dx, dy, r]) => {
          g.fillStyle = "rgba(120,255,220,0.25)"; g.beginPath(); g.arc(x + dx, y + dy, r + 10, 0, 7); g.fill();
          g.fillStyle = "#7fffd4"; g.beginPath(); g.arc(x + dx, y + dy, r, Math.PI, 0); g.fill();
          g.fillStyle = "#d9fff3"; g.fillRect(x + dx - 2, y + dy, 4, 10);
        });
        return true;
      case "sos":
        g.fillStyle = "rgba(120,110,100,0.85)";
        const letter = (ox, pts) => pts.forEach(([px, py]) => { g.beginPath(); g.arc(x + ox + px, y + py, 9, 0, 7); g.fill(); });
        letter(10, [[60, 10], [30, 10], [10, 25], [25, 50], [55, 55], [65, 75], [45, 92], [12, 92]]);
        letter(110, [[40, 10], [12, 30], [8, 60], [25, 90], [55, 90], [72, 60], [68, 30]]);
        letter(210, [[60, 10], [30, 10], [10, 25], [25, 50], [55, 55], [65, 75], [45, 92], [12, 92]]);
        return true;
      case "umbrella":
        shadow(w / 2, h / 2.6);
        ["#e5484d", "#ffffff"].forEach((c, k) => {
          for (let i = k; i < 8; i += 2) { g.fillStyle = c; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, w / 2, (i / 8) * Math.PI * 2, ((i + 1) / 8) * Math.PI * 2); g.closePath(); g.fill(); }
        });
        g.fillStyle = "#6e4a28"; g.beginPath(); g.arc(cx, cy, 5, 0, 7); g.fill();
        return true;
      case "boat":
        shadow(w / 2, h / 2.4);
        g.fillStyle = "#c0592b"; g.beginPath(); g.ellipse(cx, cy, w / 2, h / 2, 0, 0, 7); g.fill();
        g.fillStyle = "#e8c48c"; g.beginPath(); g.ellipse(cx, cy, w / 2 - 10, h / 2 - 10, 0, 0, 7); g.fill();
        g.fillStyle = "#8a5a2e"; g.fillRect(cx - 4, y + 10, 8, h - 20); g.fillRect(cx - 50, cy - 3, 100, 6);
        return true;
      case "shell":
        g.fillStyle = "#ffd6e0"; g.beginPath(); g.arc(cx, cy, w / 2, Math.PI, 0); g.fill();
        g.strokeStyle = "#e8a0b0"; g.lineWidth = 2; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + i * 7, cy - 14); g.stroke(); }
        return true;
      case "xmark":
        g.strokeStyle = "#e5484d"; g.lineWidth = 10; g.lineCap = "round";
        g.beginPath(); g.moveTo(x + 10, y + 10); g.lineTo(x + w - 10, y + h - 10); g.moveTo(x + w - 10, y + 10); g.lineTo(x + 10, y + h - 10); g.stroke();
        g.lineCap = "butt";
        return true;
      case "tunnel": {
        // 나무 사다리가 걸친 땅굴 입구 + 주변 흙 · 행선지 팻말
        g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(cx + 3, cy + 6, 34, 26, 0, 0, 7); g.fill();
        g.fillStyle = "#7a5332"; g.beginPath(); g.ellipse(cx, cy, 34, 28, 0, 0, 7); g.fill();
        g.fillStyle = "#5b3a1c"; g.beginPath(); g.ellipse(cx, cy, 27, 21, 0, 0, 7); g.fill();
        const hg = g.createRadialGradient(cx, cy, 2, cx, cy, 22); hg.addColorStop(0, "#000"); hg.addColorStop(1, "#2a1a0c");
        g.fillStyle = hg; g.beginPath(); g.ellipse(cx, cy, 22, 16, 0, 0, 7); g.fill();
        g.strokeStyle = "#c9a26b"; g.lineWidth = 3;
        g.beginPath(); g.moveTo(cx - 8, cy - 20); g.lineTo(cx - 8, cy + 12); g.moveTo(cx + 8, cy - 20); g.lineTo(cx + 8, cy + 12); g.stroke();
        for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(cx - 8, cy - 14 + k * 8); g.lineTo(cx + 8, cy - 14 + k * 8); g.stroke(); }
        [[-30, -6], [28, 8], [-20, 22], [24, -20]].forEach(([dx, dy]) => { g.fillStyle = "#80868f"; g.beginPath(); g.ellipse(cx + dx, cy + dy, 7, 5, 0.4, 0, 7); g.fill(); });
        g.fillStyle = f.c; g.beginPath(); g.arc(cx + 30, cy - 26, 7, 0, 7); g.fill();    // 짝 표시 색
        g.font = "bold 14px 'Jua', 'Noto Sans KR', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        const t = "🕳️ → " + f.label, tw = g.measureText(t).width + 16;
        g.fillStyle = "rgba(40,24,10,0.85)"; roundRect(g, cx - tw / 2, cy + 36, tw, 22, 11); g.fill();
        g.fillStyle = "#fff3d6"; g.fillText(t, cx, cy + 47);
        return true;
      }
      case "waterfall": {
        // 바위 절벽 · 떨어지는 물 · 물보라 웅덩이
        g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(cx + 6, cy + 10, w / 2, h / 2.2, 0, 0, 7); g.fill();
        g.fillStyle = "#6f747c"; g.beginPath(); g.moveTo(x, y + 60); g.quadraticCurveTo(x + 20, y, cx, y + 8); g.quadraticCurveTo(x + w - 20, y, x + w, y + 60); g.lineTo(x + w, y + 80); g.lineTo(x, y + 80); g.closePath(); g.fill();
        g.fillStyle = "#858b94"; g.beginPath(); g.moveTo(x + 20, y + 50); g.quadraticCurveTo(cx, y + 18, x + w - 20, y + 50); g.lineTo(x + w - 30, y + 70); g.lineTo(x + 30, y + 70); g.closePath(); g.fill();
        const fg = g.createLinearGradient(0, y + 20, 0, y + 110); fg.addColorStop(0, "#d6f6ff"); fg.addColorStop(1, "#4cc9f0");
        g.fillStyle = fg; g.fillRect(cx - 22, y + 18, 44, 92);
        g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 2; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(cx - 15 + k * 10, y + 24); g.lineTo(cx - 15 + k * 10, y + 104); g.stroke(); }
        const pg = g.createRadialGradient(cx, y + h - 34, 6, cx, y + h - 34, 70); pg.addColorStop(0, "#a8ecff"); pg.addColorStop(1, "#2f8fc9");
        g.fillStyle = "#5e646c"; g.beginPath(); g.ellipse(cx, y + h - 34, 76, 34, 0, 0, 7); g.fill();
        g.fillStyle = pg; g.beginPath(); g.ellipse(cx, y + h - 34, 68, 27, 0, 0, 7); g.fill();
        g.fillStyle = "rgba(255,255,255,0.85)"; [[-14, -16, 8], [10, -18, 7], [0, -8, 6], [22, -8, 5], [-24, -6, 5]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(cx + dx, y + h - 34 + dy, r, 0, 7); g.fill(); });
        return true;
      }
      case "fallenLog":
        g.save(); g.translate(cx, cy); g.rotate(-0.25);
        g.fillStyle = "rgba(0,0,0,0.25)"; roundRect(g, -w / 2 + 4, -h / 2 + 6, w, h, h / 2); g.fill();
        g.fillStyle = "#6e4a28"; roundRect(g, -w / 2, -h / 2, w, h, h / 2); g.fill();
        g.strokeStyle = "#4a3018"; g.lineWidth = 2; for (let xx = -w / 2 + 30; xx < w / 2 - 20; xx += 40) { g.beginPath(); g.moveTo(xx, -h / 2 + 6); g.lineTo(xx + 10, h / 2 - 6); g.stroke(); }
        g.fillStyle = "#c9a26b"; g.beginPath(); g.ellipse(w / 2 - 6, 0, 8, h / 2 - 2, 0, 0, 7); g.fill();
        g.strokeStyle = "#8a5a2e"; [4, 9, 14].forEach((r) => { g.beginPath(); g.ellipse(w / 2 - 6, 0, Math.min(r, 7), Math.min(r, h / 2 - 4), 0, 0, 7); g.stroke(); });
        g.fillStyle = "#4f8a3c"; [[-40, -h / 2], [10, -h / 2 + 2], [50, h / 2 - 4]].forEach(([dx, dy]) => { g.beginPath(); g.arc(dx, dy, 8, 0, 7); g.fill(); });
        g.restore();
        return true;
      case "vineArch":
        g.strokeStyle = "#2f7a43"; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y + h); g.quadraticCurveTo(cx, y - 30, x + w, y + h); g.stroke();
        g.strokeStyle = "#3a8c4e"; g.lineWidth = 3;
        for (let k = 1; k < 6; k++) { const px = x + (w * k) / 6, py = y + h - Math.sin((k / 6) * Math.PI) * (h + 20); g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + 6, py + 24, px - 2, py + 44); g.stroke(); g.fillStyle = "#ff6b9a"; g.beginPath(); g.arc(px - 2, py + 44, 4, 0, 7); g.fill(); }
        return true;
      case "raft":
        g.fillStyle = "rgba(0,0,0,0.2)"; g.fillRect(x + 4, y + 6, w - 30, h - 10);
        for (let k = 0; k < 5; k++) { g.fillStyle = k % 2 ? "#9c7048" : "#8a5a2e"; roundRect(g, x, y + k * (h / 5), w - 30 - (k === 4 ? 40 : 0), h / 5 - 3, 6); g.fill(); }
        g.strokeStyle = "#d9c08a"; g.lineWidth = 3; [x + 30, x + w - 70].forEach((lx) => { g.beginPath(); g.moveTo(lx, y); g.lineTo(lx, y + h - 6); g.stroke(); });
        g.fillStyle = "#8a5a2e"; roundRect(g, x + w - 26, y + 20, 24, 10, 4); g.fill(); roundRect(g, x + w - 22, y + 44, 22, 10, 4); g.fill();
        return true;
      case "footprints":
        g.fillStyle = "rgba(150,120,70,0.45)";
        for (let k = 0; k < 7; k++) { const px = x + k * (w / 7), py = y + h / 2 + Math.sin(k * 0.9) * 22 + (k % 2 ? 10 : -10); g.beginPath(); g.ellipse(px, py, 7, 4, 0.3, 0, 7); g.fill(); g.beginPath(); g.arc(px + 8, py - 1, 2.4, 0, 7); g.fill(); }
        return true;
      case "crab":
        g.fillStyle = "#e5484d"; g.beginPath(); g.ellipse(cx, cy, 11, 8, 0, 0, 7); g.fill();
        g.strokeStyle = "#e5484d"; g.lineWidth = 2; [-1, 1].forEach((s) => { for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(cx + s * 8, cy - 2 + k * 3); g.lineTo(cx + s * 15, cy + k * 4); g.stroke(); } g.beginPath(); g.arc(cx + s * 12, cy - 9, 4, 0, 7); g.fill(); });
        g.fillStyle = "#fff"; [-3, 3].forEach((d) => { g.beginPath(); g.arc(cx + d, cy - 7, 2, 0, 7); g.fill(); });
        return true;
      case "turtle":
        g.fillStyle = "#6fb35a"; [[-14, -10], [14, -10], [-14, 10], [14, 10]].forEach(([dx, dy]) => { g.beginPath(); g.ellipse(cx + dx, cy + dy, 6, 4, 0, 0, 7); g.fill(); });
        g.beginPath(); g.arc(cx + 22, cy, 6, 0, 7); g.fill();
        g.fillStyle = "#3f7a3a"; g.beginPath(); g.ellipse(cx, cy, 18, 14, 0, 0, 7); g.fill();
        g.strokeStyle = "#2b5a28"; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, 7, 0, 7); g.stroke();
        for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * 7, cy + Math.sin(a) * 7); g.lineTo(cx + Math.cos(a) * 16, cy + Math.sin(a) * 12); g.stroke(); }
        return true;
      case "bottle":
        g.save(); g.translate(cx, cy); g.rotate(0.6);
        g.fillStyle = "rgba(160,230,200,0.75)"; roundRect(g, -6, -10, 12, 22, 4); g.fill(); g.fillRect(-3, -16, 6, 7);
        g.fillStyle = "#a4703f"; g.fillRect(-3, -19, 6, 4); g.fillStyle = "#f1e3c0"; g.fillRect(-3, -6, 6, 12);
        g.restore();
        return true;
      case "coconuts":
        [[-8, 4], [8, 4], [0, -6], [-14, -4], [14, -4]].forEach(([dx, dy]) => { g.fillStyle = "#6b4a2a"; g.beginPath(); g.arc(cx + dx, cy + dy, 8, 0, 7); g.fill(); g.fillStyle = "#3d2a18"; g.beginPath(); g.arc(cx + dx - 2, cy + dy - 2, 1.5, 0, 7); g.arc(cx + dx + 2, cy + dy - 2, 1.5, 0, 7); g.fill(); });
        return true;
      case "parrot":
        g.fillStyle = "#e5484d"; g.beginPath(); g.ellipse(cx, cy, 7, 10, 0, 0, 7); g.fill();
        g.fillStyle = "#3e7bfa"; g.beginPath(); g.ellipse(cx + 4, cy + 4, 4, 8, 0.4, 0, 7); g.fill();
        g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(cx - 3, cy - 8); g.lineTo(cx - 10, cy - 6); g.lineTo(cx - 4, cy - 4); g.fill();
        g.fillStyle = "#fff"; g.beginPath(); g.arc(cx - 1, cy - 7, 2, 0, 7); g.fill();
        return true;
      case "tikiTorch":
        g.fillStyle = "rgba(255,180,80,0.22)"; g.beginPath(); g.arc(cx, cy, 30, 0, 7); g.fill();
        g.fillStyle = "#6e4a28"; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill();
        g.fillStyle = "#ff8a1f"; g.beginPath(); g.arc(cx, cy - 2, 6, 0, 7); g.fill();
        g.fillStyle = "#ffd23f"; g.beginPath(); g.arc(cx, cy - 3, 3, 0, 7); g.fill();
        return true;
      case "seaPath": {
        // 바다 위 길: 꺾이는 점들을 따라 종류별로 그림
        const P = f.pts, pw = f.pw, kind = f.kind;
        const line = () => { g.beginPath(); P.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); };
        g.lineCap = "round"; g.lineJoin = "round";
        g.strokeStyle = "rgba(150,230,245,0.45)"; g.lineWidth = pw + 50; line(); g.stroke();      // 길 둘레 얕은 물
        g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = pw; g.save(); g.translate(5, 8); line(); g.stroke(); g.restore();
        const along = (step, fn) => { for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], L = Math.hypot(bx - ax, by - ay); for (let t = 0; t <= L; t += step) fn(ax + ((bx - ax) * t) / L, ay + ((by - ay) * t) / L, (bx - ax) / L, (by - ay) / L); } };
        if (kind === "sand") {
          g.strokeStyle = "#e2c48a"; g.lineWidth = pw; line(); g.stroke();
          g.fillStyle = "#cfae72"; along(34, (x, y) => { g.beginPath(); g.arc(x + ((x * 7) % 20) - 10, y + ((y * 3) % 20) - 10, 3, 0, 7); g.fill(); });
        } else if (kind === "stone") {
          g.strokeStyle = "#7d838c"; g.lineWidth = pw; line(); g.stroke();
          along(30, (x, y) => { const h = Math.abs(Math.round(x * 13 + y * 7)); g.fillStyle = h % 2 ? "#959ba4" : "#8a9099"; g.beginPath(); g.ellipse(x + (h % 16) - 8, y + ((h >> 2) % 16) - 8, 16, 12, h, 0, 7); g.fill(); });
          g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 2; along(60, (x, y) => { g.beginPath(); g.arc(x, y, 10, 3.5, 5.2); g.stroke(); });
        } else if (kind === "steps") {
          g.strokeStyle = "#d6b97f"; g.lineWidth = pw; line(); g.stroke();                       // 징검돌 아래 얕은 모래톱 (걷는 폭 전체)
          g.strokeStyle = "rgba(150,230,245,0.35)"; g.lineWidth = pw * 0.45; line(); g.stroke();
          along(44, (x, y) => { g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(x + 3, y + 5, 26, 20, 0, 0, 7); g.fill(); g.fillStyle = "#9aa0a8"; g.beginPath(); g.ellipse(x, y, 26, 20, 0, 0, 7); g.fill(); g.fillStyle = "rgba(255,255,255,0.25)"; g.beginPath(); g.ellipse(x - 7, y - 6, 9, 6, 0, 0, 7); g.fill(); });
        } else {
          // 나무다리 · 판자길 · 흔들다리: 판자 + 난간 밧줄/기둥
          const plank = kind === "rope" ? "#a87b4f" : kind === "deck" ? "#8a6440" : "#9c7048";
          g.strokeStyle = plank; g.lineWidth = pw; line(); g.stroke();
          along(16, (x, y, ux, uy) => { g.strokeStyle = "rgba(60,36,16,0.55)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x - uy * (pw / 2 - 6), y + ux * (pw / 2 - 6)); g.lineTo(x + uy * (pw / 2 - 6), y - ux * (pw / 2 - 6)); g.stroke(); });
          along(64, (x, y, ux, uy) => { g.fillStyle = "#5b3a1c"; [-1, 1].forEach((s2) => { g.beginPath(); g.arc(x + s2 * uy * (pw / 2 - 4), y - s2 * ux * (pw / 2 - 4), 6, 0, 7); g.fill(); }); });
          if (kind === "rope") { g.strokeStyle = "#e2c48a"; g.lineWidth = 2; [-1, 1].forEach((s2) => { g.save(); g.translate(0, 0); g.beginPath(); P.forEach(([px, py], i) => { const n = P[Math.min(i + 1, P.length - 1)], o = P[Math.max(i - 1, 0)]; const dx = n[0] - o[0], dy = n[1] - o[1], L = Math.hypot(dx, dy) || 1; const X = px + s2 * (-dy / L) * (pw / 2 - 4), Y = py + s2 * (dx / L) * (pw / 2 - 4); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke(); g.restore(); }); }
        }
        g.lineCap = "butt"; g.lineJoin = "miter";
        return true;
      }
      case "bridge": {
        // 밧줄 난간이 있는 나무다리
        g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x + 6, y + 10, w, h);
        g.fillStyle = "#9c7048"; g.fillRect(x, y, w, h);
        g.strokeStyle = "#6e4a28"; g.lineWidth = 3; for (let xx = x + 16; xx < x + w; xx += 20) { g.beginPath(); g.moveTo(xx, y + 2); g.lineTo(xx, y + h - 2); g.stroke(); }
        g.fillStyle = "#5b3a1c"; for (let xx = x; xx <= x + w; xx += 60) { g.beginPath(); g.arc(xx, y, 6, 0, 7); g.arc(xx, y + h, 6, 0, 7); g.fill(); }
        g.strokeStyle = "#e2c48a"; g.lineWidth = 2; [y, y + h].forEach((yy) => { g.beginPath(); for (let xx = x; xx <= x + w; xx += 60) g.quadraticCurveTo(xx - 30, yy + 8, xx, yy); g.stroke(); });
        return true;
      }
      case "seaRock":
        g.fillStyle = "rgba(160,220,255,0.25)"; g.beginPath(); g.ellipse(cx, cy + 4, w / 2 + 10, h / 2 + 6, 0, 0, 7); g.fill();
        g.fillStyle = "#d9c08a"; g.beginPath(); g.ellipse(cx, cy, w / 2 + 2, h / 2 - 2, 0.4, 0, 7); g.fill();
        g.fillStyle = "#7a7f87"; g.beginPath(); g.ellipse(cx - 4, cy - 3, w / 3, h / 4, 0.4, 0, 7); g.fill();
        if (w > 56) { g.fillStyle = "#2f8a46"; g.beginPath(); g.arc(cx + 8, cy - 6, 10, 0, 7); g.fill(); }
        return true;
      case "chest":
        box(g, f, "#a4703f", "#6e4a28", 6);
        g.fillStyle = "#ffd23f"; g.fillRect(x, y + 18, w, 6); g.fillRect(cx - 6, y + 14, 12, 14);
        return true;
    }
    return false;
  }

  return { size: SIZE, data, paint, paintFurniture: (g, f, api) => paintThing(g, f, api), bg: "assets/images/map-island.png" };
})());
