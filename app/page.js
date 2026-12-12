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
      hasMap: BUSINESS.google,
      image: featuredSlabs.map(({ file }) => `https://www.sellmyslabs.net/images/slabs/${file}`),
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
      sameAs: [BUSINESS.google],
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
              Sell your <span>collection.</span>
            </h1>
            <p className={styles.intro}>
              Sell or consign graded and raw Pokémon cards, sports cards and sealed products.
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
                  sizes="(max-width: 440px) 29vw, (max-width: 760px) 130px, (max-width: 1180px) 16vw, 194px"
                  fetchPriority={slab.file === "yamal.webp" ? "high" : "auto"}
                  loading="eager"
                />
              ))}
            </div>
            <figcaption>
              <span>Accepted graders</span>
              <div className={styles.graderLogos}>
                {graderLogos.map((grader) => (
                  <Image
                    key={grader.file}
                    src={`/images/graders/${grader.file}`}
                    alt={grader.name}
                    width={grader.width}
                    height={grader.height}
                    className={styles[grader.className]}
                    unoptimized={grader.file.endsWith(".svg")}
                  />
                ))}
              </div>
            </figcaption>
          </figure>
          <div className={styles.heroActions}>
            <a className="button" href="/sell?method=direct">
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
              Slab inspection takes{" "}
              <strong>1–2 weeks after delivery.</strong>{" "}
              <a href="/purchase-terms#inspection">See terms</a>
            </p>
          </aside>
        </section>

        <section className={styles.process} id="how-it-works" aria-labelledby="steps-heading">
          <div className={styles.container}>
            <h2 id="steps-heading">How it works</h2>
            <div className={styles.processGrid}>
              <ol className={styles.steps}>
                <li><h3>Share your collection</h3><p>Add photos, item details and an optional asking price.</p></li>
                <li><h3>Review the offer</h3><p>Accept, decline or counter in your account.</p></li>
                <li><h3>Arrange delivery</h3><p>Confirm the details with us before shipping, then add tracking.</p></li>
              </ol>
              <div className={styles.paths}>
                <article>
                  <h3>Sell directly</h3>
                  <p>One price for your collection. We send payment the day it passes inspection.</p>
                  <a className={styles.quietLink} href="/sell?method=direct">Get an offer</a>
                </article>
                <article>
                  <h3>Consign with us</h3>
                  <p>We sell in store and on eBay. You approve the buyer’s offer.</p>
                  <a className={styles.quietLink} href="/consignment#rates">See rates and fees</a>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section
          className={`${styles.container} ${styles.section} ${styles.shop}`}
          id="our-shop"
          aria-labelledby="shop-heading"
        >
          <div>
            <h2 id="shop-heading">Visit our Twin Falls shop</h2>
            <address>
              <strong>{BUSINESS.name}</strong>
              <a href={BUSINESS.directions} target="_blank" rel="noreferrer">{BUSINESS.address}</a>
            </address>
            <a className={styles.quietLink} href="/sell-cards-twin-falls">What to bring to the shop</a>
          </div>
          <div className={styles.shopDetails}>
            <a className="button secondary" href={BUSINESS.phoneHref}>Call {BUSINESS.phone}</a>
            <a className={styles.quietLink} href={`mailto:${BUSINESS.email}`}>Email the shop</a>
          </div>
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
            <h2 id="faq-heading">Common questions</h2>
          </div>
          <div>
            {FAQS.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  {answer}
                  {question === "What can I sell?" && (
                    <> <a href="/sell-graded-cards">How to sell graded cards</a></>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.final} aria-labelledby="start-heading">
          <div className={styles.container}>
            <h2 id="start-heading">What would you like to sell?</h2>
            <a className="button" href="/sell?method=direct">
              Get an offer
            </a>
          </div>
        </section>
      </main>
      <Footer home />
    </div>
  );
}
