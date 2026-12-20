# Managing AI-assisted delivery / AI协作与交付管理

[Product decisions](iteration.md) · [Acceptance boundaries](acceptance.md) · [中文介绍](../README.zh-CN.md)

## Summary / 摘要

Wordwise is an **AI-assisted product development** case, not an application with a runtime LLM. The product owner defined the problem, priorities, data boundaries and acceptance criteria; GPT and Codex assisted analysis, content structuring, code, debugging and checks. The owner reviewed the experience and authorized releases. This does not imply that the owner independently wrote every technical implementation.

本人负责需求定义、范围取舍、知识颗粒度、体验验收和发布决策；GPT与Codex辅助分析、实现、调试与验证。以下案例区分产品要求、人工判断、AI辅助及实际证据，不把技术校验等同于语言质量，也不虚构独立完成全部代码的经历。

## A · Protecting the learning unit and the content contract

- **Owner's requirement:** retain A/B/C structures, independent item identities, original order and source attributes. Expand content without breaking earlier learning records; do not silently rewrite or reassign stable IDs.
- **Owner's decision:** separate content production, language review and technical import gates. A schema pass cannot establish that English is natural or a source is accurate.
- **AI assistance:** structured content work, contract-aware implementation, reference/count validation, ID-ledger and audit preparation. Content production and import remained distinct workflows.
- **Executed verification:** historical content-service checks, stable-ID/reference comparisons, delivery-file integrity checks and eligible-item counts. The production baseline was verified as 2,465 items, 4,605 example pairs and 787 questions across 165 chapters.
- **Result and limits:** the UI, bookmarks and reviews share item-level identity through content expansion. These checks establish structural compatibility, not measured learning outcomes or blanket language verification.

**中文：**本人明确“什么算一个知识点”及不可破坏的ID边界，要求AI按照合同工作；实际校验负责结构与兼容性，语言准确性必须另行审核，不能互相冒充。

## B · Testing authorized delivery instead of trusting a proposed fix

- **Owner's requirement:** invited users should load content without manual files; unauthorized users must not download it. Keep private infrastructure, personal records and content outside the public frontend. Do not access the Mac keychain or reconfigure unrelated projects.
- **Owner's decision:** retain private content delivery and require actual revocation, isolation and loading checks. Where CLI authorization conflicted with the keychain boundary, use the authorized Dashboard workflow instead.
- **AI assistance:** analyze a direct-storage/CDN revocation window, prepare an authorization-checking download function and targeted tests, then report which checks ran and which remained blocked. This was an AI-assisted technical solution, not a claim that the owner hand-coded the function.
- **Executed verification:** historical records show an authorized QA request succeeding, the same QA being denied after revocation, and private/no-store delivery behavior; subsequent release records cover approved-package loading and cache reuse. Only isolated QA records were written during those checks.
- **Result and limits:** the production release uses invitation-aware private delivery. Revocation blocks future authorized access; it cannot retrieve content already cached on a device. This public demo does not rerun those private backend tests.

**中文：**本人提出内容保护及权限边界，并要求依据真实测试验收；AI定位下载撤销窗口并辅助实现。最终判断依靠授权/撤销前后的实际结果，而不是直接接受“修好了”的结论。

## C · Converting screenshot feedback into a bounded release

- **Owner's requirement:** simplify ordinary study: hide Notes, English definitions and per-card metadata; show learning content directly; preserve groups, indexes, bookmarks, progress and underlying content. Add whole-card navigation without breaking internal controls or directory scroll.
- **Owner's decision:** accumulate V1.2.3 UI work locally, review it through repeated use, then authorize one formal release. Do not migrate local test records into production or redesign unrelated features.
- **AI assistance:** inspect render-layer associations, implement scoped UI changes, add/regress interactions, build and audit release artifacts.
- **Executed verification:** V1.2.3 reused a passing 52-test unit suite and 14 cumulative local browser groups, then ran nine necessary online check groups. Records distinguish reused evidence from newly executed checks; the three widths were 375, 768 and 1440 px.
- **Result and limits:** the approved release retained content and backend contracts while simplifying reading. Screenshots in this repository are current original-sample renders, not fabricated historical before/after production evidence. No conversion or satisfaction uplift was measured.

**中文：**本人通过体验和截图提出明确修改，再用保护范围约束AI，先本地验收、后集中发布。验证证明功能与范围符合要求，不夸大成用户满意度或效率提升数据。

## The repeatable method

**Define the requirement → decompose the work → use AI assistance → apply human judgment → verify against acceptance criteria → authorize release.**

Each step should leave enough evidence to distinguish a proposed solution, a passing local test and an actual deployed result. Account credentials, private source content and raw QA reports are not included here.
