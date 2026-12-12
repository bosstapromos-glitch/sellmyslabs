import tcdbSnapshot from "../data/tcdb-shows.json";

export const SHOW_FEED_URL = "https://lifestylecards.co/api/shows";
export const SHOW_PAGE_SIZE = 24;

const text = (value, limit = 300) =>
  typeof value === "string" ? value.trim().slice(0, limit) : "";
const searchable = (value) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function safeShowUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) &&
      !url.username &&
      !url.password
      ? url.href
      : "";
  } catch {
    return "";
  }
}

export function validShowDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const date = new Date(`${value}T12:00:00Z`);
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

export function directShowUrl(value) {
  const url = safeShowUrl(value);
  if (!url) return "";
  const hostname = new URL(url).hostname.toLowerCase().replace(/\.+$/, "");
  return hostname === "tcdb.com" || hostname.endsWith(".tcdb.com") ? "" : url;
}

export function directoryDay(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Boise",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

const aliases = new Map([
  ["US:La.", ["US", "LA", "Louisiana"]],
  ["US:Mo.", ["US", "MO", "Missouri"]],
  ["US:PAs", ["US", "PA", "Pennsylvania"]],
  ["US:ILL", ["US", "IL", "Illinois"]],
  ["US:, IL", ["US", "IL", "Illinois"]],
  ["US:British Columbia", ["CA", "BC", "British Columbia"]],
]);
for (const [code, name] of Object.entries({
    AB: "Alberta", BC: "British Columbia", MB: "Manitoba", NB: "New Brunswick",
    NL: "Newfoundland and Labrador", NS: "Nova Scotia", NT: "Northwest Territories",
    NU: "Nunavut", ON: "Ontario", PE: "Prince Edward Island", QC: "Quebec",
    SK: "Saskatchewan", YT: "Yukon",
})) {
  aliases.set(`CA:${name}`, ["CA", code, name]);
}

// Only public event fields cross into this application; never forward the raw feed.
export function normalizeShowFeed(payload) {
  if (!payload || !Array.isArray(payload.shows))
    throw new Error("Invalid show feed");
  const seen = new Set();
  const shows = [];
  for (const row of payload.shows) {
    if (!row || !validShowDate(row.date)) continue;
    const id = text(row.id, 150),
      title = text(row.title);
    if (!id || !title || seen.has(id)) continue;
    seen.add(id);
    const rawCountry = text(row.countryCode, 8);
    const rawState = text(row.stateCode, 80) || text(row.state, 80);
    const alias = aliases.get(`${rawCountry}:${rawState}`);
    const [countryCode, stateCode, state] = alias ||
      [rawCountry, rawState, text(row.state, 80)];
    const country = countryCode === "CA" ? "Canada" : text(row.country, 80);
    const location = alias
      ? [text(row.city, 120), state, country].filter(Boolean).join(", ")
      : text(row.location);
    shows.push({
      id,
      title,
      date: row.date,
      time: text(row.time, 120),
      venue: text(row.venue),
      city: text(row.city, 120),
      country,
      state,
      location,
      address: text(row.address, 500),
      region: `${countryCode || country}:${stateCode || state}`,
      regionLabel: state ? `${state}, ${countryCode || country}` : country,
      url: safeShowUrl(row.url),
      website: directShowUrl(row.website),
      source: row.source === "community" ? "community" : "tcdb",
    });
  }
  if (payload.shows.length && !shows.length)
    throw new Error("No valid events in feed");
  const importedOn = text(payload.fetchedAt).slice(0, 10);
  return { shows, importedOn: validShowDate(importedOn) ? importedOn : null };
}

const reviewedDirectory = normalizeShowFeed(tcdbSnapshot);

export function combineShowSources(shared, snapshot) {
  if (!snapshot) return shared;
  const saved = snapshot === tcdbSnapshot ? reviewedDirectory : normalizeShowFeed(snapshot);
  if (!saved.shows.length) return shared;
  // A newer shared import replaces this snapshot, including removals/cancellations.
  if (shared.importedOn && shared.importedOn > saved.importedOn) {
    // A newer feed may omit historical entries. Keep completed dates only.
    const history = saved.shows.filter(show => show.date < shared.importedOn);
    if (!history.length) return shared;
    return { ...shared, shows: [...new Map([...history, ...shared.shows].map(s => [s.id, s])).values()] };
  }
  // The reviewed TCDB snapshot is authoritative over its covered dates. Retain
  // older history, later dates and approved community entries from Lifestyle.
  const retained = shared.shows.filter(
    (show) =>
      show.source === "community" ||
      show.date < snapshot.coverageFrom ||
      show.date > snapshot.coverageThrough,
  );
  const shows = [
    ...new Map(
      [...retained, ...saved.shows].map((show) => [show.id, show]),
    ).values(),
  ];
  return { shows, importedOn: saved.importedOn, unavailable: false };
}

export async function loadShowDirectory(
  fetcher = fetch,
  snapshot = tcdbSnapshot,
) {
  let shared;
  try {
    const response = await fetcher(SHOW_FEED_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3000),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("Show feed unavailable");
    shared = {
      ...normalizeShowFeed(await response.json()),
      unavailable: false,
    };
  } catch {
    shared = { shows: [], importedOn: null, unavailable: true };
  }
  return combineShowSources(shared, snapshot);
}

export function selectShows(shows, params = {}, today = directoryDay()) {
  const q = text(params.q, 100);
  const requestedRegion = text(params.region, 100);
  const alias = aliases.get(requestedRegion);
  const region = alias ? alias.slice(0, 2).join(":") : requestedRegion;
  const when = params.when === "past" ? "past" : "upcoming";
  const terms = searchable(q).split(/\s+/).filter(Boolean);
  const filtered = shows
    .filter((show) => {
      if ((when === "past") !== show.date < today) return false;
      if (region && show.region !== region) return false;
      if (!terms.length) return true;
      const haystack = searchable(
        [
          show.title,
          show.city,
          show.venue,
          show.location,
          show.address,
          show.regionLabel,
        ].join(" "),
      );
      return terms.every((term) => haystack.includes(term));
    })
    .sort(
      (a, b) =>
        (when === "past"
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date)) ||
        a.title.localeCompare(b.title) ||
        a.id.localeCompare(b.id),
    );
  const pages = Math.max(1, Math.ceil(filtered.length / SHOW_PAGE_SIZE));
  const requested = /^\d+$/.test(String(params.page)) ? Number(params.page) : 1;
  const page = Math.min(pages, Math.max(1, requested || 1));
  return {
    q,
    region,
    when,
    total: filtered.length,
    page,
    pages,
    shows: filtered.slice((page - 1) * SHOW_PAGE_SIZE, page * SHOW_PAGE_SIZE),
  };
}

export function showDirectoryUrl({
  q = "",
  region = "",
  when = "upcoming",
  page = 1,
} = {}) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (region) params.set("region", region);
  if (when === "past") params.set("when", "past");
  if (page > 1) params.set("page", String(page));
  return `/card-shows${params.size ? `?${params}` : ""}`;
}

export function formatShowDate(date, options = {}) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
    ...options,
  }).format(new Date(`${date}T12:00:00Z`));
}

export function showCoverage(shows, today = directoryDay()) {
  const through = shows.reduce((last, show) => show.date > last ? show.date : last, "");
  const days = through ? (Date.parse(through) - Date.parse(today)) / 86400000 : -1;
  return { through, days, needsRefresh: days < 14 };
}
