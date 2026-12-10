/* =====================================================================
   maps.js — 맵 고르기 (🏫 학교 / 🏝️ 무인도)

   ▸ 선생님이 방 설정에서 맵을 고르면 모든 기기가 같은 맵을 씁니다. (settings.mapId)
   ▸ 맵마다 바뀌는 것: 지도 · 미션 장소와 이름 · 스토리 · 긴급회의 위치 · 「복구율」 같은 말
   ▸ 바뀌지 않는 것: 게임 규칙 · 미니게임 · 문제 (출제 단원은 맵과 상관없이 고른 대로)
   ▸ 비례식 단원의 미니게임 종류(type)는 학교와 같은 8가지를 장소 이름만 바꿔 씁니다.
   ===================================================================== */

const MAP_LIST = [
  { id: "school", name: "멈춰버린 학교", short: "학교", icon: "🏫" },
  { id: "island", name: "무인도 탈출", short: "무인도", icon: "🏝️" },
  { id: "park", name: "멈춰버린 놀이공원", short: "놀이공원", icon: "🎡" },
];
const DEFAULT_MAP = "school";

const MapTheme = (() => {
  // 학교 맵의 원래 값 (처음 한 번 저장)
  const ORIG = {
    defs: JSON.parse(JSON.stringify(MISSION_DEFS)),
    story: STORY_LINES.slice(),
    storyFT: STORY_LINES_FT.slice(),
    emergency: { x: CONFIG.EMERGENCY.x, y: CONFIG.EMERGENCY.y },
  };

  const THEMES = {
    school: {
      defs: ORIG.defs,
      story: ORIG.story, storyFT: ORIG.storyFT,
      emergency: ORIG.emergency,
      terms: {
        repair: "학교 복구율", mapTitle: "학교 지도", win: "학교 복구 성공!", lose: "학교 복구 실패",
        timeUp: "제한 시간 안에 학교를 모두 복구하지 못했어요.", fakeNote: "(학교 복구율은 오르지 않아요 · 나만 보여요)",
        meetingPlace: "중앙 복도", boIcon: "⚡", boName: "정전", boStart: "정전을 일으켰어요!", boSab: "정전 중", boStu: "정전! 앞이 잘 안 보여요",
        ab2Kind: "door", ab2Icon: "🔒", ab2Name: "문 잠금", ab2Pick: "🔒 잠글 교실 고르기",
        ftStudent: "미션을 해결해 학교를 복구하세요.", sabGoal: "학교 복구를 막으세요.", auStudent: "학교의 미션을 해결하세요.",
      },
    },
    island: {
      defs: {
        lighthouse: { type: "power",   title: "등대 불빛 전력 복구", short: "등대 전력",       icon: "⚡", done: "등대 불빛 켜짐" },
        jungle:     { type: "liquid",  title: "약초 물약 배합",      short: "정글 약초 물약",   icon: "🌿", done: "물약 완성" },
        shipwreck:  { type: "recipe",  title: "비상식량 나누기",     short: "난파선 비상식량",  icon: "🍖", done: "식량 준비 완료" },
        cave:       { type: "books",   title: "동굴 벽화 정리",      short: "동굴 벽화",       icon: "📜", done: "벽화 해독 완료" },
        beach:      { type: "teams",   title: "구조대 팀 편성",      short: "해변 구조대",     icon: "🏳️", done: "구조대 편성 완료" },
        radio:      { type: "volume",  title: "무전기 신호 세기",    short: "오두막 무전기",   icon: "📻", done: "무전 연결 성공" },
        treasure:   { type: "evacmap", title: "보물 지도 축척",      short: "보물 지도",       icon: "🗺️", done: "보물 위치 발견" },
        spring:     { type: "water",   title: "식수 나르기",         short: "샘물 식수",       icon: "💧", done: "식수 확보" },
      },
      story: [
        "폭풍우를 만난 우리 배가 이름 모를 섬에 떠밀려 왔다.",
        "등대는 꺼져 있고, 무전기도 고장 났다.",
        "구조선이 우리를 찾게 하려면",
        "섬 곳곳에 숨겨진 수학 문제를 풀어 구조 신호를 완성해야 한다.",
        "하지만 우리 가운데 누군가가",
        "구조를 몰래 방해하고 있다.",
        "모닥불 곁에 모여 의심스러운 친구를 찾아내자.",
        "모든 미션을 해결하고 무인도를 탈출하라!",
      ],
      storyFT: [
        "폭풍우를 만난 우리 배가 이름 모를 섬에 떠밀려 왔다.",
        "등대는 꺼져 있고, 무전기도 고장 났다.",
        "구조선이 우리를 찾게 하려면",
        "섬 곳곳에 숨겨진 수학 문제를 풀어 구조 신호를 완성해야 한다.",
        "그런데 정글 속에서 「얼음 술래」가 돌아다닌다!",
        "잡히면 얼음! 친구가 「땡」 해 주면 다시 움직일 수 있다.",
        "모든 미션을 해결하고 무인도를 탈출하라!",
      ],
      emergency: { x: 1650, y: 1280 },
      terms: {
        repair: "구조 신호", mapTitle: "섬 지도", win: "구조 신호 완성! 무인도 탈출 성공!", lose: "구조 실패",
        timeUp: "제한 시간 안에 구조 신호를 완성하지 못했어요.", fakeNote: "(구조 신호는 오르지 않아요 · 나만 보여요)",
        meetingPlace: "모닥불 캠프", boIcon: "🌫️", boName: "짙은 안개", boStart: "짙은 안개를 일으켰어요!", boSab: "안개 중", boStu: "짙은 안개! 앞이 잘 안 보여요", boFog: "196,206,216",
        ab2Kind: "tide", ab2Icon: "🌊", ab2Name: "밀물", ab2Pick: "🌊 밀물이 들어올 섬 고르기", ab2Stu: "밀물! 발이 물에 잠겨 느려져요", ab2Sab: "밀물",
        ftStudent: "미션을 해결해 구조 신호를 완성하세요.", sabGoal: "구조를 막으세요.", auStudent: "섬 곳곳의 미션을 해결하세요.",
      },
    },
  };

  THEMES.park = {
    defs: {
      coaster:  { type: "power",   title: "롤러코스터 전력 복구", short: "롤러코스터 전력", icon: "⚡", done: "롤러코스터 출발!" },
      cotton:   { type: "liquid",  title: "솜사탕 색소 배합",     short: "솜사탕 색소",     icon: "🍭", done: "솜사탕 완성" },
      food:     { type: "recipe",  title: "핫도그 레시피",        short: "푸드코트 레시피", icon: "🌭", done: "음식 준비 완료" },
      souvenir: { type: "books",   title: "기념품 진열하기",      short: "기념품 진열",     icon: "🧸", done: "진열 완료" },
      ticket:   { type: "teams",   title: "매표소 수익 나누기",   short: "매표소 수익",     icon: "🎟️", done: "정산 완료" },
      carousel: { type: "volume",  title: "회전목마 음악 소리",   short: "회전목마 음악",   icon: "🎠", done: "음악 재생" },
      ferris:   { type: "evacmap", title: "관람차 전망 지도 축척", short: "관람차 전망 지도", icon: "🎡", done: "전망 지도 완성" },
      flume:    { type: "water",   title: "후룸라이드 물 채우기", short: "후룸라이드 물",   icon: "💦", done: "물길 가득!" },
    },
    story: [
      "내일은 우리 동네 놀이공원이 다시 문을 여는 날.",
      "그런데 개장 전날 밤, 놀이공원의 불이 모두 꺼져 버렸다.",
      "놀이기구가 다시 움직이려면",
      "놀이공원 곳곳에 숨겨진 수학 문제를 풀어야 한다.",
      "하지만 우리 가운데 누군가가",
      "몰래 개장을 방해하고 있다.",
      "중앙 광장에 모여 의심스러운 친구를 찾아내자.",
      "모든 미션을 해결하고 놀이공원을 다시 열어라!",
    ],
    storyFT: [
      "내일은 우리 동네 놀이공원이 다시 문을 여는 날.",
      "그런데 개장 전날 밤, 놀이공원의 불이 모두 꺼져 버렸다.",
      "놀이기구가 다시 움직이려면",
      "놀이공원 곳곳에 숨겨진 수학 문제를 풀어야 한다.",
      "그런데 퍼레이드 인형 「얼음 술래」가 돌아다닌다!",
      "잡히면 얼음! 친구가 「땡」 해 주면 다시 움직일 수 있다.",
      "모든 미션을 해결하고 놀이공원을 다시 열어라!",
    ],
    emergency: { x: 1380, y: 960 },
    terms: {
      repair: "놀이공원 재가동", mapTitle: "놀이공원 지도", win: "놀이공원 재개장 성공!", lose: "재개장 실패",
      timeUp: "제한 시간 안에 놀이공원을 다시 움직이지 못했어요.", fakeNote: "(재가동률은 오르지 않아요 · 나만 보여요)",
      meetingPlace: "중앙 광장", boIcon: "⚡", boName: "정전", boStart: "정전을 일으켰어요!", boSab: "정전 중", boStu: "정전! 놀이기구 불이 꺼졌어요",
      ab2Kind: "dizzy", ab2Icon: "🌀", ab2Name: "어질어질", ab2Start: "커피잔을 빙글빙글 돌렸어요! 학생들 방향이 거꾸로!", ab2Stu: "어질어질! 방향이 거꾸로예요", ab2Sab: "어질어질",
      ftStudent: "미션을 해결해 놀이공원을 다시 움직이세요.", sabGoal: "놀이공원 재개장을 막으세요.", auStudent: "놀이공원 곳곳의 미션을 해결하세요.",
    },
  };

  let current = null;
  const refill = (arr, items) => { arr.length = 0; items.forEach((x) => arr.push(x)); };

  function normalize(id) { return THEMES[id] ? id : DEFAULT_MAP; }

  // 맵 적용 (같은 맵이면 아무것도 안 함) → 바뀌었으면 true
  function apply(id) {
    const key = normalize(id);
    if (key === current) return false;
    const t = THEMES[key];
    GameMap.use(key);
    Object.keys(MISSION_DEFS).forEach((k) => delete MISSION_DEFS[k]);
    Object.assign(MISSION_DEFS, JSON.parse(JSON.stringify(t.defs)));
    refill(CORE_LOCATIONS, Object.keys(MISSION_DEFS));
    refill(STORY_LINES, t.story);
    refill(STORY_LINES_FT, t.storyFT);
    CONFIG.EMERGENCY.x = t.emergency.x; CONFIG.EMERGENCY.y = t.emergency.y;
    current = key;
    // 화면 글자
    document.body.dataset.map = key;
    document.querySelectorAll(".repair-label").forEach((el) => {
      const b = el.querySelector("b");
      el.firstChild && el.firstChild.nodeType === 3 ? (el.firstChild.nodeValue = t.terms.repair + (b ? " " : "")) : (el.textContent = t.terms.repair);
    });
    // 방에 들어간 뒤의 제목 = 고른 맵 이름
    const m = MAP_LIST.find((x) => x.id === key);
    const lt = document.querySelector("#lobby-map-title");
    if (lt) lt.textContent = `${m.icon} ${m.name}`;
    const sc = document.querySelector("#story-scene");
    if (sc && typeof SCENES !== "undefined") sc.innerHTML = SCENES[key] || "";
    const st = document.querySelector("#story-title");
    if (st) st.textContent = `${m.icon} ${m.name}`;
    document.title = `수학 탐험대 · ${m.name}`;
    // 방해 기능 이름 (무인도는 정전 대신 짙은 안개)
    const bo = document.querySelector('.ab[data-ability="blackout"]');
    if (bo) { bo.querySelector("b").textContent = t.terms.boIcon; bo.querySelector("span").textContent = t.terms.boName; }
    // 2번 방해 기능 (학교: 문 잠금 · 무인도: 밀물 · 놀이공원: 어질어질)
    const a2 = document.querySelector('.ab[data-ability="lockDoor"]');
    if (a2) { a2.querySelector("b").textContent = term("ab2Icon"); a2.querySelector("span").textContent = term("ab2Name"); }
    const dp = document.querySelector("#door-picker h4");
    if (dp && dp.firstChild && dp.firstChild.nodeType === 3) dp.firstChild.nodeValue = term("ab2Pick") + " ";
    const mt = document.querySelector("#map-modal-title");
    if (mt) mt.textContent = "🗺 " + t.terms.mapTitle;
    return true;
  }

  function term(key) { return (THEMES[current || DEFAULT_MAP].terms || {})[key] || THEMES.school.terms[key] || ""; }
  function info(id) { return MAP_LIST.find((m) => m.id === normalize(id)); }
  function currentId() { return current || DEFAULT_MAP; }

  return { apply, term, info, normalize, currentId, THEMES };
})();

// 첫 화면 배경 (학교 · 섬 · 놀이공원)
document.addEventListener("DOMContentLoaded", () => {
  const t = document.querySelector("#title-scene");
  if (t && typeof SCENES !== "undefined") t.innerHTML = SCENES.title;
});
if (document.readyState !== "loading") { const t = document.querySelector("#title-scene"); if (t && typeof SCENES !== "undefined") t.innerHTML = SCENES.title; }
