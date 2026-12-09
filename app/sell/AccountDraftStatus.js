import styles from "./SellForm.module.css";
export default function AccountDraftStatus({ account, disabled }) {
  if (account.loading)
    return (
      <p className="hint" role="status">
        Checking saved drafts…
      </p>
    );
  return (
    <section className={styles.accountDraft} aria-label="Save your draft">
      {account.active || account.user ? (
        <>
          <p role="status">
            {account.error
              ? "Changes not saved."
              : account.blocked
                ? "This draft is unavailable."
                : account.saving || account.dirty
                  ? "Saving to your account…"
                  : account.active
                    ? "Saved to your account."
                    : "Your draft will save automatically."}{" "}
            <a className="text-link" href="/account/drafts">
              Your drafts
            </a>
          </p>
          <p className="hint">
            Continue on any device with the same account. Photos are kept for 30
            days.
          </p>
        </>
      ) : (
        <p>
          Want to continue on another device?{" "}
          <a
            className="text-link"
            href={`/sign-in?redirect_url=${encodeURIComponent(typeof window === "undefined" ? "/sell" : window.location.pathname + window.location.search)}`}
          >
            Sign in to save
          </a>
          . An account is optional.
        </p>
      )}
      {account.error && (
        <div role="alert">
          <p>{account.error}</p>
          {account.active && !account.user && (
            <p>
              <a
                className="text-link"
                href={`/sign-in?redirect_url=${encodeURIComponent(window.location.pathname + window.location.search)}`}
              >
                Sign in again to save your changes
              </a>
            </p>
          )}
          {account.conflict || account.blocked ? (
            <>
              <p>
                Your changes are still on this screen. Opening the latest saved
                draft replaces them.
              </p>
              <button
                type="button"
                className="plain-button"
                onClick={() => account.reload()}
              >
                Open latest saved draft
              </button>
            </>
          ) : (
            <button
              type="button"
              className="plain-button"
              onClick={() =>
                account.active || account.user
                  ? account.save().catch(() => {})
                  : window.location.reload()
              }
            >
              Try again
            </button>
          )}
        </div>
      )}
    </section>
  );
}
