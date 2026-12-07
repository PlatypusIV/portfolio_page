import { useEffect } from "react";

// Scroll reveal: elements with the global class "rv" fade in once they
// scroll into view. Styles live in index.css under .js .rv / .js .rv.on.
export default function useReveal(): void {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js");
    const revealer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("on");
            revealer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll<HTMLElement>(".rv").forEach((el, i) => {
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      revealer.observe(el);
    });
    return () => revealer.disconnect();
  }, []);
}
