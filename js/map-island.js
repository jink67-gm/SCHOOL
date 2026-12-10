/* =====================================================================
   map-island.js — 🏝️ 무인도 맵 (맵 크기·충돌 규칙은 학교 맵과 같음)

   ▸ 걸을 수 있는 곳 = 장소(ROOMS) + 오솔길(CORRIDORS) + 덩굴 문(DOORS)
     나머지는 빽빽한 정글 · 바위 · 바다라서 지나갈 수 없습니다.
   ▸ 장소 id 는 maps.js 의 무인도 미션 정보(missionDefs)와 같게
   ▸ 직접 그린 그림을 쓰고 싶으면 assets/images/map-island.png (2800×1900)
   ===================================================================== */

GameMap.registerMap("island", (() => {
  const { R } = GameMap.API;

  function data() {
    // 장소: 큰 사각형(main) + 덧붙인 조각(parts) → 들쭉날쭉한 모양
    const PLACES = [
      { id: "jungle",     name: "열대 정글",     floor: "grass",  main: R(160, 120, 740, 440),   parts: [R(740, 180, 940, 520), R(280, 440, 600, 540)] },
      { id: "spring",     name: "샘물",         floor: "grass2", main: R(1220, 140, 1540, 400), parts: [R(1160, 200, 1220, 360), R(1540, 220, 1600, 380), R(1300, 400, 1480, 440)] },
      { id: "lighthouse", name: "등대",         floor: "rock",   main: R(2240, 80, 2700, 400),  parts: [R(2140, 280, 2240, 500), R(2400, 400, 2640, 460)] },
      { id: "shipwreck",  name: "난파선",       floor: "deck",   main: R(80, 740, 500, 1160),   parts: [R(500, 840, 620, 1100), R(160, 680, 420, 740)] },
      { id: "camp",       name: "모닥불 캠프",   floor: "sand",   main: R(1140, 820, 1640, 1120), parts: [R(1220, 760, 1540, 820), R(1640, 880, 1720, 1060), R(1080, 900, 1140, 1060)] },
      { id: "radio",      name: "무전기 오두막", floor: "hut",    main: R(2140, 800, 2580, 1120), parts: [R(2580, 880, 2700, 1060), R(2220, 1120, 2480, 1180)] },
      { id: "cave",       name: "동굴",         floor: "cave",   main: R(180, 1440, 560, 1800), parts: [R(560, 1520, 760, 1760), R(80, 1560, 180, 1740)] },
      { id: "beach",      name: "해변",         floor: "sand2",  main: R(900, 1540, 1500, 1690), parts: [R(1500, 1600, 1900, 1690), R(1040, 1480, 1320, 1540)] },
      { id: "treasure",   name: "보물 지도 바위", floor: "rock2",  main: R(2180, 1420, 2620, 1780), parts: [R(2060, 1520, 2180, 1720), R(2620, 1500, 2720, 1680)] },
    ];
    // 장소를 넉넉하게: 사방으로 GROW 만큼 넓힘 (맵 가장자리 40px 안쪽까지)
    const GROW = 50, WMAX = GameMap.W - 40, HMAX = GameMap.H - 40;
    const grow = (r) => R(Math.max(40, r.x - GROW), Math.max(40, r.y - GROW), Math.min(WMAX, r.x + r.w + GROW), Math.min(HMAX, r.y + r.h + GROW));
    PLACES.forEach((p) => { p.main = grow(p.main); p.parts = p.parts.map(grow); });
    const ROOMS = PLACES.map((p) => ({ id: p.id, name: p.name, ...p.main, floor: p.floor }));
    const CORRIDORS = [];
    PLACES.forEach((p) => p.parts.forEach((r, i) => CORRIDORS.push({ id: `${p.id}_${i}`, name: p.name, ...r, floor: p.floor, part: p.id })));

    // 구불구불한 오솔길: 꺾이는 점들을 이어 폭 w 의 길을 만듦. 양 끝의 장소(캠프 제외)에는 덩굴 문
    const DOORS = [];
    const path = (id, from, to, pts, w = 120) => {
      const h = w / 2;
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
        CORRIDORS.push({ id: `${id}_${i}`, name: "오솔길", floor: "path",
          ...R(Math.min(x1, x2) - h, Math.min(y1, y2) - h, Math.max(x1, x2) + h, Math.max(y1, y2) + h) });
      }
      const door = (room, a, b) => {           // a = 장소 쪽 끝점, b = 다음 점
        if (room === "camp") return;
        const dx = Math.sign(b[0] - a[0]), dy = Math.sign(b[1] - a[1]);
        const r = dx ? R(Math.min(a[0], a[0] + dx * 40), a[1] - h, Math.max(a[0], a[0] + dx * 40), a[1] + h)
                     : R(a[0] - h, Math.min(a[1], a[1] + dy * 40), a[0] + h, Math.max(a[1], a[1] + dy * 40));
        DOORS.push({ id: `d_${id}_${room}`, room, ...r });
      };
      door(from, pts[0], pts[1]);
      door(to, pts[pts.length - 1], pts[pts.length - 2]);
    };
    path("p1", "camp", "spring",       [[1320, 760], [1320, 600], [1440, 600], [1440, 440]]);
    path("p2", "jungle", "spring",     [[940, 440], [1040, 440], [1040, 300], [1160, 300]]);
    path("p3", "spring", "lighthouse", [[1600, 300], [1760, 300], [1760, 180], [1960, 180], [1960, 400], [2140, 400]]);
    path("p4", "jungle", "shipwreck",  [[440, 540], [440, 610], [300, 610], [300, 680]]);
    path("p5", "shipwreck", "camp",    [[620, 980], [760, 980], [760, 1120], [940, 1120], [940, 980], [1080, 980]]);
    path("p6", "camp", "radio",        [[1720, 940], [1880, 940], [1880, 860], [2140, 860]]);
    path("p7", "lighthouse", "radio",  [[2520, 460], [2520, 620], [2380, 620], [2380, 800]]);
    path("p8", "camp", "beach",        [[1260, 1120], [1260, 1280], [1180, 1280], [1180, 1480]]);
    path("p9", "shipwreck", "cave",    [[300, 1160], [300, 1300], [400, 1300], [400, 1440]]);
    path("p10", "cave", "beach",       [[760, 1700], [830, 1700], [830, 1600], [900, 1600]]);
    path("p11", "beach", "treasure",   [[1900, 1680], [1980, 1680], [1980, 1600], [2060, 1600]]);
    path("p12", "radio", "treasure",   [[2400, 1180], [2400, 1300], [2300, 1300], [2300, 1420]]);

    const FURNITURE = [];
    const F = (type, x1, y1, x2, y2, solid = true, extra = {}) => FURNITURE.push({ type, ...R(x1, y1, x2, y2), solid, ...extra });
    const T = (type, cx, cy, r = 18, solid = true) => F(type, cx - r, cy - r, cx + r, cy + r, solid);

    // 모닥불 캠프 (긴급회의 · 시작 위치)
    F("campfire", 1350, 930, 1430, 1010);
    F("tent", 1160, 830, 1270, 910, true, { c: "#e5484d" });
    F("tent", 1510, 830, 1620, 910, true, { c: "#3e7bfa" });
    F("log", 1310, 1070, 1500, 1098);
    F("log", 1180, 950, 1206, 1050, true, { v: true });
    F("log", 1574, 950, 1600, 1050, true, { v: true });
    F("crate", 1150, 1060, 1196, 1106);
    // 열대 정글
    [[240, 200], [460, 170], [660, 230], [250, 380], [560, 320], [860, 300], [840, 460]].forEach(([x, y]) => T("palm", x, y));
    F("bush", 350, 250, 450, 310); F("bush", 760, 200, 840, 250);
    F("flowers", 400, 380, 540, 430, false);
    F("herbs", 540, 130, 640, 168);
    // 샘물
    F("pond", 1310, 160, 1480, 300);
    T("rock", 1250, 370, 24); T("rock", 1570, 250, 20);
    F("bucket", 1500, 352, 1534, 390);
    // 등대
    F("lighthouse", 2480, 110, 2660, 290);
    T("rock", 2290, 120, 30); T("rock", 2650, 360, 26);
    F("generator", 2290, 320, 2380, 378);
    // 난파선
    F("hull", 110, 790, 380, 920);
    F("mast", 390, 800, 490, 830, false);
    F("barrel", 110, 1050, 155, 1095); F("barrel", 165, 1080, 210, 1125);
    F("crate", 400, 1080, 470, 1140); F("crate", 440, 1030, 496, 1076);
    // 무전기 오두막
    F("radioDesk", 2380, 830, 2560, 890);
    F("hammock", 2160, 1060, 2320, 1108, false);
    F("crate", 2490, 1040, 2566, 1110);
    F("antenna", 2160, 820, 2200, 860);
    // 동굴
    [[240, 1500], [520, 1490], [230, 1760], [520, 1770], [380, 1690], [700, 1570]].forEach(([x, y]) => T("stalagmite", x, y, 22));
    F("painting", 260, 1446, 520, 1462, false);
    F("glowMush", 600, 1650, 680, 1710, false);
    // 해변
    F("sos", 960, 1600, 1260, 1700, false);
    F("umbrella", 1380, 1580, 1460, 1660);
    F("boat", 1600, 1790, 1780, 1870, false);          // 바다에 떠 있는 보트
    F("shell", 1300, 1760, 1340, 1790, false); F("shell", 1560, 1640, 1600, 1670, false);
    // 보물 지도 바위
    F("bigRock", 2300, 1500, 2520, 1660);
    F("xmark", 2520, 1680, 2600, 1760, false);
    F("chest", 2200, 1700, 2280, 1760);
    T("rock", 2580, 1460, 24);

    // 미션 장치 위치 (장소마다 3곳 · 덧붙인 조각 안도 가능)
    const DEVICE_SPOTS = {
      jungle:     [{ x: 190, y: 300 },  { x: 710, y: 150 },  { x: 900, y: 380 }],
      spring:     [{ x: 1250, y: 180 }, { x: 1520, y: 180 }, { x: 1190, y: 280 }],
      lighthouse: [{ x: 2180, y: 460 }, { x: 2560, y: 430 }, { x: 2300, y: 240 }],
      shipwreck:  [{ x: 470, y: 770 },  { x: 120, y: 980 },  { x: 580, y: 1060 }],
      radio:      [{ x: 2660, y: 960 }, { x: 2180, y: 950 }, { x: 2420, y: 1000 }],
      cave:       [{ x: 120, y: 1650 }, { x: 440, y: 1560 }, { x: 660, y: 1740 }],
      beach:      [{ x: 1100, y: 1505 }, { x: 1460, y: 1700 }, { x: 1860, y: 1630 }],
      treasure:   [{ x: 2100, y: 1560 }, { x: 2690, y: 1600 }, { x: 2420, y: 1740 }],
    };
    // 🕳️ 비밀 땅굴 (지름길 · 같은 표시끼리 연결)
    const PORTALS = [
      { id: "t1a", x: 590, y: 1470, to: "t1b", label: "등대", c: "#ffb347" },
      { id: "t1b", x: 2700, y: 420, to: "t1a", label: "동굴", c: "#ffb347" },
      { id: "t2a", x: 140, y: 450, to: "t2b", label: "보물 지도 바위", c: "#7fffd4" },
      { id: "t2b", x: 2620, y: 1790, to: "t2a", label: "열대 정글", c: "#7fffd4" },
    ].map((p) => ({ ...p, icon: "🕳️" }));
    PORTALS.forEach((p) => F("tunnel", p.x - 32, p.y - 32, p.x + 32, p.y + 32, false, { c: p.c, label: p.label }));

    // 🏝️ 섬 풍경 (지나갈 수 있는 장식 · 걷는 길을 막지 않음)
    F("waterfall", 1700, 470, 1900, 640, false);          // 정글 속 폭포와 작은 웅덩이 (걸을 수 없는 숲 안)
    F("fallenLog", 760, 1250, 980, 1300, false);          // 쓰러진 나무 (숲 안)
    F("vineArch", 1620, 1240, 1760, 1330, false);         // 덩굴 (숲 안)
    F("raft", 1560, 1630, 1730, 1715, false);             // 만들다 만 뗏목 (해변)
    F("footprints", 1240, 1680, 1420, 1740, false);       // 모래 위 발자국 (해변)
    T("crab", 1500, 1640, 14, false); T("crab", 1820, 1715, 14, false);
    T("turtle", 1060, 1705, 20, false);
    T("bottle", 1900, 1735, 12, false);                    // 쪽지가 든 병
    T("coconuts", 640, 420, 18, false);                    // 코코넛 더미 (정글)
    T("parrot", 470, 165, 12, false);                      // 야자수 위 앵무새
    [[1150, 790], [1630, 790], [1150, 1110], [1630, 1110]].forEach(([x, y]) => T("tikiTorch", x, y, 12, false));   // 캠프 횃불
    return { ROOMS, CORRIDORS, DOORS, FURNITURE, DEVICE_SPOTS, PORTALS, COURTYARDS: [], SPAWN: { x: 1390, y: 970, rad: 130 } };
  }

  // ── 바닥 무늬 ──
  const FLOORS = {
    sand:   { base: "#d9b878", dots: "#c9a764", ripple: "#e6c98d" },
    sand2:  { base: "#e2c486", dots: "#d1b071", ripple: "#efd59d" },
    grass:  { base: "#4f8a3c", dots: "#447a33", blades: "#5e9c49" },
    grass2: { base: "#5a9444", dots: "#4c833a", blades: "#69a854" },
    rock:   { base: "#7d838c", dots: "#6c727a", cracks: "#646a72" },
    rock2:  { base: "#8a8478", dots: "#787266", cracks: "#6f695e" },
    deck:   { base: "#8a6440", plank: "#6e4e30" },
    hut:    { base: "#9c7650", plank: "#7d5c3b" },
    cave:   { base: "#4a4458", dots: "#3e394b", cracks: "#37324a" },
    path:   { base: "#b8955e", dots: "#a6844f" },
  };
  // 한 장소(큰 사각형 + 덧붙인 조각) 또는 오솔길 전체를 「하나의 모양」으로 칠함
  //  ▸ 둥근 모서리 사각형들을 한 번에 채워 이음매가 없음
  //  ▸ 무늬는 맵 전체 기준 좌표로 찍어서, 조각이 바뀌어도 무늬가 끊기지 않음
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return (h ^ (h >>> 16)) >>> 0; };
  function region(g, rects, key, radius, roundRect) {
    const s = FLOORS[key] || FLOORS.path;
    // 둥근 사각형 여러 개를 「한 경로」에 모음 (겹친 곳도 하나로 채워짐)
    const P = new Path2D();
    rects.forEach((r) => {
      const k = Math.min(radius, r.w / 2, r.h / 2), x = r.x, y = r.y, w = r.w, h = r.h;
      P.moveTo(x + k, y); P.arcTo(x + w, y, x + w, y + h, k); P.arcTo(x + w, y + h, x, y + h, k);
      P.arcTo(x, y + h, x, y, k); P.arcTo(x, y, x + w, y, k); P.closePath();
    });
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    rects.forEach((r) => { x0 = Math.min(x0, r.x); y0 = Math.min(y0, r.y); x1 = Math.max(x1, r.x + r.w); y1 = Math.max(y1, r.y + r.h); });
    g.save();
    g.fillStyle = s.base; g.fill(P, "nonzero");
    g.clip(P, "nonzero");
    if (s.plank) {
      g.strokeStyle = s.plank; g.lineWidth = 3;
      for (let y = Math.floor(y0 / 26) * 26; y < y1; y += 26) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
      g.lineWidth = 2;
      for (let y = Math.floor(y0 / 26) * 26; y < y1; y += 26) {
        const row = Math.round(y / 26);
        for (let x = Math.floor(x0 / 140) * 140 + (row % 2) * 70; x < x1; x += 140) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 26); g.stroke(); }
      }
    }
    const grid = (step, fn) => {
      for (let gy = Math.floor(y0 / step) * step; gy < y1; gy += step)
        for (let gx = Math.floor(x0 / step) * step; gx < x1; gx += step) fn(gx, gy, hash(gx, gy));
    };
    if (s.dots) { g.fillStyle = s.dots; grid(26, (gx, gy, h) => { if (h % 3) g.fillRect(gx + (h % 22), gy + ((h >>> 6) % 22), 3, 3); }); }
    if (s.ripple) {
      g.strokeStyle = s.ripple; g.lineWidth = 2;
      for (let y = Math.floor(y0 / 46) * 46 + 20; y < y1; y += 46) {
        g.beginPath(); for (let x = Math.floor(x0 / 20) * 20; x <= x1; x += 20) g.lineTo(x, y + Math.sin((x + y) / 40) * 5); g.stroke();
      }
    }
    if (s.blades) {
      g.strokeStyle = s.blades; g.lineWidth = 2;
      grid(36, (gx, gy, h) => { if (h % 2) return; const x = gx + (h % 30), y = gy + ((h >>> 7) % 30); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y - 8); g.moveTo(x, y); g.lineTo(x + 3, y - 8); g.stroke(); });
    }
    if (s.cracks) {
      g.strokeStyle = s.cracks; g.lineWidth = 2;
      grid(96, (gx, gy, h) => { if (h % 3 === 0) return; const x = gx + (h % 60), y = gy + ((h >>> 8) % 60); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18, y + 8); g.lineTo(x + 26, y + 24); g.stroke(); });
    }
    g.restore();
  }

  // ── 섬 전체 그리기: 바다 → 모래 해안 → 정글 → 걸을 수 있는 땅 ──
  function paint(g, api) {
    const { W, H, CELL, isWalkCell, ROOMS, CORRIDORS, DOORS, FURNITURE, roundRect } = api;
    // 바다
    const sea = g.createLinearGradient(0, 0, 0, H);
    sea.addColorStop(0, "#0d4f7a"); sea.addColorStop(1, "#0a3a5e");
    g.fillStyle = sea; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(160,220,255,0.18)"; g.lineWidth = 3;
    for (let y = 30; y < H; y += 60) {
      for (let x = (y % 120) / 2; x < W; x += 160) {
        g.beginPath(); g.arc(x, y, 18, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
      }
    }
    // 섬 땅 모양 = 걸을 수 있는 칸에서 일정 거리 안쪽
    const COLS = W / CELL, ROWS = H / CELL;
    const dist = new Float32Array(COLS * ROWS).fill(99);
    const q = [];
    for (let cy = 0; cy < ROWS; cy++) for (let cx = 0; cx < COLS; cx++) if (isWalkCell(cx, cy)) { dist[cy * COLS + cx] = 0; q.push(cx, cy); }
    for (let i = 0; i < q.length; i += 2) {
      const cx = q[i], cy = q[i + 1], d = dist[cy * COLS + cx];
      if (d >= 7) continue;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) return;
        if (dist[ny * COLS + nx] > d + 1) { dist[ny * COLS + nx] = d + 1; q.push(nx, ny); }
      });
    }
    // ── 섬 = 한 덩어리 땅 ──
    //  ▸ 바다는 맵 바깥 둘레(가장자리 2칸)에만 · 장소 사이의 빈 곳은 모두 정글
    //  ▸ 모래 해변은 바다와 맞닿은 땅에만
    const N = COLS * ROWS, isSea = new Uint8Array(N), beach = new Uint8Array(N);
    for (let cy = 0; cy < ROWS; cy++) for (let cx = 0; cx < COLS; cx++) {
      const edge = Math.min(cx, cy, COLS - 1 - cx, ROWS - 1 - cy);
      const x = cx * CELL, y = cy * CELL;
      const frontSea = x >= 840 && x < 1980 && y >= 1760;          // 해변 앞바다
      if ((edge <= 1 || frontSea) && !isWalkCell(cx, cy)) isSea[cy * COLS + cx] = 1;
    }
    for (let cy = 0; cy < ROWS; cy++) for (let cx = 0; cx < COLS; cx++) {
      const i = cy * COLS + cx;
      if (isSea[i] || isWalkCell(cx, cy)) continue;
      for (let dy = -2; dy <= 2 && !beach[i]; dy++) for (let dx = -2; dx <= 2; dx++) {
        const nx = cx + dx, ny = cy + dy;
        if (nx >= 0 && ny >= 0 && nx < COLS && ny < ROWS && isSea[ny * COLS + nx]) { beach[i] = 1; break; }
      }
    }
    const blob = (color, test, rad = CELL) => {
      g.fillStyle = color; g.beginPath();
      for (let cy = 0; cy < ROWS; cy++) for (let cx = 0; cx < COLS; cx++) {
        if (!test(cy * COLS + cx, cx, cy)) continue;
        const ox = cx * CELL + CELL / 2, oy = cy * CELL + CELL / 2;
        g.moveTo(ox + rad, oy); g.arc(ox, oy, rad, 0, 7);
      }
      g.fill();
    };
    blob("#1f4d2c", (i, cx, cy) => !isSea[i] && !isWalkCell(cx, cy));            // 정글 바닥
    blob("#d9c08a", (i) => beach[i]);                                              // 해변 모래
    blob("rgba(90,200,220,0.25)", (i, cx, cy) => isSea[i] && [[1,0],[-1,0],[0,1],[0,-1]].some(([dx, dy]) => { const nx = cx + dx, ny = cy + dy; return nx >= 0 && ny >= 0 && nx < COLS && ny < ROWS && !isSea[ny * COLS + nx]; }), CELL * 0.8);  // 얕은 물
    // 정글 나무 덮개 (해변이 아닌 걸을 수 없는 땅 위에 · 고르게)
    for (let cy = 0; cy < ROWS; cy += 2) for (let cx = 0; cx < COLS; cx += 2) {
      const i = cy * COLS + cx;
      if (isSea[i] || beach[i] || isWalkCell(cx, cy)) continue;
      const x = cx * CELL + ((cx * 13 + cy * 7) % 10), y = cy * CELL + ((cx * 5 + cy * 11) % 10);
      const r = 18 + ((cx * 31 + cy * 17) % 10);
      g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.arc(x + 4, y + 6, r, 0, 7); g.fill();
      g.fillStyle = (cx + cy) % 4 === 0 ? "#2f7a43" : "#28683a"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = "rgba(120,200,110,0.25)"; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.35, r * 0.45, 0, 7); g.fill();
    }
    // 걸을 수 있는 땅
    //  ① 오솔길 전체를 한 모양으로 (아래에 깔림)  ② 장소마다 큰 사각형 + 조각을 한 모양으로 (위에 덮음)
    region(g, CORRIDORS.filter((c) => !c.part).concat(DOORS), "path", 40, roundRect);
    ROOMS.forEach((r) => region(g, [r].concat(CORRIDORS.filter((c) => c.part === r.id)), r.floor, 28, roundRect));
    // 가장자리 덤불 · 바위 (걷는 땅 둘레를 들쭉날쭉하게 · 충돌 판정은 바뀌지 않음)
    for (let cy = 0; cy < ROWS; cy++) for (let cx = 0; cx < COLS; cx++) {
      if (isWalkCell(cx, cy) || isSea[cy * COLS + cx] || beach[cy * COLS + cx]) continue;   // 바다·해변 쪽은 덤불 없이 열어 둠
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => isWalkCell(cx + dx, cy + dy));
      if (!nb.length) continue;
      const h = (cx * 73856093) ^ (cy * 19349663);
      if ((h & 3) === 0) continue;                         // 군데군데 비워서 불규칙하게
      const x = cx * CELL + CELL / 2, y = cy * CELL + CELL / 2;
      const r = 11 + (Math.abs(h) % 9);
      const [dx, dy] = nb[0];
      const ox = x + dx * (4 + (Math.abs(h >> 3) % 6)), oy = y + dy * (4 + (Math.abs(h >> 5) % 6));
      if ((Math.abs(h >> 7) % 7) === 0) {                  // 가끔 바위
        g.fillStyle = "#6f747c"; g.beginPath(); g.ellipse(ox, oy, r * 0.8, r * 0.6, 0.3, 0, 7); g.fill();
        g.fillStyle = "rgba(255,255,255,0.15)"; g.beginPath(); g.ellipse(ox - 3, oy - 3, r * 0.35, r * 0.25, 0.3, 0, 7); g.fill();
      } else {
        g.fillStyle = (Math.abs(h >> 9) % 3) ? "#2f7a43" : "#3a8c4e"; g.beginPath(); g.arc(ox, oy, r, 0, 7); g.fill();
        g.fillStyle = "rgba(140,210,120,0.22)"; g.beginPath(); g.arc(ox - r * 0.3, oy - r * 0.3, r * 0.45, 0, 7); g.fill();
      }
    }
    // 물건
    FURNITURE.filter((f) => !f.solid).forEach((f) => paintThing(g, f, api));
    FURNITURE.filter((f) => f.solid).forEach((f) => paintThing(g, f, api));
    // 장소 이름 (나무 팻말)
    g.textAlign = "center"; g.textBaseline = "middle";
    ROOMS.forEach((r) => {
      g.font = "bold 22px 'Jua', 'Noto Sans KR', sans-serif";
      const tw = g.measureText(r.name).width + 30;
      const lx = r.x + r.w / 2, ly = r.y + r.h - 22;
      g.fillStyle = "rgba(0,0,0,0.3)"; roundRect(g, lx - tw / 2 + 3, ly - 14, tw, 32, 8); g.fill();
      g.fillStyle = "#8a5a2e"; roundRect(g, lx - tw / 2, ly - 17, tw, 32, 8); g.fill();
      g.strokeStyle = "#5b3a1c"; g.lineWidth = 2; roundRect(g, lx - tw / 2, ly - 17, tw, 32, 8); g.stroke();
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

  return { data, paint, paintFurniture: (g, f, api) => paintThing(g, f, api), bg: "assets/images/map-island.png" };
})());
