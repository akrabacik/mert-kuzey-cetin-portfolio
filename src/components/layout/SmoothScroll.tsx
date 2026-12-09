/**
 * In-page anchor scrolling. The page itself uses the browser's native scroll
 * (no smooth-scroll library), so wheel / trackpad scrolling stays instant.
 */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - 24;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  history.replaceState(null, "", `#${id}`);
  return true;
}
