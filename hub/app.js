/* =============================================================================
   머니다람쥐 크리에이터 허브 v3 (/hub/) — 공통 스크립트
   · data.js(window.HUB_DATA)를 읽어 카드·마퀴·체크·탭·링크·문의 폼을 그립니다.
   · 문구·가격·링크를 바꿀 때는 이 파일이 아니라 data.js 만 고치면 됩니다.
   · 외부 라이브러리 없음. file:// 로컬에서 그대로 동작합니다.
   ============================================================================= */
(function () {
  'use strict';

  var D = window.HUB_DATA || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function siteLink(key) {
    return (D.site && D.site.links && D.site.links[key]) || '#';
  }

  /* ── 토스트 ─────────────────────────────────────────────────────────── */
  var toastTimer = null;
  function toast(message) {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3600);
  }

  /* ── data-link · data-mail · data-unlock-code ───────────────────────── */
  function applySiteLinks() {
    $$('[data-link]').forEach(function (el) {
      var url = siteLink(el.getAttribute('data-link'));
      if (url && url !== '#') el.setAttribute('href', url);
    });
    $$('[data-mail]').forEach(function (el) {
      if (!D.site || !D.site.email) return;
      el.setAttribute('href', 'mailto:' + D.site.email);
      if (el.getAttribute('data-mail') === 'text') el.textContent = D.site.email;
    });
    $$('[data-unlock-code]').forEach(function (el) { el.textContent = D.unlockCode || ''; });
  }

  /* ── 종이 점 + 반짝이 ────────────────────────────────────────────────── */
  function renderConfetti() {
    var host = document.getElementById('confetti');
    if (!host) return;
    for (var i = 0; i < 40; i++) {
      var s = document.createElement('i');
      if (Math.random() < 0.16) {
        s.className = 'spark';
      } else {
        var size = Math.random() * 4 + 4;
        s.style.width = size + 'px';
        s.style.height = size + 'px';
      }
      s.style.left = (Math.random() * 100) + '%';
      s.style.top = (Math.random() * 100) + '%';
      s.style.animationDelay = (Math.random() * 3.4) + 's';
      host.appendChild(s);
    }
  }

  /* ── 헤더 배경 (스크롤 시) ────────────────────────────────────────────── */
  function initTopbar() {
    var bar = document.getElementById('topbar');
    if (!bar) return;
    function onScroll() { bar.classList.toggle('scrolled', window.scrollY > 24); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── 홈 1 · 히어로 ──────────────────────────────────────────────────── */
  function renderHero() {
    var h = D.hero || {};
    var chip = document.getElementById('heroChip');
    if (chip && h.chip) chip.textContent = h.chip;
    var proof = document.getElementById('heroProof');
    if (proof && h.proofHtml) proof.innerHTML = h.proofHtml;
    var p = document.getElementById('heroPrimary');
    if (p && h.primaryCta) { p.textContent = h.primaryCta.label; if (h.primaryCta.href) p.setAttribute('href', h.primaryCta.href); }
    var s = document.getElementById('heroSecondary');
    if (s && h.secondaryCta) { s.textContent = h.secondaryCta.label; if (h.secondaryCta.href) s.setAttribute('href', h.secondaryCta.href); }
  }

  /* ── 홈 1 · 폰 진열대 (미니 UI 목업) ──────────────────────────────────── */
  function renderShelf() {
    var host = document.getElementById('phoneShelf');
    if (!host) return;
    host.innerHTML = (D.shelf || []).map(function (c) {
      var badgeCls = 'badge' + (c.badgeStyle === 'open' ? ' open' : '');
      var m = c.mock || {};
      var chips = (m.chips || []).map(function (ch) {
        return '<span class="mk-chip' + (ch.solid ? ' solid' : '') + '">' + esc(ch.text) + '</span>';
      }).join('');
      var valueCls = 'mk-value' + (m.unit ? '' : ' mk-value--text');
      return '<article class="phone phone--' + esc(c.tone || 'yellow') + '">'
        + '<div class="screen">'
        + '<div class="status" aria-hidden="true"><span>9:41</span><span class="dots">●●●</span></div>'
        + '<span class="' + badgeCls + '">' + esc(c.badge || '') + '</span>'
        + '<div class="phone-mock" aria-hidden="true">'
        + '<p class="mk-kicker">' + esc(m.kicker || '') + '</p>'
        + '<div class="mk-body">'
        + '<p class="' + valueCls + '">' + esc(m.value || '') + (m.unit ? '<small>' + esc(m.unit) + '</small>' : '') + '</p>'
        + '<div class="mk-rule"></div>'
        + '</div>'
        + '<div class="mk-chips">' + chips + '</div>'
        + '</div>'
        + '<h3>' + esc(c.title) + '</h3>'
        + '<p class="desc">' + esc(c.desc) + '</p>'
        + '<p class="price">' + esc(c.price) + '</p>'
        + '<a class="apply' + (c.tone === 'peach' ? ' alt' : '') + '" href="' + esc(c.href) + '">' + esc(c.cta) + '</a>'
        + '</div></article>';
    }).join('');
  }

  /* ── 홈 2 · 공감 한 줄 ──────────────────────────────────────────────── */
  function renderEmotion() {
    var e = D.emotion;
    if (!e) return;
    var t = document.getElementById('emoTitle'); if (t && e.titleHtml) t.innerHTML = e.titleHtml;
    var s = document.getElementById('emoSub'); if (s && e.sub) s.textContent = e.sub;
  }

  /* ── 홈 3 · 실제 후기 + 실적 마퀴 ─────────────────────────────────────── */
  function reviewCard(r) {
    var stars = (r.stars && r.stars > 0) ? '<p class="stars" aria-label="별점 ' + Number(r.stars) + '점">' + '★'.repeat(Math.min(5, r.stars)) + '</p>' : '';
    return '<div class="p-card review"><div>'
      + stars
      + '<p class="q">' + (r.qHtml || esc(r.text || '')) + '</p>'
      + '<p class="who-line">' + esc(r.meta || '') + '</p>'
      + '</div></div>';
  }
  function statCard(c) {
    return '<div class="p-card"><div class="ava" aria-hidden="true">' + esc(c.ava || '') + '</div><div>'
      + '<h4>' + esc(c.title || '') + '</h4>'
      + '<p class="meta">' + esc(c.meta || '') + '</p>'
      + '<p>' + esc(c.text || '') + '</p>'
      + '</div></div>';
  }
  function renderProof() {
    var p = D.proof;
    if (!p) return;
    var t = document.getElementById('proofTitle'); if (t && p.title) t.textContent = p.title;
    var note = document.getElementById('proofNote'); if (note && p.note) note.textContent = p.note;
    var cta = document.getElementById('proofCta');
    if (cta && p.cta) { cta.textContent = p.cta.label; if (p.cta.href) cta.setAttribute('href', p.cta.href); }

    var reviews = p.reviews || [];
    var cards = p.cards || [];
    var rows = (p.rows && p.rows.a && p.rows.b) ? p.rows : null;
    function build(list) {
      return list.map(function (key) {
        var parts = String(key).split(':');
        var idx = Number(parts[1] || 0);
        if (parts[0] === 'review' && reviews[idx]) return reviewCard(reviews[idx]);
        if (parts[0] === 'card' && cards[idx]) return statCard(cards[idx]);
        return '';
      }).join('');
    }
    var rowA = document.getElementById('mRowA');
    var rowB = document.getElementById('mRowB');
    if (!rowA || !rowB) return;
    if (rows) {
      rowA.innerHTML = build(rows.a);
      rowB.innerHTML = build(rows.b);
    } else {
      rowA.innerHTML = reviews.slice(0, 3).map(reviewCard).join('') + cards.slice(0, 6).map(statCard).join('');
      rowB.innerHTML = reviews.slice(3).map(reviewCard).join('') + cards.slice(6).map(statCard).join('');
    }
    // 끊김 없는 마퀴: 같은 카드를 한 번 더 이어 붙여 -50% 만큼 이동합니다.
    $$('.m-row', document.getElementById('marquee')).forEach(function (row) {
      if (!row.innerHTML.trim()) return;
      var dup = document.createElement('div');
      dup.innerHTML = row.innerHTML;
      Array.prototype.slice.call(dup.children).forEach(function (c) {
        c.setAttribute('aria-hidden', 'true');
        row.appendChild(c);
      });
    });
  }

  /* ── 홈 4 · 책 3권 티저 ──────────────────────────────────────────────── */
  function renderBooks() {
    var b = D.books;
    if (!b) return;
    var t = document.getElementById('booksTitle'); if (t && b.title) t.textContent = b.title;
    var more = document.getElementById('booksMore');
    if (more && b.more) { more.textContent = b.more.label; more.setAttribute('href', b.more.href || '#check'); }
    var host = document.getElementById('booksGrid');
    if (!host) return;
    host.innerHTML = (b.items || []).map(function (it) {
      return '<a class="book b-' + esc(it.tone) + '" href="' + esc(it.href) + '">'
        + '<div class="about">About<b>' + esc(it.about) + '</b></div><div class="rule" aria-hidden="true"></div>'
        + '<h3>' + esc(it.title) + '</h3><p>' + esc(it.desc) + '</p>'
        + '<span class="go">' + esc(it.go) + '</span></a>';
    }).join('');
  }

  /* ── 홈 5 · 3초 자가체크 ─────────────────────────────────────────────── */
  function initCheck() {
    var host = document.getElementById('checkGrid');
    var msg = document.getElementById('checkMsg');
    var c = D.check;
    if (!host || !c) return;
    var t = document.getElementById('checkTitle'); if (t && c.titleHtml) t.innerHTML = c.titleHtml;
    var msgs = c.messages || [];
    host.innerHTML = (c.items || []).map(function (it) {
      return '<button class="check-card" type="button" aria-pressed="false">'
        + '<span class="box" aria-hidden="true"></span>'
        + esc(it.text)
        + '<small>' + esc(it.small || '') + '</small>'
        + '</button>';
    }).join('');
    var cards = $$('.check-card', host);
    if (msg && msgs[0]) msg.innerHTML = msgs[0];
    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        var on = card.classList.toggle('on');
        card.setAttribute('aria-pressed', on ? 'true' : 'false');
        card.querySelector('.box').textContent = on ? '✓' : '';
        var n = cards.filter(function (x) { return x.classList.contains('on'); }).length;
        if (msg) msg.innerHTML = msgs[n] || msgs[msgs.length - 1] || '';
      });
    });
  }

  /* ── 무료 웹툴 ───────────────────────────────────────────────────────── */
  function toolHref(t) {
    if (t.status !== 'live') return '#';
    return siteLink(t.linkKey);
  }
  function toolStatusPill(t) {
    if (t.status === 'live') return '<span class="status st-open">🔥 OPEN</span>';
    if (t.status === 'soon') return '<span class="status st-soon">🔔 준비 중</span>';
    return '<span class="status st-app">피클 앱 전용</span>';
  }
  function renderToolsHome() {
    var host = document.getElementById('toolGridHome');
    if (!host) return;
    var head = D.toolsHead || {};
    var t = document.getElementById('toolsTitle'); if (t && head.titleHtml) t.innerHTML = head.titleHtml;
    var s = document.getElementById('toolsSub'); if (s && head.sub) s.textContent = head.sub;
    host.innerHTML = (D.tools || []).map(function (t) {
      var go;
      if (t.status === 'live') {
        go = '<a class="go" href="' + esc(toolHref(t)) + '" target="_blank" rel="noopener">써보기 →</a>';
      } else if (t.status === 'soon') {
        go = '<a class="go go--dim" href="#" data-tool-status="soon">준비 중</a>';
      } else {
        go = '<a class="go" href="#" data-tool-status="app">피클 앱에서 열기 →</a>';
      }
      return '<article class="tool">'
        + '<div class="ic" aria-hidden="true">' + esc(t.icon || '') + '</div>'
        + '<h3>' + esc(t.nameShort || t.name) + '</h3>'
        + '<p>' + esc(t.summary) + '</p>'
        + '<div class="foot">' + toolStatusPill(t) + go + '</div>'
        + '</article>';
    }).join('');
  }
  function toolBadges(t) {
    var out = '<span class="chip">' + esc(t.category) + '</span>';
    if (t.status === 'soon') out += '<span class="badge badge-soon">' + esc(t.statusLabel || '공개 준비 중') + '</span>';
    if (t.status === 'app') out += '<span class="badge badge-app">' + esc(t.statusLabel || '피클 앱 전용') + '</span>';
    return out;
  }
  function renderToolGridLg() {
    var host = document.getElementById('toolGridLg');
    if (!host) return;
    host.innerHTML = (D.tools || []).map(function (t) {
      var attr = t.status === 'soon' ? ' data-tool-status="soon"' : (t.status === 'app' ? ' data-tool-status="app"' : '');
      var btnLabel = t.status === 'app' ? '피클 앱에서 열기 →' : '바로 열기 →';
      return '<article class="tcard tcard--' + esc(t.status) + '">'
        + '<div class="tcard-head">'
        + '<div class="tcard-head-left"><span class="tcard-ic" aria-hidden="true">' + esc(t.icon || '') + '</span><span class="tcard-num">' + esc(t.num) + '</span></div>'
        + '<div class="tcard-badges">' + toolBadges(t) + '</div></div>'
        + '<h2 class="tcard-name">' + esc(t.name) + '</h2>'
        + '<p class="tcard-summary">' + esc(t.summary) + '</p>'
        + '<ul class="tcard-list">' + (t.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>'
        + '<div class="tcard-foot"><span class="tcard-meta">' + esc(t.meta) + '</span>'
        + '<a class="btn btn-' + (t.status === 'live' ? 'primary' : 'ghost') + ' btn-sm" href="' + esc(toolHref(t)) + '"'
        + (t.status === 'live' ? ' target="_blank" rel="noopener"' : '') + attr + '>' + btnLabel + '</a>'
        + '</div></article>';
    }).join('');
  }
  function renderToolsNext() {
    var host = document.getElementById('toolsNext');
    var n = D.toolsNext;
    if (!host || !n) return;
    host.innerHTML = '<div><p class="kicker">' + esc(n.kicker || 'NEXT') + '</p>'
      + '<h2>' + esc(n.title) + '</h2><p>' + esc(n.desc) + '</p></div>'
      + '<a class="btn btn-primary" href="' + esc((n.cta && n.cta.href) || 'report.html') + '">' + esc((n.cta && n.cta.label) || '보기 →') + '</a>';
  }

  /* ── 홈 7 · 990원 상품 3장 ───────────────────────────────────────────── */
  function renderShop() {
    var s = D.shop;
    if (!s) return;
    var t = document.getElementById('shopTitle'); if (t && s.titleHtml) t.innerHTML = s.titleHtml;
    var sub = document.getElementById('shopSub'); if (sub && s.sub) sub.textContent = s.sub;
    var host = document.getElementById('shopGrid');
    if (!host) return;
    host.innerHTML = (s.items || []).map(function (it) {
      return '<article class="product' + (it.best ? ' best' : '') + '">'
        + '<span class="flag' + (it.flagSoft ? ' soft' : '') + '">' + esc(it.flag || '') + '</span>'
        + '<h3>' + esc(it.title) + '</h3>'
        + '<p class="desc">' + esc(it.desc) + '</p>'
        + '<ul>' + (it.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>'
        + '<div class="price-row"><span class="was">' + esc(it.was || '') + '</span>'
        + '<div class="now">' + esc(it.price) + '<small>' + esc(it.unit || '') + '</small></div>'
        + '<p class="per">' + esc(it.per || '') + '</p></div>'
        + '<button class="buy" type="button" data-buy="' + esc(it.buy || it.id) + '">' + esc(it.cta) + '</button>'
        + '</article>';
    }).join('');
  }

  /* ── 홈 8 · VS 비교 ─────────────────────────────────────────────────── */
  function renderVs() {
    var v = D.vs;
    var host = document.getElementById('vsGrid');
    if (!v || !host) return;
    var t = document.getElementById('vsTitle'); if (t && v.titleHtml) t.innerHTML = v.titleHtml;
    function side(side, cls, mark, markCls) {
      return '<div class="vs-card' + cls + '"><h3>' + esc(side.title) + '</h3><ul>'
        + (side.items || []).map(function (it) {
          return '<li><span class="' + markCls + '" aria-hidden="true">' + mark + '</span>' + esc(it) + '</li>';
        }).join('') + '</ul></div>';
    }
    host.innerHTML = side(v.left, '', '✕', 'x') + '<div class="vs-mid" aria-hidden="true">' + esc(v.mid || 'VS') + '</div>' + side(v.right, ' win', '✓', 'o');
  }

  /* ── 홈 9 · 협업 이력 · 프로필 · FAQ ─────────────────────────────────── */
  function renderCollabHome() {
    var c = D.collabHome;
    if (!c) return;
    var t = document.getElementById('collabTitle'); if (t && c.titleHtml) t.innerHTML = c.titleHtml;
    var chips = document.getElementById('collabChips');
    if (chips) {
      chips.innerHTML = (c.chips || []).map(function (ch) {
        return '<div class="logo-chip">' + esc(ch.name) + '<small>' + esc(ch.sub || '') + '</small></div>';
      }).join('');
    }
    var prof = document.getElementById('profileCard');
    if (prof && c.profile) {
      prof.innerHTML = '<h3>' + esc(c.profile.name) + '</h3><p>' + esc(c.profile.desc) + '</p>'
        + '<div class="tags">' + (c.profile.tags || []).map(function (tg) { return '<span>' + esc(tg) + '</span>'; }).join('') + '</div>';
    }
    var faq = document.getElementById('homeFaq');
    if (faq) {
      faq.innerHTML = (c.faq || []).map(function (f) {
        return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>';
      }).join('');
    }
  }

  /* ── 가입 보상 (freebie) ─────────────────────────────────────────────── */
  function renderFreebie() {
    var hosts = $$('.js-freebie');
    if (!hosts.length || !D.freebie) return;
    var f = D.freebie;
    var hasUrl = !!f.url;
    var btn = hasUrl
      ? '<a class="get" href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(f.cta) + '</a>'
      : '<a class="get" href="' + esc(siteLink('kakaoChat')) + '" target="_blank" rel="noopener">' + esc(f.cta) + '</a>';
    var tiny = f.tiny ? '<p class="tiny">' + esc(f.tiny) + '</p>' : '';
    var html = '<div class="wrap center">'
      + '<h2>가입하면, 이건<br><span class="grad">그냥 드려요</span></h2>'
      + '<div class="reward-card">'
      + '<div>'
      + '<span class="flag">' + esc(f.kicker) + '</span>'
      + '<h3>' + esc(f.title) + '</h3>'
      + '<p class="desc">' + esc(f.desc) + '</p>'
      + btn + tiny
      + '</div>'
      + '<div class="sheet-preview">'
      + '<p class="sp-title">' + esc(f.previewTitle || '') + '</p>'
      + '<ul>' + (f.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>'
      + '<p class="score">' + (f.scoreHtml || '') + '</p>'
      + '</div>'
      + '</div></div>';
    hosts.forEach(function (h) { h.innerHTML = html; });
  }

  /* ── 홈 11 · 최종 CTA ───────────────────────────────────────────────── */
  function renderFinalCta() {
    var f = D.finalCta;
    if (!f) return;
    var gift = document.getElementById('finalGift');
    if (gift && D.freebie && D.freebie.finalGift) gift.textContent = D.freebie.finalGift;
    var t = document.getElementById('finalTitle');
    if (t && f.titleHtml) t.innerHTML = f.titleHtml;
    var b = document.getElementById('finalBtn');
    if (b && f.primary) { b.textContent = f.primary.label; if (f.primary.href) b.setAttribute('href', f.primary.href); }
    var row = document.getElementById('finalRow');
    if (row) {
      row.innerHTML = (f.links || []).map(function (l) {
        var href = l.linkKey ? siteLink(l.linkKey) : (l.href || '#');
        var ext = l.linkKey ? ' target="_blank" rel="noopener"' : '';
        return '<a class="final-btn" href="' + esc(href) + '"' + ext + '>' + esc(l.label) + '</a>';
      }).join('');
    }
  }

  /* ── 협업 이력 카드 (collab.html) ─────────────────────────────────────── */
  function workCardHtml(c) {
    return '<article class="work-card">'
      + '<div class="work-top"><span class="work-date">' + esc(c.date) + '</span><span class="chip">' + esc(c.tag) + '</span></div>'
      + '<h3>' + esc(c.name) + (c.nameSub ? ' <span>' + esc(c.nameSub) + '</span>' : '') + '</h3>'
      + '<p>' + esc(c.desc) + '</p>'
      + ((c.links && c.links.length)
        ? '<div class="work-links">' + c.links.map(function (l) {
            return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>';
          }).join('') + '</div>'
        : '')
      + '</article>';
  }
  function renderCollabCards() {
    var host = document.getElementById('collabGrid');
    if (!host) return;
    var html = (D.collab || []).map(workCardHtml);
    var pw = D.publicWork;
    if (pw) {
      var url = siteLink(pw.linkKey);
      html.push('<article class="work-card">'
        + '<div class="work-top"><span class="work-date">' + esc(pw.date) + '</span><span class="chip">' + esc(pw.tag) + '</span></div>'
        + '<h3>' + esc(pw.name) + '</h3><p>' + esc(pw.desc) + '</p>'
        + '<div class="work-links"><a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(pw.cta) + '</a></div>'
        + '</article>');
    }
    host.innerHTML = html.join('');
  }
  function renderPress() {
    var host = document.getElementById('pressBox');
    if (!host || !D.press) return;
    var p = D.press;
    host.innerHTML = '<p><b>방송·언론</b> ' + esc((p.broadcast || []).join(' · ')) + '</p>'
      + '<p><b>신문·경제지</b> ' + esc((p.papers || []).join(' · ')) + '</p>'
      + '<a class="more-link" href="' + esc(siteLink('b2bHome')) + '" target="_blank" rel="noopener">보도·출연 원문과 기업·기관 출강 이력은 공식 홈에서 보기 →</a>';
  }

  /* ── 가로로 넘치는 표에만 '좌우로 밀어 보세요' 안내 ──────────────────── */
  function markScrollableTables(root) {
    $$('.table-wrap', root || document).forEach(function (w) {
      if (w.getClientRects().length === 0) return;
      var need = w.scrollWidth > w.clientWidth + 8;
      var next = w.nextElementSibling;
      var has = next && next.classList && next.classList.contains('table-scroll-hint');
      if (need && !has) {
        var p = document.createElement('p');
        p.className = 'note table-scroll-hint';
        p.textContent = '표가 넓어 좌우로 밀어서 보실 수 있습니다.';
        w.parentNode.insertBefore(p, w.nextSibling);
      } else if (!need && has) {
        next.parentNode.removeChild(next);
      }
    });
  }

  /* ── 모바일 메뉴 ────────────────────────────────────────────────────── */
  function initNav() {
    var btn = document.getElementById('menuBtn');
    var nav = document.getElementById('mobileNav');
    if (!btn || !nav) return;
    function set(open) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      btn.textContent = open ? '✕' : '☰';
    }
    btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }

  /* ── 구매 · 무료 PDF · 공개 준비 중 · 피클 앱 전용 링크 ────────────── */
  function handleBuy(id) {
    var item = (D.report && D.report[id]) || (id === 'recommend' ? D.recommend : null);
    var url = item && item.buyUrl;
    if (url) {
      window.open(url, '_blank', 'noopener');
    } else {
      var provider = (D.checkout && D.checkout.provider) || '결제';
      toast('판매 링크(' + provider + ')가 아직 연결되지 않았습니다. 상품 등록 후 이 버튼이 바로 연결됩니다.');
    }
  }

  /* ── 990원 리포트 페이지 (탭 · 해제 코드 · 구매 바) ──────────────────── */
  function initReport() {
    var tabsHost = document.getElementById('tabs');
    if (!tabsHost || !D.report) return;

    var ids = Object.keys(D.report);   // data.js 순서 = 첫 탭 (cardtech → nps)
    var current = ids[0];

    tabsHost.innerHTML = ids.map(function (id) {
      var r = D.report[id];
      return '<button class="tab" role="tab" id="tab-' + id + '" aria-controls="panel-' + id + '" aria-selected="false" tabindex="-1" data-tab="' + id + '" type="button">'
        + '<span class="tab-title">' + r.tabTitle + '</span><span class="tab-sub">' + r.tabSub + '</span></button>';
    }).join('');

    ids.forEach(function (id) {
      var r = D.report[id];
      var panel = document.getElementById('panel-' + id);
      if (!panel) return;
      $$('[data-field="name"]', panel).forEach(function (el) { el.textContent = r.barName; });
      $$('[data-field="price"]', panel).forEach(function (el) { el.textContent = r.price; });
      $$('[data-field="priceUnit"]', panel).forEach(function (el) { el.textContent = r.priceUnit; });
      $$('[data-field="priceNote"]', panel).forEach(function (el) { el.textContent = r.priceNote; });
      $$('[data-buy]', panel).forEach(function (el) { el.textContent = r.buyLabel; el.setAttribute('data-buy', id); });
      panel.hidden = id !== ids[0];
    });

    function updateBuybar(id) {
      var r = D.report[id];
      var nameEl = document.getElementById('buybarName');
      var priceEl = document.getElementById('buybarPrice');
      var btn = document.getElementById('buybarBtn');
      if (nameEl) nameEl.textContent = r.barName;
      if (priceEl) priceEl.innerHTML = r.price + '<small>' + r.priceUnit + '</small>';
      if (btn) { btn.setAttribute('data-buy', id); btn.textContent = r.buyLabel; }
    }

    function selectTab(id, opts) {
      opts = opts || {};
      if (!D.report[id]) return;
      current = id;
      $$('#tabs .tab').forEach(function (t) {
        var on = t.getAttribute('data-tab') === id;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
        if (on && opts.focus) t.focus();
      });
      ids.forEach(function (k) {
        var p = document.getElementById('panel-' + k);
        if (p) p.hidden = k !== id;
      });
      updateBuybar(id);
      if (!opts.silent) {
        try { history.replaceState(null, '', '#' + id); } catch (err) {}
      }
      setTimeout(function () { markScrollableTables(document.getElementById('panel-' + id)); }, 40);
    }

    function routeFromHash() {
      var h = (location.hash || '').replace('#', '');
      var id;
      if (h.indexOf('cardtech') !== -1 && D.report.cardtech) id = 'cardtech';
      else if (h.indexOf('nps') !== -1 && D.report.nps) id = 'nps';
      else id = current || ids[0];
      selectTab(id, { silent: true });
      if (h && h !== id) {
        var el = document.getElementById(h);
        if (el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 80);
      }
    }

    var tabs = $$('#tabs .tab');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { selectTab(t.getAttribute('data-tab'), { focus: false }); });
      t.addEventListener('keydown', function (e) {
        var i = tabs.indexOf(t);
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); selectTab(next.getAttribute('data-tab'), { focus: true }); }
      });
    });

    routeFromHash();
    window.addEventListener('hashchange', routeFromHash);

    // 해제 코드
    $$('.unlock').forEach(function (box) {
      var pid = box.getAttribute('data-product');
      var form = $('form', box);
      var input = $('input', box);
      var msg = $('.unlock-msg', box);
      var btn = $('button[type="submit"]', box);
      var deep = document.getElementById('deep-' + pid);

      function openDeep(scroll) {
        box.classList.add('is-unlocked');
        if (input) { input.disabled = true; input.value = ''; input.placeholder = '잠금 해제됨'; input.removeAttribute('aria-invalid'); }
        if (btn) btn.textContent = '해제됨';
        if (msg) { msg.className = 'unlock-msg is-ok'; msg.textContent = '잠금이 해제되었습니다. 아래 심화 미리보기가 열렸습니다.'; }
        if (deep) deep.hidden = false;
        if (scroll && deep) setTimeout(function () { deep.scrollIntoView({ block: 'start' }); }, 90);
        if (deep) setTimeout(function () { markScrollableTables(deep); }, 60);
      }

      if (form) form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!input) return;
        var code = String(input.value || '').trim().toUpperCase();
        var target = String(D.unlockCode || '').toUpperCase();
        if (code && code === target) {
          try { sessionStorage.setItem('hub.unlock.' + pid, '1'); } catch (err) {}
          openDeep(true);
        } else {
          if (msg) { msg.className = 'unlock-msg is-error'; msg.textContent = code ? '코드가 맞지 않습니다. 다시 확인해 주세요.' : '해제 코드를 입력해 주세요.'; }
          input.setAttribute('aria-invalid', 'true');
          input.focus();
        }
      });
      if (input) input.addEventListener('input', function () { input.removeAttribute('aria-invalid'); });

      try {
        if (sessionStorage.getItem('hub.unlock.' + pid) === '1') openDeep(false);
      } catch (err) {}
    });
  }

  /* ── 협업 문의 폼 (mailto 초안 + 내용 복사 · 서버 없음) ──────────────── */
  function initCollabForm() {
    var form = document.getElementById('inquiryForm');
    if (!form) return;
    var msg = document.getElementById('formMsg');
    var copyBtn = document.getElementById('copyBtn');
    var keys = ['company', 'name', 'email', 'product', 'contentType', 'budget', 'deadline', 'message'];

    function field(key) { return form.elements[key]; }
    function collect() {
      var o = {};
      keys.forEach(function (k) { var el = field(k); o[k] = el ? String(el.value || '').trim() : ''; });
      return o;
    }
    function validate(o) {
      var bad = [];
      if (!o.company) bad.push('company');
      if (!o.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email)) bad.push('email');
      if (!o.message) bad.push('message');
      return bad;
    }
    function buildText(o) {
      var lines = [];
      lines.push('브랜드·회사명: ' + (o.company || ''));
      if (o.name) lines.push('담당자명: ' + o.name);
      lines.push('회신 이메일: ' + (o.email || ''));
      if (o.product) lines.push('제품·서비스명: ' + o.product);
      if (o.contentType) lines.push('희망 콘텐츠 형식: ' + o.contentType);
      if (o.budget) lines.push('예산·단가: ' + o.budget);
      if (o.deadline) lines.push('희망 마감일: ' + o.deadline);
      lines.push('');
      lines.push('제안 내용:');
      lines.push(o.message || '');
      return lines.join('\n');
    }
    function show(text, isError) {
      if (!msg) return;
      msg.textContent = text;
      msg.className = 'form-msg' + (isError ? ' is-error' : '');
    }
    function clearInvalid() { keys.forEach(function (k) { var el = field(k); if (el) el.removeAttribute('aria-invalid'); }); }
    function markInvalid(bad) {
      bad.forEach(function (k) { var el = field(k); if (el) el.setAttribute('aria-invalid', 'true'); });
      var first = field(bad[0]);
      if (first) first.focus();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearInvalid();
      var o = collect();
      var bad = validate(o);
      if (bad.length) { markInvalid(bad); show('브랜드·회사명, 회신 이메일, 제안 내용을 적어 주세요.', true); return; }
      var email = (D.site && D.site.email) || '';
      var subject = '[브랜드 협업 문의] ' + o.company;
      var href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(buildText(o));
      show('메일 초안을 열었습니다. 메일 앱이 열리지 않으면 내용 복사 버튼으로 복사해 보내 주세요.', false);
      try { window.location.href = href; } catch (err) {}
    });

    if (copyBtn) copyBtn.addEventListener('click', function () {
      clearInvalid();
      var o = collect();
      var bad = validate(o);
      if (bad.length) { markInvalid(bad); show('브랜드·회사명, 회신 이메일, 제안 내용을 적어 주세요.', true); return; }
      var text = buildText(o);
      function done() { show('내용을 복사했습니다. 메일로 보내 주시면 됩니다.', false); toast('내용을 복사했습니다.'); }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (err) { show('복사에 실패했습니다. 직접 선택해 복사해 주세요.', true); }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
  }

  /* ── 공통 클릭 처리 (구매 · 공개 준비 중 · 피클 앱 전용) ─────────────── */
  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target : null;
    if (!target) return;
    var buy = target.closest('[data-buy]');
    if (buy) { e.preventDefault(); handleBuy(buy.getAttribute('data-buy')); return; }
    var soon = target.closest('[data-tool-status="soon"]');
    if (soon) { e.preventDefault(); toast('공개 준비 중입니다. 공개되면 이 링크가 바로 열립니다.'); return; }
    var appOnly = target.closest('[data-tool-status="app"]');
    if (appOnly) { e.preventDefault(); toast('피클 앱의 미니앱 탭에서 바로 여실 수 있습니다.'); }
  });

  /* ── 시작 ──────────────────────────────────────────────────────────── */
  function init() {
    applySiteLinks();
    renderConfetti();
    initTopbar();
    renderHero();
    renderShelf();
    renderEmotion();
    renderProof();
    renderBooks();
    initCheck();
    renderToolsHome();
    renderShop();
    renderVs();
    renderCollabHome();
    renderFreebie();
    renderFinalCta();
    renderToolsNext();
    renderToolGridLg();
    renderCollabCards();
    renderPress();
    initNav();
    initReport();
    initCollabForm();
    markScrollableTables(document);

    var rt = null;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { markScrollableTables(document); }, 150);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
