// Keep the shop's workflow status separate from the current email attempt.
export const INBOX_SQL = `
  SELECT s.id, s.created_at, s.seller_name, s.status, s.sale_method,
    jsonb_array_length(s.cards) AS card_count, s.notified_at,
    CASE WHEN e.status = 'sending' AND e.locked_until < now()
      THEN 'failed' ELSE e.status END AS offer_email_status
  FROM submissions s
  LEFT JOIN offer_emails e ON e.submission_id = s.id
    AND e.version = s.offer_version AND e.amount = s.offer
  ORDER BY s.created_at DESC
  LIMIT 500`;

export function inboxLabel(row) {
  if (row.sale_method === "consignment" ||
      !["New", "Reviewing", "Offer ready"].includes(row.status)) return row.status;
  switch (row.offer_email_status) {
    case "sent": return "Offer sent";
    case "failed": return "Email failed";
    case "pending": return "Offer queued";
    case "sending": return "Sending offer";
    default: return row.status;
  }
}
