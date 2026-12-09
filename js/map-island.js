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
    const ROOMS = [
      { id: "jungle",     name: "열대 정글",     ...R(220, 80, 900, 500),     floor: "grass" },
      { id: "spring",     name: "샘물",         ...R(1160, 80, 1640, 480),   floor: "grass2" },
      { id: "lighthouse", name: "등대",         ...R(2140, 80, 2720, 560),   floor: "rock" },
      { id: "shipwreck",  name: "난파선",       ...R(80, 700, 640, 1200),    floor: "deck" },
      { id: "camp",       name: "모닥불 캠프",   ...R(1100, 760, 1700, 1140), floor: "sand" },
      { id: "radio",      name: "무전기 오두막", ...R(2080, 760, 2600, 1180), floor: "hut" },
      { id: "cave",       name: "동굴",         ...R(120, 1400, 700, 1820),  floor: "cave" },
      { id: "beach",      name: "해변",         ...R(1000, 1460, 1840, 1820), floor: "sand2" },
      { id: "treasure",   name: "보물 지도 바위", ...R(2100, 1400, 2720, 1820), floor: "rock2" },
    ];
    const P = (id, x1, y1, x2, y2) => ({ id, name: "오솔길", ...R(x1, y1, x2, y2), floor: "path" });
    const CORRIDORS = [
      P("pCampSpring", 1360, 480, 1460, 760),
      P("pJungleSpring", 900, 240, 1160, 340),
      P("pSpringLight", 1640, 240, 2140, 340),
      P("pJungleShip", 340, 500, 440, 700),
      P("pCampShip", 640, 900, 1100, 1000),
      P("pCampRadio", 1700, 900, 2080, 1000),
      P("pLightRadio", 2300, 560, 2400, 760),
      P("pCampBeach", 1360, 1140, 1460, 1460),
      P("pShipCave", 300, 1200, 400, 1400),
      P("pCaveBeach", 700, 1580, 1000, 1680),
      P("pBeachTreasure", 1840, 1580, 2100, 1680),
      P("pRadioTreasure", 2300, 1180, 2400, 1400),
    ];
    // 덩굴 문 (오솔길이 장소에 닿는 곳 · 방해꾼 「문 잠금」 때 덩굴로 막힘)
    const DOORS = [
      { id: "d_jun1", room: "jungle",     ...R(900, 240, 940, 340) },
      { id: "d_jun2", room: "jungle",     ...R(340, 460, 440, 500) },
      { id: "d_spr1", room: "spring",     ...R(1360, 440, 1460, 480) },
      { id: "d_spr2", room: "spring",     ...R(1120, 240, 1160, 340) },
      { id: "d_spr3", room: "spring",     ...R(1640, 240, 1680, 340) },
      { id: "d_lig1", room: "lighthouse", ...R(2100, 240, 2140, 340) },
      { id: "d_lig2", room: "lighthouse", ...R(2300, 560, 2400, 600) },
      { id: "d_shp1", room: "shipwreck",  ...R(340, 700, 440, 740) },
      { id: "d_shp2", room: "shipwreck",  ...R(640, 900, 680, 1000) },
      { id: "d_shp3", room: "shipwreck",  ...R(300, 1160, 400, 1200) },
      { id: "d_rad1", room: "radio",      ...R(2040, 900, 2080, 1000) },
      { id: "d_rad2", room: "radio",      ...R(2300, 760, 2400, 800) },
      { id: "d_rad3", room: "radio",      ...R(2300, 1180, 2400, 1220) },
      { id: "d_cav1", room: "cave",       ...R(300, 1400, 400, 1440) },
      { id: "d_cav2", room: "cave",       ...R(700, 1580, 740, 1680) },
      { id: "d_bch1", room: "beach",      ...R(1360, 1460, 1460, 1500) },
      { id: "d_bch2", room: "beach",      ...R(960, 1580, 1000, 1680) },
      { id: "d_bch3", room: "beach",      ...R(1840, 1580, 1880, 1680) },
      { id: "d_trs1", room: "treasure",   ...R(2060, 1580, 2100, 1680) },
      { id: "d_trs2", room: "treasure",   ...R(2300, 1360, 2400, 1400) },
    ];

    const FURNITURE = [];
    const F = (type, x1, y1, x2, y2, solid = true, extra = {}) => FURNITURE.push({ type, ...R(x1, y1, x2, y2), solid, ...extra });

    // 모닥불 캠프 (가운데 · 긴급회의)
    F("campfire", 1360, 910, 1440, 990);
    F("tent", 1130, 790, 1250, 880, true, { c: "#e5484d" });
    F("tent", 1550, 790, 1670, 880, true, { c: "#3e7bfa" });
    F("log", 1290, 1060, 1510, 1090);
    F("log", 1160, 940, 1190, 1060, true, { v: true });
    F("log", 1610, 940, 1640, 1060, true, { v: true });
    F("crate", 1130, 1080, 1190, 1130);
    // 열대 정글
    [[300, 160], [520, 140], [760, 170], [300, 400], [640, 330], [820, 420]].forEach(([x, y]) => F("palm", x - 18, y - 18, x + 18, y + 18));
    F("bush", 420, 240, 520, 300); F("bush", 700, 220, 780, 280);
    F("flowers", 460, 380, 600, 450, false);
    F("herbs", 560, 100, 680, 150);
    // 샘물
    F("pond", 1290, 150, 1520, 320);
    F("rock", 1180, 380, 1240, 440); F("rock", 1560, 100, 1620, 150);
    F("bucket", 1550, 380, 1590, 420);
    // 등대
    F("lighthouse", 2470, 120, 2650, 300);
    F("rock", 2160, 100, 2240, 160); F("rock", 2640, 440, 2700, 520);
    F("generator", 2200, 440, 2290, 500);
    // 난파선
    F("hull", 120, 760, 400, 900);
    F("mast", 470, 800, 600, 830, false);
    F("barrel", 120, 1000, 170, 1050); F("barrel", 180, 1030, 230, 1080);
    F("crate", 480, 1080, 560, 1150); F("crate", 540, 1040, 600, 1090);
    // 무전기 오두막
    F("radioDesk", 2400, 800, 2580, 860);
    F("hammock", 2120, 1080, 2280, 1130, false);
    F("crate", 2500, 1090, 2580, 1160);
    F("antenna", 2120, 790, 2160, 830);
    // 동굴
    [[200, 1480], [600, 1460], [180, 1760], [640, 1780], [420, 1700]].forEach(([x, y]) => F("stalagmite", x - 22, y - 22, x + 22, y + 22));
    F("painting", 300, 1404, 560, 1424, false);
    F("glowMush", 520, 1560, 600, 1620, false);
    // 해변
    F("sos", 1120, 1560, 1420, 1660, false);
    F("umbrella", 1560, 1520, 1640, 1600);
    F("boat", 1640, 1700, 1820, 1790);
    F("shell", 1060, 1740, 1100, 1770, false); F("shell", 1500, 1760, 1540, 1790, false);
    // 보물 지도 바위
    F("bigRock", 2300, 1500, 2520, 1660);
    F("xmark", 2600, 1700, 2680, 1780, false);
    F("chest", 2140, 1740, 2220, 1800);
    F("rock", 2640, 1420, 2700, 1480);

    // 미션 장치 위치 (장소마다 3곳)
    const DEVICE_SPOTS = {
      jungle:     [{ x: 250, y: 280 },  { x: 870, y: 120 },  { x: 520, y: 470 }],
      spring:     [{ x: 1190, y: 120 }, { x: 1610, y: 300 }, { x: 1400, y: 380 }],
      lighthouse: [{ x: 2180, y: 400 }, { x: 2690, y: 360 }, { x: 2420, y: 120 }],
      shipwreck:  [{ x: 110, y: 1150 }, { x: 610, y: 740 },  { x: 340, y: 960 }],
      radio:      [{ x: 2560, y: 960 }, { x: 2110, y: 860 }, { x: 2420, y: 1150 }],
      cave:       [{ x: 160, y: 1600 }, { x: 670, y: 1500 }, { x: 420, y: 1800 }],
      beach:      [{ x: 1030, y: 1490 }, { x: 1810, y: 1500 }, { x: 1300, y: 1790 }],
      treasure:   [{ x: 2130, y: 1430 }, { x: 2690, y: 1600 }, { x: 2420, y: 1790 }],
    };
    return { ROOMS, CORRIDORS, DOORS, FURNITURE, DEVICE_SPOTS, COURTYARDS: [], SPAWN: { x: 1400, y: 950, rad: 130 } };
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
  function floor(g, r) {
    const s = FLOORS[r.floor] || FLOORS.path;
    g.fillStyle = s.base; g.fillRect(r.x, r.y, r.w, r.h);
    g.save(); g.beginPath(); g.rect(r.x, r.y, r.w, r.h); g.clip();
    if (s.plank) {
      g.strokeStyle = s.plank; g.lineWidth = 3;
      for (let y = r.y; y < r.y + r.h; y += 26) { g.beginPath(); g.moveTo(r.x, y); g.lineTo(r.x + r.w, y); g.stroke(); }
      g.lineWidth = 2;
      for (let y = r.y, row = 0; y < r.y + r.h; y += 26, row++)
        for (let x = r.x + (row % 2) * 70; x < r.x + r.w; x += 140) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 26); g.stroke(); }
    }
    if (s.dots) {
      g.fillStyle = s.dots;
      for (let i = 0; i < (r.w * r.h) / 700; i++) {
        const x = r.x + ((i * 7919) % r.w), y = r.y + ((i * 104729) % r.h);
        g.fillRect(x, y, 3, 3);
      }
    }
    if (s.ripple) {
      g.strokeStyle = s.ripple; g.lineWidth = 2;
      for (let y = r.y + 30; y < r.y + r.h; y += 46) {
        g.beginPath();
        for (let x = r.x; x <= r.x + r.w; x += 20) g.lineTo(x, y + Math.sin((x + y) / 40) * 5);
        g.stroke();
      }
    }
    if (s.blades) {
      g.strokeStyle = s.blades; g.lineWidth = 2;
      for (let i = 0; i < (r.w * r.h) / 1400; i++) {
        const x = r.x + ((i * 6151) % r.w), y = r.y + ((i * 92821) % r.h);
        g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y - 8); g.moveTo(x, y); g.lineTo(x + 3, y - 8); g.stroke();
      }
    }
    if (s.cracks) {
      g.strokeStyle = s.cracks; g.lineWidth = 2;
      for (let i = 0; i < (r.w * r.h) / 9000; i++) {
        const x = r.x + ((i * 3571) % r.w), y = r.y + ((i * 48611) % r.h);
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18, y + 8); g.lineTo(x + 26, y + 24); g.stroke();
      }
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
    // 얕은 물 · 모래 해안 · 정글
    for (let cy = 0; cy < ROWS; cy++) for (let cx = 0; cx < COLS; cx++) {
      const d = dist[cy * COLS + cx], x = cx * CELL, y = cy * CELL;
      if (d === 0 || d > 7) continue;
      if (d === 7) { g.fillStyle = "rgba(90,200,220,0.35)"; g.fillRect(x, y, CELL, CELL); }
      else if (d >= 5) { g.fillStyle = "#d9c08a"; g.fillRect(x, y, CELL, CELL); }
      else { g.fillStyle = "#1f4d2c"; g.fillRect(x, y, CELL, CELL); }
    }
    // 정글 나무 덮개 (걸을 수 없는 땅 위에)
    for (let cy = 0; cy < ROWS; cy += 2) for (let cx = 0; cx < COLS; cx += 2) {
      const d = dist[cy * COLS + cx];
      if (d < 1 || d > 4) continue;
      const x = cx * CELL + ((cx * 13 + cy * 7) % 10), y = cy * CELL + ((cx * 5 + cy * 11) % 10);
      const r = 18 + ((cx * 31 + cy * 17) % 10);
      g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.arc(x + 4, y + 6, r, 0, 7); g.fill();
      g.fillStyle = (cx + cy) % 4 === 0 ? "#2f7a43" : "#28683a"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = "rgba(120,200,110,0.25)"; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.35, r * 0.45, 0, 7); g.fill();
    }
    // 걸을 수 있는 땅
    CORRIDORS.forEach((c) => floor(g, c));
    ROOMS.forEach((r) => floor(g, r));
    DOORS.forEach((d) => floor(g, { ...d, floor: "path" }));
    // 땅 테두리 (부드러운 그림자)
    g.strokeStyle = "rgba(20,40,20,0.55)"; g.lineWidth = 3;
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
    // 덩굴 문 기둥
    DOORS.forEach((d) => {
      g.fillStyle = "#5b3d22";
      if (d.horizontal) { g.fillRect(d.x - 6, d.y - 4, 10, d.h + 8); g.fillRect(d.x + d.w - 4, d.y - 4, 10, d.h + 8); }
      else { g.fillRect(d.x - 4, d.y - 6, d.w + 8, 10); g.fillRect(d.x - 4, d.y + d.h - 4, d.w + 8, 10); }
    });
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
      case "chest":
        box(g, f, "#a4703f", "#6e4a28", 6);
        g.fillStyle = "#ffd23f"; g.fillRect(x, y + 18, w, 6); g.fillRect(cx - 6, y + 14, 12, 14);
        return true;
    }
    return false;
  }

  return { data, paint, paintFurniture: (g, f, api) => paintThing(g, f, api), bg: "assets/images/map-island.png" };
})());
