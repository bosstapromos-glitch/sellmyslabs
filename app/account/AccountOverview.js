import { decisionsClosed, pendingApproval } from "../../lib/customer-records";
import { saleMethodLabel } from "../../lib/sale-method";
import { money } from "../../lib/purchase-terms";
import DraftList from "./DraftList";
import Link from "next/link";
import { journeyTime } from "../../lib/shipping";
import SignOutAction from "../components/SignOutAction";
import RefreshRequest from "./RefreshRequest";
import styles from "./Account.module.css";
export default function AccountOverview({
  identity,
  drafts,
  requests,
  hasMore,
  page,
}) {
  return (
    <main id="main" className={`wrap ${styles.page}`}>
      <div className={styles.heading}>
        <div>
          <h1>Your requests</h1>
          <p className={styles.muted}>
            {identity.email || "Verify your email to view your requests."}
          </p>
        </div>
        <div className={styles.tools}>
          <RefreshRequest />
          <SignOutAction />
        </div>
      </div>
      <DraftList drafts={drafts} />
      {!identity.emails.length ? (
        <section className={styles.empty}>
          <h2>Verify your email first.</h2>
          <p>
            Your email must be verified before we can show requests. Sign out
            and sign in with an email verification code, or contact the shop for
            help.
          </p>
        </section>
      ) : requests.length ? (
        <>
          <h2 className={styles.listHeading}>Submitted requests</h2>
          <ul className={styles.requests}>
            {requests.map((request) => {
              const { offer } = request;
              const decision = pendingApproval(request);
              const direct = offer?.url && request.stage === "Offer ready" &&
                !offer.acceptedAt && !offer.respondedAt && !offer.response;
              const action = !decisionsClosed(request) && (direct || decision);
              const counter = offer?.response?.action === "counter";
              return (
                <li key={request.id} className={styles.requestRow}>
                  <Link href={`/account/${request.id}`} className={styles.request}>
                    <div>
                      <span className={styles.reference}>
                        {saleMethodLabel(request.saleMethod)} · {request.reference}
                      </span>
                      <h3>
                        {request.cards[0]?.name || "Your collection"}
                        {request.cards.length > 1 && ` + ${request.cards.length - 1} more`}
                      </h3>
                      <p className={styles.muted}>
                        {request.itemCount} {request.itemCount === 1 ? "item" : "items"} · {journeyTime(request.createdAt)} MT
                      </p>
                    </div>
                    <div className={styles.requestStatus}>
                      <strong>{request.stage}</strong>
                      {offer && !request.closed && (
                        <span>
                          {counter ? `Your counter · ${money(offer.response.amount)}`
                            : offer.response ? `Original · ${money(offer.amount)}`
                            : money(offer.amount)}
                        </span>
                      )}
                      <span className="text-link">View request</span>
                    </div>
                  </Link>
                  {action && (
                    <a className={styles.reviewAction}
                      href={direct ? `${offer.url}?from=account` : decision.url}>
                      {direct ? "Review offer" : decision.kind === "sale" ? "Review buyer offer" : "Review arrangement"}
                      <span className="sr-only"> for {request.reference}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          {(page > 1 || hasMore) && (
            <nav className={styles.pagination} aria-label="Request pages">
              {page > 1 && (
                <Link
                  className="plain-button"
                  href={`/account?page=${page - 1}`}
                >
                  Previous
                </Link>
              )}
              <span>Page {page}</span>
              {hasMore && (
                <Link
                  className="plain-button"
                  href={`/account?page=${page + 1}`}
                >
                  Next
                </Link>
              )}
            </nav>
          )}
        </>
      ) : drafts.length ? (
        <section className={styles.empty}>
          <h2 className={styles.listHeading}>Submitted requests</h2>
          <p>No requests submitted yet.</p>
        </section>
      ) : (
        <section className={styles.empty}>
          <h2>No requests yet</h2>
          <p>Start with an item and a clear photo.</p>
          <p className={styles.muted}>
            Already submitted? Use the same email as your request.
          </p>
          <a className="button" href="/sell?method=direct">
            Get an offer
          </a>
        </section>
      )}
    </main>
  );
}
