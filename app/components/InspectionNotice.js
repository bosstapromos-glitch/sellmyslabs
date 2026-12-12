import { SLAB_INSPECTION_NOTICE } from "../../lib/inspection-policy";
import styles from "./InspectionNotice.module.css";

export default function InspectionNotice({
  consignment = false,
  compact = false,
}) {
  const link = (
    <a
      href={consignment ? "/consignment#approval" : "/purchase-terms#inspection"}
      target="_blank"
      rel="noopener noreferrer"
    >
      {compact
        ? "Details"
        : consignment
          ? "Consignment details"
          : "Purchase terms"}
    </a>
  );
  if (compact)
    return (
      <aside
        className={`${styles.notice} ${styles.compact}`}
        aria-label="Slab inspection time"
      >
        <p>
          Due to high demand, allow <strong>1–2 weeks after delivery</strong> for slab
          inspection. {link}
        </p>
      </aside>
    );
  return (
    <aside className={styles.notice} aria-label="Slab inspection time">
      <strong>Slab inspection: 1–2 weeks after delivery</strong>
      <p>
        {SLAB_INSPECTION_NOTICE}{" "}
        {consignment
          ? "Confirm consignment and delivery arrangements with us before sending items."
          : "Please accept an offer and confirm shipping details before sending items."}{" "}
        {link}
      </p>
    </aside>
  );
}
