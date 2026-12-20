/** Independently authored showcase samples. No private corpus, textbook excerpts or production IDs. */
export interface Example {
  en: string;
  zh: string;
}
export interface Item {
  id: string;
  expression: string;
  meaning: string;
  examples: Example[];
  pattern?: string;
}
export interface Group {
  title: string;
  items: Item[];
}
export interface Card {
  id: string;
  kind: "A" | "B" | "C";
  title: string;
  meaning: string;
  groups: Group[];
}
export interface Chapter {
  id: string;
  source: string;
  title: string;
  category: string;
  word?: string;
  wordClass?: string;
  cards: Card[];
}
export interface Source {
  id: string;
  name: string;
  chinese: string;
  description: string;
  icon: "conversation" | "network";
}
const item = (
  id: string,
  expression: string,
  meaning: string,
  pairs: [string, string][],
  pattern?: string,
): Item => ({
  id: "demo-" + id,
  expression,
  meaning,
  examples: pairs.map(([en, zh]) => ({ en, zh })),
  pattern,
});
const card = (
  id: string,
  kind: Card["kind"],
  title: string,
  meaning: string,
  groups: Group[],
): Card => ({ id: "demo-card-" + id, kind, title, meaning, groups });
const single = (id: string, i: Item) =>
  card(id, "A", i.expression, i.meaning, [
    { title: "Everyday use", items: [i] },
  ]);
