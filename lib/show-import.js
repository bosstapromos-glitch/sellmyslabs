import { parse } from "parse5";
import regions from "../data/show-regions.json";
import { directShowUrl, validShowDate } from "./card-shows";

export const SOURCE = "https://www.tcdb.com/CardShows.cfm";
const fullDate = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value || "";
const hasClass = (node, name) => attr(node, "class").split(/\s+/).includes(name);

function check(condition) {
  if (!condition) throw new Error("Incomplete or invalid show directory");
}

function* walk(root) {
  yield root;
  for (const node of root.childNodes || []) yield* walk(node);
}

function readEvent(item) {
  check(item.sourceCodeLocation?.endTag && hasClass(item, "carousel-item"));
  let content = "", href = "", clock = false;
  for (const node of walk(item)) {
    if (node.nodeName === "#text") content += node.value;
    else if (node.tagName === "br") content += "\n";
    else if (node.tagName === "a") {
      check(!href);
      href = attr(node, "href");
    } else if (node.tagName === "i" && hasClass(node, "fa-clock")) clock = true;
    else if (node !== item && node.tagName) check(["strong", "i", "span", "b", "em"].includes(node.tagName));
  }
  const lines = content.split("\n").map(s => s.trim().replace(/\s+/g, " ")).filter(Boolean);
  check(lines.length === (clock ? 5 : 4) && lines.every(s => s.length <= 300));
  if (!clock) lines.splice(2, 0, "");
  const [title, label, time, venue, location] = lines;
  const day = new Date(label + " 12:00 UTC");
  check(Number.isFinite(+day) && fullDate.format(day) === label.replace(/ 0(\d),/, " $1,"));
  const date = day.toISOString().slice(0, 10);
  const link = new URL(href, SOURCE);
  const key = link.searchParams.get("ID");
  check(link.origin + link.pathname === SOURCE && !link.username && !link.password &&
    link.searchParams.get("MODE") === "VIEW" && /^\d{1,16}$/.test(key));
  const parts = location.split(",").map(p => p.trim());
  const country = Object.hasOwn(regions.COUNTRIES, parts.at(-1)) ? parts.at(-1) : "";
  const countryCode = regions.COUNTRIES[country] || "";
  const stateCode = country ? parts.slice(1, -1).join(", ") : "";
  const states = regions[countryCode] || {};
  const state = Object.hasOwn(states, stateCode) ? states[stateCode] : stateCode;
  return {
    id: key + "-" + date, title, url: SOURCE + "?MODE=VIEW&ID=" + key, date,
    time, venue, location, city: parts[0], state, stateCode, country, countryCode,
  };
}

// One complete calendar replaces the previous upcoming window, including cancellations.
export function importCalendar(html, today, previous) {
  check(typeof html === "string" && html.length < 3_000_000 && validShowDate(today));
  check(previous.fetchedAt <= today);
  const document = parse(html, { sourceCodeLocationInfo: true });
  const calendars = Array.from(walk(document)).filter(node => attr(node, "id") === "carouselShows");
  check(calendars.length === 1 && calendars[0].sourceCodeLocation?.endTag);
  const containers = calendars[0].childNodes.filter(node => hasClass(node, "carousel-inner"));
  check(containers.length === 1 && containers[0].sourceCodeLocation?.endTag);
  const items = containers[0].childNodes.filter(node => node.tagName);
  check(items.length >= 25 && items.length <= 5000);
  const rows = items.map(readEvent).sort((a, b) => a.date.localeCompare(b.date));
  check(new Set(rows.map(row => row.id)).size === rows.length);

  const first = rows[0].date, last = rows.at(-1).date;
  const offset = date => (Date.parse(date) - Date.parse(today)) / 86400000;
  check(offset(first) >= -1 && offset(first) <= 3 && offset(last) >= 7 && offset(last) <= 30);
  check(last >= previous.coverageThrough);
  const from = first < today ? first : today;
  const prior = new Map(previous.shows.filter(row => row.date >= from).map(row => [row.id, row]));
  // A truncated calendar can still have a valid final date. Compare overlapping days only.
  const overlap = rows.filter(row => row.date <= previous.coverageThrough);
  check(overlap.length * 2 >= prior.size);
  for (const row of rows) {
    const old = prior.get(row.id);
    if (old?.website && ["title", "venue", "location"].every(field => old[field] === row[field])) {
      row.website = directShowUrl(old.website);
    }
  }
  const history = previous.shows.filter(row => row.date < from);
  return { source: SOURCE, fetchedAt: today, coverageFrom: from, coverageThrough: last, shows: history.concat(rows) };
}
