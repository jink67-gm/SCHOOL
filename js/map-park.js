/* =====================================================================
   map-park.js — 🎡 놀이공원 맵 (맵 크기·충돌 규칙은 학교 맵과 같음)

   ▸ 걸을 수 있는 곳 = 장소(ROOMS + 덧붙인 조각) + 산책로(CORRIDORS) + 입구(DOORS)
     나머지는 잔디 · 화단 · 울타리 · 호수라서 지나갈 수 없습니다.
   ▸ 장소 id 는 maps.js 의 놀이공원 미션 정보(missionDefs)와 같게
   ▸ 직접 그린 그림을 쓰고 싶으면 assets/images/map-park.png (2800×1900)
   ===================================================================== */

GameMap.registerMap("park", (() => {
  const { R } = GameMap.API;

  function data() {
    const PLACES = [
      { id: "ferris",   name: "관람차",       floor: "brick",  main: R(140, 120, 640, 520),   parts: [R(640, 220, 760, 460), R(220, 520, 520, 600)] },
      { id: "flume",    name: "후룸라이드",    floor: "tileB",  main: R(1000, 80, 1560, 380),  parts: [R(1080, 380, 1400, 460), R(1560, 140, 1660, 320)] },
      { id: "coaster",  name: "롤러코스터",    floor: "asphalt", main: R(1960, 100, 2700, 560), parts: [R(1860, 300, 1960, 500), R(2200, 560, 2560, 640)] },
      { id: "carousel", name: "회전목마",      floor: "tileP",  main: R(100, 820, 560, 1220),  parts: [R(560, 900, 660, 1120), R(180, 1220, 460, 1300)] },
      { id: "plaza",    name: "중앙 광장",     floor: "plaza",  main: R(1080, 760, 1680, 1160), parts: [R(1160, 700, 1600, 760), R(1680, 840, 1760, 1080), R(1000, 860, 1080, 1060), R(1200, 1160, 1560, 1220)] },
      { id: "cotton",   name: "솜사탕 가게",   floor: "tileY",  main: R(2160, 820, 2620, 1180), parts: [R(2620, 900, 2720, 1100), R(2080, 880, 2160, 1060)] },
      { id: "food",     name: "푸드코트",      floor: "wood",   main: R(160, 1440, 720, 1820),  parts: [R(720, 1520, 840, 1760), R(260, 1380, 600, 1440)] },
      { id: "ticket",   name: "매표소",        floor: "brick2", main: R(1100, 1500, 1700, 1820), parts: [R(1000, 1580, 1100, 1760), R(1700, 1600, 1800, 1820)] },
      { id: "souvenir", name: "기념품 가게",   floor: "tileG",  main: R(2100, 1420, 2640, 1780), parts: [R(2000, 1500, 2100, 1700), R(2640, 1480, 2740, 1660)] },
    ];
    // 움직일 공간을 넉넉하게: 장소를 사방으로 GROW 만큼 넓힘 (맵 가장자리 40px 안쪽까지)
    const GROW = 60, WMAX = GameMap.W - 40, HMAX = GameMap.H - 40;
    const grow = (r) => R(Math.max(40, r.x - GROW), Math.max(40, r.y - GROW), Math.min(WMAX, r.x + r.w + GROW), Math.min(HMAX, r.y + r.h + GROW));
    PLACES.forEach((p) => { p.main = grow(p.main); p.parts = p.parts.map(grow); });
    const ROOMS = PLACES.map((p) => ({ id: p.id, name: p.name, ...p.main, floor: p.floor }));
    const CORRIDORS = [];
    PLACES.forEach((p) => p.parts.forEach((r, i) => CORRIDORS.push({ id: `${p.id}_${i}`, name: p.name, ...r, floor: p.floor, part: p.id })));

    // 산책로 (꺾이는 점을 이어 폭 w) · 양 끝 장소(중앙 광장 제외)에 입구
    const DOORS = [];
    const path = (id, from, to, pts, w = 150) => {
      const h = w / 2;
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
        CORRIDORS.push({ id: `${id}_${i}`, name: "산책로", floor: "walk",
          ...R(Math.min(x1, x2) - h, Math.min(y1, y2) - h, Math.max(x1, x2) + h, Math.max(y1, y2) + h) });
      }
      const door = (room, a, b) => {
        if (room === "plaza") return;
        const dx = Math.sign(b[0] - a[0]), dy = Math.sign(b[1] - a[1]);
        const r = dx ? R(Math.min(a[0], a[0] + dx * 40), a[1] - h, Math.max(a[0], a[0] + dx * 40), a[1] + h)
                     : R(a[0] - h, Math.min(a[1], a[1] + dy * 40), a[0] + h, Math.max(a[1], a[1] + dy * 40));
        DOORS.push({ id: `d_${id}_${room}`, room, ...r });
      };
      door(from, pts[0], pts[1]);
      door(to, pts[pts.length - 1], pts[pts.length - 2]);
    };
    path("q1", "plaza", "flume",       [[1360, 700], [1360, 580], [1240, 580], [1240, 460]]);
    path("q2", "ferris", "flume",      [[760, 340], [880, 340], [880, 240], [1000, 240]]);
    path("q3", "flume", "coaster",     [[1660, 230], [1760, 230], [1760, 400], [1860, 400]]);
    path("q4", "ferris", "carousel",   [[370, 600], [370, 700], [300, 700], [300, 820]]);
    path("q5", "carousel", "plaza",    [[660, 1010], [830, 1010], [830, 940], [1000, 940]]);
    path("q6", "plaza", "cotton",      [[1760, 1020], [1900, 1020], [1900, 940], [2080, 940]]);
    path("q7", "coaster", "cotton",    [[2380, 640], [2380, 720], [2470, 720], [2470, 820]]);
    path("q8", "plaza", "ticket",      [[1380, 1220], [1380, 1340], [1300, 1340], [1300, 1500]]);
    path("q9", "carousel", "food",     [[320, 1300], [320, 1340], [430, 1340], [430, 1380]]);
    path("q10", "food", "ticket",      [[840, 1640], [920, 1640], [920, 1680], [1000, 1680]]);
    path("q11", "ticket", "souvenir",  [[1800, 1700], [1900, 1700], [1900, 1600], [2000, 1600]]);
    path("q12", "cotton", "souvenir",  [[2400, 1180], [2400, 1300], [2320, 1300], [2320, 1420]]);

    const FURNITURE = [];
    const F = (type, x1, y1, x2, y2, solid = true, extra = {}) => FURNITURE.push({ type, ...R(x1, y1, x2, y2), solid, ...extra });
    const T = (type, cx, cy, r = 18, solid = true, extra = {}) => F(type, cx - r, cy - r, cx + r, cy + r, solid, extra);

    // 보이지 않는 벽 (큰 놀이기구는 그림 하나 + 충돌 상자 여러 개)
    const BLOCK = (x1, y1, x2, y2) => F("block", x1, y1, x2, y2, true);

    // 중앙 광장 (긴급회의 · 시작 위치)
    F("infoBooth", 1340, 920, 1420, 1000);
    F("bench", 1120, 790, 1220, 820); F("bench", 1540, 790, 1640, 820);
    F("bench", 1120, 1110, 1220, 1140); F("bench", 1540, 1110, 1640, 1140);
    T("lamp", 1110, 960, 10); T("lamp", 1650, 960, 10);
    F("balloonCart", 1560, 1000, 1620, 1060);
    F("bunting", 1090, 770, 1670, 770, false, { sag: 34 });
    F("bunting", 1090, 1150, 1670, 1150, false, { sag: 34 });
    // 관람차
    F("ferrisWheel", 230, 150, 530, 450);
    F("queue", 560, 240, 740, 300, false);
    T("flowerPot", 600, 480, 18);
    // 후룸라이드 (물길 · 낙하 · 물보라 연못 · 탑승장)
    F("flumeRide", 1020, 95, 1560, 370, false);
    BLOCK(1030, 105, 1500, 170); BLOCK(1440, 170, 1500, 265); BLOCK(1380, 265, 1515, 355);
    BLOCK(1240, 285, 1380, 330); BLOCK(1090, 255, 1240, 335);
    // 롤러코스터 (트랙은 머리 위 · 기둥과 탑승장만 막힘)
    const TRACK = [[2040, 300], [2060, 190], [2200, 140], [2420, 130], [2600, 150], [2660, 240], [2620, 330], [2520, 340],
                   [2440, 280], [2360, 220], [2280, 260], [2300, 340], [2420, 380], [2580, 400], [2640, 470], [2540, 510],
                   [2300, 500], [2140, 470], [2060, 420]];
    F("coasterRide", 1960, 100, 2700, 560, false, { track: TRACK, loop: [2520, 250, 58, 46], train: 3 });
    F("coasterStation", 2100, 430, 2280, 510);
    [[2060, 190], [2300, 135], [2540, 140], [2660, 240], [2360, 220], [2300, 340], [2580, 400], [2600, 500], [2060, 330]]
      .forEach(([x, y]) => T("pillar", x, y, 10));
    F("queue", 1980, 520, 2100, 552, false);
    // 회전목마
    F("carousel", 220, 880, 460, 1120);
    T("flowerPot", 520, 860, 18); T("flowerPot", 140, 1180, 18);
    // 솜사탕 가게
    F("cottonCart", 2290, 840, 2490, 940);
    T("cottonSign", 2560, 860, 30);
    F("parasolTable", 2220, 1060, 2290, 1130); F("parasolTable", 2480, 1060, 2550, 1130);
    // 푸드코트 (핫도그 · 음료 가게 모형)
    F("hotdogStand", 200, 1455, 400, 1545);
    F("drinkStand", 470, 1455, 680, 1545);
    F("parasolTable", 270, 1640, 340, 1710); F("parasolTable", 520, 1660, 590, 1730);
    T("trash", 700, 1580, 14);
    F("bunting", 170, 1600, 710, 1600, false, { sag: 28 });
    // 매표소
    F("ticketBooth", 1300, 1570, 1500, 1650);
    F("turnstile", 1180, 1680, 1230, 1720); F("turnstile", 1570, 1680, 1620, 1720);
    F("gateArch", 1180, 1502, 1620, 1540, false);
    // 기념품 가게
    F("shelf", 2160, 1450, 2320, 1500); F("shelf", 2400, 1450, 2580, 1500);
    F("teddy", 2500, 1640, 2580, 1720);
    F("balloons", 2160, 1640, 2220, 1700, false);
    T("trash", 2080, 1660, 14);
    // 산책로 가로등 (지나갈 수 있음)
    [[880, 290], [1760, 320], [830, 980], [1900, 980], [1380, 1300], [370, 650], [2470, 680], [920, 1650], [1900, 1650], [2400, 1240], [1300, 600]]
      .forEach(([x, y]) => T("lampPost", x, y, 10, false));

    // 미션 장치 위치 (장소마다 3곳)
    const DEVICE_SPOTS = {
      ferris:   [{ x: 590, y: 160 },  { x: 180, y: 490 },  { x: 720, y: 420 }],
      flume:    [{ x: 1030, y: 330 }, { x: 1610, y: 180 }, { x: 1300, y: 430 }],
      coaster:  [{ x: 1900, y: 460 }, { x: 2650, y: 520 }, { x: 2300, y: 600 }],
      carousel: [{ x: 140, y: 860 },  { x: 520, y: 1180 }, { x: 620, y: 940 }],
      cotton:   [{ x: 2200, y: 870 }, { x: 2690, y: 1000 }, { x: 2600, y: 1150 }],
      food:     [{ x: 200, y: 1790 }, { x: 800, y: 1560 }, { x: 440, y: 1600 }],
      ticket:   [{ x: 1140, y: 1530 }, { x: 1660, y: 1540 }, { x: 1040, y: 1720 }],
      souvenir: [{ x: 2040, y: 1540 }, { x: 2700, y: 1560 }, { x: 2160, y: 1760 }],
    };
    // 🌀 워프 게이트 (지름길 · 같은 색끼리 연결)
    const PORTALS = [
      { id: "w1a", x: 260, y: 600,  to: "w1b", label: "기념품 가게", c: "#b388ff" },
      { id: "w1b", x: 2650, y: 1790, to: "w1a", label: "관람차", c: "#b388ff" },
      { id: "w2a", x: 560, y: 800,  to: "w2b", label: "롤러코스터", c: "#4cc9f0" },
      { id: "w2b", x: 2560, y: 660, to: "w2a", label: "회전목마", c: "#4cc9f0" },
      { id: "w3a", x: 740, y: 1820, to: "w3b", label: "솜사탕 가게", c: "#ff6b9a" },
      { id: "w3b", x: 2650, y: 800, to: "w3a", label: "푸드코트", c: "#ff6b9a" },
    ].map((p) => ({ ...p, icon: "🌀" }));
    PORTALS.forEach((p) => F("warp", p.x - 34, p.y - 34, p.x + 34, p.y + 34, false, { c: p.c, label: p.label }));
    return { ROOMS, CORRIDORS, DOORS, FURNITURE, DEVICE_SPOTS, PORTALS, COURTYARDS: [], SPAWN: { x: 1380, y: 960, rad: 140 } };
  }

  // ── 바닥 무늬 ──
  const FLOORS = {
    plaza:   { base: "#e8d9b8", tile: 60, alt: "#dccaa3", line: "#cbb68b" },
    walk:    { base: "#d6c6a2", tile: 40, alt: "#cdbb94", line: "#bfae87" },
    brick:   { base: "#b55a46", brick: true, line: "#8e4334" },
    brick2:  { base: "#c0704f", brick: true, line: "#97553a" },
    asphalt: { base: "#5c6370", dots: "#4f5561", stripe: "#e9c46a" },
    tileB:   { base: "#5fa8d3", tile: 50, alt: "#4f97c2", line: "#3f86b1" },
    tileP:   { base: "#c48fd6", tile: 50, alt: "#b57fc8", line: "#a06db3" },
    tileY:   { base: "#f3d27a", tile: 50, alt: "#ebc566", line: "#d9b04f" },
    tileG:   { base: "#7fcf9a", tile: 50, alt: "#6ec18a", line: "#5aab76" },
    wood:    { base: "#a77a4e", plank: "#86603b" },
  };
  function floor(g, r) {
    const s = FLOORS[r.floor] || FLOORS.walk;
    g.fillStyle = s.base; g.fillRect(r.x, r.y, r.w, r.h);
    g.save(); g.beginPath(); g.rect(r.x, r.y, r.w, r.h); g.clip();
    if (s.tile) {
      const t = s.tile;
      for (let y = Math.floor(r.y / t) * t; y < r.y + r.h; y += t)
        for (let x = Math.floor(r.x / t) * t; x < r.x + r.w; x += t)
          if (((x + y) / t) % 2 === 0) { g.fillStyle = s.alt; g.fillRect(x, y, t, t); }
      g.strokeStyle = s.line; g.lineWidth = 1.5;
      for (let y = Math.floor(r.y / t) * t; y < r.y + r.h; y += t) { g.beginPath(); g.moveTo(r.x, y); g.lineTo(r.x + r.w, y); g.stroke(); }
      for (let x = Math.floor(r.x / t) * t; x < r.x + r.w; x += t) { g.beginPath(); g.moveTo(x, r.y); g.lineTo(x, r.y + r.h); g.stroke(); }
    }
    if (s.brick) {
      g.strokeStyle = s.line; g.lineWidth = 2;
      for (let y = Math.floor(r.y / 24) * 24, row = 0; y < r.y + r.h; y += 24, row++) {
        g.beginPath(); g.moveTo(r.x, y); g.lineTo(r.x + r.w, y); g.stroke();
        for (let x = Math.floor(r.x / 48) * 48 + (row % 2) * 24; x < r.x + r.w; x += 48) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 24); g.stroke(); }
      }
    }
    if (s.plank) {
      g.strokeStyle = s.plank; g.lineWidth = 3;
      for (let x = r.x; x < r.x + r.w; x += 28) { g.beginPath(); g.moveTo(x, r.y); g.lineTo(x, r.y + r.h); g.stroke(); }
    }
    if (s.dots) {
      g.fillStyle = s.dots;
      for (let i = 0; i < (r.w * r.h) / 600; i++) g.fillRect(r.x + ((i * 7919) % r.w), r.y + ((i * 104729) % r.h), 3, 3);
    }
    if (s.stripe) {
      g.strokeStyle = s.stripe; g.lineWidth = 4; g.setLineDash([24, 18]);
      g.beginPath(); g.moveTo(r.x + 20, r.y + r.h - 30); g.lineTo(r.x + r.w - 20, r.y + r.h - 30); g.stroke(); g.setLineDash([]);
    }
    g.restore();
  }

  // ── 공원 전체 그리기: 잔디 → 정원·호수·길가 나무 → 걸을 수 있는 땅 → 울타리 ──
  function paint(g, api) {
    const { W, H, CELL, isWalkCell, ROOMS, CORRIDORS, DOORS, FURNITURE, roundRect } = api;
    g.fillStyle = "#5c9e4a"; g.fillRect(0, 0, W, H);
    // 잔디 결
    g.strokeStyle = "rgba(40,90,30,0.35)"; g.lineWidth = 2;
    for (let i = 0; i < 2600; i++) {
      const x = (i * 7919) % W, y = (i * 104729) % H;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y - 8); g.moveTo(x, y); g.lineTo(x + 3, y - 8); g.stroke();
    }
    const COLS = W / CELL, ROWS = H / CELL;
    const dist = new Float32Array(COLS * ROWS).fill(99);
    const q = [];
    for (let cy = 0; cy < ROWS; cy++) for (let cx = 0; cx < COLS; cx++) if (isWalkCell(cx, cy)) { dist[cy * COLS + cx] = 0; q.push(cx, cy); }
    for (let i = 0; i < q.length; i += 2) {
      const cx = q[i], cy = q[i + 1], d = dist[cy * COLS + cx];
      if (d >= 12) continue;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) return;
        if (dist[ny * COLS + nx] > d + 1) { dist[ny * COLS + nx] = d + 1; q.push(nx, ny); }
      });
    }
    // ── 장식 정원 (걸을 수 없는 넓은 잔디 4곳: 호수 1 + 꽃 정원 · 분수 정원 · 동그란 나무 정원) ──
    const FLOWER = ["#ff6b9a", "#ffd23f", "#ffffff", "#b388ff", "#ff9f43"];
    const hedgeRect = (x, y, w, h) => {
      g.fillStyle = "#2f6f3a"; roundRect(g, x - 10, y - 10, w + 20, h + 20, 18); g.fill();
      g.fillStyle = "#3f8a4a"; roundRect(g, x - 5, y - 5, w + 10, h + 10, 14); g.fill();
    };
    // ① 호수 (북동쪽 하나만 · 나무 다리와 오리 배)
    {
      const [x, y, rx, ry] = LAKES[0];
      g.fillStyle = "#3f8a4a"; g.beginPath(); g.ellipse(x, y, rx + 14, ry + 14, 0, 0, 7); g.fill();
      const gr = g.createRadialGradient(x - rx / 3, y - ry / 3, 10, x, y, rx);
      gr.addColorStop(0, "#8fe0ff"); gr.addColorStop(1, "#2f8fc9");
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill();
      g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 2;
      g.beginPath(); g.ellipse(x + 30, y + 14, rx * 0.35, ry * 0.25, 0, 0, 7); g.stroke();
      g.fillStyle = "#a4703f"; g.fillRect(x - rx - 10, y - 12, 90, 24);           // 나무 다리(전망 데크)
      g.strokeStyle = "#6e4a28"; g.lineWidth = 2;
      for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(x - rx - 10 + i * 15, y - 12); g.lineTo(x - rx - 10 + i * 15, y + 12); g.stroke(); }
      [[-30, 20], [40, -30]].forEach(([dx, dy]) => {
        g.fillStyle = "#ffe066"; g.beginPath(); g.ellipse(x + dx, y + dy, 14, 9, 0, 0, 7); g.fill();
        g.beginPath(); g.arc(x + dx + 10, y + dy - 8, 6, 0, 7); g.fill();
        g.fillStyle = "#ff9f43"; g.beginPath(); g.moveTo(x + dx + 15, y + dy - 9); g.lineTo(x + dx + 21, y + dy - 7); g.lineTo(x + dx + 15, y + dy - 5); g.fill();
      });
    }
    // ② 꽃 정원 (북서쪽 · 줄무늬 꽃밭)
    {
      const [x, y, w, h] = GARDENS[0];
      hedgeRect(x, y, w, h);
      g.fillStyle = "#7a5a3a"; roundRect(g, x, y, w, h, 10); g.fill();
      const rows = 5;
      for (let r = 0; r < rows; r++) {
        g.fillStyle = FLOWER[r % FLOWER.length];
        const ry = y + 16 + r * ((h - 32) / (rows - 1));
        for (let xx = x + 14; xx < x + w - 10; xx += 14) { g.beginPath(); g.arc(xx, ry, 5.5, 0, 7); g.fill(); }
      }
    }
    // ③ 분수 정원 (남동쪽 · 둥근 분수 + 꽃 네 조각)
    {
      const [x, y, R0] = FOUNTAIN;
      g.fillStyle = "#2f6f3a"; g.beginPath(); g.arc(x, y, R0 + 10, 0, 7); g.fill();
      for (let i = 0; i < 4; i++) {
        g.fillStyle = FLOWER[i]; g.beginPath(); g.moveTo(x, y); g.arc(x, y, R0, i * Math.PI / 2 + 0.12, (i + 1) * Math.PI / 2 - 0.12); g.closePath(); g.fill();
      }
      g.fillStyle = "#d6c6a2"; g.beginPath(); g.arc(x, y, R0 * 0.55, 0, 7); g.fill();
      g.fillStyle = "#c9ced6"; g.beginPath(); g.arc(x, y, R0 * 0.45, 0, 7); g.fill();
      g.fillStyle = "#4cc9f0"; g.beginPath(); g.arc(x, y, R0 * 0.38, 0, 7); g.fill();
      g.fillStyle = "#e9edf2"; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill();
      g.fillStyle = "rgba(255,255,255,0.8)";
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.beginPath(); g.arc(x + Math.cos(a) * 22, y + Math.sin(a) * 22, 3.5, 0, 7); g.fill(); }
    }
    // ④ 동그란 나무 정원 (남서쪽 · 줄 맞춘 동그란 나무)
    {
      const [x, y, w, h] = GARDENS[1];
      hedgeRect(x, y, w, h);
      g.fillStyle = "#6fb35a"; roundRect(g, x, y, w, h, 10); g.fill();
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
        const tx = x + w / 8 + c * (w / 4), ty = y + h / 4 + r * (h / 2);
        g.fillStyle = "rgba(0,0,0,0.2)"; g.beginPath(); g.arc(tx + 4, ty + 5, 19, 0, 7); g.fill();
        g.fillStyle = "#2f7a3e"; g.beginPath(); g.arc(tx, ty, 19, 0, 7); g.fill();
        g.fillStyle = "rgba(255,255,255,0.2)"; g.beginPath(); g.arc(tx - 6, ty - 6, 7, 0, 7); g.fill();
      }
    }
    // 나무: 길가를 따라 한 줄로 가지런히 (같은 크기 · 일정한 간격 · 넓은 잔디는 비워 둠)
    for (let cy = 1; cy < ROWS; cy += 3) for (let cx = 1; cx < COLS; cx += 3) {
      const d = dist[cy * COLS + cx];
      if (d < 3 || d > 5) continue;
      const x = cx * CELL + CELL / 2, y = cy * CELL + CELL / 2, r = 17;
      if (inDecor(x, y)) continue;
      const pink = (cx + cy) % 12 === 0;
      g.fillStyle = "rgba(0,0,0,0.22)"; g.beginPath(); g.arc(x + 5, y + 7, r, 0, 7); g.fill();
      g.fillStyle = pink ? "#e98aa8" : "#2f7a3e"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.arc(x - 5, y - 6, 7, 0, 7); g.fill();
    }
    // 걸을 수 있는 땅
    CORRIDORS.forEach((c) => floor(g, c));
    ROOMS.forEach((r) => floor(g, r));
    DOORS.forEach((d) => floor(g, { ...d, floor: "walk" }));
    // 가장자리: 산울타리 + 꽃 (불규칙 · 충돌 판정은 그대로)
    for (let cy = 0; cy < ROWS; cy++) for (let cx = 0; cx < COLS; cx++) {
      if (isWalkCell(cx, cy)) continue;
      const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => isWalkCell(cx + dx, cy + dy));
      if (!nb.length) continue;
      const h = Math.abs((cx * 73856093) ^ (cy * 19349663));
      const x = cx * CELL + CELL / 2, y = cy * CELL + CELL / 2;
      const [dx, dy] = nb[0];
      const ox = x + dx * (3 + (h % 5)), oy = y + dy * (3 + ((h >> 3) % 5));
      const r = 10 + (h % 7);
      g.fillStyle = "#2f6f3a"; g.beginPath(); g.arc(ox, oy, r, 0, 7); g.fill();
      g.fillStyle = "#3f8a4a"; g.beginPath(); g.arc(ox - 2, oy - 3, r * 0.7, 0, 7); g.fill();
      if (h % 4 === 0) {
        g.fillStyle = ["#ff6b9a", "#ffd23f", "#ffffff", "#b388ff"][(h >> 5) % 4];
        g.beginPath(); g.arc(ox + 2, oy - 2, 4, 0, 7); g.fill();
      }
    }
    // 바깥 울타리
    g.strokeStyle = "#f1eee6"; g.lineWidth = 4;
    g.strokeRect(14, 14, W - 28, H - 28);
    g.fillStyle = "#f1eee6";
    for (let x = 14; x < W; x += 60) { g.fillRect(x - 3, 8, 6, 14); g.fillRect(x - 3, H - 22, 6, 14); }
    for (let y = 14; y < H; y += 60) { g.fillRect(8, y - 3, 14, 6); g.fillRect(W - 22, y - 3, 14, 6); }
    // 물건
    FURNITURE.filter((f) => !f.solid).forEach((f) => paintThing(g, f, api));
    FURNITURE.filter((f) => f.solid).forEach((f) => paintThing(g, f, api));
    // 장소 이름 (알록달록 간판)
    g.textAlign = "center"; g.textBaseline = "middle";
    ROOMS.forEach((r, i) => {
      g.font = "bold 22px 'Jua', 'Noto Sans KR', sans-serif";
      const tw = g.measureText(r.name).width + 30;
      const lx = r.x + r.w / 2, ly = r.y + r.h - 22;
      const c = ["#e5484d", "#3e7bfa", "#9b59b6", "#f08c00", "#2b9348", "#d6336c", "#1c7ed6", "#e8590c", "#0ca678"][i % 9];
      g.fillStyle = "rgba(0,0,0,0.3)"; roundRect(g, lx - tw / 2 + 3, ly - 14, tw, 32, 16); g.fill();
      g.fillStyle = c; roundRect(g, lx - tw / 2, ly - 17, tw, 32, 16); g.fill();
      g.strokeStyle = "#ffffff"; g.lineWidth = 2; roundRect(g, lx - tw / 2, ly - 17, tw, 32, 16); g.stroke();
      g.fillStyle = "#ffffff"; g.fillText(r.name, lx, ly);
    });
  }
  const LAKES = [[1800, 655, 100, 62]];                     // 호수 (하나)
  const GARDENS = [[740, 570, 240, 140], [570, 1270, 260, 120]];   // 꽃 정원 · 동그란 나무 정원 (x, y, w, h)
  const FOUNTAIN = [1760, 1340, 95];                        // 분수 정원 (x, y, 반지름)
  const inDecor = (x, y) =>
    LAKES.some(([lx, ly, rx, ry]) => ((x - lx) / (rx + 40)) ** 2 + ((y - ly) / (ry + 40)) ** 2 < 1) ||
    GARDENS.some(([gx, gy, gw, gh]) => x > gx - 40 && x < gx + gw + 40 && y > gy - 40 && y < gy + gh + 40) ||
    Math.hypot(x - FOUNTAIN[0], y - FOUNTAIN[1]) < FOUNTAIN[2] + 40;

  // ── 물건 그리기 ──
  function paintThing(g, f, api) {
    const { box, roundRect } = api;
    const { x, y, w, h } = f;
    const cx = x + w / 2, cy = y + h / 2;
    const shadow = (rx, ry) => { g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(cx + 4, cy + 8, rx, ry, 0, 0, 7); g.fill(); };
    const COLORS = ["#e5484d", "#ffd23f", "#3e7bfa", "#39d98a", "#b388ff", "#ff9f43"];
    switch (f.type) {
      // ════════ 워프 게이트 (빛나는 소용돌이 + 행선지 이름) ════════
      case "warp": {
        const c = f.c;
        g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(cx + 3, cy + 6, 34, 26, 0, 0, 7); g.fill();
        g.fillStyle = "#3d4450"; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.fill();
        g.fillStyle = "#e9edf2"; g.beginPath(); g.arc(cx, cy, 30, 0, 7); g.fill();
        const rg = g.createRadialGradient(cx, cy, 2, cx, cy, 27);
        rg.addColorStop(0, "#ffffff"); rg.addColorStop(0.35, c); rg.addColorStop(1, "#1b1f3a");
        g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, 27, 0, 7); g.fill();
        g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 2.5;
        for (let k = 0; k < 3; k++) {
          g.beginPath();
          for (let t = 0; t <= 1; t += 0.05) { const a = k * 2.09 + t * 4.2, r = 4 + t * 20; const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; t ? g.lineTo(px, py) : g.moveTo(px, py); }
          g.stroke();
        }
        for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.fillStyle = i % 2 ? c : "#ffd23f"; g.beginPath(); g.arc(cx + Math.cos(a) * 32, cy + Math.sin(a) * 32, 3, 0, 7); g.fill(); }
        // 행선지 팻말
        g.font = "bold 14px 'Jua', 'Noto Sans KR', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        const t = "🌀 → " + f.label, tw = g.measureText(t).width + 16;
        g.fillStyle = "rgba(20,24,48,0.85)"; roundRect(g, cx - tw / 2, cy + 38, tw, 22, 11); g.fill();
        g.fillStyle = "#ffffff"; g.fillText(t, cx, cy + 49);
        return true;
      }

      // ════════ 보이지 않는 벽 ════════
      case "block": return true;

      // ════════ 만국기 줄 (두 점 사이 늘어진 줄 + 삼각 깃발) ════════
      case "bunting": {
        const x1 = f.x, x2 = f.x + f.w, yy = f.y, sag = f.sag || 30;
        const pt = (t) => [x1 + (x2 - x1) * t, yy + Math.sin(Math.PI * t) * sag];
        g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 1.5;
        g.beginPath(); for (let i = 0; i <= 40; i++) { const [px, py] = pt(i / 40); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
        const n = Math.max(6, Math.round((x2 - x1) / 34));
        for (let i = 1; i < n; i++) {
          const [px, py] = pt(i / n);
          g.fillStyle = COLORS[i % COLORS.length];
          g.beginPath(); g.moveTo(px - 8, py); g.lineTo(px + 8, py); g.lineTo(px, py + 16); g.closePath(); g.fill();
        }
        return true;
      }

      // ════════ 가로등 ════════
      case "lampPost":
        g.fillStyle = "rgba(255,230,150,0.18)"; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.fill();
        g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(cx + 6, cy + 10, 10, 5, 0, 0, 7); g.fill();
        g.fillStyle = "#2f3540"; g.beginPath(); g.arc(cx, cy, 9, 0, 7); g.fill();
        g.fillStyle = "#fff3b0"; g.beginPath(); g.arc(cx, cy, 6, 0, 7); g.fill();
        g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx - 2, cy - 2, 2, 0, 7); g.fill();
        return true;

      // ════════ 안내센터 (육각 지붕 키오스크 + 깃발) ════════
      case "infoBooth": {
        shadow(50, 42);
        const hex = (r) => { g.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i / 6) * Math.PI * 2; i ? g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); };
        hex(46); g.fillStyle = "#f1eee6"; g.fill();
        for (let i = 0; i < 6; i++) {
          const a1 = Math.PI / 6 + (i / 6) * Math.PI * 2, a2 = a1 + Math.PI / 3;
          g.fillStyle = i % 2 ? "#e5484d" : "#ffffff";
          g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a1) * 42, cy + Math.sin(a1) * 42); g.lineTo(cx + Math.cos(a2) * 42, cy + Math.sin(a2) * 42); g.closePath(); g.fill();
        }
        g.strokeStyle = "#c23a3e"; g.lineWidth = 2; hex(42); g.stroke();
        g.fillStyle = "#1c7ed6"; g.beginPath(); g.arc(cx, cy, 16, 0, 7); g.fill();
        g.fillStyle = "#fff"; g.font = "bold 20px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("i", cx, cy + 1);
        g.strokeStyle = "#8a919c"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy - 16); g.lineTo(cx, cy - 46); g.stroke();
        g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(cx, cy - 46); g.lineTo(cx + 18, cy - 40); g.lineTo(cx, cy - 34); g.fill();
        return true;
      }

      // ════════ 관람차 (받침 다리 · 바퀴살 · 지붕 달린 곤돌라 · 전구) ════════
      case "ferrisWheel": {
        const R0 = Math.min(w, h) / 2 - 18, hub = [cx, cy - 6];
        // 바닥 그림자 · 받침대
        g.fillStyle = "rgba(0,0,0,0.2)"; g.beginPath(); g.ellipse(cx + 10, cy + 14, R0 + 8, R0 * 0.9, 0, 0, 7); g.fill();
        g.fillStyle = "#c9ced6"; roundRect(g, cx - 70, y + h - 34, 140, 26, 8); g.fill();
        g.fillStyle = "#e5484d"; roundRect(g, cx - 64, y + h - 30, 128, 10, 4); g.fill();
        // A자 다리
        g.strokeStyle = "#8a919c"; g.lineWidth = 9; g.lineCap = "round";
        g.beginPath(); g.moveTo(hub[0], hub[1]); g.lineTo(cx - 60, y + h - 24); g.moveTo(hub[0], hub[1]); g.lineTo(cx + 60, y + h - 24); g.stroke();
        // 바퀴 테 (이중) · 바퀴살
        g.strokeStyle = "#e9edf2"; g.lineWidth = 6;
        [R0, R0 - 14].forEach((r) => { g.beginPath(); g.arc(hub[0], hub[1], r, 0, 7); g.stroke(); });
        g.lineWidth = 2;
        for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; g.beginPath(); g.moveTo(hub[0], hub[1]); g.lineTo(hub[0] + Math.cos(a) * R0, hub[1] + Math.sin(a) * R0); g.stroke(); }
        // 테두리 전구
        for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2; g.fillStyle = i % 2 ? "#fff3b0" : "#ffd23f"; g.beginPath(); g.arc(hub[0] + Math.cos(a) * (R0 - 7), hub[1] + Math.sin(a) * (R0 - 7), 2.4, 0, 7); g.fill(); }
        // 곤돌라 (항상 아래로 매달림)
        g.lineCap = "butt";
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2, px = hub[0] + Math.cos(a) * R0, py = hub[1] + Math.sin(a) * R0;
          g.strokeStyle = "#8a919c"; g.lineWidth = 2; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py + 8); g.stroke();
          g.fillStyle = "rgba(0,0,0,0.25)"; roundRect(g, px - 13, py + 10, 28, 24, 7); g.fill();
          g.fillStyle = COLORS[i % COLORS.length]; roundRect(g, px - 14, py + 6, 28, 24, 7); g.fill();
          g.fillStyle = "rgba(255,255,255,0.85)"; roundRect(g, px - 10, py + 12, 20, 9, 3); g.fill();
          g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(px - 14, py + 6, 28, 4);
        }
        // 가운데 축
        g.fillStyle = "#ffd23f"; g.beginPath(); g.arc(hub[0], hub[1], 18, 0, 7); g.fill();
        g.fillStyle = "#e5484d"; g.beginPath(); g.arc(hub[0], hub[1], 9, 0, 7); g.fill();
        g.fillStyle = "#ffffff"; g.beginPath(); g.arc(hub[0] - 3, hub[1] - 3, 3, 0, 7); g.fill();
        return true;
      }

      // ════════ 후룸라이드 (오르막 물길 → 급경사 낙하 → 물보라 연못 → 돌아오는 물길 → 탑승장) ════════
      case "flumeRide": {
        const trough = (pts, wd) => {          // 콘크리트 물길 + 흐르는 물
          const line = () => { g.beginPath(); pts.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); };
          g.lineJoin = "round"; g.lineCap = "round";
          g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = wd + 8; g.save(); g.translate(5, 7); line(); g.stroke(); g.restore();
          g.strokeStyle = "#b9bec6"; g.lineWidth = wd + 6; line(); g.stroke();
          g.strokeStyle = "#2f8fc9"; g.lineWidth = wd - 8; line(); g.stroke();
          g.strokeStyle = "rgba(160,230,255,0.8)"; g.lineWidth = 3; g.setLineDash([14, 16]); line(); g.stroke(); g.setLineDash([]);
          g.lineCap = "butt";
        };
        // 바위와 폭포 장식
        [[1050, 300, 26], [1520, 120, 22], [1540, 330, 18]].forEach(([rx, ry, rr]) => {
          g.fillStyle = "#7d838c"; g.beginPath(); g.ellipse(rx, ry, rr, rr * 0.8, 0.3, 0, 7); g.fill();
          g.fillStyle = "rgba(255,255,255,0.15)"; g.beginPath(); g.ellipse(rx - 5, ry - 5, rr * 0.4, rr * 0.3, 0.3, 0, 7); g.fill();
        });
        // 오르막 물길 (탑승장 → 위쪽 → 오른쪽)
        trough([[1165, 255], [1065, 255], [1065, 138], [1470, 138]], 54);
        // 오르막 체인 표시
        g.strokeStyle = "#5c6370"; g.lineWidth = 2;
        for (let yy = 150; yy < 250; yy += 10) { g.beginPath(); g.moveTo(1058, yy); g.lineTo(1072, yy); g.stroke(); }
        // 급경사 낙하 (오른쪽에서 아래로)
        const dropX = 1470;
        g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(dropX - 22 + 5, 140 + 7, 48, 130);
        const grd = g.createLinearGradient(0, 140, 0, 270);
        grd.addColorStop(0, "#2f8fc9"); grd.addColorStop(1, "#a8ecff");
        g.fillStyle = "#b9bec6"; g.fillRect(dropX - 28, 138, 56, 132);
        g.fillStyle = grd; g.fillRect(dropX - 20, 138, 40, 132);
        g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 2;
        for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(dropX - 14 + i * 9, 170); g.lineTo(dropX - 14 + i * 9, 262); g.stroke(); }
        g.fillStyle = "#ffd23f"; g.font = "bold 13px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        g.save(); g.translate(dropX + 38, 205); g.rotate(Math.PI / 2); g.fillText("SPLASH!", 0, 0); g.restore();
        // 물보라 연못
        const px0 = 1448, py0 = 312;
        g.fillStyle = "#b9bec6"; g.beginPath(); g.ellipse(px0, py0, 70, 46, 0, 0, 7); g.fill();
        const pg = g.createRadialGradient(px0 - 10, py0 - 10, 8, px0, py0, 64);
        pg.addColorStop(0, "#d6f6ff"); pg.addColorStop(0.5, "#4cc9f0"); pg.addColorStop(1, "#2f8fc9");
        g.fillStyle = pg; g.beginPath(); g.ellipse(px0, py0, 62, 38, 0, 0, 7); g.fill();
        g.fillStyle = "rgba(255,255,255,0.9)";
        [[-10, -22, 9], [12, -26, 7], [24, -12, 6], [-26, -10, 6], [2, -8, 5]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(px0 + dx, py0 + dy, r, 0, 7); g.fill(); });
        // 돌아오는 물길 (연못 → 탑승장)
        trough([[1388, 308], [1250, 308]], 40);
        // 탑승장 (지붕)
        g.fillStyle = "rgba(0,0,0,0.25)"; roundRect(g, 1096, 262, 150, 78, 8); g.fill();
        g.fillStyle = "#8a5a2e"; roundRect(g, 1090, 256, 150, 78, 8); g.fill();
        for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#1c7ed6"; g.fillRect(1090 + i * 25, 256, 25, 22); }
        g.fillStyle = "#ffffff"; g.font = "bold 15px 'Jua', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("탑승장", 1165, 304);
        // 통나무 보트 (물길 위)
        const log = (lx, ly, rot) => {
          g.save(); g.translate(lx, ly); g.rotate(rot);
          g.fillStyle = "rgba(0,0,0,0.25)"; roundRect(g, -30 + 3, -13 + 4, 60, 26, 12); g.fill();
          g.fillStyle = "#8a5a2e"; roundRect(g, -30, -13, 60, 26, 12); g.fill();
          g.fillStyle = "#b07a4f"; roundRect(g, -24, -8, 48, 16, 7); g.fill();
          g.fillStyle = "#5b3a1c"; [-10, 6].forEach((sx) => g.fillRect(sx, -8, 3, 16));
          g.fillStyle = "#6e4a28"; g.beginPath(); g.arc(30, 0, 6, 0, 7); g.fill();
          g.restore();
        };
        log(1240, 138, 0); log(1380, 138, 0); log(1065, 200, Math.PI / 2); log(1310, 308, Math.PI);
        return true;
      }

      // ════════ 롤러코스터 (닫힌 트랙 · 침목 · 두 레일 · 수직 루프 · 열차) ════════
      case "coasterRide": {
        const P = f.track, n = P.length;
        // 닫힌 캣멀-롬 곡선으로 부드럽게
        const pts = [];
        for (let i = 0; i < n; i++) {
          const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
          for (let t = 0; t < 1; t += 0.05) {
            const t2 = t * t, t3 = t2 * t;
            const fx = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
            pts.push([fx(p0[0], p1[0], p2[0], p3[0]), fx(p0[1], p1[1], p2[1], p3[1])]);
          }
        }
        const norm = (i) => { const a = pts[(i - 1 + pts.length) % pts.length], b = pts[(i + 1) % pts.length]; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L, dx / L, dy / L]; };
        const poly = (off, close = true) => { g.beginPath(); pts.forEach((p, i) => { const [nx, ny] = norm(i); const X = p[0] + nx * off, Y = p[1] + ny * off; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); if (close) g.closePath(); };
        // 그림자 (트랙이 높이 떠 있음)
        g.save(); g.translate(14, 18); g.strokeStyle = "rgba(0,0,0,0.22)"; g.lineWidth = 22; poly(0); g.stroke(); g.restore();
        // 침목
        g.strokeStyle = "#7a5332"; g.lineWidth = 4;
        pts.forEach((p, i) => { if (i % 2) return; const [nx, ny] = norm(i); g.beginPath(); g.moveTo(p[0] - nx * 13, p[1] - ny * 13); g.lineTo(p[0] + nx * 13, p[1] + ny * 13); g.stroke(); });
        // 레일 두 줄 + 가운데 등뼈
        g.strokeStyle = "#e5484d"; g.lineWidth = 6; poly(0); g.stroke();
        g.strokeStyle = "#d9dde3"; g.lineWidth = 3.5; poly(-9); g.stroke(); poly(9); g.stroke();
        // 수직 루프 (위에서 보면 길쭉한 고리)
        if (f.loop) {
          const [lx, ly, rx, ry] = f.loop;
          g.save(); g.translate(12, 16); g.strokeStyle = "rgba(0,0,0,0.2)"; g.lineWidth = 20; g.beginPath(); g.ellipse(lx, ly, rx, ry, 0, 0, 7); g.stroke(); g.restore();
          g.strokeStyle = "#7a5332"; g.lineWidth = 3;
          for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2; g.beginPath(); g.moveTo(lx + Math.cos(a) * (rx - 12), ly + Math.sin(a) * (ry - 12)); g.lineTo(lx + Math.cos(a) * (rx + 12), ly + Math.sin(a) * (ry + 12)); g.stroke(); }
          g.strokeStyle = "#ffd23f"; g.lineWidth = 6; g.beginPath(); g.ellipse(lx, ly, rx, ry, 0, 0, 7); g.stroke();
          g.strokeStyle = "#d9dde3"; g.lineWidth = 3; [-9, 9].forEach((o) => { g.beginPath(); g.ellipse(lx, ly, rx + o, ry + o, 0, 0, 7); g.stroke(); });
        }
        // 열차 (4칸 · 트랙 방향으로)
        const start = Math.floor(pts.length * 0.12);
        for (let k = 0; k < 4; k++) {
          const i = (start - k * 3 + pts.length) % pts.length, p = pts[i], [, , tx, ty] = norm(i);
          g.save(); g.translate(p[0], p[1]); g.rotate(Math.atan2(ty, tx));
          g.fillStyle = "rgba(0,0,0,0.3)"; roundRect(g, -14 + 4, -12 + 6, 28, 24, 6); g.fill();
          g.fillStyle = COLORS[k % 4]; roundRect(g, -14, -12, 28, 24, 6); g.fill();
          g.fillStyle = "#2a3140"; roundRect(g, -8, -8, 16, 16, 4); g.fill();
          g.fillStyle = "#f5c99b"; g.beginPath(); g.arc(-1, -3, 3.5, 0, 7); g.arc(-1, 4, 3.5, 0, 7); g.fill();
          if (k === 0) { g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(14, -10); g.lineTo(22, 0); g.lineTo(14, 10); g.closePath(); g.fill(); }
          g.restore();
        }
        return true;
      }
      case "coasterStation": {
        shadow(w / 2, h / 2.4);
        g.fillStyle = "#2a5bc0"; roundRect(g, x, y, w, h, 8); g.fill();
        for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#3e7bfa"; g.fillRect(x + i * (w / 9), y, w / 9, 18); }
        g.fillStyle = "rgba(0,0,0,0.2)"; g.fillRect(x, y + 18, w, 4);
        g.fillStyle = "#ffffff"; g.font = "bold 17px 'Jua', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("🎢 탑승장", cx, cy + 10);
        return true;
      }

      // ════════ 회전목마 (원형 무대 · 기둥에 꽂힌 말 · 거울 기둥 · 물결 지붕 테두리 · 전구) ════════
      case "carousel": {
        const R0 = Math.min(w, h) / 2 - 2;
        shadow(R0, R0 * 0.85);
        // 바깥 계단 · 나무 무대
        g.fillStyle = "#d9c7a0"; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill();
        g.fillStyle = "#b07a4f"; g.beginPath(); g.arc(cx, cy, R0 - 8, 0, 7); g.fill();
        g.strokeStyle = "#8a5a2e"; g.lineWidth = 1.5;
        for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34); g.lineTo(cx + Math.cos(a) * (R0 - 8), cy + Math.sin(a) * (R0 - 8)); g.stroke(); }
        // 물결 지붕 테두리 (반투명 · 아래가 보이게)
        for (let i = 0; i < 24; i++) {
          const a1 = (i / 24) * Math.PI * 2, a2 = ((i + 1) / 24) * Math.PI * 2;
          g.fillStyle = i % 2 ? "rgba(229,72,77,0.55)" : "rgba(255,255,255,0.55)";
          g.beginPath(); g.arc(cx, cy, R0 - 8, a1, a2); g.arc(cx, cy, R0 - 22, a2, a1, true); g.closePath(); g.fill();
          const am = (a1 + a2) / 2;
          g.beginPath(); g.arc(cx + Math.cos(am) * (R0 - 8), cy + Math.sin(am) * (R0 - 8), 6, 0, 7); g.fill();
        }
        // 전구
        for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2; g.fillStyle = i % 2 ? "#fff3b0" : "#ffd23f"; g.beginPath(); g.arc(cx + Math.cos(a) * (R0 - 15), cy + Math.sin(a) * (R0 - 15), 2.2, 0, 7); g.fill(); }
        // 말 (두 줄 · 원을 따라 같은 방향으로 달림)
        const horse = (hx, hy, ang, body) => {
          g.save(); g.translate(hx, hy); g.rotate(ang);
          g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(3, 4, 15, 7, 0, 0, 7); g.fill();
          g.fillStyle = body; g.beginPath(); g.ellipse(0, 0, 15, 7, 0, 0, 7); g.fill();              // 몸
          g.beginPath(); g.ellipse(15, 0, 7, 4, 0, 0, 7); g.fill();                                 // 목
          g.beginPath(); g.ellipse(22, 0, 6, 4.5, 0, 0, 7); g.fill();                               // 머리
          g.fillStyle = "#ffd23f"; g.fillRect(13, -4, 4, 8);                                         // 갈기
          g.strokeStyle = "#ffd23f"; g.lineWidth = 3; g.beginPath(); g.moveTo(-15, 0); g.quadraticCurveTo(-21, 4, -23, 0); g.stroke(); // 꼬리
          g.fillStyle = "#e5484d"; g.fillRect(-5, -7, 9, 14);                                        // 안장
          g.fillStyle = "#e9c46a"; g.beginPath(); g.arc(-1, 0, 3, 0, 7); g.fill();                   // 금색 기둥
          g.restore();
        };
        const BODY = ["#ffffff", "#f4e3c1", "#c8b6ff", "#ffffff", "#ffc2dc", "#a0e7ff"];
        for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; horse(cx + Math.cos(a) * (R0 - 42), cy + Math.sin(a) * (R0 - 42), a + Math.PI / 2, BODY[i % BODY.length]); }
        for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.5; horse(cx + Math.cos(a) * (R0 - 76), cy + Math.sin(a) * (R0 - 76), a + Math.PI / 2, BODY[(i + 2) % BODY.length]); }
        // 가운데 거울 기둥
        g.fillStyle = "#9b59b6"; g.beginPath(); g.arc(cx, cy, 30, 0, 7); g.fill();
        for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.fillStyle = "rgba(200,230,255,0.85)"; g.beginPath(); g.arc(cx + Math.cos(a) * 21, cy + Math.sin(a) * 21, 5, 0, 7); g.fill(); }
        g.fillStyle = "#ffd23f"; g.beginPath(); g.arc(cx, cy, 13, 0, 7); g.fill();
        g.fillStyle = "#e5484d"; g.beginPath(); g.arc(cx, cy, 6, 0, 7); g.fill();
        return true;
      }

      // ════════ 솜사탕 수레 (분홍 차양 · 유리 진열장 · 바퀴) ════════
      case "cottonCart": {
        shadow(w / 2, h / 2.6);
        g.fillStyle = "#3d4450"; [[x + 26, y + h - 4], [x + w - 26, y + h - 4]].forEach(([wx, wy]) => { g.beginPath(); g.arc(wx, wy, 13, 0, 7); g.fill(); g.fillStyle = "#c9ced6"; g.beginPath(); g.arc(wx, wy, 5, 0, 7); g.fill(); g.fillStyle = "#3d4450"; });
        g.fillStyle = "#ffffff"; roundRect(g, x + 6, y + 26, w - 12, h - 36, 10); g.fill();
        g.fillStyle = "#ff9fc4"; roundRect(g, x + 6, y + h - 30, w - 12, 18, 6); g.fill();
        g.fillStyle = "rgba(170,230,255,0.55)"; roundRect(g, x + 20, y + 34, w - 40, 30, 6); g.fill();
        ["#ffc2dc", "#c8b6ff", "#a0e7ff", "#ffc2dc", "#ffe08a"].forEach((c, i) => {
          const sx = x + 36 + i * ((w - 72) / 4);
          g.fillStyle = "#f1eee6"; g.beginPath(); g.moveTo(sx - 3, y + 62); g.lineTo(sx + 3, y + 62); g.lineTo(sx, y + 74); g.fill();
          g.fillStyle = c; g.beginPath(); g.arc(sx, y + 50, 12, 0, 7); g.fill();
          g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.arc(sx - 4, y + 46, 4, 0, 7); g.fill();
        });
        for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#ff6b9a"; g.beginPath(); g.moveTo(x + i * (w / 8), y + 4); g.lineTo(x + (i + 1) * (w / 8), y + 4); g.lineTo(x + (i + 1) * (w / 8), y + 20); g.arc(x + (i + 0.5) * (w / 8), y + 20, w / 16, 0, Math.PI); g.closePath(); g.fill(); }
        return true;
      }

      // ════════ 핫도그 가게 (빨간 줄무늬 차양 + 지붕 위 큰 핫도그 모형) ════════
      case "hotdogStand": {
        shadow(w / 2, h / 2.6);
        g.fillStyle = "#f1eee6"; roundRect(g, x + 8, y + 36, w - 16, h - 40, 8); g.fill();
        g.fillStyle = "#d0cbc0"; g.fillRect(x + 8, y + h - 20, w - 16, 16);
        for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#e5484d"; g.beginPath(); g.moveTo(x + i * (w / 10), y + 30); g.lineTo(x + (i + 1) * (w / 10), y + 30); g.lineTo(x + (i + 1) * (w / 10), y + 42); g.arc(x + (i + 0.5) * (w / 10), y + 42, w / 20, 0, Math.PI); g.closePath(); g.fill(); }
        // 큰 핫도그 모형
        const hx = cx, hy = y + 20;
        g.fillStyle = "rgba(0,0,0,0.2)"; g.beginPath(); g.ellipse(hx + 4, hy + 8, 66, 16, 0, 0, 7); g.fill();
        g.fillStyle = "#e9b26a"; g.beginPath(); g.ellipse(hx, hy + 4, 62, 16, 0, 0, 7); g.fill();            // 빵
        g.fillStyle = "#f5c98a"; g.beginPath(); g.ellipse(hx, hy, 58, 11, 0, 0, 7); g.fill();
        g.fillStyle = "#c0392b"; g.beginPath(); g.ellipse(hx, hy - 2, 70, 9, 0, 0, 7); g.fill();               // 소시지
        g.fillStyle = "rgba(255,255,255,0.3)"; g.beginPath(); g.ellipse(hx - 12, hy - 5, 40, 3, 0, 0, 7); g.fill();
        g.strokeStyle = "#ffd23f"; g.lineWidth = 3; g.beginPath();                                                   // 머스터드
        for (let i = 0; i <= 12; i++) { const px = hx - 54 + i * 9, py = hy - 2 + (i % 2 ? -4 : 4); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
        // 판매대 위 핫도그들
        [x + 40, x + 80, x + 120, x + 160].forEach((sx) => { g.fillStyle = "#e9b26a"; g.beginPath(); g.ellipse(sx, y + 62, 13, 5, 0, 0, 7); g.fill(); g.fillStyle = "#c0392b"; g.beginPath(); g.ellipse(sx, y + 61, 14, 3, 0, 0, 7); g.fill(); });
        return true;
      }

      // ════════ 음료 가게 (파란 줄무늬 차양 + 지붕 위 큰 컵 모형) ════════
      case "drinkStand": {
        shadow(w / 2, h / 2.6);
        g.fillStyle = "#f1eee6"; roundRect(g, x + 8, y + 36, w - 16, h - 40, 8); g.fill();
        g.fillStyle = "#d0cbc0"; g.fillRect(x + 8, y + h - 20, w - 16, 16);
        for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#1c7ed6"; g.beginPath(); g.moveTo(x + i * (w / 10), y + 30); g.lineTo(x + (i + 1) * (w / 10), y + 30); g.lineTo(x + (i + 1) * (w / 10), y + 42); g.arc(x + (i + 0.5) * (w / 10), y + 42, w / 20, 0, Math.PI); g.closePath(); g.fill(); }
        // 큰 컵 모형 (위에서 비스듬히)
        const ux = cx, uy = y + 16;
        g.fillStyle = "rgba(0,0,0,0.2)"; g.beginPath(); g.ellipse(ux + 4, uy + 10, 30, 12, 0, 0, 7); g.fill();
        g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(ux - 28, uy - 6); g.lineTo(ux + 28, uy - 6); g.lineTo(ux + 20, uy + 22); g.lineTo(ux - 20, uy + 22); g.closePath(); g.fill();
        g.fillStyle = "#ff9f43"; g.fillRect(ux - 25, uy + 2, 50, 10);
        g.fillStyle = "#1c7ed6"; g.beginPath(); g.ellipse(ux, uy - 6, 30, 9, 0, 0, 7); g.fill();               // 뚜껑
        g.fillStyle = "#4cc9f0"; g.beginPath(); g.ellipse(ux, uy - 8, 24, 6, 0, 0, 7); g.fill();
        g.strokeStyle = "#e5484d"; g.lineWidth = 5; g.lineCap = "round";                                          // 빨대
        g.beginPath(); g.moveTo(ux + 6, uy - 8); g.lineTo(ux + 16, uy - 30); g.lineTo(ux + 28, uy - 32); g.stroke(); g.lineCap = "butt";
        g.fillStyle = "#ffe066"; g.beginPath(); g.arc(ux - 30, uy - 4, 9, 0, 7); g.fill();                       // 레몬 조각
        g.strokeStyle = "#f5c518"; g.lineWidth = 1.5; for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.beginPath(); g.moveTo(ux - 30, uy - 4); g.lineTo(ux - 30 + Math.cos(a) * 8, uy - 4 + Math.sin(a) * 8); g.stroke(); }
        // 판매대 위 컵들
        ["#ff9f43", "#e5484d", "#39d98a", "#b388ff"].forEach((c, i) => { const sx = x + 44 + i * 40; g.fillStyle = "#ffffff"; g.fillRect(sx - 8, y + 54, 16, 16); g.fillStyle = c; g.fillRect(sx - 8, y + 58, 16, 6); g.fillStyle = "#e5484d"; g.fillRect(sx + 2, y + 46, 2, 10); });
        return true;
      }
      case "bench":
        box(g, f, "#a4703f", "#6e4a28", 4);
        g.strokeStyle = "#6e4a28"; g.lineWidth = 2; for (let xx = x + 10; xx < x + w; xx += 16) { g.beginPath(); g.moveTo(xx, y + 4); g.lineTo(xx, y + h - 6); g.stroke(); }
        return true;
      case "lamp":
        g.fillStyle = "rgba(255,230,150,0.22)"; g.beginPath(); g.arc(cx, cy, 30, 0, 7); g.fill();
        g.fillStyle = "#3d4450"; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill();
        g.fillStyle = "#ffe066"; g.beginPath(); g.arc(cx, cy, 5, 0, 7); g.fill();
        return true;
      case "balloonCart":
        box(g, f, "#f1eee6", "#a9a39a", 6);
        COLORS.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x + 10 + (i % 3) * 20, y - 4 - Math.floor(i / 3) * 18, 10, 0, 7); g.fill(); });
        return true;
      case "queue":
        g.strokeStyle = "#c9ced6"; g.lineWidth = 3;
        for (let yy = y + 10; yy <= y + h; yy += 25) { g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); }
        g.fillStyle = "#8a919c"; for (let xx = x; xx <= x + w; xx += 45) [y + 10, y + 35, y + 60].forEach((yy) => { if (yy <= y + h) { g.beginPath(); g.arc(xx, yy, 4, 0, 7); g.fill(); } });
        return true;
      case "flowerPot":
        g.fillStyle = "#c0592b"; g.beginPath(); g.arc(cx, cy, w / 2, 0, 7); g.fill();
        g.fillStyle = "#3f8a4a"; g.beginPath(); g.arc(cx, cy, w / 2 - 5, 0, 7); g.fill();
        ["#ff6b9a", "#ffd23f", "#ffffff"].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(cx - 6 + i * 6, cy - 3 + (i % 2) * 6, 4, 0, 7); g.fill(); });
        return true;
      case "pillar":
        g.fillStyle = "#8a919c"; g.beginPath(); g.arc(cx, cy, w / 2, 0, 7); g.fill();
        g.fillStyle = "#c9ced6"; g.beginPath(); g.arc(cx - 2, cy - 2, w / 2 - 4, 0, 7); g.fill();
        return true;
      case "cottonSign":
        g.fillStyle = "#f1eee6"; g.fillRect(cx - 3, cy, 6, h / 2);
        g.fillStyle = "#ffc2dc"; g.beginPath(); g.arc(cx, cy - 4, w / 2 - 2, 0, 7); g.fill();
        g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx - 8, cy - 12, 8, 0, 7); g.fill();
        return true;
      case "parasolTable":
        g.fillStyle = "rgba(0,0,0,0.2)"; g.beginPath(); g.arc(cx + 4, cy + 6, w / 2, 0, 7); g.fill();
        for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#3e7bfa"; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, w / 2, (i / 8) * Math.PI * 2, ((i + 1) / 8) * Math.PI * 2); g.closePath(); g.fill(); }
        return true;
      case "trash":
        g.fillStyle = "#39a85c"; g.beginPath(); g.arc(cx, cy, w / 2, 0, 7); g.fill();
        g.fillStyle = "#2b7f45"; g.beginPath(); g.arc(cx, cy, w / 2 - 5, 0, 7); g.fill();
        return true;
      case "ticketBooth":
        box(g, f, "#ffd23f", "#c9a21f", 8);
        g.fillStyle = "#e5484d"; g.fillRect(x, y, w, 16);
        g.fillStyle = "#a0e7ff"; [x + 24, x + 84, x + 144].forEach((xx) => g.fillRect(xx, y + 28, 36, 26));
        g.fillStyle = "#3d4450"; g.font = "bold 14px 'Jua', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("TICKET", cx, y + 68);
        return true;
      case "turnstile":
        g.fillStyle = "#8a919c"; roundRect(g, x, y, w, h, 6); g.fill();
        g.strokeStyle = "#e9edf2"; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 14, cy); g.lineTo(cx + 14, cy); g.moveTo(cx, cy - 12); g.lineTo(cx, cy + 12); g.stroke();
        return true;
      case "gateArch":
        g.fillStyle = "#e5484d"; g.fillRect(x, y, 30, h); g.fillRect(x + w - 30, y, 30, h);
        g.fillStyle = "#ffd23f"; roundRect(g, x + 20, y + 4, w - 40, 26, 13); g.fill();
        g.fillStyle = "#e5484d"; g.font = "bold 18px 'Jua', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("★ WELCOME ★", cx, y + 18);
        return true;
      case "shelf":
        box(g, f, "#a4703f", "#6e4a28", 4);
        for (let xx = x + 12; xx < x + w - 10; xx += 22) { g.fillStyle = COLORS[(xx / 22 | 0) % COLORS.length]; roundRect(g, xx, y + 8, 16, h - 18, 4); g.fill(); }
        return true;
      case "teddy":
        shadow(w / 2, h / 2.4);
        g.fillStyle = "#b07a4f"; g.beginPath(); g.arc(cx, cy + 8, 30, 0, 7); g.fill();
        g.beginPath(); g.arc(cx, cy - 16, 22, 0, 7); g.fill();
        g.beginPath(); g.arc(cx - 18, cy - 32, 9, 0, 7); g.arc(cx + 18, cy - 32, 9, 0, 7); g.fill();
        g.fillStyle = "#3d2a18"; g.beginPath(); g.arc(cx - 7, cy - 18, 3, 0, 7); g.arc(cx + 7, cy - 18, 3, 0, 7); g.fill();
        g.fillStyle = "#e5484d"; g.fillRect(cx - 10, cy + 2, 20, 6);
        return true;
      case "balloons":
        COLORS.forEach((c, i) => {
          const bx = x + 10 + (i % 3) * 20, by = y + 10 + Math.floor(i / 3) * 22;
          g.strokeStyle = "#ffffff"; g.lineWidth = 1; g.beginPath(); g.moveTo(bx, by + 10); g.lineTo(cx, y + h + 10); g.stroke();
          g.fillStyle = c; g.beginPath(); g.ellipse(bx, by, 10, 12, 0, 0, 7); g.fill();
        });
        return true;
    }
    return false;
  }

  return { data, paint, paintFurniture: (g, f, api) => paintThing(g, f, api), bg: "assets/images/map-park.png" };
})());
