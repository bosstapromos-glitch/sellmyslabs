import Brand from "./Brand";
import { BUSINESS } from "../../lib/site";

export { default as Header } from "./LandingHeader";

export function Footer({ compact = false }) {
  if (compact)
    return (
      <footer className="task-footer wrap">
        <span>SellMySlabs · {BUSINESS.name}</span>
        <div>
          <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          <a href="/privacy" target="_blank" rel="noopener noreferrer">
            Privacy
          </a>
          <a href="/purchase-terms" target="_blank" rel="noopener noreferrer">
            Purchase terms
          </a>
        </div>
      </footer>
    );
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Brand />
          <p>
            Operated by {BUSINESS.name}.
          </p>
        </div>
        <div>
          <h2>Visit our shop</h2>
          <a href={BUSINESS.google} target="_blank" rel="noreferrer">
            {BUSINESS.address}
          </a>
          <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
        </div>
        <div>
          <h2>Here to help</h2>
          <a href="/sell">Get an offer</a>
          <a href="/#faq">Common questions</a>
          <a href="/card-shows">Card show directory</a>
          <a href={BUSINESS.google} target="_blank" rel="noreferrer">
            Read our Google reviews
          </a>
          <a href={`mailto:${BUSINESS.email}`}>Email the team</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SellMySlabs</span>
        <div>
          <a href="/privacy">Privacy</a>
          <a href="/purchase-terms">Purchase terms</a>
          <a href="/sign-in">Sign in</a>
        </div>
      </div>
    </footer>
  );
}
