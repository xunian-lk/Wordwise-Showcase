<p align="left"><img src="assets/wordwise-mark.svg" width="52" alt="Wordwise logo"></p>

# Wordwise

### Know less. Express more.

[![Build and Pages](https://github.com/xunian-lk/Wordwise-Showcase/actions/workflows/pages.yml/badge.svg)](https://github.com/xunian-lk/Wordwise-Showcase/actions/workflows/pages.yml)

**An AI-assisted product-delivery case study:** turning familiar English words into expressions learners can use in context.

[**Explore the interactive demo →**](https://xunian-lk.github.io/Wordwise-Showcase/) · [完整中文介绍](README.zh-CN.md) · [Product decisions](docs/iteration.md) · [Architecture](docs/architecture.md)

![Wordwise Library rendered with original public demo content](screenshots/library-desktop.jpg)

> **Two clearly separated experiences.** This public showcase runs without an account and uses independently authored samples. The [production product](https://wordwise-five.vercel.app) is an invitation-only private beta. No production corpus, user records, credentials or backend configuration is included here.

## The problem

Recognizing a word does not always make it available in conversation. A learner may know an individual word while struggling with its collocations, sentence patterns, register or meaning in a particular situation.

Wordwise grew from a practical personal-learning need: make expressions, bilingual context and active recall easier to revisit, without turning study into a dashboard of tasks or mastery scores. Its target users are English learners who want to express themselves more naturally in daily, study and workplace situations. This is a product hypothesis developed through hands-on use and iteration; no market survey, interview programme or learning-outcome study is claimed.

## The experience

| Module                   | What it helps a learner do                                                                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Everyday Expressions** | Build useful expressions from recognizable daily situations.                                                                                        |
| **Core Word Patterns**   | Connect a familiar word to collocations, sentence patterns and semantic groups.                                                                     |
| **Review**               | Revisit seen items with **Refresh**, or retrieve them through **Recall**.                                                                           |
| **Collection**           | Save individual expressions, search in English or Chinese, and return to the exact item.                                                            |
| **Progress**             | See chapter coverage and **My Word Universe**, without equating browsing with mastery.                                                              |
| **Account**              | In production: email OTP, invitation-based access and personal cross-device sync. In this demo: a clearly labelled local session and reset control. |

## Verified production baseline

**Wordwise V1.2.3 is released.** The following figures describe the private production knowledge base, verified through the actual content service and historical release records:

| Learning modules | Chapters | Independent items | Bilingual example pairs | Static review questions |
| :--------------: | :------: | :---------------: | :---------------------: | :---------------------: |
|      **2**       | **165**  |     **2,465**     |        **4,605**        |         **787**         |

The private beta has a **20-member invitation capacity**, excluding administrator and test accounts. This is a configured limit, **not a claim of 20 acquired or active users**. No revenue, growth or measured learning improvement is claimed.

The public demo contains **2 modules, 4 units, 8 cards, 16 items, 28 bilingual example pairs and 6 questions**. These small original samples are separate from the production figures above.

## A closer look

All images below are **actual browser renders with original demo content and isolated demo records**. They contain no production learning materials or personal accounts.

| Contextual learning                                                                     | Active recall                                                                     |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| [![Learning Path](screenshots/learning-desktop.jpg)](screenshots/learning-desktop.jpg)  | [![Recall](screenshots/recall-desktop.jpg)](screenshots/recall-desktop.jpg)       |
| Saved expressions                                                                       | Knowledge progress                                                                |
| [![Collection](screenshots/collection-desktop.jpg)](screenshots/collection-desktop.jpg) | [![Progress](screenshots/progress-desktop.jpg)](screenshots/progress-desktop.jpg) |

[View the complete screenshot gallery, including mobile, core-word groups and Account →](docs/screenshots.md)

## My role and how AI was used

I owned the product problem, positioning, information architecture, interaction decisions, structured knowledge requirements, technical trade-offs, scope control, acceptance criteria and release decisions.

GPT and Codex assisted with analysis, content workflows, implementation, debugging and validation. I directed and reviewed the work through explicit constraints, staged acceptance and repeated product use. **This is AI-assisted product development; I do not claim to have hand-written every line of code.** The running product uses authored content and deterministic learning logic, with no runtime LLM integration.

[Product design](docs/product-design.md) · [Four iteration cases](docs/iteration.md) · [Acceptance and evidence boundaries](docs/acceptance.md)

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
