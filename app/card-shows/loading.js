import { Header, Footer } from "../components/Shell";
import styles from "./shows.module.css";
export default function LoadingShows() {
  return (
    <>
      <Header />
      <main id="main" className={`wrap ${styles.page}`}>
        <div className={styles.intro}>
          <p className={styles.loadingTitle} role="status">Loading card shows…</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
