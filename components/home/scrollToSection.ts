// Scrolls the landing page to a section so that its heading lands just
// under the fixed header (HomeHeader.tsx), 26px clear of it: at 1440 that
// is exactly where Featured Projects' own top padding puts its heading, and
// About (whose heading sits higher in its section) no longer hides behind
// the nav. Smooth, or instant under reduced motion. Returns false when the
// section isn't on the page.

const GAP = 26;

export function scrollToSection(id: string, reduced: boolean) {
  const section = document.getElementById(id);
  if (!section) return false;
  const heading = section.querySelector<HTMLElement>("h1, h2, [data-home-section-title]") ?? section;
  const header = document.querySelector("[data-home-header]");
  const clear = (header ? header.getBoundingClientRect().bottom : 0) + GAP;
  const top = heading.getBoundingClientRect().top + window.scrollY - clear;
  window.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
  return true;
}
