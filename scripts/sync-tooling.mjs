// Builds src/data/tooling.generated.json from the AI-tooling repo
// (https://github.com/PlatypusIV/AI-tooling): one card per tool, or per `portfolio.group`.
//
//   npm run sync:tooling                               reads GitHub (GITHUB_TOKEN raises the rate limit)
//   AI_TOOLING_DIR=../AI-tooling npm run sync:tooling  reads a local clone, to preview unpushed changes
//
// If GitHub can't be reached, the existing file is kept and the build goes on.
import fs from "node:fs/promises";
import path from "node:path";
import { parse as parseYaml } from "yaml";

const REPO = "PlatypusIV/AI-tooling";
const BRANCH = "main";
const OUT = new URL("../src/data/tooling.generated.json", import.meta.url);

// Folder in AI-tooling -> lane key in src/data/tooling.json.
const LANES = { skills: "skills", agents: "agents", mcp: "mcp", workflows: "pipes" };

const localDir = process.env.AI_TOOLING_DIR;
const ghHeaders = { "User-Agent": "portfolio-sync", ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) };
const encodePath = (p) => p.split("/").map(encodeURIComponent).join("/");

async function listFiles() {
  if (localDir) {
    const entries = await fs.readdir(localDir, { recursive: true });
    return entries.map((p) => p.split(path.sep).join("/")).filter((p) => !p.startsWith(".git/"));
  }
  const res = await fetch(`https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`, { headers: ghHeaders });
  if (!res.ok) throw new Error(`GitHub tree: ${res.status} ${res.statusText}`);
  return (await res.json()).tree.filter((t) => t.type === "blob").map((t) => t.path);
}

async function readFile(p) {
  if (localDir) return fs.readFile(path.join(localDir, p), "utf8");
  const res = await fetch(`https://raw.githubusercontent.com/${REPO}/${BRANCH}/${encodePath(p)}`, { headers: ghHeaders });
  if (!res.ok) throw new Error(`${p}: ${res.status} ${res.statusText}`);
  return res.text();
}

// A tool is `<lane>/<name>.md`, or a folder `<lane>/<name>/` whose entry is SKILL.md or README.md.
function findTools(files) {
  const tools = [];
  for (const [folder, lane] of Object.entries(LANES)) {
    const inLane = files.filter((f) => f.startsWith(`${folder}/`));
    for (const f of inLane) {
      const parts = f.split("/");
      if (parts.length === 2 && f.endsWith(".md")) tools.push({ lane, file: f, url: `blob/${BRANCH}/${f}` });
    }
    const dirs = new Set(inLane.filter((f) => f.split("/").length > 2).map((f) => f.split("/").slice(0, 2).join("/")));
    for (const dir of dirs) {
      const entry = ["SKILL.md", "README.md"].map((n) => `${dir}/${n}`).find((p) => files.includes(p));
      if (entry) tools.push({ lane, file: entry, url: `tree/${BRANCH}/${dir}` });
    }
  }
  return tools;
}

// Claude Code reads frontmatter loosely, so a description like `… "a: b" …` is fine there
// but not strict YAML. If strict parsing fails, read top-level `key: value` lines as plain
// strings and parse only the `portfolio:` block as YAML.
function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  try {
    return parseYaml(m[1]) ?? {};
  } catch {
    const out = {};
    const lines = m[1].split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const kv = lines[i].match(/^([\w-]+):\s*(.*)$/);
      if (!kv) continue;
      if (kv[1] !== "portfolio") { out[kv[1]] = kv[2].replace(/^(["'])(.*)\1$/, "$2"); continue; }
      const block = [];
      while (i + 1 < lines.length && /^\s/.test(lines[i + 1])) block.push(lines[++i]);
      out.portfolio = parseYaml(block.join("\n")) ?? {};
    }
    return out;
  }
}

// The body's `## ` headings in order, without a leading "N. ", skipping fenced code blocks.
function steps(text) {
  const body = text.replace(/^---\r?\n[\s\S]*?\r?\n---/, "");
  const out = [];
  let fenced = false;
  for (const line of body.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) fenced = !fenced;
    else if (!fenced && line.startsWith("## ")) out.push(line.slice(3).trim().replace(/^\d+\.\s+/, ""));
  }
  return out;
}

// `name` -> text from the README tables (| `name` | text |), used when a tool has no portfolio.summary.
function readmeBlurbs(readme) {
  const out = {};
  for (const m of readme.matchAll(/^\|\s*`([^`]+)`\s*\|\s*(.+?)\s*\|\s*$/gm)) out[m[1]] = m[2];
  return out;
}

async function sync() {
  const files = await listFiles();
  const blurbs = files.includes("README.md") ? readmeBlurbs(await readFile("README.md")) : {};
  const tools = await Promise.all(findTools(files).map(async (t) => {
    const text = await readFile(t.file);
    const fm = frontmatter(text);
    const p = fm.portfolio ?? {};
    const fileName = path.posix.basename(t.url).replace(/\.md$/, "");
    return {
      ...t,
      name: fm.name ?? fileName,
      summary: p.summary ?? blurbs[fileName] ?? blurbs[fm.name] ?? fm.description ?? "",
      tags: p.tags ?? ["Claude Code"],
      group: p.group,
      hidden: p.hidden === true,
      order: typeof p.order === "number" ? p.order : Infinity,
      // For the details modal; empty fields are dropped when the member is written.
      details: {
        description: p.description ?? fm.description,
        tools: Array.isArray(fm.tools) ? fm.tools.join(", ") : fm.tools,
        model: fm.model,
        effort: fm.effort,
        arg: fm["argument-hint"],
        steps: steps(text),
      },
    };
  }));

  const lanes = Object.fromEntries(Object.values(LANES).map((k) => [k, []]));
  const cards = new Map();
  for (const t of tools.filter((t) => !t.hidden).sort((a, b) => a.order - b.order || a.file.localeCompare(b.file))) {
    const key = `${t.lane}:${t.group ?? t.name}`;
    if (!cards.has(key)) {
      const card = { title: t.group ?? t.name, tags: [], members: [] };
      cards.set(key, card);
      lanes[t.lane].push(card);
    }
    const card = cards.get(key);
    const details = Object.entries(t.details).filter(([, v]) => v != null && v !== "" && !(Array.isArray(v) && !v.length));
    card.members.push({ name: t.name, summary: t.summary, url: `https://github.com/${REPO}/${encodePath(t.url)}`, ...Object.fromEntries(details) });
    for (const tag of t.tags) if (!card.tags.includes(tag)) card.tags.push(tag);
  }

  const data = { repo: `https://github.com/${REPO}`, lanes };
  await fs.writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
  const counts = Object.entries(lanes).map(([k, v]) => `${k} ${v.length}`).join(", ");
  console.log(`sync-tooling: ${tools.length} tools from ${localDir ?? REPO} -> cards: ${counts}`);
}

sync().catch((err) => {
  console.warn(`sync-tooling: ${err.message}; keeping the existing tooling.generated.json`);
});