export const sources: Source[] = [
  {
    id: "expressions",
    name: "Everyday Expressions",
    chinese: "日常口语表达",
    description: "Turn small everyday situations into natural, usable English.",
    icon: "conversation",
  },
  {
    id: "patterns",
    name: "Core Word Patterns",
    chinese: "核心词汇与搭配",
    description:
      "Explore how familiar words connect to different meanings and patterns.",
    icon: "network",
  },
];
export const chapters: Chapter[] = [
  {
    id: "flexible-plans",
    source: "expressions",
    title: "A little room for change",
    category: "Planning together",
    cards: [
      single(
        "room",
        item("room", "leave room for changes", "为调整留出空间", [
          [
            "Let's leave room for changes before we print the workshop schedule.",
            "印制工作坊日程前，我们先为调整留些余地。",
          ],
        ]),
      ),
      single(
        "last-detail",
        item(
          "last-detail",
          "I'll handle the last detail.",
          "最后一个细节我来处理。",
          [
            [
              "You can greet the guests; I'll handle the last detail at the desk.",
              "你去迎接来宾，桌台那边最后一个细节我来处理。",
            ],
          ],
        ),
      ),
      card("workable", "B", "Finding a workable plan", "让计划更容易执行", [
        {
          title: "Invite a practical suggestion",
          items: [
            item(
              "easier",
              "What would make this easier?",
              "怎样能让这件事更容易一些？",
              [
                [
                  "The rehearsal feels rushed. What would make this easier for everyone?",
                  "这次排练有些仓促。怎样能让大家轻松一些？",
                ],
                [
                  "What would make this easier: a shorter form or a quick phone call?",
                  "怎样更方便：缩短表格，还是快速打个电话？",
                ],
              ],
            ),
            item("adjust", "adjust as we go", "一边做一边调整", [
              [
                "We have a rough route for the art walk, and we can adjust as we go.",
                "艺术漫步的大致路线已经有了，我们可以边走边调整。",
              ],
              [
                "Let's try the new seating plan and adjust as we go.",
                "我们先试试新的座位安排，再逐步调整。",
              ],
            ]),
          ],
        },
      ]),
    ],
  },
  {
    id: "kind-clarity",
    source: "expressions",
    title: "Clear, considerate replies",
    category: "Everyday collaboration",
    cards: [
      single(
        "check-detail",
        item(
          "check-detail",
          "Could I check one detail?",
          "我可以确认一个细节吗？",
          [
            [
              "Could I check one detail before I send the poster to the printer?",
              "把海报发给印刷店之前，我可以确认一个细节吗？",
            ],
          ],
        ),
      ),
      single(
        "small-start",
        item(
          "small-start",
          "Let's start with the simplest option.",
          "我们先从最简单的方案开始。",
          [
            [
              "We don't need a new app for this. Let's start with the simplest option.",
              "这件事不需要开发新应用，我们先从最简单的方案开始。",
            ],
          ],
        ),
      ),
      card(
        "considerate",
        "B",
        "A considerate way forward",
        "清楚表达，同时照顾对方",
        [
          {
            title: "Make space for a response",
            items: [
              item("no-rush", "There is no rush to decide.", "不用急着决定。", [
                [
                  "There is no rush to decide which photo goes on the cover.",
                  "不用急着决定哪张照片放封面。",
                ],
                [
                  "Take the fabric samples home. There is no rush to decide.",
                  "把布料样本带回家吧，不用急着决定。",
                ],
              ]),
              item(
                "clear-next",
                "What should we do next?",
                "我们接下来该做什么？",
                [
                  [
                    "The shelves are assembled. What should we do next?",
                    "架子组装好了，我们接下来该做什么？",
                  ],
                  [
                    "We have agreed on the story. What should we do next for the recording?",
                    "故事已经商量好了，录音方面我们接下来该做什么？",
                  ],
                ],
              ),
            ],
          },
        ],
      ),
    ],
  },
  {
    id: "shape-patterns",
    source: "patterns",
    title: "shape",
    word: "shape",
    wordClass: "verb / noun",
    category: "From a physical outline to an idea",
    cards: [
      card("shape", "C", "shape", "形状；形成、影响", [
        {
          title: "01 Form and outline",
          items: [
            item(
              "shape-dough",
              "shape something into something",
              "把某物塑造成某种形状",
              [
                [
                  "Mira shaped the dough into tiny boats for the school fair.",
                  "米拉把面团捏成小船，准备带到学校义卖会。",
                ],
                [
                  "We shaped the paper into a loose ring around the lamp.",
                  "我们把纸围成一个松松的圆环，套在灯的周围。",
                ],
              ],
              "shape + object + into + shape",
            ),
            item("shape-of", "the shape of something", "某物的形状", [
              [
                "The shape of the window inspired the illustrator's border design.",
                "窗户的形状启发了插画师的边框设计。",
              ],
              [
                "Trace the shape of the leaf before you paint it.",
                "先描出叶子的轮廓，再上色。",
              ],
            ]),
          ],
        },
        {
          title: "02 Ideas and influence",
          items: [
            item("shape-idea", "shape an idea", "逐渐形成一个想法", [
              [
                "Talking to the volunteer helped me shape an idea for the reading corner.",
                "与志愿者交谈后，我逐渐形成了阅读角的构想。",
              ],
              [
                "We need time to shape the idea before choosing a title.",
                "定标题之前，我们需要时间把想法理清。",
              ],
            ]),
            item("take-shape", "take shape", "逐渐成形", [
              [
                "The community garden is beginning to take shape behind the library.",
                "图书馆后面的社区花园开始有了模样。",
              ],
              [
                "After two sketches, the exhibition layout started to take shape.",
                "画了两张草图后，展览布局逐渐清晰起来。",
              ],
            ]),
          ],
        },
      ]),
    ],
  },
  {
    id: "share-patterns",
    source: "patterns",
    title: "share",
    word: "share",
    wordClass: "verb / noun",
    category: "Sharing things, thoughts and responsibility",
    cards: [
      card("share", "C", "share", "分享；共同使用、承担", [
        {
          title: "01 Things and space",
          items: [
            item(
              "share-with",
              "share something with someone",
              "与某人分享或共用某物",
              [
                [
                  "I share a small studio with a ceramic artist.",
                  "我和一位陶艺家共用一间小工作室。",
                ],
                [
                  "Would you like to share these seed packets with the gardening group?",
                  "你愿意把这些种子和园艺小组分享吗？",
                ],
              ],
              "share + object + with + person",
            ),
            item("share-of", "a share of something", "某物的一份", [
              [
                "Each stall pays a share of the lighting costs.",
                "每个摊位都承担一部分照明费用。",
              ],
              [
                "Lena put her share of the prize toward new art materials.",
                "莉娜把自己分得的奖金用来买新画材。",
              ],
            ]),
          ],
        },
        {
          title: "02 Thoughts and responsibility",
          items: [
            item("share-thought", "share a thought", "分享一个想法", [
              [
                "Before we finish, may I share a thought about the welcome sign?",
                "结束前，我能说说对欢迎牌的一个想法吗？",
              ],
              [
                "Omar shared a thoughtful suggestion about making the entrance quieter.",
                "奥马尔提出了一个周到的建议，让入口处更安静些。",
              ],
            ]),
            item("share-work", "share the responsibility", "共同承担责任", [
              [
                "The two coordinators share the responsibility for checking the safety list.",
                "两位协调员共同负责检查安全清单。",
              ],
              [
                "We should share the responsibility instead of asking one volunteer to do everything.",
                "我们应该共同承担责任，而不是让一个志愿者包办所有事情。",
              ],
            ]),
          ],
        },
      ]),
    ],
  },
];
export interface Question {
  id: string;
  item: string;
  type: "gap" | "recall" | "scenario";
  prompt: string;
  answer: string;
}
export const questions: Question[] = [
  {
    id: "demo-q-room",
    item: "demo-room",
    type: "gap",
    prompt:
      "Complete: Let’s leave ___ for changes before we print the schedule.",
    answer: "room",
  },
  {
    id: "demo-q-easier",
    item: "demo-easier",
    type: "scenario",
    prompt:
      "排练安排让大家有压力。用一句开放式问题，邀请大家提出更轻松的做法。",
    answer: "What would make this easier for everyone?",
  },
  {
    id: "demo-q-detail",
    item: "demo-check-detail",
    type: "recall",
    prompt: "发出海报前，你想礼貌地确认一个细节。你会怎么说？",
    answer: "Could I check one detail before I send the poster?",
  },
  {
    id: "demo-q-shape",
    item: "demo-take-shape",
    type: "gap",
    prompt: "Complete: After two sketches, the layout started to take ___.",
    answer: "shape",
  },
  {
    id: "demo-q-share",
    item: "demo-share-work",
    type: "scenario",
    prompt: "不想让一名志愿者独自包办所有事，如何提议大家共同承担责任？",
    answer: "We should share the responsibility.",
  },
  {
    id: "demo-q-idea",
    item: "demo-shape-idea",
    type: "recall",
    prompt: "用 shape 表达：这次讨论帮助我逐渐形成了一个想法。",
    answer: "The discussion helped me shape an idea.",
  },
];
export const items = chapters.flatMap((ch) =>
  ch.cards.flatMap((c) =>
    c.groups.flatMap((g) =>
      g.items.map((item) => ({ item, card: c, chapter: ch, group: g.title })),
    ),
  ),
);
export const stats = {
  sources: sources.length,
  chapters: chapters.length,
  cards: chapters.flatMap((c) => c.cards).length,
  items: items.length,
  examples: items.reduce((n, x) => n + x.item.examples.length, 0),
  questions: questions.length,
};
