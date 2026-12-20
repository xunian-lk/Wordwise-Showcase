import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  Link,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router";
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  MessageSquare,
  RotateCcw,
  UserRound,
  Waypoints,
} from "lucide-react";
import logo from "../../assets/wordwise-mark.svg";
import {
  sources,
  chapters,
  items,
  stats,
  type Item,
  type Chapter,
  type Card,
} from "./data.ts";
import {
  STORAGE_KEY,
  parseState,
  empty,
  toggle,
  pagesFor,
  pageForItem,
  reviewQueue,
  recordReview,
  reviewed,
  percent,
  exposureStatus,
  chapterItems,
  sourceItems,
  type State,
} from "./model.ts";
import "./style.css";
const Context = createContext<{
  state: State;
  update: React.Dispatch<React.SetStateAction<State>>;
  error: string;
}>({ state: empty(), update: () => {}, error: "" });
const useDemo = () => useContext(Context);
function Provider({ children }: { children: ReactNode }) {
  const [state, update] = useState(() => {
      try {
        return parseState(localStorage.getItem(STORAGE_KEY));
      } catch {
        return empty();
      }
    }),
    [error, setError] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setError("");
    } catch {
      setError(
        "This browser could not save demo data. Your current session still works.",
      );
    }
  }, [state]);
  return (
    <Context.Provider value={{ state, update, error }}>
      {children}
    </Context.Provider>
  );
}
function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState(0),
    root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  return (
    <div className="select" ref={root}>
      <span>{label}</span>
      <button
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={"list-" + label.replaceAll(" ", "-")}
        onClick={() => {
          setActive(
            Math.max(
              0,
              options.findIndex((o) => o.value === value),
            ),
          );
          setOpen(!open);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            return;
          }
          if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            setOpen(true);
            setActive((n) =>
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? options.length - 1
                  : Math.max(
                      0,
                      Math.min(
                        options.length - 1,
                        n + (e.key === "ArrowUp" ? -1 : 1),
                      ),
                    ),
            );
          }
          if (e.key === "Enter" && open) {
            e.preventDefault();
            onChange(options[active].value);
            setOpen(false);
          }
        }}
      >
        {options.find((o) => o.value === value)?.label}
        <ChevronDown size={16} />
      </button>
      {open && (
        <div
          className="options"
          id={"list-" + label.replaceAll(" ", "-")}
          role="listbox"
          aria-label={label}
        >
          {options.map((o, n) => (
            <button
              key={o.value}
              role="option"
              aria-selected={o.value === value}
              className={active === n ? "active-option" : ""}
              onMouseEnter={() => setActive(n)}
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
const options = [
  { value: "all", label: "All learning materials" },
  ...sources.map((s) => ({ value: s.id, label: s.name })),
];
function Header() {
  const loc = useLocation(),
    ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const measure = () =>
      document.documentElement.style.setProperty(
        "--header-height",
        `${ref.current?.getBoundingClientRect().height ?? 90}px`,
      );
    measure();
    const o = new ResizeObserver(measure);
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return (
    <header className="site-header" ref={ref}>
      <div className="header-inner">
        <Link to="/library" className="brand">
          <img src={logo} alt="" />
          <span>
            <strong>Wordwise</strong>
            <small>Know less. Express more.</small>
          </span>
        </Link>
        <div className="header-tools">
          <nav aria-label="Main navigation">
            {["Library", "Review", "Collection", "Progress"].map((x) => (
              <Link
                key={x}
                to={"/" + x.toLowerCase()}
                aria-current={
                  loc.pathname.startsWith("/" + x.toLowerCase()) ||
                  (x === "Library" &&
                    ["/learn/", "/contents/"].some((p) =>
                      loc.pathname.startsWith(p),
                    ))
                    ? "page"
                    : undefined
                }
              >
                {x}
              </Link>
            ))}
          </nav>
          <Link
            className="account-link"
            to="/account"
            aria-label="Account & Settings"
          >
            <UserRound size={19} />
          </Link>
        </div>
      </div>
      <div className="demo-label">
        <span>SHOWCASE DEMO</span> Original sample content · local demo records
        · no account required <Link to="/tour">Quick Tour <ArrowRight size={13} /></Link>
      </div>
    </header>
  );
}
function Heading({ title, copy }: { title: string; copy?: string }) {
  return (
    <div className="page-heading">
      <h1>{title}</h1>
      {copy && <p>{copy}</p>}
    </div>
  );
}
function Squares({
  ids,
  compact = false,
}: {
  ids: string[];
  compact?: boolean;
}) {
  const { state } = useDemo();
  return (
    <div
      className={"squares" + (compact ? " small" : "")}
      aria-label="Reading status in item order"
    >
      {ids.map((id) => (
        <span
          key={id}
          className="square"
          data-seen={state.seen.includes(id)}
          title={
            items.find((x) => x.item.id === id)?.item.expression +
            (state.seen.includes(id) ? " · viewed" : " · unviewed")
          }
          aria-label={state.seen.includes(id) ? "Viewed" : "Unviewed"}
        />
      ))}
    </div>
  );
}
function Save({ item }: { item: Item }) {
  const { state, update } = useDemo(),
    saved = state.saved.includes(item.id);
  return (
    <button
      className="save"
      aria-label={(saved ? "Unsave " : "Save ") + item.expression}
      aria-pressed={saved}
      onClick={() => update((s) => ({ ...s, saved: toggle(s.saved, item.id) }))}
    >
      <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
function Highlight({ text, expression }: { text: string; expression: string }) {
  const start = text.toLowerCase().indexOf(expression.toLowerCase());
  return start < 0 ? (
    <>{text}</>
  ) : (
    <>
      {text.slice(0, start)}
      <strong>{text.slice(start, start + expression.length)}</strong>
      {text.slice(start + expression.length)}
    </>
  );
}
function Examples({ item, start = 0 }: { item: Item; start?: number }) {
  return (
    <div className="examples">
      {item.examples.slice(start).map((e, n) => (
        <div className="example" key={n}>
          <p lang="en">
            <Highlight text={e.en} expression={item.expression} />
          </p>
          <p className="translation" lang="zh-CN">
            {e.zh}
          </p>
        </div>
      ))}
    </div>
  );
}
function ItemView({
  item,
  compact = false,
}: {
  item: Item;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <section
      id={item.id}
      className="knowledge-item"
      data-item-id={item.id}
      tabIndex={-1}
    >
      <div className="item-core" data-learn-item={item.id}>
        <div className="item-title">
          <h3 lang="en">{item.expression}</h3>
          <Save item={item} />
        </div>
        <p className="meaning" lang="zh-CN">
          {item.meaning}
        </p>
        {item.pattern && <p className="pattern">{item.pattern}</p>}
        <div className="example">
          <p lang="en">
            <Highlight
              text={item.examples[0].en}
              expression={item.expression}
            />
          </p>
          <p className="translation" lang="zh-CN">
            {item.examples[0].zh}
          </p>
        </div>
      </div>
      {compact && item.examples.length > 1 ? (
        <details
          className="extra-examples"
          onToggle={(e) => setOpen(e.currentTarget.open)}
        >
          <summary>{open ? "Collapse" : "Expand"}</summary>
          <Examples item={item} start={1} />
        </details>
      ) : (
        !compact && <Examples item={item} start={1} />
      )}
    </section>
  );
}
function Library() {
  const { state } = useDemo();
  return (
    <section>
      <Heading
        title="My Library"
        copy="From familiar words to natural expression."
      />
      <div className="bookshelf">
        {sources.map((source) => {
          const ids = sourceItems(source.id),
            seen = ids.filter((id) => state.seen.includes(id)).length,
            position = state.positions[source.id],
            first = chapters.find((c) => c.source === source.id)!;
          return (
            <article className="source-card click-card" key={source.id}>
              <div className="source-icon">
                {source.icon === "network" ? (
                  <Waypoints size={18} />
                ) : (
                  <MessageSquare size={18} />
                )}
              </div>
              <div className="source-intro">
                <h2>
                  <Link
                    className="card-link"
                    to={
                      position
                        ? `/learn/${position.chapter}?item=${position.item}`
                        : `/learn/${first.id}?start=1`
                    }
                  >
                    {source.name}
                  </Link>
                </h2>
                <p lang="zh-CN">{source.chinese}</p>
                <p className="secondary">{source.description}</p>
              </div>
              <div className="source-progress">
                <div className="progress-line">
                  <span>Reading progress</span>
                  <span>
                    <strong>{seen}</strong> / {ids.length}{" "}
                    <span>{percent(ids, state.seen)}%</span>
                  </span>
                </div>
                <progress value={seen} max={ids.length} />
              </div>
              <div className="source-footer">
                <p className="secondary">
                  Reading position{" "}
                  <span>
                    {position
                      ? chapters.find((c) => c.id === position.chapter)?.title
                      : "Not started"}
                  </span>
                </p>
                <div>
                  <Link className="independent" to={"/contents/" + source.id}>
                    Contents
                  </Link>
                  <ArrowRight size={16} aria-hidden="true" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="sample-note">
        Public demo: {stats.chapters} units · {stats.items} original sample
        items. Separate from the private production corpus.
      </p>
    </section>
  );
}
function Contents() {
  const { id } = useParams(),
    source = sources.find((s) => s.id === id);
  if (!source) return <NotFound />;
  const list = chapters.filter((c) => c.source === id);
  return (
    <section>
      <p className="breadcrumbs">
        <Link to="/library">Library</Link> / Contents
      </p>
      <Heading title={source.name} copy={source.chinese} />
      <p className="secondary">
        {list.length} demo units · {sourceItems(source.id).length} sample
        expressions
      </p>
      <ol className="contents-list">
        {list.map((c, n) => (
          <li className="click-card chapter-card" key={c.id}>
            <p className="secondary">
              {String(n + 1).padStart(2, "0")} · {c.category}
            </p>
            <h2>
              <Link className="card-link" to={"/learn/" + c.id + "?start=1"}>
                {c.title}
              </Link>
            </h2>
            <p className="card-meta">
              {c.cards.length} knowledge cards · {chapterItems(c.id).length}{" "}
              independent items <ArrowRight size={16} />
            </p>
          </li>
        ))}
      </ol>
      <Link to="/library">Back to Library</Link>
    </section>
  );
}
function useReading(
  chapter: Chapter,
  ids: string[],
  root: React.RefObject<HTMLDivElement | null>,
) {
  const { update } = useDemo();
  useEffect(() => {
    const region = root.current;
    if (!region) return;
    const targets = [
        ...region.querySelectorAll<HTMLElement>("[data-learn-item]"),
      ],
      timers = new Map<string, ReturnType<typeof setTimeout>>();
    const visible = (el: HTMLElement) => {
      const b = region.getBoundingClientRect(),
        r = el.getBoundingClientRect(),
        top = b.top,
        bottom = Math.min(
          b.bottom,
          document.querySelector(".page-turner")?.getBoundingClientRect().top ??
            innerHeight,
        );
      return (
        document.visibilityState === "visible" &&
        el.isConnected &&
        r.height > 0 &&
        Math.min(r.bottom, bottom) - Math.max(r.top, top) >=
          0.5 * Math.min(r.height, bottom - top)
      );
    };
    const check = () => {
      for (const el of targets) {
        const id = el.dataset.learnItem!;
        if (!visible(el)) {
          clearTimeout(timers.get(id));
          timers.delete(id);
        } else if (!timers.has(id)) {
          timers.set(
            id,
            setTimeout(() => {
              if (visible(el))
                update((s) =>
                  s.seen.includes(id) ? s : { ...s, seen: [...s.seen, id] },
                );
            }, 600),
          );
        }
      }
    };
    const io = new IntersectionObserver(check, {
        root: region,
        threshold: [0, 0.5, 1],
      }),
      ro = new ResizeObserver(check);
    targets.forEach((t) => {
      io.observe(t);
      ro.observe(t);
    });
    ro.observe(region);
    region.addEventListener("scroll", check, { passive: true });
    document.addEventListener("visibilitychange", check);
    check();
    return () => {
      timers.forEach(clearTimeout);
      io.disconnect();
      ro.disconnect();
      region.removeEventListener("scroll", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [chapter.id, ids.join("|"), root, update]);
}
const directoryPositions = new Map<string, number>();
function Learning() {
  const { id } = useParams(),
    [query] = useSearchParams(),
    chapter = chapters.find((c) => c.id === id);
  return chapter ? (
    <Reader
      key={id + ":" + query.toString()}
      chapter={chapter}
      target={query.get("item") ?? undefined}
    />
  ) : (
    <NotFound />
  );
}
function Reader({ chapter, target }: { chapter: Chapter; target?: string }) {
  const { state, update } = useDemo(),
    navigate = useNavigate(),
    pages = pagesFor(chapter),
    [page, setPage] = useState(() =>
      target ? pageForItem(chapter, target) : 0,
    ),
    [menu, setMenu] = useState(false),
    root = useRef<HTMLDivElement>(null),
    dir = useRef<HTMLElement>(null),
    current = pages[page],
    source = sources.find((s) => s.id === chapter.source)!;
  const ids = chapterItems(chapter.id);
  useReading(chapter, current.ids, root);
  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
    };
  }, []);
  useEffect(() => {
    const pane = dir.current;
    if (pane) {
      pane.scrollTop = directoryPositions.get(chapter.source) ?? 0;
      const selected = pane.querySelector<HTMLElement>('[aria-current="page"]');
      if (selected) {
        const b = pane.getBoundingClientRect(),
          r = selected.getBoundingClientRect();
        if (r.top < b.top) pane.scrollTop += r.top - b.top;
        else if (r.bottom > b.bottom) pane.scrollTop += r.bottom - b.bottom;
      }
    }
  }, [chapter.id, chapter.source]);
  useEffect(() => {
    const region = root.current;
    if (!region) return;
    region.scrollTop = 0;
    update((s) => ({
      ...s,
      positions: {
        ...s.positions,
        [chapter.source]: {
          chapter: chapter.id,
          item:
            target && current.ids.includes(target) ? target : current.ids[0],
        },
      },
    }));
    if (target && current.ids.includes(target))
      requestAnimationFrame(() => {
        const el = document.getElementById(target);
        if (el) {
          region.scrollTop +=
            el.getBoundingClientRect().top - region.getBoundingClientRect().top;
          el.classList.add("located");
          el.focus({ preventScroll: true });
          setTimeout(() => el.classList.remove("located"), 1400);
        }
      });
  }, [page, chapter.id]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        (e.target as Element).closest(
          "input,textarea,select,button,summary,a,[contenteditable]",
        ) ||
        menu
      )
        return;
      if (e.key === "ArrowLeft" && page > 0) {
        e.preventDefault();
        setPage(page - 1);
      }
      if (e.key === "ArrowRight" && page < pages.length - 1) {
        e.preventDefault();
        setPage(page + 1);
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [page, pages.length, menu]);
  const siblings = chapters.filter((c) => c.source === chapter.source),
    next = siblings[siblings.findIndex((c) => c.id === chapter.id) + 1];
  return (
    <section className="reader">
      <header className="reader-heading">
        <p className="breadcrumbs">
          <Link to="/library">Library</Link> /{" "}
          <Link to={"/contents/" + source.id}>{source.name}</Link> / Learning
          Path
        </p>
        <h1>{chapter.word ?? chapter.title}</h1>
        {chapter.word && (
          <p className="core-meaning">{current.cards[0].meaning}</p>
        )}
        <p className="secondary">
          Viewed {ids.filter((id) => state.seen.includes(id)).length} /{" "}
          {ids.length} expressions
        </p>
      </header>
      <div className="reader-workspace">
        <aside
          ref={dir}
          className={"reader-directory" + (menu ? " menu-open" : "")}
          onScroll={(e) =>
            directoryPositions.set(chapter.source, e.currentTarget.scrollTop)
          }
        >
          <button
            className="directory-toggle"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            Contents & index <ChevronDown size={14} />
          </button>
          <div className="directory-body">
            <p className="secondary">Chapter directory</p>
            <nav aria-label="Chapter directory">
              {siblings.map((c, n) => (
                <Link
                  key={c.id}
                  to={"/learn/" + c.id + "?start=1"}
                  aria-current={c.id === chapter.id ? "page" : undefined}
                  onClick={() => setMenu(false)}
                >
                  <span>{n + 1}</span>
                  <span>
                    {c.title}
                    <small>{chapterItems(c.id).length} expressions</small>
                  </span>
                </Link>
              ))}
            </nav>
            <details className="directory-index">
              <summary>Expression index</summary>
              <nav>
                {items
                  .filter((i) => i.chapter.id === chapter.id)
                  .map((i) => (
                    <Link
                      key={i.item.id}
                      to={"/learn/" + chapter.id + "?item=" + i.item.id}
                      onClick={() => setMenu(false)}
                    >
                      {i.item.expression}
                    </Link>
                  ))}
              </nav>
            </details>
          </div>
        </aside>
        <div
          className="reader-scroll"
          ref={root}
          aria-label="Current knowledge page"
          role="region"
        >
          <div className="axis">
            <span className="axis-number">
              {String(page + 1).padStart(2, "0")}
            </span>
            <div
              className={current.cards.length === 2 ? "a-grid" : "single-page"}
            >
              {current.cards.map((card) => (
                <KnowledgeCard
                  key={card.id}
                  card={card}
                  group={current.group}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <nav className="page-turner" aria-label="Knowledge pages">
        <div className="page-track" title="Page position, not learning mastery">
          <span style={{ width: `${((page + 1) / pages.length) * 100}%` }} />
        </div>
        <div>
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span>
            {page + 1} / {pages.length}
          </span>
          {page < pages.length - 1 ? (
            <button onClick={() => setPage(page + 1)}>Next</button>
          ) : (
            <Link
              className="button"
              to={
                next
                  ? "/learn/" + next.id + "?start=1"
                  : "/contents/" + chapter.source
              }
            >
              {next ? "Next unit" : "Contents"}
            </Link>
          )}
        </div>
      </nav>
    </section>
  );
}
function KnowledgeCard({ card, group }: { card: Card; group?: number }) {
  const many = card.groups.flatMap((g) => g.items).length > 1;
  return (
    <div className={"knowledge-system type-" + card.kind}>
      {card.kind === "C" && (
        <>
          <div className="usage-index">
            <h2>Usage Index</h2>
            <div>
              {card.groups
                .flatMap((g) => g.items)
                .map((i) => (
                  <IndexLink key={i.id} item={i} />
                ))}
            </div>
          </div>
          <div className="reading-progress">
            <span>Reading progress</span>
            <Squares
              ids={card.groups.flatMap((g) => g.items.map((i) => i.id))}
            />
          </div>
        </>
      )}
      <article
        className={"knowledge-card " + (card.kind === "A" ? "light-card" : "")}
        data-card-type={card.kind}
      >
        {many && card.kind !== "C" && (
          <>
            <h2>{card.title}</h2>
            <p className="meaning">{card.meaning}</p>
          </>
        )}
        {card.groups.map(
          (g, n) =>
            (group === undefined || n === group) && (
              <section key={n}>
                {many && <h2 className="group-title">{g.title}</h2>}
                {g.items.map((i) => (
                  <ItemView key={i.id} item={i} />
                ))}
              </section>
            ),
        )}
      </article>
    </div>
  );
}
function IndexLink({ item }: { item: Item }) {
  const { state } = useDemo(),
    location = useLocation();
  return (
    <Link to={location.pathname + "?item=" + item.id}>
      {item.expression}
      <span className="square" data-seen={state.seen.includes(item.id)} />
    </Link>
  );
}
function Collection() {
  const { state, update } = useDemo(),
    [search, setSearch] = useState(""),
    [source, setSource] = useState("all"),
    [undo, setUndo] = useState<string>();
  const list = items.filter(
    (i) =>
      state.saved.includes(i.item.id) &&
      (source === "all" || i.chapter.source === source) &&
      [i.item.expression, i.item.meaning].some((t) =>
        t.toLowerCase().includes(search.toLowerCase()),
      ),
  );
  return (
    <section>
      <Heading
        title="Collection"
        copy="Keep the expressions you want to return to."
      />
      <div className="filters">
        <label className="search-label">
          Search expressions
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="English or 中文"
          />
        </label>
        <Select
          label="Source"
          value={source}
          options={options}
          onChange={setSource}
        />
      </div>
      {undo && (
        <p className="notice" role="status">
          Removed from Collection.{" "}
          <button
            onClick={() => {
              update((s) => ({
                ...s,
                saved: s.saved.includes(undo) ? s.saved : [...s.saved, undo],
              }));
              setUndo(undefined);
            }}
          >
            Undo
          </button>
        </p>
      )}
      <div className="collection-list">
        {list.map((i) => (
          <article className="collection-card" key={i.item.id}>
            <ItemView item={i.item} compact />
            <footer>
              <Link to={"/learn/" + i.chapter.id + "?item=" + i.item.id}>
                View original item
              </Link>
              <button
                onClick={() => {
                  update((s) => ({
                    ...s,
                    saved: s.saved.filter((x) => x !== i.item.id),
                  }));
                  setUndo(i.item.id);
                }}
              >
                Remove
              </button>
            </footer>
          </article>
        ))}
      </div>
      {!list.length && (
        <div className="empty">
          <h2>
            {state.saved.length
              ? "No matching expressions"
              : "Your collection starts with one expression."}
          </h2>
          <p>
            Use the small bookmark on a learning card. Collection and Revisit
            are independent.
          </p>
          <Link to="/library">Browse learning materials</Link>
        </div>
      )}
    </section>
  );
}
function Review() {
  const { state, update } = useDemo(),
    [source, setSource] = useState("all"),
    [scope, setScope] = useState("all"),
    [mode, setMode] = useState<"refresh" | "recall">(),
    [queue, setQueue] = useState<ReturnType<typeof reviewQueue>>([]),
    [session, setSession] = useState(""),
    [index, setIndex] = useState(0),
    [revealed, setRevealed] = useState<number[]>([]),
    [valid, setValid] = useState<string[]>([]),
    [skipped, setSkipped] = useState<string[]>([]),
    [answer, setAnswer] = useState(""),
    [done, setDone] = useState(false);
  const current = queue[index];
  function start(m: "refresh" | "recall") {
    setMode(m);
    setQueue(reviewQueue(state, m, source, scope === "revisit"));
    setSession(crypto.randomUUID());
    setIndex(0);
    setRevealed([]);
    setValid([]);
    setSkipped([]);
    setDone(false);
  }
  function next(skip = false) {
    const id = current.indexed.item.id,
      counts = !skip && (mode === "refresh" || revealed.includes(index));
    if (counts) {
      update((s) => recordReview(s, session, id, mode!));
      setValid((v) => [...new Set([...v, id])]);
      setSkipped((v) => v.filter((x) => x !== id));
    } else if (!valid.includes(id)) setSkipped((v) => [...new Set([...v, id])]);
    setAnswer("");
    if (index === queue.length - 1) setDone(true);
    else setIndex(index + 1);
  }
  if (mode && done)
    return (
      <section>
        <Heading
          title="Round complete."
          copy="Reviewed means revisited, not answered correctly or mastered."
        />
        <div className="completion">
          <p>
            Reviewed items this round: <strong>{valid.length}</strong>
          </p>
          <p>
            <strong>{skipped.length}</strong> skipped
          </p>
          <p>
            <strong>
              {
                queue.filter((q) => state.revisit.includes(q.indexed.item.id))
                  .length
              }
            </strong>{" "}
            in Revisit
          </p>
          <button
            onClick={() => {
              setMode(undefined);
              setDone(false);
            }}
          >
            Back to Review
          </button>
        </div>
      </section>
    );
  if (mode && current) {
    const i = current.indexed.item;
    return (
      <section>
        <div className="review-top">
          <button onClick={() => setMode(undefined)}>Exit round</button>
          <span>
            {index + 1} / {queue.length} ·{" "}
            {mode === "refresh" ? "Refresh" : "Recall"}
          </span>
        </div>
        <article className="review-card">
          {mode === "refresh" ? (
            <ItemView item={i} />
          ) : (
            <>
              <p className="section-label">{current.question!.type}</p>
              <h2>{current.question!.prompt}</h2>
              <label className="answer-label">
                Your wording (optional)
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Try recalling it before revealing."
                />
              </label>
              {revealed.includes(index) ? (
                <div className="revealed">
                  <h3>Reference answer</h3>
                  <p>{current.question!.answer}</p>
                  <ItemView item={i} />
                </div>
              ) : (
                <button onClick={() => setRevealed((v) => [...v, index])}>
                  Reveal answer
                </button>
              )}
            </>
          )}
        </article>
        <div className="review-feedback">
          <button
            aria-pressed={state.revisit.includes(i.id)}
            onClick={() =>
              update((s) => ({ ...s, revisit: toggle(s.revisit, i.id) }))
            }
          >
            {state.revisit.includes(i.id) ? "Remove from Revisit" : "Revisit"}
          </button>
          <span>Revisit is a reminder, independent of viewed and reviewed status.</span>
        </div>
        <div className="review-nav">
          <button
            disabled={index === 0}
            onClick={() => {
              setIndex(index - 1);
              setAnswer("");
            }}
          >
            Previous
          </button>
          <button onClick={() => next(true)}>Skip</button>
          <button onClick={() => next()}>Next</button>
        </div>
      </section>
    );
  }
  return (
    <section>
      <Heading
        title="Review"
        copy="Reconnect with what you have already explored."
      />
      <div className="filters">
        <Select
          label="Learning material"
          value={source}
          options={options}
          onChange={setSource}
        />
        <Select
          label="Review scope"
          value={scope}
          options={[
            { value: "all", label: "All viewed expressions" },
            { value: "revisit", label: "Revisit list" },
          ]}
          onChange={setScope}
        />
      </div>
      <div className="review-modes">
        {(["refresh", "recall"] as const).map((m) => {
          const count = reviewQueue(
            state,
            m,
            source,
            scope === "revisit",
          ).length;
          return (
            <article key={m}>
              <p className="section-label">
                {m === "refresh" ? "快速回顾" : "主动回忆"}
              </p>
              <h2>{m === "refresh" ? "Refresh" : "Recall"}</h2>
              <p className="secondary">
                {m === "refresh"
                  ? "Read the expression and its context again."
                  : "Recall in your own words, then reveal a reference. No answer is graded."}
              </p>
              <p className="review-count">
                <strong>{count}</strong>{" "}
                {m === "refresh" ? "viewed items" : "covered items"}
              </p>
              <button disabled={!count} onClick={() => start(m)}>
                Start {m === "refresh" ? "Refresh" : "Recall"}
              </button>
            </article>
          );
        })}
      </div>
      {!state.seen.length && (
        <p className="sample-note">
          Read a learning card for a moment to make it available here. Page
          turns alone do not count. <Link to="/learn/flexible-plans?start=1">Read a sample</Link> or <Link to="/tour">take the Quick Tour</Link>.
        </p>
      )}
    </section>
  );
}
function Progress() {
  const { state } = useDemo();
  return (
    <section>
      <Heading
        title="My Progress"
        copy="See your growing knowledge. Choose your next step."
      />
      <dl className="stats">
        <div>
          <dt>Viewed items</dt>
          <dd>
            {state.seen.length}
            <small> / {stats.items}</small>
          </dd>
        </div>
        <div>
          <dt>Reviewed items</dt>
          <dd>{reviewed(state)}</dd>
        </div>
        <div>
          <dt>Learning materials</dt>
          <dd>{sources.length}</dd>
        </div>
      </dl>
      <div className="atlas-heading">
        <h2>Knowledge Atlas</h2>
        <p className="legend">
          <i className="square" data-seen="true" /> Viewed{" "}
          <i className="square" /> Unviewed
        </p>
      </div>
      {sources.map((source) => (
        <details className="atlas-source" key={source.id} open>
          <summary>
            <span>
              <strong>{source.name}</strong>
              <small>{source.chinese}</small>
            </span>
            <span>
              {
                sourceItems(source.id).filter((id) => state.seen.includes(id))
                  .length
              }{" "}
              / {sourceItems(source.id).length}{" "}
              <small>{percent(sourceItems(source.id), state.seen)}%</small>
            </span>
          </summary>
          <div className="atlas-body">
            {source.id === "patterns" ? (
              <>
                <details className="atlas-subsection">
                  <summary>
                    <h3>Chapter Progress</h3>
                    <span>
                      {chapters.filter((c) => c.source === source.id).length}{" "}
                      units
                    </span>
                  </summary>
                  <ChapterGrid source={source.id} />
                </details>
                <details className="atlas-subsection word-universe" open>
                  <summary>
                    <h3>My Word Universe</h3>
                  </summary>
                  <div className="universe-grid">
                    {chapters
                      .filter((c) => c.source === source.id && c.word)
                      .map((ch) => {
                        const ids = chapterItems(ch.id);
                        return (
                          <article className="word-card click-card" key={ch.id}>
                            <h4>
                              <Link
                                className="card-link"
                                to={"/learn/" + ch.id + "?start=1"}
                              >
                                {ch.word}
                              </Link>
                              <small>{ch.wordClass}</small>
                            </h4>
                            <p className="secondary">{ch.cards[0].meaning}</p>
                            <p className="word-count">
                              <span>
                                {
                                  ids.filter((id) => state.seen.includes(id))
                                    .length
                                }{" "}
                                / {ids.length} uses
                              </span>
                              <span>{percent(ids, state.seen)}%</span>
                            </p>
                            <Squares ids={ids} compact />
                            <p className="exposure-label">{exposureStatus(ids, state.seen)}</p>
                            <details className="word-groups">
                              <summary>
                                Usage groups · {ch.cards[0].groups.length}
                              </summary>
                              <ul>
                                {ch.cards[0].groups.map((g) => (
                                  <li key={g.title}>
                                    <span>{g.title}</span>
                                    <span>
                                      {
                                        g.items.filter((i) =>
                                          state.seen.includes(i.id),
                                        ).length
                                      }{" "}
                                      / {g.items.length}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </details>
                            <div className="arrow-footer">
                              <ArrowRight size={16} />
                            </div>
                          </article>
                        );
                      })}
                  </div>
                </details>
              </>
            ) : (
              <ChapterGrid source={source.id} />
            )}
          </div>
        </details>
      ))}
      <p className="sample-note">
        Viewed means encountered in the demo, not mastered. These counts
        describe only the original public samples.
      </p>
    </section>
  );
}
function ChapterGrid({ source }: { source: string }) {
  const { state } = useDemo();
  return (
    <div className="chapter-grid">
      {chapters
        .filter((ch) => ch.source === source)
        .map((ch) => {
          const ids = chapterItems(ch.id);
          return (
            <article className="progress-unit click-card" key={ch.id}>
              <div>
                <h4>
                  <Link
                    className="card-link"
                    to={"/learn/" + ch.id + "?start=1"}
                  >
                    {ch.title}
                  </Link>
                </h4>
                <span>
                  {ids.filter((id) => state.seen.includes(id)).length} /{" "}
                  {ids.length}
                  <small>{percent(ids, state.seen)}%</small>
                </span>
              </div>
              <Squares ids={ids} />
              <footer>
                <span>
                  {exposureStatus(ids, state.seen)}
                </span>
                <ArrowRight size={16} />
              </footer>
            </article>
          );
        })}
    </div>
  );
}
function Account() {
  const { state, update, error } = useDemo(),
    [message, setMessage] = useState("");
  return (
    <section className="account">
      <Link to="/library">Back to Library</Link>
      <Heading title="Account & Settings" />
      <p className="section-label">LOCAL SHOWCASE SESSION</p>
      <p className="visitor">Demo visitor</p>
      <p className="secondary">
        No email, verification code or account is collected here.
      </p>
      <p className="notice">
        The private product supports email OTP and cross-device sync. This
        public demo stores only its own records in this browser and never
        connects to production.
      </p>
      <p className="secondary">
        {state.seen.length} viewed · {state.saved.length} saved ·{" "}
        {state.events.length} valid review events
      </p>
      <button
        onClick={() => {
          update(empty());
          setMessage(
            "Demo progress, bookmarks and review records have been reset.",
          );
        }}
      >
        <RotateCcw size={16} /> Reset demo data
      </button>
      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
      <footer className="account-footer">
        <p>
          {stats.sources} demo modules · {stats.chapters} demo units ·{" "}
          {stats.items} original sample items
        </p>
        <p>Wordwise V1.2.3 interface · Showcase Demo</p>
        <a href="https://github.com/xunian-lk/Wordwise-Showcase">
          Project case study
        </a>
      </footer>
    </section>
  );
}
function Tour() {
  const steps = [
    { title: "Expressions in context", copy: "Read a bilingual example. Save an expression with the bookmark icon; a brief visible dwell records viewing, not mastery.", to: "/learn/flexible-plans?start=1", action: "Explore Everyday Expressions" },
    { title: "One word, connected uses", copy: "Explore shape through semantic groups and the usage index. Each use has its own bookmark and progress square.", to: "/learn/shape-patterns?item=demo-shape-idea", action: "Explore Core Word Patterns" },
    { title: "Your personal collection", copy: "Find the expression you saved, try English or Chinese search, then return to its exact location. Nothing saved yet? Bookmark a sample first.", to: "/collection", action: "Open Collection" },
    { title: "Recall without a score", copy: "Choose Recall, try your own wording, then reveal the reference. Choose Revisit if you want another look. Only viewed samples with a question are eligible.", to: "/review", action: "Try Recall" },
    { title: "See what you explored", copy: "Inspect chapter squares and My Word Universe. Viewed, reviewed and Revisit remain independent; none is a mastery score.", to: "/progress", action: "Open Progress" },
  ];
  return <section className="tour">
    <Heading title="Explore Wordwise" copy="An optional three-minute path. Follow any step, or explore freely." />
    <p className="sample-note">Original samples · local demo records · no account required. Opening this guide adds no learning records.</p>
    <ol className="tour-steps">{steps.map((step, index) => <li key={step.to}>
      <span className="tour-number">0{index + 1}</span><div><h2>{step.title}</h2><p>{step.copy}</p><Link to={step.to}>{step.action} <ArrowRight size={15} /></Link></div>
    </li>)}</ol>
    <Link to="/library">Skip the tour · Open Library</Link>
    <p className="sample-note">You can reset only these demo records in Account & Settings.</p>
  </section>;
}
function NotFound() {
  return (
    <section>
      <Heading title="This demo page is not available." />
      <Link to="/library">Return to Library</Link>
    </section>
  );
}
function App() {
  const loc = useLocation();
  useEffect(() => {
    document.title = `${loc.pathname.split("/")[1] || "Library"} · Wordwise Showcase`;
    if (!loc.pathname.startsWith("/learn/")) window.scrollTo(0, 0);
  }, [loc.pathname]);
  return (
    <>
      <Header />
      <main className="page-shell" id="main">
        <Routes>
          <Route path="/" element={<Library />} />
          <Route path="/library" element={<Library />} />
          <Route path="/contents/:id" element={<Contents />} />
          <Route path="/learn/:id" element={<Learning />} />
          <Route path="/review" element={<Review />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/account" element={<Account />} />
          <Route path="/tour" element={<Tour />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <Provider>
      <App />
    </Provider>
  </HashRouter>,
);
