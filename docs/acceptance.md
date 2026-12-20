# Acceptance / 验收与证据边界

## Public demo: executed local checks

| Check                           | Actual result                                                                                                                                                                                                                                        |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript and production build | Passed. Approximately 300 KB JavaScript / 96 KB gzip, plus 21 KB CSS / 5 KB gzip in the measured local build. No source maps.                                                                                                                        |
| Unit tests                      | **5 passed**: original data/reference counts, deterministic A/B/C pages and anchors, seen-only review queues, round/item event idempotence, bookmark/Revisit independence and corrupt-state handling.                                                |
| Browser tests                   | **5 passed** in isolated Chromium: the learning → bookmark → Collection → Recall → Progress → reset loop; core-word group controls and deep-link refresh; 375, 768 and 1440 px routes with no horizontal overflow or fixed-footer obstruction.       |
| Network boundary                | Browser interception observed no unexpected external requests. The static app declares `connect-src 'none'`; no production Auth or sync client is included.                                                                                          |
| Reset scope                     | Verified that reset replaces only `wordwise-showcase-demo:v1`, preserving an unrelated browser-storage key.                                                                                                                                          |
| Screenshots                     | **12 real Chromium captures**, including desktop and mobile. Original demo content only; no email, code, production account or user records. Total images remain below 1 MB in this capture set.                                                     |
| Content scope                   | Demo counts are computed from the actual typed dataset: 2 modules, 4 units, 8 cards, 16 items, 28 bilingual example pairs and 6 questions.                                                                                                           |
| Publication safety              | An explicit file allowlist and credential/origin/path scan is included in CI. Before the first push, a separate read-only review checks the complete fresh Git history and public files against private-corpus identifiers and long content strings. |

The [Pages workflow](https://github.com/xunian-lk/Wordwise-Showcase/actions/workflows/pages.yml) repeats unit, build and browser gates before publishing. Its run and `github-pages` environment expose the actual publication result. A local test pass alone is not a claim that Pages has deployed.

## Production baseline: reviewed evidence, not a public backend rerun

Source review and V1.2.3 release records support the stated production architecture and corpus metrics. That release reused a passing 52-test unit suite and cumulative browser acceptance, with nine necessary online check groups. Records covered authorized full knowledge loading, cache reuse, the existing QA session/sync, updated UI, publication protection and artifact review.

The public showcase does not repeat private OTP, invitation-capacity, account-isolation, backup or cross-device backend tests. It does not collect production tokens or access real user records. A public demo pass must not be used as proof that a private backend penetration test was performed.

## Limits

- Browser viewports and touch-ready design are not physical-device testing or a full assistive-technology audit.
- This independent demo omits cloud sync, real OTP, production backup tools, content updates and the large corpus's paging windows. Production chapter/word pagination is documented as a delivered product capability; the small public dataset does not simulate hundreds of units.
- No learning-outcome, conversion, adoption or satisfaction measurement is asserted.
- localStorage may be cleared or refused by a browser. No promise of permanent demo storage is made.
- GitHub Pages is a separate static deployment. The private Vercel project, its configuration and production repository are outside this workflow.

## 中文说明

公开演示已实际执行类型检查、构建、5项单元测试及5项隔离浏览器测试，覆盖主要学习闭环与三种宽度。截图为12张真实渲染图，只含原创演示内容。正式产品统计和技术说明来自只读工程及历史发布证据，没有把它们伪装成本次重新进行的云端测试。

公开发布前检查全新Git历史、待推送文件、截图及构建产物，并核对原私人仓库和生产版本未变。未进行物理手机、完整屏幕阅读器或真实学习效果实验；不把演示测试等同于生产安全渗透测试。
