import { directoryDay, showCoverage } from "./card-shows";
import { importCalendar, SOURCE } from "./show-import";
import { readSnapshot, writeSnapshot } from "./show-store";

export async function fetchCalendar(key, fetcher = fetch) {
  const response = await fetcher("https://api.firecrawl.dev/v2/scrape", {
    method: "POST", redirect: "error", cache: "no-store",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(42000),
    body: JSON.stringify({
      url: SOURCE, formats: ["rawHtml"], onlyMainContent: false, maxAge: 0, timeout: 35000,
    }),
  });
  if (!response.ok || Number(response.headers.get("content-length")) > 5000000)
    throw new Error("Show source unavailable");
  const { success, data } = await response.json();
  if (!success || (data?.metadata?.statusCode && data.metadata.statusCode !== 200))
    throw new Error("Show source unavailable");
  return data?.rawHtml;
}

export async function refreshDirectory(key, {
  today = directoryDay(), read = readSnapshot, scrape = fetchCalendar, write = writeSnapshot,
} = {}) {
  const { snapshot, etag, storedDay } = await read();
  if (etag && storedDay === today) return showCoverage(snapshot.shows, today);
  const next = importCalendar(await scrape(key), today, snapshot);
  await write(next, etag);
  const coverage = showCoverage(next.shows, today);
  console.info("show_directory_published", today, coverage.through, next.shows.length);
  return coverage;
}
