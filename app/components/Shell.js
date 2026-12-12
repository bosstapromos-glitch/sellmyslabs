import Brand from "./Brand";
import { BUSINESS } from "../../lib/site";

export { default as Header } from "./LandingHeader";

export function Footer({ compact = false, home = false }) {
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
          <p>{BUSINESS.name}</p>
          {!home && (
            <a href={BUSINESS.directions} target="_blank" rel="noreferrer">
              {BUSINESS.address}
            </a>
          )}
        </div>
        <nav aria-label="Explore">
          <a href="/sell">Start a request</a>
          <a href="/consignment">Consignment</a>
          <a href="/card-shows">Card shows</a>
        </nav>
        <nav aria-label="Selling guides">
          <a href="/sell-graded-cards">Graded cards</a>
          <a href="/sell-pokemon-cards">Pokémon cards</a>
          <a href="/sell-sports-cards">Sports cards</a>
        </nav>
        <nav aria-label="Help">
          <a href="/sell-cards-twin-falls">Twin Falls shop</a>
          <a href="/#faq">Common questions</a>
          <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          <a href={`mailto:${BUSINESS.email}`}>Email the shop</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SellMySlabs</span>
        <div>
          <a href="/privacy">Privacy</a>
          <a href="/purchase-terms">Purchase terms</a>
          <a href="/account">Your account</a>
        </div>
      </div>
    </footer>
  );
}
