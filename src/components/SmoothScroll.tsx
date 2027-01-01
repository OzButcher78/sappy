"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Events that mean the visitor has taken over scrolling. "click" covers
// assistive technology, which can activate a control without a key or
// pointer event.
const TAKEOVER_EVENTS = [
  "wheel",
  "touchstart",
  "keydown",
  "pointerdown",
  "click",
];

// Module level on purpose: the homepage, and this component with it, is
// unmounted while the visitor looks at another page and mounted again on
// "back". Once they have taken over, the page is never moved for them again.
let visitorTookOver = false;

// A reload or a back/forward load. The browser may then restore the previous
// scroll position itself.
function isRestoredLoad(): boolean {
  const [entry] = performance.getEntriesByType(
    "navigation"
  ) as PerformanceNavigationTiming[];
  return entry?.type === "reload" || entry?.type === "back_forward";
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const stopLoopRef = useRef<(() => void) | null>(null);

  // Stop the frame loop the moment this page is taken down. A layout-effect
  // cleanup runs while React swaps the pages, before Next resets the scroll
  // position for the next one. The cleanup of the effect below runs a frame
  // later, and in that frame a wheel animation that is still running (up to
  // 1.2 s after the last tick) would scroll the new page to its bottom.
  useLayoutEffect(() => {
    return () => stopLoopRef.current?.();
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // lenis.destroy() does not stop a running animation, so the loop has to
    // be cancelled: see the layout effect above.
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    const stopLoop = () => cancelAnimationFrame(rafId);

    rafId = requestAnimationFrame(raf);
    stopLoopRef.current = stopLoop;

    // The sections render on the client one after another, and a language
    // switch changes their height. Both move everything below, so the scroll
    // positions ScrollTrigger measured earlier go stale and reveals further
    // down would fire late or not at all. Re-measure when the page height
    // changes.
    //
    // For the same reason a load of /#section finds no target and stays at the
    // top. Until the visitor takes over, keep the page aligned with the hash
    // target while the sections arrive.
    const restoredLoad = isRestoredLoad();
    let alignedHere = false;
    const onTakeover = () => {
      visitorTookOver = true;
    };
    TAKEOVER_EVENTS.forEach((name) =>
      window.addEventListener(name, onTakeover, { passive: true })
    );

    const alignToHash = () => {
      if (visitorTookOver || window.location.hash.length < 2) return;
      // If the browser restored a position after a reload, leave it alone.
      // Step in only while the page is still at the top.
      if (restoredLoad && !alignedHere && window.scrollY > 1) return;
      let id: string;
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      alignedHere = true;
      if (Math.abs(target.getBoundingClientRect().top) > 2) {
        // Lenis measures the page on a slower timer of its own. Without this
        // it would clamp the jump to the height the page had before the
        // sections arrived.
        lenis.resize();
        lenis.scrollTo(target, { immediate: true, force: true });
      }
    };

    let settleTimer: number | undefined;
    const heightObserver = new ResizeObserver(() => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        alignToHash();
        ScrollTrigger.refresh(true);
      }, 200);
    });
    heightObserver.observe(document.body);

    // When the visitor leaves for another page of this site, take the hash
    // off this history entry first. With a hash the browser returns to the
    // hash target on "back"; without one it restores the position the
    // visitor was at.
    const onLinkClick = (event: MouseEvent) => {
      if (window.location.hash.length < 2) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
        "a[href]"
      );
      if (!link || link.target === "_blank" || link.hasAttribute("download")) {
        return;
      }
      if (
        link.origin !== window.location.origin ||
        link.pathname === window.location.pathname
      ) {
        return;
      }
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    };
    document.addEventListener("click", onLinkClick, true);

    return () => {
      document.removeEventListener("click", onLinkClick, true);
      heightObserver.disconnect();
      window.clearTimeout(settleTimer);
      TAKEOVER_EVENTS.forEach((name) =>
        window.removeEventListener(name, onTakeover)
      );
      stopLoop();
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
