"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light";

const isDigit = (char: string) => char >= "0" && char <= "9";

/** Draws the character held in data-d. */
const GLYPH = "before:content-[attr(data-d)]";

/**
 * The cells of one digit wheel, top to bottom: it counts up from 0, passes 0
 * again `turns` times and ends on `digit`.
 */
function wheelCells(digit: number, turns: number): number[] {
  return Array.from({ length: turns * 10 + digit + 1 }, (_, k) => k % 10);
}

/**
 * A figure such as "100,000+" whose digits roll into place like a counter.
 *
 * The real text is always in the page for screen readers, search engines and
 * copying; the wheels are decoration, and their characters are drawn by CSS
 * from a data attribute so that they add nothing to the text of the page. At
 * rest every wheel shows its final digit, so the right number is on screen
 * whether or not the animation ever runs: the wheels are only moved to their
 * start position at the moment they begin to roll.
 * Characters are keyed by position, so switching language (which only changes
 * the thousands separator) does not rebuild anything.
 */
function RollingNumber({
  value,
  maxTurns,
  className = "",
  digitClassName = "",
}: {
  value: string;
  /** Full turns of the last wheel; the wheels before it turn less. */
  maxTurns: number;
  className?: string;
  /** Extra classes for the digit glyphs (not separators or the plus sign). */
  digitClassName?: string;
}) {
  const chars = Array.from(value);
  const digitCount = chars.filter(isDigit).length;
  const columns: number[] = [];
  let seen = 0;
  for (const char of chars) columns.push(isDigit(char) ? seen++ : -1);

  return (
    <>
      {/* The space keeps the figure apart from the label that follows it. */}
      <span className="sr-only">{value} </span>
      <span
        aria-hidden="true"
        data-roll
        className={`flex select-none leading-[1.1] tabular-nums ${className}`}
      >
        {chars.map((char, i) => {
          const column = columns[i];
          if (column < 0) {
            const plus = char === "+";
            return (
              <span
                key={i}
                data-d={char}
                data-roll-plus={plus ? "" : undefined}
                className={`block h-[1.1em] ${GLYPH} ${
                  plus ? "text-[var(--accent)]" : digitClassName
                }`}
              />
            );
          }
          const turns = Math.min(
            maxTurns,
            1 + Math.floor((column * maxTurns) / digitCount)
          );
          return (
            <span
              key={i}
              className="roll-window relative block h-[1.1em] overflow-hidden"
            >
              {/* Holds the width of the column; the wheel itself is taken
                  out of the flow so its resting place is its last cell. */}
              <span data-d={char} className={`invisible block ${GLYPH}`} />
              <span
                data-roll-wheel
                className="absolute bottom-0 left-0 block w-full"
              >
                {wheelCells(Number(char), turns).map((digit, k) => (
                  <span
                    key={k}
                    data-d={digit}
                    className={`block h-[1.1em] ${GLYPH} ${digitClassName}`}
                  />
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}

/**
 * Banner with the figures of the 3D models published on MakerWorld. It sits
 * directly under the services, whose last card is CAD and 3D printing.
 */
export default function ModelStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t, locale } = useI18n();
  const m = t.models;

  // Same rule as in the AI section: long German compounds may be split on
  // narrow screens, nothing is split on wider ones.
  const prose =
    locale === "de"
      ? "hyphens-auto [hyphenate-limit-chars:10_4_4] [-webkit-hyphenate-limit-before:4] [-webkit-hyphenate-limit-after:4] md:hyphens-none"
      : "";

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const settleTimers: number[] = [];

        section
          .querySelectorAll<HTMLElement>("[data-roll]")
          .forEach((group, groupIndex) => {
            const hero = groupIndex === 0;
            const wheels = Array.from(
              group.querySelectorAll<HTMLElement>("[data-roll-wheel]")
            );
            const plus = group.querySelector<HTMLElement>("[data-roll-plus]");
            // The smaller figures start a beat after the big one.
            const lead = hero ? 0 : 0.25 + groupIndex * 0.12;
            const base = hero ? 1.7 : 1.3;
            const step = hero ? 0.24 : 0.16;

            // Built once and left at its end, which is the resting state:
            // nothing is moved until the figure scrolls into view.
            const timeline = gsap.timeline({ paused: true });
            // Pushed down until the first cell (0) is in the window. All
            // wheels go to zero at once, also those that start a little later.
            const startOf = (wheel: HTMLElement) =>
              ((wheel.childElementCount - 1) / wheel.childElementCount) * 100;
            timeline.set(
              wheels,
              {
                yPercent: (i: number) => startOf(wheels[i]),
                immediateRender: false,
              },
              0
            );
            if (plus) {
              timeline.set(
                plus,
                { opacity: 0, xPercent: -40, immediateRender: false },
                0
              );
            }
            wheels.forEach((wheel, i) => {
              timeline.to(
                wheel,
                { yPercent: 0, duration: base + i * step, ease: "power3.out" },
                lead + i * 0.05
              );
            });
            if (plus) {
              timeline.to(
                plus,
                {
                  opacity: 1,
                  xPercent: 0,
                  duration: 0.5,
                  ease: "back.out(2.2)",
                },
                lead + base + (wheels.length - 1) * step - 0.35
              );
            }
            // Events suppressed: putting it at its end is not a run.
            timeline.progress(1, true);

            // Not `once`: while the page is still loading its sections this
            // banner can sit in view for a moment and use the roll up before
            // anyone sees it. A roll counts only when it ends with the figure
            // on screen; after that the figure stays put.
            let seen = false;
            timeline.eventCallback("onComplete", () => {
              if (window.scrollY > 0 && ScrollTrigger.isInViewport(group, 0.5)) {
                seen = true;
              }
            });

            ScrollTrigger.create({
              trigger: group,
              start: "top 88%",
              onEnter: () => {
                if (seen) return;
                timeline.restart();
                // Where frames are scarce (a throttled tab, a very slow
                // device) the roll would drag on and show wrong digits for a
                // long time. The clock puts the final figure up regardless.
                window.clearTimeout(settleTimers[groupIndex]);
                settleTimers[groupIndex] = window.setTimeout(
                  () => timeline.progress(1),
                  (timeline.duration() + 0.6) * 1000
                );
              },
            });
          });

        return () => settleTimers.forEach((id) => window.clearTimeout(id));
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="models"
      lang={locale}
      aria-labelledby="models-heading"
      className="relative overflow-hidden border-y border-[var(--border-color)] bg-[var(--surface)]/60 px-6 py-20 md:px-12 md:py-24"
    >
      {/* Soft light behind the big figure */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] top-1/2 h-[30rem] w-[70%] -translate-y-1/2 rounded-full bg-[var(--accent)] opacity-[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1400px]">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent)]">
          {m.label}
        </p>

        <div className="mt-6 grid gap-x-16 gap-y-12 xl:grid-cols-[auto_minmax(0,1fr)] xl:items-end">
          <div className="min-w-0">
            <h2 id="models-heading">
              <RollingNumber
                value={m.downloads.value}
                maxTurns={3}
                className="font-[family-name:var(--font-clash)] text-[clamp(3rem,14.5vw,11rem)] font-bold tracking-tight"
                digitClassName="print-layers"
              />
              <span className="mt-1 block text-2xl font-light text-balance text-[var(--foreground)] sm:text-3xl">
                {m.downloads.label}
              </span>
            </h2>

            <p
              className={`mt-8 max-w-2xl text-lg leading-relaxed text-[var(--muted)] ${prose}`}
            >
              {m.lead}
            </p>
            <p
              className={`mt-4 max-w-2xl text-lg leading-relaxed text-[var(--foreground)] ${prose}`}
            >
              {m.printers}
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
              {m.source}{" "}
              <a
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-sm text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-4 transition-colors hover:text-[var(--accent-light)] ${FOCUS_RING}`}
              >
                {m.link}
                <span className="sr-only"> {m.opensInNewTab}</span>
              </a>
            </p>
          </div>

          {/* The other figures: rows on phones, three across on tablets, a
              column beside the big figure on wide screens. */}
          <ul role="list" className="grid border-b border-[var(--border-color)] sm:grid-cols-3 sm:gap-x-8 sm:border-b-0 xl:grid-cols-1 xl:border-b">
            {m.stats.map((stat, i) => (
              <li
                key={i}
                className="flex items-center justify-between gap-4 border-t border-[var(--border-color)] py-5 sm:block sm:py-6"
              >
                <span className="block font-[family-name:var(--font-clash)] text-4xl font-semibold tracking-tight text-[var(--foreground)] lg:text-5xl">
                  <RollingNumber value={stat.value} maxTurns={2} />
                </span>
                <span className="text-right font-mono text-xs tracking-[0.15em] uppercase text-[var(--muted)] sm:mt-2 sm:block sm:text-left">
                  {stat.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
