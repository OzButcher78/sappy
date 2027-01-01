"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/lib/i18n";
import { getProjectBySlug } from "@/lib/projects";
import { mailAddress, mailtoHref, openMail } from "@/lib/mail";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The case study shows the PDR Kalk app entry from the project list, so the
// screenshot and links stay in step with /project/pdrkalk.
const CASE_STUDY_SLUG = "pdrkalk";
const CASE_STUDY_IMAGE = "/images/pdrkalkapp.jpg";

// Geist Mono is reserved for the small "logbook" details of this section:
// block labels, units, the spec strip, row labels and the lineage strip.
const BLOCK_LABEL =
  "font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent)]";
const ROW_LABEL =
  "font-mono text-xs tracking-[0.15em] uppercase text-[var(--foreground)]";
// One label/text row of a definition list (a <div> group inside a <dl>).
const ROW =
  "grid gap-y-2 border-t border-[var(--border-color)] lg:col-span-2 lg:grid-cols-subgrid";
const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light";
// The ::after box makes the 20px-high text links 44px high for thumbs without
// moving anything or enlarging the focus ring.
const TEXT_LINK = `relative inline-flex items-center gap-2 rounded-sm text-sm tracking-wider uppercase text-[var(--accent)] transition-colors after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] hover:text-[var(--accent-light)] ${FOCUS_RING}`;

