/* 机会卡：严重度/覆盖度/可做小均为建议值（推断）；免费替代来自用户 Grok 对话，未独立核验 */
var OPPS = {
 "complex": {
  "cat": "极简待办 / 轻量笔记",
  "sev": 0.6,
  "cover": 0.85,
  "small": 0.9,
  "mvp": [
   "今日视图 + 一键添加",
   "纯本地存储，打开即用",
   "不做数据库、模板、协作"
  ],
  "check": "新用户 1 分钟内建好第一个任务（建议值）",
  "free": "系统提醒事项、Google Keep、Obsidian"
 },
 "price": {
  "cat": "习惯追踪",
  "sev": 0.9,
  "cover": 0.6,
  "small": 0.9,
  "mvp": [
   "本地存储，20+ 个习惯不设限",
   "补录昨天、连续天数",
   "无广告、无订阅；可选一次性买断增强包"
  ],
  "check": "7–14 天内不撞墙、不流失（建议值）",
  "free": "Loop Habit Tracker（Android，开源）"
 },
 "ads": {
  "cat": "记账 / 计时类小工具",
  "sev": 0.7,
  "cover": 0.7,
  "small": 1,
  "mvp": [
   "单一功能单页",
   "零广告，页面写明收入来源",
   "离线可用"
  ],
  "check": "与带广告竞品对比的完成时间（建议值：快 30%）",
  "free": "系统自带工具、开源小应用"
 },
 "privacy": {
  "cat": "本地 PDF 合并 / 截图打码",
  "sev": 1,
  "cover": 0.7,
  "small": 0.8,
  "mvp": [
   "浏览器内合并、拆分、重排（pdf-lib 已实测）",
   "不上传、无账号、无水印",
   "断网自测说明"
  ],
  "check": "30 秒内完成一次合并，文件不出设备（建议值）",
  "free": "PDF24、Stirling-PDF、BentoPDF"
 },
 "tedious": {
  "cat": "免注册的单步工具",
  "sev": 0.7,
  "cover": 0.6,
  "small": 1,
  "mvp": [
   "打开即用，不注册",
   "一屏完成，最多 3 步",
   "可导出到本地文件"
  ],
  "check": "首个任务完成步骤数 ≤ 3（建议值）",
  "free": "各类在线工具（多数要注册）"
 },
 "offline": {
  "cat": "本地优先笔记 / 剪贴板",
  "sev": 0.8,
  "cover": 0.8,
  "small": 0.6,
  "mvp": [
   "PWA 离线可用",
   "本地文件存储，可导出 Markdown",
   "无遥测"
  ],
  "check": "断网状态下全部核心功能可用",
  "free": "Obsidian、Joplin、Maccy、CopyQ"
 }
};
if (typeof module !== 'undefined') module.exports = OPPS;
