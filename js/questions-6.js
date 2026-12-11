/* =====================================================================
   questions-6.js — 6학년 단원 문제 팩 (자동 생성 · 정답은 코드로 계산)
   ▸ pack        : 단원 id (units.js 의 UNIT_LIST 와 같게)
   ▸ missionType : "quiz" → 어느 장소에서나 「잠금 장치」 미니게임으로 나옵니다.
   ▸ choices     : 있으면 보기 고르기 문제 (answer = 정답 보기 번호, 1부터)
   ▸ frac        : true 이면 분수(/) 입력 가능
   ▸ figure      : 그림 (band 띠그래프 · pie 원그래프 · poly3d 각기둥/각뿔 · box 직육면체
                   · iso 쌓기나무 · top 위에서 본 모양 · circle 원 · cylnet 원기둥 전개도)
   ===================================================================== */

QUESTIONS.push(
  {
    id: "61_FRACDIV_01", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "피자 3판을 4명이 똑같이 나누어 먹으려고 합니다. 한 사람이 가지는 양은 몇 판일까요?",
    lines: ["3 ÷ 4 = □", "한 사람 몫은 몇 판?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 3/4, unit: "판", frac: true,
    hint: "(자연수) ÷ (자연수)의 몫은 나누어지는 수를 분자, 나누는 수를 분모로 써요.",
    steps: ["3 ÷ 4 = 3/□"],
    explanation: "3 ÷ 4 = 3/4이므로 3/4판입니다."
  },
  {
    id: "61_FRACDIV_02", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "주스 2L를 5명이 똑같이 나누어 마시려고 합니다. 한 사람이 가지는 양은 몇 L일까요?",
    lines: ["2 ÷ 5 = □", "한 사람 몫은 몇 L?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 2/5, unit: "L", frac: true,
    hint: "(자연수) ÷ (자연수)의 몫은 나누어지는 수를 분자, 나누는 수를 분모로 써요.",
    steps: ["2 ÷ 5 = 2/□"],
    explanation: "2 ÷ 5 = 2/5이므로 2/5L입니다."
  },
  {
    id: "61_FRACDIV_03", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "리본 5m를 8명이 똑같이 나누어 가지려고 합니다. 한 사람이 가지는 양은 몇 m일까요?",
    lines: ["5 ÷ 8 = □", "한 사람 몫은 몇 m?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 5/8, unit: "m", frac: true,
    hint: "(자연수) ÷ (자연수)의 몫은 나누어지는 수를 분자, 나누는 수를 분모로 써요.",
    steps: ["5 ÷ 8 = 5/□"],
    explanation: "5 ÷ 8 = 5/8이므로 5/8m입니다."
  },
  {
    id: "61_FRACDIV_04", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "찰흙 4kg을 9모둠이 똑같이 나누려고 합니다. 한 모둠이 가지는 양은 몇 kg일까요?",
    lines: ["4 ÷ 9 = □", "한 모둠 몫은 몇 kg?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 4/9, unit: "kg", frac: true,
    hint: "(자연수) ÷ (자연수)의 몫은 나누어지는 수를 분자, 나누는 수를 분모로 써요.",
    steps: ["4 ÷ 9 = 4/□"],
    explanation: "4 ÷ 9 = 4/9이므로 4/9kg입니다."
  },
  {
    id: "61_FRACDIV_05", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "케이크 1개를 6명이 똑같이 나누어 먹으려고 합니다. 한 사람이 가지는 양은 몇 개일까요?",
    lines: ["1 ÷ 6 = □", "한 사람 몫은 몇 개?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 1/6, unit: "개", frac: true,
    hint: "(자연수) ÷ (자연수)의 몫은 나누어지는 수를 분자, 나누는 수를 분모로 써요.",
    steps: ["1 ÷ 6 = 1/□"],
    explanation: "1 ÷ 6 = 1/6이므로 1/6개입니다."
  },
  {
    id: "61_FRACDIV_06", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "끈 7m를 3명이 똑같이 나누어 가지려고 합니다. 하나에 몇 m씩일까요? (가분수로 답하세요)",
    lines: ["7 ÷ 3 = □", "가분수로 답하기", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 7/3, unit: "m", frac: true,
    hint: "나누어지는 수가 더 커도 같은 방법으로 분수로 나타낼 수 있어요.",
    steps: ["7 ÷ 3 = □/3"],
    explanation: "7 ÷ 3 = 7/3m입니다."
  },
  {
    id: "61_FRACDIV_07", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "물 9L를 물통 4개에 똑같이 나누어 담으려고 합니다. 하나에 몇 L씩일까요? (가분수로 답하세요)",
    lines: ["9 ÷ 4 = □", "가분수로 답하기", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 9/4, unit: "L", frac: true,
    hint: "나누어지는 수가 더 커도 같은 방법으로 분수로 나타낼 수 있어요.",
    steps: ["9 ÷ 4 = □/4"],
    explanation: "9 ÷ 4 = 9/4L입니다."
  },
  {
    id: "61_FRACDIV_08", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "밀가루 11kg을 5봉지에 똑같이 나누어 담으려고 합니다. 하나에 몇 kg씩일까요? (가분수로 답하세요)",
    lines: ["11 ÷ 5 = □", "가분수로 답하기", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 11/5, unit: "kg", frac: true,
    hint: "나누어지는 수가 더 커도 같은 방법으로 분수로 나타낼 수 있어요.",
    steps: ["11 ÷ 5 = □/5"],
    explanation: "11 ÷ 5 = 11/5kg입니다."
  },
  {
    id: "61_FRACDIV_09", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "6/7 ÷ 3을 계산하세요.",
    lines: ["6/7 ÷ 3 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 2/7, unit: "", frac: true,
    hint: "분자가 나누는 수로 나누어떨어지면 분자만 나누면 돼요.",
    steps: ["6/7 ÷ 3 = (6 ÷ 3)/7"],
    explanation: "6 ÷ 3 = 2이므로 6/7 ÷ 3 = 2/7입니다."
  },
  {
    id: "61_FRACDIV_10", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "8/9 ÷ 4를 계산하세요.",
    lines: ["8/9 ÷ 4 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 2/9, unit: "", frac: true,
    hint: "분자가 나누는 수로 나누어떨어지면 분자만 나누면 돼요.",
    steps: ["8/9 ÷ 4 = (8 ÷ 4)/9"],
    explanation: "8 ÷ 4 = 2이므로 8/9 ÷ 4 = 2/9입니다."
  },
  {
    id: "61_FRACDIV_11", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "10/11 ÷ 5를 계산하세요.",
    lines: ["10/11 ÷ 5 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 2/11, unit: "", frac: true,
    hint: "분자가 나누는 수로 나누어떨어지면 분자만 나누면 돼요.",
    steps: ["10/11 ÷ 5 = (10 ÷ 5)/11"],
    explanation: "10 ÷ 5 = 2이므로 10/11 ÷ 5 = 2/11입니다."
  },
  {
    id: "61_FRACDIV_12", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "9/10 ÷ 3을 계산하세요.",
    lines: ["9/10 ÷ 3 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 3/10, unit: "", frac: true,
    hint: "분자가 나누는 수로 나누어떨어지면 분자만 나누면 돼요.",
    steps: ["9/10 ÷ 3 = (9 ÷ 3)/10"],
    explanation: "9 ÷ 3 = 3이므로 9/10 ÷ 3 = 3/10입니다."
  },
  {
    id: "61_FRACDIV_13", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "4/5 ÷ 2를 계산하세요.",
    lines: ["4/5 ÷ 2 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 2/5, unit: "", frac: true,
    hint: "분자가 나누는 수로 나누어떨어지면 분자만 나누면 돼요.",
    steps: ["4/5 ÷ 2 = (4 ÷ 2)/5"],
    explanation: "4 ÷ 2 = 2이므로 4/5 ÷ 2 = 2/5입니다."
  },
  {
    id: "61_FRACDIV_14", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 1,
    question: "12/13 ÷ 6을 계산하세요.",
    lines: ["12/13 ÷ 6 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 2/13, unit: "", frac: true,
    hint: "분자가 나누는 수로 나누어떨어지면 분자만 나누면 돼요.",
    steps: ["12/13 ÷ 6 = (12 ÷ 6)/13"],
    explanation: "12 ÷ 6 = 2이므로 12/13 ÷ 6 = 2/13입니다."
  },
  {
    id: "61_FRACDIV_15", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "3/4 ÷ 2를 계산하세요.",
    lines: ["3/4 ÷ 2 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 3/8, unit: "", frac: true,
    hint: "÷ 2는 × 1/2과 같아요.",
    steps: ["3/4 ÷ 2 = 3/4 × 1/2", "분모끼리 곱하기: 4 × 2"],
    explanation: "3/4 × 1/2 = 3/8입니다."
  },
  {
    id: "61_FRACDIV_16", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "5/6 ÷ 4를 계산하세요.",
    lines: ["5/6 ÷ 4 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 5/24, unit: "", frac: true,
    hint: "÷ 4는 × 1/4과 같아요.",
    steps: ["5/6 ÷ 4 = 5/6 × 1/4", "분모끼리 곱하기: 6 × 4"],
    explanation: "5/6 × 1/4 = 5/24입니다."
  },
  {
    id: "61_FRACDIV_17", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "2/3 ÷ 5를 계산하세요.",
    lines: ["2/3 ÷ 5 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 2/15, unit: "", frac: true,
    hint: "÷ 5는 × 1/5과 같아요.",
    steps: ["2/3 ÷ 5 = 2/3 × 1/5", "분모끼리 곱하기: 3 × 5"],
    explanation: "2/3 × 1/5 = 2/15입니다."
  },
  {
    id: "61_FRACDIV_18", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "7/8 ÷ 3을 계산하세요.",
    lines: ["7/8 ÷ 3 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 7/24, unit: "", frac: true,
    hint: "÷ 3는 × 1/3과 같아요.",
    steps: ["7/8 ÷ 3 = 7/8 × 1/3", "분모끼리 곱하기: 8 × 3"],
    explanation: "7/8 × 1/3 = 7/24입니다."
  },
  {
    id: "61_FRACDIV_19", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "4/5 ÷ 3을 계산하세요.",
    lines: ["4/5 ÷ 3 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 4/15, unit: "", frac: true,
    hint: "÷ 3는 × 1/3과 같아요.",
    steps: ["4/5 ÷ 3 = 4/5 × 1/3", "분모끼리 곱하기: 5 × 3"],
    explanation: "4/5 × 1/3 = 4/15입니다."
  },
  {
    id: "61_FRACDIV_20", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "5/9 ÷ 2를 계산하세요.",
    lines: ["5/9 ÷ 2 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 5/18, unit: "", frac: true,
    hint: "÷ 2는 × 1/2과 같아요.",
    steps: ["5/9 ÷ 2 = 5/9 × 1/2", "분모끼리 곱하기: 9 × 2"],
    explanation: "5/9 × 1/2 = 5/18입니다."
  },
  {
    id: "61_FRACDIV_21", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "우유 3/4L를 3명이 똑같이 나누어 마셨습니다. 한 사람이 마신 우유는 몇 L일까요?",
    lines: ["우유 3/4L를 3명이 똑같이 나누어 마셨어요.", "한 사람이 마신 우유는 몇 L?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 1/4, unit: "L", frac: true,
    hint: "전체 양 ÷ 나눈 수로 식을 세워 보세요.",
    steps: ["3/4 ÷ 3", "= 3/4 × 1/3"],
    explanation: "3/4 ÷ 3 = 1/4L입니다."
  },
  {
    id: "61_FRACDIV_22", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "색 테이프 5/8m를 2명이 똑같이 나누었습니다. 한 사람이 가진 색 테이프는 몇 m일까요?",
    lines: ["색 테이프 5/8m를 2명이 똑같이 나누었어요.", "한 사람이 가진 색 테이프는 몇 m?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 5/16, unit: "m", frac: true,
    hint: "전체 양 ÷ 나눈 수로 식을 세워 보세요.",
    steps: ["5/8 ÷ 2", "= 5/8 × 1/2"],
    explanation: "5/8 ÷ 2 = 5/16m입니다."
  },
  {
    id: "61_FRACDIV_23", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 2,
    question: "쌀 9/10kg을 6일 동안 똑같이 나누어 먹었습니다. 하루에 먹은 쌀은 몇 kg일까요?",
    lines: ["쌀 9/10kg을 6일 동안 똑같이 나누어 먹었어요.", "하루에 먹은 쌀은 몇 kg?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 3/20, unit: "kg", frac: true,
    hint: "전체 양 ÷ 나눈 수로 식을 세워 보세요.",
    steps: ["9/10 ÷ 6", "= 9/10 × 1/6"],
    explanation: "9/10 ÷ 6 = 3/20kg입니다."
  },
  {
    id: "61_FRACDIV_24", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 3,
    question: "주스 11/4L를 컵 3개에 똑같이 나누어 담았습니다. 한 컵에 담은 주스는 몇 L일까요?",
    lines: ["주스 11/4L를 컵 3개에 똑같이 나누어 담았습니다.", "한 컵에 담은 주스는 몇 L?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 11/12, unit: "L", frac: true,
    hint: "전체 양 ÷ 나눈 수로 식을 세워 보세요.",
    steps: ["11/4 ÷ 3", "= 11/4 × 1/3"],
    explanation: "11/4 ÷ 3 = 11/12L입니다."
  },
  {
    id: "61_FRACDIV_25", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 3,
    question: "고구마 9/5kg을 2모둠이 똑같이 나누었습니다. 한 모둠이 가진 고구마는 몇 kg일까요?",
    lines: ["고구마 9/5kg을 2모둠이 똑같이 나누었어요.", "한 모둠이 가진 고구마는 몇 kg?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 9/10, unit: "kg", frac: true,
    hint: "전체 양 ÷ 나눈 수로 식을 세워 보세요.",
    steps: ["9/5 ÷ 2", "= 9/5 × 1/2"],
    explanation: "9/5 ÷ 2 = 9/10kg입니다."
  },
  {
    id: "61_FRACDIV_26", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 3,
    question: "넓이가 15/4cm²인 직사각형의 가로가 3cm입니다. 세로는 몇 cm일까요?",
    lines: ["넓이 15/4cm², 가로 3cm", "세로는 몇 cm?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 5/4, unit: "cm", frac: true,
    hint: "직사각형의 넓이 = 가로 × 세로 이므로 세로 = 넓이 ÷ 가로예요.",
    steps: ["세로 = 15/4 ÷ 3"],
    explanation: "15/4 ÷ 3 = 5/4cm입니다."
  },
  {
    id: "61_FRACDIV_27", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 3,
    question: "넓이가 14/5cm²인 직사각형의 가로가 2cm입니다. 세로는 몇 cm일까요?",
    lines: ["넓이 14/5cm², 가로 2cm", "세로는 몇 cm?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 7/5, unit: "cm", frac: true,
    hint: "직사각형의 넓이 = 가로 × 세로 이므로 세로 = 넓이 ÷ 가로예요.",
    steps: ["세로 = 14/5 ÷ 2"],
    explanation: "14/5 ÷ 2 = 7/5cm입니다."
  },
  {
    id: "61_FRACDIV_28", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 3,
    question: "넓이가 9/2cm²인 직사각형의 가로가 6cm입니다. 세로는 몇 cm일까요?",
    lines: ["넓이 9/2cm², 가로 6cm", "세로는 몇 cm?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 3/4, unit: "cm", frac: true,
    hint: "직사각형의 넓이 = 가로 × 세로 이므로 세로 = 넓이 ÷ 가로예요.",
    steps: ["세로 = 9/2 ÷ 6"],
    explanation: "9/2 ÷ 6 = 3/4cm입니다."
  },
  {
    id: "61_FRACDIV_29", pack: "61-fracdiv", missionType: "quiz", category: UNIT_NAME("61-fracdiv"), difficulty: 3,
    question: "넓이가 10/3cm²인 직사각형의 가로가 4cm입니다. 세로는 몇 cm일까요?",
    lines: ["넓이 10/3cm², 가로 4cm", "세로는 몇 cm?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 5/6, unit: "cm", frac: true,
    hint: "직사각형의 넓이 = 가로 × 세로 이므로 세로 = 넓이 ÷ 가로예요.",
    steps: ["세로 = 10/3 ÷ 4"],
    explanation: "10/3 ÷ 4 = 5/6cm입니다."
  },
  {
    id: "61_DECDIV_01", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 1,
    question: "6.4 ÷ 4를 계산하세요.",
    lines: ["6.4 ÷ 4 = □"],
    answer: 1.6, unit: "",
    hint: "자연수의 나눗셈처럼 계산하고 소수점을 그대로 올려 찍어요.",
    steps: ["64 ÷ 4를 먼저 계산", "몫의 소수점 위치 확인"],
    explanation: "6.4 ÷ 4 = 1.6입니다."
  },
  {
    id: "61_DECDIV_02", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 1,
    question: "8.4 ÷ 2를 계산하세요.",
    lines: ["8.4 ÷ 2 = □"],
    answer: 4.2, unit: "",
    hint: "자연수의 나눗셈처럼 계산하고 소수점을 그대로 올려 찍어요.",
    steps: ["84 ÷ 2를 먼저 계산", "몫의 소수점 위치 확인"],
    explanation: "8.4 ÷ 2 = 4.2입니다."
  },
  {
    id: "61_DECDIV_03", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 1,
    question: "9.6 ÷ 3을 계산하세요.",
    lines: ["9.6 ÷ 3 = □"],
    answer: 3.2, unit: "",
    hint: "자연수의 나눗셈처럼 계산하고 소수점을 그대로 올려 찍어요.",
    steps: ["96 ÷ 3를 먼저 계산", "몫의 소수점 위치 확인"],
    explanation: "9.6 ÷ 3 = 3.2입니다."
  },
  {
    id: "61_DECDIV_04", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 1,
    question: "4.8 ÷ 4를 계산하세요.",
    lines: ["4.8 ÷ 4 = □"],
    answer: 1.2, unit: "",
    hint: "자연수의 나눗셈처럼 계산하고 소수점을 그대로 올려 찍어요.",
    steps: ["48 ÷ 4를 먼저 계산", "몫의 소수점 위치 확인"],
    explanation: "4.8 ÷ 4 = 1.2입니다."
  },
  {
    id: "61_DECDIV_05", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 1,
    question: "12.6 ÷ 6을 계산하세요.",
    lines: ["12.6 ÷ 6 = □"],
    answer: 2.1, unit: "",
    hint: "자연수의 나눗셈처럼 계산하고 소수점을 그대로 올려 찍어요.",
    steps: ["126 ÷ 6를 먼저 계산", "몫의 소수점 위치 확인"],
    explanation: "12.6 ÷ 6 = 2.1입니다."
  },
  {
    id: "61_DECDIV_06", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 1,
    question: "15.5 ÷ 5를 계산하세요.",
    lines: ["15.5 ÷ 5 = □"],
    answer: 3.1, unit: "",
    hint: "자연수의 나눗셈처럼 계산하고 소수점을 그대로 올려 찍어요.",
    steps: ["155 ÷ 5를 먼저 계산", "몫의 소수점 위치 확인"],
    explanation: "15.5 ÷ 5 = 3.1입니다."
  },
  {
    id: "61_DECDIV_07", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "7.2 ÷ 8을 계산하세요.",
    lines: ["7.2 ÷ 8 = □"],
    answer: 0.9, unit: "",
    hint: "나누어지지 않으면 0을 내려 계산을 이어 가요. 몫이 1보다 작으면 일의 자리에 0을 써요.",
    steps: ["자연수의 나눗셈처럼 계산", "필요하면 0을 내려 계속 나누기"],
    explanation: "7.2 ÷ 8 = 0.9입니다."
  },
  {
    id: "61_DECDIV_08", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "0.84 ÷ 7을 계산하세요.",
    lines: ["0.84 ÷ 7 = □"],
    answer: 0.12, unit: "",
    hint: "나누어지지 않으면 0을 내려 계산을 이어 가요. 몫이 1보다 작으면 일의 자리에 0을 써요.",
    steps: ["자연수의 나눗셈처럼 계산", "필요하면 0을 내려 계속 나누기"],
    explanation: "0.84 ÷ 7 = 0.12입니다."
  },
  {
    id: "61_DECDIV_09", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "2.45 ÷ 5를 계산하세요.",
    lines: ["2.45 ÷ 5 = □"],
    answer: 0.49, unit: "",
    hint: "나누어지지 않으면 0을 내려 계산을 이어 가요. 몫이 1보다 작으면 일의 자리에 0을 써요.",
    steps: ["자연수의 나눗셈처럼 계산", "필요하면 0을 내려 계속 나누기"],
    explanation: "2.45 ÷ 5 = 0.49입니다."
  },
  {
    id: "61_DECDIV_10", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "5.2 ÷ 4를 계산하세요.",
    lines: ["5.2 ÷ 4 = □"],
    answer: 1.3, unit: "",
    hint: "나누어지지 않으면 0을 내려 계산을 이어 가요. 몫이 1보다 작으면 일의 자리에 0을 써요.",
    steps: ["자연수의 나눗셈처럼 계산", "필요하면 0을 내려 계속 나누기"],
    explanation: "5.2 ÷ 4 = 1.3입니다."
  },
  {
    id: "61_DECDIV_11", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "3.5 ÷ 2를 계산하세요.",
    lines: ["3.5 ÷ 2 = □"],
    answer: 1.75, unit: "",
    hint: "나누어지지 않으면 0을 내려 계산을 이어 가요. 몫이 1보다 작으면 일의 자리에 0을 써요.",
    steps: ["자연수의 나눗셈처럼 계산", "필요하면 0을 내려 계속 나누기"],
    explanation: "3.5 ÷ 2 = 1.75입니다."
  },
  {
    id: "61_DECDIV_12", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "9 ÷ 4를 계산하세요.",
    lines: ["9 ÷ 4 = □"],
    answer: 2.25, unit: "",
    hint: "나누어지지 않으면 0을 내려 계산을 이어 가요. 몫이 1보다 작으면 일의 자리에 0을 써요.",
    steps: ["자연수의 나눗셈처럼 계산", "필요하면 0을 내려 계속 나누기"],
    explanation: "9 ÷ 4 = 2.25입니다."
  },
  {
    id: "61_DECDIV_13", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "7 ÷ 5를 계산하세요.",
    lines: ["7 ÷ 5 = □"],
    answer: 1.4, unit: "",
    hint: "나누어지지 않으면 0을 내려 계산을 이어 가요. 몫이 1보다 작으면 일의 자리에 0을 써요.",
    steps: ["자연수의 나눗셈처럼 계산", "필요하면 0을 내려 계속 나누기"],
    explanation: "7 ÷ 5 = 1.4입니다."
  },
  {
    id: "61_DECDIV_14", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 3,
    question: "6.24 ÷ 6을 계산하세요. (몫의 중간에 0이 있을 수 있어요)",
    lines: ["6.24 ÷ 6 = □"],
    answer: 1.04, unit: "",
    hint: "나눌 수 없는 자리에는 몫에 0을 쓰고 다음 자리로 넘어가요.",
    steps: ["자리마다 차례로 나누기", "나눌 수 없으면 몫에 0"],
    explanation: "6.24 ÷ 6 = 1.04입니다."
  },
  {
    id: "61_DECDIV_15", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 3,
    question: "8.16 ÷ 8을 계산하세요. (몫의 중간에 0이 있을 수 있어요)",
    lines: ["8.16 ÷ 8 = □"],
    answer: 1.02, unit: "",
    hint: "나눌 수 없는 자리에는 몫에 0을 쓰고 다음 자리로 넘어가요.",
    steps: ["자리마다 차례로 나누기", "나눌 수 없으면 몫에 0"],
    explanation: "8.16 ÷ 8 = 1.02입니다."
  },
  {
    id: "61_DECDIV_16", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 3,
    question: "4.2 ÷ 5를 계산하세요. (몫의 중간에 0이 있을 수 있어요)",
    lines: ["4.2 ÷ 5 = □"],
    answer: 0.84, unit: "",
    hint: "나눌 수 없는 자리에는 몫에 0을 쓰고 다음 자리로 넘어가요.",
    steps: ["자리마다 차례로 나누기", "나눌 수 없으면 몫에 0"],
    explanation: "4.2 ÷ 5 = 0.84입니다."
  },
  {
    id: "61_DECDIV_17", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 3,
    question: "10.35 ÷ 5를 계산하세요. (몫의 중간에 0이 있을 수 있어요)",
    lines: ["10.35 ÷ 5 = □"],
    answer: 2.07, unit: "",
    hint: "나눌 수 없는 자리에는 몫에 0을 쓰고 다음 자리로 넘어가요.",
    steps: ["자리마다 차례로 나누기", "나눌 수 없으면 몫에 0"],
    explanation: "10.35 ÷ 5 = 2.07입니다."
  },
  {
    id: "61_DECDIV_18", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "철사 12.6m를 3명이 똑같이 나누었습니다. 한 사람이 가진 철사는 몇 m?",
    lines: ["철사 12.6m를 3명이 똑같이 나누었어요.", "한 사람이 가진 철사는 몇 m?"],
    answer: 4.2, unit: "m",
    hint: "똑같이 나누거나 평균을 구할 때는 나눗셈을 해요.",
    steps: ["12.6 ÷ 3"],
    explanation: "12.6 ÷ 3 = 4.2m입니다."
  },
  {
    id: "61_DECDIV_19", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "물 7.5L를 6개의 병에 똑같이 나누어 담았습니다. 한 병에 몇 L?",
    lines: ["물 7.5L를 6개의 병에 똑같이 나누어 담았습니다.", "한 병에 몇 L?"],
    answer: 1.25, unit: "L",
    hint: "똑같이 나누거나 평균을 구할 때는 나눗셈을 해요.",
    steps: ["7.5 ÷ 6"],
    explanation: "7.5 ÷ 6 = 1.25L입니다."
  },
  {
    id: "61_DECDIV_20", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "8일 동안 달린 거리가 21.6km입니다. 하루 평균 몇 km?",
    lines: ["8일 동안 달린 거리가 21.6km예요.", "하루 평균 몇 km?"],
    answer: 2.7, unit: "km",
    hint: "똑같이 나누거나 평균을 구할 때는 나눗셈을 해요.",
    steps: ["21.6 ÷ 8"],
    explanation: "21.6 ÷ 8 = 2.7km입니다."
  },
  {
    id: "61_DECDIV_21", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "무게가 같은 공 3개의 무게가 4.65kg입니다. 공 1개는 몇 kg?",
    lines: ["무게가 같은 공 3개의 무게가 4.65kg예요.", "공 1개는 몇 kg?"],
    answer: 1.55, unit: "kg",
    hint: "똑같이 나누거나 평균을 구할 때는 나눗셈을 해요.",
    steps: ["4.65 ÷ 3"],
    explanation: "4.65 ÷ 3 = 1.55kg입니다."
  },
  {
    id: "61_DECDIV_22", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 2,
    question: "넓이가 13.2m²인 텃밭을 4모둠이 똑같이 나누었습니다. 한 모둠의 텃밭은 몇 m²?",
    lines: ["넓이가 13.2m²인 텃밭을 4모둠이 똑같이 나누었어요.", "한 모둠의 텃밭은 몇 m²?"],
    answer: 3.3, unit: "m²",
    hint: "똑같이 나누거나 평균을 구할 때는 나눗셈을 해요.",
    steps: ["13.2 ÷ 4"],
    explanation: "13.2 ÷ 4 = 3.3m²입니다."
  },
  {
    id: "61_DECDIV_23", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 3,
    question: "정육각형의 둘레가 2.4m입니다. 한 변의 길이는 몇 m일까요?",
    lines: ["정육각형의 둘레가 2.4m예요.", "한 변은 몇 m?"],
    answer: 0.4, unit: "m",
    hint: "정다각형은 모든 변의 길이가 같아요. 둘레를 변의 수로 나눠 보세요.",
    steps: ["2.4 ÷ (변의 수)"],
    explanation: "변이 6개이므로 2.4 ÷ 6 = 0.4m입니다."
  },
  {
    id: "61_DECDIV_24", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 3,
    question: "정사각형의 둘레가 5.2m입니다. 한 변의 길이는 몇 m일까요?",
    lines: ["정사각형의 둘레가 5.2m예요.", "한 변은 몇 m?"],
    answer: 1.3, unit: "m",
    hint: "정다각형은 모든 변의 길이가 같아요. 둘레를 변의 수로 나눠 보세요.",
    steps: ["5.2 ÷ (변의 수)"],
    explanation: "변이 4개이므로 5.2 ÷ 4 = 1.3m입니다."
  },
  {
    id: "61_DECDIV_25", pack: "61-decdiv", missionType: "quiz", category: UNIT_NAME("61-decdiv"), difficulty: 3,
    question: "정팔각형의 둘레가 9.6cm입니다. 한 변의 길이는 몇 cm일까요?",
    lines: ["정팔각형의 둘레가 9.6cm예요.", "한 변은 몇 cm?"],
    answer: 1.2, unit: "cm",
    hint: "정다각형은 모든 변의 길이가 같아요. 둘레를 변의 수로 나눠 보세요.",
    steps: ["9.6 ÷ (변의 수)"],
    explanation: "변이 8개이므로 9.6 ÷ 8 = 1.2cm입니다."
  },
  {
    id: "62_FRACDIV_01", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 1,
    question: "6/8 ÷ 1/8을 계산하세요.",
    lines: ["6/8 ÷ 1/8 = □"],
    answer: 6, unit: "",
    hint: "분모가 같으면 분자끼리 나누면 돼요.",
    steps: ["6/8 ÷ 1/8 = 6 ÷ 1"],
    explanation: "6 ÷ 1 = 6입니다."
  },
  {
    id: "62_FRACDIV_02", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 1,
    question: "3/4 ÷ 1/4를 계산하세요.",
    lines: ["3/4 ÷ 1/4 = □"],
    answer: 3, unit: "",
    hint: "분모가 같으면 분자끼리 나누면 돼요.",
    steps: ["3/4 ÷ 1/4 = 3 ÷ 1"],
    explanation: "3 ÷ 1 = 3입니다."
  },
  {
    id: "62_FRACDIV_03", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 1,
    question: "9/10 ÷ 3/10을 계산하세요.",
    lines: ["9/10 ÷ 3/10 = □"],
    answer: 3, unit: "",
    hint: "분모가 같으면 분자끼리 나누면 돼요.",
    steps: ["9/10 ÷ 3/10 = 9 ÷ 3"],
    explanation: "9 ÷ 3 = 3입니다."
  },
  {
    id: "62_FRACDIV_04", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 1,
    question: "8/9 ÷ 2/9를 계산하세요.",
    lines: ["8/9 ÷ 2/9 = □"],
    answer: 4, unit: "",
    hint: "분모가 같으면 분자끼리 나누면 돼요.",
    steps: ["8/9 ÷ 2/9 = 8 ÷ 2"],
    explanation: "8 ÷ 2 = 4입니다."
  },
  {
    id: "62_FRACDIV_05", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 1,
    question: "10/12 ÷ 5/12를 계산하세요.",
    lines: ["10/12 ÷ 5/12 = □"],
    answer: 2, unit: "",
    hint: "분모가 같으면 분자끼리 나누면 돼요.",
    steps: ["10/12 ÷ 5/12 = 10 ÷ 5"],
    explanation: "10 ÷ 5 = 2입니다."
  },
  {
    id: "62_FRACDIV_06", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 1,
    question: "4/7 ÷ 2/7을 계산하세요.",
    lines: ["4/7 ÷ 2/7 = □"],
    answer: 2, unit: "",
    hint: "분모가 같으면 분자끼리 나누면 돼요.",
    steps: ["4/7 ÷ 2/7 = 4 ÷ 2"],
    explanation: "4 ÷ 2 = 2입니다."
  },
  {
    id: "62_FRACDIV_07", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "5/7 ÷ 3/7을 계산하세요.",
    lines: ["5/7 ÷ 3/7 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 5/3, unit: "", frac: true,
    hint: "분모가 같으면 분자끼리 나눠요. 나누어떨어지지 않으면 분수로 나타내요.",
    steps: ["= 5 ÷ 3", "= 5/□"],
    explanation: "5 ÷ 3 = 5/3입니다."
  },
  {
    id: "62_FRACDIV_08", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "7/9 ÷ 2/9를 계산하세요.",
    lines: ["7/9 ÷ 2/9 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 7/2, unit: "", frac: true,
    hint: "분모가 같으면 분자끼리 나눠요. 나누어떨어지지 않으면 분수로 나타내요.",
    steps: ["= 7 ÷ 2", "= 7/□"],
    explanation: "7 ÷ 2 = 7/2입니다."
  },
  {
    id: "62_FRACDIV_09", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "9/11 ÷ 4/11을 계산하세요.",
    lines: ["9/11 ÷ 4/11 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 9/4, unit: "", frac: true,
    hint: "분모가 같으면 분자끼리 나눠요. 나누어떨어지지 않으면 분수로 나타내요.",
    steps: ["= 9 ÷ 4", "= 9/□"],
    explanation: "9 ÷ 4 = 9/4입니다."
  },
  {
    id: "62_FRACDIV_10", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "3/4 ÷ 1/8을 계산하세요.",
    lines: ["3/4 ÷ 1/8 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 6, unit: "",
    hint: "나누는 분수의 분모와 분자를 바꾸어 곱해요.",
    steps: ["3/4 ÷ 1/8 = 3/4 × 8/1"],
    explanation: "3/4 × 8/1 = 6입니다."
  },
  {
    id: "62_FRACDIV_11", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "5/6 ÷ 2/3을 계산하세요.",
    lines: ["5/6 ÷ 2/3 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 5/4, unit: "", frac: true,
    hint: "나누는 분수의 분모와 분자를 바꾸어 곱해요.",
    steps: ["5/6 ÷ 2/3 = 5/6 × 3/2"],
    explanation: "5/6 × 3/2 = 5/4입니다."
  },
  {
    id: "62_FRACDIV_12", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "2/3 ÷ 4/9를 계산하세요.",
    lines: ["2/3 ÷ 4/9 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 3/2, unit: "", frac: true,
    hint: "나누는 분수의 분모와 분자를 바꾸어 곱해요.",
    steps: ["2/3 ÷ 4/9 = 2/3 × 9/4"],
    explanation: "2/3 × 9/4 = 3/2입니다."
  },
  {
    id: "62_FRACDIV_13", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "7/10 ÷ 2/5를 계산하세요.",
    lines: ["7/10 ÷ 2/5 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 7/4, unit: "", frac: true,
    hint: "나누는 분수의 분모와 분자를 바꾸어 곱해요.",
    steps: ["7/10 ÷ 2/5 = 7/10 × 5/2"],
    explanation: "7/10 × 5/2 = 7/4입니다."
  },
  {
    id: "62_FRACDIV_14", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "3/5 ÷ 3/4를 계산하세요.",
    lines: ["3/5 ÷ 3/4 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 4/5, unit: "", frac: true,
    hint: "나누는 분수의 분모와 분자를 바꾸어 곱해요.",
    steps: ["3/5 ÷ 3/4 = 3/5 × 4/3"],
    explanation: "3/5 × 4/3 = 4/5입니다."
  },
  {
    id: "62_FRACDIV_15", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "5/8 ÷ 1/6을 계산하세요.",
    lines: ["5/8 ÷ 1/6 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 15/4, unit: "", frac: true,
    hint: "나누는 분수의 분모와 분자를 바꾸어 곱해요.",
    steps: ["5/8 ÷ 1/6 = 5/8 × 6/1"],
    explanation: "5/8 × 6/1 = 15/4입니다."
  },
  {
    id: "62_FRACDIV_16", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "6 ÷ 3/4를 계산하세요.",
    lines: ["6 ÷ 3/4 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 8, unit: "",
    hint: "자연수 ÷ 분수는 자연수에 나누는 분수의 역수를 곱해요.",
    steps: ["6 ÷ 3/4 = 6 × 4/3"],
    explanation: "6 × 4/3 = 8입니다."
  },
  {
    id: "62_FRACDIV_17", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "4 ÷ 2/5를 계산하세요.",
    lines: ["4 ÷ 2/5 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 10, unit: "",
    hint: "자연수 ÷ 분수는 자연수에 나누는 분수의 역수를 곱해요.",
    steps: ["4 ÷ 2/5 = 4 × 5/2"],
    explanation: "4 × 5/2 = 10입니다."
  },
  {
    id: "62_FRACDIV_18", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "5 ÷ 5/8을 계산하세요.",
    lines: ["5 ÷ 5/8 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 8, unit: "",
    hint: "자연수 ÷ 분수는 자연수에 나누는 분수의 역수를 곱해요.",
    steps: ["5 ÷ 5/8 = 5 × 8/5"],
    explanation: "5 × 8/5 = 8입니다."
  },
  {
    id: "62_FRACDIV_19", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "9 ÷ 3/7을 계산하세요.",
    lines: ["9 ÷ 3/7 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 21, unit: "",
    hint: "자연수 ÷ 분수는 자연수에 나누는 분수의 역수를 곱해요.",
    steps: ["9 ÷ 3/7 = 9 × 7/3"],
    explanation: "9 × 7/3 = 21입니다."
  },
  {
    id: "62_FRACDIV_20", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 2,
    question: "3 ÷ 6/7을 계산하세요.",
    lines: ["3 ÷ 6/7 = □", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 7/2, unit: "", frac: true,
    hint: "자연수 ÷ 분수는 자연수에 나누는 분수의 역수를 곱해요.",
    steps: ["3 ÷ 6/7 = 3 × 7/6"],
    explanation: "3 × 7/6 = 7/2입니다."
  },
  {
    id: "62_FRACDIV_21", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 3,
    question: "주스 3/4L를 한 컵에 1/8L씩 나누어 담으려고 합니다. 몇 컵이 될까요?",
    lines: ["주스 3/4L를 한 컵에 1/8L씩 나누어 담으려고 해요.", "몇 컵이 될까요?"],
    answer: 6, unit: "컵",
    hint: "전체 양 안에 한 번에 담는 양이 몇 번 들어가는지 나눗셈으로 구해요.",
    steps: ["3/4 ÷ 1/8"],
    explanation: "3/4 ÷ 1/8 = 6이므로 6컵입니다."
  },
  {
    id: "62_FRACDIV_22", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 3,
    question: "밀가루 9/10kg을 3/10kg씩 봉지에 담으려고 합니다. 몇 봉지가 될까요?",
    lines: ["밀가루 9/10kg을 3/10kg씩 봉지에 담으려고 해요.", "몇 봉지가 될까요?"],
    answer: 3, unit: "봉지",
    hint: "전체 양 안에 한 번에 담는 양이 몇 번 들어가는지 나눗셈으로 구해요.",
    steps: ["9/10 ÷ 3/10"],
    explanation: "9/10 ÷ 3/10 = 3이므로 3봉지입니다."
  },
  {
    id: "62_FRACDIV_23", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 3,
    question: "끈 5/6m를 5/12m씩 자르려고 합니다. 몇 도막이 될까요?",
    lines: ["끈 5/6m를 5/12m씩 자르려고 해요.", "몇 도막이 될까요?"],
    answer: 2, unit: "도막",
    hint: "전체 양 안에 한 번에 담는 양이 몇 번 들어가는지 나눗셈으로 구해요.",
    steps: ["5/6 ÷ 5/12"],
    explanation: "5/6 ÷ 5/12 = 2이므로 2도막입니다."
  },
  {
    id: "62_FRACDIV_24", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 3,
    question: "물 6L를 3/5L씩 병에 담으려고 합니다. 몇 병이 될까요?",
    lines: ["물 6L를 3/5L씩 병에 담으려고 해요.", "몇 병이 될까요?"],
    answer: 10, unit: "병",
    hint: "전체 양 안에 한 번에 담는 양이 몇 번 들어가는지 나눗셈으로 구해요.",
    steps: ["6 ÷ 3/5"],
    explanation: "6 ÷ 3/5 = 10이므로 10병입니다."
  },
  {
    id: "62_FRACDIV_25", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 3,
    question: "철근 3/8m의 무게가 3/4kg입니다. 1m의 무게는 몇 kg일까요?",
    lines: ["철근 3/8m의 무게가 3/4kg예요.", "1m의 무게는 몇 kg일까요?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 2, unit: "kg",
    hint: "1만큼에 해당하는 양은 (전체 양) ÷ (기준이 되는 양)으로 구해요.",
    steps: ["3/4 ÷ 3/8"],
    explanation: "3/4 ÷ 3/8 = 2kg입니다."
  },
  {
    id: "62_FRACDIV_26", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 3,
    question: "4/5시간 동안 2/5km를 걸었습니다. 1시간 동안 걸은 거리는 몇 km일까요?",
    lines: ["4/5시간 동안 2/5km를 걸었어요.", "1시간 동안 걸은 거리는 몇 km일까요?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 1/2, unit: "km", frac: true,
    hint: "1만큼에 해당하는 양은 (전체 양) ÷ (기준이 되는 양)으로 구해요.",
    steps: ["2/5 ÷ 4/5"],
    explanation: "2/5 ÷ 4/5 = 1/2km입니다."
  },
  {
    id: "62_FRACDIV_27", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 3,
    question: "넓이가 6/5m²인 직사각형의 세로가 3/5m입니다. 가로는 몇 m일까요?",
    lines: ["넓이 6/5m², 세로 3/5m", "가로는 몇 m?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 2, unit: "m",
    hint: "가로 = 넓이 ÷ 세로예요.",
    steps: ["6/5 ÷ 3/5"],
    explanation: "6/5 ÷ 3/5 = 2m입니다."
  },
  {
    id: "62_FRACDIV_28", pack: "62-fracdiv", missionType: "quiz", category: UNIT_NAME("62-fracdiv"), difficulty: 3,
    question: "넓이가 5/2m²인 직사각형의 세로가 5/6m입니다. 가로는 몇 m일까요?",
    lines: ["넓이 5/2m², 세로 5/6m", "가로는 몇 m?", "분수는 분자 → / → 분모 순서로 입력"],
    answer: 3, unit: "m",
    hint: "가로 = 넓이 ÷ 세로예요.",
    steps: ["5/2 ÷ 5/6"],
    explanation: "5/2 ÷ 5/6 = 3m입니다."
  },
  {
    id: "62_DECDIV_01", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 1,
    question: "3.6 ÷ 0.4를 계산하세요.",
    lines: ["3.6 ÷ 0.4 = □"],
    answer: 9, unit: "",
    hint: "두 수에 똑같이 10을 곱해도 몫은 같아요.",
    steps: ["3.6 ÷ 0.4 = 36 ÷ 4"],
    explanation: "36 ÷ 4 = 9입니다."
  },
  {
    id: "62_DECDIV_02", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 1,
    question: "2.4 ÷ 0.3을 계산하세요.",
    lines: ["2.4 ÷ 0.3 = □"],
    answer: 8, unit: "",
    hint: "두 수에 똑같이 10을 곱해도 몫은 같아요.",
    steps: ["2.4 ÷ 0.3 = 24 ÷ 3"],
    explanation: "24 ÷ 3 = 8입니다."
  },
  {
    id: "62_DECDIV_03", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 1,
    question: "4.5 ÷ 0.5를 계산하세요.",
    lines: ["4.5 ÷ 0.5 = □"],
    answer: 9, unit: "",
    hint: "두 수에 똑같이 10을 곱해도 몫은 같아요.",
    steps: ["4.5 ÷ 0.5 = 45 ÷ 5"],
    explanation: "45 ÷ 5 = 9입니다."
  },
  {
    id: "62_DECDIV_04", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 1,
    question: "1.2 ÷ 0.2를 계산하세요.",
    lines: ["1.2 ÷ 0.2 = □"],
    answer: 6, unit: "",
    hint: "두 수에 똑같이 10을 곱해도 몫은 같아요.",
    steps: ["1.2 ÷ 0.2 = 12 ÷ 2"],
    explanation: "12 ÷ 2 = 6입니다."
  },
  {
    id: "62_DECDIV_05", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 1,
    question: "7.2 ÷ 0.9를 계산하세요.",
    lines: ["7.2 ÷ 0.9 = □"],
    answer: 8, unit: "",
    hint: "두 수에 똑같이 10을 곱해도 몫은 같아요.",
    steps: ["7.2 ÷ 0.9 = 72 ÷ 9"],
    explanation: "72 ÷ 9 = 8입니다."
  },
  {
    id: "62_DECDIV_06", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 1,
    question: "5.6 ÷ 0.8을 계산하세요.",
    lines: ["5.6 ÷ 0.8 = □"],
    answer: 7, unit: "",
    hint: "두 수에 똑같이 10을 곱해도 몫은 같아요.",
    steps: ["5.6 ÷ 0.8 = 56 ÷ 8"],
    explanation: "56 ÷ 8 = 7입니다."
  },
  {
    id: "62_DECDIV_07", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "1.75 ÷ 0.25를 계산하세요.",
    lines: ["1.75 ÷ 0.25 = □"],
    answer: 7, unit: "",
    hint: "나누는 수가 자연수가 되도록 두 수의 소수점을 똑같이 옮겨요.",
    steps: ["나누는 수의 소수점을 오른쪽으로 옮기기", "나누어지는 수의 소수점도 같은 칸만큼 옮기기"],
    explanation: "1.75 ÷ 0.25 = 7입니다."
  },
  {
    id: "62_DECDIV_08", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "4.32 ÷ 0.12를 계산하세요.",
    lines: ["4.32 ÷ 0.12 = □"],
    answer: 36, unit: "",
    hint: "나누는 수가 자연수가 되도록 두 수의 소수점을 똑같이 옮겨요.",
    steps: ["나누는 수의 소수점을 오른쪽으로 옮기기", "나누어지는 수의 소수점도 같은 칸만큼 옮기기"],
    explanation: "4.32 ÷ 0.12 = 36입니다."
  },
  {
    id: "62_DECDIV_09", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "2.25 ÷ 0.5를 계산하세요.",
    lines: ["2.25 ÷ 0.5 = □"],
    answer: 4.5, unit: "",
    hint: "나누는 수가 자연수가 되도록 두 수의 소수점을 똑같이 옮겨요.",
    steps: ["나누는 수의 소수점을 오른쪽으로 옮기기", "나누어지는 수의 소수점도 같은 칸만큼 옮기기"],
    explanation: "2.25 ÷ 0.5 = 4.5입니다."
  },
  {
    id: "62_DECDIV_10", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "3.15 ÷ 0.35를 계산하세요.",
    lines: ["3.15 ÷ 0.35 = □"],
    answer: 9, unit: "",
    hint: "나누는 수가 자연수가 되도록 두 수의 소수점을 똑같이 옮겨요.",
    steps: ["나누는 수의 소수점을 오른쪽으로 옮기기", "나누어지는 수의 소수점도 같은 칸만큼 옮기기"],
    explanation: "3.15 ÷ 0.35 = 9입니다."
  },
  {
    id: "62_DECDIV_11", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "1.44 ÷ 0.6을 계산하세요.",
    lines: ["1.44 ÷ 0.6 = □"],
    answer: 2.4, unit: "",
    hint: "나누는 수가 자연수가 되도록 두 수의 소수점을 똑같이 옮겨요.",
    steps: ["나누는 수의 소수점을 오른쪽으로 옮기기", "나누어지는 수의 소수점도 같은 칸만큼 옮기기"],
    explanation: "1.44 ÷ 0.6 = 2.4입니다."
  },
  {
    id: "62_DECDIV_12", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "6.3 ÷ 1.4를 계산하세요.",
    lines: ["6.3 ÷ 1.4 = □"],
    answer: 4.5, unit: "",
    hint: "나누는 수가 자연수가 되도록 두 수의 소수점을 똑같이 옮겨요.",
    steps: ["나누는 수의 소수점을 오른쪽으로 옮기기", "나누어지는 수의 소수점도 같은 칸만큼 옮기기"],
    explanation: "6.3 ÷ 1.4 = 4.5입니다."
  },
  {
    id: "62_DECDIV_13", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "12 ÷ 0.4를 계산하세요.",
    lines: ["12 ÷ 0.4 = □"],
    answer: 30, unit: "",
    hint: "자연수 뒤에 0을 붙여 나누는 수와 같은 칸만큼 소수점을 옮겨요.",
    steps: ["나누는 수를 자연수로 만들기", "나누어지는 수도 같이 바꾸기"],
    explanation: "12 ÷ 0.4 = 30입니다."
  },
  {
    id: "62_DECDIV_14", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "9 ÷ 1.5를 계산하세요.",
    lines: ["9 ÷ 1.5 = □"],
    answer: 6, unit: "",
    hint: "자연수 뒤에 0을 붙여 나누는 수와 같은 칸만큼 소수점을 옮겨요.",
    steps: ["나누는 수를 자연수로 만들기", "나누어지는 수도 같이 바꾸기"],
    explanation: "9 ÷ 1.5 = 6입니다."
  },
  {
    id: "62_DECDIV_15", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "14 ÷ 3.5를 계산하세요.",
    lines: ["14 ÷ 3.5 = □"],
    answer: 4, unit: "",
    hint: "자연수 뒤에 0을 붙여 나누는 수와 같은 칸만큼 소수점을 옮겨요.",
    steps: ["나누는 수를 자연수로 만들기", "나누어지는 수도 같이 바꾸기"],
    explanation: "14 ÷ 3.5 = 4입니다."
  },
  {
    id: "62_DECDIV_16", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "6 ÷ 0.75를 계산하세요.",
    lines: ["6 ÷ 0.75 = □"],
    answer: 8, unit: "",
    hint: "자연수 뒤에 0을 붙여 나누는 수와 같은 칸만큼 소수점을 옮겨요.",
    steps: ["나누는 수를 자연수로 만들기", "나누어지는 수도 같이 바꾸기"],
    explanation: "6 ÷ 0.75 = 8입니다."
  },
  {
    id: "62_DECDIV_17", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 3,
    question: "10 ÷ 3의 몫을 반올림하여 소수 첫째 자리까지 나타내세요.",
    lines: ["10 ÷ 3", "몫을 소수 첫째 자리까지 (반올림)"],
    answer: 3.3, unit: "",
    hint: "소수 첫째 자리의 바로 아래 자리에서 반올림해요.",
    steps: ["몫을 한 자리 더 구하기", "그 자리에서 반올림"],
    explanation: "10 ÷ 3 = 3.3333… 이므로 반올림하면 3.3입니다."
  },
  {
    id: "62_DECDIV_18", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 3,
    question: "5.3 ÷ 0.7의 몫을 반올림하여 소수 첫째 자리까지 나타내세요.",
    lines: ["5.3 ÷ 0.7", "몫을 소수 첫째 자리까지 (반올림)"],
    answer: 7.6, unit: "",
    hint: "소수 첫째 자리의 바로 아래 자리에서 반올림해요.",
    steps: ["몫을 한 자리 더 구하기", "그 자리에서 반올림"],
    explanation: "5.3 ÷ 0.7 = 7.5714… 이므로 반올림하면 7.6입니다."
  },
  {
    id: "62_DECDIV_19", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 3,
    question: "2 ÷ 0.7의 몫을 반올림하여 소수 첫째 자리까지 나타내세요.",
    lines: ["2 ÷ 0.7", "몫을 소수 첫째 자리까지 (반올림)"],
    answer: 2.9, unit: "",
    hint: "소수 첫째 자리의 바로 아래 자리에서 반올림해요.",
    steps: ["몫을 한 자리 더 구하기", "그 자리에서 반올림"],
    explanation: "2 ÷ 0.7 = 2.8571… 이므로 반올림하면 2.9입니다."
  },
  {
    id: "62_DECDIV_20", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 3,
    question: "7.6 ÷ 0.6의 몫을 반올림하여 소수 둘째 자리까지 나타내세요.",
    lines: ["7.6 ÷ 0.6", "몫을 소수 둘째 자리까지 (반올림)"],
    answer: 12.67, unit: "",
    hint: "소수 둘째 자리의 바로 아래 자리에서 반올림해요.",
    steps: ["몫을 한 자리 더 구하기", "그 자리에서 반올림"],
    explanation: "7.6 ÷ 0.6 = 12.6667… 이므로 반올림하면 12.67입니다."
  },
  {
    id: "62_DECDIV_21", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 3,
    question: "철사 7.4m를 한 사람에게 2m씩 나누어 주려고 합니다. 몇 명에게 나누어 줄 수 있을까요?",
    lines: ["철사 7.4m", "한 사람에게 2m씩", "몇 명에게 줄 수 있어?"],
    answer: 3, unit: "명",
    hint: "몫을 자연수까지만 구하면 나누어 줄 수 있는 사람 수예요.",
    steps: ["7.4 ÷ 2 = □ … 나머지"],
    explanation: "7.4 ÷ 2 = 3 … 1.4이므로 3명에게 줄 수 있고 1.4m가 남습니다."
  },
  {
    id: "62_DECDIV_22", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 3,
    question: "철사 7.4m를 한 사람에게 2m씩 나누어 주면 남는 철사는 몇 m일까요?",
    lines: ["철사 7.4m", "한 사람에게 2m씩", "남는 양은 몇 m?"],
    answer: 1.4, unit: "m",
    hint: "나머지는 (전체) − (나누어 준 양)으로 구해요. 나머지의 소수점은 나누어지는 수의 소수점을 따라 찍어요.",
    steps: ["7.4 ÷ 2 = (몫) … (나머지)", "나머지 = 7.4 − 2 × (몫)"],
    explanation: "7.4 ÷ 2 = 3 … 1.4이므로 1.4m가 남습니다."
  },
  {
    id: "62_DECDIV_23", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 3,
    question: "주스 15.5L를 한 사람에게 3L씩 나누어 주려고 합니다. 몇 명에게 나누어 줄 수 있을까요?",
    lines: ["주스 15.5L", "한 사람에게 3L씩", "몇 명에게 줄 수 있어?"],
    answer: 5, unit: "명",
    hint: "몫을 자연수까지만 구하면 나누어 줄 수 있는 사람 수예요.",
    steps: ["15.5 ÷ 3 = □ … 나머지"],
    explanation: "15.5 ÷ 3 = 5 … 0.5이므로 5명에게 줄 수 있고 0.5L가 남습니다."
  },
  {
    id: "62_DECDIV_24", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 3,
    question: "주스 15.5L를 한 사람에게 3L씩 나누어 주면 남는 주스는 몇 L일까요?",
    lines: ["주스 15.5L", "한 사람에게 3L씩", "남는 양은 몇 L?"],
    answer: 0.5, unit: "L",
    hint: "나머지는 (전체) − (나누어 준 양)으로 구해요. 나머지의 소수점은 나누어지는 수의 소수점을 따라 찍어요.",
    steps: ["15.5 ÷ 3 = (몫) … (나머지)", "나머지 = 15.5 − 3 × (몫)"],
    explanation: "15.5 ÷ 3 = 5 … 0.5이므로 0.5L가 남습니다."
  },
  {
    id: "62_DECDIV_25", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 3,
    question: "쌀 25.3kg을 한 사람에게 4kg씩 나누어 주려고 합니다. 몇 명에게 나누어 줄 수 있을까요?",
    lines: ["쌀 25.3kg", "한 사람에게 4kg씩", "몇 명에게 줄 수 있어?"],
    answer: 6, unit: "명",
    hint: "몫을 자연수까지만 구하면 나누어 줄 수 있는 사람 수예요.",
    steps: ["25.3 ÷ 4 = □ … 나머지"],
    explanation: "25.3 ÷ 4 = 6 … 1.3이므로 6명에게 줄 수 있고 1.3kg이 남습니다."
  },
  {
    id: "62_DECDIV_26", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 3,
    question: "쌀 25.3kg을 한 사람에게 4kg씩 나누어 주면 남는 쌀은 몇 kg일까요?",
    lines: ["쌀 25.3kg", "한 사람에게 4kg씩", "남는 양은 몇 kg?"],
    answer: 1.3, unit: "kg",
    hint: "나머지는 (전체) − (나누어 준 양)으로 구해요. 나머지의 소수점은 나누어지는 수의 소수점을 따라 찍어요.",
    steps: ["25.3 ÷ 4 = (몫) … (나머지)", "나머지 = 25.3 − 4 × (몫)"],
    explanation: "25.3 ÷ 4 = 6 … 1.3이므로 1.3kg이 남습니다."
  },
  {
    id: "62_DECDIV_27", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "자동차가 휘발유 3.8L로 45.6km를 달렸습니다. 휘발유 1L로 몇 km를 달린 셈일까요?",
    lines: ["휘발유 3.8L → 45.6km", "1L로 몇 km?"],
    answer: 12, unit: "km",
    hint: "1L로 간 거리 = 간 거리 ÷ 사용한 휘발유의 양",
    steps: ["45.6 ÷ 3.8"],
    explanation: "45.6 ÷ 3.8 = 12km입니다."
  },
  {
    id: "62_DECDIV_28", pack: "62-decdiv", missionType: "quiz", category: UNIT_NAME("62-decdiv"), difficulty: 2,
    question: "자동차가 휘발유 3.5L로 52.5km를 달렸습니다. 휘발유 1L로 몇 km를 달린 셈일까요?",
    lines: ["휘발유 3.5L → 52.5km", "1L로 몇 km?"],
    answer: 15, unit: "km",
    hint: "1L로 간 거리 = 간 거리 ÷ 사용한 휘발유의 양",
    steps: ["52.5 ÷ 3.5"],
    explanation: "52.5 ÷ 3.5 = 15km입니다."
  },
  {
    id: "61_RATIO_01", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비 3 : 5의 비율을 소수로 나타내세요.",
    lines: ["3 : 5", "비율을 소수로"],
    answer: 0.6, unit: "",
    hint: "비율 = (비교하는 양) ÷ (기준량)",
    steps: ["3 ÷ 5"],
    explanation: "3 ÷ 5 = 0.6입니다."
  },
  {
    id: "61_RATIO_02", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비 1 : 4의 비율을 소수로 나타내세요.",
    lines: ["1 : 4", "비율을 소수로"],
    answer: 0.25, unit: "",
    hint: "비율 = (비교하는 양) ÷ (기준량)",
    steps: ["1 ÷ 4"],
    explanation: "1 ÷ 4 = 0.25입니다."
  },
  {
    id: "61_RATIO_03", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비 7 : 10의 비율을 소수로 나타내세요.",
    lines: ["7 : 10", "비율을 소수로"],
    answer: 0.7, unit: "",
    hint: "비율 = (비교하는 양) ÷ (기준량)",
    steps: ["7 ÷ 10"],
    explanation: "7 ÷ 10 = 0.7입니다."
  },
  {
    id: "61_RATIO_04", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비 9 : 20의 비율을 소수로 나타내세요.",
    lines: ["9 : 20", "비율을 소수로"],
    answer: 0.45, unit: "",
    hint: "비율 = (비교하는 양) ÷ (기준량)",
    steps: ["9 ÷ 20"],
    explanation: "9 ÷ 20 = 0.45입니다."
  },
  {
    id: "61_RATIO_05", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비 3 : 8의 비율을 소수로 나타내세요.",
    lines: ["3 : 8", "비율을 소수로"],
    answer: 0.375, unit: "",
    hint: "비율 = (비교하는 양) ÷ (기준량)",
    steps: ["3 ÷ 8"],
    explanation: "3 ÷ 8 = 0.375입니다."
  },
  {
    id: "61_RATIO_06", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비 7 : 10에서 기준량은 얼마일까요?",
    lines: ["7 : 10", "기준량은?"],
    answer: 10, unit: "",
    hint: "a : b에서 기호 : 의 오른쪽에 있는 b가 기준량, 왼쪽에 있는 a가 비교하는 양이에요.",
    steps: ["a : b → 비교하는 양 : 기준량"],
    explanation: "7 : 10에서 기준량은 10입니다."
  },
  {
    id: "61_RATIO_07", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비 5 : 12에서 비교하는 양은 얼마일까요?",
    lines: ["5 : 12", "비교하는 양은?"],
    answer: 5, unit: "",
    hint: "a : b에서 기호 : 의 오른쪽에 있는 b가 기준량, 왼쪽에 있는 a가 비교하는 양이에요.",
    steps: ["a : b → 비교하는 양 : 기준량"],
    explanation: "5 : 12에서 비교하는 양은 5입니다."
  },
  {
    id: "61_RATIO_08", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비 8 : 3에서 기준량은 얼마일까요?",
    lines: ["8 : 3", "기준량은?"],
    answer: 3, unit: "",
    hint: "a : b에서 기호 : 의 오른쪽에 있는 b가 기준량, 왼쪽에 있는 a가 비교하는 양이에요.",
    steps: ["a : b → 비교하는 양 : 기준량"],
    explanation: "8 : 3에서 기준량은 3입니다."
  },
  {
    id: "61_RATIO_09", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비율 0.35를 백분율로 나타내면 몇 %일까요?",
    lines: ["비율 0.35", "몇 %?"],
    answer: 35, unit: "%",
    hint: "백분율은 비율에 100을 곱해서 구해요.",
    steps: ["0.35 × 100"],
    explanation: "0.35 × 100 = 35%입니다."
  },
  {
    id: "61_RATIO_10", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비율 0.8을 백분율로 나타내면 몇 %일까요?",
    lines: ["비율 0.8", "몇 %?"],
    answer: 80, unit: "%",
    hint: "백분율은 비율에 100을 곱해서 구해요.",
    steps: ["0.8 × 100"],
    explanation: "0.8 × 100 = 80%입니다."
  },
  {
    id: "61_RATIO_11", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비율 0.07을 백분율로 나타내면 몇 %일까요?",
    lines: ["비율 0.07", "몇 %?"],
    answer: 7, unit: "%",
    hint: "백분율은 비율에 100을 곱해서 구해요.",
    steps: ["0.07 × 100"],
    explanation: "0.07 × 100 = 7%입니다."
  },
  {
    id: "61_RATIO_12", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 1,
    question: "비율 1.2를 백분율로 나타내면 몇 %일까요?",
    lines: ["비율 1.2", "몇 %?"],
    answer: 120, unit: "%",
    hint: "백분율은 비율에 100을 곱해서 구해요.",
    steps: ["1.2 × 100"],
    explanation: "1.2 × 100 = 120%입니다."
  },
  {
    id: "61_RATIO_13", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 2,
    question: "우리 반 25명 중 8명이 안경을 썼습니다. 안경을 쓴 학생은 반 전체의 몇 %일까요?",
    lines: ["우리 반 25명 중 8명이 안경을 썼어요.", "안경을 쓴 학생은 반 전체의 몇 %일까요?"],
    answer: 32, unit: "%",
    hint: "(비교하는 양) ÷ (기준량) × 100",
    steps: ["8 ÷ 25 × 100"],
    explanation: "8 ÷ 25 × 100 = 32%입니다."
  },
  {
    id: "61_RATIO_14", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 2,
    question: "공을 40번 던져 12번 골대에 넣었습니다. 성공률은 몇 %일까요?",
    lines: ["공을 40번 던져 12번 골대에 넣었어요.", "성공률은 몇 %일까요?"],
    answer: 30, unit: "%",
    hint: "(비교하는 양) ÷ (기준량) × 100",
    steps: ["12 ÷ 40 × 100"],
    explanation: "12 ÷ 40 × 100 = 30%입니다."
  },
  {
    id: "61_RATIO_15", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 2,
    question: "소금물 200g에 소금 30g이 녹아 있습니다. 소금물의 진하기는 몇 %일까요?",
    lines: ["소금물 200g에 소금 30g이 녹아 있어요.", "소금물의 진하기는 몇 %일까요?"],
    answer: 15, unit: "%",
    hint: "(비교하는 양) ÷ (기준량) × 100",
    steps: ["30 ÷ 200 × 100"],
    explanation: "30 ÷ 200 × 100 = 15%입니다."
  },
  {
    id: "61_RATIO_16", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 2,
    question: "60문제 중 45문제를 맞혔습니다. 맞힌 비율은 몇 %일까요?",
    lines: ["60문제 중 45문제를 맞혔어요.", "맞힌 비율은 몇 %일까요?"],
    answer: 75, unit: "%",
    hint: "(비교하는 양) ÷ (기준량) × 100",
    steps: ["45 ÷ 60 × 100"],
    explanation: "45 ÷ 60 × 100 = 75%입니다."
  },
  {
    id: "61_RATIO_17", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 2,
    question: "정가가 20,000원인 물건을 15,000원에 팔았습니다. 할인율은 몇 %일까요?",
    lines: ["정가 20,000원 → 15,000원", "할인율은 몇 %?"],
    answer: 25, unit: "%",
    hint: "할인율 = (할인된 금액) ÷ (정가) × 100",
    steps: ["할인 금액 = 정가 − 판 가격", "할인 금액 ÷ 정가 × 100"],
    explanation: "할인 금액은 5,000원이고, 5,000 ÷ 20,000 × 100 = 25%입니다."
  },
  {
    id: "61_RATIO_18", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 2,
    question: "정가가 8,000원인 물건을 6,000원에 팔았습니다. 할인율은 몇 %일까요?",
    lines: ["정가 8,000원 → 6,000원", "할인율은 몇 %?"],
    answer: 25, unit: "%",
    hint: "할인율 = (할인된 금액) ÷ (정가) × 100",
    steps: ["할인 금액 = 정가 − 판 가격", "할인 금액 ÷ 정가 × 100"],
    explanation: "할인 금액은 2,000원이고, 2,000 ÷ 8,000 × 100 = 25%입니다."
  },
  {
    id: "61_RATIO_19", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 2,
    question: "정가가 12,000원인 물건을 9,600원에 팔았습니다. 할인율은 몇 %일까요?",
    lines: ["정가 12,000원 → 9,600원", "할인율은 몇 %?"],
    answer: 20, unit: "%",
    hint: "할인율 = (할인된 금액) ÷ (정가) × 100",
    steps: ["할인 금액 = 정가 − 판 가격", "할인 금액 ÷ 정가 × 100"],
    explanation: "할인 금액은 2,400원이고, 2,400 ÷ 12,000 × 100 = 20%입니다."
  },
  {
    id: "61_RATIO_20", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 2,
    question: "어떤 야구 선수가 20타수 중 안타를 7개 쳤습니다. 타율을 소수로 나타내세요.",
    lines: ["20타수 7안타", "타율을 소수로"],
    answer: 0.35, unit: "",
    hint: "타율 = (안타 수) ÷ (전체 타수)",
    steps: ["7 ÷ 20"],
    explanation: "7 ÷ 20 = 0.35입니다."
  },
  {
    id: "61_RATIO_21", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 2,
    question: "어떤 야구 선수가 25타수 중 안타를 9개 쳤습니다. 타율을 소수로 나타내세요.",
    lines: ["25타수 9안타", "타율을 소수로"],
    answer: 0.36, unit: "",
    hint: "타율 = (안타 수) ÷ (전체 타수)",
    steps: ["9 ÷ 25"],
    explanation: "9 ÷ 25 = 0.36입니다."
  },
  {
    id: "61_RATIO_22", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 3,
    question: "전교생 400명 중 35%가 걸어서 등교합니다. 걸어서 등교하는 학생은 몇 명일까요?",
    lines: ["전교생 400명 중 35%가 걸어서 등교해요.", "걸어서 등교하는 학생은 몇 명일까요?"],
    answer: 140, unit: "명",
    hint: "비교하는 양 = 기준량 × 비율(백분율 ÷ 100)",
    steps: ["400 × 35/100"],
    explanation: "400 × 35/100 = 140명입니다."
  },
  {
    id: "61_RATIO_23", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 3,
    question: "정가 8,000원인 공책을 20% 할인하여 팝니다. 할인한 가격은 얼마일까요?",
    lines: ["정가 8,000원인 공책을 20% 할인하여 팔아요.", "할인한 가격은 얼마일까요?"],
    answer: 6400, unit: "원",
    hint: "비교하는 양 = 기준량 × 비율(백분율 ÷ 100)",
    steps: ["할인 금액 = 8,000 × 20/100", "판 가격 = 정가 − 할인 금액"],
    explanation: "할인 금액은 1,600원이므로 8,000 − 1,600 = 6,400원입니다."
  },
  {
    id: "61_RATIO_24", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 3,
    question: "학급 문고 250권 중 12%가 과학책입니다. 과학책은 몇 권일까요?",
    lines: ["학급 문고 250권 중 12%가 과학책이에요.", "과학책은 몇 권일까요?"],
    answer: 30, unit: "권",
    hint: "비교하는 양 = 기준량 × 비율(백분율 ÷ 100)",
    steps: ["250 × 12/100"],
    explanation: "250 × 12/100 = 30권입니다."
  },
  {
    id: "61_RATIO_25", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 3,
    question: "기차가 3시간 동안 240km를 달렸습니다. 걸린 시간에 대한 달린 거리의 비율(속력)은 얼마일까요? (1시간에 몇 km)",
    lines: ["3시간 동안 240km", "1시간에 몇 km?"],
    answer: 80, unit: "km",
    hint: "걸린 시간에 대한 달린 거리의 비율 = 거리 ÷ 시간",
    steps: ["240 ÷ 3"],
    explanation: "240 ÷ 3 = 80이므로 1시간에 80km입니다."
  },
  {
    id: "61_RATIO_26", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 3,
    question: "기차가 2.5시간 동안 150km를 달렸습니다. 걸린 시간에 대한 달린 거리의 비율(속력)은 얼마일까요? (1시간에 몇 km)",
    lines: ["2.5시간 동안 150km", "1시간에 몇 km?"],
    answer: 60, unit: "km",
    hint: "걸린 시간에 대한 달린 거리의 비율 = 거리 ÷ 시간",
    steps: ["150 ÷ 2.5"],
    explanation: "150 ÷ 2.5 = 60이므로 1시간에 60km입니다."
  },
  {
    id: "61_RATIO_27", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 3,
    question: "넓이가 5km²인 마을에 12,000명이 삽니다. 넓이에 대한 인구의 비율(1km²에 사는 사람 수)은 얼마일까요?",
    lines: ["넓이 5km², 인구 12,000명", "1km²에 몇 명?"],
    answer: 2400, unit: "명",
    hint: "넓이에 대한 인구의 비율 = 인구 ÷ 넓이",
    steps: ["12,000 ÷ 5"],
    explanation: "12,000 ÷ 5 = 2,400명입니다."
  },
  {
    id: "61_RATIO_28", pack: "61-ratio", missionType: "quiz", category: UNIT_NAME("61-ratio"), difficulty: 3,
    question: "넓이가 6km²인 마을에 18,000명이 삽니다. 넓이에 대한 인구의 비율(1km²에 사는 사람 수)은 얼마일까요?",
    lines: ["넓이 6km², 인구 18,000명", "1km²에 몇 명?"],
    answer: 3000, unit: "명",
    hint: "넓이에 대한 인구의 비율 = 인구 ÷ 넓이",
    steps: ["18,000 ÷ 6"],
    explanation: "18,000 ÷ 6 = 3,000명입니다."
  },
  {
    id: "61_GRAPH_01", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 1,
    question: "좋아하는 운동을 조사하여 띠그래프로 나타냈습니다. 농구는 전체의 몇 %일까요?",
    lines: ["좋아하는 운동 띠그래프", "농구는 몇 %?"],
    figure: {"type": "band", "title": "좋아하는 운동", "items": [["축구", 35], ["농구", null], ["야구", 20], ["배구", 15], ["기타", 5]]},
    answer: 25, unit: "%",
    hint: "그래프 전체는 100%예요. 나머지 항목의 백분율을 모두 빼 보세요.",
    steps: ["100 − (알고 있는 항목의 합)"],
    explanation: "100 − 75 = 25%입니다."
  },
  {
    id: "61_GRAPH_02", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "띠그래프를 보고 답하세요. 축구는 기타의 몇 배일까요?",
    lines: ["축구는 기타의 몇 배?"],
    figure: {"type": "band", "title": "좋아하는 운동", "items": [["축구", 35], ["농구", 25], ["야구", 20], ["배구", 15], ["기타", 5]]},
    answer: 7, unit: "배",
    hint: "두 항목의 백분율을 비교해 보세요.",
    steps: ["35 ÷ 5"],
    explanation: "35% ÷ 5% = 7배입니다."
  },
  {
    id: "61_GRAPH_03", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "전체 200명을 조사한 띠그래프입니다. 야구를 고른 사람은 몇 명일까요?",
    lines: ["전체 200명", "야구는 몇 명?"],
    figure: {"type": "band", "title": "좋아하는 운동", "items": [["축구", 35], ["농구", 25], ["야구", 20], ["배구", 15], ["기타", 5]]},
    answer: 40, unit: "명",
    hint: "전체 사람 수 × (백분율 ÷ 100)",
    steps: ["200 × 20/100"],
    explanation: "200 × 20/100 = 40명입니다."
  },
  {
    id: "61_GRAPH_04", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 3,
    question: "전체 길이가 20cm인 띠그래프입니다. 농구 부분의 길이는 몇 cm일까요?",
    lines: ["띠 전체 20cm", "농구 부분은 몇 cm?"],
    figure: {"type": "band", "title": "좋아하는 운동", "items": [["축구", 35], ["농구", 25], ["야구", 20], ["배구", 15], ["기타", 5]]},
    answer: 5, unit: "cm",
    hint: "띠 전체 길이 × (백분율 ÷ 100)",
    steps: ["20 × 25/100"],
    explanation: "20 × 25/100 = 5cm입니다."
  },
  {
    id: "61_GRAPH_05", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 1,
    question: "좋아하는 과일을 조사하여 원그래프로 나타냈습니다. 딸기는 전체의 몇 %일까요?",
    lines: ["좋아하는 과일 원그래프", "딸기는 몇 %?"],
    figure: {"type": "pie", "title": "좋아하는 과일", "items": [["사과", 30], ["딸기", null], ["포도", 20], ["귤", 15], ["기타", 10]]},
    answer: 25, unit: "%",
    hint: "그래프 전체는 100%예요. 나머지 항목의 백분율을 모두 빼 보세요.",
    steps: ["100 − (알고 있는 항목의 합)"],
    explanation: "100 − 75 = 25%입니다."
  },
  {
    id: "61_GRAPH_06", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "원그래프를 보고 답하세요. 사과는 기타의 몇 배일까요?",
    lines: ["사과는 기타의 몇 배?"],
    figure: {"type": "pie", "title": "좋아하는 과일", "items": [["사과", 30], ["딸기", 25], ["포도", 20], ["귤", 15], ["기타", 10]]},
    answer: 3, unit: "배",
    hint: "두 항목의 백분율을 비교해 보세요.",
    steps: ["30 ÷ 10"],
    explanation: "30% ÷ 10% = 3배입니다."
  },
  {
    id: "61_GRAPH_07", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "전체 300명을 조사한 원그래프입니다. 귤을 고른 사람은 몇 명일까요?",
    lines: ["전체 300명", "귤은 몇 명?"],
    figure: {"type": "pie", "title": "좋아하는 과일", "items": [["사과", 30], ["딸기", 25], ["포도", 20], ["귤", 15], ["기타", 10]]},
    answer: 45, unit: "명",
    hint: "전체 사람 수 × (백분율 ÷ 100)",
    steps: ["300 × 15/100"],
    explanation: "300 × 15/100 = 45명입니다."
  },
  {
    id: "61_GRAPH_08", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 3,
    question: "원그래프에서 사과와 딸기를 합하면 전체의 몇 %일까요? 전체가 300명이면 몇 명일까요? (명으로 답하세요)",
    lines: ["사과 + 딸기", "전체 300명 → 몇 명?"],
    figure: {"type": "pie", "title": "좋아하는 과일", "items": [["사과", 30], ["딸기", 25], ["포도", 20], ["귤", 15], ["기타", 10]]},
    answer: 165, unit: "명",
    hint: "두 항목의 백분율을 더한 뒤 전체 사람 수에 곱해요.",
    steps: ["30 + 25 = 55%", "300 × 55/100"],
    explanation: "55%이므로 300 × 55/100 = 165명입니다."
  },
  {
    id: "61_GRAPH_09", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 1,
    question: "하고 싶은 체험 학습을 조사하여 띠그래프로 나타냈습니다. 박물관은 전체의 몇 %일까요?",
    lines: ["하고 싶은 체험 학습 띠그래프", "박물관은 몇 %?"],
    figure: {"type": "band", "title": "하고 싶은 체험 학습", "items": [["놀이공원", 40], ["박물관", null], ["과학관", 20], ["동물원", 15]]},
    answer: 25, unit: "%",
    hint: "그래프 전체는 100%예요. 나머지 항목의 백분율을 모두 빼 보세요.",
    steps: ["100 − (알고 있는 항목의 합)"],
    explanation: "100 − 75 = 25%입니다."
  },
  {
    id: "61_GRAPH_10", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "띠그래프를 보고 답하세요. 놀이공원은 과학관의 몇 배일까요?",
    lines: ["놀이공원은 과학관의 몇 배?"],
    figure: {"type": "band", "title": "하고 싶은 체험 학습", "items": [["놀이공원", 40], ["박물관", 25], ["과학관", 20], ["동물원", 15]]},
    answer: 2, unit: "배",
    hint: "두 항목의 백분율을 비교해 보세요.",
    steps: ["40 ÷ 20"],
    explanation: "40% ÷ 20% = 2배입니다."
  },
  {
    id: "61_GRAPH_11", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "전체 400명을 조사한 띠그래프입니다. 놀이공원을 고른 사람은 몇 명일까요?",
    lines: ["전체 400명", "놀이공원은 몇 명?"],
    figure: {"type": "band", "title": "하고 싶은 체험 학습", "items": [["놀이공원", 40], ["박물관", 25], ["과학관", 20], ["동물원", 15]]},
    answer: 160, unit: "명",
    hint: "전체 사람 수 × (백분율 ÷ 100)",
    steps: ["400 × 40/100"],
    explanation: "400 × 40/100 = 160명입니다."
  },
  {
    id: "61_GRAPH_12", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 3,
    question: "전체 길이가 20cm인 띠그래프입니다. 박물관 부분의 길이는 몇 cm일까요?",
    lines: ["띠 전체 20cm", "박물관 부분은 몇 cm?"],
    figure: {"type": "band", "title": "하고 싶은 체험 학습", "items": [["놀이공원", 40], ["박물관", 25], ["과학관", 20], ["동물원", 15]]},
    answer: 5, unit: "cm",
    hint: "띠 전체 길이 × (백분율 ÷ 100)",
    steps: ["20 × 25/100"],
    explanation: "20 × 25/100 = 5cm입니다."
  },
  {
    id: "61_GRAPH_13", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 1,
    question: "가고 싶은 나라를 조사하여 원그래프로 나타냈습니다. 미국은 전체의 몇 %일까요?",
    lines: ["가고 싶은 나라 원그래프", "미국은 몇 %?"],
    figure: {"type": "pie", "title": "가고 싶은 나라", "items": [["일본", 30], ["미국", null], ["프랑스", 20], ["호주", 15], ["기타", 10]]},
    answer: 25, unit: "%",
    hint: "그래프 전체는 100%예요. 나머지 항목의 백분율을 모두 빼 보세요.",
    steps: ["100 − (알고 있는 항목의 합)"],
    explanation: "100 − 75 = 25%입니다."
  },
  {
    id: "61_GRAPH_14", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "원그래프를 보고 답하세요. 일본은 기타의 몇 배일까요?",
    lines: ["일본은 기타의 몇 배?"],
    figure: {"type": "pie", "title": "가고 싶은 나라", "items": [["일본", 30], ["미국", 25], ["프랑스", 20], ["호주", 15], ["기타", 10]]},
    answer: 3, unit: "배",
    hint: "두 항목의 백분율을 비교해 보세요.",
    steps: ["30 ÷ 10"],
    explanation: "30% ÷ 10% = 3배입니다."
  },
  {
    id: "61_GRAPH_15", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "전체 500명을 조사한 원그래프입니다. 일본을 고른 사람은 몇 명일까요?",
    lines: ["전체 500명", "일본은 몇 명?"],
    figure: {"type": "pie", "title": "가고 싶은 나라", "items": [["일본", 30], ["미국", 25], ["프랑스", 20], ["호주", 15], ["기타", 10]]},
    answer: 150, unit: "명",
    hint: "전체 사람 수 × (백분율 ÷ 100)",
    steps: ["500 × 30/100"],
    explanation: "500 × 30/100 = 150명입니다."
  },
  {
    id: "61_GRAPH_16", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 3,
    question: "원그래프에서 일본과 미국을 합하면 전체의 몇 %일까요? 전체가 500명이면 몇 명일까요? (명으로 답하세요)",
    lines: ["일본 + 미국", "전체 500명 → 몇 명?"],
    figure: {"type": "pie", "title": "가고 싶은 나라", "items": [["일본", 30], ["미국", 25], ["프랑스", 20], ["호주", 15], ["기타", 10]]},
    answer: 275, unit: "명",
    hint: "두 항목의 백분율을 더한 뒤 전체 사람 수에 곱해요.",
    steps: ["30 + 25 = 55%", "500 × 55/100"],
    explanation: "55%이므로 500 × 55/100 = 275명입니다."
  },
  {
    id: "61_GRAPH_17", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 1,
    question: "하루 생활 시간을 조사하여 띠그래프로 나타냈습니다. 학교는 전체의 몇 %일까요?",
    lines: ["하루 생활 시간 띠그래프", "학교는 몇 %?"],
    figure: {"type": "band", "title": "하루 생활 시간", "items": [["잠", 40], ["학교", null], ["놀이", 15], ["공부", 10], ["기타", 10]]},
    answer: 25, unit: "%",
    hint: "그래프 전체는 100%예요. 나머지 항목의 백분율을 모두 빼 보세요.",
    steps: ["100 − (알고 있는 항목의 합)"],
    explanation: "100 − 75 = 25%입니다."
  },
  {
    id: "61_GRAPH_18", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "띠그래프를 보고 답하세요. 잠은 기타의 몇 배일까요?",
    lines: ["잠은 기타의 몇 배?"],
    figure: {"type": "band", "title": "하루 생활 시간", "items": [["잠", 40], ["학교", 25], ["놀이", 15], ["공부", 10], ["기타", 10]]},
    answer: 4, unit: "배",
    hint: "두 항목의 백분율을 비교해 보세요.",
    steps: ["40 ÷ 10"],
    explanation: "40% ÷ 10% = 4배입니다."
  },
  {
    id: "61_GRAPH_19", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "하루 24시간을 띠그래프로 나타냈습니다. 학교 시간은 몇 시간일까요?",
    lines: ["하루 24시간", "학교는 몇 시간?"],
    figure: {"type": "band", "title": "하루 생활 시간", "items": [["잠", 40], ["학교", 25], ["놀이", 15], ["공부", 10], ["기타", 10]]},
    answer: 6, unit: "시간",
    hint: "전체 × (백분율 ÷ 100)",
    steps: ["24 × 25/100"],
    explanation: "24 × 25/100 = 6시간입니다."
  },
  {
    id: "61_GRAPH_20", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 3,
    question: "전체 길이가 20cm인 띠그래프입니다. 학교 부분의 길이는 몇 cm일까요?",
    lines: ["띠 전체 20cm", "학교 부분은 몇 cm?"],
    figure: {"type": "band", "title": "하루 생활 시간", "items": [["잠", 40], ["학교", 25], ["놀이", 15], ["공부", 10], ["기타", 10]]},
    answer: 5, unit: "cm",
    hint: "띠 전체 길이 × (백분율 ÷ 100)",
    steps: ["20 × 25/100"],
    explanation: "20 × 25/100 = 5cm입니다."
  },
  {
    id: "61_GRAPH_21", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 1,
    question: "우리 반 등교 방법을 조사하여 원그래프로 나타냈습니다. 버스는 전체의 몇 %일까요?",
    lines: ["우리 반 등교 방법 원그래프", "버스는 몇 %?"],
    figure: {"type": "pie", "title": "우리 반 등교 방법", "items": [["걷기", 45], ["버스", null], ["자전거", 15], ["자동차", 10]]},
    answer: 30, unit: "%",
    hint: "그래프 전체는 100%예요. 나머지 항목의 백분율을 모두 빼 보세요.",
    steps: ["100 − (알고 있는 항목의 합)"],
    explanation: "100 − 70 = 30%입니다."
  },
  {
    id: "61_GRAPH_22", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "원그래프를 보고 답하세요. 걷기는 자전거의 몇 배일까요?",
    lines: ["걷기는 자전거의 몇 배?"],
    figure: {"type": "pie", "title": "우리 반 등교 방법", "items": [["걷기", 45], ["버스", 30], ["자전거", 15], ["자동차", 10]]},
    answer: 3, unit: "배",
    hint: "두 항목의 백분율을 비교해 보세요.",
    steps: ["45 ÷ 15"],
    explanation: "45% ÷ 15% = 3배입니다."
  },
  {
    id: "61_GRAPH_23", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "전체 600명을 조사한 원그래프입니다. 자동차를 고른 사람은 몇 명일까요?",
    lines: ["전체 600명", "자동차는 몇 명?"],
    figure: {"type": "pie", "title": "우리 반 등교 방법", "items": [["걷기", 45], ["버스", 30], ["자전거", 15], ["자동차", 10]]},
    answer: 60, unit: "명",
    hint: "전체 사람 수 × (백분율 ÷ 100)",
    steps: ["600 × 10/100"],
    explanation: "600 × 10/100 = 60명입니다."
  },
  {
    id: "61_GRAPH_24", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 3,
    question: "원그래프에서 걷기와 버스를 합하면 전체의 몇 %일까요? 전체가 600명이면 몇 명일까요? (명으로 답하세요)",
    lines: ["걷기 + 버스", "전체 600명 → 몇 명?"],
    figure: {"type": "pie", "title": "우리 반 등교 방법", "items": [["걷기", 45], ["버스", 30], ["자전거", 15], ["자동차", 10]]},
    answer: 450, unit: "명",
    hint: "두 항목의 백분율을 더한 뒤 전체 사람 수에 곱해요.",
    steps: ["45 + 30 = 75%", "600 × 75/100"],
    explanation: "75%이므로 600 × 75/100 = 450명입니다."
  },
  {
    id: "61_GRAPH_25", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 1,
    question: "전체에 대한 각 부분의 비율을 띠 모양에 나타낸 그래프를 무엇이라고 할까요?",
    lines: ["전체에 대한 부분의 비율을", "띠 모양에 나타낸 그래프는?"],
    choices: ["원그래프", "띠그래프", "막대그래프", "꺾은선그래프"],
    answer: 2, unit: "",
    hint: "띠(긴 직사각형) 모양이에요.",
    steps: [],
    explanation: "띠 모양에 나타낸 그래프는 띠그래프입니다."
  },
  {
    id: "61_GRAPH_26", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 1,
    question: "전체에 대한 각 부분의 비율을 원 모양에 나타낸 그래프를 무엇이라고 할까요?",
    lines: ["전체에 대한 부분의 비율을", "원 모양에 나타낸 그래프는?"],
    choices: ["원그래프", "띠그래프", "그림그래프", "꺾은선그래프"],
    answer: 1, unit: "",
    hint: "원 모양이에요.",
    steps: [],
    explanation: "원 모양에 나타낸 그래프는 원그래프입니다."
  },
  {
    id: "61_GRAPH_27", pack: "61-graph", missionType: "quiz", category: UNIT_NAME("61-graph"), difficulty: 2,
    question: "시간에 따른 키의 변화를 나타내기에 가장 알맞은 그래프는 무엇일까요?",
    lines: ["시간에 따른 변화를", "나타내기 좋은 그래프는?"],
    choices: ["원그래프", "띠그래프", "그림그래프", "꺾은선그래프"],
    answer: 4, unit: "",
    hint: "변화하는 모습을 선으로 이어 나타내는 그래프를 떠올려 보세요.",
    steps: [],
    explanation: "시간에 따른 변화는 꺾은선그래프로 나타내면 알아보기 쉽습니다."
  },
  {
    id: "61_PRISM_01", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 1,
    question: "삼각기둥의 면은 몇 개일까요?",
    lines: ["삼각기둥의 면은", "몇 개?"],
    figure: {"type": "poly3d", "kind": "prism", "n": 3},
    answer: 5, unit: "개",
    hint: "밑면의 모양은 삼각형이에요. 밑면의 변의 수를 먼저 세어 보세요.",
    steps: ["면 수 = (밑면 2개) + (옆면 = 밑면의 변의 수)"],
    explanation: "삼각기둥의 면 수는 (밑면 2개) + (옆면 = 밑면의 변의 수) = 5개입니다."
  },
  {
    id: "61_PRISM_02", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 1,
    question: "사각기둥의 꼭짓점은 몇 개일까요?",
    lines: ["사각기둥의 꼭짓점은", "몇 개?"],
    figure: {"type": "poly3d", "kind": "prism", "n": 4},
    answer: 8, unit: "개",
    hint: "밑면의 모양은 사각형이에요. 밑면의 변의 수를 먼저 세어 보세요.",
    steps: ["꼭짓점 수 = (밑면의 변의 수) × 2"],
    explanation: "사각기둥의 꼭짓점 수는 (밑면의 변의 수) × 2 = 8개입니다."
  },
  {
    id: "61_PRISM_03", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 2,
    question: "오각기둥의 모서리는 몇 개일까요?",
    lines: ["오각기둥의 모서리는", "몇 개?"],
    figure: {"type": "poly3d", "kind": "prism", "n": 5},
    answer: 15, unit: "개",
    hint: "밑면의 모양은 오각형이에요. 밑면의 변의 수를 먼저 세어 보세요.",
    steps: ["모서리 수 = (밑면의 변의 수) × 3"],
    explanation: "오각기둥의 모서리 수는 (밑면의 변의 수) × 3 = 15개입니다."
  },
  {
    id: "61_PRISM_04", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 2,
    question: "육각기둥의 면은 몇 개일까요?",
    lines: ["육각기둥의 면은", "몇 개?"],
    figure: {"type": "poly3d", "kind": "prism", "n": 6},
    answer: 8, unit: "개",
    hint: "밑면의 모양은 육각형이에요. 밑면의 변의 수를 먼저 세어 보세요.",
    steps: ["면 수 = (밑면 2개) + (옆면 = 밑면의 변의 수)"],
    explanation: "육각기둥의 면 수는 (밑면 2개) + (옆면 = 밑면의 변의 수) = 8개입니다."
  },
  {
    id: "61_PRISM_05", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 2,
    question: "팔각기둥의 꼭짓점은 몇 개일까요?",
    lines: ["팔각기둥의 꼭짓점은", "몇 개?"],
    figure: {"type": "poly3d", "kind": "prism", "n": 8},
    answer: 16, unit: "개",
    hint: "밑면의 모양은 팔각형이에요. 밑면의 변의 수를 먼저 세어 보세요.",
    steps: ["꼭짓점 수 = (밑면의 변의 수) × 2"],
    explanation: "팔각기둥의 꼭짓점 수는 (밑면의 변의 수) × 2 = 16개입니다."
  },
  {
    id: "61_PRISM_06", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 1,
    question: "삼각뿔의 모서리는 몇 개일까요?",
    lines: ["삼각뿔의 모서리는", "몇 개?"],
    figure: {"type": "poly3d", "kind": "pyramid", "n": 3},
    answer: 6, unit: "개",
    hint: "밑면의 모양은 삼각형이에요. 밑면의 변의 수를 먼저 세어 보세요.",
    steps: ["모서리 수 = (밑면의 변의 수) × 2"],
    explanation: "삼각뿔의 모서리 수는 (밑면의 변의 수) × 2 = 6개입니다."
  },
  {
    id: "61_PRISM_07", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 1,
    question: "사각뿔의 꼭짓점은 몇 개일까요?",
    lines: ["사각뿔의 꼭짓점은", "몇 개?"],
    figure: {"type": "poly3d", "kind": "pyramid", "n": 4},
    answer: 5, unit: "개",
    hint: "밑면의 모양은 사각형이에요. 밑면의 변의 수를 먼저 세어 보세요.",
    steps: ["꼭짓점 수 = (밑면의 변의 수) + 1"],
    explanation: "사각뿔의 꼭짓점 수는 (밑면의 변의 수) + 1 = 5개입니다."
  },
  {
    id: "61_PRISM_08", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 2,
    question: "오각뿔의 면은 몇 개일까요?",
    lines: ["오각뿔의 면은", "몇 개?"],
    figure: {"type": "poly3d", "kind": "pyramid", "n": 5},
    answer: 6, unit: "개",
    hint: "밑면의 모양은 오각형이에요. 밑면의 변의 수를 먼저 세어 보세요.",
    steps: ["면 수 = (밑면 1개) + (옆면 = 밑면의 변의 수)"],
    explanation: "오각뿔의 면 수는 (밑면 1개) + (옆면 = 밑면의 변의 수) = 6개입니다."
  },
  {
    id: "61_PRISM_09", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 2,
    question: "육각뿔의 모서리는 몇 개일까요?",
    lines: ["육각뿔의 모서리는", "몇 개?"],
    figure: {"type": "poly3d", "kind": "pyramid", "n": 6},
    answer: 12, unit: "개",
    hint: "밑면의 모양은 육각형이에요. 밑면의 변의 수를 먼저 세어 보세요.",
    steps: ["모서리 수 = (밑면의 변의 수) × 2"],
    explanation: "육각뿔의 모서리 수는 (밑면의 변의 수) × 2 = 12개입니다."
  },
  {
    id: "61_PRISM_10", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 2,
    question: "칠각뿔의 꼭짓점은 몇 개일까요?",
    lines: ["칠각뿔의 꼭짓점은", "몇 개?"],
    figure: {"type": "poly3d", "kind": "pyramid", "n": 7},
    answer: 8, unit: "개",
    hint: "밑면의 모양은 칠각형이에요. 밑면의 변의 수를 먼저 세어 보세요.",
    steps: ["꼭짓점 수 = (밑면의 변의 수) + 1"],
    explanation: "칠각뿔의 꼭짓점 수는 (밑면의 변의 수) + 1 = 8개입니다."
  },
  {
    id: "61_PRISM_11", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 3,
    question: "모서리가 15개인 각기둥이 있습니다. 밑면은 몇 각형일까요? (숫자만 입력)",
    lines: ["모서리 15개인 각기둥", "밑면은 □각형?"],
    answer: 5, unit: "각형",
    hint: "각기둥의 모서리 수 = (밑면의 변의 수) × 3",
    steps: ["(밑면의 변의 수) × 3 = 15"],
    explanation: "(밑면의 변의 수) × 3 = 15이므로 밑면의 변은 5개, 오각기둥입니다."
  },
  {
    id: "61_PRISM_12", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 3,
    question: "꼭짓점이 12개인 각기둥이 있습니다. 밑면은 몇 각형일까요? (숫자만 입력)",
    lines: ["꼭짓점 12개인 각기둥", "밑면은 □각형?"],
    answer: 6, unit: "각형",
    hint: "각기둥의 꼭짓점 수 = (밑면의 변의 수) × 2",
    steps: ["(밑면의 변의 수) × 2 = 12"],
    explanation: "(밑면의 변의 수) × 2 = 12이므로 밑면의 변은 6개, 육각기둥입니다."
  },
  {
    id: "61_PRISM_13", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 3,
    question: "모서리가 14개인 각뿔이 있습니다. 밑면은 몇 각형일까요? (숫자만 입력)",
    lines: ["모서리 14개인 각뿔", "밑면은 □각형?"],
    answer: 7, unit: "각형",
    hint: "각뿔의 모서리 수 = (밑면의 변의 수) × 2",
    steps: ["(밑면의 변의 수) × 2 = 14"],
    explanation: "(밑면의 변의 수) × 2 = 14이므로 밑면의 변은 7개, 칠각뿔입니다."
  },
  {
    id: "61_PRISM_14", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 3,
    question: "꼭짓점이 9개인 각뿔이 있습니다. 밑면은 몇 각형일까요? (숫자만 입력)",
    lines: ["꼭짓점 9개인 각뿔", "밑면은 □각형?"],
    answer: 8, unit: "각형",
    hint: "각뿔의 꼭짓점 수 = (밑면의 변의 수) + 1",
    steps: ["(밑면의 변의 수) + 1 = 9"],
    explanation: "(밑면의 변의 수) + 1 = 9이므로 밑면의 변은 8개, 팔각뿔입니다."
  },
  {
    id: "61_PRISM_15", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 3,
    question: "면이 10개인 각기둥이 있습니다. 밑면은 몇 각형일까요? (숫자만 입력)",
    lines: ["면 10개인 각기둥", "밑면은 □각형?"],
    answer: 8, unit: "각형",
    hint: "각기둥의 면 수 = (밑면 2개) + (옆면 = 밑면의 변의 수)",
    steps: ["(밑면 2개) + (옆면 = 밑면의 변의 수) = 10"],
    explanation: "(밑면 2개) + (옆면 = 밑면의 변의 수) = 10이므로 밑면의 변은 8개, 팔각기둥입니다."
  },
  {
    id: "61_PRISM_16", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 3,
    question: "꼭짓점이 12개인 각기둥의 모서리는 몇 개일까요?",
    lines: ["꼭짓점 12개인 각기둥", "모서리는 몇 개?"],
    answer: 18, unit: "개",
    hint: "먼저 밑면이 몇 각형인지 알아내 보세요.",
    steps: ["(밑면의 변의 수) × 2 = 12", "모서리 수 = (밑면의 변의 수) × 3"],
    explanation: "밑면이 육각형인 육각기둥이므로 모서리는 18개입니다."
  },
  {
    id: "61_PRISM_17", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 3,
    question: "모서리가 15개인 각기둥의 면은 몇 개일까요?",
    lines: ["모서리 15개인 각기둥", "면은 몇 개?"],
    answer: 7, unit: "개",
    hint: "먼저 밑면이 몇 각형인지 알아내 보세요.",
    steps: ["(밑면의 변의 수) × 3 = 15", "면 수 = (밑면 2개) + (옆면 = 밑면의 변의 수)"],
    explanation: "밑면이 오각형인 오각기둥이므로 면은 7개입니다."
  },
  {
    id: "61_PRISM_18", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 3,
    question: "면이 5개인 각뿔의 모서리는 몇 개일까요?",
    lines: ["면 5개인 각뿔", "모서리는 몇 개?"],
    answer: 8, unit: "개",
    hint: "먼저 밑면이 몇 각형인지 알아내 보세요.",
    steps: ["(밑면 1개) + (옆면 = 밑면의 변의 수) = 5", "모서리 수 = (밑면의 변의 수) × 2"],
    explanation: "밑면이 사각형인 사각뿔이므로 모서리는 8개입니다."
  },
  {
    id: "61_PRISM_19", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 3,
    question: "밑면이 한 변 4cm인 정삼각형이고 높이가 10cm인 삼각기둥이 있습니다. 모든 모서리의 길이의 합은 몇 cm일까요?",
    lines: ["밑면: 한 변 4cm 정삼각형", "높이 10cm 삼각기둥", "모서리 길이의 합은?"],
    figure: {"type": "poly3d", "kind": "prism", "n": 3},
    answer: 54, unit: "cm",
    hint: "삼각기둥에는 밑면의 모서리 6개와 높이 모서리 3개가 있어요.",
    steps: ["4 × 6 + 10 × 3"],
    explanation: "4 × 6 + 10 × 3 = 54cm입니다."
  },
  {
    id: "61_PRISM_20", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 3,
    question: "밑면이 한 변 5cm인 정삼각형이고 높이가 8cm인 삼각기둥이 있습니다. 모든 모서리의 길이의 합은 몇 cm일까요?",
    lines: ["밑면: 한 변 5cm 정삼각형", "높이 8cm 삼각기둥", "모서리 길이의 합은?"],
    figure: {"type": "poly3d", "kind": "prism", "n": 3},
    answer: 54, unit: "cm",
    hint: "삼각기둥에는 밑면의 모서리 6개와 높이 모서리 3개가 있어요.",
    steps: ["5 × 6 + 8 × 3"],
    explanation: "5 × 6 + 8 × 3 = 54cm입니다."
  },
  {
    id: "61_PRISM_21", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 1,
    question: "각기둥에서 서로 평행하고 합동인 두 면을 무엇이라고 할까요?",
    lines: ["서로 평행하고 합동인", "두 면의 이름은?"],
    choices: ["밑면", "옆면", "모서리", "꼭짓점"],
    answer: 1, unit: "",
    hint: "각기둥의 위아래에 있는 두 면이에요.",
    steps: [],
    explanation: "서로 평행하고 합동인 두 면을 밑면이라고 합니다."
  },
  {
    id: "61_PRISM_22", pack: "61-prism", missionType: "quiz", category: UNIT_NAME("61-prism"), difficulty: 2,
    question: "각뿔의 옆면은 어떤 모양일까요?",
    lines: ["각뿔의 옆면 모양은?"],
    choices: ["직사각형", "원", "삼각형", "오각형"],
    figure: {"type": "poly3d", "kind": "pyramid", "n": 5},
    answer: 3, unit: "",
    hint: "각뿔의 옆면은 한 점(각뿔의 꼭짓점)에서 모여요.",
    steps: [],
    explanation: "각뿔의 옆면은 모두 삼각형입니다."
  },
  {
    id: "61_CUBOID_01", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 1,
    question: "가로 5cm, 세로 3cm, 높이 4cm인 직육면체의 부피는 몇 cm³일까요?",
    lines: ["가로 5 · 세로 3 · 높이 4 (cm)", "부피는 몇 cm³?"],
    figure: {"type": "box", "l": 5, "w": 3, "h": 4, "u": "cm"},
    answer: 60, unit: "cm³",
    hint: "직육면체의 부피 = 가로 × 세로 × 높이",
    steps: ["5 × 3 × 4"],
    explanation: "5 × 3 × 4 = 60cm³입니다."
  },
  {
    id: "61_CUBOID_02", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 1,
    question: "가로 6cm, 세로 2cm, 높이 5cm인 직육면체의 부피는 몇 cm³일까요?",
    lines: ["가로 6 · 세로 2 · 높이 5 (cm)", "부피는 몇 cm³?"],
    figure: {"type": "box", "l": 6, "w": 2, "h": 5, "u": "cm"},
    answer: 60, unit: "cm³",
    hint: "직육면체의 부피 = 가로 × 세로 × 높이",
    steps: ["6 × 2 × 5"],
    explanation: "6 × 2 × 5 = 60cm³입니다."
  },
  {
    id: "61_CUBOID_03", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 1,
    question: "가로 4cm, 세로 4cm, 높이 3cm인 직육면체의 부피는 몇 cm³일까요?",
    lines: ["가로 4 · 세로 4 · 높이 3 (cm)", "부피는 몇 cm³?"],
    figure: {"type": "box", "l": 4, "w": 4, "h": 3, "u": "cm"},
    answer: 48, unit: "cm³",
    hint: "직육면체의 부피 = 가로 × 세로 × 높이",
    steps: ["4 × 4 × 3"],
    explanation: "4 × 4 × 3 = 48cm³입니다."
  },
  {
    id: "61_CUBOID_04", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 1,
    question: "한 모서리의 길이가 3cm인 정육면체의 부피는 몇 cm³일까요?",
    lines: ["한 모서리 3cm 정육면체", "부피는 몇 cm³?"],
    figure: {"type": "box", "l": 3, "w": 3, "h": 3, "u": "cm"},
    answer: 27, unit: "cm³",
    hint: "정육면체의 부피 = 한 모서리 × 한 모서리 × 한 모서리",
    steps: ["3 × 3 × 3"],
    explanation: "3 × 3 × 3 = 27cm³입니다."
  },
  {
    id: "61_CUBOID_05", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 1,
    question: "한 모서리의 길이가 5cm인 정육면체의 부피는 몇 cm³일까요?",
    lines: ["한 모서리 5cm 정육면체", "부피는 몇 cm³?"],
    figure: {"type": "box", "l": 5, "w": 5, "h": 5, "u": "cm"},
    answer: 125, unit: "cm³",
    hint: "정육면체의 부피 = 한 모서리 × 한 모서리 × 한 모서리",
    steps: ["5 × 5 × 5"],
    explanation: "5 × 5 × 5 = 125cm³입니다."
  },
  {
    id: "61_CUBOID_06", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 1,
    question: "한 모서리의 길이가 7cm인 정육면체의 부피는 몇 cm³일까요?",
    lines: ["한 모서리 7cm 정육면체", "부피는 몇 cm³?"],
    figure: {"type": "box", "l": 7, "w": 7, "h": 7, "u": "cm"},
    answer: 343, unit: "cm³",
    hint: "정육면체의 부피 = 한 모서리 × 한 모서리 × 한 모서리",
    steps: ["7 × 7 × 7"],
    explanation: "7 × 7 × 7 = 343cm³입니다."
  },
  {
    id: "61_CUBOID_07", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 2,
    question: "가로 5cm, 세로 3cm, 높이 4cm인 직육면체의 겉넓이는 몇 cm²일까요?",
    lines: ["가로 5 · 세로 3 · 높이 4 (cm)", "겉넓이는 몇 cm²?"],
    figure: {"type": "box", "l": 5, "w": 3, "h": 4, "u": "cm"},
    answer: 94, unit: "cm²",
    hint: "합동인 면이 2개씩 3쌍 있어요.",
    steps: ["(5 × 3 + 3 × 4 + 4 × 5) × 2"],
    explanation: "(15 + 12 + 20) × 2 = 94cm²입니다."
  },
  {
    id: "61_CUBOID_08", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 2,
    question: "가로 6cm, 세로 4cm, 높이 2cm인 직육면체의 겉넓이는 몇 cm²일까요?",
    lines: ["가로 6 · 세로 4 · 높이 2 (cm)", "겉넓이는 몇 cm²?"],
    figure: {"type": "box", "l": 6, "w": 4, "h": 2, "u": "cm"},
    answer: 88, unit: "cm²",
    hint: "합동인 면이 2개씩 3쌍 있어요.",
    steps: ["(6 × 4 + 4 × 2 + 2 × 6) × 2"],
    explanation: "(24 + 8 + 12) × 2 = 88cm²입니다."
  },
  {
    id: "61_CUBOID_09", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 2,
    question: "가로 8cm, 세로 5cm, 높이 3cm인 직육면체의 겉넓이는 몇 cm²일까요?",
    lines: ["가로 8 · 세로 5 · 높이 3 (cm)", "겉넓이는 몇 cm²?"],
    figure: {"type": "box", "l": 8, "w": 5, "h": 3, "u": "cm"},
    answer: 158, unit: "cm²",
    hint: "합동인 면이 2개씩 3쌍 있어요.",
    steps: ["(8 × 5 + 5 × 3 + 3 × 8) × 2"],
    explanation: "(40 + 15 + 24) × 2 = 158cm²입니다."
  },
  {
    id: "61_CUBOID_10", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 2,
    question: "한 모서리의 길이가 4cm인 정육면체의 겉넓이는 몇 cm²일까요?",
    lines: ["한 모서리 4cm 정육면체", "겉넓이는 몇 cm²?"],
    figure: {"type": "box", "l": 4, "w": 4, "h": 4, "u": "cm"},
    answer: 96, unit: "cm²",
    hint: "정육면체는 똑같은 정사각형 면이 6개예요.",
    steps: ["4 × 4 × 6"],
    explanation: "4 × 4 × 6 = 96cm²입니다."
  },
  {
    id: "61_CUBOID_11", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 2,
    question: "한 모서리의 길이가 6cm인 정육면체의 겉넓이는 몇 cm²일까요?",
    lines: ["한 모서리 6cm 정육면체", "겉넓이는 몇 cm²?"],
    figure: {"type": "box", "l": 6, "w": 6, "h": 6, "u": "cm"},
    answer: 216, unit: "cm²",
    hint: "정육면체는 똑같은 정사각형 면이 6개예요.",
    steps: ["6 × 6 × 6"],
    explanation: "6 × 6 × 6 = 216cm²입니다."
  },
  {
    id: "61_CUBOID_12", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 2,
    question: "한 모서리의 길이가 10cm인 정육면체의 겉넓이는 몇 cm²일까요?",
    lines: ["한 모서리 10cm 정육면체", "겉넓이는 몇 cm²?"],
    figure: {"type": "box", "l": 10, "w": 10, "h": 10, "u": "cm"},
    answer: 600, unit: "cm²",
    hint: "정육면체는 똑같은 정사각형 면이 6개예요.",
    steps: ["10 × 10 × 6"],
    explanation: "10 × 10 × 6 = 600cm²입니다."
  },
  {
    id: "61_CUBOID_13", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 3,
    question: "부피가 120cm³이고 가로 6cm, 세로 5cm인 직육면체의 높이는 몇 cm일까요?",
    lines: ["부피 120cm³", "가로 6cm, 세로 5cm", "높이는 몇 cm?"],
    figure: {"type": "box", "l": 6, "w": 5, "h": "?", "u": "cm"},
    answer: 4, unit: "cm",
    hint: "부피 = 가로 × 세로 × 높이이므로 높이 = 부피 ÷ (가로 × 세로)",
    steps: ["120 ÷ (6 × 5)"],
    explanation: "120 ÷ 30 = 4cm입니다."
  },
  {
    id: "61_CUBOID_14", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 3,
    question: "부피가 160cm³이고 가로 8cm, 세로 4cm인 직육면체의 높이는 몇 cm일까요?",
    lines: ["부피 160cm³", "가로 8cm, 세로 4cm", "높이는 몇 cm?"],
    figure: {"type": "box", "l": 8, "w": 4, "h": "?", "u": "cm"},
    answer: 5, unit: "cm",
    hint: "부피 = 가로 × 세로 × 높이이므로 높이 = 부피 ÷ (가로 × 세로)",
    steps: ["160 ÷ (8 × 4)"],
    explanation: "160 ÷ 32 = 5cm입니다."
  },
  {
    id: "61_CUBOID_15", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 3,
    question: "부피가 210cm³이고 가로 10cm, 세로 3cm인 직육면체의 높이는 몇 cm일까요?",
    lines: ["부피 210cm³", "가로 10cm, 세로 3cm", "높이는 몇 cm?"],
    figure: {"type": "box", "l": 10, "w": 3, "h": "?", "u": "cm"},
    answer: 7, unit: "cm",
    hint: "부피 = 가로 × 세로 × 높이이므로 높이 = 부피 ÷ (가로 × 세로)",
    steps: ["210 ÷ (10 × 3)"],
    explanation: "210 ÷ 30 = 7cm입니다."
  },
  {
    id: "61_CUBOID_16", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 2,
    question: "2m³는 몇 cm³일까요?",
    lines: ["2m³ = □cm³"],
    answer: 2000000, unit: "cm³",
    hint: "1m = 100cm이므로 1m³ = 100 × 100 × 100 cm³예요.",
    steps: ["1m³ = 1,000,000cm³", "2 × 1,000,000"],
    explanation: "2m³ = 2,000,000cm³입니다."
  },
  {
    id: "61_CUBOID_17", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 2,
    question: "5m³는 몇 cm³일까요?",
    lines: ["5m³ = □cm³"],
    answer: 5000000, unit: "cm³",
    hint: "1m = 100cm이므로 1m³ = 100 × 100 × 100 cm³예요.",
    steps: ["1m³ = 1,000,000cm³", "5 × 1,000,000"],
    explanation: "5m³ = 5,000,000cm³입니다."
  },
  {
    id: "61_CUBOID_18", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 2,
    question: "0.3m³는 몇 cm³일까요?",
    lines: ["0.3m³ = □cm³"],
    answer: 300000, unit: "cm³",
    hint: "1m = 100cm이므로 1m³ = 100 × 100 × 100 cm³예요.",
    steps: ["1m³ = 1,000,000cm³", "0.3 × 1,000,000"],
    explanation: "0.3m³ = 300,000cm³입니다."
  },
  {
    id: "61_CUBOID_19", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 3,
    question: "가로 2m, 세로 1.5m, 높이 3m인 창고의 부피는 몇 m³일까요?",
    lines: ["가로 2 · 세로 1.5 · 높이 3 (m)", "부피는 몇 m³?"],
    figure: {"type": "box", "l": "2", "w": "1.5", "h": "3", "u": "m"},
    answer: 9, unit: "m³",
    hint: "직육면체의 부피 = 가로 × 세로 × 높이",
    steps: ["2 × 1.5 × 3"],
    explanation: "2 × 1.5 × 3 = 9m³입니다."
  },
  {
    id: "61_CUBOID_20", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 3,
    question: "가로 4m, 세로 2.5m, 높이 2m인 창고의 부피는 몇 m³일까요?",
    lines: ["가로 4 · 세로 2.5 · 높이 2 (m)", "부피는 몇 m³?"],
    figure: {"type": "box", "l": "4", "w": "2.5", "h": "2", "u": "m"},
    answer: 20, unit: "m³",
    hint: "직육면체의 부피 = 가로 × 세로 × 높이",
    steps: ["4 × 2.5 × 2"],
    explanation: "4 × 2.5 × 2 = 20m³입니다."
  },
  {
    id: "61_CUBOID_21", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 3,
    question: "겉넓이가 54cm²인 정육면체의 한 모서리의 길이는 몇 cm일까요?",
    lines: ["정육면체 겉넓이 54cm²", "한 모서리는 몇 cm?"],
    answer: 3, unit: "cm",
    hint: "정육면체의 한 면의 넓이 = 겉넓이 ÷ 6",
    steps: ["한 면의 넓이 = 54 ÷ 6", "□ × □ = (한 면의 넓이)"],
    explanation: "한 면의 넓이가 9cm²이고 3 × 3 = 9이므로 3cm입니다."
  },
  {
    id: "61_CUBOID_22", pack: "61-cuboid", missionType: "quiz", category: UNIT_NAME("61-cuboid"), difficulty: 3,
    question: "겉넓이가 150cm²인 정육면체의 한 모서리의 길이는 몇 cm일까요?",
    lines: ["정육면체 겉넓이 150cm²", "한 모서리는 몇 cm?"],
    answer: 5, unit: "cm",
    hint: "정육면체의 한 면의 넓이 = 겉넓이 ÷ 6",
    steps: ["한 면의 넓이 = 150 ÷ 6", "□ × □ = (한 면의 넓이)"],
    explanation: "한 면의 넓이가 25cm²이고 5 × 5 = 25이므로 5cm입니다."
  },
  {
    id: "62_SPACE_01", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 1,
    question: "똑같은 쌓기나무로 쌓은 모양입니다. 뒤에 숨은 쌓기나무는 없습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["쌓기나무는 모두 몇 개?", "(뒤에 숨은 쌓기나무는 없어요)"],
    figure: {"type": "iso", "g": [[2, 1], [1, 0]]},
    answer: 4, unit: "개",
    hint: "층별로 나누어 세거나, 위에서 본 칸마다 몇 층인지 세어 더해 보세요.",
    steps: ["1층 개수 + 2층 개수 + 3층 개수"],
    explanation: "칸별 높이를 모두 더하면 4개입니다."
  },
  {
    id: "62_SPACE_02", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 1,
    question: "똑같은 쌓기나무로 쌓은 모양입니다. 뒤에 숨은 쌓기나무는 없습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["쌓기나무는 모두 몇 개?", "(뒤에 숨은 쌓기나무는 없어요)"],
    figure: {"type": "iso", "g": [[2, 2, 1], [1, 1, 0]]},
    answer: 7, unit: "개",
    hint: "층별로 나누어 세거나, 위에서 본 칸마다 몇 층인지 세어 더해 보세요.",
    steps: ["1층 개수 + 2층 개수 + 3층 개수"],
    explanation: "칸별 높이를 모두 더하면 7개입니다."
  },
  {
    id: "62_SPACE_03", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 1,
    question: "똑같은 쌓기나무로 쌓은 모양입니다. 뒤에 숨은 쌓기나무는 없습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["쌓기나무는 모두 몇 개?", "(뒤에 숨은 쌓기나무는 없어요)"],
    figure: {"type": "iso", "g": [[3, 2], [2, 1]]},
    answer: 8, unit: "개",
    hint: "층별로 나누어 세거나, 위에서 본 칸마다 몇 층인지 세어 더해 보세요.",
    steps: ["1층 개수 + 2층 개수 + 3층 개수"],
    explanation: "칸별 높이를 모두 더하면 8개입니다."
  },
  {
    id: "62_SPACE_04", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 2,
    question: "똑같은 쌓기나무로 쌓은 모양입니다. 뒤에 숨은 쌓기나무는 없습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["쌓기나무는 모두 몇 개?", "(뒤에 숨은 쌓기나무는 없어요)"],
    figure: {"type": "iso", "g": [[3, 2, 1], [2, 1, 1]]},
    answer: 10, unit: "개",
    hint: "층별로 나누어 세거나, 위에서 본 칸마다 몇 층인지 세어 더해 보세요.",
    steps: ["1층 개수 + 2층 개수 + 3층 개수"],
    explanation: "칸별 높이를 모두 더하면 10개입니다."
  },
  {
    id: "62_SPACE_05", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 2,
    question: "똑같은 쌓기나무로 쌓은 모양입니다. 뒤에 숨은 쌓기나무는 없습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["쌓기나무는 모두 몇 개?", "(뒤에 숨은 쌓기나무는 없어요)"],
    figure: {"type": "iso", "g": [[2, 2, 2], [2, 1, 1], [1, 0, 0]]},
    answer: 11, unit: "개",
    hint: "층별로 나누어 세거나, 위에서 본 칸마다 몇 층인지 세어 더해 보세요.",
    steps: ["1층 개수 + 2층 개수 + 3층 개수"],
    explanation: "칸별 높이를 모두 더하면 11개입니다."
  },
  {
    id: "62_SPACE_06", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 2,
    question: "똑같은 쌓기나무로 쌓은 모양입니다. 뒤에 숨은 쌓기나무는 없습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["쌓기나무는 모두 몇 개?", "(뒤에 숨은 쌓기나무는 없어요)"],
    figure: {"type": "iso", "g": [[3, 3, 2], [2, 2, 1], [1, 1, 0]]},
    answer: 15, unit: "개",
    hint: "층별로 나누어 세거나, 위에서 본 칸마다 몇 층인지 세어 더해 보세요.",
    steps: ["1층 개수 + 2층 개수 + 3층 개수"],
    explanation: "칸별 높이를 모두 더하면 15개입니다."
  },
  {
    id: "62_SPACE_07", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 1,
    question: "똑같은 쌓기나무로 쌓은 모양입니다. 뒤에 숨은 쌓기나무는 없습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["쌓기나무는 모두 몇 개?", "(뒤에 숨은 쌓기나무는 없어요)"],
    figure: {"type": "iso", "g": [[3, 2, 1], [1, 1, 0]]},
    answer: 8, unit: "개",
    hint: "층별로 나누어 세거나, 위에서 본 칸마다 몇 층인지 세어 더해 보세요.",
    steps: ["1층 개수 + 2층 개수 + 3층 개수"],
    explanation: "칸별 높이를 모두 더하면 8개입니다."
  },
  {
    id: "62_SPACE_08", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 2,
    question: "똑같은 쌓기나무로 쌓은 모양입니다. 뒤에 숨은 쌓기나무는 없습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["쌓기나무는 모두 몇 개?", "(뒤에 숨은 쌓기나무는 없어요)"],
    figure: {"type": "iso", "g": [[2, 2], [2, 1], [1, 1]]},
    answer: 9, unit: "개",
    hint: "층별로 나누어 세거나, 위에서 본 칸마다 몇 층인지 세어 더해 보세요.",
    steps: ["1층 개수 + 2층 개수 + 3층 개수"],
    explanation: "칸별 높이를 모두 더하면 9개입니다."
  },
  {
    id: "62_SPACE_09", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 2,
    question: "위에서 본 모양의 각 칸에 그 자리에 쌓은 쌓기나무의 수를 썼습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["위에서 본 모양 위의 수", "쌓기나무는 모두 몇 개?"],
    figure: {"type": "top", "g": [[3, 1, 2], [1, 2, 0]]},
    answer: 9, unit: "개",
    hint: "칸에 쓰인 수는 그 자리에 쌓인 층수예요. 모두 더하면 돼요.",
    steps: ["칸에 쓰인 수를 모두 더하기"],
    explanation: "3 + 1 + 2 + 1 + 2 = 9개입니다."
  },
  {
    id: "62_SPACE_10", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 2,
    question: "위에서 본 모양의 각 칸에 그 자리에 쌓은 쌓기나무의 수를 썼습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["위에서 본 모양 위의 수", "쌓기나무는 모두 몇 개?"],
    figure: {"type": "top", "g": [[2, 3], [1, 1], [2, 0]]},
    answer: 9, unit: "개",
    hint: "칸에 쓰인 수는 그 자리에 쌓인 층수예요. 모두 더하면 돼요.",
    steps: ["칸에 쓰인 수를 모두 더하기"],
    explanation: "2 + 3 + 1 + 1 + 2 = 9개입니다."
  },
  {
    id: "62_SPACE_11", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 2,
    question: "위에서 본 모양의 각 칸에 그 자리에 쌓은 쌓기나무의 수를 썼습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["위에서 본 모양 위의 수", "쌓기나무는 모두 몇 개?"],
    figure: {"type": "top", "g": [[1, 2, 3], [2, 1, 1]]},
    answer: 10, unit: "개",
    hint: "칸에 쓰인 수는 그 자리에 쌓인 층수예요. 모두 더하면 돼요.",
    steps: ["칸에 쓰인 수를 모두 더하기"],
    explanation: "1 + 2 + 3 + 2 + 1 + 1 = 10개입니다."
  },
  {
    id: "62_SPACE_12", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 2,
    question: "위에서 본 모양의 각 칸에 그 자리에 쌓은 쌓기나무의 수를 썼습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["위에서 본 모양 위의 수", "쌓기나무는 모두 몇 개?"],
    figure: {"type": "top", "g": [[4, 2], [3, 1]]},
    answer: 10, unit: "개",
    hint: "칸에 쓰인 수는 그 자리에 쌓인 층수예요. 모두 더하면 돼요.",
    steps: ["칸에 쓰인 수를 모두 더하기"],
    explanation: "4 + 2 + 3 + 1 = 10개입니다."
  },
  {
    id: "62_SPACE_13", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 2,
    question: "위에서 본 모양의 각 칸에 그 자리에 쌓은 쌓기나무의 수를 썼습니다. 쌓기나무는 모두 몇 개일까요?",
    lines: ["위에서 본 모양 위의 수", "쌓기나무는 모두 몇 개?"],
    figure: {"type": "top", "g": [[2, 1, 1], [3, 2, 0], [1, 0, 0]]},
    answer: 10, unit: "개",
    hint: "칸에 쓰인 수는 그 자리에 쌓인 층수예요. 모두 더하면 돼요.",
    steps: ["칸에 쓰인 수를 모두 더하기"],
    explanation: "2 + 1 + 1 + 3 + 2 + 1 = 10개입니다."
  },
  {
    id: "62_SPACE_14", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 3,
    question: "그림의 쌓기나무에서 2층에 있는 쌓기나무는 몇 개일까요?",
    lines: ["2층에 있는 쌓기나무는", "몇 개?"],
    figure: {"type": "top", "g": [[3, 1, 2], [1, 2, 0]]},
    answer: 3, unit: "개",
    hint: "2층에 쌓기나무가 있으려면 그 칸의 높이가 2 이상이어야 해요.",
    steps: ["높이가 2 이상인 칸의 수 세기"],
    explanation: "높이가 2 이상인 칸은 3개이므로 3개입니다."
  },
  {
    id: "62_SPACE_15", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 3,
    question: "그림의 쌓기나무에서 2층에 있는 쌓기나무는 몇 개일까요?",
    lines: ["2층에 있는 쌓기나무는", "몇 개?"],
    figure: {"type": "top", "g": [[2, 3], [1, 1], [2, 0]]},
    answer: 3, unit: "개",
    hint: "2층에 쌓기나무가 있으려면 그 칸의 높이가 2 이상이어야 해요.",
    steps: ["높이가 2 이상인 칸의 수 세기"],
    explanation: "높이가 2 이상인 칸은 3개이므로 3개입니다."
  },
  {
    id: "62_SPACE_16", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 3,
    question: "그림의 쌓기나무에서 3층에 있는 쌓기나무는 몇 개일까요?",
    lines: ["3층에 있는 쌓기나무는", "몇 개?"],
    figure: {"type": "top", "g": [[4, 2], [3, 1]]},
    answer: 2, unit: "개",
    hint: "3층에 쌓기나무가 있으려면 그 칸의 높이가 3 이상이어야 해요.",
    steps: ["높이가 3 이상인 칸의 수 세기"],
    explanation: "높이가 3 이상인 칸은 2개이므로 2개입니다."
  },
  {
    id: "62_SPACE_17", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 3,
    question: "그림의 쌓기나무에서 2층에 있는 쌓기나무는 몇 개일까요?",
    lines: ["2층에 있는 쌓기나무는", "몇 개?"],
    figure: {"type": "iso", "g": [[3, 3, 2], [2, 2, 1], [1, 1, 0]]},
    answer: 5, unit: "개",
    hint: "2층에 쌓기나무가 있으려면 그 칸의 높이가 2 이상이어야 해요.",
    steps: ["높이가 2 이상인 칸의 수 세기"],
    explanation: "높이가 2 이상인 칸은 5개이므로 5개입니다."
  },
  {
    id: "62_SPACE_18", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 3,
    question: "그림의 쌓기나무에 쌓기나무를 더 쌓아서 가로 3줄, 세로 2줄, 높이 2층인 직육면체 모양을 만들려고 합니다. 쌓기나무가 몇 개 더 필요할까요?",
    lines: ["가로 3 · 세로 2 · 높이 2인", "직육면체를 만들려면", "몇 개 더 필요?"],
    figure: {"type": "iso", "g": [[2, 2, 1], [1, 1, 0]]},
    answer: 5, unit: "개",
    hint: "만들 직육면체에 필요한 쌓기나무의 수에서 지금 있는 수를 빼요.",
    steps: ["3 × 2 × 2 − (지금 쌓기나무 수)"],
    explanation: "12 − 7 = 5개입니다."
  },
  {
    id: "62_SPACE_19", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 3,
    question: "그림의 쌓기나무에 쌓기나무를 더 쌓아서 가로 3줄, 세로 2줄, 높이 3층인 직육면체 모양을 만들려고 합니다. 쌓기나무가 몇 개 더 필요할까요?",
    lines: ["가로 3 · 세로 2 · 높이 3인", "직육면체를 만들려면", "몇 개 더 필요?"],
    figure: {"type": "iso", "g": [[3, 2, 1], [2, 1, 1]]},
    answer: 8, unit: "개",
    hint: "만들 직육면체에 필요한 쌓기나무의 수에서 지금 있는 수를 빼요.",
    steps: ["3 × 2 × 3 − (지금 쌓기나무 수)"],
    explanation: "18 − 10 = 8개입니다."
  },
  {
    id: "62_SPACE_20", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 3,
    question: "위에서 본 모양에 수를 쓴 그림입니다. 앞에서 보았을 때 보이는 면은 모두 몇 칸일까요?",
    lines: ["앞에서 본 모양은", "모두 몇 칸?"],
    figure: {"type": "top", "g": [[1, 2, 3], [2, 1, 1]]},
    answer: 7, unit: "칸",
    hint: "앞에서 보면 세로줄마다 가장 높은 층수만큼 보여요.",
    steps: ["줄마다 가장 큰 수를 찾기", "그 수들을 모두 더하기"],
    explanation: "줄마다 가장 높은 층수는 2, 2, 3이므로 7칸입니다."
  },
  {
    id: "62_SPACE_21", pack: "62-space", missionType: "quiz", category: UNIT_NAME("62-space"), difficulty: 3,
    question: "위에서 본 모양에 수를 쓴 그림입니다. 앞에서 보았을 때 보이는 면은 모두 몇 칸일까요?",
    lines: ["앞에서 본 모양은", "모두 몇 칸?"],
    figure: {"type": "top", "g": [[2, 1, 1], [3, 2, 0], [1, 0, 0]]},
    answer: 6, unit: "칸",
    hint: "앞에서 보면 세로줄마다 가장 높은 층수만큼 보여요.",
    steps: ["줄마다 가장 큰 수를 찾기", "그 수들을 모두 더하기"],
    explanation: "줄마다 가장 높은 층수는 3, 2, 1이므로 6칸입니다."
  },
  {
    id: "62_CIRCLE_01", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 1,
    question: "원의 지름에 대한 원주의 비율을 무엇이라고 할까요?",
    lines: ["(원주) ÷ (지름)을", "무엇이라고 할까?"],
    choices: ["반지름", "원주", "원주율", "중심"],
    answer: 3, unit: "",
    hint: "원의 크기와 상관없이 항상 일정한 값이에요.",
    steps: [],
    explanation: "원의 지름에 대한 원주의 비율을 원주율이라고 합니다."
  },
  {
    id: "62_CIRCLE_02", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 1,
    question: "원주율을 소수 둘째 자리까지 나타내면 얼마일까요?",
    lines: ["원주율 = 3.□□"],
    answer: 3.14, unit: "",
    hint: "원주 ÷ 지름 = 3.1415…",
    steps: [],
    explanation: "원주율은 약 3.14입니다."
  },
  {
    id: "62_CIRCLE_03", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 1,
    question: "지름이 10cm인 원의 원주는 몇 cm일까요? (원주율: 3.14)",
    lines: ["지름 10cm", "원주는 몇 cm?", "원주율 3.14"],
    figure: {"type": "circle", "d": 10},
    answer: 31.4, unit: "cm",
    hint: "원주 = 지름 × 원주율",
    steps: ["10 × 3.14"],
    explanation: "10 × 3.14 = 31.4cm입니다."
  },
  {
    id: "62_CIRCLE_04", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 1,
    question: "지름이 6cm인 원의 원주는 몇 cm일까요? (원주율: 3.14)",
    lines: ["지름 6cm", "원주는 몇 cm?", "원주율 3.14"],
    figure: {"type": "circle", "d": 6},
    answer: 18.84, unit: "cm",
    hint: "원주 = 지름 × 원주율",
    steps: ["6 × 3.14"],
    explanation: "6 × 3.14 = 18.84cm입니다."
  },
  {
    id: "62_CIRCLE_05", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 1,
    question: "지름이 20cm인 원의 원주는 몇 cm일까요? (원주율: 3.14)",
    lines: ["지름 20cm", "원주는 몇 cm?", "원주율 3.14"],
    figure: {"type": "circle", "d": 20},
    answer: 62.8, unit: "cm",
    hint: "원주 = 지름 × 원주율",
    steps: ["20 × 3.14"],
    explanation: "20 × 3.14 = 62.8cm입니다."
  },
  {
    id: "62_CIRCLE_06", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 1,
    question: "지름이 15cm인 원의 원주는 몇 cm일까요? (원주율: 3.14)",
    lines: ["지름 15cm", "원주는 몇 cm?", "원주율 3.14"],
    figure: {"type": "circle", "d": 15},
    answer: 47.1, unit: "cm",
    hint: "원주 = 지름 × 원주율",
    steps: ["15 × 3.14"],
    explanation: "15 × 3.14 = 47.1cm입니다."
  },
  {
    id: "62_CIRCLE_07", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 2,
    question: "반지름이 5cm인 원의 원주는 몇 cm일까요? (원주율: 3.14)",
    lines: ["반지름 5cm", "원주는 몇 cm?", "원주율 3.14"],
    figure: {"type": "circle", "r": 5},
    answer: 31.4, unit: "cm",
    hint: "지름은 반지름의 2배예요.",
    steps: ["지름 = 5 × 2", "원주 = 지름 × 3.14"],
    explanation: "10 × 3.14 = 31.4cm입니다."
  },
  {
    id: "62_CIRCLE_08", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 2,
    question: "반지름이 4cm인 원의 원주는 몇 cm일까요? (원주율: 3.14)",
    lines: ["반지름 4cm", "원주는 몇 cm?", "원주율 3.14"],
    figure: {"type": "circle", "r": 4},
    answer: 25.12, unit: "cm",
    hint: "지름은 반지름의 2배예요.",
    steps: ["지름 = 4 × 2", "원주 = 지름 × 3.14"],
    explanation: "8 × 3.14 = 25.12cm입니다."
  },
  {
    id: "62_CIRCLE_09", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 2,
    question: "반지름이 8cm인 원의 원주는 몇 cm일까요? (원주율: 3.14)",
    lines: ["반지름 8cm", "원주는 몇 cm?", "원주율 3.14"],
    figure: {"type": "circle", "r": 8},
    answer: 50.24, unit: "cm",
    hint: "지름은 반지름의 2배예요.",
    steps: ["지름 = 8 × 2", "원주 = 지름 × 3.14"],
    explanation: "16 × 3.14 = 50.24cm입니다."
  },
  {
    id: "62_CIRCLE_10", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 2,
    question: "원주가 31.4cm인 원의 지름은 몇 cm일까요? (원주율: 3.14)",
    lines: ["원주 31.4cm", "지름은 몇 cm?", "원주율 3.14"],
    answer: 10, unit: "cm",
    hint: "지름 = 원주 ÷ 원주율",
    steps: ["31.4 ÷ 3.14"],
    explanation: "31.4 ÷ 3.14 = 10cm입니다."
  },
  {
    id: "62_CIRCLE_11", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 2,
    question: "원주가 47.1cm인 원의 지름은 몇 cm일까요? (원주율: 3.14)",
    lines: ["원주 47.1cm", "지름은 몇 cm?", "원주율 3.14"],
    answer: 15, unit: "cm",
    hint: "지름 = 원주 ÷ 원주율",
    steps: ["47.1 ÷ 3.14"],
    explanation: "47.1 ÷ 3.14 = 15cm입니다."
  },
  {
    id: "62_CIRCLE_12", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 2,
    question: "원주가 62.8cm인 원의 지름은 몇 cm일까요? (원주율: 3.14)",
    lines: ["원주 62.8cm", "지름은 몇 cm?", "원주율 3.14"],
    answer: 20, unit: "cm",
    hint: "지름 = 원주 ÷ 원주율",
    steps: ["62.8 ÷ 3.14"],
    explanation: "62.8 ÷ 3.14 = 20cm입니다."
  },
  {
    id: "62_CIRCLE_13", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 2,
    question: "반지름이 5cm인 원의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["반지름 5cm", "넓이는 몇 cm²?", "원주율 3.14"],
    figure: {"type": "circle", "r": 5},
    answer: 78.5, unit: "cm²",
    hint: "원의 넓이 = 반지름 × 반지름 × 원주율",
    steps: ["5 × 5 × 3.14"],
    explanation: "5 × 5 × 3.14 = 78.5cm²입니다."
  },
  {
    id: "62_CIRCLE_14", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 2,
    question: "반지름이 3cm인 원의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["반지름 3cm", "넓이는 몇 cm²?", "원주율 3.14"],
    figure: {"type": "circle", "r": 3},
    answer: 28.26, unit: "cm²",
    hint: "원의 넓이 = 반지름 × 반지름 × 원주율",
    steps: ["3 × 3 × 3.14"],
    explanation: "3 × 3 × 3.14 = 28.26cm²입니다."
  },
  {
    id: "62_CIRCLE_15", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 2,
    question: "반지름이 10cm인 원의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["반지름 10cm", "넓이는 몇 cm²?", "원주율 3.14"],
    figure: {"type": "circle", "r": 10},
    answer: 314, unit: "cm²",
    hint: "원의 넓이 = 반지름 × 반지름 × 원주율",
    steps: ["10 × 10 × 3.14"],
    explanation: "10 × 10 × 3.14 = 314cm²입니다."
  },
  {
    id: "62_CIRCLE_16", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 2,
    question: "반지름이 6cm인 원의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["반지름 6cm", "넓이는 몇 cm²?", "원주율 3.14"],
    figure: {"type": "circle", "r": 6},
    answer: 113.04, unit: "cm²",
    hint: "원의 넓이 = 반지름 × 반지름 × 원주율",
    steps: ["6 × 6 × 3.14"],
    explanation: "6 × 6 × 3.14 = 113.04cm²입니다."
  },
  {
    id: "62_CIRCLE_17", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 3,
    question: "지름이 8cm인 원의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["지름 8cm", "넓이는 몇 cm²?", "원주율 3.14"],
    figure: {"type": "circle", "d": 8},
    answer: 50.24, unit: "cm²",
    hint: "먼저 반지름을 구해요.",
    steps: ["반지름 = 8 ÷ 2", "넓이 = 반지름 × 반지름 × 3.14"],
    explanation: "4 × 4 × 3.14 = 50.24cm²입니다."
  },
  {
    id: "62_CIRCLE_18", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 3,
    question: "지름이 14cm인 원의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["지름 14cm", "넓이는 몇 cm²?", "원주율 3.14"],
    figure: {"type": "circle", "d": 14},
    answer: 153.86, unit: "cm²",
    hint: "먼저 반지름을 구해요.",
    steps: ["반지름 = 14 ÷ 2", "넓이 = 반지름 × 반지름 × 3.14"],
    explanation: "7 × 7 × 3.14 = 153.86cm²입니다."
  },
  {
    id: "62_CIRCLE_19", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 3,
    question: "반지름이 10cm인 반원의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["반지름 10cm인 반원", "넓이는 몇 cm²?", "원주율 3.14"],
    figure: {"type": "circle", "r": 10, "half": true},
    answer: 157, unit: "cm²",
    hint: "반원의 넓이는 원의 넓이의 절반이에요.",
    steps: ["10 × 10 × 3.14 ÷ 2"],
    explanation: "10 × 10 × 3.14 ÷ 2 = 157cm²입니다."
  },
  {
    id: "62_CIRCLE_20", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 3,
    question: "반지름이 4cm인 반원의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["반지름 4cm인 반원", "넓이는 몇 cm²?", "원주율 3.14"],
    figure: {"type": "circle", "r": 4, "half": true},
    answer: 25.12, unit: "cm²",
    hint: "반원의 넓이는 원의 넓이의 절반이에요.",
    steps: ["4 × 4 × 3.14 ÷ 2"],
    explanation: "4 × 4 × 3.14 ÷ 2 = 25.12cm²입니다."
  },
  {
    id: "62_CIRCLE_21", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 3,
    question: "지름이 50cm인 바퀴를 10바퀴 굴렸습니다. 바퀴가 굴러간 거리는 몇 cm일까요? (원주율: 3.14)",
    lines: ["지름 50cm 바퀴", "10바퀴 굴린 거리는?", "원주율 3.14"],
    figure: {"type": "circle", "d": 50},
    answer: 1570, unit: "cm",
    hint: "바퀴가 한 바퀴 굴러간 거리는 바퀴의 원주와 같아요.",
    steps: ["한 바퀴 = 50 × 3.14", "10바퀴 = (한 바퀴) × 10"],
    explanation: "50 × 3.14 × 10 = 1,570cm입니다."
  },
  {
    id: "62_CIRCLE_22", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 3,
    question: "지름이 60cm인 바퀴를 5바퀴 굴렸습니다. 바퀴가 굴러간 거리는 몇 cm일까요? (원주율: 3.14)",
    lines: ["지름 60cm 바퀴", "5바퀴 굴린 거리는?", "원주율 3.14"],
    figure: {"type": "circle", "d": 60},
    answer: 942, unit: "cm",
    hint: "바퀴가 한 바퀴 굴러간 거리는 바퀴의 원주와 같아요.",
    steps: ["한 바퀴 = 60 × 3.14", "5바퀴 = (한 바퀴) × 5"],
    explanation: "60 × 3.14 × 5 = 942cm입니다."
  },
  {
    id: "62_CIRCLE_23", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 3,
    question: "한 변이 10cm인 정사각형 안에 꼭 맞게 들어가는 가장 큰 원의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["한 변 10cm 정사각형 안", "가장 큰 원의 넓이는?", "원주율 3.14"],
    answer: 78.5, unit: "cm²",
    hint: "원의 지름이 정사각형의 한 변과 같아요.",
    steps: ["반지름 = 10 ÷ 2", "넓이 = 반지름 × 반지름 × 3.14"],
    explanation: "반지름 5cm이므로 5 × 5 × 3.14 = 78.5cm²입니다."
  },
  {
    id: "62_CIRCLE_24", pack: "62-circle", missionType: "quiz", category: UNIT_NAME("62-circle"), difficulty: 3,
    question: "한 변이 20cm인 정사각형 안에 꼭 맞게 들어가는 가장 큰 원의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["한 변 20cm 정사각형 안", "가장 큰 원의 넓이는?", "원주율 3.14"],
    answer: 314, unit: "cm²",
    hint: "원의 지름이 정사각형의 한 변과 같아요.",
    steps: ["반지름 = 20 ÷ 2", "넓이 = 반지름 × 반지름 × 3.14"],
    explanation: "반지름 10cm이므로 10 × 10 × 3.14 = 314cm²입니다."
  },
  {
    id: "62_SOLID_01", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "밑면이 2개인 입체도형은 무엇일까요?",
    lines: ["밑면이 2개인 입체도형은 무엇일까요?"],
    choices: ["원기둥", "원뿔", "구", "각기둥"],
    answer: 1, unit: "",
    hint: "원기둥·원뿔·구의 생김새를 떠올려 보세요.",
    steps: [],
    explanation: "원기둥은 서로 평행하고 합동인 원 모양의 밑면이 2개입니다."
  },
  {
    id: "62_SOLID_02", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "밑면이 1개이고 뾰족한 꼭짓점이 있는 입체도형은 무엇일까요?",
    lines: ["밑면이 1개이고 뾰족한 꼭짓점이 있는 입체도형은 무엇일까요?"],
    choices: ["원기둥", "원뿔", "구", "각기둥"],
    answer: 2, unit: "",
    hint: "원기둥·원뿔·구의 생김새를 떠올려 보세요.",
    steps: [],
    explanation: "원뿔은 밑면이 1개이고 원뿔의 꼭짓점이 있습니다."
  },
  {
    id: "62_SOLID_03", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "어느 방향에서 보아도 원 모양인 입체도형은 무엇일까요?",
    lines: ["어느 방향에서 보아도 원 모양인 입체도형은 무엇일까요?"],
    choices: ["원기둥", "원뿔", "구", "각기둥"],
    answer: 3, unit: "",
    hint: "원기둥·원뿔·구의 생김새를 떠올려 보세요.",
    steps: [],
    explanation: "구는 어느 방향에서 보아도 원 모양입니다."
  },
  {
    id: "62_SOLID_04", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "밑면도 모서리도 없는 입체도형은 무엇일까요?",
    lines: ["밑면도 모서리도 없는 입체도형은 무엇일까요?"],
    choices: ["원기둥", "원뿔", "구", "각기둥"],
    answer: 3, unit: "",
    hint: "원기둥·원뿔·구의 생김새를 떠올려 보세요.",
    steps: [],
    explanation: "구에는 밑면, 옆면, 모서리, 꼭짓점이 없습니다."
  },
  {
    id: "62_SOLID_05", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "옆면을 펼치면 직사각형이 되는 입체도형은 무엇일까요?",
    lines: ["옆면을 펼치면 직사각형이 되는 입체도형은 무엇일까요?"],
    choices: ["원기둥", "원뿔", "구", "각기둥"],
    answer: 1, unit: "",
    hint: "원기둥·원뿔·구의 생김새를 떠올려 보세요.",
    steps: [],
    explanation: "원기둥의 전개도에서 옆면은 직사각형입니다."
  },
  {
    id: "62_SOLID_06", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "원기둥의 밑면은 몇 개일까요?",
    lines: ["원기둥의 밑면은 몇 개일까요?"],
    answer: 2, unit: "개",
    hint: "그림을 떠올리며 세어 보세요.",
    steps: [],
    explanation: "원기둥의 밑면은 2개입니다."
  },
  {
    id: "62_SOLID_07", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "원뿔의 밑면은 몇 개일까요?",
    lines: ["원뿔의 밑면은 몇 개일까요?"],
    answer: 1, unit: "개",
    hint: "그림을 떠올리며 세어 보세요.",
    steps: [],
    explanation: "원뿔의 밑면은 1개입니다."
  },
  {
    id: "62_SOLID_08", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "원뿔의 꼭짓점은 몇 개일까요?",
    lines: ["원뿔의 꼭짓점은 몇 개일까요?"],
    answer: 1, unit: "개",
    hint: "그림을 떠올리며 세어 보세요.",
    steps: [],
    explanation: "원뿔의 꼭짓점은 1개입니다."
  },
  {
    id: "62_SOLID_09", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 2,
    question: "원뿔의 꼭짓점과 밑면인 원의 둘레의 한 점을 이은 선분을 무엇이라고 할까요?",
    lines: ["꼭짓점과 밑면 둘레의 한 점을", "이은 선분의 이름은?"],
    choices: ["높이", "모선", "반지름", "지름"],
    answer: 2, unit: "",
    hint: "원뿔의 높이와는 달라요. 높이는 밑면에 수직인 선분이에요.",
    steps: [],
    explanation: "그 선분을 모선이라고 합니다."
  },
  {
    id: "62_SOLID_10", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 2,
    question: "구에서 가장 안쪽에 있는 점을 무엇이라고 할까요?",
    lines: ["구의 가장 안쪽에 있는 점은?"],
    choices: ["구의 중심", "꼭짓점", "모선", "밑면"],
    answer: 1, unit: "",
    hint: "원에서도 같은 이름을 써요.",
    steps: [],
    explanation: "구에서 가장 안쪽에 있는 점을 구의 중심이라고 합니다."
  },
  {
    id: "62_SOLID_11", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "지름이 12cm인 구의 반지름은 몇 cm일까요?",
    lines: ["구의 지름 12cm", "반지름은 몇 cm?"],
    answer: 6, unit: "cm",
    hint: "반지름은 지름의 절반이에요.",
    steps: ["12 ÷ 2"],
    explanation: "12 ÷ 2 = 6cm입니다."
  },
  {
    id: "62_SOLID_12", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "지름이 9cm인 구의 반지름은 몇 cm일까요?",
    lines: ["구의 지름 9cm", "반지름은 몇 cm?"],
    answer: 4.5, unit: "cm",
    hint: "반지름은 지름의 절반이에요.",
    steps: ["9 ÷ 2"],
    explanation: "9 ÷ 2 = 4.5cm입니다."
  },
  {
    id: "62_SOLID_13", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 1,
    question: "지름이 20cm인 구의 반지름은 몇 cm일까요?",
    lines: ["구의 지름 20cm", "반지름은 몇 cm?"],
    answer: 10, unit: "cm",
    hint: "반지름은 지름의 절반이에요.",
    steps: ["20 ÷ 2"],
    explanation: "20 ÷ 2 = 10cm입니다."
  },
  {
    id: "62_SOLID_14", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 2,
    question: "밑면의 반지름이 5cm, 높이가 10cm인 원기둥의 전개도에서 옆면의 가로 길이는 몇 cm일까요? (원주율: 3.14)",
    lines: ["원기둥: 반지름 5cm, 높이 10cm", "전개도 옆면의 가로는?", "원주율 3.14"],
    figure: {"type": "cylnet", "r": 5, "h": 10},
    answer: 31.4, unit: "cm",
    hint: "옆면의 가로는 밑면의 둘레(원주)와 같아요.",
    steps: ["5 × 2 × 3.14"],
    explanation: "10 × 3.14 = 31.4cm입니다."
  },
  {
    id: "62_SOLID_15", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 2,
    question: "밑면의 반지름이 3cm, 높이가 8cm인 원기둥의 전개도에서 옆면의 가로 길이는 몇 cm일까요? (원주율: 3.14)",
    lines: ["원기둥: 반지름 3cm, 높이 8cm", "전개도 옆면의 가로는?", "원주율 3.14"],
    figure: {"type": "cylnet", "r": 3, "h": 8},
    answer: 18.84, unit: "cm",
    hint: "옆면의 가로는 밑면의 둘레(원주)와 같아요.",
    steps: ["3 × 2 × 3.14"],
    explanation: "6 × 3.14 = 18.84cm입니다."
  },
  {
    id: "62_SOLID_16", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 2,
    question: "밑면의 반지름이 4cm, 높이가 6cm인 원기둥의 전개도에서 옆면의 가로 길이는 몇 cm일까요? (원주율: 3.14)",
    lines: ["원기둥: 반지름 4cm, 높이 6cm", "전개도 옆면의 가로는?", "원주율 3.14"],
    figure: {"type": "cylnet", "r": 4, "h": 6},
    answer: 25.12, unit: "cm",
    hint: "옆면의 가로는 밑면의 둘레(원주)와 같아요.",
    steps: ["4 × 2 × 3.14"],
    explanation: "8 × 3.14 = 25.12cm입니다."
  },
  {
    id: "62_SOLID_17", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 2,
    question: "밑면의 반지름이 10cm, 높이가 12cm인 원기둥의 전개도에서 옆면의 가로 길이는 몇 cm일까요? (원주율: 3.14)",
    lines: ["원기둥: 반지름 10cm, 높이 12cm", "전개도 옆면의 가로는?", "원주율 3.14"],
    figure: {"type": "cylnet", "r": 10, "h": 12},
    answer: 62.8, unit: "cm",
    hint: "옆면의 가로는 밑면의 둘레(원주)와 같아요.",
    steps: ["10 × 2 × 3.14"],
    explanation: "20 × 3.14 = 62.8cm입니다."
  },
  {
    id: "62_SOLID_18", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 2,
    question: "밑면의 반지름이 5cm, 높이가 10cm인 원기둥의 전개도에서 옆면의 세로 길이는 몇 cm일까요?",
    lines: ["원기둥: 반지름 5cm, 높이 10cm", "전개도 옆면의 세로는?"],
    figure: {"type": "cylnet", "r": 5, "h": 10},
    answer: 10, unit: "cm",
    hint: "옆면의 세로는 원기둥의 높이와 같아요.",
    steps: [],
    explanation: "옆면의 세로는 원기둥의 높이와 같으므로 10cm입니다."
  },
  {
    id: "62_SOLID_19", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 2,
    question: "밑면의 반지름이 3cm, 높이가 8cm인 원기둥의 전개도에서 옆면의 세로 길이는 몇 cm일까요?",
    lines: ["원기둥: 반지름 3cm, 높이 8cm", "전개도 옆면의 세로는?"],
    figure: {"type": "cylnet", "r": 3, "h": 8},
    answer: 8, unit: "cm",
    hint: "옆면의 세로는 원기둥의 높이와 같아요.",
    steps: [],
    explanation: "옆면의 세로는 원기둥의 높이와 같으므로 8cm입니다."
  },
  {
    id: "62_SOLID_20", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 3,
    question: "밑면의 반지름이 5cm, 높이가 10cm인 원기둥의 전개도에서 옆면의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["원기둥: 반지름 5cm, 높이 10cm", "전개도 옆면의 넓이는?", "원주율 3.14"],
    figure: {"type": "cylnet", "r": 5, "h": 10},
    answer: 314, unit: "cm²",
    hint: "옆면은 직사각형이에요. 가로는 밑면의 둘레, 세로는 높이예요.",
    steps: ["가로 = 반지름 × 2 × 3.14", "넓이 = 가로 × 높이"],
    explanation: "가로 31.4cm × 세로 10cm = 314cm²입니다."
  },
  {
    id: "62_SOLID_21", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 3,
    question: "밑면의 반지름이 2cm, 높이가 7cm인 원기둥의 전개도에서 옆면의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["원기둥: 반지름 2cm, 높이 7cm", "전개도 옆면의 넓이는?", "원주율 3.14"],
    figure: {"type": "cylnet", "r": 2, "h": 7},
    answer: 87.92, unit: "cm²",
    hint: "옆면은 직사각형이에요. 가로는 밑면의 둘레, 세로는 높이예요.",
    steps: ["가로 = 반지름 × 2 × 3.14", "넓이 = 가로 × 높이"],
    explanation: "가로 12.56cm × 세로 7cm = 87.92cm²입니다."
  },
  {
    id: "62_SOLID_22", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 3,
    question: "밑면의 반지름이 10cm, 높이가 5cm인 원기둥의 전개도에서 옆면의 넓이는 몇 cm²일까요? (원주율: 3.14)",
    lines: ["원기둥: 반지름 10cm, 높이 5cm", "전개도 옆면의 넓이는?", "원주율 3.14"],
    figure: {"type": "cylnet", "r": 10, "h": 5},
    answer: 314, unit: "cm²",
    hint: "옆면은 직사각형이에요. 가로는 밑면의 둘레, 세로는 높이예요.",
    steps: ["가로 = 반지름 × 2 × 3.14", "넓이 = 가로 × 높이"],
    explanation: "가로 62.8cm × 세로 5cm = 314cm²입니다."
  },
  {
    id: "62_SOLID_23", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 3,
    question: "원기둥의 전개도에서 옆면의 가로가 31.4cm, 세로가 8cm입니다. 밑면의 반지름은 몇 cm일까요? (원주율: 3.14)",
    lines: ["옆면 가로 31.4cm, 세로 8cm", "밑면의 반지름은?", "원주율 3.14"],
    answer: 5, unit: "cm",
    hint: "옆면의 가로 = 밑면의 원주 = 반지름 × 2 × 3.14",
    steps: ["31.4 ÷ 3.14 = (지름)", "반지름 = 지름 ÷ 2"],
    explanation: "31.4 ÷ 3.14 = 10(지름)이므로 반지름은 5cm입니다."
  },
  {
    id: "62_SOLID_24", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 3,
    question: "원기둥의 전개도에서 옆면의 가로가 37.68cm, 세로가 10cm입니다. 밑면의 반지름은 몇 cm일까요? (원주율: 3.14)",
    lines: ["옆면 가로 37.68cm, 세로 10cm", "밑면의 반지름은?", "원주율 3.14"],
    answer: 6, unit: "cm",
    hint: "옆면의 가로 = 밑면의 원주 = 반지름 × 2 × 3.14",
    steps: ["37.68 ÷ 3.14 = (지름)", "반지름 = 지름 ÷ 2"],
    explanation: "37.68 ÷ 3.14 = 12(지름)이므로 반지름은 6cm입니다."
  },
  {
    id: "62_SOLID_25", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 3,
    question: "반지름이 6cm인 구를 꼭 맞게 넣을 수 있는 가장 작은 정육면체 상자의 한 모서리는 몇 cm일까요?",
    lines: ["반지름 6cm인 구", "꼭 맞는 정육면체 상자의", "한 모서리는?"],
    answer: 12, unit: "cm",
    hint: "상자의 한 모서리가 구의 지름과 같아야 해요.",
    steps: ["6 × 2"],
    explanation: "구의 지름이 12cm이므로 한 모서리는 12cm입니다."
  },
  {
    id: "62_SOLID_26", pack: "62-solid", missionType: "quiz", category: UNIT_NAME("62-solid"), difficulty: 3,
    question: "반지름이 4cm인 구를 꼭 맞게 넣을 수 있는 가장 작은 정육면체 상자의 한 모서리는 몇 cm일까요?",
    lines: ["반지름 4cm인 구", "꼭 맞는 정육면체 상자의", "한 모서리는?"],
    answer: 8, unit: "cm",
    hint: "상자의 한 모서리가 구의 지름과 같아야 해요.",
    steps: ["4 × 2"],
    explanation: "구의 지름이 8cm이므로 한 모서리는 8cm입니다."
  }
);
