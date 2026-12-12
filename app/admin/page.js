import { Suspense } from "react";
import { formatShowDate, loadShowDirectory, showCoverage } from "../../lib/card-shows";
import CustomerShell from "../components/CustomerShell";
import styles from "./Admin.module.css";
import { signedIn } from "../../lib/security";
import Workspace from "./Workspace";
import { getIdentity } from "../../lib/identity";
import { redirect } from "next/navigation";
export const metadata = {
  title: "Your portal",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";
async function ShowReminder() {
  const { shows } = await loadShowDirectory();
  const { needsRefresh, through, days } = showCoverage(shows);
  if (!needsRefresh || days > 7) return null;
  return (
    <p role="status" className={styles.showReminder}>
      <a className="text-link" href="/card-shows">Show directory</a>
      {days < 0 ? " has no upcoming dates." : ` · Listings through ${formatShowDate(through)}. Update dates soon.`}
    </p>
  );
}

export default async function Page() {
  const identity = await getIdentity();
  if (identity && !identity.isOwner) redirect("/account");
  const authenticated = await signedIn();
  return (
    <CustomerShell section="owner">
      <main className={`wrap admin-page ${styles.page} ${authenticated ? "" : styles.login}`} id="main">
        <h1>{authenticated ? "Submission inbox" : "Sign in"}</h1>
        {authenticated && <Suspense fallback={null}><ShowReminder /></Suspense>}
        <Workspace authenticated={authenticated} />
      </main>
    </CustomerShell>
  );
}
