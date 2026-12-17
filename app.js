(function(){
const S = window.Sorter, $ = s => document.querySelector(s);
const K = {}; S.CLUSTERS.forEach(c => { const o = OPPS[c.id]; K[c.id] = { sev: o.sev, cover: o.cover, small: o.small }; });
const kb = $('#s-knobs');
const SHORT = { complex: '复杂', price: '订阅', ads: '广告', privacy: '隐私', tedious: '繁琐', offline: '缺本地' };
kb.innerHTML = S.CLUSTERS.map(c => '<tr><td title="' + c.zh + '">' + SHORT[c.id] + '</td>' + ['sev', 'cover', 'small'].map(k => '<td><input type="range" min="0" max="1" step="0.05" value="' + K[c.id][k] + '" data-c="' + c.id + '" data-k="' + k + '" aria-label="' + c.zh + ' ' + k + '"> <output>' + K[c.id][k].toFixed(2) + '</output></td>').join('') + '</tr>').join('');
kb.addEventListener('input', e => { const t = e.target; if (!t.dataset.c) return; K[t.dataset.c][t.dataset.k] = +t.value; t.nextElementSibling.textContent = (+t.value).toFixed(2); if (last) print(last); });
let last = null;
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function print(res) {
  last = res;
  if (!res.total) { $('#s-slip').innerHTML = '<div class="ttl">— 没有可分拣的内容 —</div>'; $('#s-mvp').hidden = true; $('#s-miss').textContent = ''; return; }
  const scored = S.CLUSTERS.map(c => ({ c, n: res.counts[c.id], share: res.share[c.id], sc: S.score(res.share[c.id], K[c.id].sev, K[c.id].cover, K[c.id].small) })).sort((a, b) => b.sc - a.sc || b.n - a.n);
  const max = Math.max(1, ...scored.map(x => x.n));
  const best = scored[0];
  let h = '<div class="ttl">抱 怨 分 拣 单</div><div class="ln"><span>评论</span><span>' + res.total + ' 条</span></div><div class="ln"><span>未命中（可能是夸奖/其它）</span><span>' + res.unmatched + ' 条</span></div><hr>';
  h += S.CLUSTERS.map(c => { const n = res.counts[c.id]; return '<div class="ln cl' + (c.id === best.c.id && best.sc > 0 ? ' top' : '') + '"><span>' + c.zh + '</span><span class="bar"><i style="width:' + Math.round(100 * n / max) + '%"></i></span><span>' + n + ' · ' + Math.round(100 * res.share[c.id]) + '%</span></div>'; }).join('');
  h += '<hr><div class="ln"><span><b>机会分排序</b></span><span></span></div>' + scored.map((x, i) => '<div class="ln"><span>' + (i + 1) + '. ' + x.c.zh + ' → ' + OPPS[x.c.id].cat + '</span><span>' + x.sc.toFixed(1) + '</span></div>').join('');
  if (res.top.length) h += '<hr><div class="ln"><span><b>高频词</b></span><span></span></div>' + res.top.slice(0, 5).map(t => '<div class="ln"><span>「' + esc(t.kw) + '」</span><span>×' + t.n + '</span></div>').join('');
  if (best.sc > 0) h += '<div style="height:40px"></div><div class="stampx">先做：' + OPPS[best.c.id].cat.split(' / ')[0] + '</div>';
  $('#s-slip').innerHTML = h;
  const o = OPPS[best.c.id];
  if (best.sc > 0) { $('#s-mvp').hidden = false; $('#s-mvp').innerHTML = '<h4>最小可验证产品：' + o.cat + '</h4><div>针对「' + best.c.zh + '」，机会分 ' + best.sc.toFixed(1) + '</div><ul>' + o.mvp.map(m => '<li>' + m + '</li>').join('') + '</ul><div style="margin-top:6px">验证点：' + o.check + '</div><div style="color:var(--fade);font-size:12px;margin-top:4px">已有免费替代：' + o.free + '（来源：用户 Grok 对话，未独立核验）</div>'; }
  else $('#s-mvp').hidden = true;
  const miss = res.rows.filter(r => !r.hits.length).map(r => r.line);
  $('#s-miss').innerHTML = miss.length ? '未命中的行（建议人工看一眼，必要时补词典）：<br>' + miss.slice(0, 12).map(esc).join('<br>') : '';
}
function run() { print(S.analyze($('#s-in').value)); }
$('#s-run').onclick = run;
$('#s-sample').onclick = () => { $('#s-in').value = SAMPLES.map(s => s[0]).join('\n'); run(); };
$('#s-clear').onclick = () => { $('#s-in').value = ''; run(); };
$('#s-csv').onclick = () => { const res = S.analyze($('#s-in').value); const b = new Blob(['\ufeff' + S.toCSV(res)], { type: 'text/csv' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'complaints-sorted.csv'; a.click(); };
$('#s-in').value = SAMPLES.map(s => s[0]).join('\n'); run();
})();
