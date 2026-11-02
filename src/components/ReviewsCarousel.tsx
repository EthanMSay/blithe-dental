"use client";

import { useEffect, useRef, useState } from "react";

export type PatientReview = {
  name: string;
  rating: number;
  text: string;
  source: "Google" | "Yelp";
};

type ReviewsCarouselProps = {
  reviews: PatientReview[];
};

export function ReviewsCarousel({ reviews }: ReviewsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const isPausedRef = useRef(false);

  const setPaused = (paused: boolean) => {
    isPausedRef.current = paused;
  };

  const updateScrollButtons = () => {
    const container = scrollRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 1);
    setCanScrollRight(
      container.scrollLeft + container.clientWidth <
        container.scrollWidth - 1
    );
  };
  
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const observer = new ResizeObserver(updateScrollButtons);
    observer.observe(container);

    updateScrollButtons();

    return () => observer.disconnect();
  }, [reviews]);

  const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;

    const card = container.querySelector<HTMLElement>(
      "[data-review-card]"
    );

    if (!card) return;

    const gap = parseFloat(getComputedStyle(container).columnGap) || 0;
    const step = card.offsetWidth + gap;

    const maxScroll =
      container.scrollWidth - container.clientWidth;

    if (maxScroll <= 1) return;

    const atStart = container.scrollLeft <= 2;
    const atEnd = container.scrollLeft >= maxScroll - 2;

    if (direction === "left" && atStart) {
      container.scrollTo({
        left: maxScroll,
        behavior: "smooth",
      });
    } else if (direction === "right" && atEnd) {
      container.scrollTo({
        left: 0,
        behavior: "smooth",
      });
    } else {
      container.scrollBy({
        left: step * (direction === "left" ? -1 : 1),
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || reviews.length <= 1) return;

    const interval = window.setInterval(() => {
      if (
        isPausedRef.current ||
        document.hidden ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const card = container.querySelector<HTMLElement>(
        "[data-review-card]"
      );

      if (!card) return;

      const gap =
        parseFloat(getComputedStyle(container).columnGap) || 0;

      const step = card.offsetWidth + gap;

      const maxScroll =
        container.scrollWidth - container.clientWidth;

      if (maxScroll <= 1) return;

      const atEnd = container.scrollLeft >= maxScroll - 2;

      if (atEnd) {
        container.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        container.scrollBy({
          left: step,
          behavior: "smooth",
        });
      }
    }, 8000);

    return () => window.clearInterval(interval);
  }, [reviews]);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-ivory px-6 py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-olive-900/60">
            Kind Words From Our Patients
          </p>

          <h2
            id="reviews-heading"
            className="font-display text-3xl leading-tight text-olive-900 sm:text-4xl lg:text-5xl"
          >
            Thoughtful care, shared experiences.
          </h2>
        </div>

        <div className="mb-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Previous review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-olive-900/30 text-olive-900 transition-colors hover:bg-olive-900 hover:text-ivory"
          >
            ←
          </button>

          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Next review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-olive-900/30 text-olive-900 transition-colors hover:bg-olive-900 hover:text-ivory"
          >
            →
          </button>
        </div>

        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false);
            }
          }}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Patient reviews"
        >
          {reviews.map((review, index) => (
            <article
              key={`${review.source}-${review.name}-${index}`}
              data-review-card
              className="flex min-w-0 shrink-0 snap-start flex-col rounded-2xl border border-olive-900/15 p-6 sm:p-8 basis-full sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
            >
              <div
                className="mb-5 text-lg tracking-[0.15em] text-[#B49A67]"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {"★".repeat(review.rating)}
              </div>

              <p className="mb-8 flex-1 leading-7 text-olive-900/80">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="mt-auto flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-olive-900">
                  {review.name}
                </p>

                <span className="text-xs text-olive-900/50">
                  {review.source}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://share.google/CRzvwB58TXtth73wf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-olive-900 px-6 py-3 text-sm font-medium text-olive-900 transition-colors hover:bg-olive-900 hover:text-ivory"
          >
            Google Reviews ↗
          </a>

          <a
            href="https://yelp.to/I7F1MjkAmx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-olive-900 px-6 py-3 text-sm font-medium text-olive-900 transition-colors hover:bg-olive-900 hover:text-ivory"
          >
            Yelp Reviews ↗
          </a>
        </div>
      </div>
    </section>
  );
}