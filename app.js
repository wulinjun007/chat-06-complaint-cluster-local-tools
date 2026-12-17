/* 抱怨小票 · Local Tools Keynote
   All rendering is local. The sorter engine in lib/sorter.js makes no network calls. */
(function () {
  'use strict';

  const S = window.Sorter;
  const OPPS = window.OPPS;
  const SAMPLES = window.SAMPLES;
  const GLOBAL = window.GLOBAL_DATA;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const COLORS = {
    complex: '#ffd84d',
    price: '#ff6b5e',
    ads: '#ffb340',
    privacy: '#5e9bff',
    tedious: '#c28cff',
    offline: '#32d6a5'
  };
  const TRACK_COLORS = {
    voice: '#ff8a7e',
    pdf: '#6fb2ff',
    local: '#5ce4bd',
    knowledge: '#ffc66d'
  };
  const LIC_OVERRIDE = {
    'Stirling-Tools/Stirling-PDF': 'MIT + 专有目录',
    'laurent22/joplin': 'AGPL-3.0-or-later',
    'toeverything/AFFiNE': '其他 / 自定义'
  };

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }
  function fmt(n) {
    return Number(n).toLocaleString('en-US');
  }
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  const DEFAULT_TEXT = SAMPLES.map(s => s[0]).join('\n');
  const K = {};
  S.CLUSTERS.forEach(c => {
    const o = OPPS[c.id];
    K[c.id] = { sev: o.sev, cover: o.cover, small: o.small };
  });

  const defaultRes = S.analyze(DEFAULT_TEXT);

  function scoreRows(res) {
    return S.CLUSTERS.map(c => ({
      c,
      n: res.counts[c.id],
      share: res.share[c.id],
      sc: S.score(res.share[c.id], K[c.id].sev, K[c.id].cover, K[c.id].small)
    })).sort((a, b) => b.sc - a.sc || b.n - a.n);
  }

  const defaultScored = scoreRows(defaultRes);

  /* ---------- 00 hero visual (real numbers from the sample set) ---------- */
  function renderHero() {
    const max = Math.max(1, ...S.CLUSTERS.map(c => defaultRes.counts[c.id]));
    const sorted = S.CLUSTERS.map(c => ({ c, n: defaultRes.counts[c.id] }))
      .sort((a, b) => b.n - a.n);
    $('#heroBars').innerHTML = sorted.map((x, i) =>
      '<div class="hb-row" style="--c:' + COLORS[x.c.id] + ';--i:' + i + '">' +
        '<span class="hb-name"><i class="hb-dot"></i>' + esc(x.c.zh) + '</span>' +
        '<span class="hb-track"><i class="hb-fill" style="--w:' + (x.n / max * 100).toFixed(1) + '%"></i></span>' +
        '<span class="hb-val">' + x.n + '</span>' +
      '</div>'
    ).join('');
    const best = defaultScored[0];
    const cat = OPPS[best.c.id].cat.split(' / ')[0];
    $('#heroTop').textContent = best.c.zh + ' → ' + cat;
    $('#heroScore').textContent = best.sc.toFixed(1);
  }

  /* ---------- 01 observe ---------- */
  function renderObserve() {
    const max = Math.max(1, ...S.CLUSTERS.map(c => defaultRes.counts[c.id]));
    const sorted = S.CLUSTERS.map(c => ({ c, n: defaultRes.counts[c.id] }))
      .sort((a, b) => b.n - a.n);
    $('#observeChart').innerHTML = sorted.map((x, i) => {
      const pct = Math.round(defaultRes.share[x.c.id] * 100);
      return '<div class="ch-row" style="--c:' + COLORS[x.c.id] + ';--i:' + i + '">' +
        '<span class="ch-rank">' + pad2(i + 1) + '</span>' +
        '<span class="ch-name"><i class="ch-dot"></i>' + esc(x.c.zh) + '</span>' +
        '<span class="ch-track"><i class="ch-fill" style="--w:' + (x.n / max * 100).toFixed(1) + '%"></i></span>' +
        '<span class="ch-val"><b>' + x.n + '</b>条 · ' + pct + '%</span>' +
      '</div>';
    }).join('');

    $('#clusterStrip').innerHTML = S.CLUSTERS.map(c =>
      '<div class="cl-card" style="--c:' + COLORS[c.id] + '">' +
        '<div class="cl-top"><i class="cl-dot"></i><b>' + esc(c.zh) + '</b><em>' + defaultRes.counts[c.id] + ' 条</em></div>' +
        '<div class="cl-kw" title="' + esc(c.kw.slice(0, 7).join(' / ')) + '">' + esc(c.kw.slice(0, 3).join(' · ')) + '</div>' +
      '</div>'
    ).join('');
  }

  /* ---------- 02 sorter ---------- */
  const kb = $('#s-knobs');
  if (kb) {
    kb.innerHTML = S.CLUSTERS.map(c => {
      const cells = ['sev', 'cover', 'small'].map(k => {
        const label = k === 'sev' ? '严重度' : k === 'cover' ? '免费替代覆盖度' : '可做小程度';
        return '<label class="knob">' +
          '<input type="range" min="0" max="1" step="0.05" value="' + K[c.id][k] + '" data-c="' + c.id + '" data-k="' + k + '" aria-label="' + esc(c.zh + ' ' + label) + '">' +
          '<output>' + K[c.id][k].toFixed(2) + '</output>' +
        '</label>';
      }).join('');
      return '<div class="knob-row" style="--c:' + COLORS[c.id] + '">' +
        '<div class="knob-name"><i></i><span>' + esc(c.zh) + '</span></div>' + cells +
      '</div>';
    }).join('');

    kb.addEventListener('input', e => {
      const t = e.target;
      if (!t.dataset || !t.dataset.c) return;
      K[t.dataset.c][t.dataset.k] = +t.value;
      const out = t.closest('.knob') && t.closest('.knob').querySelector('output');
      if (out) out.textContent = (+t.value).toFixed(2);
      if (last) print(last);
    });
  }

  let last = null;

  function print(res) {
    last = res;
    const slip = $('#s-slip');
    const mvp = $('#s-mvp');
    const miss = $('#s-miss');
    if (!res.total) {
      slip.innerHTML = '<div class="empty-state"><b>没有可分拣的内容</b><span>粘贴评论，每行一条，再按「打印小票」。</span></div>';
      mvp.hidden = true;
      mvp.innerHTML = '';
      miss.textContent = '';
      return;
    }

    const scored = scoreRows(res);
    const max = Math.max(1, ...S.CLUSTERS.map(c => res.counts[c.id]));
    const best = scored[0];
    const bestCat = OPPS[best.c.id].cat.split(' / ')[0];

    const bars = S.CLUSTERS.map((c, i) => {
      const n = res.counts[c.id];
      const pct = Math.round(res.share[c.id] * 100);
      return '<div class="ln cl" style="--c:' + COLORS[c.id] + ';--i:' + i + '">' +
        '<span class="cl-name"><i></i>' + esc(c.zh) + '</span>' +
        '<span class="bar"><i style="--w:' + (n / max * 100).toFixed(1) + '%"></i></span>' +
        '<span class="cl-num">' + n + ' · ' + pct + '%</span>' +
      '</div>';
    }).join('');

    const ranks = scored.map((x, i) =>
      '<div class="ln rk' + (i === 0 && x.sc > 0 ? ' is-top' : '') + '">' +
        '<span class="rk-name">' + (i + 1) + '. ' + esc(x.c.zh) + ' → ' + esc(OPPS[x.c.id].cat) + '</span>' +
        '<span class="rk-score">' + x.sc.toFixed(1) + '</span>' +
      '</div>'
    ).join('');

    const topwords = res.top.length
      ? '<div class="topwords"><span class="card-label">高频词</span>' +
        res.top.slice(0, 5).map(t => '<span class="kw-chip">' + esc(t.kw) + '<b>×' + t.n + '</b></span>').join('') +
        '</div>'
      : '';

    slip.innerHTML =
      '<div class="result-head">' +
        '<div><span class="card-label">分拣结果</span><h3>抱怨分布与机会</h3></div>' +
        '<div class="result-meta"><span class="chip">' + res.total + ' 条</span><span class="chip">未命中 ' + res.unmatched + ' 条</span></div>' +
      '</div>' +
      '<div class="result-grid">' +
        '<div class="result-bars">' + bars + '</div>' +
        '<div class="result-rank">' +
          '<div class="rank-head"><span class="card-label">机会分排序</span>' +
            (best.sc > 0 ? '<span class="stampx">先做：' + esc(bestCat) + '</span>' : '') +
          '</div>' + ranks +
        '</div>' +
      '</div>' + topwords;

    const o = OPPS[best.c.id];
    if (best.sc > 0) {
      mvp.hidden = false;
      mvp.innerHTML =
        '<div class="mvp-head"><span class="card-label">最小可验证产品</span>' +
          '<span class="chip" style="color:' + COLORS[best.c.id] + ';border-color:' + COLORS[best.c.id] + '44;background:' + COLORS[best.c.id] + '14">' + esc(best.c.zh) + '</span>' +
        '</div>' +
        '<h3>' + esc(o.cat) + '</h3>' +
        '<p class="mvp-score">机会分 <b>' + best.sc.toFixed(1) + '</b> · 当前输入中的最高机会</p>' +
        '<ul>' + o.mvp.map(m => '<li>' + esc(m) + '</li>').join('') + '</ul>' +
        '<div class="mvp-foot">' +
          '<div><small>验证点</small><span>' + esc(o.check) + '</span></div>' +
          '<div><small>已有免费替代</small><span>' + esc(o.free) + '（来源：原始对话，未独立核验）</span></div>' +
        '</div>';
    } else {
      mvp.hidden = true;
      mvp.innerHTML = '';
    }

    const missed = res.rows.filter(r => !r.hits.length).map(r => r.line);
    miss.innerHTML = missed.length
      ? '<b>未命中的行（建议人工看一眼，必要时补词典）：</b><br>' + missed.slice(0, 12).map(esc).join('<br>')
      : '';
  }

  const commentInput = $('#s-in');
  function updateInputCount() {
    const n = commentInput.value.split(/\r?\n/).filter(x => x.trim()).length;
    const badge = $('#inputCount');
    if (badge) badge.textContent = n + ' 行';
  }
  function runSort() {
    print(S.analyze(commentInput.value));
    updateInputCount();
  }

  if (commentInput) {
    $('#s-run').addEventListener('click', runSort);
    $('#s-sample').addEventListener('click', () => { commentInput.value = DEFAULT_TEXT; runSort(); });
    $('#s-clear').addEventListener('click', () => { commentInput.value = ''; runSort(); });
    $('#s-csv').addEventListener('click', () => {
      const res = S.analyze(commentInput.value);
      const blob = new Blob(['\ufeff' + S.toCSV(res)], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'complaints-sorted.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
    });
    commentInput.addEventListener('input', updateInputCount);
    commentInput.value = DEFAULT_TEXT;
  }

  const knobsToggle = $('#knobs-toggle');
  const knobsPanel = $('#s-knobs-panel');
  if (knobsToggle && knobsPanel) {
    knobsToggle.addEventListener('click', () => {
      const open = knobsToggle.getAttribute('aria-expanded') === 'true';
      knobsToggle.setAttribute('aria-expanded', String(!open));
      knobsPanel.hidden = open;
    });
  }

  /* ---------- 03 opportunity cards ---------- */
  function renderOpps() {
    const grid = $('#oppsGrid');
    if (!grid) return;
    grid.innerHTML = defaultScored.map((x, i) => {
      const c = x.c;
      const o = OPPS[c.id];
      const badges = [];
      if (i === 0) badges.push('<span class="opp-badge warm">示例最高分</span>');
      if (c.id === 'privacy') badges.push('<span class="opp-badge cool">pdf-lib 已实测</span>');
      if (c.id === 'price') badges.push('<span class="opp-badge">免费替代：Loop（Android）</span>');
      const metrics = [
        ['严重度', o.sev],
        ['免费覆盖', o.cover],
        ['可做小', o.small]
      ].map(([label, val], mi) =>
        '<div class="opp-metric" title="' + label + '（建议值）">' +
          '<span>' + label + '</span>' +
          '<span class="opp-metric-track"><i style="--w:' + Math.round(val * 100) + '%;--i:' + (i + mi) + '"></i></span>' +
          '<b>' + val.toFixed(2) + '</b>' +
        '</div>'
      ).join('');
      return '<article class="opp-card' + (i === 0 ? ' is-top' : '') + (c.id === 'privacy' ? ' is-chosen' : '') + '" style="--c:' + COLORS[c.id] + ';--d:' + i + '">' +
        '<div class="opp-top"><span class="opp-cluster"><i></i>' + esc(c.zh) + '</span><span class="opp-score">' + x.sc.toFixed(1) + '<small>分</small></span></div>' +
        '<h3>' + esc(o.cat) + '</h3>' +
        '<div class="opp-badges">' + badges.join('') + '</div>' +
        '<div class="opp-metrics">' + metrics + '</div>' +
        '<ul class="opp-mvp">' + o.mvp.map(m => '<li>' + esc(m) + '</li>').join('') + '</ul>' +
        '<div class="opp-foot">' +
          '<div><small>验证点</small><span>' + esc(o.check) + '</span></div>' +
          '<div><small>免费替代</small><span>' + esc(o.free) + '</span></div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  /* ---------- 04 global repo constellation ---------- */
  function renderGlobal() {
    if (!GLOBAL) return;
    const totalStarsEl = $('#repoTotalStars');
    if (totalStarsEl) totalStarsEl.textContent = (GLOBAL.totalStars / 10000).toFixed(1) + ' 万';
    const totalCountEl = $('#repoTotalCount');
    if (totalCountEl) totalCountEl.textContent = GLOBAL.totalRepos;

    const tabs = $('#trackTabs');
    const grid = $('#repoGrid');
    const note = $('#repoNote');
    if (!tabs || !grid) return;

    function countFor(id) {
      return id === 'all' ? GLOBAL.repos.length : GLOBAL.repos.filter(r => r.track === id).length;
    }
    tabs.innerHTML = GLOBAL.tracks.map(t =>
      '<button type="button" data-track="' + t.id + '" class="' + (t.id === 'all' ? 'is-active' : '') + '" aria-pressed="' + (t.id === 'all') + '">' +
        (t.id !== 'all' ? '<i class="tab-dot" style="--tc:' + TRACK_COLORS[t.id] + '"></i>' : '') +
        esc(t.zh) + '<span class="tab-count">' + countFor(t.id) + '</span>' +
      '</button>'
    ).join('');

    let activeTrack = 'all';
    function badgeClass(badge) {
      if (badge === '实测通过') return 'badge-pass';
      if (badge === '实测受限') return 'badge-limited';
      if (badge === '全球参考') return 'badge-global';
      return '';
    }
    function draw() {
      const repos = GLOBAL.repos
        .filter(r => activeTrack === 'all' || r.track === activeTrack)
        .slice()
        .sort((a, b) => b.stars - a.stars);
      grid.innerHTML = repos.map((r, i) => {
        const verified = r.verified
          ? '<span class="repo-score">核验 ' + r.verified.score + '</span>'
          : '';
        return '<a class="repo-card" href="' + esc(r.url) + '" target="_blank" rel="noopener" style="--tc:' + TRACK_COLORS[r.track] + ';--d:' + (i % 8) + '">' +
          '<div class="repo-top">' +
            '<img src="' + esc(r.avatar) + '" alt="" width="27" height="27" loading="lazy">' +
            '<div class="repo-id"><b>' + esc(r.name) + '</b><span>' + esc(r.owner) + '</span></div>' +
            '<span class="repo-badge ' + badgeClass(r.badge) + '">' + esc(r.badge) + '</span>' +
          '</div>' +
          '<p>' + esc(r.zh) + '</p>' +
          '<div class="repo-meta">' +
            '<span class="repo-stars"><svg class="ico"><use href="#i-star"/></svg>' + fmt(r.stars) + '</span>' +
            '<span>' + esc(LIC_OVERRIDE[r.full] || r.license) + '</span>' + verified +
          '</div>' +
        '</a>';
      }).join('');
      const sum = repos.reduce((s, r) => s + r.stars, 0);
      if (note) {
        note.textContent = '当前显示 ' + repos.length + ' / ' + GLOBAL.totalRepos + ' 个项目 · 合计 ' + fmt(sum) +
          ' stars · stars、许可证与最近更新时间由 GitHub REST API 于 ' + GLOBAL.fetchedAt +
          ' 实时读取；星数会继续变化。点击卡片打开对应仓库。';
      }
    }

    tabs.addEventListener('click', e => {
      const btn = e.target.closest('button[data-track]');
      if (!btn) return;
      activeTrack = btn.dataset.track;
      $$('button[data-track]', tabs).forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      draw();
    });
    draw();
  }

  /* ---------- 05 verification table ---------- */
  function renderVerify() {
    const tbody = $('#verifyTable');
    if (!tbody || !GLOBAL) return;
    function statusClass(s) {
      if (s === '实测通过') return 'status-pass';
      if (s === '实测受限') return 'status-limited';
      if (s === '官方演示可见') return 'status-demo';
      return 'status-neutral';
    }
    const rows = GLOBAL.repos
      .filter(r => r.verified)
      .slice()
      .sort((a, b) => a.verified.rank - b.verified.rank);
    tbody.innerHTML = rows.map(r => {
      const v = r.verified;
      const lic = LIC_OVERRIDE[r.full] || r.license;
      return '<tr>' +
        '<td class="t-rank">' + pad2(v.rank) + '</td>' +
        '<td><span class="t-repo"><img src="' + esc(r.avatar) + '" alt="" width="21" height="21" loading="lazy">' + esc(r.full) + '</span></td>' +
        '<td class="t-stars">' + fmt(r.stars) + '</td>' +
        '<td class="t-lic">' + esc(lic) + '</td>' +
        '<td><div class="t-score"><span class="t-score-bar"><i style="--w:' + v.score + '%"></i></span><b>' + v.score + '</b></div></td>' +
        '<td><span class="status-pill ' + statusClass(v.status) + '">' + esc(v.status) + '</span></td>' +
        '<td><span class="t-use">' + esc(v.use) + '</span></td>' +
      '</tr>';
    }).join('');
  }

  /* ---------- reveal + counters ---------- */
  function initReveal() {
    const els = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || reducedMotion) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    els.forEach(el => io.observe(el));
  }

  function initCounters() {
    if (reducedMotion || !('IntersectionObserver' in window)) return;
    const els = $$('[data-count]');
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        io.unobserve(el);
        const target = +el.dataset.count;
        const start = performance.now();
        const dur = 850;
        function tick(now) {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    els.forEach(el => io.observe(el));
  }

  /* ---------- deck dock, nav state, mobile menu ---------- */
  function initDeck() {
    const slides = $$('[data-slide]');
    if (!slides.length) return;
    const nav = $('#siteNav');
    const bar = $('#scrollBar');
    const navLinks = $$('.nav-links a[data-nav]');
    const prevBtn = $('#deckPrev');
    const nextBtn = $('#deckNext');
    const curEl = $('#deckCurrent');
    const labelEl = $('#deckLabel');
    let current = 0;

    function setCurrent(i) {
      current = i;
      if (curEl) curEl.textContent = pad2(i);
      if (labelEl) labelEl.textContent = slides[i].dataset.label || '';
      const activeId = slides[i].id;
      navLinks.forEach(a => a.classList.toggle('is-active', a.dataset.nav === activeId));
    }
    function go(i) {
      const idx = Math.max(0, Math.min(slides.length - 1, i));
      const top = slides[idx].getBoundingClientRect().top + window.pageYOffset - 58;
      window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
    function update() {
      const y = window.scrollY || window.pageYOffset || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0) + ')';
      if (nav) nav.classList.toggle('is-scrolled', y > 24);
      const line = y + window.innerHeight * 0.38;
      let idx = 0;
      slides.forEach((s, i) => {
        const top = s.getBoundingClientRect().top + y;
        if (top <= line) idx = i;
      });
      if (idx !== current) setCurrent(idx);
    }
    if (prevBtn) prevBtn.addEventListener('click', () => go(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => go(current + 1));
    window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update);
    update();

    document.addEventListener('keydown', e => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
    });
  }

  function initMobileMenu() {
    const toggle = $('#navToggle');
    const menu = $('#mobileMenu');
    if (!toggle || !menu) return;
    function close() {
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '打开目录');
      menu.hidden = true;
    }
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      if (open) { close(); return; }
      toggle.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', '关闭目录');
      menu.hidden = false;
    });
    menu.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---------- boot ---------- */
  renderHero();
  renderObserve();
  renderOpps();
  renderGlobal();
  renderVerify();
  initReveal();
  initCounters();
  initDeck();
  initMobileMenu();
  runSort();
})();
