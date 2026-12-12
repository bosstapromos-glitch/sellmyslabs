import { Header, Footer } from "../components/Shell";
import ConsignmentRates from "../components/ConsignmentRates";
import {
  CONSIGNMENT_PAYMENT,
  CONSIGNMENT_APPROVAL,
} from "../../lib/consignment";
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
          <p className={styles.lead}>Set a target price for each graded card, raw card or sealed product. We handle the sale in store and on eBay.</p>
          <a className="button" href="/sell?method=consignment">Request consignment</a>
          <a className="plain-button" href="/sell">Get a direct offer</a>
        </div>
        <div className={styles.columns}>
          <section aria-labelledby="approval">
            <h2 id="approval">What you approve</h2>
            <p>We email you a private link to review the arrangement in your account. Confirm delivery with us before shipping.</p>
            <p>{CONSIGNMENT_APPROVAL}</p>
            <h2>When you’re paid</h2>
            <p>{CONSIGNMENT_PAYMENT}</p>
            <p>A sale or a higher payout isn’t guaranteed.</p>
          </section>
          <section aria-label="Consignment rates">
            <ConsignmentRates />
          </section>
        </div>
        <a className="button" href="/sell?method=consignment">Request consignment</a>
      </main>
      <Footer />
    </>
  );
}
