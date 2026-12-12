"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Brand from "./Brand";
import { useAuth } from "@clerk/nextjs";
import styles from "../Home.module.css";

const links = [
  ["/#how-it-works", "How it works"],
  ["/consignment", "Consignment"],
  ["/card-shows", "Card shows"],
  ["/#our-shop", "Our shop"],
];

function AccountLink() {
  const { isSignedIn } = useAuth();
  return (
    <a className={styles.signIn} href={isSignedIn ? "/account" : "/sign-in"}>
      {isSignedIn ? "Account" : "Sign in"}
    </a>
  );
}

export default function LandingHeader() {
  const path = usePathname();
  const menu = useRef(null);
  useEffect(() => {
    function dismiss(event) {
      if (menu.current?.open && !menu.current.contains(event.target))
        menu.current.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);
  const navigation = links.map(([href, label]) => (
    <a key={href} href={href} aria-current={path === href ? "page" : undefined}>
      {label}
    </a>
  ));
  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Brand />
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navigation}
        </nav>
        <div className={styles.headerActions}>
          {path !== "/" && <a className={styles.sellLink} href="/sell?method=direct">Get an offer</a>}
          {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
            ? <AccountLink />
            : <a className={styles.signIn} href="/sign-in">Sign in</a>}
          <details
            ref={menu}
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
                if (event.target instanceof Element && event.target.closest("a"))
                  event.currentTarget.closest("details").open = false;
              }}
            >
              {navigation}
              <a href="/sell?method=direct">Get an offer</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
