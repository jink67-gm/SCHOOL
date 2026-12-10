/* =====================================================================
   scenes.js — 배경 그림 (SVG · 인터넷 없이 직접 그림)
   ▸ SCENES.title  : 첫 화면 (학교 · 섬 · 놀이공원이 함께 보이는 밤 풍경)
   ▸ SCENES.school / island / park : 맵별 스토리(인트로) 화면 배경
   ===================================================================== */
const SCENES = (() => {
  const stars = (n, w, h, seed = 1) => {
    let s = "", x = seed;
    for (let i = 0; i < n; i++) {
      x = (x * 9301 + 49297) % 233280; const px = (x / 233280) * w;
      x = (x * 9301 + 49297) % 233280; const py = (x / 233280) * h;
      x = (x * 9301 + 49297) % 233280; const r = 0.6 + (x / 233280) * 1.4;
      s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r.toFixed(2)}" fill="#fff" opacity="${(0.3 + r / 3).toFixed(2)}"><animate attributeName="opacity" values="${(0.2 + r / 4).toFixed(2)};0.9;${(0.2 + r / 4).toFixed(2)}" dur="${(2 + (i % 5)).toFixed(1)}s" repeatCount="indefinite"/></circle>`;
    }
    return s;
  };
  const svg = (body) => `<svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${body}</svg>`;

  // 작은 그림 조각
  const schoolBld = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
      <rect x="0" y="40" width="300" height="140" fill="#1b2540"/><rect x="110" y="0" width="80" height="180" fill="#212d4d"/>
      <circle cx="150" cy="30" r="16" fill="#0d1426" stroke="#3a4a75" stroke-width="3"/><line x1="150" y1="30" x2="150" y2="20" stroke="#3a4a75" stroke-width="3"/>
      ${[20, 60, 210, 250].map((wx) => `<rect x="${wx}" y="70" width="28" height="26" fill="#2b3a63"/><rect x="${wx}" y="120" width="28" height="26" fill="#2b3a63"/>`).join("")}
      <rect x="132" y="130" width="36" height="50" fill="#0d1426"/></g>`;
  const palm = (x, y, s = 1, c = "#0b1f1a") => `<g transform="translate(${x},${y}) scale(${s})" fill="${c}">
      <path d="M0 0 C4 -40 10 -80 22 -120 L28 -118 C18 -80 12 -40 8 0 Z"/>
      <path d="M25 -120 C0 -130 -30 -118 -48 -96 C-20 -112 5 -112 25 -116Z"/><path d="M25 -120 C50 -134 80 -124 96 -100 C70 -116 46 -116 25 -116Z"/>
      <path d="M25 -120 C14 -150 -10 -160 -30 -158 C-6 -148 10 -136 25 -118Z"/><path d="M25 -120 C40 -152 66 -160 84 -152 C60 -146 42 -136 25 -118Z"/></g>`;
  const ferris = (x, y, r, c = "#2a2f4a", lit = false) => `<g transform="translate(${x},${y})" stroke="${c}" fill="none" stroke-width="4">
      <circle r="${r}"/><circle r="${r * 0.15}" fill="${c}"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<line x1="0" y1="0" x2="${(Math.cos(a) * r).toFixed(1)}" y2="${(Math.sin(a) * r).toFixed(1)}" stroke-width="2"/><rect x="${(Math.cos(a) * r - 7).toFixed(1)}" y="${(Math.sin(a) * r).toFixed(1)}" width="14" height="12" rx="3" fill="${lit ? ["#e5484d", "#ffd23f", "#3e7bfa", "#39d98a"][i % 4] : c}" stroke="none" opacity="${lit ? 0.85 : 1}"/>`; }).join("")}
      <line x1="0" y1="0" x2="${-r * 0.6}" y2="${r * 1.25}"/><line x1="0" y1="0" x2="${r * 0.6}" y2="${r * 1.25}"/></g>`;
  const coaster = (x, y, c = "#252a44") => `<g transform="translate(${x},${y})" stroke="${c}" fill="none" stroke-width="5">
      <path d="M0 120 C40 -40 90 -40 130 60 C160 130 190 0 230 -10 C270 -20 300 80 340 120"/>
      ${[20, 60, 100, 140, 180, 220, 260, 300].map((px) => `<line x1="${px}" y1="120" x2="${px}" y2="${[95, 5, 10, 85, 70, 0, 40, 100][px / 40 | 0] ?? 60}" stroke-width="2"/>`).join("")}
      <circle cx="200" cy="40" r="34" stroke-width="5"/></g>`;
  const moon = (x, y, r = 34) => `<circle cx="${x}" cy="${y}" r="${r * 1.5}" fill="#fff6d0" opacity=".06"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff3c4"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.2}" r="${r * 0.85}" fill="#0b1330"/>`;

  // ── 첫 화면: 왼쪽 학교 · 가운데 섬과 등대 · 오른쪽 놀이공원 ──
  const title = svg(`
    <defs><linearGradient id="sc-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2346"/><stop offset="1" stop-color="#050b1a"/></linearGradient></defs>
    ${stars(70, 1200, 300, 7)}
    ${moon(980, 80, 30)}
    <rect x="0" y="380" width="1200" height="120" fill="url(#sc-sea)"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M${120 + i * 280} ${420 + (i % 2) * 30} q20 -8 40 0 t40 0" stroke="#3a6fa0" stroke-width="2" fill="none" opacity=".5"/>`).join("")}
    <path d="M0 380 L0 330 L360 330 L380 380 Z" fill="#0e1527"/>
    ${schoolBld(40, 150, 1)}
    <path d="M470 392 C520 330 640 320 720 392 Z" fill="#0c1c1a"/>
    ${palm(560, 360, 0.8)}${palm(640, 372, 0.6)}
    <g><rect x="690" y="270" width="18" height="90" fill="#1b2540"/><rect x="690" y="285" width="18" height="10" fill="#7a2a33"/><rect x="690" y="315" width="18" height="10" fill="#7a2a33"/>
      <polygon points="699,240 720,320 678,320" fill="#ffe28a" opacity=".1"><animate attributeName="opacity" values=".05;.25;.05" dur="3s" repeatCount="indefinite"/></polygon>
      <rect x="686" y="258" width="26" height="14" fill="#ffd23f" opacity=".7"/><polygon points="684,258 714,258 699,244" fill="#1b2540"/></g>
    <path d="M820 380 L820 340 L1200 340 L1200 380 Z" fill="#0e1527"/>
    ${ferris(960, 250, 90, "#2a2f4a")}
    ${coaster(820, 220)}
  `);

  // ── 학교 인트로: 멈춰 버린 밤의 학교 (시계 탑 · 꺼진 창문 하나만 깜빡) ──
  const school = svg(`
    ${stars(80, 1200, 320, 3)}${moon(1020, 120)}
    <rect x="0" y="420" width="1200" height="80" fill="#0a0f1d"/>
    ${schoolBld(330, 170, 1.8)}
    <rect x="401" y="296" width="50" height="47" fill="#ffd23f" opacity=".0"><animate attributeName="opacity" values="0;0;.6;0;0" dur="5s" repeatCount="indefinite"/></rect>
    <rect x="0" y="410" width="1200" height="10" fill="#141c33"/>
    ${[60, 160, 980, 1100].map((x) => `<rect x="${x}" y="300" width="6" height="110" fill="#141c33"/><circle cx="${x + 3}" cy="296" r="9" fill="#1b2540"/>`).join("")}
  `);

  // ── 무인도 인트로: 폭풍 뒤 밤바다 · 난파선 · 꺼진 등대 · 야자수 섬 ──
  const island = svg(`
    <defs><linearGradient id="sc-sea2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f3358"/><stop offset="1" stop-color="#04101f"/></linearGradient></defs>
    ${stars(60, 1200, 300, 11)}${moon(240, 120)}
    <g fill="#16213d" opacity=".9"><ellipse cx="760" cy="80" rx="160" ry="34"/><ellipse cx="880" cy="96" rx="120" ry="26"/><ellipse cx="420" cy="130" rx="140" ry="22"/></g>
    <rect x="0" y="330" width="1200" height="170" fill="url(#sc-sea2)"/>
    ${Array.from({ length: 14 }, (_, i) => `<path d="M${(i * 97) % 1200} ${350 + (i * 37) % 130} q18 -8 36 0 t36 0" stroke="#4c86b8" stroke-width="2" fill="none" opacity=".45"><animateTransform attributeName="transform" type="translate" values="0 0;14 0;0 0" dur="${3 + (i % 3)}s" repeatCount="indefinite"/></path>`).join("")}
    <path d="M500 352 C580 270 860 260 980 352 Z" fill="#0d2a22"/>
    <path d="M520 352 C600 320 860 316 960 352 Z" fill="#c7a86b" opacity=".35"/>
    ${palm(620, 340, 1.1)}${palm(720, 330, 0.85)}${palm(860, 342, 1)}
    <g transform="translate(930,200)"><rect x="0" y="40" width="30" height="110" fill="#1c2742"/><rect x="0" y="60" width="30" height="14" fill="#6b2630"/><rect x="0" y="100" width="30" height="14" fill="#6b2630"/>
      <rect x="-4" y="22" width="38" height="20" fill="#2b3550"/><polygon points="-6,22 36,22 15,4" fill="#1c2742"/></g>
    <g transform="translate(150,330) rotate(-12)"><path d="M0 0 L220 0 L190 46 L30 46 Z" fill="#2a1c14"/><rect x="90" y="-110" width="8" height="112" fill="#2a1c14"/>
      <path d="M98 -104 L170 -40 L98 -30 Z" fill="#c9c2b0" opacity=".55"/><rect x="40" y="12" width="20" height="14" fill="#120c08"/></g>
    <g fill="#ffb347"><circle cx="700" cy="346" r="6" opacity=".8"><animate attributeName="opacity" values=".4;1;.4" dur="1.2s" repeatCount="indefinite"/></circle></g>
  `);

  // ── 놀이공원 인트로: 불이 꺼진 밤의 놀이공원 (관람차 · 롤러코스터 · 회전목마 지붕 · 꺼진 전구) ──
  const park = svg(`
    ${stars(70, 1200, 300, 5)}${moon(1050, 120)}
    <rect x="0" y="400" width="1200" height="100" fill="#0a0f1d"/>
    ${ferris(300, 230, 150, "#262c48")}
    ${coaster(640, 230, "#232843")}
    <g transform="translate(560,300)"><polygon points="0,40 80,0 160,40" fill="#2a2342"/><rect x="10" y="40" width="140" height="60" fill="#1d1a33"/>
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${10 + i * 20} 40 q10 12 20 0" fill="#3a2d55"/>`).join("")}<line x1="80" y1="0" x2="80" y2="-18" stroke="#2a2342" stroke-width="3"/><polygon points="80,-18 96,-12 80,-6" fill="#3a2d55"/></g>
    <path d="M0 392 Q300 360 600 392 T1200 392" stroke="#20263f" stroke-width="2" fill="none"/>
    ${Array.from({ length: 30 }, (_, i) => `<circle cx="${20 + i * 40}" cy="${392 - Math.sin((i / 29) * Math.PI) * 18}" r="4" fill="#2e3550"><animate attributeName="fill" values="#2e3550;#2e3550;#ffd23f;#2e3550" dur="${4 + (i % 4)}s" begin="${(i % 7) * 0.6}s" repeatCount="indefinite"/></circle>`).join("")}
    <g transform="translate(980,300)"><rect x="0" y="0" width="20" height="100" fill="#1b2034"/><rect x="160" y="0" width="20" height="100" fill="#1b2034"/><rect x="-6" y="-24" width="192" height="30" rx="15" fill="#1d2238"/></g>
  `);

  return { title, school, island, park };
})();
