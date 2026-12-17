const S = require('../lib/sorter.js'); const SAMPLES = require('../data/samples.js');
let pass = 0, fail = 0; const log = [];
function t(name, cond) { if (cond) pass++; else fail++; log.push((cond ? 'PASS ' : 'FAIL ') + name); }
t('6 个聚类', S.CLUSTERS.length === 6);
let exact = 0; const miss = [];
for (const [line, exp] of SAMPLES) { const got = S.classify(line).map(h => h.id).sort().join('|'); const e = exp.split('|').filter(Boolean).sort().join('|'); if (got === e) exact++; else miss.push(line + ' => ' + got + ' (期望 ' + e + ')'); }
const acc = exact / SAMPLES.length;
t('示例集完全匹配率 ≥ 0.9（实际 ' + acc.toFixed(2) + '）', acc >= 0.9);
t('否定：没有广告 不算广告抱怨', !S.classify('没有广告，挺好').some(h => h.id === 'ads'));
t('否定：no ads 不算', !S.classify('no ads, simple').some(h => h.id === 'ads'));
t('空行返回空', S.classify('   ').length === 0);
t('多标签：取消订阅藏得深', S.classify('取消订阅找不到取消入口').length >= 2);
t('中英混合', S.classify('订阅太贵 and too many ads').map(h => h.id).join() === 'price,ads');
const res = S.analyze(SAMPLES.map(s => s[0]).join('\n'));
t('analyze 总数 = 样本数', res.total === SAMPLES.length);
t('analyze 未命中计数 ≥ 3（正面评价）', res.unmatched >= 3);
t('订阅为最高频聚类', Object.entries(res.counts).sort((a, b) => b[1] - a[1])[0][0] === 'price');
t('score 计算', S.score(0.5, 1, 0.2, 1) === 40);
t('score 免费替代全覆盖 → 0', S.score(0.5, 1, 1, 1) === 0);
t('CSV 转义引号', S.toCSV(S.analyze('he said "ads"')).includes('""ads""'));
t('引擎源码不含网络调用', !/fetch\(|XMLHttpRequest|navigator\.sendBeacon|WebSocket/.test(require('fs').readFileSync(__dirname + '/../lib/sorter.js', 'utf8')));
console.log(miss.join('\n')); console.log(log.join('\n')); console.log('RESULT ' + pass + '/' + (pass + fail));
require('fs').writeFileSync(__dirname + '/unit_result.json', JSON.stringify({ pass, total: pass + fail, acc, miss, log }, null, 2));
process.exit(fail ? 1 : 0);
