import Image from "next/image";
import GoogleReviews from "./components/GoogleReviews";
import LandingHeader from "./components/LandingHeader";
import { Footer } from "./components/Shell";
import { BUSINESS, FAQS } from "../lib/site";
import styles from "./Home.module.css";

export const metadata = { alternates: { canonical: "/" } };
const featuredSlabs = [
  { file: "charizard.webp", alt: "PSA graded first-edition German Charizard card", width: 760 },
  { file: "wembanyama.webp", alt: "PSA graded Victor Wembanyama Prizm Black Manga basketball card", width: 757 },
  { file: "yamal.webp", alt: "PSA graded Lamine Yamal Prizm World Cup soccer card", width: 760 },
  { file: "lugia.webp", alt: "PSA graded Aquapolis Lugia holographic Pokémon card", width: 763 },
];
const graderLogos = [
  { name: "PSA", file: "psa.svg", width: 80, height: 30, className: "psaLogo" },
  { name: "CGC Cards", file: "cgc.svg", width: 136, height: 63, className: "cgcLogo" },
  { name: "Beckett Grading Services (BGS)", file: "bgs.svg", width: 160, height: 31, className: "bgsLogo" },
  { name: "TAG", file: "tag.png", width: 260, height: 96, className: "tagLogo" },
];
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
            <h1 id="home-heading">
              Sell your
              <br />
              collection.
            </h1>
            <p className={styles.intro}>
              Graded cards, raw cards and sealed products.
            </p>
          </div>
          <figure className={styles.slab}>
            <div className={styles.slabImage}>
              {featuredSlabs.map((slab) => (
                <Image
                  key={slab.file}
                  src={`/images/slabs/${slab.file}`}
                  alt={slab.alt}
                  width={slab.width}
                  height={1280}
                  sizes="(max-width: 760px) 120px, 160px"
                  priority
                />
              ))}
            </div>
            <figcaption>
              <span>We buy slabs from</span>
              <div className={styles.graderLogos}>
                {graderLogos.map((grader) => (
                  <Image
                    key={grader.file}
                    src={`/images/graders/${grader.file}`}
                    alt={grader.name}
                    width={grader.width}
                    height={grader.height}
                    className={styles[grader.className]}
                    unoptimized
                  />
                ))}
              </div>
            </figcaption>
          </figure>
          <div className={styles.heroActions}>
            <a className="button" href="/sell">
              Get an offer
            </a>
            <a className={styles.quietLink} href="/consignment">
              Explore consignment
            </a>
          </div>
          <aside
            className={styles.inspection}
            aria-label="Slab inspection time"
          >
            <p>
              Due to high demand, slab inspection takes{" "}
              <strong>1–2 weeks after delivery.</strong>{" "}
              <a href="/purchase-terms">Details</a>
            </p>
          </aside>
        </section>

        <section
          className={`${styles.container} ${styles.section}`}
          aria-labelledby="ways-heading"
        >
          <div className={styles.sectionIntro}>
            <h2 id="ways-heading">Two ways to sell.</h2>
          </div>
          <div className={styles.paths}>
            <article>
              <h3>Sell directly</h3>
              <p>
                One offer for your collection. Accept it, decline it or name
                your price.
              </p>
              <a className={styles.quietLink} href="/sell">
                Get an offer
              </a>
            </article>
            <article>
              <h3>Consign with us</h3>
              <p>
                We sell in-store and on eBay. You approve the arrangement and
                buyer offers.
              </p>
              <a className={styles.quietLink} href="/consignment">
                See consignment rates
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
              <h2 id="steps-heading">How it works.</h2>
            </div>
            <ol className={styles.steps}>
              {[
                [
                  "Add your items",
                  "Send clear photos and the card or product details.",
                ],
                [
                  "Review your offer",
                  "Accept, decline or counter in your account.",
                ],
                [
                  "Accept, then ship",
                  "Confirm the details with us, then add your tracking.",
                ],
              ].map(([title, copy], index) => (
                <li key={title}>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className={`${styles.container} ${styles.section} ${styles.shop}`}
          id="our-shop"
          aria-labelledby="shop-heading"
        >
          <div>
            <h2 id="shop-heading">Visit our shop.</h2>
            <p>SellMySlabs is run by {BUSINESS.name} in Twin Falls, Idaho.</p>
            <a className={styles.quietLink} href={`mailto:${BUSINESS.email}`}>
              Email our team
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
              Find us on Google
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
            <h2 id="faq-heading">Questions?</h2>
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
            <h2 id="shows-heading">Find a card show near you.</h2>
          </div>
          <a className={styles.quietLink} href="/card-shows">
            Browse card shows
          </a>
        </section>

        <section className={styles.final} aria-labelledby="start-heading">
          <div className={styles.container}>
            <h2 id="start-heading">Ready to sell?</h2>
            <a className="button" href="/sell">
              Get an offer
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
