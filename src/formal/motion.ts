import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";

export function usePortfolioMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const page = root.current;
    if (!page) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", (context) => {
      const entrance = {
        y: 12,
        opacity: 0,
        duration: 0.45,
        ease: "power3.out",
        clearProps: "transform,opacity",
      };

      if (!location.hash && scrollY === 0) {
        gsap.from(
          page.querySelectorAll(
            ".hero-copy .eyebrow, .hero-copy h1, .positioning",
          ),
          {
            ...entrance,
            stagger: 0.06,
          },
        );
        gsap.from(page.querySelectorAll(".pillars li"), {
          ...entrance,
          y: 8,
          opacity: 0.5,
          duration: 0.35,
          delay: 0.12,
          stagger: 0.045,
        });
      }

      const observer = new IntersectionObserver(
        (entries) => {
          const visible: Element[] = [];
          for (const { target, isIntersecting } of entries) {
            if (!isIntersecting) continue;
            observer.unobserve(target);
            if (!target.contains(document.activeElement)) visible.push(target);
          }
          if (!visible.length) return;

          context.add(() =>
            gsap.from(visible, {
              ...entrance,
              y: 8,
              opacity: 0.72,
              duration: 0.34,
              stagger: { amount: 0.12 },
            }),
          );
        },
        { threshold: 0.1 },
      );

      for (const element of page.querySelectorAll(
        ".section > h2, .project > h3, .bento > article, footer > h2",
      )) {
        if (element.getBoundingClientRect().top >= innerHeight)
          observer.observe(element);
      }

      return () => observer.disconnect();
    });
    return () => motion.revert();
  }, [root]);
}
