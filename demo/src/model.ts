import { chapters, items, questions, type Card, type Chapter } from "./data.ts";
export interface Page {
  key: string;
  cards: Card[];
  group?: number;
  ids: string[];
}
export function pagesFor(ch: Chapter): Page[] {
  const pages: Page[] = [];
  let a: Card[] = [];
  const add = (cards: Card[], group?: number) =>
    pages.push({
      key: cards[0].id + (group === undefined ? "" : ":" + group),
      cards,
      group,
      ids: cards.flatMap((c) =>
        (group === undefined ? c.groups : [c.groups[group]]).flatMap((g) =>
          g.items.map((i) => i.id),
        ),
      ),
    });
  const flush = () => {
    if (a.length) {
      add(a);
      a = [];
    }
  };
  for (const c of ch.cards) {
    if (c.kind === "A") {
      a.push(c);
      if (a.length === 2) flush();
    } else {
      flush();
      if (c.kind === "C") c.groups.forEach((_, n) => add([c], n));
      else add([c]);
    }
  }
  flush();
  return pages;
}
export function pageForItem(ch: Chapter, id: string) {
  return Math.max(
    0,
    pagesFor(ch).findIndex((p) => p.ids.includes(id)),
  );
}
export const STORAGE_KEY = "wordwise-showcase-demo:v1";
export interface Position {
  chapter: string;
  item: string;
}
export interface State {
  seen: string[];
  saved: string[];
  revisit: string[];
  events: { session: string; item: string; mode: "refresh" | "recall" }[];
  positions: Record<string, Position>;
}
export const empty = (): State => ({
  seen: [],
  saved: [],
  revisit: [],
  events: [],
  positions: {},
});
export function parseState(raw: string | null): State {
  try {
    const s = JSON.parse(raw ?? "null");
    const valid = new Set(items.map((i) => i.item.id));
    if (
      !s ||
      !["seen", "saved", "revisit"].every(
        (k) =>
          Array.isArray(s[k]) &&
          s[k].every((x: unknown) => typeof x === "string"),
      ) ||
      !Array.isArray(s.events) ||
      !s.positions ||
      typeof s.positions !== "object"
    )
      return empty();
    return {
      seen: [...new Set<string>(s.seen)].filter((id) => valid.has(id)),
      saved: [...new Set<string>(s.saved)].filter((id) => valid.has(id)),
      revisit: [...new Set<string>(s.revisit)].filter((id) => valid.has(id)),
      events: s.events.filter(
        (e: { session?: unknown; item?: unknown; mode?: unknown }) =>
          typeof e.session === "string" &&
          typeof e.item === "string" &&
          valid.has(e.item) &&
          ["refresh", "recall"].includes(String(e.mode)),
      ),
      positions: Object.fromEntries(
        Object.entries(s.positions).filter(
          (entry): entry is [string, Position] => {
            const [source, p] = entry;
            const v = p as Position;
            return (
              v &&
              chapters.some((c) => c.id === v.chapter && c.source === source) &&
              items.some(
                (i) => i.item.id === v.item && i.chapter.id === v.chapter,
              )
            );
          },
        ),
      ),
    };
  } catch {
    return empty();
  }
}
export function toggle(list: string[], id: string) {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}
export function reviewed(state: State) {
  return new Set(state.events.map((e) => e.item)).size;
}
export function recordReview(
  state: State,
  session: string,
  item: string,
  mode: "refresh" | "recall",
): State {
  if (
    !state.seen.includes(item) ||
    state.events.some((e) => e.session === session && e.item === item)
  )
    return state;
  return { ...state, events: [...state.events, { session, item, mode }] };
}
export function reviewQueue(
  state: State,
  mode: "refresh" | "recall",
  source = "all",
  revisit = false,
) {
  const eligible = items.filter(
    (x) =>
      state.seen.includes(x.item.id) &&
      (source === "all" || x.chapter.source === source) &&
      (!revisit || state.revisit.includes(x.item.id)),
  );
  return eligible
    .map((x) => ({
      indexed: x,
      question:
        mode === "recall"
          ? questions.find((q) => q.item === x.item.id)
          : undefined,
    }))
    .filter((x) => mode === "refresh" || x.question);
}
export function percent(ids: string[], seen: string[]) {
  return ids.length
    ? Math.round(
        (ids.filter((id) => seen.includes(id)).length / ids.length) * 100,
      )
    : 0;
}
export const chapterItems = (id: string) =>
  items.filter((i) => i.chapter.id === id).map((i) => i.item.id);
export const sourceItems = (id: string) =>
  items.filter((i) => i.chapter.source === id).map((i) => i.item.id);

/** Exposure status uses actual unique counts, never rounded percentages. */
export function exposureStatus(ids: string[], seen: string[]) {
  const eligible = new Set(ids), viewed = new Set(seen);
  const count = [...eligible].filter(id => viewed.has(id)).length;
  return count === 0 ? "Not started" : count === eligible.size ? "Fully viewed" : "Partly viewed";
}
