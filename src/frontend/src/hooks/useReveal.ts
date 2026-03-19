import { useEffect, useRef } from "react";

export function useReveal() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1 },
    );

    const revealEls = el.querySelectorAll(".reveal");
    for (const r of revealEls) {
      observer.observe(r);
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}
