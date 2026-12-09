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
    const ROOMS = PLACES.map((p) => ({ id: p.id, name: p.name, ...p.main, floor: p.floor }));
    const CORRIDORS = [];
    PLACES.forEach((p) => p.parts.forEach((r, i) => CORRIDORS.push({ id: `${p.id}_${i}`, name: p.name, ...r, floor: p.floor, part: p.id })));

    // 산책로 (꺾이는 점을 이어 폭 w) · 양 끝 장소(중앙 광장 제외)에 입구
    const DOORS = [];
    const path = (id, from, to, pts, w = 100) => {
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

    // 중앙 광장 (긴급회의 · 시작 위치)
    F("infoBooth", 1340, 920, 1420, 1000);
    F("bench", 1120, 790, 1220, 820); F("bench", 1540, 790, 1640, 820);
    F("bench", 1120, 1110, 1220, 1140); F("bench", 1540, 1110, 1640, 1140);
    T("lamp", 1110, 960, 10); T("lamp", 1650, 960, 10);
    F("balloonCart", 1560, 1000, 1620, 1060);
    // 관람차
    F("ferrisWheel", 230, 150, 530, 450);
    F("queue", 560, 240, 740, 300, false);
    T("flowerPot", 600, 480, 18);
    // 후룸라이드
    F("flume", 1040, 110, 1520, 200);
    F("splash", 1410, 240, 1530, 340);
    F("logBoat", 1100, 250, 1200, 300);
    // 롤러코스터
    F("coasterTrack", 1990, 120, 2680, 360, false);
    F("coasterStation", 2060, 400, 2260, 480);
    [[2120, 190], [2340, 140], [2560, 200], [2440, 320]].forEach(([x, y]) => T("pillar", x, y, 12));
    F("coasterCar", 2420, 420, 2560, 470, true);
    // 회전목마
    F("carousel", 220, 880, 460, 1120);
    T("flowerPot", 520, 860, 18); T("flowerPot", 140, 1180, 18);
    // 솜사탕 가게
    F("cottonStand", 2300, 850, 2480, 930);
    T("cottonSign", 2560, 860, 30);
    F("parasolTable", 2220, 1060, 2290, 1130); F("parasolTable", 2480, 1060, 2550, 1130);
    // 푸드코트
    F("foodStall", 200, 1470, 400, 1540, true, { c: "#e5484d", label: "핫도그" });
    F("foodStall", 470, 1470, 680, 1540, true, { c: "#3e7bfa", label: "음료" });
    F("parasolTable", 270, 1640, 340, 1710); F("parasolTable", 520, 1660, 590, 1730);
    T("trash", 700, 1580, 14);
    // 매표소
    F("ticketBooth", 1300, 1570, 1500, 1650);
    F("turnstile", 1180, 1680, 1230, 1720); F("turnstile", 1570, 1680, 1620, 1720);
    F("gateArch", 1180, 1502, 1620, 1540, false);
    // 기념품 가게
    F("shelf", 2160, 1450, 2320, 1500); F("shelf", 2400, 1450, 2580, 1500);
    F("teddy", 2500, 1640, 2580, 1720);
    F("balloons", 2160, 1640, 2220, 1700, false);
    T("trash", 2080, 1660, 14);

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
    return { ROOMS, CORRIDORS, DOORS, FURNITURE, DEVICE_SPOTS, COURTYARDS: [], SPAWN: { x: 1380, y: 960, rad: 140 } };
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
    // 땅 테두리 (연석)
    g.strokeStyle = "rgba(90,70,50,0.55)"; g.lineWidth = 3;
    g.beginPath();
    for (let cy = 0; cy < ROWS; cy++) for (let cx = 0; cx < COLS; cx++) {
      if (!isWalkCell(cx, cy)) continue;
      const x = cx * CELL, y = cy * CELL;
      if (!isWalkCell(cx, cy - 1)) { g.moveTo(x, y); g.lineTo(x + CELL, y); }
      if (!isWalkCell(cx, cy + 1)) { g.moveTo(x, y + CELL); g.lineTo(x + CELL, y + CELL); }
      if (!isWalkCell(cx - 1, cy)) { g.moveTo(x, y); g.lineTo(x, y + CELL); }
      if (!isWalkCell(cx + 1, cy)) { g.moveTo(x + CELL, y); g.lineTo(x + CELL, y + CELL); }
    }
    g.stroke();
    // 입구 기둥 (풍선 장식)
    DOORS.forEach((d, i) => {
      const posts = d.horizontal ? [[d.x - 2, d.y + d.h / 2], [d.x + d.w + 2, d.y + d.h / 2]] : [[d.x + d.w / 2, d.y - 2], [d.x + d.w / 2, d.y + d.h + 2]];
      posts.forEach(([px, py], k) => {
        g.fillStyle = "#f1eee6"; g.beginPath(); g.arc(px, py, 7, 0, 7); g.fill();
        g.fillStyle = ["#e5484d", "#3e7bfa", "#ffd23f", "#39d98a"][(i + k) % 4]; g.beginPath(); g.arc(px, py - 12, 7, 0, 7); g.fill();
      });
    });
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
  const LAKES = [[1780, 640, 130, 85]];                     // 호수 (하나)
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
      case "infoBooth":
        shadow(48, 40);
        g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx, cy, 40, 0, 7); g.fill();
        for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#e5484d" : "#ffffff"; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 40, (i / 8) * Math.PI * 2, ((i + 1) / 8) * Math.PI * 2); g.closePath(); g.fill(); }
        g.fillStyle = "#1c7ed6"; g.beginPath(); g.arc(cx, cy, 20, 0, 7); g.fill();
        g.fillStyle = "#fff"; g.font = "bold 22px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("i", cx, cy + 1);
        return true;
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
      case "ferrisWheel": {
        const R0 = Math.min(w, h) / 2 - 6;
        g.fillStyle = "rgba(0,0,0,0.2)"; g.beginPath(); g.arc(cx + 8, cy + 10, R0, 0, 7); g.fill();
        g.strokeStyle = "#e9edf2"; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, R0 - 16, 0, 7); g.stroke();
        g.lineWidth = 3;
        for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * (R0 - 16), cy + Math.sin(a) * (R0 - 16)); g.stroke(); }
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2, px = cx + Math.cos(a) * (R0 - 16), py = cy + Math.sin(a) * (R0 - 16);
          g.fillStyle = COLORS[i % COLORS.length]; roundRect(g, px - 14, py - 12, 28, 24, 6); g.fill();
          g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(px - 9, py - 7, 18, 7);
        }
        g.fillStyle = "#ffd23f"; g.beginPath(); g.arc(cx, cy, 18, 0, 7); g.fill();
        g.fillStyle = "#e5484d"; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill();
        return true;
      }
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
      case "flume":
        g.fillStyle = "#c9ced6"; roundRect(g, x, y, w, h, 40); g.fill();
        g.fillStyle = "#2f8fc9"; roundRect(g, x + 10, y + 10, w - 20, h - 20, 32); g.fill();
        g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 3;
        for (let xx = x + 40; xx < x + w - 30; xx += 50) { g.beginPath(); g.arc(xx, cy, 12, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
        return true;
      case "splash":
        g.fillStyle = "#c9ced6"; g.beginPath(); g.ellipse(cx, cy, w / 2, h / 2, 0, 0, 7); g.fill();
        g.fillStyle = "#4cc9f0"; g.beginPath(); g.ellipse(cx, cy, w / 2 - 8, h / 2 - 8, 0, 0, 7); g.fill();
        g.fillStyle = "rgba(255,255,255,0.8)"; [[-20, -10], [10, -18], [24, 6], [-6, 14]].forEach(([dx, dy]) => { g.beginPath(); g.arc(cx + dx, cy + dy, 6, 0, 7); g.fill(); });
        return true;
      case "logBoat":
        shadow(w / 2, h / 2.2);
        g.fillStyle = "#8a5a2e"; roundRect(g, x, y, w, h, 22); g.fill();
        g.fillStyle = "#a4703f"; roundRect(g, x + 8, y + 8, w - 16, h - 16, 14); g.fill();
        g.fillStyle = "#5b3a1c"; [x + 30, x + 60].forEach((xx) => g.fillRect(xx, y + 8, 4, h - 16));
        return true;
      case "coasterTrack":
        g.strokeStyle = "rgba(0,0,0,0.2)"; g.lineWidth = 14;
        const pathT = () => { g.beginPath(); g.moveTo(x + 40, y + h - 20); g.bezierCurveTo(x + 80, y - 40, x + w * 0.35, y + 20, x + w * 0.45, y + h * 0.4); g.bezierCurveTo(x + w * 0.55, y + h * 0.8, x + w * 0.75, y - 20, x + w - 30, y + h * 0.3); g.bezierCurveTo(x + w + 10, y + h * 0.7, x + w * 0.7, y + h + 30, x + w * 0.55, y + h - 10); };
        pathT(); g.stroke();
        g.strokeStyle = "#e5484d"; g.lineWidth = 10; pathT(); g.stroke();
        g.strokeStyle = "#ffe0e0"; g.lineWidth = 2; g.setLineDash([6, 8]); pathT(); g.stroke(); g.setLineDash([]);
        return true;
      case "coasterStation":
        box(g, f, "#3e7bfa", "#2a5bc0", 8);
        g.fillStyle = "#ffffff"; g.font = "bold 18px 'Jua', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("탑승장", cx, cy - 2);
        return true;
      case "pillar":
        g.fillStyle = "#8a919c"; g.beginPath(); g.arc(cx, cy, w / 2, 0, 7); g.fill();
        g.fillStyle = "#c9ced6"; g.beginPath(); g.arc(cx - 2, cy - 2, w / 2 - 4, 0, 7); g.fill();
        return true;
      case "coasterCar":
        shadow(w / 2, h / 2.4);
        for (let i = 0; i < 3; i++) { g.fillStyle = COLORS[i]; roundRect(g, x + i * (w / 3) + 2, y, w / 3 - 4, h, 10); g.fill(); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x + i * (w / 3) + 10, y + 10, w / 3 - 20, h - 20); }
        return true;
      case "carousel": {
        const R0 = Math.min(w, h) / 2 - 4;
        shadow(R0, R0 * 0.8);
        for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? "#ffd23f" : "#e5484d"; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R0, (i / 12) * Math.PI * 2, ((i + 1) / 12) * Math.PI * 2); g.closePath(); g.fill(); }
        g.strokeStyle = "#ffffff"; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.stroke();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2, px = cx + Math.cos(a) * R0 * 0.68, py = cy + Math.sin(a) * R0 * 0.68;
          g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(px, py, 12, 7, a, 0, 7); g.fill();
          g.fillStyle = "#b388ff"; g.beginPath(); g.arc(px + Math.cos(a) * 10, py + Math.sin(a) * 10, 5, 0, 7); g.fill();
        }
        g.fillStyle = "#b388ff"; g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fill();
        g.fillStyle = "#ffd23f"; g.beginPath(); g.arc(cx, cy, 10, 0, 7); g.fill();
        return true;
      }
      case "cottonStand":
        box(g, f, "#ff9fc4", "#d6658f", 8);
        for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#ff6b9a"; g.fillRect(x + i * (w / 6), y, w / 6, 14); }
        ["#ffc2dc", "#c8b6ff", "#a0e7ff"].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x + 40 + i * 50, y + 46, 16, 0, 7); g.fill(); });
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
      case "foodStall":
        box(g, f, "#f1eee6", "#a9a39a", 6);
        for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#ffffff" : f.c; g.fillRect(x + i * (w / 8), y, w / 8, 18); }
        g.fillStyle = "#3d4450"; g.font = "bold 18px 'Jua', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(f.label || "", cx, y + 44);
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
