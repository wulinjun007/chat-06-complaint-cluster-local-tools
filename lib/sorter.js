/* 抱怨分拣引擎（原创，MIT）：全部在本地运行，不发任何网络请求。 */
(function (root) {
  const CLUSTERS = [
    { id: 'complex', zh: '功能过度复杂', kw: ['复杂', '臃肿', '太多功能', '学不会', '学习成本', '找不到功能', '功能太多', '界面乱', '启动慢', '卡顿', 'bloat', 'complicated', 'too many features', 'confusing', 'cluttered', 'slow to start', 'learning curve', 'overkill'] },
    { id: 'price', zh: '订阅昂贵', kw: ['订阅', '续费', '扣费', '太贵', '付费墙', '会员', '退款', '试用', '涨价', '收费', 'subscription', 'paywall', 'charged', 'refund', 'trial', 'expensive', 'price', 'renew', 'per month', 'premium'] },
    { id: 'ads', zh: '广告过多', kw: ['广告', '弹窗', '开屏', '全屏广告', '关不掉', 'ads', 'ad', 'advert', 'adverts', 'popup', 'pop-up', 'banner'] },
    { id: 'privacy', zh: '隐私顾虑', kw: ['隐私', '上传', '权限', '追踪', '收集', '卖数据', '云端', '泄露', 'cloud-only', 'privacy', 'upload', 'tracking', 'tracker', 'permission', 'data collection', 'sells data', 'telemetry'] },
    { id: 'tedious', zh: '操作繁琐', kw: ['繁琐', '步骤', '麻烦', '每次都要', '注册', '登录', '取消不了', '找不到取消', '设置', '点好几次', 'tedious', 'too many steps', 'sign up', 'login', 'account required', 'hard to cancel', 'clicks'] },
    { id: 'offline', zh: '缺少本地版本', kw: ['离线', '断网', '本地', '必须联网', '没网', '桌面版', '自托管', '云端', '只能在线', 'cloud-only', 'offline', 'local', 'internet required', 'no desktop', 'self-host', 'requires connection'] }
  ];
  // 否定/正面短语：命中时不计为抱怨（例如「没有广告」「no ads」是夸奖）
  const NEG = ['没有广告', '无广告', '不用登录', '无需注册', '不用注册', '支持离线', '可以离线', '完全本地', '不上传', '免费且', 'no ads', 'ad-free', 'no account', 'works offline', 'no subscription', 'not uploaded'];

  function norm(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }

  // 英文关键词按词边界匹配（否则 uploads 会命中 ads）；中文按子串
  function has(s, w) {
    w = w.trim();
    if (/^[a-z0-9 -]+$/.test(w)) return new RegExp('(^|[^a-z])' + w.replace(/[-]/g, '\-') + '($|[^a-z])').test(s);
    return s.includes(w);
  }

  function classify(line) {
    let s = norm(line); if (!s) return [];
    for (const n of NEG) s = s.split(n).join(' ');
    const hits = [];
    for (const c of CLUSTERS) { const k = c.kw.filter(w => has(s, w)); if (k.length) hits.push({ id: c.id, kw: k }); }
    return hits;
  }

  function analyze(text) {
    const lines = String(text || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    const counts = {}; CLUSTERS.forEach(c => { counts[c.id] = 0; });
    const kwFreq = {}; let unmatched = 0; const rows = [];
    for (const l of lines) {
      const h = classify(l); rows.push({ line: l, hits: h.map(x => x.id) });
      if (!h.length) unmatched++;
      for (const x of h) { counts[x.id]++; for (const k of x.kw) kwFreq[x.id + '|' + k] = (kwFreq[x.id + '|' + k] || 0) + 1; }
    }
    const total = lines.length;
    const top = Object.entries(kwFreq).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => ({ cluster: k.split('|')[0], kw: k.split('|')[1], n: v }));
    return { total, unmatched, counts, share: Object.fromEntries(CLUSTERS.map(c => [c.id, total ? counts[c.id] / total : 0])), top, rows };
  }

  // 机会分 = 抱怨占比 × 严重度 × (1 − 免费替代覆盖度) × 可做小程度；权重均为建议值
  function score(share, sev, freeCover, small) {
    const v = share * sev * (1 - freeCover) * small; return Math.round(v * 1000) / 10;
  }

  function toCSV(res) {
    const esc = s => '"' + String(s).replace(/"/g, '""') + '"';
    return ['line,clusters'].concat(res.rows.map(r => esc(r.line) + ',' + esc(r.hits.join('|')))).join('\n');
  }

  const api = { CLUSTERS, NEG, classify, analyze, score, toCSV };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Sorter = api;
})(typeof self !== 'undefined' ? self : this);
