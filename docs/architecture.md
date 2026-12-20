# Architecture / 技术架构

![Architecture and boundary](../assets/architecture.svg)

## Implemented production system

| Layer              | Actual implementation                                                                                        | Product value                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Interface          | React, TypeScript, Vite, React Router and Lucide; Obsidian Blue visual system                                | Predictable UI, typed boundaries and reusable learning presentation.                             |
| Identity           | Supabase Auth, six-digit email OTP and persistent sessions                                                   | Passwordless access without a separate registration journey.                                     |
| Admission          | Server-enforced email allowlist, adjustable 20-member capacity, administrator/test exemptions                | Invitations reserve capacity before registration; client code cannot grant itself access.        |
| Knowledge delivery | Private Storage through an authorized download function; package integrity/structure checks; IndexedDB cache | First-use automatic loading with cache-first reading and safe update failure behavior.           |
| Personal records   | Separate local learning data and PostgreSQL account-scoped records protected by RLS                          | Learning can stay responsive while each user's records remain isolated.                          |
| Synchronization    | Persistent local outbox, retry, immutable requests, event deduplication and conflict handling                | Offline operations remain usable and synchronize without creating duplicate review events.       |
| Release            | Private GitHub repository and Vercel; platform protection retained for preview deployments                   | Controlled releases while invited users use the product's own email login on the formal address. |

Knowledge content and personal state are separate concerns. Cloud learning-state sync uses opaque associations, not textbook sentences, raw source identifiers or full backups. Browser-held content remains cached locally. Knowledge updates preserve stable associations and personal records.

The invitation capacity counts enabled ordinary invitations, not acquired users or successful registrations. Revocation blocks subsequent authorized server operations and frees an ordinary member seat. It does not delete personal records or promise to erase already cached offline content.

```mermaid
flowchart LR
  U[Invited learner] --> UI[React + TypeScript]
  UI --> AUTH[Email OTP / Supabase Auth]
  AUTH --> GATE[Server-side admission]
  GATE --> K[Authorized private knowledge delivery]
  K --> CACHE[IndexedDB content cache]
  UI <--> LOCAL[Local personal records + outbox]
  LOCAL <--> SYNC[Asynchronous state sync]
  SYNC <--> DB[PostgreSQL / account-level RLS]
  GH[Private GitHub] --> V[Vercel program deployment]
  V --> UI
```

## Independent public demo

The showcase is a separate React/TypeScript implementation with a fresh repository history. It reuses the authorized brand mark and visual/interaction vocabulary, while keeping its dataset and state model independent. No production project was copied wholesale.

- **Content**: a small, explicitly labelled set of independently authored examples in `demo/src/data.ts`.
- **State**: `wordwise-showcase-demo:v1` in localStorage, containing only demo item IDs, bookmarks, review events and navigation positions.
- **Networking**: no Auth client, backend API, cloud connection or email field; the static app's CSP uses `connect-src 'none'`.
- **Navigation**: React Router hash routes, with Vite assets rooted at `/Wordwise-Showcase/`.
- **Delivery**: a separate GitHub Pages Actions workflow. Unit, browser and build checks precede publication.
- **Reset**: replaces only the dedicated demo state, preserving unrelated browser storage.

The public demo intentionally omits real login, cloud sync, production migrations, the large content corpus, full backup management and large-scale pagination. It represents the core learning flow and is not evidence of production backend security by itself.

## Key trade-offs

1. **Private content, public programme boundary.** The production frontend can be delivered independently of authorized knowledge content; the showcase publishes only original samples.
2. **Local-first learning.** Ordinary study interactions do not wait for the network. Offline cache and sync queues add reconciliation complexity but protect learning continuity.
3. **Auth and authorization remain distinct.** Having a verified email session does not grant access without a current valid invitation.
4. **Deterministic pages.** Device width changes presentation, not the item-to-page relationship. Stable item identity protects saved locations as the corpus grows.
5. **Small demo, honest scope.** A no-login static demo lowers recruiter friction without exposing production accounts or pretending to implement cloud services locally.

## Implemented and excluded

All production components listed above were implemented by V1.2.3, based on source review and release records. AI was used in the development process. There is no runtime LLM, live generation, PWA or automatic textbook parsing represented as an implemented feature. No roadmap feature is presented as delivered.

Deployment references: [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [Vite static deployment](https://vite.dev/guide/static-deploy.html). These describe the public delivery mechanism, not production credentials or permissions.

中文说明：正式架构采用账号准入、授权知识交付、本地缓存及个人记录同步；公开演示采用独立样本与本地状态。图中不包含生产后台标识、表策略代码、凭据或具体授权配置。撤销在线访问不能抹除用户已下载的离线副本。
