# 对话 06｜用户抱怨聚类与机会：「抱怨小票」— 完整报告

在线页面：https://wulinjun007.github.io/chat-06-complaint-cluster-local-tools/  
仓库：https://github.com/wulinjun007/chat-06-complaint-cluster-local-tools  
来源对话：用户 Grok 对话「用户抱怨产品问题聚类与机会分析」（导出于 /workspace/grok_chats/06.md）

> 对话里的统计（如“约 50% 投诉与定价相关”）和竞品描述，来源：用户 Grok 对话，未独立核验。本站没有抓取任何应用商店、扩展商店或评价平台；分拣器的示例评论是我自写的，不是真实用户评论。价格、阈值标「建议值」，判断标「推断」。时间均为上海时间。

## 01 需求重写

### 专家 4 问

| 问题 | 回答 |
|---|---|
| 抱怨从哪来才算数？ | 只算能回溯到原文的：应用商店 1–2 星评论、扩展商店差评、GitHub Issues 里带复现的反馈。二手文章里的“用户都说……”不算。Grok 回复里的比例没有附原文，只能当线索（推断）。 |
| 抱怨多 ≠ 机会大，差在哪？ | 还要看三件事：有没有免费且够好的替代（Loop、PDF24、Maccy 这类已经很强）；问题能不能用一个小工具解决；你能不能做出来并持续维护。所以分拣器在计数之外加了“免费替代覆盖度”和“可做小程度”两个系数（建议值）。 |
| 一个人低成本，先做哪一个？ | 以你的技能（交互、Figma、用 AI 做网页工具）看，浏览器里纯本地运行的小工具成本最低：PDF 合并 / 压缩、隐私安全的截图打码、习惯追踪网页版。桌面剪贴板需要原生开发，排后（推断）。 |
| 7 天看什么数决定继续？ | 只看两个：落地页“想要”按钮的点击数和留下的邮箱数（或小红书 / 即刻帖子里主动问“在哪下载”的人数）。阈值见 ④，都是建议值。 |

### 重写后的需求（①–⑤）

① 目标：从公开评价渠道里找出“被复杂、订阅、广告、隐私、繁琐、缺本地版”反复折磨的品类，挑一个能用更简单的本地工具解决的，做最小验证。  
② 范围：6 个抱怨聚类 × 6 个候选品类（习惯追踪、PDF 基础、极简待办、剪贴板、截图标注、轻量笔记）；每个品类列现有竞品、抱怨类型、免费替代、MVP 范围。  
③ 交付物：一个本地运行的「抱怨分拣机」（粘贴评论 → 6 类计数 → 机会分 → MVP 范围卡，可导出 CSV）；14 个开源仓库核验；本报告。  
④ 验收（建议值）：分拣器在自写示例集上完全匹配率 ≥ 0.9；否定句（“没有广告”）不误判；源码不含任何网络调用。商业验证：落地页 7 天 ≥ 30 次“想要”点击或 ≥ 10 个邮箱才继续。  
⑤ 约束与不做：不批量抓取任何第三方平台（需要时由你手动导出自己能看到的评论，或在遵守 robots.txt 与每站 ≤1 次 / 3 秒的前提下另行授权）；不收集用户数据；不做付费墙；不上架。

### 和 HMI 主线的关系

“从差评里找交互问题”就是车机体验拆解的日常工作：车主论坛、应用商店里的车机 App 差评，同样可以用这台分拣机先分类，再挑出交互层面能解决的。这次的方法可以直接迁到座舱体验评测（推断）。

## 02 年薪分层 AI 思维（全部为推断）

| 层级 | 怎么用 AI 做这件事 | 评估闭环 | 对抗检查 | 目标函数 |
|---|---|---|---|---|
| 30–80w | 手动复制几十条差评，让 AI 归类并总结 | 自己抽查 20 条，看归类对不对 | 让 AI 找出“看起来是抱怨其实是夸”的句子 | 一周内拿到一份可信的痛点清单 |
| 100–300w | 规则分拣（本站）+ 语义聚类（BERTopic）双轨，AI 只做命名与摘要 | 人工标注集做准确率；每周新评论自动重跑 | 换平台、换语言重测；故意塞入反讽句 | 痛点 → MVP 的转化周期 |
| 500w–千万 | 做“差评雷达”产品：订阅制给独立开发者推送品类机会 | 推送后 30 天内用户是否真的立项 / 收入 | 反向验证：被推荐的机会有没有被免费工具迅速填满 | 用户立项成功率 × 续费 |
| 上亿 | 评论数据 + 应用内行为数据形成品类级洞察平台，卖给工具公司与投资方 | 预测的品类增长是否兑现 | 数据合规审计、平台政策变化压力测试 | 预测准确度 × 数据合规可持续 |

