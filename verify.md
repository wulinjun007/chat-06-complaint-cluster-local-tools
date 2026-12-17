# 验证记录

更新于 2026-12-17（改版后复测）。本节只放验证结果，命令都可复制重跑；首轮记录保留在 git 历史中。

| 项 | 结果 | 命令 / 证据 |
|---|---|---|
| 引擎单测 | 14 / 14 通过 | `node tests/sorter.test.cjs` → `tests/unit_result.json` |
| 交互测试（本地） | 25 / 25 通过 | `NODE_PATH=$(npm root -g) node tests/ui.cjs http://127.0.0.1:8123/` → `tests/ui_result.json` |
| 交互测试（线上） | 25 / 25 通过 | 同一套脚本对线上地址复测 → `tests/ui_result_live.json` |
| 隐私承诺 | 断网仍可完成分拣 | 4 行输入分拣成功、否定句进入未命中、分拣过程 0 网络请求 |
| 移动端 | 390px 无横向滚动 | `documentElement.scrollWidth === 390`，分拣结果仍显示 6 行 |
| Top3 试跑 t1（google-play-scraper） | 实测受限 | `trials/t1_result.json` |
| Top3 试跑 t2（app-store-scraper） | 实测受限 | `trials/t2_result.json` |
| Top3 试跑 t3（pdf-lib） | 实测通过 · 5 页 / 45ms / 无网络 | `trials/t3_result.json` |
| 外部项目数据 | 23 个 GitHub 项目 · 14 个仓库核验 | GitHub REST API 于 2026-12-17 读取 → `data/global.js`、`samples/verified-repos.json` |
| 部署 | main 与 gh-pages 同内容 | GitHub Pages 从 `gh-pages` 根目录发布（含 `.nojekyll`）；哈希见 `git log` |

## 线上静态资源

```
# curl -sI，2026-12-17 改版后
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/index.html
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/styles.css
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/app.js
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/report.html
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/report.css
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/DESIGN_NOTES.md
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/lib/sorter.js
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/data/global.js
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/data/opps.js
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/data/samples.js
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/media/favicon.svg
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/samples/verified-repos.json
```

## 说明

- 改版后首页视觉全部由 CSS / 内联 SVG / 本地头像生成，不再使用 AI 生成插图；旧版两张示意图仅作为归档留在 `media/`。
- 页面不请求任何外部字体、CDN 或统计脚本；分拣引擎 `lib/sorter.js` 零网络调用。
- stars、许可证为 2026-12-17 的 GitHub 快照；机会系数、评分、MVP 验证阈值均为建议值 / 推断。
- 详细设计准则见 `DESIGN_NOTES.md`；试跑详情见 `trials/TRIALS.md`。
- `trials/node_modules` 未推送；重跑请先 `npm i`。
