
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent, KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import PropertyCard from "./property-card";
import type { Property } from "../lib/types";

export function PropertyCarousel({
  properties,
}: {
  properties: Property[];
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // All values used during rendering live in state.
  const [scrollState, setScrollState] = useState({
    thumbWidth: 100,
    thumbLeft: 0,
    canScrollLeft: false,
    canScrollRight: false,
    hasOverflow: false,
  });

  const updateScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    const hasOverflow = maxScroll > 1;

    const thumbWidth = hasOverflow
      ? (el.clientWidth / el.scrollWidth) * 100
      : 100;

    const thumbLeft = hasOverflow
      ? (el.scrollLeft / maxScroll) * (100 - thumbWidth)
      : 0;

    setScrollState({
      thumbWidth,
      thumbLeft,
      canScrollLeft: el.scrollLeft > 2,
      canScrollRight: hasOverflow && el.scrollLeft < maxScroll - 2,
      hasOverflow,
    });
  }, []);

  // Keep scrollbar measurements synchronized.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateScroll();

    const observer = new ResizeObserver(updateScroll);

    observer.observe(el);

    window.addEventListener("resize", updateScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScroll);
    };
  }, [updateScroll, properties]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;

    el.scrollBy({
      left: direction === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  // Clicking the scrollbar track jumps to that position.
  const handleTrackClick = (e: MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const percentage = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width)
    );

    el.scrollTo({
      left: percentage * (el.scrollWidth - el.clientWidth),
      behavior: "smooth",
    });
  };

  // Keyboard accessibility for the scrollbar.
  const handleTrackKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scroll("left");
    }

    if (e.key === "ArrowRight") {
      e.preventDefault();
      scroll("right");
    }

    if (e.key === "Home") {
      e.preventDefault();
      scrollRef.current?.scrollTo({ left: 0, behavior: "smooth" });
    }

    if (e.key === "End") {
      e.preventDefault();
      const el = scrollRef.current;
      el?.scrollTo({
        left: el.scrollWidth,
        behavior: "smooth",
      });
    }
  };

  if (!properties.length) return null;

  return (
    <div className="group/carousel">
      {/* Horizontal property list */}
      <div
        ref={scrollRef}
        onScroll={updateScroll}
        className="property-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3"
      >
        {properties.map((p) => (
          <div
            key={p.id}
            className="w-[280px] shrink-0 snap-start sm:w-[340px]"
          >
            <PropertyCard p={p} />
          </div>
        ))}
      </div>

      {/* Scrollbar and navigation */}
      {scrollState.hasOverflow && (
        <div className="mt-5 flex items-center gap-5">
          {/* Custom scrollbar */}
          <div
            role="scrollbar"
            aria-label="Property carousel position"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(scrollState.thumbLeft)}
            aria-orientation="horizontal"
            tabIndex={0}
            onClick={handleTrackClick}
            onKeyDown={handleTrackKeyDown}
            className="relative h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-neutral-200 outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
          >
            <div
              className="absolute top-0 h-full rounded-full bg-neutral-800 transition-[left] duration-100 group-hover/carousel:bg-neutral-950"
              style={{
                width: `${scrollState.thumbWidth}%`,
                left: `${scrollState.thumbLeft}%`,
              }}
            />
          </div>

          {/* Navigation arrows */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={!scrollState.canScrollLeft}
              aria-label="Previous properties"
              className="flex size-9 items-center justify-center rounded-full border border-neutral-200 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={!scrollState.canScrollRight}
              aria-label="Next properties"
              className="flex size-9 items-center justify-center rounded-full border border-neutral-200 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
