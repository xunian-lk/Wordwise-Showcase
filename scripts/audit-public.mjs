import { spawnSync } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import { resolve, relative } from "node:path";
const root = process.cwd(),
  ignore = new Set([
    ".git",
    "node_modules",
    "test-results",
    "playwright-report",
    "dist",
  ]);
const names = new Set([
  "README.md",
  "README.zh-CN.md",
  "THIRD_PARTY_NOTICES.md",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "playwright.config.ts",
  ".gitignore",
  ".nvmrc",
  ".github/workflows/pages.yml",
]);
const allowed = (p) =>
  names.has(p) ||
  /^docs\/[\w.-]+\.md$/.test(p) ||
  /^assets\/[\w.-]+\.svg$/.test(p) ||
  /^screenshots\/[\w.-]+\.jpg$/.test(p) ||
  /^demo\/src\/[\w.-]+\.(tsx?|css)$/.test(p) ||
  [
    "demo/index.html",
    "demo/vite.config.ts",
    "scripts/audit-public.mjs",
    "tests/model.test.ts",
    "tests/demo.spec.ts",
  ].includes(p);
const hits = [],
  files = [];
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (ignore.has(e.name)) continue;
    const path = dir + "/" + e.name,
      p = relative(root, path);
    if (e.isSymbolicLink()) throw Error("Unapproved symlink: " + p);
    if (e.isDirectory()) {
      await walk(path);
      continue;
    }
    if (!allowed(p)) throw Error("File outside public allowlist: " + p);
    files.push(p);
    if (!p.endsWith(".jpg")) {
      const s = await readFile(path, "utf8");
      if (
        /gh[pousr]_[A-Za-z0-9]{30,}|sb_(secret|publishable)_[A-Za-z0-9_-]{15,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|https:\/\/[a-z0-9]{20}\.supabase\.co|\/(?:Users|private\/tmp)\//.test(
          s,
        )
      )
        hits.push(p);
    }
  }
}
await walk(root);
if (hits.length) throw Error("Potential private material: " + hits.join(", "));
console.log(
  JSON.stringify({
    status: "PASS",
    files: files.length,
    sensitiveMatches: 0,
    scope:
      "Repository allowlist + credential/production-origin/absolute-path patterns. Separate pre-publication corpus/history review remains required.",
  }),
);

const tracked = spawnSync("git", ["ls-files", "-s"], { cwd: root, encoding: "utf8" });
if (tracked.status !== 0) throw Error("Run the audit inside the showcase Git checkout.");
for (const row of tracked.stdout.trim().split("\n").filter(Boolean)) {
  const [meta, path] = row.split("\t");
  if (meta.startsWith("120000") || !allowed(path)) throw Error("Unapproved tracked entry: " + path);
}
