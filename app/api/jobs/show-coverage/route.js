import { refreshDirectory } from "../../../../lib/show-refresh";

export const maxDuration = 90;

export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`)
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  const key = process.env.FIRECRAWL_API_KEY;
  if (process.env.VERCEL_ENV !== "production" || !key || !process.env.BLOB_READ_WRITE_TOKEN)
    return Response.json({ error: "Refresh unavailable" }, { status: 503 });
  try {
    return Response.json(await refreshDirectory(key));
  } catch {
    console.error("show_directory_refresh_failed");
    return Response.json({ error: "Refresh failed" }, { status: 503 });
  }
}
