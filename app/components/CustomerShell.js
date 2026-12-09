import Brand from "./Brand";
import { Footer } from "./Shell";
import styles from "./CustomerShell.module.css";

export default function CustomerShell({ children, section = "sell" }) {
  const action =
    section === "account"
      ? ["/sell", "New request"]
      : section === "auth"
        ? ["/sell", "Back to selling"]
        : ["/account", "Your account"];
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Brand />
          <nav aria-label="Main navigation">
            <a href={action[0]}>
              {action[1]} <span aria-hidden="true">→</span>
            </a>
          </nav>
        </div>
      </header>
      {children}
      <Footer compact />
    </div>
  );
}
