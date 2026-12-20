<p><img src="assets/wordwise-mark.svg" width="52" alt="Wordwise 标志"></p>

# Wordwise

### Know less. Express more.

[English](README.md) · [**立即体验交互演示 →**](https://xunian-lk.github.io/Wordwise-Showcase/) · [产品决策案例](docs/iteration.md) · [正式产品（仅限邀请）](https://wordwise-five.vercel.app)

**Wordwise 是一个语境化表达学习平台，也是一个AI辅助产品交付案例。** 它把熟悉的单词连接到自然表达、固定搭配、双语语境和主动回忆，解决个人学习中“认识单词，却难以在实际交流中用出来”的问题。

## 项目概览

**正式产品 V1.2.3 已上线。** 下列规模来自实际内容校验及发布记录，属于私人正式产品，而非公开演示：

| 学习模块 | 章节 | 独立知识点 | 双语例句 | 静态复习题 |
| :---: | :---: | :---: | :---: | :---: |
| **2** | **165** | **2465** | **4605组** | **787** |

**20席邀请制内测**是配置容量，不代表已经获得20名真实或活跃用户；管理员和测试账号不占普通名额。

**公开 Showcase V1.1 完全独立：**2个模块、4个单元、8张卡片、16个原创知识点、28组双语例句及6道题。无需账号，不连接正式后台，不包含教材知识包或真实用户记录。

## 本人职责

作为独立产品负责人，我负责用户问题定义、产品定位、信息架构、交互设计、知识颗粒度、功能优先级、范围控制、验收标准及发布决策。GPT和Codex辅助分析、设计探索、内容工作流、编码、调试与验证；我通过任务拆解、方案判断及实际体验验收管理交付，**不声称全部代码由本人手写**。

本人具有信息与计算科学本科及昆士兰大学（UQ）教育心理学硕士背景，目标方向为 **AI产品经理、AI售前解决方案**。本案例用于证明产品判断、技术理解和从需求到上线的交付能力，而非虚构商业增长或团队履历。

Wordwise 属于 **AI-assisted Product Development**，未集成运行时大模型。没有把个人学习需求包装成已经完成的市场调研、用户访谈或学习效果实验，也没有声称商业收入和增长数据。

## 立即体验

![原创演示内容真实渲染的 Library](screenshots/library-desktop.jpg)

可以自由浏览，也可打开可忽略的 [约3分钟 Quick Tour](https://xunian-lk.github.io/Wordwise-Showcase/#/tour)：

1. **Everyday Expressions（日常口语表达）**：阅读情景表达及双语例句。
2. **Core Word Patterns（核心词汇与搭配）**：按语义组理解同一个核心词的不同用法。
3. **Collection**：收藏独立知识点，中英文搜索并回到具体原内容。
4. **Recall**：先回忆，再揭晓参考答案；可加入Revisit，不自动判分。
5. **Progress / My Word Universe**：查看真实浏览与复习活动，不把浏览等同于掌握。

打开引导不会生成学习记录。阅读停留、收藏和复习只保存本浏览器的演示状态；**Account & Settings → Reset demo data** 仅重置演示记录。

| 语境学习 | 无评分主动回忆 |
| --- | --- |
| [![Learning Path](screenshots/learning-desktop.jpg)](screenshots/learning-desktop.jpg) | [![Recall](screenshots/recall-desktop.jpg)](screenshots/recall-desktop.jpg) |

[完整实际截图与手机视口](docs/screenshots.md) · [90秒中文版讲解脚本](docs/demo-script.md)

## 产品决策与AI协作

[四个真实迭代案例](docs/iteration.md)统一采用“问题→方案→决策→取舍→实现→证据→局限”结构：

- 从词表转向表达与语境，以独立用法支持学习、收藏及复习。
- 从手动导入转向授权自动加载，分离公开程序与私有内容。
- 从单设备转向本地优先的账号连续性，兼顾流畅操作、离线重试与隔离。
- 通过功能减法隐藏技术杂讯，保留语义关系、索引、进度和可访问导航。

[AI协作案例](docs/ai-collaboration.md)明确区分本人提出的要求、关键判断、AI辅助、已执行验证及结果，包括知识合同、下载撤销问题和V1.2.3本地验收到集中发布。没有虚构开发效率、满意度或转化率提升。

[产品设计](docs/product-design.md) · [验收与证据边界](docs/acceptance.md)

## 架构与验证

![正式产品与独立演示的架构边界](assets/architecture.svg)

正式产品采用React、TypeScript、Supabase邮箱OTP、私有内容交付、PostgreSQL账号隔离、IndexedDB缓存及异步个人记录同步；GitHub与Vercel支持版本交付。本地优先让正常学习操作不必等待网络。

公开演示是独立实现的精简前端：原创样本、Hash路由及专用localStorage键，没有Supabase客户端、真实登录、邮箱收集或云同步，单独发布至GitHub Pages。[实际架构与限制](docs/architecture.md)。

使用Node.js 24：

```bash
npm ci
npm run dev
# http://127.0.0.1:4193/Wordwise-Showcase/
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

工作流先测试与构建，再发布Pages。演示测试不能代替生产后台验收；浏览器视口检查不能冒充实体手机或完整无障碍测试。演示存储可能被浏览器清理，不承诺永久保存。

## 公开边界

本仓库使用全新Git历史，仅包含选定品牌资源、独立演示、原创样本和脱敏文档。正式仓库仍为Private；原教材、正式知识包、个人备份、环境变量、账号标识及凭据不公开。依赖保留各自许可，见[第三方说明](THIRD_PARTY_NOTICES.md)。
