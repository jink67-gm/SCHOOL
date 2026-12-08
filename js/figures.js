/* =====================================================================
   figures.js — 문제 그림 (SVG) · 인터넷 없이 이 화면 안에서 직접 그립니다.

   Figures.svg(figure) → SVG 문자열 (그릴 수 없으면 "")
     band   띠그래프        { title, items: [[이름, 백분율|null], …] }   (null → "?")
     pie    원그래프        { title, items }
     poly3d 각기둥 · 각뿔   { kind: "prism"|"pyramid", n }
     box    직육면체        { l, w, h, u }   (값 대신 "?" 가능)
     iso    쌓기나무        { g: [[높이…], …] }   (첫 줄이 가장 뒤, 마지막 줄이 가장 앞)
     top    위에서 본 모양   { g }   (각 칸에 쌓은 개수, 0은 빈칸)
     circle 원             { r | d, half? }
     cylnet 원기둥 전개도    { r, h }
   ===================================================================== */

const Figures = (() => {
  const C = ["#4cc9f0", "#ffd23f", "#ff6b9a", "#39d98a", "#b388ff", "#ff9f43", "#7bdff2"];
  const INK = "#e8f3ff", SUB = "#9fb6d6", UNK = "#c9d3e6";   // UNK: 모르는 칸(?)
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const txt = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" fill="${o.fill || INK}" font-size="${o.size || 16}" font-weight="${o.w || 700}" text-anchor="${o.anchor || "middle"}" dominant-baseline="middle" font-family="Noto Sans KR, sans-serif">${esc(s)}</text>`;
  const wrap = (w, h, body) => `<svg class="fig-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const pctText = (p) => (p == null ? "?" : p + "%");

  // ── 띠그래프 ──
  function band(f) {
    const W = 520, X = 20, Y = 44, BW = 480, BH = 70;
    let x = X, out = txt(W / 2, 18, f.title || "", { size: 17 });
    const known = f.items.reduce((a, [, p]) => a + (p || 0), 0);
    const missing = f.items.filter(([, p]) => p == null).length;
    f.items.forEach(([name, p], i) => {
      const share = p == null ? (100 - known) / Math.max(1, missing) : p;
      const w = (BW * share) / 100;
      out += `<rect x="${x}" y="${Y}" width="${w}" height="${BH}" fill="${p == null ? UNK : C[i % C.length]}" fill-opacity="0.9" stroke="#0a1128" stroke-width="2"/>`;
      if (w >= 44) {
        out += txt(x + w / 2, Y + 24, name, { fill: "#0a1128", size: w < 70 ? 12 : 14 });
        out += txt(x + w / 2, Y + 48, pctText(p), { fill: "#0a1128", size: 15 });
      } else {
        out += txt(x + w / 2, Y + BH + 16, name, { size: 12, fill: SUB });
        out += txt(x + w / 2, Y + BH / 2, pctText(p), { fill: "#0a1128", size: 12 });
      }
      x += w;
    });
    out += `<rect x="${X}" y="${Y}" width="${BW}" height="${BH}" fill="none" stroke="${INK}" stroke-width="2"/>`;
    // 10% 눈금
    for (let i = 0; i <= 10; i++) out += `<line x1="${X + (BW * i) / 10}" y1="${Y + BH}" x2="${X + (BW * i) / 10}" y2="${Y + BH + 6}" stroke="${SUB}"/>`;
    return wrap(W, 140, out);
  }

  // ── 원그래프 ──
  function pie(f) {
    const W = 420, H = 300, cx = 150, cy = 160, R = 115;
    let out = txt(W / 2, 18, f.title || "", { size: 17 });
    const known = f.items.reduce((a, [, p]) => a + (p || 0), 0);
    const missing = f.items.filter(([, p]) => p == null).length;
    let a0 = -Math.PI / 2;
    f.items.forEach(([name, p], i) => {
      const share = p == null ? (100 - known) / Math.max(1, missing) : p;
      const a1 = a0 + (Math.PI * 2 * share) / 100;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const p0 = [cx + R * Math.cos(a0), cy + R * Math.sin(a0)], p1 = [cx + R * Math.cos(a1), cy + R * Math.sin(a1)];
      out += `<path d="M${cx},${cy} L${p0[0]},${p0[1]} A${R},${R} 0 ${large} 1 ${p1[0]},${p1[1]} Z" fill="${p == null ? UNK : C[i % C.length]}" fill-opacity="0.9" stroke="#0a1128" stroke-width="2"/>`;
      const am = (a0 + a1) / 2;
      if (share >= 8) out += txt(cx + R * 0.62 * Math.cos(am), cy + R * 0.62 * Math.sin(am), pctText(p), { fill: "#0a1128", size: 15 });
      // 범례
      const ly = 60 + i * 30;
      out += `<rect x="290" y="${ly - 9}" width="18" height="18" rx="3" fill="${p == null ? UNK : C[i % C.length]}" fill-opacity="0.9"/>`;
      out += txt(316, ly, `${name} ${share < 8 ? "(" + pctText(p) + ")" : ""}`, { anchor: "start", size: 15 });
      a0 = a1;
    });
    out += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${INK}" stroke-width="2"/>`;
    return wrap(W, H, out);
  }

  // ── 각기둥 · 각뿔 (밑면 정다각형, 비스듬히 본 모양 · 보이지 않는 모서리는 점선) ──
  function poly3d(f) {
    const n = Math.max(3, Math.min(10, f.n | 0));
    const W = 300, H = 280, cx = 150, rx = 95, ry = 34, top = 60, bottom = 220;
    const base = (y) => Array.from({ length: n }, (_, i) => {
      const a = Math.PI / 2 + (Math.PI * 2 * i) / n + (n % 2 === 0 ? Math.PI / n : 0);
      return [cx + rx * Math.cos(a), y + ry * Math.sin(a), Math.sin(a)];
    });
    const B = base(bottom);
    const line = (p, q, back) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${back ? SUB : INK}" stroke-width="${back ? 1.6 : 2.6}" ${back ? 'stroke-dasharray="6 5"' : ""} stroke-linecap="round"/>`;
    let out = "";
    // 밑면 테두리 (뒤쪽 = 화면 위쪽 모서리는 점선)
    for (let i = 0; i < n; i++) {
      const p = B[i], q = B[(i + 1) % n];
      out += line(p, q, f.kind === "prism" ? (p[2] + q[2]) / 2 < -0.05 : (p[2] + q[2]) / 2 < -0.05);
    }
    if (f.kind === "pyramid") {
      const apex = [cx, top - 10];
      B.forEach((p) => { out += line(apex, p, p[2] < -0.2); });
      out += `<circle cx="${apex[0]}" cy="${apex[1]}" r="4" fill="${C[1]}"/>`;
    } else {
      const T = base(top);
      for (let i = 0; i < n; i++) out += line(T[i], T[(i + 1) % n], false);
      for (let i = 0; i < n; i++) out += line(T[i], B[i], B[i][2] < -0.2);
      out += `<polygon points="${T.map((p) => p[0] + "," + p[1]).join(" ")}" fill="${C[0]}" fill-opacity=".18"/>`;
    }
    out += `<polygon points="${B.map((p) => p[0] + "," + p[1]).join(" ")}" fill="${C[0]}" fill-opacity=".12"/>`;
    return wrap(W, H, out);
  }

  // ── 직육면체 (가로·세로·높이 표시) ──
  function box(f) {
    const W = 340, H = 250;
    const num = (v) => (typeof v === "number" ? v : parseFloat(v)) || 4;
    const l = num(f.l), w = num(f.w), h = num(f.h === "?" ? (num(f.l) + num(f.w)) / 2 : f.h);
    const m = Math.max(l, w * 0.6, h);
    const s = 150 / m;
    const L = l * s, D = w * s * 0.55, Hh = h * s;
    const x0 = 60, y0 = 205;
    const P = { a: [x0, y0], b: [x0 + L, y0], c: [x0 + L, y0 - Hh], d: [x0, y0 - Hh] };
    const off = [D * 0.8, -D * 0.8];
    const sh = (p) => [p[0] + off[0], p[1] + off[1]];
    const poly = (pts, fill, op) => `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" fill="${fill}" fill-opacity="${op}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
    let out = "";
    out += `<line x1="${P.a[0]}" y1="${P.a[1]}" x2="${sh(P.a)[0]}" y2="${sh(P.a)[1]}" stroke="${SUB}" stroke-dasharray="6 5" stroke-width="1.6"/>`;
    out += `<line x1="${sh(P.a)[0]}" y1="${sh(P.a)[1]}" x2="${sh(P.b)[0]}" y2="${sh(P.b)[1]}" stroke="${SUB}" stroke-dasharray="6 5" stroke-width="1.6"/>`;
    out += `<line x1="${sh(P.a)[0]}" y1="${sh(P.a)[1]}" x2="${sh(P.d)[0]}" y2="${sh(P.d)[1]}" stroke="${SUB}" stroke-dasharray="6 5" stroke-width="1.6"/>`;
    out += poly([P.a, P.b, P.c, P.d], C[0], 0.22);
    out += poly([P.d, P.c, sh(P.c), sh(P.d)], C[0], 0.35);
    out += poly([P.b, sh(P.b), sh(P.c), P.c], C[0], 0.12);
    const u = f.u || "";
    out += txt((P.a[0] + P.b[0]) / 2, y0 + 18, `${f.l}${u}`, { fill: C[1], size: 17 });
    out += txt(P.b[0] + off[0] / 2 + 22, y0 + off[1] / 2 + 8, `${f.w}${u}`, { fill: C[1], size: 17 });
    out += txt(x0 - 10, y0 - Hh / 2, `${f.h}${f.h === "?" ? "" : u}`, { fill: C[1], size: 17, anchor: "end" });
    return wrap(W, H, out);
  }

  // ── 쌓기나무 (등각 투영) ──
  function iso(f) {
    const g = f.g, rows = g.length, cols = g[0].length;
    const a = 40;                       // 정육면체 한 변의 화면 크기
    const cx = a * 0.866, cy = a * 0.5;
    // 화면 좌표: 오른쪽 = 열(+), 왼쪽 아래 = 행(+, 앞쪽)
    const pt = (c, r, z) => [ (c - r) * cx, (c + r) * cy - z * a ];
    const cubes = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) for (let z = 0; z < g[r][c]; z++) cubes.push([c, r, z]);
    // 뒤에서 앞으로, 아래에서 위로 그리기
    cubes.sort((p, q) => (p[0] + p[1] - q[0] - q[1]) || (p[2] - q[2]));
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    cubes.forEach(([c, r, z]) => {
      [[c, r, z], [c + 1, r, z], [c, r + 1, z], [c + 1, r + 1, z + 1], [c, r, z + 1]].forEach((p) => {
        const [x, y] = pt(...p); minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      });
    });
    const pad = 14, ox = pad - minX, oy = pad - minY;
    const P = (c, r, z) => { const [x, y] = pt(c, r, z); return (x + ox).toFixed(1) + "," + (y + oy).toFixed(1); };
    const face = (pts, fill) => `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="#0a1128" stroke-width="1.6" stroke-linejoin="round"/>`;
    let out = "";
    cubes.forEach(([c, r, z]) => {
      out += face([P(c, r, z + 1), P(c + 1, r, z + 1), P(c + 1, r + 1, z + 1), P(c, r + 1, z + 1)], "#ffe28a");  // 윗면
      out += face([P(c, r + 1, z), P(c + 1, r + 1, z), P(c + 1, r + 1, z + 1), P(c, r + 1, z + 1)], "#f0b43c"); // 앞면(왼쪽 아래)
      out += face([P(c + 1, r, z), P(c + 1, r + 1, z), P(c + 1, r + 1, z + 1), P(c + 1, r, z + 1)], "#c98a1e"); // 오른쪽 면
    });
    const W = Math.ceil(maxX - minX + pad * 2), H = Math.ceil(maxY - minY + pad * 2);
    return wrap(W, H, out);
  }

  // ── 위에서 본 모양 + 수 ──
  function topView(f) {
    const g = f.g, rows = g.length, cols = g[0].length, s = 54, pad = 30;
    let out = "";
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (!g[r][c]) continue;
      const x = pad + c * s, y = pad + r * s;
      out += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#ffe28a" fill-opacity=".9" stroke="#0a1128" stroke-width="2"/>`;
      out += txt(x + s / 2, y + s / 2 + 1, g[r][c], { fill: "#0a1128", size: 24, w: 900 });
    }
    const W = pad * 2 + cols * s, H = pad * 2 + rows * s + 16;
    out += txt(W / 2, H - 12, "▲ 앞", { fill: SUB, size: 14 });
    return wrap(W, H, out);
  }

  // ── 원 ──
  function circle(f) {
    const W = 260, H = f.half ? 170 : 260, cx = 130, cy = f.half ? 140 : 130, R = 100;
    let out = f.half
      ? `<path d="M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy} Z" fill="${C[0]}" fill-opacity=".2" stroke="${INK}" stroke-width="2.6"/>`
      : `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${C[0]}" fill-opacity=".15" stroke="${INK}" stroke-width="2.6"/>`;
    out += `<circle cx="${cx}" cy="${cy}" r="4" fill="${C[1]}"/>`;
    if (f.d != null) {
      out += `<line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="${C[1]}" stroke-width="2.6"/>`;
      out += txt(cx, cy - 16, `지름 ${f.d}cm`, { fill: C[1], size: 17 });
    } else {
      out += `<line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="${C[1]}" stroke-width="2.6"/>`;
      out += txt(cx + R / 2, cy - 16, `${f.r}cm`, { fill: C[1], size: 17 });
    }
    return wrap(W, H, out);
  }

  // ── 원기둥 전개도 ──
  function cylnet(f) {
    const W = 360, H = 300, rw = 200, rh = 110, x = 100, y = 95, R = 36;
    let out = "";
    out += `<rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="${C[0]}" fill-opacity=".18" stroke="${INK}" stroke-width="2.4"/>`;
    out += `<circle cx="${x + rw / 2}" cy="${y - R}" r="${R}" fill="${C[0]}" fill-opacity=".25" stroke="${INK}" stroke-width="2.4"/>`;
    out += `<circle cx="${x + rw / 2}" cy="${y + rh + R}" r="${R}" fill="${C[0]}" fill-opacity=".25" stroke="${INK}" stroke-width="2.4"/>`;
    out += `<line x1="${x + rw / 2}" y1="${y - R}" x2="${x + rw / 2 + R}" y2="${y - R}" stroke="${C[1]}" stroke-width="2.2"/>`;
    out += txt(x + rw / 2 + R + 30, y - R, `${f.r}cm`, { fill: C[1], size: 16 });
    out += txt(x - 12, y + rh / 2, `${f.h}cm`, { fill: C[1], size: 16, anchor: "end" });
    out += txt(x + rw / 2, y + rh / 2, "옆면", { fill: SUB, size: 15 });
    return wrap(W, H, out);
  }

  const DRAW = { band, pie, poly3d, box, iso, top: topView, circle, cylnet };
  function svg(fig) {
    try { return fig && DRAW[fig.type] ? DRAW[fig.type](fig) : ""; } catch (e) { console.error(e); return ""; }
  }
  return { svg };
})();
