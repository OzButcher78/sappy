"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";

export interface SliderImage {
  src: string;
  /** Short name of the view, shown as its tab ("Day", "Rain", "Night"). */
  label: string;
  alt: string;
  width: number;
  height: number;
}

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light";
const CONTROL =
  "border border-[var(--border-color)] text-[var(--muted)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--foreground)]";

/** Seconds each picture stays up while the slideshow runs by itself. */
const INTERVAL = 4.5;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(REDUCED_MOTION);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );
}

/**
 * Pictures of the same view that fade into one another, with a named tab for
 * each.
 *
 * It starts in "auto": it plays by itself, but waits while a mouse is over it
 * or keyboard focus is inside it, and does not play at all for visitors who
 * have asked the system for reduced motion. Picking a picture or pressing
 * pause turns it "off". Pressing play turns it "on", which runs regardless of
 * pointer and focus, so the button always does what it says.
 */
export default function ImageSlider({
  images,
  sizes,
  text,
  onExpand,
}: {
  images: SliderImage[];
  sizes: string;
  text: {
    /** Accessible name of the whole slider. */
    name: string;
    /** Accessible name of the row of tabs. */
    views: string;
    pause: string;
    play: string;
    expand: string;
  };
  /** Opens the current picture larger (the page's lightbox). */
  onExpand?: (index: number) => void;
}) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"auto" | "on" | "off">("auto");
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const count = images.length;

  // What the button shows: whether the show is set to play. A pause caused
  // by the pointer or by focus does not change it.
  const setToPlay = mode === "on" || (mode === "auto" && !reducedMotion);
  const running =
    count > 1 &&
    (mode === "on" ||
      (mode === "auto" && !reducedMotion && !hovered && !focused));

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, INTERVAL * 1000);
    return () => window.clearInterval(id);
  }, [running, count]);

  // Choosing a picture by hand ends the automatic run.
  const show = (i: number) => {
    setMode("off");
    setIndex(i);
  };

  if (count === 0) return null;
  const frame = images[0];

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label={text.name}
      // A tap on a touch screen reports a pointer entering and never one
      // leaving, so only a mouse counts as hovering.
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHovered(false);
      }}
      // Keyboard focus only; a click also focuses the button it lands on.
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setFocused(true);
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)]"
        style={{ aspectRatio: `${frame.width} / ${frame.height}` }}
      >
        {images.map((image, i) => (
          <Image
            key={image.src}
            src={image.src}
            alt={i === index ? image.alt : ""}
            aria-hidden={i === index ? undefined : true}
            width={image.width}
            height={image.height}
            sizes={sizes}
            className={`absolute inset-0 h-full w-full object-cover motion-safe:transition-opacity motion-safe:duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Read out when the visitor changes the picture, not while it runs
          by itself. */}
      <p className="sr-only" aria-live="polite">
        {mode === "off" ? `${images[index].label} (${index + 1}/${count})` : ""}
      </p>

      {/* Controls under the picture, clear of the buttons the screenshots
          themselves show. */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label={text.views}
          className="flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--surface)] p-1"
        >
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => show(i)}
              aria-pressed={i === index}
              className={`h-10 rounded-full px-4 text-xs tracking-[0.15em] uppercase transition-colors ${FOCUS_RING} ${
                i === index
                  ? "bg-[var(--accent)]/15 text-[var(--accent-light)]"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              {image.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {count > 1 && (
            <button
              type="button"
              onClick={() => setMode(setToPlay ? "off" : "on")}
              aria-label={setToPlay ? text.pause : text.play}
              className={`flex h-11 w-11 items-center justify-center rounded-full ${CONTROL} ${FOCUS_RING}`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                {setToPlay ? (
                  <path d="M4 3h3v10H4zM9 3h3v10H9z" />
                ) : (
                  <path d="M5 3l8 5-8 5z" />
                )}
              </svg>
            </button>
          )}
          {onExpand && (
            <button
              type="button"
              onClick={() => {
                // Stay on this picture while it is open larger.
                setMode("off");
                onExpand(index);
              }}
              className={`h-11 rounded-full px-5 text-xs tracking-[0.15em] uppercase ${CONTROL} ${FOCUS_RING}`}
            >
              {text.expand}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
