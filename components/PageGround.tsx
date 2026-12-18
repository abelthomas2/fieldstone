"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* The dark end of the page counts as having reached the top of the screen once it starts within
   this share of the screen's height from the top. */
const NEAR_TOP = 0.12;

/* How close, in pixels, the bottom of the screen must be to the end of the page to count as the end. */
const AT_END = 2;

/**
 * Keeps the colour behind the page in step with what is on screen.
 *
 * A phone's browser uses the page's own background colour outside the page: behind its status
 * bar and toolbar, and in the space that shows when a page is pulled past its top or its bottom.
 * No single colour suits both ends of these pages, because the header is white and the footer is dark.
 *
 * So the colour starts as the header's white (globals.css). This switches it to the footer's
 * colour once the dark block that ends a page has reached the top of the screen, and back again
 * on the way up. That block is the footer and, where it sits directly above the footer, the
 * closing section. Both are marked data-dark-end. On a phone the footer alone is taller than the
 * screen, so by the end of any page the colour behind it is the footer's.
 *
 * At the very end of a page it also shows a strip of the footer's colour along the bottom edge
 * of the screen. The strip lies over the footer's own bottom padding, so it can't be seen. It is
 * there because Safari takes the colour for its bottom bar from an element fixed to that edge
 * when it finds one, and a change to the page's background alone doesn't always reach the bar.
 *
 * The colour only ever changes in answer to scrolling. A page that opens already scrolled to its
 * end starts white like any other, because a browser that reads the colour once, as the page
 * opens, must read white. Without JavaScript it stays white throughout: right at the top of every
 * page, and at the end the only cost is white beyond the footer.
 */
export function PageGround() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const footer = document.querySelector<HTMLElement>("footer[data-dark-end]");
    if (!footer) return;
    const above = [...document.querySelectorAll<HTMLElement>("[data-dark-end]")].filter((block) => block !== footer).reverse();

    let frame = 0;

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const { top: footerTop, bottom } = footer.getBoundingClientRect();

      // Where the dark block starts: the footer's top, moved up over any dark section that touches it.
      let top = footerTop;
      for (const block of above) {
        const box = block.getBoundingClientRect();
        if (Math.abs(box.bottom - top) < 2) top = box.top;
      }

      const dark = bottom > 0 && top <= height * NEAR_TOP;
      if (!dark) delete root.dataset.ground;
      else root.dataset.ground = bottom <= height + AT_END ? "footer-end" : "footer";
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      delete root.dataset.ground;
    };
  }, [pathname]);

  return <div className="ground-edge" aria-hidden="true" />;
}
