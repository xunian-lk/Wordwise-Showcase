# Four product decisions / 四个产品迭代案例

These cases use recorded requirements, implementations and release evidence. They claim no measured conversion, retention, learning gain or development-speed uplift. Current public screenshots use original demo samples; they are not historical production screenshots.

## 1 · From word lists to usable expression units

- **Problem:** recognizing a word did not reliably make an expression available in conversation. A large core-word card could conceal independently useful meanings.
- **Options:** isolated word/translation study; a whole card as one learning unit; or separate usable expressions within A/B/C structures. These are documented design alternatives, not experimentally ranked competitors.
- **Decision:** use independently identified expressions, bilingual contexts, patterns and semantic groups. A/B/C represent different content complexity.
- **Trade-off:** richer structure requires more careful content editing and reference validation than a flat word list. It avoids treating every word-list entry or entire core-word system as one equivalent point.
- **Implementation:** Collection, Review and seen states reference individual items. Deterministic pages preserve adjacent light cards, full complex cards and core-word groups without changing identity.
- **Evidence:** content-service/reference checks and A/B/C rendering/pagination acceptance; the verified production baseline contains 2,465 independent items. [Actual original-sample learning view](../screenshots/learning-core-word.jpg).
- **Limitations:** a coherent learning model does not prove better retention. The public demo illustrates the organization with 16 items, not the full private corpus.

**中文提要：**以独立用法而非单词数或整张核心词卡片计数，兼顾轻量表达与复杂语义体系；代价是编辑和校验更严格，未声称实验证明学习效果提升。

## 2 · From manual files to authorized automatic knowledge loading

- **Problem:** obtaining and importing JSON created friction before first study. Bundling the full content in a public frontend conflicted with the content boundary.
- **Options:** retain manual import; package content with the programme; or separate the programme from invitation-authorized private delivery and a local cache.
- **Decision:** move normal first use to email login and automatic authorized content loading; retain failure-safe caching and low-frequency recovery capability.
- **Trade-off:** delivery gains a backend authorization/version boundary. Browser storage can be cleared, and revoking access cannot erase a previously cached offline copy. Private access is not a copyright licence.
- **Implementation:** private package delivery, local integrity validation and version-aware replacement; a failed download does not replace an existing valid package. Invitation checks govern future access.
- **Evidence:** historical first-load/cache/corrupted-update and denial checks; V1.2.3 online acceptance verified actual full-package loading and cache reuse. [Architecture boundary](architecture.md) and [AI-assisted handling of revocation](ai-collaboration.md).
- **Limitations:** this public demo has no cloud content endpoint. It does not repeat private authorization tests or distribute the production package.

**中文提要：**从“先找文件”转为获邀登录后自动加载，同时让内容与公开程序分离；本地缓存提升离线可用性，但不承诺永久保存或远程收回。

## 3 · From a single browser to account-isolated continuity

- **Problem:** local-only progress did not follow the learner between phone and computer. Silently replacing or assigning old records could lose data or mix accounts.
- **Options:** manual learning-record backups; network-dependent writes; or local-first account-scoped records with asynchronous merge and retry.
- **Decision:** add email OTP and account isolation while keeping normal learning local-first. Require explicit ownership/merge handling for pre-existing local records.
- **Trade-off:** conflict handling, durable outbox state and event idempotence add complexity; asynchronous sync is not an instantaneous guarantee while offline. Backups remain a separate recovery option.
- **Implementation:** local writes do not wait for the cloud; queued operations retry and deduplicate. Seen, saved, Revisit, review events and per-source positions retain distinct meanings.
- **Evidence:** Phase 9 isolation/offline/retry/idempotence and real-session acceptance; V1.2.3 retained the protocol and checked the existing QA session/sync. [Technical account](architecture.md), [verification scope](acceptance.md).
- **Limitations:** public localStorage only demonstrates local interactions, not real OTP or cross-device sync. Browser profiles in historical tests are not claimed as two physical devices.

**中文提要：**选择本地优先而非把每次学习操作绑定网络，以账号范围、离线队列和去重保护连续性；云同步有延迟与冲突处理成本，不把演示浏览器状态冒充跨设备后台。

## 4 · From long, technical pages to a quieter learning flow

- **Problem:** long chapter scrolling, editorial metadata, redundant controls and long directories interrupted reading. A broad parent-card definition could misrepresent a specific use.
- **Options:** keep continuous reading and auxiliary disclosures; add more mode switches; or simplify the default experience while preserving underlying content and independent controls.
- **Decision:** deterministic immersive pages, a persistent navigation footer, direct learning content, whole-card entry and a numbered independently scrolling directory. Hide Notes, English definitions and per-card source metadata without deleting fields.
- **Trade-off:** fewer technical details in ordinary study; long B cards still need internal scrolling. Page position is not a completion indicator, and core-word grouping remains visible.
- **Implementation:** V1.2.3 accumulated locally before release. Chapter Progress is separately collapsible; My Word Universe opens by default. Inner group disclosures and Contents links do not activate outer card navigation.
- **Evidence:** passing 52-test unit baseline, 14 cumulative local browser groups at 375/768/1440 px, and nine formal online check groups. [Actual public learning render](../screenshots/learning-desktop.jpg), [public progress render](../screenshots/progress-desktop.jpg), [acceptance boundaries](acceptance.md).
- **Limitations:** the screenshots illustrate delivered behavior with original samples, not a historical production comparison. Personal use informed iteration; no systematic satisfaction or conversion improvement was measured.

**中文提要：**以功能减法突出表达和语境，保留有学习价值的关系、索引与独立状态；实际验收覆盖定位、翻页、目录滚动及内层控件，不虚构改版收益。
