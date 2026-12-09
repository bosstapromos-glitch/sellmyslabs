import AccountOverview from "./AccountOverview";
import { listAccountDrafts } from "../../lib/account-drafts";
import { db } from "../../lib/db";
import { redirect } from "next/navigation";
import { requireCustomer, customerRequests } from "../../lib/customer-account";
export const dynamic = "force-dynamic";
export default async function Page({ searchParams }) {
  const identity = await requireCustomer();
  const drafts = identity.emails.length
    ? await listAccountDrafts(identity, db())
    : [];
  const params = await searchParams;
  const rawPage = Number(params.page || 1);
  const page =
    Number.isInteger(rawPage) && rawPage >= 1 && rawPage <= 10000 ? rawPage : 1;
  const { requests, hasMore } = await customerRequests(identity, page);
  if (!requests.length && page > 1) redirect("/account");
  return (
    <AccountOverview
      identity={identity}
      drafts={drafts}
      requests={requests}
      hasMore={hasMore}
      page={page}
    />
  );
}
