import Image from "next/image";
import { Header, Footer } from "./Shell";
import { BUSINESS } from "../../lib/site";
import { guides } from "../../lib/search";
import styles from "./SellerGuide.module.css";

export default function SellerGuide({ guide }) {
  const local = guide === guides.local;
  return (
    <>
      <Header />
      <main id="main" className={styles.guide}>
        <div className={styles.intro}>
          <div>
            <h1>{guide.heading}</h1>
            <p>{guide.intro}</p>
            {local && <address><strong>{BUSINESS.name}</strong>{BUSINESS.address}</address>}
            <div className={styles.actions}>
              {local ? <>
                <a className="button" href={BUSINESS.directions}>Get directions</a>
                <a href={BUSINESS.phoneHref}>Call {BUSINESS.phone}</a>
              </> : <>
                <a className="button" href="/sell?method=direct">Get an offer</a>
                <a href="/consignment#rates">Consignment rates</a>
              </>}
            </div>
          </div>
          <Image className={styles.photo} src={`/images/slabs/${guide.photo}.webp`} alt={guide.alt}
            width={760} height={1280} sizes="(max-width: 700px) 24vw, 180px" loading="eager" />
        </div>
        {guide.sections.map(([title, text]) => (
          <section className={styles.row} key={title}>
            <h2>{title}</h2><p>{text}</p>
          </section>
        ))}
        <div className={styles.actions}>
          <a className="button" href="/sell">{local ? "Send photos" : "Start a request"}</a>
          <a href="/purchase-terms">Purchase terms</a>
        </div>
      </main>
      <Footer />
    </>
  );
}
