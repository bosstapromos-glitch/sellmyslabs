import { Header, Footer } from "../components/Shell";
import ConsignmentRates from "../components/ConsignmentRates";
import { CONSIGNMENT_PAYMENT } from "../../lib/consignment";
import styles from "../components/Consignment.module.css";
export const metadata = {
  title: "Card & Sealed Product Consignment",
  description:
    "Consign graded cards, raw cards and sealed products with Lifestyle Cards & Collectibles in Twin Falls. In-store and eBay sales, with seller-approved offers.",
  alternates: { canonical: "/consignment" },
  openGraph: {
    title: "Consignment | SellMySlabs",
    description:
      "Explore consignment rates and submit your items for review. Sold in-store and on eBay.",
    url: "/consignment",
  },
};
export default function Page() {
  return (
    <>
      <Header />
      <main id="main" className={`wrap ${styles.page}`}>
        <div className={styles.intro}>
          <h1>Card consignment</h1>
          <p className={styles.lead}>We sell graded cards, raw cards and sealed products in store and on eBay. You can suggest a price for each item.</p>
          <a className="button" href="/sell?method=consignment">Request consignment</a>
          <a className="plain-button" href="#rates">View rates and fees</a>
        </div>
        <div className={styles.columns}>
          <section aria-labelledby="approval">
            <h2 id="approval">What you approve</h2>
            <p>Approve your arrangement in your account and confirm delivery with us before shipping. Allow 1–2 weeks after delivery for slab inspection.</p>
            <p>We send buyer offers to your account. Accept, decline or counter before we make a sale.</p>
            <h2>When you’re paid</h2>
            <p>{CONSIGNMENT_PAYMENT}</p>
            <p>A sale or a higher payout isn’t guaranteed.</p>
          </section>
          <section id="rates" aria-label="Consignment rates">
            <ConsignmentRates />
          </section>
        </div>
        <div className={styles.endActions}>
          <a className="button" href="/sell?method=consignment">Request consignment</a>
          <a className="plain-button" href="/sell?method=direct">Get a direct offer</a>
        </div>
      </main>
      <Footer />
    </>
  );
}
