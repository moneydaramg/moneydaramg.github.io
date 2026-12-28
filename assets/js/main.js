/* =========================================================
   머니볼그라운드 · 이수연(머니다람쥐) 공식 홈페이지 — v3 script
   노랑 + 검정 포스터 개편 (2026-12-25)
   - 스크롤 진행 바 · staggered reveal · 카운트업 · 히어로 패럴랙스
   - 탭 · 필터 · 아코디언 · 라이트박스 · 후기 마퀴 · 문의 플로팅
   ========================================================= */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header + mobile menu ---------- */
  var topbar = $('#topbar');
  var burger = $('#burger'), mm = $('#mobileMenu');
  if (burger && mm) {
    burger.addEventListener('click', function () {
      var open = mm.classList.toggle('open');
      burger.textContent = open ? '✕' : '☰';
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    $$('#mobileMenu a').forEach(function (a) {
      a.addEventListener('click', function () {
        mm.classList.remove('open');
        burger.textContent = '☰';
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', '메뉴 열기');
      });
    });
  }

  /* ---------- scroll progress bar + header + hero parallax ---------- */
  var progressBar = $('#scrollProgress');
  var shelf = $('.hero-showcase');
  var desktopPtr = window.matchMedia ? matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)') : null;
  function updateProgress() {
    if (!progressBar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var y = window.scrollY || window.pageYOffset || 0;
    var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    progressBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
  }
  function updateParallax() {
    if (!shelf) return;
    if (reduced || !desktopPtr || !desktopPtr.matches) { shelf.style.transform = ''; return; }
    var y = window.scrollY || window.pageYOffset || 0;
    var off = Math.min(y, 400) * 0.025;
    shelf.style.transform = 'translate3d(0,' + off.toFixed(2) + 'px,0)';
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      if (topbar) topbar.classList.toggle('scrolled', y > 140);
      updateProgress();
      updateParallax();
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', function () { updateProgress(); updateParallax(); }, { passive: true });
  updateProgress();
  updateParallax();

  /* ---------- ripple ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.btn,.pill,.tab,.jump-btn') : null;
    if (!b || reduced) return;
    var r = b.getBoundingClientRect();
    var s = document.createElement('span');
    s.className = 'ripple';
    var d = Math.max(r.width, r.height);
    s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
    b.appendChild(s);
    setTimeout(function () { s.remove(); }, 650);
  });

  /* ---------- reveal + count-up (IntersectionObserver) ---------- */
  var io = ('IntersectionObserver' in window)
    ? new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' })
    : null;

  function initReveal() {
    if (!io) { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); return; }
    $$('.reveal').forEach(function (el) {
      if (el.dataset.rev === '1') return;
      el.dataset.rev = '1';
      io.observe(el);
    });
  }

  function fmt(num, dec) {
    return dec ? num.toFixed(dec) : Math.round(num).toLocaleString('ko-KR');
  }
  var cio = ('IntersectionObserver' in window)
    ? new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          cio.unobserve(e.target);
          var el = e.target;
          var end = parseFloat(el.dataset.count);
          if (isNaN(end)) return;
          var dec = +(el.dataset.dec || 0);
          if (reduced) { el.textContent = fmt(end, dec); return; }
          var dur = 1400, t0 = performance.now();
          (function tick(t) {
            var p = Math.min((t - t0) / dur, 1);
            var v = end * (1 - Math.pow(1 - p, 3));
            el.textContent = fmt(v, dec);
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = fmt(end, dec);
          })(t0);
        });
      }, { threshold: 0.4 })
    : null;
  function initCount() {
    $$('[data-count]').forEach(function (el) {
      if (el.dataset.cnt === '1') return;
      el.dataset.cnt = '1';
      var end = parseFloat(el.dataset.count);
      var dec = +(el.dataset.dec || 0);
      if (!isNaN(end)) el.textContent = fmt(end, dec);
      if (cio) cio.observe(el);
    });
  }

  /* stagger: 그룹 자식에 --d 부여 */
  var STAGGER_GROUPS = ['.hero-proof', '.hero-cta', '.jump-row', '.stat-row', '.evidence-grid', '.curri', '#cards', '.thumb-grid', '.tools-grid', '.steps', '.record-grid', '.press-grid', '.class-grid', '#acc'];
  function initStagger() {
    STAGGER_GROUPS.forEach(function (sel) {
      $$(sel).forEach(function (g) {
        Array.prototype.slice.call(g.children).forEach(function (ch, i) {
          if (ch.classList.contains('reveal') && !ch.style.getPropertyValue('--d')) {
            ch.style.setProperty('--d', String(Math.min(i, 8)));
          }
        });
      });
    });
  }

  /* ---------- 3D tilt (데스크톱 포인터 기기에서만) ---------- */
  function bindTilt(sel) {
    if (reduced || !window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    $$(sel).forEach(function (el) {
      if (el.dataset.tilt === '1') return;
      el.dataset.tilt = '1';
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = 'perspective(900px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg) translateY(-4px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- WORK cards + filter ---------- */
  var works = [
    { c: 'youth', img: 'assets/img/work-01.webp', tag: '청년·사회초년생', date: '', t: '경기도 청년공간 연말 특강', p: '직장인 스마트 머니코칭' },
    { c: 'youth', img: 'assets/img/work-02.webp', tag: '청년·사회초년생', date: '', t: '사회초년생·30대 포트폴리오 코칭', p: '연말정산·절세·자산배분 실습' },
    { c: 'corp', img: 'assets/img/work-03.webp', tag: '기업·기관', date: '', t: '기업·기관 임직원 금융특강', p: '전 연령대 임직원 대상' },
    { c: 'corp', img: 'assets/img/work-04.webp', tag: '기업·기관', date: '', t: '공공기관 임직원 경제특강', p: '강당 단체 특강' },
    { c: 'youth', img: 'assets/img/work-05.webp', tag: '청년·사회초년생', date: '', t: '청년센터 재테크 강의', p: '엑셀 가계부·자산관리 실습' },
    { c: 'life', img: 'assets/img/work-06.webp', tag: '도서관·생활', date: '', t: '공공도서관 청년 금융특강', p: '사회초년생 4주 과정' },
    { c: 'corp', img: 'assets/img/work-07.webp', tag: '기업·기관', date: '2시간 특강', t: '슬기로운 사회초년생의 탄탄한 재테크', p: '공공기관 임직원 금융특강' },
    { c: 'life', img: 'assets/img/work-08.webp', tag: '도서관·생활', date: '실습', t: '엑셀 가계부 실습', p: '표를 함께 채우며 질문받는 시간' }
  ];
  var cardsEl = $('#cards');
  if (cardsEl && !cardsEl.children.length) {
    cardsEl.innerHTML = works.map(function (w) {
      return '<article class="card tilt reveal" data-c="' + w.c + '"><div class="ph"><img src="' + w.img + '" alt="' + w.t + ' 현장" loading="lazy" decoding="async"><span class="tag">' + w.tag + '</span></div>' +
        '<div class="meta">' + (w.date ? '<time>' + w.date + '</time>' : '') + '<h3>' + w.t + '</h3><p>' + w.p + '</p></div></article>';
    }).join('');
  }
  $$('#filters .pill').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#filters .pill').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
      $$('#cards .card').forEach(function (card) {
        var show = b.dataset.f === 'all' || card.dataset.c === b.dataset.f;
        card.classList.toggle('hide', !show);
        if (show) { card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop'); }
      });
    });
  });

  /* ---------- SERVICES tabs ---------- */
  var svcs = [
    { tab: ' 기업 임직원', img: 'assets/img/svc-corp.webp', k: 'Corporate', t: '기업 임직원 — 연말정산 · 절세계좌 · 퇴직연금 · AI 자산점검',
      items: ['연말정산·절세계좌 실전 (소득·공제 구조부터)', '퇴직연금 DC형 운용 — 매년 해야 할 일', 'AI 활용 개인 자산점검 세팅 실습', '신입·온보딩 연수 — 첫 월급 설계부터 절세계좌·퇴직연금까지'],
      meta: ['2시간 특강', '4~8회기 과정(최대 15시간+)', '2030~5060 120명 규모 진행 이력'] },
    { tab: ' 청년·사회초년생', img: 'assets/img/work-05.webp', k: 'Youth', t: '청년 · 사회초년생 — 월급관리 · 청약 · 첫 자산',
      items: ['첫 월급 설계와 통장 쪼개기', '청약·공공임대·청년정책 활용', '예적금에서 ETF까지, 돈 관리 첫걸음'],
      meta: ['2시간 특강', '4~8회기 과정(최대 15시간+)', '기관 단위 가능'] },
    { tab: ' 신혼부부·성인', img: 'assets/img/work-06.webp', k: 'Newlywed · Adult', t: '신혼부부 · 도서관 성인 — 생애주기 재무 · 절세계좌',
      items: ['생애최초 주택 구입·공공임대 활용', '절세계좌 3총사(ISA·연금저축·IRP) 설계', '부부 현금흐름·보험·고정비 정리'],
      meta: ['2시간 특강', '4~8회기 과정(최대 15시간+)'] },
    { tab: ' 대학·고등학교', img: 'assets/img/work-07.webp', k: '대학·고등학교', t: '대학 · 고등학교',
      items: ['경북 고등학교 진로·금융 특강 2026.11', '경기도 대학교 대학생 월급관리 특강 2회 2026.10', '경기도 대학교 대학일자리센터 취업준비생·졸업생 월급관리 특강 2026.06'],
      meta: [] },
    { tab: ' 도서관·생활', img: 'assets/img/work-06.webp', k: '도서관·생활', t: '도서관 · 복지기관',
      items: ['서울 구립도서관 <경제 독립 가이드> 강의 2026.12', '서울 구립도서관 1인가구 금융교육 2026.11', '서울 구립도서관 청년·신혼부부 경제로드맵 2회 2026.10', '서울 구립도서관 사회초년생 <청년 머니 루트> 2025.11'],
      meta: [] },
    { tab: ' 창업가·프리랜서', img: 'assets/img/work-04.webp', k: '창업가·프리랜서', t: '창업가 · 프리랜서',
      items: ['경기도 청년창업센터 예비·초기창업가 금융관리 2회 2026.08–09', '공공 청년 지원재단 크리에이터·프리랜서 종합소득세 신고 클래스 2026.05'],
      meta: [] },
    { tab: ' 1:1 코칭', img: 'assets/img/work-08.webp', k: '1:1 코칭', t: '1:1 재무 코칭',
      items: ['미래에셋증권 청년 씨드온 프로젝트 1:1 재무코치 2026.09~', '경기도 지자체 일자리사업 참여자 1:1 비대면 재무설계 9회 2025.07'],
      meta: [] },
    { tab: ' 은둔·1인가구', img: 'assets/img/work-02.webp', k: 'Re-start', t: '은둔·고립청년 · 1인가구 — 다시 시작하는 돈 관리',
      items: ['지출을 분류하면 미래가 보인다 — 나만의 가계부', '사회 진입을 앞둔 첫 금융생활', '1인가구 고정비·보험·구독료 점검'],
      meta: ['소규모 워크숍', '4~12회기 과정'] }
  ];
  var svcTabsEl = $('#svcTabs'), svcBox = $('#svcBox');
  if (svcTabsEl && !svcTabsEl.children.length) {
    svcTabsEl.innerHTML = svcs.map(function (s, i) {
      return '<button class="tab' + (i ? '' : ' on') + '" type="button" data-i="' + i + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + s.tab + '</button>';
    }).join('');
  }
  function renderSvc(i) {
    var s = svcs[i];
    if (!svcBox) return;
    svcBox.innerHTML = '<div class="svc-body"><p class="kicker">' + s.k + '</p><h3>' + s.t + '</h3><ul>' +
      s.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><div class="svc-meta">' +
      s.meta.map(function (m) { return '<span class="chip">' + m + '</span>'; }).join('') +
      '</div><p style="margin-top:28px"><a class="btn btn-y" href="http://pf.kakao.com/_cHnDX" target="_blank" rel="noopener">강의 문의하기 <span class="arr">→</span></a></p></div>' +
      '<div class="svc-img"><img src="' + s.img + '" alt="' + s.tab.trim() + ' 강의 현장" loading="lazy" decoding="async"></div>';
    svcBox.classList.remove('pop'); void svcBox.offsetWidth; svcBox.classList.add('pop');
  }
  $$('#svcTabs .tab').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#svcTabs .tab').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
      renderSvc(+b.dataset.i);
    });
  });
  if (svcBox && !svcBox.children.length) renderSvc(0); /* 정적 HTML 사전 렌더 시 탭 0 내용 유지 */

  /* ---------- curriculum ---------- */
  var curri = [
    ['STEP 01', '첫 월급 · 통장 쪼개기', '첫 월급 설계, 통장 쪼개기, 고정비·구독료 점검, 사회초년생 신용관리'],
    ['STEP 02', '연말정산 · 공제 구조', '소득·공제 구조 이해, 놓친 공제 찾기, 3.3% 프리랜서·투잡 케이스'],
    ['STEP 03', '절세계좌 3총사', '한도·세액공제·중도인출 조건 비교, 내 소득에 맞는 배분 설계'],
    ['STEP 04', '퇴직연금 DC형', '상품 구조와 위험·수익 균형, 매년 점검해야 할 항목']
  ];
  var curriEl = $('#curri');
  if (curriEl && !curriEl.children.length) {
    curriEl.innerHTML = curri.map(function (c, i) {
      return '<article class="reveal acc2-item"><button class="acc2-btn" type="button" aria-expanded="false"><b>' + c[0] + '</b><span>' + c[1] + '</span><span class="plus">+</span></button><div class="acc2-panel"><div class="acc2-body"><p>' + c[2] + '</p></div></div></article>';
    }).join('');
  }

  /* ---------- reviews marquee ---------- */
  var reviews = [
    ['연말정산이나 ISA·연금저축에 대해 잘 몰랐는데 초심자도 이해할 수 있게 설명해주신 점이 좋았습니다', '청년·직장인 수강생 · 2026.12'],
    ['실제로 실천할 수 있는 재테크 방법을 쉽게 이해할 수 있도록 설명해주신 점이 좋았습니다', '청년·직장인 수강생 · 2026.12'],
    ['ISA, IRP, 연금저축이 너무 헷갈렸는데 꼭 다 해야 하는 게 아니라 우선순위를 잡아서 투자해야 한다고 알려주셔서 이해가 잘 됐어요', '기업 임직원 수강생 · 2026.03'],
    ['재테크를 이제는 어떤 것부터 먼저 해야 할지 순서가 보여서 좋았습니다', '기업 임직원 수강생 · 2026.03'],
    ['짧은 시간 내에 소화할 수 있으면서도 아주 유익한 강의였습니다! 직접 실천할 수 있는 자산관리 방식도 제안해주셔서 좋았어요', '청년 금융교육 수강생 · 4주 과정'],
    ['부동산이 어려웠는데 이해가 잘되고 유익했어요. 핵심만 쏙쏙 강의해 주셔서 너무 도움됩니다', '청년 금융교육 수강생 · 4주 과정'],
    ['막막했던 돈관리를 어떻게 시작해야 할지 명확한 가이드라인을 얻었습니다. 오늘부터 당장 실천해볼 계획입니다!', '은둔·자립준비청년 수강생 · 2025.07'],
    ['자세하고 눈높이에 맞춰 설명해 주셔서 감사합니다', '사회초년생·직장인 수강생 · 2025.07']
  ];
  var reviewTrack = $('#reviewTrack');
  if (reviewTrack) {
    if (!reviewTrack.children.length) {
      var rhtml = reviews.map(function (r, i) {
        return '<article class="review" tabindex="0" role="button" aria-pressed="false" data-r="' + i + '" aria-label="후기 크게 보기: ' + r[1] + '"><div class="stars">★★★★★</div><p>“' + r[0] + '”</p><footer>' + r[1] + '</footer></article>';
      }).join('');
      reviewTrack.innerHTML = rhtml + rhtml;
    } else if (reviewTrack.dataset.dup !== '1') {
      /* 정적 HTML에는 후기 8개만 두고, 무한 마퀴용 복제본은 JS에서 붙입니다. */
      reviewTrack.dataset.dup = '1';
      reviewTrack.innerHTML = reviewTrack.innerHTML + reviewTrack.innerHTML;
    }
  }
  function showReview(i) {
    var r = reviews[i];
    var d = $('#reviewDetail');
    if (!r || !d) return;
    d.innerHTML = '<div class="stars">★★★★★</div><p>“' + r[0] + '”</p><footer>' + r[1] + '</footer>';
    d.classList.remove('pop'); void d.offsetWidth; d.classList.add('pop');
    $$('.review').forEach(function (el) {
      var on = +el.dataset.r === i;
      el.classList.toggle('sel', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  $$('.review').forEach(function (el) {
    el.addEventListener('click', function () { showReview(+el.dataset.r); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showReview(+el.dataset.r); } });
  });
  showReview(0);

  /* ---------- HISTORY accordion ---------- */
  var hist = [
    ['기업 · 공공기관 사내교육', 9, ['공공기관 초기경력 공무원 대상 금융교육 7회 2026.11–12', '서울 관광 분야 공공기관 전 연령대 임직원 재무특강 4회 2026.09–10', '네스프레소·네슬레 코리아 사회초년생 임직원 재무특강 2026.09', '증권·금융 인프라 공공기관 연수 금융교육 2026.07', 'POSCO 광양제철소 대의기구 간부 임직원 웰니스특강 2026.05', 'IT 산업진흥 공공기관 전 연령대 임직원 경제특강 2026.04', '건강보험 심사 공공기관 전 연령대 임직원 취미특강 2026.04', '입소스코리아 전 연령대 임직원 웰니스특강 2026.04', '아이패밀리SC 사회초년생 임직원 경제특강 2회 2026.03–05']],
    ['지자체 · 청년기관', 25, ['경기도 청년공간 <스마트 머니코칭 연말 편> 특강 2026.12', '공공 청년 지원재단 임직원 특강 2026.11', '서울 가족센터 1인가구 금융교육 2026.10', '경기도 가족센터 1인가구 금융교육 2026.10', '전북 청년센터 사회초년생 재테크 기초 2회 2026.09', '서울 청년센터 자립준비청년 재테크 기초 8회 2026.08–09', '서울 청년센터 1인가구·사회초년생 재테크 기초 2026.08–09', '경기도 청년창업센터 예비·초기창업가 금융관리 2회 2026.08–09', '전남 청년 지원사업 사회초년생 재테크 기초 2026.08', '경기도 청년센터 사회초년생 재테크 기초 3회 2026.07–08', '서울 청년성장 프로그램 사회초년생 재무설계 특강 2026.07', '경기도 공공 일자리기관 취업준비생 자산관리 3회 2026.06', '경기도 새일센터 사회초년생 재무설계 특강 2026.06', '경기도 일자리센터 경력단절예방 워킹우먼 재무 클래스 2026.06', '경기도 청년센터 청년 재테크 기초 8회 2026.06', '충남 청년센터 사회초년생 재테크 기초 2회 2026.06', '공공 청년 지원재단 크리에이터·프리랜서 종합소득세 신고 클래스 2026.05', '경기도 청년센터 엑셀가계부 특강 2026.03', '경기도 청년센터 2030 청년 대상 재테크 기초 2025.11', '공공 청년 지원재단 청년강사 양성과정 선배강사 특강 2025.09', '경기도 지자체 일자리사업 참여자 1:1 비대면 재무설계 9회 2025.07', '서울 청년센터 은둔청년 재테크 기초 2025.07', '경기도 청년 지원사업 어른 온보딩 1기 재테크 기초 2025.06', '공공 청년 지원재단 <나만의 재테크머니볼 만들기> 기초반·심화반 2025.03', '서울 청년센터 재테크 기초 워크숍 4회 2024.07']],
    ['대학 · 고등학교', 3, ['경북 고등학교 진로·금융 특강 2026.11', '경기도 대학교 대학생 월급관리 특강 2회 2026.10', '경기도 대학교 대학일자리센터 취업준비생·졸업생 월급관리 특강 2026.06']],
    ['도서관 · 복지기관', 11, ['서울 구립도서관 <경제 독립 가이드> 강의 2026.12', '서울 구립도서관 1인가구 금융교육 2026.11', '서울 구립도서관 청년·신혼부부 경제로드맵 2회 2026.10', '서울 종합사회복지관 은둔형 청·중장년 실생활 금융교육 4회 2026.05–06', '서울 종합사회복지관 1인가구 금융교육 3회 2026.04–05', '서울 종합사회복지관 청년 투자기초 2회 2026.03–05', '서울 1인가구 지원기관 싱글아카데미 재테크 강의 2026.01–02', '충남 시립도서관 사회초년생 경제네비게이션 특강 2025.11–12', '서울 구립도서관 사회초년생 <청년 머니 루트> 2025.11', '인천 종합사회복지관 <청년ON프로젝트> 재테크 기초 2025.11', '서울 종합사회복지관 은둔형 청·중장년 재테크 기초 2025.09']],
    ['온라인 · 기타', 7, ['미래에셋증권 청년 씨드온 프로젝트 1:1 재무코치 2026.09~', '니트컴퍼니 은둔청년 예비 크리에이터 진로회복 특강 2026.07', '와디즈 온라인클래스 머니볼가계부 라이브클래스 6회 2026.06–07', '이마트 컬처클럽 엑셀 가계부 강의 2026.04', '에듀이너스 오픈마이크데이 <꾸준히 쉽게 쓰는 나만의 가계부 작성법> 2024.11', '머니다람쥐 × 윈블룸 유튜브 라이브강의 <나만의 가계부 작성법> 2024.11', '서울 청년 공간 × 니트컴퍼니 <월급 없이도 굴러가는 재테크머니볼> 워크숍 4회 2024.07']]
  ];
  var accEl = $('#acc');
  if (accEl && !accEl.children.length) {
    accEl.innerHTML = hist.map(function (h) {
      return '<div class="acc-item"><button class="acc-btn" type="button" aria-expanded="false">' + h[0] + '<span class="cnt">' + h[1] + '곳</span><span class="plus">+</span></button>' +
        '<div class="acc-panel"><ul>' + h[2].map(function (x) { return '<li>' + x.replace(/</g, '&lt;') + '</li>'; }).join('') + '</ul></div></div>';
    }).join('');
  }

  /* ---------- accordions (smooth max-height) ---------- */
  function setPanel(panel, open) {
    if (!panel) return;
    if (open) {
      panel.style.maxHeight = panel.scrollHeight + 'px';
      panel.addEventListener('transitionend', function te(ev) {
        if (ev.propertyName !== 'max-height') return;
        panel.removeEventListener('transitionend', te);
        if (panel.parentElement && panel.parentElement.classList.contains('open')) panel.style.maxHeight = 'none';
      });
    } else {
      if (panel.style.maxHeight === 'none' || panel.style.maxHeight === '') {
        panel.style.maxHeight = panel.scrollHeight + 'px';
        void panel.offsetHeight;
      }
      panel.style.maxHeight = '0px';
    }
  }
  function bindAcc(itemSel, btnSel, panelSel, single) {
    $$(itemSel).forEach(function (item) {
      var btn = $(btnSel, item), panel = $(panelSel, item);
      if (!btn || !panel || btn.dataset.acc === '1') return;
      btn.dataset.acc = '1';
      btn.addEventListener('click', function () {
        var willOpen = !item.classList.contains('open');
        if (single) {
          $$(itemSel).forEach(function (o) {
            if (o !== item && o.classList.contains('open')) {
              o.classList.remove('open');
              var ob = $(btnSel, o), op = $(panelSel, o);
              if (ob) ob.setAttribute('aria-expanded', 'false');
              setPanel(op, false);
            }
          });
        }
        item.classList.toggle('open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        setPanel(panel, willOpen);
      });
    });
  }
  bindAcc('#acc .acc-item', '.acc-btn', '.acc-panel', false);
  bindAcc('#curri .acc2-item', '.acc2-btn', '.acc2-panel', false);
  bindAcc('#satAcc .sat-item', '.sat-btn', '.sat-panel', true);

  var progAcc = $('#progAcc');
  if (progAcc && !progAcc.children.length) {
    progAcc.innerHTML = svcs.map(function (s) {
      var accItems = s.items.map(function (x) {
        return x;
      });
      return '<div class="acc2-item"><button class="acc2-btn" type="button" aria-expanded="false">' + s.tab.trim() + '<span class="plus">+</span></button>' +
        '<div class="acc2-panel"><div class="acc2-body"><p style="margin:0 0 14px;font-weight:800;color:var(--ink)">' + s.t + '</p><ul>' +
        accItems.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><div class="svc-meta">' +
        s.meta.map(function (m) { return '<span class="chip">' + m + '</span>'; }).join('') +
        '</div><a class="btn btn-y" href="http://pf.kakao.com/_cHnDX" target="_blank" rel="noopener">강의 문의하기 <span class="arr">→</span></a></div></div></div>';
    }).join('');
  }
  bindAcc('#progAcc .acc2-item', '.acc2-btn', '.acc2-panel', true);
  bindAcc('#faqList .acc2-item', '.acc2-btn', '.acc2-panel', true);

  /* institution tiles -> open matching history accordion */
  $$('#typeWall button,#nameWall button').forEach(function (b) {
    b.addEventListener('click', function () {
      var idx = +b.dataset.hist, items = $$('#acc .acc-item'), item = items[idx];
      smoothTo($('#history'));
      setTimeout(function () {
        if (item && !item.classList.contains('open')) $('.acc-btn', item).click();
        if (item) { item.classList.remove('flash'); void item.offsetWidth; item.classList.add('flash'); }
      }, reduced ? 60 : 650);
    });
  });

  /* ---------- copy helpers ---------- */
  function copyText(text, btn) {
    var done = function () {
      var old = btn.textContent;
      btn.textContent = '복사됐어요 ✓';
      setTimeout(function () { btn.textContent = old; }, 1800);
    };
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { btn.textContent = '길게 눌러 복사해 주세요'; }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else fallback();
  }
  var copyEmail = $('#copyEmail'), copyTemplate = $('#copyTemplate'), templateEl = $('#inquiryTemplate');
  if (copyEmail) copyEmail.addEventListener('click', function () { copyText('sooyeonly@naver.com', this); });
  if (copyTemplate && templateEl) copyTemplate.addEventListener('click', function () { copyText(templateEl.textContent.trim(), this); });

  /* ---------- smooth anchor move + pressed state ---------- */
  function smoothTo(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      smoothTo(target);
      try { history.replaceState(null, '', id); } catch (err) { /* ignore */ }
      $$('.jump-btn').forEach(function (x) {
        var on = x.getAttribute('href') === id;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    });
  });
  $$('.jump-btn').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });

  /* ---------- scrollspy ---------- */
  var spyMap = ['programs', 'about', 'press', 'history', 'personal'];
  if ('IntersectionObserver' in window) {
    var spyIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        $$('.nav-links a,.mobile-menu > a').forEach(function (a) {
          a.classList.toggle('on', a.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-38% 0px -52% 0px' });
    spyMap.forEach(function (id) { var el = document.getElementById(id); if (el) spyIO.observe(el); });
  }

  /* ---------- lightbox ---------- */
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbIdx = 0, lbList = [];
  function visibleWorks() { return works.map(function (w, i) { return i; }).filter(function (i) { var c = $$('#cards .card')[i]; return c && !c.classList.contains('hide'); }); }
  function showLb(pos) {
    lbList = visibleWorks();
    if (!lbList.length) return;
    lbIdx = ((pos % lbList.length) + lbList.length) % lbList.length;
    var w = works[lbList[lbIdx]];
    lbImg.src = w.img; lbImg.alt = w.t + ' 현장';
    $('#lbTitle').textContent = w.t;
    $('#lbSub').textContent = (w.date ? w.date + ' · ' : '') + w.p + ' · ' + (lbIdx + 1) + ' / ' + lbList.length;
  }
  function openLb(cardIdx) {
    showLb(visibleWorks().indexOf(cardIdx));
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    $('#lbClose').focus();
  }
  function closeLb() { lb.classList.remove('open'); document.body.style.overflow = ''; }
  if (lb) {
    $$('#cards .card').forEach(function (card, i) {
      var ph = $('.ph', card);
      var z = document.createElement('span'); z.className = 'zoom'; z.textContent = '크게 보기';
      ph.appendChild(z);
      ph.setAttribute('tabindex', '0');
      ph.setAttribute('role', 'button');
      ph.setAttribute('aria-label', works[i].t + ' 사진 크게 보기');
      ph.addEventListener('click', function () { openLb(i); });
      ph.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(i); } });
    });
    $('#lbClose').addEventListener('click', closeLb);
    $('#lbPrev').addEventListener('click', function () { showLb(lbIdx - 1); });
    $('#lbNext').addEventListener('click', function () { showLb(lbIdx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
      if (e.key === 'ArrowRight') showLb(lbIdx + 1);
    });
  }

  /* ---------- floating inquiry pill ---------- */
  var fab = $('#fab'), fabHidden = false;
  function fabUpdate() {
    if (!fab) return;
    var y = window.scrollY || window.pageYOffset || 0;
    fab.classList.toggle('show2', !fabHidden && y > 480);
  }
  addEventListener('scroll', fabUpdate, { passive: true });
  if (fab && 'IntersectionObserver' in window) {
    var fabIO = new IntersectionObserver(function (es) { es.forEach(function (e) { fabHidden = e.isIntersecting; fabUpdate(); }); }, { threshold: 0.12 });
    var contactEl = document.getElementById('contact'); if (contactEl) fabIO.observe(contactEl);
    var footEl = document.querySelector('.site-foot'); if (footEl) fabIO.observe(footEl);
  }
  fabUpdate();
  setTimeout(function () { if (fab) fab.classList.add('show'); }, 2200);
  setTimeout(function () { if (fab) fab.classList.remove('show'); }, 7500);

  /* ---------- boot animation layer ---------- */
  bindTilt('.tilt');
  initStagger();
  initReveal();
  initCount();
  updateProgress();
})();
