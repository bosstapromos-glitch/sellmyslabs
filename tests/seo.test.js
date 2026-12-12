import test from "node:test";
import { GET } from "../app/api/jobs/show-coverage/route";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { guides, publicMetadata } from "../lib/search";
import { requestSource, safeSource } from "../lib/request-source";
import { normalizeShowFeed, selectShows, showCoverage, showDirectoryUrl } from "../lib/card-shows";

test("all four distinct guides are discoverable with canonical and sharing metadata", () => {
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  const titles = new Set();
  for (const g of Object.values(guides)) {
    const meta = publicMetadata(g.path, g.title, g.description);
    assert.ok(sitemap.includes(`<loc>https://www.sellmyslabs.net${g.path}</loc>`));
    assert.equal(meta.alternates.canonical, g.path);
    assert.equal(meta.openGraph.url, g.path);
    assert.ok(meta.openGraph.images.length);
    titles.add(meta.title);
  }
  assert.equal(titles.size, 4);
  assert.doesNotMatch(sitemap, /admin|account|offer\//);
});

test("request metrics never contain URLs, private paths, parameters or free text", () => {
  const origin = "https://www.sellmyslabs.net";
  assert.equal(requestSource(origin+"/sell-graded-cards?token=private", origin), "graded");
  assert.equal(requestSource("https://www.google.com/search?q=private", origin), "search");
  for (const input of ["", null, origin+"/account?draft=private", "https://www.google.com.invalid/", "invalid", "https://other.com/sell-graded-cards"]) {
    assert.equal(requestSource(input, origin), "other");
    assert.equal(safeSource(input), "other");
  }
  assert.equal(safeSource("untrusted\nlog"), "other");
});

test("directory groups region aliases and old filter URLs still work", () => {
  const { shows } = normalizeShowFeed({shows:[["US","British Columbia"],["CA","BC"],["US","PAs"],["US","Mo."],["US","La."]].map(([countryCode,stateCode], i) => ({
    id: String(i), title:"Show", date:"2027-01-01", countryCode, stateCode, state:stateCode === "BC" ? "British Columbia" : stateCode
  }))});
  assert.deepEqual(shows.map(s => s.region), ["CA:BC","CA:BC","US:PA","US:MO","US:LA"]);
  assert.equal(selectShows(shows,{region:"US:British Columbia"},"2026-12-18").total, 2);
  assert.equal(showCoverage(shows,"2026-12-18").needsRefresh,false);
  assert.equal(showCoverage(shows,"2026-12-19").needsRefresh,true);
  assert.equal(showCoverage([]).needsRefresh,true);
  assert.equal(showDirectoryUrl({page:2}), "/card-shows?page=2");
  assert.equal(showDirectoryUrl({when:"past",page:2}), "/card-shows?when=past&page=2");
});

test("imported archive keeps unique IDs and current reviewed links are organizer destinations", () => {
  const raw = JSON.parse(readFileSync("data/tcdb-shows.json", "utf8"));
  const { shows } = normalizeShowFeed(raw);
  assert.equal(shows.length,raw.shows.length);
  assert.ok(shows.some(s=>s.date===raw.coverageThrough));
  assert.ok(shows.some(s=>s.date < raw.coverageFrom));
  assert.equal(shows.filter(s=>s.website).length,raw.shows.filter(s=>s.website).length);
});

test("scheduled coverage check rejects missing or incorrect authorization and blocks preview writes", async () => {
  const secret = process.env.CRON_SECRET;
  const original = process.env.VERCEL_ENV;
  const run = (value = "") => GET(new Request("https://example.com/api/jobs/show-coverage",
    { headers: { authorization: value } }));
  try {
    delete process.env.CRON_SECRET;
    assert.equal((await run("Bearer undefined")).status, 401);
    process.env.CRON_SECRET = "local-coverage-fixture";
    assert.equal((await run()).status, 401);
    assert.equal((await run("Bearer wrong")).status, 401);
    process.env.VERCEL_ENV = "preview";
    const response = await run("Bearer local-coverage-fixture");
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { error: "Refresh unavailable" });
  } finally {
    if (original === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = original;
    if (secret === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = secret;
  }
});
