# Four product decisions / 四个产品迭代案例

These cases summarize actual product decisions and historical acceptance records. They do not claim measured conversion, retention, learning gain or development-speed improvements.

## 1 · From word lists to usable expression units

**Problem.** Recognizing vocabulary did not reliably translate into natural sentences. A core word may have several independently useful patterns, and one large card cannot stand in for all of them.

**Choice.** Define A/B/C presentation types, bilingual contextual examples and stable independent item identity. Core-word cards retain their semantic groups; Collection and Review work at item level.

**Result.** Everyday Expressions and Core Word Patterns share one learning model while preserving their different organization. Production coverage is counted from actual eligible items, not from a book's advertised word count.

**Evidence.** Content-service/schema validation, item-reference checks, original-order paging tests and A/B/C rendering acceptance. The V1.2.3 production baseline contains 2,465 independent items. The public demo's smaller dataset demonstrates the organization rather than reproducing that corpus.

## 2 · From manual files to authorized automatic knowledge loading

**Problem.** Requiring a learner to obtain and import a knowledge file made first use cumbersome. Uploading content as a public frontend asset created an unsuitable content boundary.

**Choice.** Separate the programme from knowledge content. Add authorized private delivery, a local content cache, integrity validation, version-aware updates and failure retention. Access depends on the current invitation, not merely possession of a session.

**Result.** Invited production users authenticate by email and load approved content automatically. Existing cache remains usable through ordinary download failures; the public repository contains none of the private package.

**Evidence.** Historical first-load, cache-reuse, corrupted-update and access-denial acceptance; V1.2.3 release checks verified actual authorized full-package loading and cache reuse. Revocation does not promise to erase an offline copy already held on a device.

## 3 · From a single browser to account-isolated continuity

**Problem.** Local-only records made it difficult to continue learning on a phone and computer, while replacing or mixing old records risked data loss.

**Choice.** Add passwordless email OTP, independent account scopes, local-first state writes, a persistent sync outbox and merge-safe event handling. Preserve prior local records with explicit ownership confirmation instead of silently assigning them to an account.

**Result.** Production learning records can synchronize across authorized devices. Bookmarks, Revisit, review events and reading positions remain distinct; ordinary learning does not wait for cloud responses.

**Evidence.** Phase 9 account-isolation, offline/retry, idempotence and real-session acceptance records; V1.2.3 retained the same backend protocol and verified the existing QA session and synchronized state. The public demo does not collect accounts or claim to test that private backend.

## 4 · From long, technical pages to a quieter learning flow

**Problem.** Continuous chapter scrolling, editorial metadata, redundant buttons and long directories distracted from expressions and context. A shared card-level English overview could also be misleading when shown beside a specific use.

**Choice.** Use deterministic immersive pages with a persistent footer, hide auxiliary metadata, remove English definitions from the reading UI without deleting data, and show all learning priorities directly. Add whole-card navigation with independent inner controls, numbered chapter columns and separate Progress disclosures.

**Result.** V1.2.3 preserves the knowledge corpus and item granularity while simplifying ordinary reading. Chapter Progress is independently collapsible; My Word Universe opens by default. Library, Contents and Progress share restrained card feedback.

**Evidence.** Reused 52-test production unit suite and local cumulative browser acceptance at 375/768/1440 px; exact-item/Continue checks, long-directory scroll checks, card/control isolation and viewport dwell checks. The formal release included nine online check groups. These are verification results, not a measured satisfaction increase.

---

中文提要：四个案例分别说明知识颗粒度、内容交付边界、账号连续性和界面减负的真实取舍。每项都区分原始问题、选择、已实现结果及证据；没有把个人体验反馈扩大为系统性市场调研，也没有虚构改版收益百分比。
