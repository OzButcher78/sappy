"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import CategoryBadge from "@/components/CategoryBadge";
import { useI18n } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const { t, locale } = useI18n();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading reveal
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
          },
        }
      );

      // Horizontal rule animate
      const hr = sectionRef.current?.querySelector(".hr-animate");
      if (hr) {
        gsap.to(hr, {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: hr,
            start: "top 85%",
          },
        });
      }

      // Project cards stagger
      const cards = projectsRef.current?.querySelectorAll(".project-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: projectsRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featured = getFeaturedProjects();

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative px-6 py-20 md:px-12"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section heading */}
        <div ref={headingRef} className="mb-4 opacity-0">
          <div className="flex items-center gap-4">
            <span className="text-sm tracking-[0.3em] uppercase text-[var(--accent)]">
              {t.featuredProjects.sectionNumber}
            </span>
            <span className="text-sm tracking-[0.3em] uppercase text-[var(--muted)]">
              {t.featuredProjects.sectionLabel}
            </span>
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-clash)] text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {t.featuredProjects.heading}
          </h2>
          <p className="mt-4 max-w-lg text-lg text-[var(--muted)]">
            {t.featuredProjects.description}
          </p>
        </div>

        <div className="hr-animate line-shimmer my-12 h-px w-full bg-[var(--border-color)]" />

        {/* Projects grid */}
        <div
          ref={projectsRef}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((project) => {
            const subtitle = locale === 'de' && project.subtitleDe ? project.subtitleDe : project.subtitle;
            const tags = locale === 'de' && project.tagsDe ? project.tagsDe : project.tags;

            return (
            <Link
              key={project.slug}
              href={`/project/${project.slug}`}
              className="project-card group block overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] opacity-0"
            >
              {/* Meta strip — pills sit on the card surface, never over the image */}
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 pt-4 pb-3">
                {/* Type badge */}
                <CategoryBadge category={project.category} locale={locale} />

                {/* Status + year */}
                <div className="flex items-center gap-2">
                  {project.url ? (
                    <span className="flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--surface-elevated)] px-3 py-1 text-xs tracking-wider text-emerald-400">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {project.category === "music" ? t.projectDetail.online : "Live"}
                    </span>
                  ) : project.status === "private" ? (
                    <span className="flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--surface-elevated)] px-3 py-1 text-xs tracking-wider text-amber-300">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
                      {t.projectDetail.private}
                    </span>
                  ) : null}
                  <span className="rounded-full border border-[var(--border-color)] bg-[var(--surface-elevated)] px-3 py-1 text-xs tracking-wider text-[var(--muted)]">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="project-image object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-transparent to-transparent opacity-60" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-clash)] text-xl font-semibold tracking-tight transition-colors group-hover:text-[var(--accent)]">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {subtitle}
                </p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[var(--surface-elevated)] px-3 py-1 text-xs text-[var(--muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Arrow */}
                <div className="mt-6 hidden items-center gap-2 text-sm text-[var(--accent)] opacity-0 transition-all duration-300 group-hover:opacity-100 sm:flex">
                  <span className="tracking-wider uppercase">
                    {project.url && project.category !== "music"
                      ? t.featuredProjects.viewLive
                      : t.featuredProjects.viewProject}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </Link>
            );
          })}
        </div>

        {/* View all link */}
        <div className="mt-16 flex justify-center">
          <Link
            href="/projects"
            className="group flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <span>{t.featuredProjects.viewAllProjects}</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-x-2"
            >
              <path
                d="M4 10h12M12 6l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
