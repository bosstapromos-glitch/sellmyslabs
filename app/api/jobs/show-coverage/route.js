import { loadShowDirectory, showCoverage } from "../../../../lib/card-shows";

// Separate from customer notifications. Only public coverage counts enter logs.
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`)
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { shows } = await loadShowDirectory();
  const coverage = showCoverage(shows);
  if (coverage.needsRefresh)
    console.warn("show_directory_refresh_due", coverage.through, coverage.days);
  return Response.json(coverage);
}
