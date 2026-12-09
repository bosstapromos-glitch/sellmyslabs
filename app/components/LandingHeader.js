"use client";

import Brand from "./Brand";
import styles from "../Home.module.css";

const links = [
  ["/#how-it-works", "How it works"],
  ["/consignment", "Consignment"],
  ["/card-shows", "Card shows"],
  ["/#our-shop", "Our shop"],
];

export default function LandingHeader() {
  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Brand />
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className={styles.headerActions}>
          <a className={styles.signIn} href="/sign-in">
            Sign in
          </a>
          <details
            className={styles.menu}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary").focus();
              }
            }}
          >
            <summary>
              Menu <span aria-hidden="true">+</span>
            </summary>
            <nav
              aria-label="Mobile navigation"
              onClick={(event) => {
                if (event.target.closest("a"))
                  event.currentTarget.closest("details").open = false;
              }}
            >
              {links.map(([href, label]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
              <a href="/sell">Start your request</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