// The Google "latin" font subsets have no arrow glyphs, so arrows are drawn.
function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M4.5 11.5l7-7M6 4.5h5.5V10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function hostLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function AiPractice() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t, locale } = useI18n();
  const [mailUsed, setMailUsed] = useState(false);

  const { caseStudy, offer, practice } = t.ai;
  const project = getProjectBySlug(CASE_STUDY_SLUG);
  const [quoteOpen, quoteClose] =
    locale === "de" ? ["«", "»"] : ["“", "”"];
  // German compounds need hyphenation on narrow screens; English does not.
  // Only long words are split (Safari has its own properties for the limits),
  // and nothing is split on wider layouts, not even at the soft hyphens in
  // the German text.
  const prose =
    locale === "de"
      ? "hyphens-auto [hyphenate-limit-chars:10_4_4] [-webkit-hyphenate-limit-before:4] [-webkit-hyphenate-limit-after:4] md:hyphens-none"
      : "";
  const mailBody = `${offer.mailBody.join("\n\n\n")}\n`;

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }, []);

  const handleMail = () => {
    openMail(offer.mailSubject, mailBody);
    // Not every visitor has a mail program set up; show the address as well.
    setMailUsed(true);
  };

  // Scroll reveals. The markup carries no hidden state: the blocks are
  // visible by default and only animate in for visitors who allow motion.
  // Opacity (not visibility) keeps links and the button reachable by keyboard
  // before their block has been revealed.
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        section
          .querySelectorAll<HTMLElement>("[data-ai-reveal]")
          .forEach((el) => {
            gsap.from(el, {
              y: 60,
              opacity: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            });
          });

        const rule = section.querySelector<HTMLElement>("[data-ai-rule]");
        if (rule) {
          gsap.from(rule, {
            scaleX: 0,
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: { trigger: rule, start: "top 85%", once: true },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="ai"
      lang={locale}
      className="relative px-6 py-20 md:px-12"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* A — the reader's problem and the claim */}
        <div data-ai-reveal>
          <div className="flex items-center gap-4">
            <span className="text-sm tracking-[0.3em] uppercase text-[var(--accent)]">
              {t.ai.sectionNumber}
            </span>
            <span className="text-sm tracking-[0.3em] uppercase text-[var(--muted)]">
              {t.ai.sectionLabel}
            </span>
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-clash)] text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
            {t.ai.heading}
          </h2>
          <p
            className={`mt-6 max-w-2xl text-lg leading-relaxed text-[var(--foreground)] sm:text-xl ${prose}`}
          >
            {t.ai.ledeProblem}
          </p>
          <p
            className={`mt-3 max-w-2xl text-lg leading-relaxed text-[var(--muted)] ${prose}`}
          >
            {t.ai.ledeClaim}
          </p>
        </div>

        <div
          data-ai-rule
          className="line-shimmer line-shimmer-delay-4 my-12 h-px w-full origin-left bg-[var(--border-color)]"
        />

        {/* B — proof: the PDR Kalk case study.
            Every direct child stays in normal flow: .service-card-glow forces
            position: relative on its children. */}
        <article
          data-ai-reveal
          aria-labelledby="ai-case-heading"
          onMouseMove={handleMouseMove}
          className="service-card-glow rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6 transition-colors duration-500 hover:border-[var(--accent)]/30 md:p-10"
        >
          {/* One column: heading, screenshot, text, spec strip. From lg: text
              left, screenshot and figure right (6/6, then 7/5 from xl). The
              spec strip closes the shorter column: the right one at lg, where
              the text runs long, the left one from xl. */}
          <div className="grid gap-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:gap-x-12 lg:gap-y-6 xl:grid-rows-[auto_auto_1fr]">
            <header className="lg:col-span-6 xl:col-span-7">
              <p className={BLOCK_LABEL}>{caseStudy.label}</p>
              <h3
                id="ai-case-heading"
                className="mt-3 font-[family-name:var(--font-clash)] text-2xl font-semibold tracking-tight text-balance sm:text-3xl xl:text-4xl"
              >
                {caseStudy.heading}
              </h3>
            </header>

            <div className="max-w-[600px] lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 xl:col-span-5 xl:col-start-8 xl:row-span-3">
              <figure className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--background)]">
                <figcaption className="border-b border-[var(--border-color)] px-4 py-2.5 font-mono text-[11px] tracking-[0.15em] uppercase text-[var(--muted)]">
                  {caseStudy.imageCaption}
                </figcaption>
                <Image
                  src={project?.image ?? CASE_STUDY_IMAGE}
                  alt={caseStudy.imageAlt}
                  width={1301}
                  height={792}
                  sizes="(min-width: 1280px) 36vw, (min-width: 1024px) 42vw, (min-width: 768px) 600px, 100vw"
                  className="h-auto w-full"
                />
              </figure>

              <div className="mt-6">
                <p className="flex items-baseline gap-2 text-[var(--accent)]">
                  <span className="font-[family-name:var(--font-clash)] text-5xl font-bold tracking-tight">
                    {caseStudy.figure.value}
                  </span>
                  {caseStudy.figure.unit && (
                    <span className="font-mono text-sm tracking-[0.15em] uppercase">
                      {caseStudy.figure.unit}
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {caseStudy.figure.label}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-2 xl:col-span-7 xl:row-span-1">
              {caseStudy.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={`leading-relaxed md:text-lg ${prose} ${
                    i === 0
                      ? "text-[var(--foreground)]"
                      : "mt-4 text-[var(--muted)]"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* role="list": Safari drops list semantics once the markers are
                styled away. */}
            <ul
              role="list"
              className="flex flex-wrap content-start gap-x-6 gap-y-2 border-t border-[var(--border-color)] pt-5 font-mono text-xs tracking-[0.12em] uppercase text-[var(--muted)] lg:col-span-6 lg:col-start-7 lg:row-start-3 xl:col-span-7 xl:col-start-1 xl:mt-2"
            >
              {caseStudy.specs.map((spec, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 bg-[var(--accent)]"
                  />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          {/* What customers say */}
          <div className="mt-10 border-t border-[var(--border-color)] pt-8">
            <p className="font-medium text-[var(--foreground)]">
              {caseStudy.reviewsIntro}
            </p>

            {/* Side by side only from lg: at 768px two columns would leave
                each quote about 250px wide. */}
            <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
              {caseStudy.reviews.map((review, i) => (
                <figure
                  key={i}
                  className="border-l border-[var(--accent)]/40 pl-5"
                >
                  {/* No automatic hyphenation here: a customer's words are
                      shown exactly as written. */}
                  <blockquote className="text-lg leading-relaxed text-[var(--foreground)]">
                    <p>
                      {quoteOpen}
                      {review.text}
                      {quoteClose}
                    </p>
                  </blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="block font-medium text-[var(--foreground)]">
                      {review.name}
                    </span>
                    <span className="block text-[var(--muted)]">
                      {review.company}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <p className="text-xs leading-relaxed text-[var(--muted)]">
                {caseStudy.reviewsNote}
              </p>
              {/* gap-y-6: when the links wrap, their 44px hit areas touch
                  but do not overlap. */}
              <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-6">
                {project && (
                  <Link
                    href={`/project/${project.slug}`}
                    className={`group/link ${TEXT_LINK}`}
                  >
                    {caseStudy.viewProject}
                    <ArrowRight className="transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                )}
                {project?.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/link ${TEXT_LINK}`}
                  >
                    {hostLabel(project.url)}
                    <ArrowUpRight className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    <span className="sr-only"> {caseStudy.opensInNewTab}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>

        {/* D — what this means for the reader's business, and the one CTA */}
        <div
          data-ai-reveal
          className="relative mt-8 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface-elevated)] p-6 md:p-10"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-0.5 bg-[var(--accent)]"
          />

          <p className={BLOCK_LABEL}>{offer.label}</p>
          <h3 className="mt-3 font-[family-name:var(--font-clash)] text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
            {offer.heading}
          </h3>
          <p
            className={`mt-5 max-w-3xl leading-relaxed text-[var(--muted)] md:text-lg ${prose}`}
          >
            {offer.bridge}
          </p>

          {/* From lg the three offers share two rows (title, text), so the
              texts start on one line even when a title wraps. */}
          <ul
            role="list"
            className="mt-8 grid border-t border-[var(--border-color)] lg:mt-10 lg:grid-cols-3 lg:border-t-0"
          >
            {offer.items.map((item, i) => (
              <li
                key={i}
                className="border-b border-[var(--border-color)] py-6 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:content-start lg:border-b-0 lg:border-l lg:px-8 lg:py-1 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
              >
                <h4 className="font-[family-name:var(--font-clash)] text-xl font-semibold tracking-tight">
                  {item.title}
                </h4>
                <p
                  className={`mt-2 leading-relaxed text-[var(--muted)] ${prose}`}
                >
                  {item.body}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-6 lg:mt-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:border-t lg:border-[var(--border-color)] lg:pt-8">
            <p className="max-w-2xl text-lg leading-relaxed text-[var(--foreground)]">
              {offer.ctaNote}
            </p>
            <button
              type="button"
              onClick={handleMail}
              className={`group/cta inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-full bg-[var(--accent)] px-8 py-4 text-sm font-semibold tracking-widest uppercase text-[var(--background)] transition-all hover:bg-[var(--accent-light)] hover:shadow-[0_0_40px_rgba(59,159,216,0.3)] md:w-auto md:self-start lg:self-auto ${FOCUS_RING}`}
            >
              {offer.ctaButton}
              <ArrowRight className="transition-transform duration-300 group-hover/cta:translate-x-1" />
            </button>
          </div>

          {/* Filled after the button was used; announced to screen readers. */}
          <p
            aria-live="polite"
            className={
              mailUsed
                ? "mt-5 text-sm text-[var(--muted)] lg:text-right"
                : "sr-only"
            }
          >
            {mailUsed && (
              <>
                {offer.mailFallback}{" "}
                <a
                  href={mailtoHref(offer.mailSubject, mailBody)}
                  className={`rounded-sm text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-4 select-all hover:text-[var(--accent-light)] ${FOCUS_RING}`}
                >
                  {mailAddress()}
                </a>
              </>
            )}
          </p>
        </div>

        {/* C — the person: daily practice, tools, learning curve, conviction */}
        <div className="mt-16 md:mt-20">
          <div data-ai-reveal>
            <p className={BLOCK_LABEL}>{practice.label}</p>
            <h3 className="mt-3 font-[family-name:var(--font-clash)] text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {practice.heading}
            </h3>

            {/* One grid for both lists, so the label column has one width.
                Every row is a group with its own hairline and takes its two
                columns from that grid. Without subgrid support a row simply
                stacks, label above text, as it does on phones. */}
            <div className="mt-8 grid lg:grid-cols-[max-content_1fr]">
              <dl className="grid lg:col-span-2 lg:grid-cols-subgrid">
                {practice.uses.map((use, i) => (
                  <div key={i} className={`py-5 ${ROW}`}>
                    <dt className={`lg:pr-12 lg:leading-7 ${ROW_LABEL}`}>
                      {use.title}
                    </dt>
                    <dd
                      className={`max-w-3xl leading-relaxed text-[var(--muted)] md:text-lg md:leading-7 ${prose}`}
                    >
                      {use.body}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 pb-4 lg:col-span-2">
                <span className={ROW_LABEL}>{practice.toolsLabel}</span>
                <span className="text-sm text-[var(--muted)]">
                  {practice.toolsCaption}
                </span>
              </p>

              <dl className="grid lg:col-span-2 lg:grid-cols-subgrid">
                {practice.tools.map((row, i) => (
                  <div key={i} className={`py-4 ${ROW}`}>
                    <dt className="font-mono text-xs tracking-[0.15em] uppercase text-[var(--muted)] lg:pr-12 lg:leading-6">
                      {row.label}
                    </dt>
                    <dd className="text-[var(--foreground)]">
                      <ul role="list" className="flex flex-wrap gap-x-2 gap-y-1">
                        {row.tools.map((tool, j) => (
                          <li key={j}>
                            {tool}
                            {j < row.tools.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="ml-2 text-[var(--accent)]"
                              >
                                ·
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div data-ai-reveal className="mt-12">
            <p className="font-medium text-[var(--foreground)]">
              {practice.lineageLabel}
            </p>
            <ol
              role="list"
              aria-label={practice.lineageAria}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-3 font-mono text-sm text-[var(--muted)]"
            >
              {practice.lineage.map((step, i) => {
                const isLast = i === practice.lineage.length - 1;
                return (
                  <li key={i} className="flex items-center gap-3">
                    <span
                      className={
                        isLast
                          ? "rounded-full border border-[var(--accent)] bg-[var(--accent)]/10 px-3 py-1 text-[var(--accent)]"
                          : undefined
                      }
                    >
                      {step}
                    </span>
                    {!isLast && <ArrowRight className="opacity-50" />}
                  </li>
                );
              })}
            </ol>
          </div>

          <p
            data-ai-reveal
            className={`mt-12 max-w-4xl text-xl leading-relaxed font-light text-pretty text-[var(--foreground)] sm:text-2xl ${prose}`}
          >
            {practice.closing}
          </p>
        </div>
      </div>
    </section>
  );
}
