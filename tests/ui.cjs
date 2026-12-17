// node tests/ui.cjs <url>  — 分拣机与页面交互测试
// 依赖 playwright：可全局安装后 NODE_PATH=$(npm root -g) node tests/ui.cjs http://127.0.0.1:8123/
const fs = require('fs');
const { chromium } = require('playwright');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser'
].filter(Boolean);

function launchOptions() {
  for (const executablePath of CHROME_CANDIDATES) {
    if (fs.existsSync(executablePath)) return { executablePath, headless: true };
  }
  return { headless: true };
}

(async () => {
  const url = process.argv[2];
  if (!url) throw new Error('usage: node tests/ui.cjs <url>');
  const out = [];
  const t = (name, cond) => out.push((cond ? 'PASS ' : 'FAIL ') + name);
  const browser = await chromium.launch(launchOptions());
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(url, { waitUntil: 'networkidle' });

  // Initial render
  t('载入示例后打印 30 条', (await p.textContent('#s-slip')).includes('30 条'));
  t('6 条计数行', await p.$$eval('#s-slip .ln.cl', l => l.length) === 6);
  t('MVP 卡显示', await p.isVisible('#s-mvp'));
  t('红章写明品类', (await p.textContent('.stampx')).trim().startsWith('先做：'));
  t('首屏示例图渲染 6 条', await p.$$eval('#heroBars .hb-row', l => l.length) === 6);
  t('观察图表渲染 6 条', await p.$$eval('#observeChart .ch-row', l => l.length) === 6);
  t('机会卡渲染 6 张', await p.$$eval('#oppsGrid .opp-card', l => l.length) === 6);
  t('全球项目渲染 23 张', await p.$$eval('#repoGrid .repo-card', l => l.length) === 23);
  t('核验表渲染 14 行', await p.$$eval('#verifyTable tr', l => l.length) === 14);

  // Coefficient drawer
  t('系数面板默认收起', await p.getAttribute('#knobs-toggle', 'aria-expanded') === 'false');
  await p.click('#knobs-toggle');
  t('点击后系数面板展开', await p.isVisible('#s-knobs-panel'));
  await p.click('#knobs-toggle');

  // Global filter
  await p.click('#trackTabs button[data-track="pdf"]');
  t('筛选「本地 PDF」显示 5 张', await p.$$eval('#repoGrid .repo-card', l => l.length) === 5);
  await p.click('#trackTabs button[data-track="all"]');
  t('切回「全部」显示 23 张', await p.$$eval('#repoGrid .repo-card', l => l.length) === 23);

  // Deck navigation
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(350);
  const deckBefore = (await p.textContent('#deckCurrent')).trim();
  await p.click('#deckNext');
  await p.waitForTimeout(900);
  const deckAfter = (await p.textContent('#deckCurrent')).trim();
  t('幻灯片下一页更新计数', deckBefore === '00' && deckAfter !== deckBefore);

  // Offline privacy promise
  const reqs = [];
  p.on('request', r => reqs.push(r.url()));
  await ctx.setOffline(true);
  await p.fill('#s-in', '订阅太贵还自动续费\n广告太多关不掉\n必须联网，地铁里用不了\n没有广告，很好用');
  await p.click('#s-run');
  t('断网下仍能分拣（4 条）', (await p.textContent('#s-slip')).includes('4 条'));
  t('否定句进入未命中', (await p.textContent('#s-miss')).includes('没有广告'));
  t('分拣过程零网络请求', reqs.length === 0);
  await ctx.setOffline(false);

  // Coefficients recalculate
  const before = await p.textContent('#s-slip');
  await p.$eval('input[data-c=price][data-k=cover]', e => {
    e.value = '1';
    e.dispatchEvent(new Event('input', { bubbles: true }));
  });
  const after = await p.textContent('#s-slip');
  t('拖动覆盖度=1 后机会分变化', before !== after);
  t('订阅机会分变为 0.0', /订阅昂贵 → 习惯追踪\s*0\.0/.test(after.replace(/\s+/g, ' ')));

  // CSV export
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#s-csv')]);
  t('导出 CSV', dl.suggestedFilename() === 'complaints-sorted.csv');

  // Clear + XSS
  await p.click('#s-clear');
  t('清空后提示无内容', (await p.textContent('#s-slip')).includes('没有可分拣'));
  await p.fill('#s-in', '<img src=x onerror=alert(1)>');
  await p.click('#s-run');
  t('输入里的 HTML 不被执行', await p.$('#s-miss img') === null);
  t('无控制台错误', errs.length === 0);

  // Mobile overflow
  const m = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await m.goto(url, { waitUntil: 'networkidle' });
  t('手机端无横向滚动', await m.evaluate(() => document.documentElement.scrollWidth <= 392));
  t('手机端分拣结果仍显示 6 条', await m.$$eval('#s-slip .ln.cl', l => l.length) === 6);

  await browser.close();
  const pass = out.filter(x => x.startsWith('PASS')).length;
  console.log(out.join('\n'));
  console.log('RESULT ' + pass + '/' + out.length);
  if (errs.length) console.log('errors:', errs);
  const file = 'ui_result' + (url.includes('github.io') ? '_live' : '') + '.json';
  fs.writeFileSync(__dirname + '/' + file, JSON.stringify({ url, at: new Date().toISOString(), pass, total: out.length, out }, null, 2));
  process.exit(pass === out.length ? 0 : 1);
})().catch(err => { console.error(err); process.exit(1); });
