import { SLAB_INSPECTION_NOTICE } from "../../lib/inspection-policy";
import styles from "./InspectionNotice.module.css";

export default function InspectionNotice({
  consignment = false,
  compact = false,
}) {
  return (
    <aside className={styles.notice} aria-label="Slab inspection time">
      <strong>Slab inspection: 1–2 weeks after delivery</strong>
      <p>
        {compact
          ? "Due to extreme demand, allow extra time once slabs arrive."
          : SLAB_INSPECTION_NOTICE}{" "}
        {!compact &&
          (consignment
            ? "Confirm consignment and delivery arrangements with us before sending items."
            : "Please accept an offer and confirm shipping details before sending items.")}{" "}
        <a
          href={consignment ? "/consignment" : "/purchase-terms"}
          target="_blank"
          rel="noopener noreferrer"
        >
          {consignment ? "Consignment details" : "Purchase terms"}
        </a>
      </p>
    </aside>
  );
}
