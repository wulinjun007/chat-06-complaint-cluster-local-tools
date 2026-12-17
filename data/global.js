/* 真实 GitHub 项目快照：2026-12-17，由 GitHub REST API 读取。 */
var GLOBAL_DATA = {
 "fetchedAt": "2026-12-17",
 "fetchedNote": "GitHub REST API 实时读取；stars、许可证与状态为抓取时快照，分数为执行者判断（推断）。",
 "tracks": [
  {
   "id": "all",
   "zh": "全部"
  },
  {
   "id": "voice",
   "zh": "评论洞察"
  },
  {
   "id": "pdf",
   "zh": "本地 PDF"
  },
  {
   "id": "local",
   "zh": "本地优先工具"
  },
  {
   "id": "knowledge",
   "zh": "隐私知识库"
  }
 ],
 "totalRepos": 23,
 "totalStars": 643963,
 "repos": [
  {
   "full": "facundoolano/google-play-scraper",
   "name": "google-play-scraper",
   "owner": "facundoolano",
   "url": "https://github.com/facundoolano/google-play-scraper",
   "avatar": "media/avatars/facundoolano-google-play-scraper.png",
   "track": "voice",
   "zh": "按应用抓取 Google Play 评论，支持排序与分页。",
   "desc": "Node.js scraper to get data from Google Play",
   "stars": 3020,
   "license": "MIT",
   "pushedAt": "2026-12-13T21:13:22Z",
   "badge": "实测受限",
   "verified": {
    "rank": 1,
    "score": 81,
    "status": "实测受限",
    "use": "按应用抓取 Google Play 评论（排序、分页）",
    "note": "t1：安装成功，reviews/sort 接口存在；未对 Google Play 发请求"
   }
  },
  {
   "full": "facundoolano/app-store-scraper",
   "name": "app-store-scraper",
   "owner": "facundoolano",
   "url": "https://github.com/facundoolano/app-store-scraper",
   "avatar": "media/avatars/facundoolano-app-store-scraper.png",
   "track": "voice",
   "zh": "抓取 App Store 评论与评分分布。",
   "desc": "scrape data from the itunes app store",
   "stars": 1453,
   "license": "MIT",
   "pushedAt": "2025-07-27T18:09:47Z",
   "badge": "实测受限",
   "verified": {
    "rank": 2,
    "score": 77,
    "status": "实测受限",
    "use": "抓取 App Store 评论与评分分布",
    "note": "t2：安装成功，reviews/ratings 接口存在；未发请求；最近提交 2025-07"
   }
  },
  {
   "full": "MaartenGr/BERTopic",
   "name": "BERTopic",
   "owner": "MaartenGr",
   "url": "https://github.com/MaartenGr/BERTopic",
   "avatar": "media/avatars/maartengr-bertopic.png",
   "track": "voice",
   "zh": "用 BERT 与 c-TF-IDF 做可解释的主题聚类。",
   "desc": "Leveraging BERT and c-TF-IDF to create easily interpretable topics. ",
   "stars": 8013,
   "license": "MIT",
   "pushedAt": "2026-12-17T14:56:02Z",
   "badge": "源码可见",
   "verified": {
    "rank": 4,
    "score": 74,
    "status": "源码或文档可见",
    "use": "评论语义聚类与主题命名",
    "note": "依赖 torch，未在本次试跑"
   }
  },
  {
   "full": "huggingface/sentence-transformers",
   "name": "sentence-transformers",
   "owner": "huggingface",
   "url": "https://github.com/huggingface/sentence-transformers",
   "avatar": "media/avatars/huggingface-sentence-transformers.png",
   "track": "voice",
   "zh": "语义向量与相似度检索，评论聚类的基础设施。",
   "desc": "State-of-the-Art Embeddings, Retrieval, and Reranking",
   "stars": 19398,
   "license": "Apache-2.0",
   "pushedAt": "2026-12-17T12:56:25Z",
   "badge": "全球参考",
   "verified": null
  },
  {
   "full": "Hopding/pdf-lib",
   "name": "pdf-lib",
   "owner": "Hopding",
   "url": "https://github.com/Hopding/pdf-lib",
   "avatar": "media/avatars/hopding-pdf-lib.png",
   "track": "pdf",
   "zh": "纯 JS 在浏览器里创建、合并、拆分、重排 PDF。",
   "desc": "Create and modify PDF documents in any JavaScript environment",
   "stars": 8723,
   "license": "MIT",
   "pushedAt": "2024-07-17T12:18:51Z",
   "badge": "实测通过",
   "verified": {
    "rank": 3,
    "score": 74,
    "status": "实测通过",
    "use": "纯 JS 本地合并/拆分/重排 PDF，文件不出设备",
    "note": "t3：两份 PDF 合并为 5 页并重排，45ms，无网络；但最近提交 2021-11"
   }
  },
  {
   "full": "alam00000/bentopdf",
   "name": "bentopdf",
   "owner": "alam00000",
   "url": "https://github.com/alam00000/bentopdf",
   "avatar": "media/avatars/alam00000-bentopdf.png",
   "track": "pdf",
   "zh": "隐私优先的浏览器 PDF 工具箱，文件不出设备。",
   "desc": "The Privacy First PDF Toolkit",
   "stars": 16731,
   "license": "AGPL-3.0",
   "pushedAt": "2026-12-16T21:48:57Z",
   "badge": "源码可见",
   "verified": {
    "rank": 5,
    "score": 73,
    "status": "源码或文档可见",
    "use": "浏览器本地 PDF 工具箱，直接竞品",
    "note": "AGPL-3.0，借思路不借代码"
   }
  },
  {
   "full": "Stirling-Tools/Stirling-PDF",
   "name": "Stirling-PDF",
   "owner": "Stirling-Tools",
   "url": "https://github.com/Stirling-Tools/Stirling-PDF",
   "avatar": "media/avatars/stirling-tools-stirling-pdf.png",
   "track": "pdf",
   "zh": "可自托管的 PDF 全家桶，证明本地 PDF 需求真实存在。",
   "desc": "#1 PDF Application on GitHub that lets you edit PDFs on any device anywhere",
   "stars": 99072,
   "license": "自定义/其他",
   "pushedAt": "2026-12-17T14:30:43Z",
   "badge": "演示可见",
   "verified": {
    "rank": 6,
    "score": 71,
    "status": "官方演示可见",
    "use": "自托管 PDF 全家桶，说明“本地 PDF”需求真实",
    "note": "MIT 主体 + proprietary/saas 目录另有许可（已读 LICENSE）"
   }
  },
  {
   "full": "mozilla/pdf.js",
   "name": "pdf.js",
   "owner": "mozilla",
   "url": "https://github.com/mozilla/pdf.js",
   "avatar": "media/avatars/mozilla-pdf-js.png",
   "track": "pdf",
   "zh": "在浏览器中渲染 PDF 的行业标准引擎。",
   "desc": "PDF Reader in JavaScript",
   "stars": 54292,
   "license": "Apache-2.0",
   "pushedAt": "2026-12-16T20:16:06Z",
   "badge": "全球参考",
   "verified": null
  },
  {
   "full": "pdfcpu/pdfcpu",
   "name": "pdfcpu",
   "owner": "pdfcpu",
   "url": "https://github.com/pdfcpu/pdfcpu",
   "avatar": "media/avatars/pdfcpu-pdfcpu.png",
   "track": "pdf",
   "zh": "Go 写的 PDF 批处理与命令行工具。",
   "desc": "PDF tooling for Go and the command line.",
   "stars": 8949,
   "license": "Apache-2.0",
   "pushedAt": "2026-11-02T10:03:39Z",
   "badge": "全球参考",
   "verified": null
  },
  {
   "full": "p0deje/Maccy",
   "name": "Maccy",
   "owner": "p0deje",
   "url": "https://github.com/p0deje/Maccy",
   "avatar": "media/avatars/p0deje-maccy.png",
   "track": "local",
   "zh": "macOS 轻量本地剪贴板历史。",
   "desc": "Lightweight clipboard manager for macOS",
   "stars": 22727,
   "license": "MIT",
   "pushedAt": "2026-12-06T15:50:16Z",
   "badge": "源码可见",
   "verified": {
    "rank": 7,
    "score": 71,
    "status": "源码或文档可见",
    "use": "macOS 本地剪贴板，轻量标杆",
    "note": "未试跑"
   }
  },
  {
   "full": "hluk/CopyQ",
   "name": "CopyQ",
   "owner": "hluk",
   "url": "https://github.com/hluk/CopyQ",
   "avatar": "media/avatars/hluk-copyq.png",
   "track": "local",
   "zh": "跨平台剪贴板管理，支持本地加密保存。",
   "desc": "Clipboard manager with advanced features",
   "stars": 12830,
   "license": "GPL-3.0",
   "pushedAt": "2026-12-15T19:51:52Z",
   "badge": "源码可见",
   "verified": {
    "rank": 9,
    "score": 68,
    "status": "源码或文档可见",
    "use": "跨平台剪贴板，可加密本地",
    "note": "GPL-3.0"
   }
  },
  {
   "full": "flameshot-org/flameshot",
   "name": "flameshot",
   "owner": "flameshot-org",
   "url": "https://github.com/flameshot-org/flameshot",
   "avatar": "media/avatars/flameshot-org-flameshot.png",
   "track": "local",
   "zh": "截图与本地标注工具。",
   "desc": "Powerful yet simple to use screenshot software :desktop_computer: :camera_flash:",
   "stars": 31923,
   "license": "GPL-3.0",
   "pushedAt": "2026-12-16T11:32:40Z",
   "badge": "源码可见",
   "verified": {
    "rank": 10,
    "score": 68,
    "status": "源码或文档可见",
    "use": "截图 + 本地标注，竞品参照",
    "note": "GPL-3.0"
   }
  },
  {
   "full": "ShareX/ShareX",
   "name": "ShareX",
   "owner": "ShareX",
   "url": "https://github.com/ShareX/ShareX",
   "avatar": "media/avatars/sharex-sharex.png",
   "track": "local",
   "zh": "Windows 截图与分享神器，功能多到复杂。",
   "desc": "ShareX is a free and open-source application that enables users to capture or record any area of their screen with a single keystroke. It also supports uploading images, text, and various file types to a wide range of destinations.",
   "stars": 42352,
   "license": "GPL-3.0",
   "pushedAt": "2026-12-12T06:26:52Z",
   "badge": "源码可见",
   "verified": {
    "rank": 11,
    "score": 65,
    "status": "源码或文档可见",
    "use": "Windows 截图神器，功能多到复杂",
    "note": "GPL-3.0"
   }
  },
  {
   "full": "greenshot/greenshot",
   "name": "greenshot",
   "owner": "greenshot",
   "url": "https://github.com/greenshot/greenshot",
   "avatar": "media/avatars/greenshot-greenshot.png",
   "track": "local",
   "zh": "Windows 轻量截图工具。",
   "desc": "Greenshot for Windows - for more information look here:",
   "stars": 5329,
   "license": "GPL-3.0",
   "pushedAt": "2026-12-16T20:33:13Z",
   "badge": "源码可见",
   "verified": {
    "rank": 14,
    "score": 62,
    "status": "源码或文档可见",
    "use": "Windows 轻量截图",
    "note": "GPL-3.0"
   }
  },
  {
   "full": "iSoron/uhabits",
   "name": "uhabits",
   "owner": "iSoron",
   "url": "https://github.com/iSoron/uhabits",
   "avatar": "media/avatars/isoron-uhabits.png",
   "track": "local",
   "zh": "Loop 习惯追踪：免费、无广告、离线可用。",
   "desc": "Loop Habit Tracker, a mobile app for creating and maintaining long-term positive habits",
   "stars": 10524,
   "license": "GPL-3.0",
   "pushedAt": "2026-10-22T03:29:33Z",
   "badge": "源码可见",
   "verified": {
    "rank": 8,
    "score": 69,
    "status": "源码或文档可见",
    "use": "Loop 习惯追踪：免费无广告的标杆",
    "note": "GPL-3.0"
   }
  },
  {
   "full": "super-productivity/super-productivity",
   "name": "super-productivity",
   "owner": "super-productivity",
   "url": "https://github.com/super-productivity/super-productivity",
   "avatar": "media/avatars/super-productivity-super-productivity.png",
   "track": "local",
   "zh": "私密、离线优先的待办与时间管理工具。",
   "desc": "A to-do list, time tracker and daily planner for focused personal work. Private, offline-first and open source.",
   "stars": 24726,
   "license": "MIT",
   "pushedAt": "2026-12-17T07:55:49Z",
   "badge": "全球参考",
   "verified": null
  },
  {
   "full": "actualbudget/actual",
   "name": "actual",
   "owner": "actualbudget",
   "url": "https://github.com/actualbudget/actual",
   "avatar": "media/avatars/actualbudget-actual.png",
   "track": "local",
   "zh": "本地优先的个人财务应用。",
   "desc": "A local-first personal finance app",
   "stars": 30905,
   "license": "MIT",
   "pushedAt": "2026-12-17T12:58:55Z",
   "badge": "全球参考",
   "verified": null
  },
  {
   "full": "daya0576/beaverhabits",
   "name": "beaverhabits",
   "owner": "daya0576",
   "url": "https://github.com/daya0576/beaverhabits",
   "avatar": "media/avatars/daya0576-beaverhabits.png",
   "track": "local",
   "zh": "自托管、无目标压力的习惯追踪器。",
   "desc": "A self-hosted habit tracking app without \"Goals\"",
   "stars": 1877,
   "license": "BSD-3-Clause",
   "pushedAt": "2026-12-13T23:02:41Z",
   "badge": "全球参考",
   "verified": null
  },
  {
   "full": "laurent22/joplin",
   "name": "joplin",
   "owner": "laurent22",
   "url": "https://github.com/laurent22/joplin",
   "avatar": "media/avatars/laurent22-joplin.png",
   "track": "knowledge",
   "zh": "本地优先的开源笔记，同步是可选项。",
   "desc": "Joplin - the privacy-focused note taking app with sync capabilities for Windows, macOS, Linux, Android and iOS.",
   "stars": 57663,
   "license": "自定义/其他",
   "pushedAt": "2026-12-17T11:09:34Z",
   "badge": "源码可见",
   "verified": {
    "rank": 12,
    "score": 65,
    "status": "源码或文档可见",
    "use": "本地优先笔记，同步可选",
    "note": "AGPL-3.0-or-later（子目录可另有许可）"
   }
  },
  {
   "full": "standardnotes/app",
   "name": "app",
   "owner": "standardnotes",
   "url": "https://github.com/standardnotes/app",
   "avatar": "media/avatars/standardnotes-app.png",
   "track": "knowledge",
   "zh": "端到端加密笔记，隐私作为核心卖点。",
   "desc": "Think fearlessly with end-to-end encrypted notes and files. For issues, visit https://standardnotes.com/forum or https://standardnotes.com/help.",
   "stars": 6767,
   "license": "AGPL-3.0",
   "pushedAt": "2026-12-05T04:16:42Z",
   "badge": "源码可见",
   "verified": {
    "rank": 13,
    "score": 63,
    "status": "源码或文档可见",
    "use": "端到端加密笔记，隐私卖点参照",
    "note": "AGPL-3.0"
   }
  },
  {
   "full": "logseq/logseq",
   "name": "logseq",
   "owner": "logseq",
   "url": "https://github.com/logseq/logseq",
   "avatar": "media/avatars/logseq-logseq.png",
   "track": "knowledge",
   "zh": "隐私优先的开源知识管理与协作平台。",
   "desc": "A privacy-first, open-source platform for knowledge management and collaboration. Download link:  http://github.com/logseq/logseq/releases. roadmap: https://logseq.io/p/NX4mc_ggEV",
   "stars": 45924,
   "license": "AGPL-3.0",
   "pushedAt": "2026-12-17T15:01:50Z",
   "badge": "全球参考",
   "verified": null
  },
  {
   "full": "siyuan-note/siyuan",
   "name": "siyuan",
   "owner": "siyuan-note",
   "url": "https://github.com/siyuan-note/siyuan",
   "avatar": "media/avatars/siyuan-note-siyuan.png",
   "track": "knowledge",
   "zh": "隐私优先、可自托管的知识工作空间。",
   "desc": "An open-source, privacy-first, self-hosted knowledge workspace where humans and AI agents work together 开源、隐私优先、自托管的知识工作空间，让人与智能体在此协作",
   "stars": 47733,
   "license": "AGPL-3.0",
   "pushedAt": "2026-12-17T14:44:07Z",
   "badge": "全球参考",
   "verified": null
  },
  {
   "full": "toeverything/AFFiNE",
   "name": "AFFiNE",
   "owner": "toeverything",
   "url": "https://github.com/toeverything/AFFiNE",
   "avatar": "media/avatars/toeverything-affine.png",
   "track": "knowledge",
   "zh": "把文档、白板与计划放在一起的隐私优先工作台。",
   "desc": "There can be more than Notion and Miro. AFFiNE(pronounced [ə‘fain]) is a next-gen knowledge base that brings planning, sorting and creating all together. Privacy first, open-source, customizable and ready to use. ",
   "stars": 83032,
   "license": "自定义/其他",
   "pushedAt": "2026-12-17T10:12:33Z",
   "badge": "全球参考",
   "verified": null
  }
 ]
};
if (typeof module !== "undefined") module.exports = GLOBAL_DATA;
