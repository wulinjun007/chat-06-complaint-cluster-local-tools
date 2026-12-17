# Craft 50 · 设计基准与落地清单

> 这份文档记录本次改版对照的 GitHub 高星设计系统 / 组件库与 Apple Human Interface Guidelines，整理出 50 条可执行准则，以及它们在「抱怨小票」里的具体落地方式。界面本身为原创实现，不引入任何外部 CSS / JS / 字体 / 图片请求。

## 参考基准（GitHub 实时快照 · 2026-12-17）

| 参考 | 角色 | GitHub Stars | 本次重点借鉴 |
| --- | --- | ---: | --- |
| [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) | 平台设计原则 | — | 层级、克制、深色表面、动效语义、可访问性 |
| [shadcn/ui](https://github.com/shadcn-ui/ui) | 可组合组件 | 130,869 | 有思考的默认值、按钮状态、代码即组件 |
| [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) | 样式系统 | 99,214 | 间距/圆角/颜色 token 化，一致的比例尺 |
| [Storybook](https://github.com/storybookjs/storybook) | 组件工作台 | 91,981 | 组件隔离与状态验证的思路 |
| [Motion](https://github.com/motiondivision/motion) | 动效库 | 36,836 | 缓动、时长、减少动态偏好 |
| [Lucide](https://github.com/lucide-icons/lucide) | 图标系统 | 26,577 | 24px 网格、1.5–2px 描边、统一圆角端点 |
| [Fluent UI](https://github.com/microsoft/fluentui) | 企业组件 | 20,474 | 状态一致性与可访问性 |
| [Radix Primitives](https://github.com/radix-ui/primitives) | 无障碍原语 | 19,828 | Tabs / Disclosure / Slider 的 ARIA 语义 |
| [React Spectrum](https://github.com/adobe/react-spectrum) | 自适应组件 | 16,144 | 自适应与焦点管理 |
| [GitHub Primer](https://github.com/primer/react) | GitHub 设计系统 | 3,958 | 数据表格、等宽数字、文档可读性 |
| [Geist Font](https://github.com/vercel/geist-font) | 字体 | 3,840 | 系统字体优先、数字对齐 |

> 说明：GitHub 并不存在官方「前 50 设计规范」榜单；这里以 GitHub 高星设计系统与组件库为参照，整理 50 条落地准则，避免以排名替代判断。

## 50 条准则与本站落地

### A. 信息层级与版式（1–8）

| # | 准则 | 参考启发 | 本站落地 |
| ---: | --- | --- | --- |
| 1 | 每屏只讲一件事，先给结论再给推理 | Apple HIG · Hierarchy | 首屏只讲「更简单的工具」；每节一个主标题 + 一句副文案 |
| 2 | 用字号、字重、留白建立层级，不靠装饰堆叠 | Apple HIG · Clarity | `h1 → h2 → h3 → body` 四级清晰；卡片不嵌套花哨标题 |
| 3 | 大标题收紧字距，正文保持正常字距 | SF Pro Display 排版习惯 | 标题 `letter-spacing: -.04em`；正文 `-.005em` 或 0 |
| 4 | 控制正文行宽，副文案不超过约 30 个汉字 | Primer · readability | `.sec-lede` / `.hero-lede` 设置 `max-width` |
| 5 | 采用统一间距比例尺，区块留白 ≥ 组件间距的 1.5 倍 | Tailwind spacing scale | 间距使用 4/8/12/14/16/24/32/48/84/124px 阶梯 |
| 6 | 内容宽度与移动端安全边距固定 | 响应式通用规范 | 桌面 `1240px`；≤640px 两侧 `16px` |
| 7 | 一屏一个主 CTA，次级动作降级为 ghost / 链接 | HIG · primary action | 「开始分拣」为白底主按钮；「看全球坐标」为 ghost |
| 8 | 首屏 5 秒回答：是什么、对谁、下一步 | 倒金字塔写作 | 眉题给上下文，H1 给观点，副文案给动作，按钮直达工具 |

### B. 色彩与表面（9–15）

| # | 准则 | 参考启发 | 本站落地 |
| ---: | --- | --- | --- |
| 9 | 深色模式不堆纯黑：背景、表面、抬升靠亮度层级 | Apple HIG · Dark Mode | 背景 `#050506`，卡片 `rgba(255,255,255,.02–.05)`，靠描边抬升 |
| 10 | 主文本不用纯白，降低暗底光晕 | Apple 动态对比习惯 | 主文本 `#f5f5f7`，不是 `#fff` |
| 11 | 次级信息保持可读对比度，三级信息不承载关键结论 | WCAG 2.2 AA | 正文 `#a6a6ae`；关键数据用主文本 + 字重 |
| 12 | 语义色固定角色，不随场景漂移 | HIG · Color roles | 蓝 = 行动/链接，绿 = 通过，琥珀 = 机会/提醒，珊瑚 = 首要/风险 |
| 13 | 单屏强调色 ≤ 3 个，分类色只服务数据编码 | 数据可视化规范 | 6 类抱怨色只在图表/分拣/机会卡中复用 |
| 14 | 用 1px 低透明描边 + 内高光代替重阴影 | Apple / 现代深色 UI | `--line` + `inset 0 1px 0 rgba(255,255,255,.05)` |
| 15 | 圆角按层级递减：外大内小，胶囊用于动作 | 组件一致性 | 外层 `32px`，内层 `24–17px`，按钮与标签 `999px` |

### C. 字体与数字（16–21）

| # | 准则 | 参考启发 | 本站落地 |
| ---: | --- | --- | --- |
| 16 | 系统字体优先，避免外部字体请求 | Apple HIG · Typography | SF Pro / PingFang SC 字体栈，零字体请求，离线可用 |
| 17 | 字重最多三档，避免全站超粗 | 排版克制原则 | 正文 400，组件/小标题 600，大标题 650–700 |
| 18 | 数字使用等宽数字，方便纵向比较 | Primer · tabular numerals | 所有分数、百分比、stars 启用 `tabular-nums` |
| 19 | 英文眉题小字号 + 字距；中文不使用大写字距 | 本地化排版 | 眉题 10–12px、`.08em`；中文标题只收字距不加字距 |
| 20 | 代码、路径、证据用等宽字体，与正文区分 | Primer | `.mono` / `--mono` 只用于证据、分数与代码 |
| 21 | 不滥用全大写、斜体、下划线与渐变文字 | AI 味清理清单 | 仅标签使用大写；全站无渐变文字、无霓虹描边 |

### D. 组件与状态（22–30）

| # | 准则 | 参考启发 | 本站落地 |
| ---: | --- | --- | --- |
| 22 | 触控目标 ≥ 44px；桌面紧凑按钮 ≥ 38px | HIG · touch targets | `.btn` 44px，`.btn-lg` 52px，`.btn-sm` 38px |
| 23 | 按钮具备 hover / active / focus 三态 | shadcn/ui · Button | 悬停提亮/位移 1px，按下 `scale(.975)`，焦点环可见 |
| 24 | 焦点环高对比且偏移，不裁剪 | Radix / WCAG | `:focus-visible { outline: 2px solid #2997ff; outline-offset: 3px }` |
| 25 | 整卡可点击时用 `<a>`，不伪装成 `div` | 语义化 HTML | 仓库卡、报告卡、链接卡全部为原生 `<a>` |
| 26 | 分段筛选使用 `aria-pressed`，选中态不只靠颜色 | Radix · Toggle Group | 路线筛选按钮有背景 + 内高光 + `aria-pressed` |
| 27 | 折叠面板使用 `aria-expanded` / `aria-controls` | Radix · Disclosure | 系数抽屉按钮与面板显式关联，chevron 同步旋转 |
| 28 | 每个输入有可读标签，滑块实时回显数值 | Primer · Forms | 6×3 滑块均有 `aria-label` 与 `<output>` |
| 29 | 清空/重置不弹打扰式确认，但立即给出结果状态 | HIG · Feedback | 清空后显示明确空状态与下一步提示 |
| 30 | 空状态说明下一步，而不是只写「无数据」 | 内容设计 | 「没有可分拣的内容 / 粘贴评论，每行一条，再按打印小票」 |

### E. 数据可视化（31–37）

| # | 准则 | 参考启发 | 本站落地 |
| ---: | --- | --- | --- |
| 31 | 一张图只编码一个主要变量 | 数据可视化基础 | 观察节只编码「命中条数」；机会卡才编码权重 |
| 32 | 横向条形从同一基线出发，按数值排序，长度成比例 | 条形图规范 | 观察图与分拣结果均左对齐、同基线、按数值排 |
| 33 | 直接标注数值与百分比，不强迫悬停 | 直接标注原则 | 每行直接写「6 条 · 20%」，触屏也可读 |
| 34 | 同一类别在全站使用同一颜色 | 视觉一致性 | 6 个聚类 id 绑定固定色值，图表/小票/卡片刻意复用 |
| 35 | 样本量、口径、来源贴在图表旁 | 可信可视化 | 「30 条自写示例」「示例集 · 非真实用户数据」与图同在卡片内 |
| 36 | 弱化网格与坐标，数据墨迹优先 | 减少 chartjunk | 无 3D、无多余网格、无渐变填充条；底轨低透明 |
| 37 | 示例数据与真实数据明确区分 | 研究伦理 | 示例评论标注自写；GitHub 数据标注抓取日期与 API 来源 |

### F. 动效（38–43）

| # | 准则 | 参考启发 | 本站落地 |
| ---: | --- | --- | --- |
| 38 | 动效只解释状态变化或空间关系 | Apple HIG · Motion | 滚动揭示、条形生长、抽屉展开、筛选重排 |
| 39 | 统一缓动与时长：入场 0.8s，交互 0.2–0.45s | Motion · easing | 全部使用 `cubic-bezier(.22,1,.36,1)` / `.4,0,.2,1` |
| 40 | 入场位移 ≤ 24px；条形生长 0.75–1s；错峰 35–75ms | 克制动效 | `[data-reveal]` 位移 24px；条形按 `--i` 错峰 |
| 41 | 循环动效每屏 ≤ 2 处，幅度 ≤ 10px，不闪烁 | 减少干扰 | 仅首屏卡片轻浮动 + 状态点呼吸；移动端关闭浮动 |
| 42 | 尊重 `prefers-reduced-motion`，直接展示内容 | HIG · Accessibility | 媒体查询关闭动画、取消平滑滚动、强制 `[data-reveal]` 可见 |
| 43 | 优先动画 `transform` / `opacity`，数字用 rAF | Web 性能 | 卡片悬停用独立 `translate`，滚动进度用 `transform: scaleX` |

### G. 内容与去 AI 味（44–48）

| # | 准则 | 参考启发 | 本站落地 |
| ---: | --- | --- | --- |
| 44 | 每个判断给出证据，或明确标注「推断 / 建议值」 | 证据写作 | 机会系数、评分、MVP 验证阈值均显式标注 |
| 45 | 删除空泛大词，改用具体动词与数字 | Plain language | 标题用「粘进来」「跑通」「搬回本地」；不用「赋能 / 闭环」 |
| 46 | 不编造评价与统计；外部数据附来源和日期 | 研究诚信 | 示例评论明示自写；RevenueCat、Ink & Switch、GitHub API 均带链接 |
| 47 | 先结论后推理，限制与失败一起写 | 倒金字塔 | 首屏观点 → 工具 → 机会 → 证据；核验节直接写「1 个跑通」 |
| 48 | 不把「AI 生成」当视觉卖点 | 去 AI 味 | 移除 AI 生成插图与紫蓝渐变；视觉全部由代码生成 |

### H. 性能与无障碍（49–50）

| # | 准则 | 参考启发 | 本站落地 |
| ---: | --- | --- | --- |
| 49 | 页面零外部依赖，资源本地化，避免布局偏移 | Web 性能 / Local-first | 样式、脚本、头像、图标全部本地；无第三方字体/CDN；图片写死宽高 |
| 50 | 语义化 landmark、跳转链接、可访问名称、移动端无横向滚动 | WCAG 2.2 / HIG | `header/main/section/footer`、skip link、`aria-label`、390px 实测无溢出 |

## 组件到参考的对应

| 本站组件 | 参考来源 | 取舍 |
| --- | --- | --- |
| 顶部导航 / 移动菜单 | Apple HIG + Radix 语义 | 毛玻璃吸顶；移动端用原生按钮 + `aria-expanded` |
| 按钮 `.btn` | shadcn/ui Button | 只保留 primary / ghost / sm / lg，四态完整 |
| 路线筛选 `trackTabs` | Radix Toggle Group | 保持按钮语义，`aria-pressed`，无隐藏 radio |
| 系数抽屉 | Radix Disclosure | 原生按钮控制 `hidden` + `aria-expanded` |
| 图标 | Lucide | 内联 `<symbol>` sprite，统一 24 网格、1.8 描边 |
| 数据表格 | GitHub Primer | 等宽星数、分数条、语义状态标签、横向滚动容器 |
| 滚动揭示 | Motion 的缓动与时长观 | 原生 IntersectionObserver，<= 24px 位移，可降级 |
| 数字滚动 | Motion 的 rAF 思路 | 原生 `requestAnimationFrame` + ease-out cubic |

## 自检记录

- 首屏到结尾 7 个 slide 的滚动导航、键盘 ←/→ 与底部页码可用。
- 断网状态：分拣 4 行输入成功、否定句进入未命中、分拣过程零网络请求（`tests/ui.cjs`）。
- 390px 宽度：`documentElement.scrollWidth === 390`，无横向滚动。
- 减少动态偏好：`prefers-reduced-motion: reduce` 时所有内容直接可见。
- 所有外部数据为 2026-12-17 快照，后续变化以来源页面为准。
