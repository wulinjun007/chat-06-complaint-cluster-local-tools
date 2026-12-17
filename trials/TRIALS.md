试跑时间 2026-12-17 14:27 上海时间，环境 Node v24，命令在 trials/ 下可复制重跑。

| 排名 | 仓库 | 试跑内容 | 结果 | 证据 |
|---|---|---|---|---|
| 1 | google-play-scraper（npm 10.1.4） | 安装、加载模块、检查 reviews / sort 接口 | **实测受限**：安装与接口都在（reviews、sort.NEWEST/RATING/HELPFULNESS）；**没有对 Google Play 发任何请求**——批量抓取第三方平台需要你确认条款与 robots.txt 后再做 | trials/t1_result.json |
| 2 | app-store-scraper（npm 0.18.0） | 同上，检查 reviews / ratings 接口 | **实测受限**：接口都在；未发请求；仓库最近提交 2025-07，维护偏慢 | trials/t2_result.json |
| 3 | pdf-lib（npm 1.17.1） | 本地生成两份 PDF（3 页 + 2 页），合并后把最后一页移到最前 | **实测通过**：5 页，45ms，全程无网络；pdftotext 确认首页为「B page 2」 | trials/t3_result.json、trials/out/merged.pdf |

受限项的可复制命令（需你确认合规后自己运行；每次请求间隔 ≥3 秒，建议值）：

```bash
cd trials && npm i google-play-scraper app-store-scraper
node -e "import('google-play-scraper').then(async m=>{const g=m.default;const r=await g.reviews({appId:'<应用包名>',lang:'zh',country:'cn',sort:g.sort.NEWEST,num:100});console.log(r.data.length)})"
node -e "import('app-store-scraper').then(async m=>{const s=m.default;const r=await s.reviews({id:<应用数字ID>,country:'cn',sort:s.sort.RECENT,page:1});console.log(r.length)})"
```

拿到评论后，复制 text 字段一行一条粘进分拣机即可。