注：层级只是思维方式对照，不代表收入。

## 03 GitHub 仓库核验

核验时间 2026-12-17 14:24 上海时间；通过 GitHub 连接器逐个读取仓库信息与最新提交，串行、间隔 ≥1.1 秒。NOASSERTION 的仓库另读了 LICENSE 原文。分数是我按本方向需要打的，属于推断。

权重：适配 40 / 协同 30 / 追踪恢复 20 / 维护许可 10。

| # | 仓库 | ★ | 许可证 | 最新提交（上海时间） | 适配/协同/追踪/维护 | 总分 | 标注 | 用途 | 说明 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | [facundoolano/google-play-scraper](https://github.com/facundoolano/google-play-scraper) | 3018 | MIT | 27d6af0 · 2026-10-18 07:37 | 36 / 22 / 14 / 9 | **81** | 实测受限 | 按应用抓取 Google Play 评论（排序、分页） | t1：安装成功，reviews/sort 接口存在；未对 Google Play 发请求 |
| 2 | [facundoolano/app-store-scraper](https://github.com/facundoolano/app-store-scraper) | 1452 | MIT | 05d59c1 · 2025-07-28 02:09 | 35 / 22 / 13 / 7 | **77** | 实测受限 | 抓取 App Store 评论与评分分布 | t2：安装成功，reviews/ratings 接口存在；未发请求；最近提交 2025-07 |
| 3 | [Hopding/pdf-lib](https://github.com/Hopding/pdf-lib) | 8723 | MIT | 93dd36e · 2021-11-12 08:13 | 34 / 24 / 12 / 4 | **74** | 实测通过 | 纯 JS 本地合并/拆分/重排 PDF，文件不出设备 | t3：两份 PDF 合并为 5 页并重排，45ms，无网络；但最近提交 2021-11 |
| 4 | [MaartenGr/BERTopic](https://github.com/MaartenGr/BERTopic) | 8013 | MIT | 9036123 · 2026-08-27 22:19 | 33 / 20 / 12 / 9 | **74** | 源码或文档可见 | 评论语义聚类与主题命名 | 依赖 torch，未在本次试跑 |
| 5 | [alam00000/bentopdf](https://github.com/alam00000/bentopdf) | 16729 | AGPL-3.0 | 892157b · 2026-12-15 14:11 | 30 / 22 / 14 / 7 | **73** | 源码或文档可见 | 浏览器本地 PDF 工具箱，直接竞品 | AGPL-3.0，借思路不借代码 |
| 6 | [Stirling-Tools/Stirling-PDF](https://github.com/Stirling-Tools/Stirling-PDF) | 99045 | MIT+部分专有目录 | 1df35be · 2026-12-17 04:09 | 28 / 22 / 14 / 7 | **71** | 官方演示可见 | 自托管 PDF 全家桶，说明“本地 PDF”需求真实 | MIT 主体 + proprietary/saas 目录另有许可（已读 LICENSE） |
| 7 | [p0deje/Maccy](https://github.com/p0deje/Maccy) | 22722 | MIT | 4f63376 · 2026-12-06 23:50 | 28 / 20 / 13 / 10 | **71** | 源码或文档可见 | macOS 本地剪贴板，轻量标杆 | 未试跑 |
| 8 | [iSoron/uhabits](https://github.com/iSoron/uhabits) | 10523 | GPL-3.0 | 82c1ff2 · 2026-10-22 11:22 | 30 / 18 / 13 / 8 | **69** | 源码或文档可见 | Loop 习惯追踪：免费无广告的标杆 | GPL-3.0 |
| 9 | [hluk/CopyQ](https://github.com/hluk/CopyQ) | 12826 | GPL-3.0 | ea74466 · 2026-12-16 03:51 | 26 / 20 / 14 / 8 | **68** | 源码或文档可见 | 跨平台剪贴板，可加密本地 | GPL-3.0 |
| 10 | [flameshot-org/flameshot](https://github.com/flameshot-org/flameshot) | 31921 | GPL-3.0 | b791934 · 2026-12-16 19:32 | 27 / 20 / 13 / 8 | **68** | 源码或文档可见 | 截图 + 本地标注，竞品参照 | GPL-3.0 |
| 11 | [ShareX/ShareX](https://github.com/ShareX/ShareX) | 42340 | GPL-3.0 | 9a806ca · 2026-11-30 08:33 | 24 / 20 / 13 / 8 | **65** | 源码或文档可见 | Windows 截图神器，功能多到复杂 | GPL-3.0 |
| 12 | [laurent22/joplin](https://github.com/laurent22/joplin) | 57654 | AGPL-3.0-or-later | 46f308b · 2026-12-17 05:23 | 24 / 20 / 14 / 7 | **65** | 源码或文档可见 | 本地优先笔记，同步可选 | AGPL-3.0-or-later（子目录可另有许可） |
| 13 | [standardnotes/app](https://github.com/standardnotes/app) | 6766 | AGPL-3.0 | 9cd8ddc · 2026-12-05 11:59 | 22 / 20 / 14 / 7 | **63** | 源码或文档可见 | 端到端加密笔记，隐私卖点参照 | AGPL-3.0 |
| 14 | [greenshot/greenshot](https://github.com/greenshot/greenshot) | 5330 | GPL-3.0 | c51715c · 2026-12-17 04:24 | 24 / 18 / 12 / 8 | **62** | 源码或文档可见 | Windows 轻量截图 | GPL-3.0 |

每仓一张图：media/repos/01.svg – 14.svg。三分支图：media/branches.svg。

![三分支图](media/branches.svg)

### Top3 试跑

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

### 最值得移植的机制

**“本地处理、文件不出设备”作为可验证承诺**（pdf-lib 与 bentopdf 的做法）。它不是功能，而是信任机制：所有处理在浏览器内完成，页面可以被用户自己断网验证。本站分拣器照此实现：引擎源码由单测检查不含 fetch / XHR / WebSocket，断网后仍可用。第二值得移植的是 scraper 的“排序 + 分页 + 按语言国家过滤”参数设计，未来你手动导出评论时按同样字段整理。

## 04 第一性原理

| 问题 | 回答 |
|---|---|
| 1 用户真正要什么？ | 完成一件小事（合并 PDF、记个习惯），不被打断、不被收费吓到、不担心文件外泄。 |
| 2 他们为什么还在抱怨？ | 不是没有工具，而是好找的工具都在用订阅、广告、上传赚钱；好用的免费工具不好找或不够简单（推断）。 |
| 3 最小可验证单元是什么？ | 一个只做一件事的网页：打开 → 拖文件 → 30 秒完成 → 文件不出设备。 |
| 4 哪些约束是真的？ | 浏览器内存（大 PDF）、移动端文件访问、提醒必须靠系统通知（网页做不可靠提醒很难）。 |
| 5 什么可以删掉？ | 账号、同步、云端、团队协作、模板市场。 |
| 6 竞争的真对手是谁？ | 免费开源替代（PDF24、Loop、Maccy），不是 Adobe。要赢在“更好找、更简单、说清楚隐私”。 |
| 7 怎么赚钱又不变成被抱怨的对象？ | 核心免费 + 一次性买断的增强包（如批量、模板），价格 ¥18–38（建议值）；绝不订阅、不放广告。 |

**结论行动**：先做「本地 PDF 合并 / 重排」单页（pdf-lib 已实测 5 页合并 45ms），配一页落地说明“文件不上传”；7 天看“想要”点击数，未过阈值就换到习惯追踪网页版。

## 05 建站说明

- 视觉风格：**热敏小票（Thermal Receipt）**——灰色桌面上一条锯齿边小票，等宽小票字、虚线分隔、荧光笔橙 / 青柠划线、红色印章。与 30 个副业站和其它对话站都不同，没有紫蓝渐变。
- 交互工具：**抱怨分拣机**（index.html#tool）。粘贴评论（每行一条）→ 本地按 6 类关键词分拣（中英文，支持否定句排除）→ 打印成小票：各类计数、高频词、机会分（可调严重度 / 免费替代覆盖度 / 可做小程度）→ 选出的品类给 MVP 范围卡 → 导出 CSV。断网可用。
- 图片：hero 与卡片分拣照片共 2 张，均为 AI 生成（页面已标注）；仓库卡、三分支图为代码生成 SVG。
- 部署：main 与 gh-pages 两个分支，Pages 只从 gh-pages 提供，含 .nojekyll。

### 交付物：6 个机会卡

（竞品、抱怨、免费替代均来自用户 Grok 对话，未独立核验；“免费替代覆盖度”是我的判断，推断。）

| 品类 | 主要抱怨类 | 现有竞品（对话所列） | 免费替代 | 免费替代覆盖度 | MVP 最小范围 | 验证点（建议值） |
|---|---|---|---|---|---|---|
| 习惯追踪 | 订阅、繁琐 | Fabulous、Habitify、HabitKit 等 | Loop（Android，开源） | 0.6（iOS 端空缺） | 本地存储、20+ 习惯、补录昨天、连续天数、无广告 | 7–14 天留存 |
| PDF 基础 | 订阅、隐私、缺本地 | Acrobat、Smallpdf、iLovePDF 等 | PDF24、Stirling-PDF、BentoPDF | 0.7 | 合并 / 拆分 / 重排 / 压缩，纯浏览器 | 30 秒内完成一次合并 |
| 极简待办 | 复杂 | Notion、Todoist、TickTick | 系统提醒事项、Google Keep | 0.8 | 今日视图、一键添加、本地 | 1 分钟内建首个任务 |
| 剪贴板 | 隐私、订阅 | Paste 等 | Maccy、CopyQ | 0.8 | 本地历史、搜索、敏感内容自动清理 | 确认零上传 |
| 截图标注 | 隐私、繁琐 | CleanShot X、Snagit | ShareX、Flameshot、Greenshot | 0.85 | 截图 + 箭头 / 文字 / 打码，直接复制 | 10 秒内完成 |
| 轻量笔记 | 复杂、缺本地 | Notion、Evernote | Obsidian、Joplin、Apple Notes | 0.9 | 本地 Markdown、毫秒搜索 | 打开即写 |

## 06 100× 分析（只分析，不改代码）

| 放大 100 倍 | 会先坏掉什么 | 应对（分析） |
|---|---|---|
| 评论从 30 条到 3 万条 | 关键词规则召回下降，长尾说法漏判 | 规则做第一遍粗分，未命中的进 BERTopic 语义聚类 |
| 语言从中英到 10 种 | 词典维护爆炸 | 先机器翻译成英文再分拣，保留原文 |
| 品类从 6 到 60 | 人工判断免费替代覆盖度不可持续 | 用“免费替代在榜数量 + 评分”自动估算 |
| 工具用户从 10 到 1000 | 浏览器内存撑不住大文件 | 分批处理（已在三分支图的超时分支设计） |
| 数据源从手动粘贴到自动抓取 | 平台条款与反爬，法律风险 | 只用官方 API 或用户自有数据，不做批量抓取 |
| 机会推送给 100 个开发者 | 同一机会被挤爆 | 推送时附“已有人在做”的信号 |

## 07 20 个风险（对照 HMI 主线）

| # | 风险 | 对 HMI 主线影响 | 处置 |
|---|---|---|---|
| 1 | 副业占用转岗准备时间 | 高 | 每周上限 4 小时（建议值） |
| 2 | 做出来的工具与 HMI 无关 | 中 | 同一分拣机拿去拆车机 App 差评，作品集可用 |
| 3 | 对话统计未核实就引用 | 中 | 全部标“未独立核验”，不在对外文案里引用 |
| 4 | 抓取平台违反条款 | 高 | 不抓取；手动导出或官方 API |
| 5 | 关键词分拣准确率被高估 | 中 | 示例集是自写的，真实数据需重测 |
| 6 | 反讽、否定句误判 | 中 | 已加否定词表，仍会漏，需人工复核 |
| 7 | 免费替代覆盖度主观 | 中 | 标推断，定期复评 |
| 8 | 免费开源工具太强，做了没人用 | 高 | 选 iOS / 网页端空缺处 |
| 9 | pdf-lib 2021 年后无提交 | 中 | 关注 fork，或换库 |
| 10 | AGPL 代码误用（bentopdf、joplin） | 中 | 只借思路，不复制代码 |
| 11 | 本地处理大文件崩溃 | 中 | 设文件大小上限，超限提示 |
| 12 | 一次性买断收入低 | 中 | 当作作品集 + 流量入口，不靠它吃饭 |
| 13 | 用户不信“文件不上传” | 中 | 提供断网自测说明 |
| 14 | 习惯追踪提醒在网页上不可靠 | 中 | MVP 不承诺提醒，或用 PWA 通知并说明限制 |
| 15 | 竞品快速降价 | 低 | 不以价格为卖点 |
| 16 | 个人信息出现在导入评论里 | 中 | 工具不上传；导出前提示打码 |
| 17 | 精力分散到 6 个品类 | 高 | 一次只验证 1 个 |
| 18 | 小红书引流规则变化 | 低 | 同步放 GitHub Pages 与即刻 |
| 19 | 维护断档 | 低 | 纯前端、无后端，半年后仍可运行 |
| 20 | 被当成“又一个 AI 工具站” | 中 | 页面讲清楚手工规则 + 可验证隐私，不吹 AI |

## 08 20 个心智模型 + 额外模型

| # | 模型 | 用法 |
|---|---|---|
| 1 | 待办任务理论（JTBD） | 用户要“合并完 PDF”，不是要“PDF 软件” |
| 2 | 逆向思维 | 先找用户最恨什么（订阅、上传），反着做 |
| 3 | 帕累托 | 6 类里订阅和隐私占大头（在示例集里） |
| 4 | 机会成本 | 每个品类只给 7 天 |
| 5 | 护城河 | 小工具没有护城河，靠“可信 + 好找” |
| 6 | 信任即产品 | 断网可用就是最强卖点 |
| 7 | 奥卡姆剃刀 | 删掉账号与同步 |
| 8 | 最小可行产品 | 一页一个功能 |
| 9 | 证伪 | 设阈值，未过就换方向 |
| 10 | 幸存者偏差 | 差评多的产品往往也是用户最多的产品 |
| 11 | 基率 | 大多数小工具没有收入，先当资产 |
| 12 | 二阶效应 | 免费 → 流量 → 作品集 → 转岗 |
| 13 | 激励 | 订阅制让厂商有动力加付费墙，这是抱怨的根源 |
| 14 | 损失厌恶 | 用户更怕被扣费，而不是想省钱 |
| 15 | 认知负荷 | 功能越多越被骂复杂 |
| 16 | 能力圈 | 你擅长网页交互，不碰原生桌面开发 |
| 17 | 复利 | 分拣词典越用越准 |
| 18 | 林迪效应 | “不上传、无广告”的需求长期存在 |
| 19 | 漏斗 | 访问 → 想要 → 留邮箱 |
| 20 | 反脆弱 | 纯前端无服务器，平台关停也不影响 |
| 额外 | 卡诺模型 | “无广告”是基本型，做好不加分，做差扣大分 |
| 额外 | 霍布森选择 | 用户只能在“订阅”和“难用的免费”里选，这是空位 |

## 09 五轮去 AI 味

详见 iterations/ROUND_LOG.md。

- **R1｜2026-12-17 14:34**：分拣引擎误判。“uploads my files” 被算成广告（ads 是 uploads 的子串）；“找不到取消入口”被算成功能复杂
- **R2｜2026-12-17 14:45**：「先做这个」红章压在“30 条 / 4 条”数字上，读不清
- **R3｜2026-12-17 14:45**：6 条计数条起点参差不齐（“功能过度复杂”和“广告过多”字数不同，条从不同位置开始），像没对齐的机打小票
- **R4｜2026-12-17 14:46**：系数表第一列“功能过度复杂”“缺少本地版本”被挤成两行，滑块行高不一致
- **R5｜2026-12-17 14:56**：报告里机会卡表和试跑表的第一列被挤成竖排（“习惯 / 追踪”“PDF / 基础”）；仓库卡 SVG 的总分压住分项数字

<a id="verify"></a>
## 10 验证（#verify）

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
