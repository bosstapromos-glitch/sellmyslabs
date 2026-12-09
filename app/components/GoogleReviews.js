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

export default function GoogleReviews() {
  const track = useRef(null);
  const [edges, setEdges] = useState({ first: true, last: false });
  useEffect(() => {
    const element = track.current;
    const update = () =>
      setEdges({
        first: element.scrollLeft < 4,
        last:
          element.scrollLeft + element.clientWidth >= element.scrollWidth - 4,
      });
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => {
      element.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);
  function move(direction) {
    const element = track.current;
    const item = element.firstElementChild;
    const pitch = item.getBoundingClientRect().width + 20;
    const count = Math.max(1, Math.floor((element.clientWidth + 20) / pitch));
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
          <div>
            <p className={styles.label}>Google reviews</p>
            <h2 id="reviews-heading">From our customers.</h2>
          </div>
          <a href={BUSINESS.google} target="_blank" rel="noreferrer">
            Read on Google
          </a>
        </div>
        <div
          className={styles.track}
          ref={track}
          tabIndex={0}
          role="region"
          aria-label="Customer reviews; scroll to browse"
          id="review-list"
        >
          {snapshot.reviews.map((review) => (
            <article className={styles.review} key={review.id}>
              <div
                className={styles.stars}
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
                <span className={styles.avatar} aria-hidden="true">
                  {review.author.slice(0, 1).toUpperCase()}
                </span>
                <div>
                  <strong>{review.author}</strong>
                  <time dateTime={review.date}>{date(review.date)}</time>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.controls}>
          <p>
            {snapshot.reviews.length} reviews · Updated{" "}
            {date(snapshot.fetchedAt)}
            <span>Excerpts from our shop’s Google reviews.</span>
          </p>
          <div>
            <button
              type="button"
              aria-controls="review-list"
              aria-label="Previous reviews"
              disabled={edges.first}
              onClick={() => move(-1)}
            >
              Previous
            </button>
            <button
              type="button"
              aria-controls="review-list"
              aria-label="Next reviews"
              disabled={edges.last}
              onClick={() => move(1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
