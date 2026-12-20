import { test, expect } from "@playwright/test";
test("learning, independent bookmarks, review, progress and reset form a local-only loop", async ({
  page,
}) => {
  const external: string[] = [];
  page.on("request", (r) => {
    if (
      new URL(r.url()).origin !==
        new URL(page.url() || "http://127.0.0.1:4173").origin &&
      page.url() !== "about:blank"
    )
      external.push(r.url());
  });
  await page.goto("./#/library");
  await expect(page.locator(".source-card")).toHaveCount(2);
  await page
    .locator(".source-card")
    .first()
    .getByRole("link", { name: "Contents", exact: true })
    .click();
  await expect(page.locator(".chapter-card")).toHaveCount(2);
  await page
    .locator(".chapter-card")
    .first()
    .click({ position: { x: 8, y: 8 } });
  await expect(page.locator(".page-turner")).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          JSON.parse(localStorage.getItem("wordwise-showcase-demo:v1") ?? "{}")
            .seen?.length ?? 0,
      ),
    )
    .toBeGreaterThan(0);
  await page
    .getByRole("button", { name: "Save leave room for changes", exact: true })
    .click();
  await page.getByRole("link", { name: "Collection", exact: true }).click();
  await expect(page.locator(".collection-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("调整");
  await expect(page.locator(".collection-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Remove", exact: true }).click();
  await expect(page.locator(".collection-card")).toHaveCount(0);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.locator(".collection-card")).toHaveCount(1);
  await page.getByRole("link", { name: "Review", exact: true }).click();
  await page.getByRole("button", { name: "Start Recall", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Previous", exact: true }),
  ).toBeDisabled();
  await page
    .getByRole("button", { name: "Reveal answer", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Reference answer", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page
    .getByRole("button", { name: "Back to Review", exact: true })
    .click();
  await page.getByRole("link", { name: "Progress", exact: true }).click();
  await expect(page.locator(".stats>div").nth(1).locator("dd")).toHaveText("1");
  await page
    .getByRole("link", { name: "Account & Settings", exact: true })
    .click();
  await expect(page.locator("input[type=email]")).toHaveCount(0);
  await page.evaluate(() =>
    localStorage.setItem("unrelated-browser-setting", "keep"),
  );
  await page
    .getByRole("button", { name: "Reset demo data", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("reset");
  expect(
    await page.evaluate(() =>
      localStorage.getItem("unrelated-browser-setting"),
    ),
  ).toBe("keep");
  await page.getByRole("link", { name: "Progress", exact: true }).click();
  await expect(page.locator(".stats>div").first().locator("dd")).toHaveText(
    "0 / 16",
  );
  expect(external).toEqual([]);
});
test("semantic group controls do not activate whole-card links; deep links survive refresh", async ({
  page,
}) => {
  await page.goto("./#/progress");
  const source = page.locator(".atlas-source").nth(1);
  await expect(source.locator(".atlas-subsection").first()).not.toHaveAttribute(
    "open",
    "",
  );
  const word = source.locator(".word-card").first();
  await word.locator(".word-groups>summary").click();
  await expect(word.locator(".word-groups")).toHaveAttribute("open", "");
  expect(page.url()).toContain("#/progress");
  await word.click({ position: { x: 8, y: 8 } });
  await expect(page.locator(".page-turner")).toBeVisible();
  await page
    .getByRole("link", { name: "take shape", exact: true })
    .first()
    .click();
  await expect(page.locator("#demo-take-shape")).toBeVisible();
  await expect(page.locator(".page-turner")).toContainText("2 / 2");
  await page.reload();
  await expect(page.locator("#demo-take-shape")).toBeVisible();
  await expect(page.locator(".page-turner")).toContainText("2 / 2");
});
for (const width of [375, 768, 1440])
  test(`responsive ${width}px has no horizontal overflow or footer obstruction`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: width === 375 ? 812 : 1000 });
    for (const route of [
      "library",
      "tour",
      "review",
      "collection",
      "progress",
      "account",
      "learn/flexible-plans?start=1",
      "learn/shape-patterns?item=demo-take-shape",
    ]) {
      await page.goto("./#/" + route);
      await expect(page.locator(".site-header")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      if (route.startsWith("learn/")) {
        await expect(page.locator(".page-turner")).toBeVisible();
        const footer = await page.locator(".page-turner").boundingBox();
        expect(footer!.y + footer!.height).toBeLessThanOrEqual(
          (width === 375 ? 812 : 1000) + 1,
        );
      }
    }
  });

test("optional tour is discoverable, links to all five experiences and does not fabricate state", async ({ page }) => {
  await page.goto("./#/library");
  await page.getByRole("link", { name: "Quick Tour", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Explore Wordwise", exact: true })).toBeVisible();
  await expect(page.locator(".tour-steps > li")).toHaveCount(5);
  for (const href of ["/learn/flexible-plans?start=1", "/learn/shape-patterns?item=demo-shape-idea", "/collection", "/review", "/progress"]) {
    await expect(page.locator(`.tour-steps a[href$="${href}"]`)).toHaveCount(1);
  }
  await page.reload();
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwise-showcase-demo:v1")!));
  expect(state.seen).toEqual([]);
  expect(state.events).toEqual([]);
  await page.getByRole("link", { name: "Skip the tour · Open Library" }).click();
  await expect(page.locator(".source-card")).toHaveCount(2);
  await page.goto("./#/review");
  await expect(page.getByRole("link", { name: "Read a sample", exact: true })).toBeVisible();
});

for (const stage of ["zero", "partial", "full"] as const)
  test(`chapter and word exposure ${stage} persists after refresh`, async ({ page }) => {
    const chapterIds = ["demo-room", "demo-last-detail", "demo-easier", "demo-adjust"];
    const wordIds = ["demo-shape-dough", "demo-shape-of", "demo-shape-idea", "demo-take-shape"];
    const seen = stage === "zero" ? [] : stage === "partial" ? [chapterIds[2], wordIds[2]] : [...chapterIds, ...wordIds];
    await page.addInitScript((seen) => {
      if (!localStorage.getItem("wordwise-showcase-demo:v1")) localStorage.setItem("wordwise-showcase-demo:v1", JSON.stringify({ seen, saved: [], revisit: [], events: [], positions: {} }));
    }, seen);
    await page.goto("./#/progress");
    const label = stage === "zero" ? "Not started" : stage === "partial" ? "Partly viewed" : "Fully viewed";
    for (const refresh of [false, true]) {
      if (refresh) await page.reload();
      await expect(page.locator(".progress-unit").first().locator("footer")).toContainText(label);
      await expect(page.locator(".word-card").first().locator(".exposure-label")).toHaveText(label);
      const squares = page.locator(".progress-unit").first().locator(".square");
      await expect(squares.nth(2)).toHaveAttribute("data-seen", stage === "zero" ? "false" : "true");
      await expect(squares.nth(0)).toHaveAttribute("data-seen", stage === "full" ? "true" : "false");
    }
  });

test("Recall reveal is not correctness; skip, Previous and Revisit preserve independent counts", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("wordwise-showcase-demo:v1", JSON.stringify({ seen: ["demo-room", "demo-easier"], saved: [], revisit: [], events: [], positions: {} })));
  await page.goto("./#/review");
  await page.getByRole("button", { name: "Start Recall", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click(); // Unrevealed: skipped.
  await page.getByRole("button", { name: "Previous", exact: true }).click();
  await page.getByRole("button", { name: "Reveal answer", exact: true }).click();
  await page.getByRole("button", { name: "Revisit", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Previous", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click(); // Same item: no duplicate.
  await page.getByRole("button", { name: "Skip", exact: true }).click();
  await expect(page.locator(".completion")).toContainText("Reviewed items this round: 1");
  await expect(page.locator(".completion")).toContainText("1 skipped");
  await expect(page.locator(".completion")).toContainText("1 in Revisit");
  await expect(page.locator(".page-heading")).toContainText("not answered correctly or mastered");
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwise-showcase-demo:v1")!));
  expect(state.events).toHaveLength(1);
  expect(state.seen).toEqual(["demo-room", "demo-easier"]);
  expect(state.saved).toEqual([]);
  expect(state.revisit).toEqual(["demo-room"]);
});

test("Quick Tour entry works with keyboard and preserves visible focus", async ({ page }) => {
  await page.goto("./#/library");
  let found = false;
  for (let n = 0; n < 15; n++) {
    await page.keyboard.press("Tab");
    found = await page.getByRole("link", { name: "Quick Tour", exact: true }).evaluate(el => el === document.activeElement);
    if (found) break;
  }
  expect(found).toBe(true);
  const focus = await page.getByRole("link", { name: "Quick Tour", exact: true }).evaluate(el => ({ visible: el.matches(":focus-visible"), outline: getComputedStyle(el).outlineStyle }));
  expect(focus.visible).toBe(true);
  expect(focus.outline).not.toBe("none");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Explore Wordwise", exact: true })).toBeVisible();
});
