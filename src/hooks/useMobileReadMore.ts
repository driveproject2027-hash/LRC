import { useEffect } from "react";

/**
 * Mobile-only "Read more" for long paragraphs and long bullet lists.
 *
 * On phones (< 768px) long body text is clamped to a few lines and long lists
 * show their first three items, each followed by a toggle button. The full
 * text always stays in the DOM, so nothing is removed for search engines or
 * screen readers, and the desktop layout is untouched: the clamp classes only
 * act inside `@media (max-width: 767px)` (see src/styles/mobile.css) and the
 * toggle buttons are hidden from 768px up.
 *
 * Targets are chosen by class name here, or by adding `data-mclamp` (text),
 * `data-mclamp-list` (list) or `data-mcollapse="Button label"` (a whole block
 * that folds away on phones) to any element.
 */

const TEXT_SELECTORS = [
  "[data-mclamp]",
  ".health-pillar__desc",
  ".health-action-row__body",
  ".health-story-card__desc",
  ".health-resource-card__desc",
  ".journey__description",
  ".prog-card__summary",
  ".prog-card__fact-value",
  ".impact-figure__desc",
  ".programme-stat-item__desc",
  ".impact-story-card__excerpt",
  ".about-prose",
  ".approach__desc",
  ".health-heading__intro",
  ".about-heading__intro",
  ".trust-heading__intro",
].join(",");

const LIST_SELECTORS = [
  "[data-mclamp-list]",
  ".health-action-row__bullets",
  ".journey__developments ul",
  "ul.about-points",
].join(",");

/** Whole blocks that fold away on phones; the attribute value is the button label. */
const COLLAPSE_SELECTOR = "[data-mcollapse]";

const LIST_VISIBLE = 3;
const RESCAN_EVENT = "mrm:rescan";
const MOBILE_QUERY = "(max-width: 767px)";

let uid = 0;
const nextId = () => `mrm-${++uid}`;

function makeButton(target: HTMLElement, closedLabel: string, openLabel: string) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "m-readmore";
  btn.setAttribute("aria-expanded", "false");
  if (!target.id) target.id = nextId();
  btn.setAttribute("aria-controls", target.id);
  btn.textContent = closedLabel;
  btn.addEventListener("click", () => {
    const open = target.classList.toggle("m-open");
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? openLabel : closedLabel;
    // Opening may reveal text that still needs measuring.
    window.dispatchEvent(new Event(RESCAN_EVENT));
  });
  (btn as HTMLButtonElement & { _mrmTarget?: HTMLElement })._mrmTarget = target;
  target.after(btn);
  return btn;
}

function enhanceText(el: HTMLElement) {
  if (el.dataset.mrm) return;
  // Hidden (e.g. inactive tab): measure later.
  if (el.offsetParent === null) return;
  el.classList.add("m-clamp");
  const overflows = el.scrollHeight - el.clientHeight > 6;
  if (!overflows) {
    el.classList.remove("m-clamp");
    el.dataset.mrm = "short";
    return;
  }
  el.dataset.mrm = "clamped";
  makeButton(el, "Read more", "Show less");
}

function enhanceList(el: HTMLElement) {
  if (el.dataset.mrm) return;
  const count = Array.from(el.children).filter((c) => c.tagName === "LI").length;
  if (count <= LIST_VISIBLE + 1) {
    el.dataset.mrm = "short";
    return;
  }
  el.dataset.mrm = "clamped";
  el.classList.add("m-clamp-list");
  makeButton(el, `Show all ${count}`, "Show fewer");
}

function enhanceCollapse(el: HTMLElement) {
  if (el.dataset.mrm) return;
  el.dataset.mrm = "collapsed";
  el.classList.add("m-collapse");
  makeButton(el, el.dataset.mcollapse || "Show details", "Hide details");
}

function cleanOrphans(root: HTMLElement) {
  root.querySelectorAll<HTMLButtonElement>("button.m-readmore").forEach((b) => {
    const t = (b as HTMLButtonElement & { _mrmTarget?: HTMLElement })._mrmTarget;
    if (!t || !t.isConnected || t.nextElementSibling !== b) b.remove();
  });
}

function resetText(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-mrm]").forEach((el) => {
    if (el.classList.contains("m-clamp-list") || el.classList.contains("m-collapse")) return;
    el.classList.remove("m-clamp", "m-open");
    delete el.dataset.mrm;
    const b = el.nextElementSibling;
    if (b && b.classList.contains("m-readmore")) b.remove();
  });
}

export function useMobileReadMore(rootId: string, routeKey: string) {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia(MOBILE_QUERY);

    let frame = 0;
    const scan = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        observer.disconnect();
        cleanOrphans(root);
        if (mq.matches) {
          root.querySelectorAll<HTMLElement>(TEXT_SELECTORS).forEach(enhanceText);
        }
        root.querySelectorAll<HTMLElement>(LIST_SELECTORS).forEach(enhanceList);
        root.querySelectorAll<HTMLElement>(COLLAPSE_SELECTOR).forEach(enhanceCollapse);
        observer.observe(root, { childList: true, subtree: true });
      });
    };

    const observer = new MutationObserver(scan);
    const onChange = () => {
      resetText(root);
      scan();
    };

    scan();
    // Late layout (fonts, images, lazy sections) can change line counts.
    const late = window.setTimeout(onChange, 900);
    mq.addEventListener?.("change", onChange);
    window.addEventListener(RESCAN_EVENT, scan);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(late);
      observer.disconnect();
      mq.removeEventListener?.("change", onChange);
      window.removeEventListener(RESCAN_EVENT, scan);
    };
  }, [rootId, routeKey]);
}
