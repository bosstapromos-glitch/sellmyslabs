import Image from "next/image";
import GoogleReviews from "./components/GoogleReviews";
import LandingHeader from "./components/LandingHeader";
import { Footer } from "./components/Shell";
import { BUSINESS, GRADERS, FAQS } from "../lib/site";
import styles from "./Home.module.css";

export const metadata = { alternates: { canonical: "/" } };
const businessData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.sellmyslabs.net/#website",
      name: "SellMySlabs",
      url: "https://www.sellmyslabs.net",
      publisher: { "@id": "https://www.sellmyslabs.net/#shop" },
    },
    {
      "@type": "Store",
      "@id": "https://www.sellmyslabs.net/#shop",
      name: "Lifestyle Cards & Collectibles",
      alternateName: "SellMySlabs",
      url: "https://www.sellmyslabs.net",
      telephone: "+1-208-613-5529",
      email: "lifestylecardandcollectibles@gmail.com",
      image: "https://www.sellmyslabs.net/opengraph-image",
      description:
        "Trading card shop in Twin Falls, Idaho. Buy and sell graded cards, raw cards and sealed products through SellMySlabs.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1339 Filer Ave E, Unit B",
        addressLocality: "Twin Falls",
        addressRegion: "ID",
        postalCode: "83301",
        addressCountry: "US",
      },
      sameAs: ["https://share.google/e0YnqDkZi036YkURF"],
    },
  ],
};

export default function Home() {
  return (
    <div className={styles.home}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessData).replace(/</g, "\\u003c"),
        }}
      />
      <LandingHeader />
      <main id="main">
        <section
          className={`${styles.container} ${styles.hero}`}
          aria-labelledby="home-heading"
        >
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              From the team at Lifestyle Cards & Collectibles
            </p>
            <h1 id="home-heading">
              Your collection.
              <br />
              <span>A simpler sale.</span>
            </h1>
            <p className={styles.intro}>
              Sell your graded cards, raw cards and sealed products to our shop.
              Or consign with us and review buyer offers as they come in.
            </p>
            <div className={styles.heroActions}>
              <a className="button" href="/sell">
                Start your request <span aria-hidden="true">→</span>
              </a>
              <a className={styles.quietLink} href="#how-it-works">
                How it works <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className={styles.reassurance}>
              Start with photos. No obligation to sell.
            </p>
            <aside
              className={styles.inspection}
              aria-label="Slab inspection time"
            >
              <strong>Slab inspections: 1–2 weeks after delivery</strong>
              <p>
                Due to extreme demand, please allow extra time once your slabs
                arrive. <a href="/purchase-terms">View purchase terms</a>
              </p>
            </aside>
          </div>
          <figure className={styles.slab}>
            <div className={styles.slabImage}>
              <Image
                src="/images/tag-charizard.jpg"
                alt="TAG graded Charizard ex card in a clear protective slab"
                width={1912}
                height={3400}
                sizes="(max-width: 700px) 190px, (max-width: 1000px) 240px, 280px"
                priority
              />
            </div>
            <figcaption>
              <span>Graded cards we accept</span>
              <div>
                {GRADERS.map((grader) => (
                  <strong key={grader}>{grader}</strong>
                ))}
              </div>
            </figcaption>
          </figure>
        </section>

        <section
          className={`${styles.container} ${styles.section}`}
          aria-labelledby="ways-heading"
        >
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>Two ways to sell</p>
            <h2 id="ways-heading">Choose what works for you.</h2>
            <p>
              One collection or a few favorites. You stay in control of the next
              step.
            </p>
          </div>
          <div className={styles.paths}>
            <article>
              <span className={styles.pathLabel}>Direct purchase</span>
              <h3>Sell to our shop.</h3>
              <p>
                Get one offer for your collection. Review it in your account,
                then accept, decline or suggest a different price.
              </p>
              <a className={styles.quietLink} href="/sell">
                Request a purchase offer <span aria-hidden="true">→</span>
              </a>
            </article>
            <article>
              <span className={styles.pathLabel}>Consignment</span>
              <h3>Let us find your buyer.</h3>
              <p>
                Share your asking prices. We sell in-store and on eBay, and you
                review the arrangement and buyer offers in your account.
              </p>
              <a className={styles.quietLink} href="/consignment">
                See consignment rates <span aria-hidden="true">→</span>
              </a>
            </article>
          </div>
        </section>

        <section
          className={styles.process}
          id="how-it-works"
          aria-labelledby="steps-heading"
        >
          <div className={styles.container}>
            <div className={styles.sectionIntro}>
              <p className={styles.eyebrow}>From photos to an offer</p>
              <h2 id="steps-heading">A clear next step. Every time.</h2>
            </div>
            <ol className={styles.steps}>
              {[
                [
                  "Show us your collection.",
                  "Choose direct sale or consignment, add your items and upload clear photos. Add an asking price if you have one.",
                ],
                [
                  "Review it in your account.",
                  "See our offer, ask for a different price or decline. Your items, offers and updates stay together.",
                ],
                [
                  "Agree, then send.",
                  "Accept your offer or arrangement and confirm the details before shipping. Add your tracking information in your account.",
                ],
              ].map(([title, copy], index) => (
                <li key={title}>
                  <span className={styles.stepNumber} aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={styles.resume}>
              <p>
                Already started? Your saved requests and offers are in your
                account.
              </p>
              <a className={styles.quietLink} href="/sign-in">
                Sign in to continue <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section
          className={`${styles.container} ${styles.section} ${styles.shop}`}
          id="our-shop"
          aria-labelledby="shop-heading"
        >
          <div>
            <p className={styles.eyebrow}>A real shop. A real conversation.</p>
            <h2 id="shop-heading">Meet your buyers.</h2>
            <p>
              SellMySlabs is part of {BUSINESS.name} in Twin Falls, Idaho. Have
              a question about your collection? Talk with the team who will
              review it.
            </p>
            <a className={styles.quietLink} href={`mailto:${BUSINESS.email}`}>
              Email our team <span aria-hidden="true">→</span>
            </a>
          </div>
          <address className={styles.shopDetails}>
            <strong>{BUSINESS.name}</strong>
            <p>
              1339 Filer Ave E, Unit B<br />
              Twin Falls, ID 83301
            </p>
            <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
            <a
              className={styles.quietLink}
              href={BUSINESS.google}
              target="_blank"
              rel="noreferrer"
            >
              Find us on Google <span aria-hidden="true">↗</span>
            </a>
          </address>
        </section>

        <div className={styles.reviews}>
          <GoogleReviews />
        </div>

        <section
          className={`${styles.container} ${styles.section} ${styles.faq}`}
          id="faq"
          aria-labelledby="faq-heading"
        >
          <div>
            <p className={styles.eyebrow}>A few things to know</p>
            <h2 id="faq-heading">Before you send.</h2>
          </div>
          <div>
            {FAQS.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          className={`${styles.container} ${styles.shows}`}
          aria-labelledby="shows-heading"
        >
          <div>
            <h2 id="shows-heading">Find your next card show.</h2>
            <p>
              Browse dates, venues and show links in our card show directory.
            </p>
          </div>
          <a className={styles.quietLink} href="/card-shows">
            Browse card shows <span aria-hidden="true">→</span>
          </a>
        </section>

        <section className={styles.final} aria-labelledby="start-heading">
          <div className={styles.container}>
            <h2 id="start-heading">Let’s see your collection.</h2>
            <p>
              A few details and clear photos are all you need to get started.
            </p>
            <a className="button" href="/sell">
              Start your request <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
