# 对话 06｜用户抱怨聚类与本地小工具机会 · 抱怨小票

把差评粘进来，本地分成 6 类抱怨、算机会分，再把最值得做的那个小工具写成一张可验证的范围卡。不上传、断网可用。

- 在线：https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/
- 完整报告底稿：[report.html](report.html)（也可读 [report.md](report.md)，验证锚点 `#verify`）
- 设计基准：[DESIGN_NOTES.md](DESIGN_NOTES.md)（Craft 50：对照 GitHub 高星设计系统与 Apple HIG 的 50 条落地准则）
- 去 AI 味记录：[iterations/ROUND_LOG.md](iterations/ROUND_LOG.md)
- 试跑记录：[trials/TRIALS.md](trials/TRIALS.md)

## 这次改版

主站从「热敏小票长报告」重构为深色 Apple Keynote × Bento 幻灯片体验：

1. **封面**：观点先行，右侧示例小票实时读取分拣引擎的 30 条样本结果。
2. **观察**：6 类抱怨的横向条形图、最高占比、未命中正面评价与评论原话。
3. **分拣机**：粘贴评论每行一条 → 本地分拣 → 机会分排序 → MVP 范围卡；可展开 6×3 系数滑块，支持导出 CSV。
4. **机会**：报告结论（本地 PDF 合并 / 重排）+ 6 张机会卡（默认系数按机会分排序）。
5. **全球坐标**：3 条全球信号（Ink & Switch 本地优先、RevenueCat 订阅报告、GitHub 实时星数）+ 23 个真实 GitHub 项目，按 4 条路线筛选。
6. **仓库核验**：Top 3 试跑卡 + 14 个仓库加权总分表。
7. **完整报告**：十项章节入口 + 完整报告 / Markdown / 迭代记录 / 源码链接。

## 本地运行与验证

```bash
# 1. 起本地静态服务
python3 -m http.server 8123 --bind 127.0.0.1
# 打开 http://127.0.0.1:8123/

# 2. 引擎单测（14 项）
node tests/sorter.test.cjs

# 3. 交互测试（25 项；需 playwright，可全局安装）
NODE_PATH=$(npm root -g) node tests/ui.cjs http://127.0.0.1:8123/
```

部署：`main` 与 `gh-pages` 保持同一份内容，GitHub Pages 只从 `gh-pages` 根目录发布（含 `.nojekyll`）。

## 数据与边界

- 分拣引擎 `lib/sorter.js` 零网络调用；示例评论 `data/samples.js` 为自写，不是真实用户评论。
- GitHub 项目快照 `data/global.js` 由 GitHub REST API 于 2026-12-17 读取（stars、许可证、状态）；头像存于 `media/avatars/`。
- 机会系数、评分、MVP 验证阈值均为建议值 / 推断；外部报告仅引用页面原文并附链接。
- 旧版 AI 生成插图仍留在 `media/` 作为归档，新首页不再使用；视觉全部由代码生成。
- 代码 MIT。
