/* =============================================================================
   머니다람쥐 크리에이터 허브 v3 (/hub/) — 데이터 파일
   크림·옐로우 하이브리드 최종본
   -----------------------------------------------------------------------------
   · 문구 · 가격 · 링크처럼 자주 바꾸는 값은 전부 이 파일에서 고칩니다. (HTML 수정 불필요)
   · 저장하면 브라우저 새로고침만 하면 반영됩니다.
   · 문체: 후킹 카피는 짧게 · 카드 설명은 1줄 / 과장·느낌표 반복·설명문 덩어리 금지
   · 쓰지 않는 문구: 상품 판매를 유도하는 상투 문구는 넣지 않습니다.
   · 확인되지 않은 숫자·후기·개인 식별 정보는 넣지 않습니다.
   · 후기(reviews)는 실제 후기만 넣습니다. 지어낸 이름·별점 금지.
   · 리틀리 4,900원 '만년형 카드테크 관리 템플릿'은 허브 990원 시트와 내용이 겹치므로
     연결하지 않습니다. 리틀리 링크(site.links.littly)는 19,000원 '2027 머니볼 엑셀 가계부'만.
   · 무료 웹툴 ISA 링크는 /isa/ 로 통일합니다. (/tax/ 로 되돌리지 않습니다)
   ============================================================================= */

