"use client";

import { useEffect } from "react";

// Fades sections in on scroll
const TARGETS =
  "section h2, section > .wrap > p, .project > *, .more-title, .card, .job, .skills > div, .contact-box";

export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const vh = window.innerHeight;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) return; // already on screen
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(TARGETS)) : [];
      el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 4) * 70}ms`);
      el.classList.add("reveal");
      io.observe(el);
    });
    document.documentElement.classList.add("reveal-on");
    return () => io.disconnect();
  }, []);
  return null;
}
