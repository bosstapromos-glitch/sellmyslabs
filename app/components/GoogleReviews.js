"use client";
import { useEffect, useRef, useState } from "react";
import snapshot from "../../lib/google-reviews.json";
import { BUSINESS } from "../../lib/site";
import styles from "./GoogleReviews.module.css";

const date = (value) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Boise",
  });

// Cards are equally sized. Measure once per resize, then read only scrollLeft.
function reviewLayout(element) {
  const first = element.firstElementChild;
  if (!first) return { pitch: 1, count: 0 };
  const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
  const pitch = first.getBoundingClientRect().width + gap || 1;
  return { pitch, count: Math.max(1, Math.round((element.clientWidth + gap) / pitch)) };
}

export default function GoogleReviews() {
  const track = useRef(null);
  const [range, setRange] = useState({ start: 1, end: 1 });
  useEffect(() => {
    const element = track.current;
    let layout;
    const update = () => {
      const { pitch, count } = layout;
      const total = element.childElementCount;
      const first = Math.max(0, Math.min(total - count, Math.round(element.scrollLeft / pitch)));
      const start = first + 1, end = Math.min(total, first + count);
      setRange(old => old.start === start && old.end === end ? old : { start, end });
    };
    const measure = () => {
      layout = reviewLayout(element);
      update();
    };
    measure();
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => {
      element.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);
  function move(direction) {
    const element = track.current;
    const { pitch, count } = reviewLayout(element);
    element.scrollBy({
      left: direction * pitch * count,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section
      className={styles.section}
      id="reviews"
      aria-labelledby="reviews-heading"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="reviews-heading">Google reviews</h2>
          <a aria-label="View all reviews on Google" href={BUSINESS.google} target="_blank" rel="noreferrer">
            View all
          </a>
        </div>
        <div
          className={styles.track}
          ref={track}
          tabIndex={0}
          role="region"
          aria-label="Customer reviews"
          id="review-list"
        >
          {snapshot.reviews.map((review) => (
            <article className={styles.review} key={review.id}>
              <div
                className={styles.stars}
                role="img"
                aria-label={`${review.rating} out of 5 stars`}
              >
                <span aria-hidden="true">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </span>
              </div>
              {review.text ? (
                <blockquote>“{review.text}”</blockquote>
              ) : (
                <p className={styles.ratingOnly}>
                  Rated {review.rating} out of 5
                </p>
              )}
              <div className={styles.author}>
                <div>
                  <strong>{review.author}</strong>
                  <time dateTime={review.date}>{date(review.date)}</time>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.controls}>
          <p role="status" aria-atomic="true">
            {range.start}{range.end > range.start && `–${range.end}`} of {snapshot.reviews.length}
          </p>
          <div>
            <button
              type="button"
              aria-controls="review-list"
              aria-label="Previous reviews"
              disabled={range.start === 1}
              onClick={() => move(-1)}
            >
              Previous
            </button>
            <button
              type="button"
              aria-controls="review-list"
              aria-label="Next reviews"
              disabled={range.end === snapshot.reviews.length}
              onClick={() => move(1)}
            >
              Next
            </button>
          </div>
        </div>
        <p className={styles.source}>Review excerpts updated {date(snapshot.fetchedAt)}</p>
      </div>
    </section>
  );
}
