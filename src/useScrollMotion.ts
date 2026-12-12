import { useEffect } from "react";

export function useScrollMotion() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const drawings = Array.from(
      document.querySelectorAll<HTMLElement>("[data-draw]"),
    ).map((element) => ({
      element,
      paths: Array.from(
        element.querySelectorAll<SVGPathElement>(".draw-path"),
        (path) => ({
          path,
          length: path.getTotalLength(),
        }),
      ),
    }));
    const blocks = document.querySelectorAll<HTMLElement>(
      "main section:not(#beranda,.story) > div:first-child, main article, .story-copy, .question-list, footer > div",
    );
    let frame = 0;
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            reveal.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    function draw() {
      frame = 0;
      const viewport = window.visualViewport;
      const height = viewport?.height ?? window.innerHeight;
      const top = viewport?.offsetTop ?? 0;
      const values = drawings.map(({ element }) => {
        const box = element.getBoundingClientRect();
        const distance = height * 0.3 + box.height * 0.55;
        return Math.max(
          0,
          Math.min(1, (top + height * 0.96 - box.top) / distance),
        );
      });
      drawings.forEach(({ element, paths }, i) => {
        const progress = values[i];
        if (element.style.getPropertyValue("--draw") === String(progress))
          return;
        element.style.setProperty("--draw", String(progress));
        for (const { path, length } of paths) {
          path.style.setProperty(
            "--trace-offset",
            String(length * (1 - progress)),
          );
        }
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      reveal.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("scroll", schedule);
      blocks.forEach((el) => el.classList.remove("reveal", "in-view"));
      drawings.forEach(({ element, paths }) => {
        element.style.removeProperty("--draw");
        paths.forEach(({ path }) => {
          path.style.removeProperty("--trace-length");
          path.style.removeProperty("--trace-offset");
        });
      });
    }
    function start() {
      stop();
      if (preference.matches) return;
      drawings.forEach(({ paths }) =>
        paths.forEach(({ path, length }) => {
          path.style.setProperty("--trace-length", String(length));
        }),
      );
      blocks.forEach((el) => {
        if (el.getBoundingClientRect().top >= innerHeight) {
          el.classList.add("reveal");
          reveal.observe(el);
        }
      });
      draw();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      window.visualViewport?.addEventListener("resize", schedule);
      window.visualViewport?.addEventListener("scroll", schedule, {
        passive: true,
      });
    }
    start();
    preference.addEventListener("change", start);
    return () => {
      stop();
      preference.removeEventListener("change", start);
    };
  }, []);
}
