更新于 2026-12-17 14:47 上海时间。本节只放验证结果，命令都可复制重跑。

| 项 | 结果 | 命令 / 证据 |
|---|---|---|
| 引擎单测 | 14 / 14 通过 | node tests/*.test.cjs → tests/unit_result.json |
| 交互测试（本地） | 14 / 14 通过 | node tests/ui.cjs http://localhost:PORT/ → tests/ui_result.json |
| 交互测试（线上） | 14 / 14 通过 | node tests/ui.cjs https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/ |
| Top3 试跑 t1（google-play-scraper） | 实测受限 | trials/t1_result.json |
| Top3 试跑 t2（app-store-scraper） | 实测受限 | trials/t2_result.json |
| Top3 试跑 t3（pdf-lib） | 实测通过 | trials/t3_result.json |
| 部署 | main 6509c97 · gh-pages 6509c97（首版；本节更新为第二次提交，哈希见 git log）（Pages 只从 gh-pages 提供，含 .nojekyll） | GitHub 连接器 pushFiles（整批一次提交，未逐文件上传） |

### curl HEAD

```
# curl -sI，2026-12-17 14:47 上海时间
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/.nojekyll
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/index.html
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/app.js
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/styles.css
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/report.md
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/README.md
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/LICENSE
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/iterations/ROUND_LOG.md
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/media/branches.svg
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/media/hero-ai.svg
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/media/sketch-ai.svg
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/media/repos/01.svg
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/samples/verified-repos.json
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/lib/sorter.js
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/data/opps.js
200 https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/data/samples.js
```

### 说明

- 插图为二进制 JPEG，连接器只能推送文本，所以把压缩后的图以 data URI 包进 media/hero-ai.svg、media/sketch-ai.svg（仍是同一张 AI 生成图）；原图与截图保留在本地 /workspace/chat-sites/06-complaint-cluster-local-tools/，没有上传。
- GitHub 读取（仓库核验）走连接器，无法直接套 shell 的 flock，改为同一单元内串行、每次间隔 ≥1.1 秒；推送期间由后台进程持有 /tmp/sidebiz-github.lock 与 /tmp/sidebiz-push.lock，浏览器测试套 /tmp/sidebiz-browser.lock。
- trials/node_modules 未推送；重跑请先 npm i。
