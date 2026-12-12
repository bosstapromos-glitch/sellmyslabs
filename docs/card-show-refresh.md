# Daily card show import

Vercel runs GET /api/jobs/show-coverage at 15:15 UTC daily. Production needs CRON_SECRET,
BLOB_READ_WRITE_TOKEN for the existing private store and FIRECRAWL_API_KEY from Marketplace.
Keep the scraper credential sensitive and production-only. Preview deployments cannot publish.

A run reads directory/tcdb-v1.json.gz from origin and skips an already published Boise date.
It requests the public TCDB CardShows calendar once through Firecrawl, projects only event
fields, preserves completed dates and reuses reviewed organizer links on unchanged listings.
It never crawls individual show pages. The Lifestyle feed still supplies community events
and additional dates. The rendered directory can cache a valid snapshot for five minutes.

The update requires a closed calendar, unique dated IDs, 25–5,000 rows, a start within
yesterday to three days ahead, a non-regressing end date 7–30 days away, and at least half
the previous overlapping listings. A validation failure or concurrent update leaves the
previous object in place. A storage outage falls back to the warm copy or the bundled
snapshot. The owner reminder appears if imports are over two days old or a week or less remains.

## Recovery

Check Vercel logs for show_directory_published, show_directory_refresh_failed or
show_directory_read_failed. Check the free Firecrawl credit balance, availability of the
calendar, changes to its markup and private storage health. Do not turn on paid retries.
Once resolved, run only the show-coverage job in Vercel Cron Jobs or wait for the next run.
Verify publication in logs, the date in /card-shows and archive navigation. Never put
tokens in URLs or paste private logs into tickets. If the archive approaches the 48 MiB
uncompressed limit, partition history before raising limits. Roll back to the previous
deployment to restore the check-only job and bundled directory without deleting data.
