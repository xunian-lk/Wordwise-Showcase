<p><img src="assets/wordwise-mark.svg" width="52" alt="Wordwise 标识"></p>

# Wordwise

### Know less. Express more.

[![Build and Pages](https://github.com/xunian-lk/Wordwise-Showcase/actions/workflows/pages.yml/badge.svg)](https://github.com/xunian-lk/Wordwise-Showcase/actions/workflows/pages.yml)

**AI 辅助产品交付案例：让已经认识的英语词汇，转化为能够自然使用的表达。**

[**体验公开交互演示 →**](https://xunian-lk.github.io/Wordwise-Showcase/) · [English](README.md) · [产品设计](docs/product-design.md) · [迭代案例](docs/iteration.md) · [技术架构](docs/architecture.md)

![使用原创演示内容实际渲染的 Library 首页](screenshots/library-desktop.jpg)

> 本仓库是独立的公开作品展示。演示无需账号，使用原创合成样本，不连接生产服务。[正式产品](https://wordwise-five.vercel.app)为邮箱邀请制私人内测，知识库、用户记录、配置和凭据均未放入本仓库。

## 需求背景与产品定位

认识单词，不代表能在具体语境中自然表达。学习者可能理解一个词，却不熟悉它的搭配、句型、语域和不同含义。

Wordwise 源于实际个人学习场景：希望把有价值的表达、双语例句和主动回忆组织到一个适合持续使用的空间，而不是增加任务、打卡和掌握率压力。目标用户是希望提升日常、学习及职场表达能力的英语学习者。

这是一项基于真实使用需求、持续体验与迭代形成的产品实践，**不声称做过未发生的市场调查、用户访谈或学习效果实验**。

## 核心功能

| 模块                                | 学习价值                                                                           |
| ----------------------------------- | ---------------------------------------------------------------------------------- |
| Everyday Expressions · 日常口语表达 | 从熟悉的生活情境积累可迁移的表达。                                                 |
| Core Word Patterns · 核心词汇与搭配 | 按语义分组连接核心词、固定搭配及句型。                                             |
| Review                              | Refresh 快速回顾；Recall 主动回忆，仅基于已浏览且有覆盖的知识。                    |
| Collection                          | 按独立用法收藏，中英文搜索、来源筛选并精确返回原文。                               |
| Progress                            | 章节进度、知识图鉴及 My Word Universe；浏览不等于掌握。                            |
| Account                             | 正式产品支持邮箱 OTP、邀请准入及跨设备同步；公开演示只展示本地访客状态及重置功能。 |

## 已核对的正式产品成果

**Wordwise V1.2.3 已正式上线。** 以下统计来自实际内容服务校验及历史发布记录，描述的是私人正式知识库：

| 学习模块 |  章节   | 独立知识点 | 双语例句组 | 静态复习题 |
| :------: | :-----: | :--------: | :--------: | :--------: |
|  **2**   | **165** |  **2465**  |  **4605**  |  **787**   |

Private Beta 配置为 **20 个普通邀请名额**，管理员及测试账号不占名额。**20 是容量上限，不是已经获取20名用户。** 本案例不虚构收入、增长、团队规模、满意度或效率提升比例。

公开演示实际包含 **2 个模块、4 个单元、8 张卡片、16 个知识点、28 组原创双语例句和6道题**。演示样本不代表正式教材覆盖规模，不含原教材对话或正式知识包。

## 实际界面

所有截图均来自真实浏览器渲染，使用独立原创演示内容及隔离演示记录，不是 AI 生成的产品图片。

| 学习页面                                                                                | 主动回忆                                                                          |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| [![Learning Path](screenshots/learning-desktop.jpg)](screenshots/learning-desktop.jpg)  | [![Recall](screenshots/recall-desktop.jpg)](screenshots/recall-desktop.jpg)       |
| 收藏管理                                                                                | 知识图鉴                                                                          |
| [![Collection](screenshots/collection-desktop.jpg)](screenshots/collection-desktop.jpg) | [![Progress](screenshots/progress-desktop.jpg)](screenshots/progress-desktop.jpg) |

[查看完整截图：包括手机学习页、核心词汇体系及个人中心 →](docs/screenshots.md)

## 本人承担的工作与 AI 协作方式

本人负责需求分析、产品定位、信息架构、学习交互、知识数据结构要求、技术取舍、范围控制、AI 协作指令、体验验收、安全边界及上线决策。

GPT 与 Codex 辅助分析、内容生产流程、代码实现、调试与测试。本人通过明确约束、阶段验收、实际使用及持续修订管理交付。**这是 AI 辅助开发实践，不声称所有代码均由本人独立手写。** 正式运行的产品采用已编辑内容和确定性学习逻辑，没有运行时大模型功能。

[产品设计与范围](docs/product-design.md) · [四个迭代案例](docs/iteration.md) · [验收证据及边界](docs/acceptance.md)

## 技术架构与产品价值

![正式产品与公开演示分离的架构图](assets/architecture.svg)

正式产品采用 React、TypeScript、Supabase Auth、私有知识包交付、PostgreSQL 账号隔离、IndexedDB 本地缓存与异步云同步；由 GitHub 和 Vercel 支持发布。普通学习操作优先写入本地，不等待网络响应。

公开演示是**独立、精简的实现**：React/TypeScript、Hash 路由、打包的原创样本及独立 localStorage 状态；无 Supabase 客户端、生产接口、真实邮箱收集或云同步，单独部署至 GitHub Pages。

[查看架构说明与技术取舍 →](docs/architecture.md)

## 本地运行与验证

使用 Node.js 24 与 npm：

```bash
npm ci
npm run dev
# 打开 http://127.0.0.1:4193/Wordwise-Showcase/

npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

演示记录仅使用 `wordwise-showcase-demo:v1`。在 Account & Settings 中点击 **Reset demo data** 可重置演示进度、收藏及复习记录，不会连接、迁移或清空正式产品记录。浏览器可能清理或拒绝保存本地状态，演示不承担数据备份服务。

GitHub Pages 路径为 `/Wordwise-Showcase/`，Hash 路由支持该路径下的页面刷新。独立工作流测试、构建后才发布。[验收详情](docs/acceptance.md)。

## 公开边界

本仓库从全新 Git 历史开始，仅包含获准品牌素材、独立演示代码、原创样本及脱敏项目说明。正式 Wordwise 仓库继续保持 Private。原始教材、正式知识包、用户数据、备份、环境文件、后台标识及凭据均不在公开范围内。

第三方依赖遵循各自许可证，见 [第三方声明](THIRD_PARTY_NOTICES.md)。正式产品及其知识库不属于本公开仓库。
