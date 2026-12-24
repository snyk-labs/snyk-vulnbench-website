import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { expect, test } from "vitest";

const root = process.cwd();
const deck = await readFile(
  resolve(root, "public/decks/how-vulnbench-works/index.html"),
  "utf8",
);

function embedded<T>(name: string): T {
  const source = deck.match(new RegExp(`const ${name} = (\\[.*\\]);`))?.[1];
  if (!source) throw new Error(`The deck does not define ${name}`);
  return JSON.parse(source) as T;
}

async function readTable(name: string) {
  const text = await readFile(
    resolve(root, `src/data/releases/content/2.0/tables/${name}.csv`),
    "utf8",
  );
  const [header = "", ...rows] = text.trim().split(/\r?\n/);
  const columns = header.split(",");
  return rows.map((row) => {
    const cells = row.split(",");
    return Object.fromEntries(columns.map((column, i) => [column, cells[i] ?? ""]));
  });
}

test("places the deck directly before the practical findings", async () => {
  const page = await readFile(resolve(root, "src/pages/index.astro"), "utf8");
  expect(page).toMatch(/<InteractiveDeck \/>\s*<KeyFindings \/>/);
});

test("ships without viewer tracking, artifact APIs or third-party resources", () => {
  expect(deck).not.toMatch(/window\.claude|claude\.use|claude:search|viewlog|speaker|lastSeen|__vb/i);
  expect(deck).not.toMatch(/<(?:script|img|iframe|link)[^>]+(?:src|href)=/i);
  expect(deck).not.toMatch(/url\(\s*["']?(?:https?:)?\/\//i);
  expect(deck).not.toMatch(/fetch\(|XMLHttpRequest|localStorage|sendBeacon/);
});

test("embeds run data that matches the published 2.0 tables", async () => {
  type AppRun = [app: number, seconds: number, cost: number, matched: number[]];
  const lanes = embedded<AppRun[][]>("LANEDATA");
  const apps = embedded<[string, number][]>("APPS");
  const vulns = embedded<[number, string][]>("VULNS");
  // The deck lists the seven endpoint-aware configurations in scorecard order.
  const headline = (await readTable("headline")).filter(({ metric }) => metric === "ar_recall");
  const efficiency = await readTable("efficiency");
  const perApp = await readTable("per_app");

  expect(lanes).toHaveLength(headline.length);
  expect(perApp.map(({ app }) => app).sort()).toEqual(apps.map(([name]) => name).sort());

  lanes.forEach((runs, lane) => {
    const { config_id: id = "", matched, reference } = headline[lane] ?? {};
    const cost = efficiency.find(({ config_id }) => config_id === id);
    const seconds = runs.reduce((sum, run) => sum + run[1], 0);
    const dollars = runs.reduce((sum, run) => sum + run[2], 0);

    expect(vulns).toHaveLength(Number(reference));
    expect(new Set(runs.flatMap((run) => run[3])).size, id).toBe(Number(matched));
    expect(Math.round(seconds / 60), id).toBe(Number(cost?.wall_time_total_min));
    expect(dollars, id).toBeCloseTo(Number(cost?.known_cost_total_usd || 0), 1);
    for (const [app, , , hits] of runs) {
      const row = perApp.find((entry) => entry.app === apps[app]?.[0]);
      expect(hits.length, `${id} ${row?.app}`).toBe(Number(row?.[id]));
    }
  });
});
