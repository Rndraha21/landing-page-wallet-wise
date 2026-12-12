import { useLayoutEffect, useRef } from "react";
import "./page-trail.css";

export function PageTrail() {
  const svg = useRef<SVGSVGElement>(null);
  const route = useRef<SVGPathElement>(null);
  const tip = useRef<SVGCircleElement>(null);

  useLayoutEffect(() => {
    const canvas = svg.current!;
    const path = route.current!;
    const head = tip.current!;
    const main = canvas.parentElement!;
    const sections = Array.from(main.querySelectorAll(":scope > section"));
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let length = 0;
    let frame = 0;

    function paint() {
      frame = 0;
      if (!length || preference.matches) return;
      const bounds = main.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = Math.max(
        0,
        Math.min(
          1,
          (viewport * 0.7 - bounds.top) / Math.max(1, bounds.height - 21),
        ),
      );
      const point = path.getPointAtLength(length * progress);
      canvas.style.setProperty("--draw", String(progress));
      head.setAttribute("cx", String(point.x));
      head.setAttribute("cy", String(point.y));
      head.setAttribute(
        "opacity",
        String(Math.min(1, progress * 40, (1 - progress) * 40)),
      );
    }

    function schedule() {
      if (!frame && !preference.matches) frame = requestAnimationFrame(paint);
    }

    function layout() {
      const bounds = main.getBoundingClientRect();
      const { width, height } = bounds;
      if (!width || !height) return;
      const compact = width < 640;
      const x = width - (compact ? 9 : Math.max(14, (width - 1280) / 2 + 14));
      const spread = compact ? 6 : 11;
      const run = Math.min(width * 0.2, 185);
      const bends = sections.slice(1).map((section) => {
        // Turn at the section boundaries, away from headings, cards and controls.
        const y = section.getBoundingClientRect().top - bounds.top;
        return `V${y - 68} C${x} ${y - 33} ${x - spread} ${y - 39} ${x - spread} ${y - 18}
          Q${x - spread} ${y - 8} ${x} ${y} L${x + spread * 0.65} ${y + 10} ${x} ${y + 20}
          C${x - spread} ${y + 35} ${x} ${y + 42} ${x} ${y + 68}`;
      });
      path.setAttribute(
        "d",
        [
          `M${x - run} 19 H${x - 37} Q${x} 19 ${x} 72`,
          ...bends,
          `V${height - 65} Q${x} ${height - 23} ${x - 38} ${height - 23}
         H${x - run * 0.56} l-12 -9 -11 15 -10 -6 H${x - run - 25}`,
        ].join(" "),
      );
      canvas.setAttribute("viewBox", `0 0 ${width} ${height}`);
      length = path.getTotalLength();
      schedule();
    }

    function motionChanged() {
      if (preference.matches) {
        canvas.style.removeProperty("--draw");
        head.setAttribute("opacity", "0");
      } else {
        schedule();
      }
    }

    const resize = new ResizeObserver(layout);
    resize.observe(main);
    sections.forEach((section) => resize.observe(section));
    window.addEventListener("scroll", schedule, { passive: true });
    preference.addEventListener("change", motionChanged);
    layout();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      preference.removeEventListener("change", motionChanged);
    };
  }, []);

  return (
    <svg ref={svg} className="page-trail" fill="none" aria-hidden="true">
      <defs>
        <path id="page-trail-route" ref={route} pathLength="1" />
        <linearGradient id="page-trail-gradient" x2="0" y2="1">
          <stop stopColor="#89f8d2" />
          <stop offset=".26" stopColor="#008d77" />
          <stop offset=".50" stopColor="#40c3ad" />
          <stop offset=".65" stopColor="#8af3c7" />
          <stop offset=".84" stopColor="#1b8774" />
          <stop offset="1" stopColor="#357b89" />
        </linearGradient>
      </defs>
      <use href="#page-trail-route" className="page-trail-guide" />
      <use href="#page-trail-route" className="page-trail-glow draw-path" />
      <use href="#page-trail-route" className="page-trail-line draw-path" />
      <circle ref={tip} r="4" opacity="0" className="page-trail-tip" />
    </svg>
  );
}
