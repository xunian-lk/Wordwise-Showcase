<p align="left"><img src="assets/wordwise-mark.svg" width="52" alt="Wordwise logo"></p>

# Wordwise

### Know less. Express more.

[![Build and Pages](https://github.com/xunian-lk/Wordwise-Showcase/actions/workflows/pages.yml/badge.svg)](https://github.com/xunian-lk/Wordwise-Showcase/actions/workflows/pages.yml)

**An expression-learning platform—and an AI-assisted product-delivery case study.** Wordwise connects familiar words to natural expressions, collocations, bilingual contexts and active recall. It addresses a personal learning gap: recognizing vocabulary does not always mean being able to use it in conversation.

[**Explore the Interactive Demo →**](https://xunian-lk.github.io/Wordwise-Showcase/) · [**Product Case Study**](docs/iteration.md) · [**Production Product — Invitation Only**](https://wordwise-five.vercel.app)

[完整中文介绍](README.zh-CN.md) · [Optional three-minute Quick Tour](https://xunian-lk.github.io/Wordwise-Showcase/#/tour)

## Project at a glance

**Production V1.2.3 is released.** These figures come from actual content validation and release records and describe the private product:

| Learning modules | Chapters | Independent items | Bilingual example pairs | Static review questions |
| :---: | :---: | :---: | :---: | :---: |
| **2** | **165** | **2,465** | **4,605** | **787** |

**20-seat invitation-only beta** is a configured capacity excluding administrator/test accounts—not a claim of 20 acquired or active users.

**Public Showcase V1.1 is separate:** 2 modules, 4 units, 8 cards, 16 original items, 28 bilingual example pairs and 6 questions. No account or production connection is required. No textbook package or real user record is included.

## My role

I owned the product problem, positioning, information architecture, interaction design, knowledge granularity, priorities, scope boundaries, acceptance criteria and release decisions. GPT and Codex assisted analysis, design exploration, content workflows, implementation, debugging and validation. I decomposed tasks, reviewed alternatives and tested the experience before authorizing releases; **I do not claim to have hand-written every line of code.**

My background combines undergraduate study in Information and Computing Science with master's study in Educational Psychology at The University of Queensland. This case supports my applications for **AI Product Manager** and **AI Presales / Solutions** roles through evidence of product judgment, technical understanding and delivery ownership.

Wordwise is **AI-assisted product development**, not an AI-native application with a runtime LLM. No market survey, interview programme, revenue, adoption growth or learning-outcome study is claimed.

## Live demo

![Actual Wordwise Library with original demo content](screenshots/library-desktop.jpg)

Start anywhere, or follow the optional [Quick Tour](https://xunian-lk.github.io/Wordwise-Showcase/#/tour):

1. Read contextual expressions in **Everyday Expressions**, then explore connected uses in **Core Word Patterns**.
2. Bookmark an independent item and find it in **Collection**; search in English or Chinese and return to the exact item.
3. Try **Recall** after reading, reveal the reference, and optionally add **Revisit**. Answers are not graded.
4. Inspect **Progress** and **My Word Universe**. Viewed means encountered, reviewed means revisited, and neither means mastered.

Learning dwell, bookmarks and review actions create only your own local demo state. Opening the tour adds no records. **Account & Settings → Reset demo data** resets only that state.

| Contextual learning | Recall without a score |
| --- | --- |
| [![Learning Path](screenshots/learning-desktop.jpg)](screenshots/learning-desktop.jpg) | [![Recall](screenshots/recall-desktop.jpg)](screenshots/recall-desktop.jpg) |

[Actual screenshot gallery, including mobile →](docs/screenshots.md) · [90秒中文版演示脚本](docs/demo-script.md)

## Product decisions & AI collaboration

[Four documented decisions](docs/iteration.md) use the same structure: problem → options → decision → trade-off → implementation → evidence → limitations.

- **Expressions rather than word counts:** independent usable items support learning, bookmarks and review.
- **Manual files to authorized delivery:** simplify first use while separating private content from the public frontend.
- **Single-device to local-first continuity:** preserve responsive local actions and isolate account records.
- **Feature subtraction:** reduce technical clutter while retaining groups, indexes, progress and accessible navigation.

[AI collaboration cases](docs/ai-collaboration.md) distinguish my requirements and decisions, AI assistance, executed checks and the result. Evidence includes content-contract checks, an authorization/revocation issue and the local-to-release V1.2.3 UI process. No unmeasured efficiency or satisfaction uplift is asserted.

[Product design](docs/product-design.md) · [Acceptance and evidence boundaries](docs/acceptance.md)

## Architecture with a purpose

![Production and public demo architecture, with separate data boundaries](assets/architecture.svg)

The production system combines React and TypeScript with Supabase Auth, private knowledge delivery, PostgreSQL account isolation, IndexedDB caching and asynchronous personal-record sync. Local-first learning keeps ordinary interactions independent of network latency. GitHub and Vercel support the production delivery workflow.

**The public demo is independently implemented and deliberately smaller:** React/TypeScript, hash routes, bundled original samples and a dedicated localStorage key. It contains no Supabase client, production API destination, email collection or cloud sync. It is published separately on GitHub Pages.

[Read the actual architecture and trade-offs →](docs/architecture.md)

## Run and verify

Use Node.js 24 and npm.

```bash
npm ci
npm run dev
# Open http://127.0.0.1:4193/Wordwise-Showcase/

npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The demo stores its records under `wordwise-showcase-demo:v1`. **Account & Settings → Reset demo data** resets only that demo state. It does not connect to, migrate or clear production records. Storage may be unavailable or cleared by a browser; this is a portfolio demo, not a backup service.

GitHub Pages serves the project at `/Wordwise-Showcase/`. Hash routes preserve navigation and refresh under that repository path. The workflow builds and tests the demo before publishing. [Verification details](docs/acceptance.md).

## Repository boundaries

This repository starts with a new Git history. It includes selected brand assets, independent demo code, original samples and sanitized product documentation. The private Wordwise repository remains private. Original textbooks, production knowledge packages, personal backups, environment files, account identifiers and deployment credentials are excluded.

Third-party libraries retain their own licenses; see [notices](THIRD_PARTY_NOTICES.md). The private product and its learning corpus are outside this public repository.
