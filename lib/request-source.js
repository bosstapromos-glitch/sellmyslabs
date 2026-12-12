// Only broad, non-identifying categories may cross the submission boundary.
const categories = new Set(["search", "shows", "graded", "pokemon", "sports", "local", "consignment", "home"]);
export function safeSource(value) {
  return categories.has(value) ? value : "other";
}

export function requestSource(referrer, origin) {
  try {
    const url = new URL(referrer);
    if (url.origin !== origin) {
      return ["www.google.com", "www.bing.com", "duckduckgo.com", "search.yahoo.com"].includes(url.hostname)
        ? "search" : "other";
    }
    return new Map([
      ["/", "home"], ["/card-shows", "shows"], ["/consignment", "consignment"],
      ["/sell-graded-cards", "graded"], ["/sell-pokemon-cards", "pokemon"],
      ["/sell-sports-cards", "sports"], ["/sell-cards-twin-falls", "local"],
    ]).get(url.pathname) || "other";
  } catch {
    return "other";
  }
}
