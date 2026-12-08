/* =====================================================================
   units.js — 출제 단원 목록 (6학년 1·2학기)

   ▸ 선생님이 방을 만들 때 단원을 하나 이상 고르면, 미션마다 고른 단원 중
     하나에서 문제가 나옵니다.
   ▸ 「비례식과 비례배분」(62-propor) 은 원래 문제(questions.js)와
     장소별 미니게임(전력 회로 · 용액 배합 …)을 그대로 씁니다.
   ▸ 다른 단원은 어느 장소에서나 「🔐 잠금 장치」 미니게임으로 나옵니다.
     (문제는 questions-6.js)
   ===================================================================== */

const UNIT_LIST = [
  { id: "61-fracdiv", sem: "6-1", name: "분수의 나눗셈",           short: "분수÷자연수",   icon: "➗" },
  { id: "61-prism",   sem: "6-1", name: "각기둥과 각뿔",           short: "각기둥·각뿔",   icon: "🔺" },
  { id: "61-decdiv",  sem: "6-1", name: "소수의 나눗셈",           short: "소수÷자연수",   icon: "🔢" },
  { id: "61-ratio",   sem: "6-1", name: "비와 비율",               short: "비와 비율",     icon: "⚖️" },
  { id: "61-graph",   sem: "6-1", name: "여러 가지 그래프",        short: "그래프",        icon: "📊" },
  { id: "61-cuboid",  sem: "6-1", name: "직육면체의 부피와 겉넓이", short: "부피·겉넓이",   icon: "📦" },
  { id: "62-fracdiv", sem: "6-2", name: "분수의 나눗셈",           short: "분수÷분수",     icon: "➗" },
  { id: "62-decdiv",  sem: "6-2", name: "소수의 나눗셈",           short: "소수÷소수",     icon: "🔢" },
  { id: "62-space",   sem: "6-2", name: "공간과 입체",             short: "쌓기나무",      icon: "🧊" },
  { id: "62-propor",  sem: "6-2", name: "비례식과 비례배분",       short: "비례식·비례배분", icon: "🧪" },
  { id: "62-circle",  sem: "6-2", name: "원의 넓이",               short: "원의 넓이",     icon: "⭕" },
  { id: "62-solid",   sem: "6-2", name: "원기둥, 원뿔, 구",        short: "원기둥·원뿔·구", icon: "🥫" },
];
const DEFAULT_UNITS = ["62-propor"];   // 처음 기본값: 원래 게임과 같게 비례식과 비례배분만
const PROPOR_UNIT = "62-propor";

function UNIT_INFO(id) { return UNIT_LIST.find((u) => u.id === id) || null; }
function UNIT_NAME(id) {
  const u = UNIT_INFO(id);
  return u ? `${u.sem} ${u.name}` : id;
}
// 문제 → 단원 id (원래 비례식 문제에는 pack 이 없음)
function packOf(q) { return (q && q.pack) || PROPOR_UNIT; }

// 설정값 정리: 배열(또는 Firebase 가 돌려준 객체) → 올바른 단원 id 배열 (최소 1개)
function normalizeUnits(raw) {
  let arr = Array.isArray(raw) ? raw : raw && typeof raw === "object" ? Object.values(raw) : [];
  arr = UNIT_LIST.map((u) => u.id).filter((id) => arr.includes(id));
  return arr.length ? arr : DEFAULT_UNITS.slice();
}
