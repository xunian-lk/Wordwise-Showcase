# Product design / 产品设计

[English overview](../README.md) · [完整中文介绍](../README.zh-CN.md)

## A learning problem, not a task dashboard

The original need was personal and concrete: collecting familiar vocabulary was easier than retrieving a natural expression at the right moment. Wordwise treats an independently usable expression as the smallest learning unit. Bilingual examples show context; patterns and semantic groups show how a word works.

The audience is English learners seeking everyday, academic or workplace transfer. These are intended use cases, not validated market segments. No fabricated interviews or outcome metrics are used in this case study.

## Information architecture

- **Library**: two equal learning modules; a module card resumes reading, with a separate Contents entry.
- **Contents**: actual imported units in source order, with whole-card chapter entry.
- **Learning Path**: a fixed footer, deterministic knowledge pages and a separately scrolling chapter directory.
- **Review**: Refresh and Recall. Recall integrates the available gap, recall and scenario question types.
- **Collection**: independent-item bookmarks, bilingual search, filtering and original-item navigation.
- **Progress**: coverage and unique reviewed items, with core-word views inside their learning module.
- **Account & Settings**: production identity/sync operations; low-frequency information is separated from ordinary study.

The public demo represents these interactions with four original units. It does not expose a miniature copy of the production textbooks.

## Knowledge presentation

| Card type | Intent                                    | Deterministic page rule                                                 |
| --------- | ----------------------------------------- | ----------------------------------------------------------------------- |
| A         | A relatively light expression             | Pair adjacent A cards, respecting order and chapter boundaries.         |
| B         | A complex expression with related uses    | One complete B card per page; scroll inside the page as needed.         |
| C         | A core word with multiple semantic groups | One existing semantic group per page; retain independent item identity. |

An item can be saved, revisited, located and reviewed independently of its parent card. A page turn or bookmark never constitutes a completed learning item.

V1.2.3 emphasizes the English expression, Chinese meaning and bilingual examples. Notes, editorial metadata and English definitions are hidden in the reader; their underlying production data remains intact. Priority-driven reading disclosures were removed. Meaningful groups, indexes and status squares remain.

## Low-pressure progress

The production visibility rule requires sufficient visible item content for approximately 600 ms, with hidden tabs and clipped viewport areas excluded. Seen status is a record of exposure, not a mastery judgment. Review statistics count valid events and distinct items, rather than inventing a proficiency percentage.

The demo uses a conservative local visibility timer and the same distinction between page position and seen progress. It is a bounded demonstration, not the entire production observation/sync implementation.

## Visual and interaction system

Obsidian Blue uses a low-saturation palette: background `#E2E6ED`, surface `#F6F8FC`, primary `#283B57`, text `#182236`, border `#B8C3D4`, secondary `#59667B`. Viewed and unviewed squares use `#A9C3DF` and `#D4DAE4`.

Whole-card links support pointer, keyboard and touch, with separate internal controls. Numbered chapter labels wrap in their own column. The fixed reading footer remains reachable while long content scrolls inside the knowledge page. Reduced-motion preferences are respected.

## My responsibility / 本人职责

I defined the learning unit, card rules, navigation, acceptance conditions and privacy boundary. I selected the staged implementation scope and reviewed AI-assisted outputs through actual product use. GPT and Codex contributed analysis and implementation; product ownership and release decisions stayed with me.

本案例展示的是从个人需求到可使用产品的完整交付过程。没有把代码全部归为本人手写，也没有把配置的内测名额当作真实用户增长。公开演示的内容、状态与后台均与正式产品隔离。
