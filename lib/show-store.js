import { get, put } from "@vercel/blob";
import { gunzipSync, gzipSync } from "node:zlib";
import baseline from "../data/tcdb-shows.json";
import { combineShowSources, loadShowDirectory, normalizeShowFeed, validShowDate } from "./card-shows";

const path = "directory/tcdb-v1.json.gz";
const maxBytes = 48 * 1024 * 1024;
let cached;
let expires = 0;

// The writer must read origin even when the public page has a warm cache.
export async function readSnapshot(read = get) {
  const result = await read(path, {
    access: "private", useCache: false, abortSignal: AbortSignal.timeout(5000),
  });
  if (!result) return { snapshot: baseline, etag: null };
  if (result.statusCode !== 200 || !result.blob.etag || result.blob.size > maxBytes)
    throw new Error("Unexpected directory object");
  const bytes = await new Response(result.stream).arrayBuffer();
  const snapshot = JSON.parse(gunzipSync(Buffer.from(bytes), { maxOutputLength: maxBytes }).toString());
  if (snapshot?.source !== baseline.source || !validShowDate(snapshot.fetchedAt) ||
      !validShowDate(snapshot.coverageFrom) || !validShowDate(snapshot.coverageThrough) ||
      !snapshot.shows?.length || normalizeShowFeed(snapshot).shows.length !== snapshot.shows.length ||
      !snapshot.shows.some(row => row.date === snapshot.coverageThrough))
    throw new Error("Invalid stored show directory");
  return {
    snapshot: snapshot.fetchedAt < baseline.fetchedAt ? baseline : snapshot,
    etag: result.blob.etag,
    storedDay: snapshot.fetchedAt,
  };
}

export async function writeSnapshot(snapshot, etag, write = put) {
  const bytes = Buffer.from(JSON.stringify(snapshot));
  if (bytes.length > maxBytes) throw new Error("Show archive exceeds size limit");
  await write(path, gzipSync(bytes), {
    access: "private", contentType: "application/gzip", addRandomSuffix: false,
    cacheControlMaxAge: 60, abortSignal: AbortSignal.timeout(8000),
    ...(etag ? { ifMatch: etag } : { allowOverwrite: false }),
  });
  expires = 0;
}

async function published() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return baseline;
  if (Date.now() >= expires) {
    try {
      const { snapshot } = await readSnapshot();
      if (!cached || snapshot.fetchedAt >= cached.fetchedAt) cached = snapshot;
      expires = Date.now() + 300000;
    } catch {
      console.warn("show_directory_read_failed");
      expires = Date.now() + 30000;
    }
  }
  return cached || baseline;
}

export async function loadPublishedDirectory() {
  const [shared, snapshot] = await Promise.all([loadShowDirectory(fetch, null), published()]);
  return combineShowSources(shared, snapshot);
}
