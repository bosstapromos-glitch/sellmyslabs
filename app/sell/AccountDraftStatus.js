import styles from "./SellForm.module.css";
export default function AccountDraftStatus({ account, disabled }) {
  if (!account.error) return null;
  return (
    <section className={styles.accountDraft} aria-label="Draft save problem">
      {account.error && (
        <div role="alert">
          <p>{account.error}</p>
          {(account.active || account.blocked) && !account.user && (
            <p>
              <a
                className="text-link"
                href={`/sign-in?redirect_url=${encodeURIComponent(window.location.pathname + window.location.search)}`}
              >
                {account.blocked ? "Sign in to open draft" : "Sign in again to save your changes"}
              </a>
            </p>
          )}
          {account.blocked && !account.user ? (
            <a className="plain-button" href="/sell">Back to selling</a>
          ) : account.conflict || account.blocked ? (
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
