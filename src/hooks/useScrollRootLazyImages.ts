import { useEffect } from "react";

/**
 * Makes `loading="lazy"` images load reliably inside the site's scroll root.
 *
 * The site scrolls inside a fixed `.laya-scroll-root` element, not the
 * document. Browsers decide when to fetch a native lazy image from the
 * viewport and document scrolling, and Safari (iOS and macOS) in particular
 * often never fetches lazy images that sit in a nested scroll container: they
 * stay blank until the page is reloaded from cache.
 *
 * This hook watches every lazy image in the scroll root with an
 * IntersectionObserver whose root IS the scroll root, and switches the image
 * to eager loading shortly before it scrolls into view. Images still load on
 * demand, but no longer depend on the browser's own lazy-load heuristics.
 */

const NEAR = "1000px 0px 1000px 0px";
/** After this long, fetch whatever is still pending, as a last resort. */
const SAFETY_MS = 5000;

function loadNow(img: HTMLImageElement) {
  if (img.loading !== "eager") img.loading = "eager";
  // Some engines do not start a fetch on the attribute change alone:
  // re-assigning the same URL runs "update the image data" again.
  if (!img.complete && img.currentSrc === "" && img.getAttribute("src")) {
    const src = img.getAttribute("src") as string;
    img.setAttribute("src", src);
  }
}

export function useScrollRootLazyImages(rootId: string, routeKey: string) {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;

    const pending = () =>
      Array.from(root.querySelectorAll<HTMLImageElement>('img[loading="lazy"]'));

    if (typeof IntersectionObserver === "undefined") {
      pending().forEach(loadNow);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadNow(entry.target as HTMLImageElement);
            io.unobserve(entry.target);
          }
        });
      },
      { root, rootMargin: NEAR },
    );

    const watched = new WeakSet<HTMLImageElement>();
    const watch = () => {
      pending().forEach((img) => {
        if (watched.has(img)) return;
        watched.add(img);
        io.observe(img);
      });
    };

    watch();
    const mo = new MutationObserver(watch);
    mo.observe(root, { childList: true, subtree: true });

    const safety = window.setTimeout(() => pending().forEach(loadNow), SAFETY_MS);

    return () => {
      window.clearTimeout(safety);
      mo.disconnect();
      io.disconnect();
    };
  }, [rootId, routeKey]);
}