window.HUB_DATA = {

  /* ── 사이트 공통 링크 · 연락처 ─────────────────────────────────────────── */
  site: {
    brand: "머니볼그라운드",
    owner: "이수연",
    email: "sooyeonly@naver.com",
    links: {
      b2bHome:   "https://moneydaramg.github.io/",              // 기업·기관 공식 홈 (출강 의뢰)
      youtube:   "https://www.youtube.com/@%EB%A8%B8%EB%8B%88%EB%8B%A4%EB%9E%8C%EC%A5%90",
      instagram: "https://www.instagram.com/money_daramg/",
      blog:      "https://blog.naver.com/money_daramg",
      brunch:    "https://brunch.co.kr/@moneydaramg",
      littly:    "https://litt.ly/money_daramg",               // 19,000원 '2027 머니볼 엑셀 가계부' 판매처
      kakaoChat: "https://pf.kakao.com/_cHnDX/chat",           // 카카오톡 채널 1:1 문의
      special:   "https://moneydaramg.github.io/special/",     // 무료 웹툴 ① 선납이연·특판
      cardtech:  "https://moneydaramg.github.io/cardtech/",    // 무료 웹툴 ② 카드테크 매니저
      nps:       "https://moneydaramg.github.io/nps/",         // 무료 웹툴 ③ 국민연금 뭐 샀어?
      isa:       "https://moneydaramg.github.io/isa/"          // 무료 웹툴 ④ ISA·연금저축·IRP 증권사 비교 (/isa/ 통일)
    }
  },

  /* ── 결제 ──────────────────────────────────────────────────────────────
     결제툴 = 래피드(Latpeed). 수수료 4.95%.
     · 990원 1건당 수수료 약 49원 → 실수령 약 941원 (부가세·정산 방식에 따라 다를 수 있음. 실제 정산표로 확인)
     · 100건 판매 시 99,000원 / 수수료 약 4,901원 / 실수령 약 94,099원
     · 래피드 링크를 넣을 곳 3개: report.cardtech.buyUrl · report.nps.buyUrl · recommend.buyUrl
   */
  checkout: {
    provider: "래피드(Latpeed)",
    feeRate: 4.95
  },

  // 잠금 해제 코드 — 지금은 시연용 고정 코드. 실서비스 전에는 결제 후 발급되는 코드로 교체합니다.
  unlockCode: "MD2027",

  /* ── 홈 1 · 히어로 ──────────────────────────────────────────────────── */
  hero: {
    chip: "머니다람쥐 · @money_daramg",
    proofHtml: "이미 <b>2,000명+</b>이 머니다람쥐와 월급관리를 시작했어요",
    primaryCta:   { label: "990원 상품 보기 →", href: "#shop" },
    secondaryCta: { label: "무료 웹툴 먼저 보기", href: "tools.html" }
  },

  /* ── 홈 1 · 폰 진열대 3대 (실제 앱 캡처) ─────────────────────────────────
     img: assets/ 실제 캡처 · pos: object-position (잘림 위치 조정)
     badgeStyle: "solid"(기본·검정 배지) | "open"(흰 배지 + 검정 테두리)
  */
  shelf: [
    {
      id: "cardtech", tone: "yellow", badge: "🔥 BEST", badgeStyle: "solid",
      title: "카드테크 1년 관리 시트",
      desc: "혜택, 까먹으면 0원",
      price: "990원",
      cta: "990원으로 받기 →", href: "report.html#cardtech",
      img: "assets/cardtech-sheet-card.png", alt: "카드테크 1년 관리 시트 실제 화면", pos: "0% 0%"
    },
    {
      id: "nps", tone: "mint", badge: "OPEN · 990원", badgeStyle: "open",
      title: "국민연금 심화 정리본",
      desc: "공시 2시간, 한 장으로 1분",
      price: "990원",
      cta: "리포트 보기 →", href: "report.html#nps",
      img: "assets/nps-chart-mobile.png", alt: "국민연금 뭐 샀어? 월별 수익률 그래프 화면", pos: "50% 0%"
    },
    {
      id: "tools", tone: "peach", badge: "FREE", badgeStyle: "open",
      title: "무료 웹툴 6종",
      desc: "절세 계좌, 1위부터 확인",
      price: "무료",
      cta: "바로 써보기 →", href: "tools.html",
      img: "assets/isa-ranking-mobile.png", alt: "ISA·연금저축·IRP 보유금액별 1위 순위표 화면", pos: "50% 16%"
    }
  ],

  /* ── 홈 2 · 공감 한 줄 ──────────────────────────────────────────────── */
  emotion: {
    titleHtml: '월급날엔 <span class="grad">부자</span>,<br>말일엔 <span class="grad">거지</span>였다면',
    sub: "지금부터, 새는 돈부터 막아요"
  },

  /* ── 홈 3 · 실제 후기 + 실적·방송 마퀴 ──────────────────────────────────
     · reviews 는 실제 후기만 넣습니다. 지어낸 이름·별점 금지. (참고 HTML의 실제 후기 5개)
     · cards 는 실적·방송 카드입니다. 숫자에는 출처를 붙입니다.
     · rows: 어느 행에 무엇을 놓을지. 비워 두면 reviews → cards 순서로 자동 배분합니다.
  */
  proof: {
    title: "이미 많은 분들이 머니다람쥐와 함께하고 있어요",
    reviews: [
      {
        id: "스OO",
        stars: 5,
        qHtml: "돈이 줄줄 새는 제게 <b>어디부터 수습을 하면 좋을지</b> 생각해보게 해주는 강의였어요. 지금부터 알아둬야 나중에도 뭔가 할 수 있겠구나..하는 생각이 많이 들었어요.",
        meta: "스OO · 2024.07.17"
      },
      {
        id: "오OO",
        stars: 5,
        qHtml: "<b>저의 소비 패턴에 대해 다시 한 번 생각해보게 되는 시간이었어요!</b> 알고 있지만 실천이 어려운 부분은 다시 리마인드하고 몰랐던 꿀팁까지 쏙쏙 알려주셔서 너무 좋았습니다.",
        meta: "오OO · 2024.07.16"
      },
      {
        id: "리O",
        stars: 5,
        qHtml: "고정비와 변동비, 그리고 세세하게 나누어서 생각해보니 <b>어떤 곳에 많은 지출이 있고, 줄이고 싶은 지 알 수 있게 되었습니다.</b>",
        meta: "리O · 2024.07.17"
      },
      {
        id: "섬OO",
        stars: 5,
        qHtml: "제가 어디서 돈을 아껴야할지가 <b>한 눈에 보여서</b> 좋았습니다. 수업 때 배운 내용으로 이번 하반기에는 좀 더 절약하는 삶을 살 수 있도록 노력해야 겠어요.",
        meta: "섬OO · 2024.07.20"
      },
      {
        id: "숨O",
        stars: 5,
        qHtml: "<b>자신의 상황과 성향에 맞게</b> 할 수 있다고 말씀해주시고 알려주셔서 좋았습니다. 보다 더 긴 시간 저만의 습관을 만들어 나갈 수 있을 것 같아요!",
        meta: "숨O · 2024.07.19"
      }
    ],
    cards: [
      { ava: "4.7", title: "강의 만족도 4.7/5.0", meta: "기관 설문 응답 기준", text: "숫자로 검증된 설명" },
      { ava: "SBS", title: "SBS 〈생방송투데이〉", meta: "방송 출연", text: "방송이 먼저 찾은 재테크 설명" },
      { ava: "2천", title: "누적 수강생 2,000명+", meta: "2030 사회초년생부터 신혼부부까지", text: "월급관리, 혼자 헤매지 마세요" },
      { ava: "120", title: "120명 앞 강연", meta: "대규모 강연", text: "많은 사람 앞에서도 통하는 쉬운 설명" },
      { ava: "MBC", title: "MBC 〈오늘N〉", meta: "방송 4사+ 출연", text: "신문 인터뷰까지 이어진 이력" },
      { ava: "100", title: "출강 100회+", meta: "대학 · 지역 · 청년기관", text: "현장에서 검증한 정리법 그대로" },
      { ava: "와", title: "와디즈 펀딩", meta: "예비 · 신혼부부 돈관리 시스템", text: "펀딩으로 먼저 검증된 시스템" },
      { ava: "@", title: "@money_daramg", meta: "인스타그램 · 유튜브", text: "매일의 월급관리 콘텐츠" }
    ],
    // 행 구성 (참고 HTML과 같은 순서): A행 = 후기 1~3 + 실적 카드 / B행 = 후기 4~5 + 실적 카드
    rows: {
      a: ["review:0", "review:1", "review:2", "card:0", "card:1", "card:2", "card:3", "card:4", "card:5"],
      b: ["review:3", "review:4", "card:6", "card:7"]
    },
    note: "* [워크샵] 나만의 재테크머니볼 만들기 · 2시간 강의 후기",
    cta: { label: "2027년, 돈 모으기 시작하기 →", href: "#shop" }
  },

  /* ── 홈 4 · 책 3권 티저 ──────────────────────────────────────────────── */
  books: {
    title: "따라 하는 월급관리 레시피",
    more: { label: "더보기 +", href: "#check" },
    items: [
      { tone: "dark",   about: "TOOLS", title: "무료 웹툴",   desc: "회원가입 없이, 계산부터",  go: "써보기 →",   href: "tools.html" },
      { tone: "yellow", about: "MONEY", title: "990원 정리본", desc: "검색 2시간을 1분으로",    go: "보러 가기 →", href: "report.html" },
      { tone: "mint",   about: "COLLAB", title: "협업 이력",  desc: "브랜드가 먼저 찾아왔어요", go: "확인하기 →", href: "collab.html" }
    ]
  },

  /* ── 홈 5 · 3초 자가체크 ─────────────────────────────────────────────── */
  check: {
    titleHtml: '하나라도 해당되면,<br><span class="grad">이미 손해 보고 있어요</span>',
    items: [
      { text: "카드 혜택, 뭔지도 모르고 쓴다", small: "연회비만 내고 혜택은 놓치는 중" },
      { text: "ISA·연금, 이름만 들어봤다", small: "절세 계좌가 비어 있으면 세금으로 나갑니다" },
      { text: "월급날만 부자, 말일은 거지", small: "돈이 새는 구멍을 모르면 반복됩니다" }
    ],
    messages: [
      "체크해 보세요. <b>3초</b>면 됩니다.",
      "<b>1개</b> 해당. 무료 웹툴부터 써보세요.",
      "<b>2개</b> 해당. 990원 정리본이 딱이에요.",
      "<b>3개 전부</b> 해당. 오늘부터 막아야 해요."
    ]
  },

  /* ── 홈 6 · 무료 웹툴 (홈 요약 카드) ──────────────────────────────────── */
  toolsHead: {
    titleHtml: '일단 공짜로<br>계산부터 해보세요',
    sub: "숫자를 눈으로 보면 결정이 쉬워집니다."
  },

  toolsNext: {
    kicker: "NEXT",
    title: "계산 다음은 정리예요",
    desc: "990원 정리본으로 이어서 보실 수 있습니다.",
    cta: { label: "990원 정리본 보기 →", href: "report.html" }
  },

  /* ── 무료 웹툴 6종 (홈 요약 카드 · tools.html 상세 카드 공용) ─────────────
     status: "live" = 바로 열림 / "soon" = 공개 준비 중 / "app" = 피클 앱 미니앱 전용
     링크는 site.links 의 key 를 linkKey 에 적습니다. (special · cardtech · nps · isa)
  */
  tools: [
    {
      id: "special", num: "01", icon: "🧮", category: "저축·예적금",
      name: "머니볼 선납이연 계산기 · 오늘의 특판",
      nameShort: "선납이연 계산기 · 오늘의 특판",
      summary: "선납이연 이자와 오늘 특판을 찾습니다.",
      points: [
        "선납이연 1-11·6-1-5 구조와 이자 계산",
        "오늘 가입 가능한 특판 적금 찾기",
        "특판 목록은 매일 자정에 갱신"
      ],
      meta: "moneydaramg.github.io/special/ · 무료 · 로그인 없음",
      linkKey: "special",
      status: "live"
    },
    {
      id: "cardtech", num: "02", icon: "💳", category: "카드",
      name: "머니볼 카드테크 매니저",
      nameShort: "카드테크 매니저",
      summary: "이번 달 캐시백과 해지 가능일을 계산합니다.",
      points: [
        "2026년 12월 10개 카드사 캐시백 비교",
        "최근 1년 발급·해지 카드사는 빼고 계산",
        "캐시백 지급 달 + 12개월 해지일 계산"
      ],
      meta: "moneydaramg.github.io/cardtech/ · 2026년 12월 13일 확인분",
      linkKey: "cardtech",
      status: "live"
    },
    {
      id: "nps", num: "03", icon: "📈", category: "국민연금",
      name: "국민연금 뭐 샀어?",
      nameShort: "국민연금 뭐 샀어?",
      summary: "월별 수익률과 보유 종목을 한 화면에.",
      points: [
        "기금 적립금 · 월별 수익률 그래프",
        "국내 TOP 10 · 미국 13F 해외 TOP 10",
        "DART 5%·10% 지분 변동 타임라인"
      ],
      meta: "기준 2026-12-25 · 기금운용본부 · SEC 13F · DART",
      linkKey: "nps",
      status: "soon", statusLabel: "공개 준비 중"
    },
    {
      id: "isa", num: "04", icon: "🏦", category: "절세계좌",
      name: "ISA · 연금저축 · IRP 증권사 비교",
      nameShort: "ISA·연금·IRP 증권사 비교",
      summary: "보유금액별 1위와 이벤트 금액을 비교합니다.",
      points: [
        "신규 개설 · 상품권 갈아타기 · 수수료형 순위",
        "계좌 개설 이벤트 금액 · 수수료 우대 비교",
        "타사이전 4단계 안내"
      ],
      meta: "2026-12-25 확인 · 증권사 공시 · 이벤트 기준",
      linkKey: "isa",
      status: "soon", statusLabel: "공개 준비 중"
    },
    {
      id: "haeji", num: "05", icon: "✂️", category: "피클 앱 전용",
      name: "해지·갈아타기 매니저",
      nameShort: "해지·갈아타기 매니저",
      summary: "알뜰폰·인터넷TV·구독의 해지 시점을 계산합니다.",
      points: [
        "약정·구독 제한일 자동 계산",
        "상태별 배지 · 남은 일수 표시",
        "캘린더(.ics) 한 번에 등록"
      ],
      meta: "피클 앱 미니앱 전용 · 스토어 공개 2026.12.24",
      linkKey: null,
      status: "app", statusLabel: "피클 앱 전용"
    },
    {
      id: "support", num: "06", icon: "🌱", category: "피클 앱 전용",
      name: "주수별 지원금 · 할 일",
      nameShort: "주수별 지원금",
      summary: "임신 주수별 지원금과 할 일을 한눈에.",
      points: [
        "주수별 지원금 6종 체크",
        "주차별 할 일과 12구간 타임라인",
        "병원 가기 전 질문 메모"
      ],
      meta: "피클 앱 미니앱 전용 · 스토어 공개 2026.12.24",
      linkKey: null,
      status: "app", statusLabel: "피클 앱 전용"
    }
  ],

  /* ── 홈 7 · 990원 상품 3장 ─────────────────────────────────────────────
     buy: data-buy 값 (cardtech · nps → report.<id>.buyUrl / recommend → recommend.buyUrl)
     best: true = 가운데 강조 카드
  */
  shop: {
    titleHtml: '정보는 공짜예요.<br><span class="grad">시간 아끼는 정리</span>만 990원.',
    sub: "커피 한 잔도 안 되는 가격. 대신 검색 2시간을 돌려드립니다.",
    items: [
      {
        id: "nps", flag: "호기심 1위", flagSoft: true,
        title: "국민연금 심화 정리본",
        desc: "종목 이름은 무료로 다 열었어요. 유료는 딱 3가지.",
        points: ["전분기 대비 비중 변화 한 장", "내 예산별 ETF·소수점 대체표", "분기·월별 요약본 1장"],
        was: "리서치 2시간", price: "990", unit: "원", per: "공시 PDF 안 열어도 됩니다",
        cta: "국민연금 리포트 보기 →", buy: "nps"
      },
      {
        id: "cardtech", flag: "🔥 제일 먼저 오픈해요", flagSoft: false, best: true,
        title: "카드테크 1년 관리 시트",
        desc: "혜택은 아는 게 아니라, 챙기는 사람이 가져갑니다.",
        points: ["카드별 혜택·실적 1년 관리", "까먹기 쉬운 갱신·만료 체크", "복붙해서 바로 쓰는 시트"],
        was: "놓친 혜택 수만 원", price: "990", unit: "원", per: "한 번만 챙겨도 본전 이상",
        cta: "카드테크 시트 보기 →", buy: "cardtech"
      },
      {
        id: "recommend", flag: "NEW", flagSoft: true,
        title: "2027 AI 1년 지출 결산 시스템",
        desc: "엑셀에 매일 쓰는 가계부는 이제 그만.",
        points: ["22시트 엑셀 가계부", "AI 복붙 프롬프트 5종", "월 1회 결산 대시보드"],
        was: "매일 쓰는 숙제", price: "19,000", unit: "원", per: "22시트 엑셀 + 프롬프트 5종",
        cta: "래피드에서 받기 →", buy: "recommend"
      }
    ]
  },

  /* ── 추천 상품 (19,000원) — 래피드 링크 자리 ─────────────────────────── */
  recommend: {
    title: "2027 AI 1년 지출 결산 시스템",
    line: "22시트 엑셀 + AI 복붙 프롬프트 5종",
    price: "19,000", priceUnit: "원",
    cta: "래피드에서 받기 →",
    buyUrl: ""
  },

  /* ── 홈 8 · VS 비교 ─────────────────────────────────────────────────── */
  vs: {
    titleHtml: "직접 하면 2시간,<br>정리본은 1분",
    mid: "VS",
    left: {
      title: "혼자 검색하면",
      items: [
        "공시·블로그·유튜브를 오가며 2시간",
        "뭐가 최신인지, 뭐가 광고인지 헷갈림",
        "정리하다 지쳐서 결국 미룸",
        "다음 분기에 또 처음부터"
      ]
    },
    right: {
      title: "머니다람쥐 정리본",
      items: [
        "바뀐 것만 한 장으로 1분",
        "2030 예산에 맞는 대체표까지",
        "복붙 시트라 바로 실행",
        "990원, 커피 한 잔보다 싸게"
      ]
    }
  },

  /* ── 홈 9 · 협업 이력 · 프로필 · FAQ ──────────────────────────────────── */
  collabHome: {
    titleHtml: "브랜드도 먼저<br>찾아왔어요",
    chips: [
      { name: "스위치원", sub: "숏폼 협업 · 금투자 · 환테크" },
      { name: "와디즈", sub: "돈관리 시스템 펀딩 326%" },
      { name: "카카오멤버십", sub: "숏폼 콘텐츠" },
      { name: "미리캔버스", sub: "디자인허브 기여" },
      { name: "SBS 〈생방송투데이〉", sub: "방송 출연" },
      { name: "MBC 〈오늘N〉", sub: "방송 출연" },
      { name: "공공·청년기관", sub: "출강 100회+" }
    ],
    profile: {
      name: "머니다람쥐 이수연",
      desc: "2030 사회초년생의 월급관리부터 내집마련까지. 방송과 강연, 그리고 매일의 콘텐츠로 돈 공부를 쉽게 풀어냅니다.",
      tags: ["누적 수강생 2,000명+", "출강 100회+", "강의 만족도 4.7/5.0", "@money_daramg"]
    },
    faq: [
      { q: "990원, 진짜 그게 다예요?", a: "네. 정리본 한 건 990원입니다. 비싼 강의로 끌어들이는 미끼 상품이 아니라, 시간 아끼는 정리 자체를 파는 구조예요." },
      { q: "무료 웹툴만 써도 되나요?", a: "물론이죠. 계산기와 종목 공개는 무료입니다. 정리본은 검색 시간을 아끼고 싶은 분만 사시면 됩니다." },
      { q: "결제는 어떻게 하나요?", a: "래피드(Latpeed)로 연결됩니다. 상품 등록 전에는 카카오 채널로 먼저 알려드려요." },
      { q: "자료는 어떻게 받아요?", a: "카드테크 시트는 엑셀 파일(.xlsx)로, 국민연금 리포트는 이 페이지에서 해제 코드를 입력해 열립니다." },
      { q: "가입 보상은 어떻게 받나요?", a: "2027 월급관리 체크리스트를 준비 중이에요. 공개되면 카카오 채널로 가장 먼저 보내드립니다." },
      { q: "기업·기관 출강 문의는요?", a: "출강은 공식 홈페이지에서 받습니다. 아래 링크로 이동해 주세요." }
    ]
  },

  /* ── 가입 보상 (freebie) ────────────────────────────────────────────────
     · 지금은 '2027 월급관리 체크리스트 (준비 중)' · 버튼은 카카오 채널로 연결됩니다. (url 을 채우면 바로 교체)
     · url 에 PDF 링크를 넣으면 버튼이 바로 PDF 다운로드로 바뀝니다. (제목·설명·목록도 이 객체만 수정)
     · 다른 무료 특강 자료(12/29)는 외부 배포 확정 전이라 넣지 않습니다.
  */
  freebie: {
    kicker: "🎁 가입 보상 · 무료",
    title: "2027 월급관리 체크리스트 (준비 중)",
    desc: "2027년 월급관리 순서를 한 장으로. 공개되면 카카오 채널로 가장 먼저 보내드려요.",
    cta: "카카오 채널로 알림 받기 →",
    url: "",                       // ← PDF 파일 링크(드라이브 · 노션 · 래피드 무료 상품 등)를 넣으면 버튼이 바로 연결됩니다.
    previewTitle: "체크리스트에 담길 것",
    points: ["월급날 돈 새는 곳 점검", "카드 혜택·구독 점검", "ISA·연금 점검", "연말정산 준비"],
    scoreHtml: "준비 중 · 공개되면 카카오 채널에서 가장 먼저",
    tiny: "공개 전이라 지금은 알림만 받아요.",
    finalGift: "🎁 가입 보상 2027 월급관리 체크리스트, 준비 중"
  },

  /* ── 홈 11 · 최종 CTA ───────────────────────────────────────────────── */
  finalCta: {
    titleHtml: "오늘도 검색만 하다<br>미루실 건가요?",
    primary: { label: "무료 웹툴부터 시작하기 →", href: "tools.html" },
    links: [
      { label: "💬 1:1 상담받기", linkKey: "kakaoChat" },
      { label: "🤝 990원 정리본 보기", href: "report.html" },
      { label: "🎤 기업·기관 출강 문의", linkKey: "b2bHome" }
    ]
  },

  /* ── 협업 이력 (최신순) ────────────────────────────────────────────────
     · 기업·브랜드명은 실명으로 적습니다.
     · 공공기관 · 지자체 · 도서관 · 학교는 이름 대신 유형만 표기하고, 지역은 도·광역시 단위까지만 씁니다. (publicWork)
  */
  collab: [
    {
      id: "switchwon",
      date: "2026.12",
      tag: "브랜드 쇼츠",
      name: "스위치원",
      nameSub: "핀볼",
      desc: "금 투자·환테크 유튜브 쇼츠 2편 제작·업로드. 2차 라이선스 3개월 계약.",
      links: [
        { label: "1편 금 투자 총정리 ↗", url: "https://www.youtube.com/shorts/Z1tCBqbvn7Y" },
        { label: "2편 환전수수료 0원 ↗", url: "https://www.youtube.com/shorts/ERlCmep86Rs" }
      ]
    },
    {
      id: "miricanvas",
      date: "2026.12~",
      tag: "디자인 기여",
      name: "미리캔버스 디자인허브",
      nameSub: "",
      desc: "디자인허브 기여자(sweetdaramg). 투명 PNG·SVG 요소를 제작·업로드 중입니다.",
      links: []
    },
    {
      id: "kakao",
      date: "2026.11",
      tag: "숏폼 콘텐츠",
      name: "카카오멤버십",
      nameSub: "",
      desc: "카카오멤버십 쇼츠 1편 제작·업로드.",
      links: []
    },
    {
      id: "wadiz",
      date: "2026.05",
      tag: "펀딩 프로젝트",
      name: "와디즈",
      nameSub: "",
      desc: "「부부 전용 돈관리 시스템」 펀딩 326% 달성.",
      links: [
        { label: "와디즈 프로젝트 보기 ↗", url: "https://www.wadiz.kr/web/campaign/detail/397137" }
      ]
    }
  ],

  // 공공기관·기업 교육 이력 — 기관명은 유형으로만 표기 (협업 페이지 카드)
  publicWork: {
    date: "2026",
    tag: "공공기관 · 기업 교육",
    name: "기업·공공기관 출강",
    nameSub: "",
    desc: "공공·청년기관, 도서관, 기업 사내교육 등 100회 이상 출강. 기관명은 유형으로만 표기합니다.",
    cta: "공식 홈에서 출강 이력 보기 →",
    linkKey: "b2bHome"
  },

  // 방송·언론 (출처: 공식 홈)
  press: {
    broadcast: ["MBC 오늘N", "SBS 생방송투데이", "YTN", "연합뉴스TV"],
    papers: ["스타트업데일리", "강남신문", "데브타임즈", "메가경제", "농민신문", "서울경제TV"]
  },

  /* ── 990원 리포트 · 시트 (report.html 탭 · 구매 바) ─────────────────────
     · 첫 번째 키(cardtech)가 report.html 의 기본 첫 탭입니다. 순서를 바꾸면 첫 탭도 바뀝니다.
     · buyUrl 에 래피드(Latpeed) 상품 링크를 넣으면 구매 버튼이 자동 연결됩니다.
     · 탭 구분은 SHEET(카드테크) · REPORT(국민연금)로 표기합니다.
  */
  report: {
    cardtech: {
      tabTitle: "카드테크 관리 시트",
      tabSub: "SHEET · 990원",
      barName: "카드테크 관리 시트",
      price: "990", priceUnit: "원",
      priceNote: "커피 한 잔 값",
      buyLabel: "990원으로 받기 →",
      buyUrl: ""
    },
    nps: {
      tabTitle: "국민연금 심화 리포트",
      tabSub: "REPORT · 990원",
      barName: "국민연금 뭐 샀어? 심화 리포트",
      price: "990", priceUnit: "원",
      priceNote: "커피 한 잔 값",
      buyLabel: "990원으로 받기 →",
      buyUrl: ""
    }
  }
};
