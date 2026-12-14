import { ArrowUpRight, Download } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  APK_DOWNLOAD_URL,
  APK_FILE_SIZE,
  APK_FILENAME,
  APK_VERSION,
} from "../constants";
import { ThemeToggle } from "./ThemeToggle";

const navigation = [
  { label: "Fitur", href: "#fitur" },
  { label: "Cara kerja", href: "#alur" },
  { label: "FAQ", href: "#faq" },
  { label: "Tim", href: "#tim" },
];

export function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLElement>(null);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [navTarget, setNavTarget] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [measureTick, setMeasureTick] = useState(0);
  const currentSection = navTarget ?? active;

  // Let the active pill follow the section crossing the middle of the viewport.
  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => Boolean(section));
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) {
          current = `#${section.id}`;
        }
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Keep the clicked section targeted while the page smooth-scrolls to it, so
  // the pill cannot snap back to the section that is still leaving the view.
  useEffect(() => {
    if (!navTarget) return;
    if (active === navTarget) {
      setNavTarget(null);
      return;
    }
    const settle = window.setTimeout(() => setNavTarget(null), 1500);
    return () => window.clearTimeout(settle);
  }, [active, navTarget]);

  useLayoutEffect(() => {
    // A clicked destination wins over hover until the scroll settles there.
    const target = links.current[navTarget ?? hovered ?? active ?? ""];
    const element = pill.current;
    if (!element) return;
    if (!target) {
      element.style.opacity = "0";
      return;
    }
    element.style.opacity = "1";
    element.style.width = `${target.offsetWidth}px`;
    element.style.transform = `translateX(${target.offsetLeft}px)`;
  }, [active, hovered, measureTick, navTarget]);

  // Re-measure when the font loads or the dock changes size.
  useEffect(() => {
    let alive = true;
    const remeasure = () => {
      if (alive) setMeasureTick((tick) => tick + 1);
    };
    const observer = new ResizeObserver(remeasure);
    if (nav.current) observer.observe(nav.current);
    window.addEventListener("resize", remeasure);
    document.fonts?.ready.then(remeasure);
    return () => {
      alive = false;
      observer.disconnect();
      window.removeEventListener("resize", remeasure);
    };
  }, []);

  // Comet progress: follows the scroll position and glows while moving.
  useEffect(() => {
    let frame = 0;
    let idle = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      const bar = progress.current;
      if (bar) {
        bar.style.setProperty("--p", value.toFixed(4));
        bar.style.setProperty("--on", value > 0.004 ? "1" : "0");
      }
      header.current?.toggleAttribute("data-scrolled", window.scrollY > 16);
    };
    const schedule = () => {
      const root = header.current;
      if (root) {
        root.setAttribute("data-scrolling", "");
        window.clearTimeout(idle);
        idle = window.setTimeout(
          () => root.removeAttribute("data-scrolling"),
          900,
        );
      }
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
      header.current?.removeAttribute("data-scrolling");
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Close the mobile sheet on desktop, Escape, or a tap outside.
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = matchMedia("(min-width: 768px)");
    const close = () => setMenuOpen(false);
    const onMedia = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onPointer = (event: PointerEvent) => {
      if (!shell.current?.contains(event.target as Node)) close();
    };
    desktop.addEventListener("change", onMedia);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      desktop.removeEventListener("change", onMedia);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  // Lock the page behind the mobile sheet without a scrollbar jump.
  useEffect(() => {
    if (!menuOpen) return;
    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, [menuOpen]);

  return (
    <header
      ref={header}
      className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <div ref={shell} className="relative mx-auto w-full max-w-7xl">
        <div
          className="site-dock"
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty(
              "--glow-x",
              `${event.clientX - box.left}px`,
            );
            event.currentTarget.style.setProperty(
              "--glow-y",
              `${event.clientY - box.top}px`,
            );
          }}
        >
          <a
            href="#beranda"
            aria-label="Wallet Wise, kembali ke beranda"
            className="site-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="site-brand-mark">
              <img src={`${import.meta.env.BASE_URL}icon.png`} alt="" />
            </span>
            Wallet Wise
          </a>

          <nav
            ref={nav}
            aria-label="Navigasi utama"
            className="site-dock-links hidden md:flex"
          >
            <span ref={pill} aria-hidden="true" className="site-dock-pill" />
            {navigation.map((item) => (
              <a
                key={item.href}
                ref={(node) => {
                  links.current[item.href] = node;
                }}
                href={item.href}
                aria-current={currentSection === item.href ? "location" : undefined}
                onClick={() => setNavTarget(item.href)}
                onPointerEnter={() => setHovered(item.href)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(item.href)}
                onBlur={() => setHovered(null)}
                className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-dock-actions">
            <span className="site-version hidden lg:inline-flex">
              v{APK_VERSION}
            </span>
            <ThemeToggle />
            <a
              href={APK_DOWNLOAD_URL}
              download={APK_FILENAME}
              className="site-cta hidden md:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Unduh APK
              <Download aria-hidden="true" className="site-cta-icon" />
            </a>
            <button
              type="button"
              className="site-burger grid md:hidden"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>

          <span aria-hidden="true" className="site-dock-progress">
            <i ref={progress} />
          </span>
        </div>

        {menuOpen && (
          <>
            <div
              aria-hidden="true"
              className="site-menu-backdrop md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <div id="site-menu" className="site-menu md:hidden">
              <nav aria-label="Navigasi seluler">
                {navigation.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={active === item.href ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                    style={{ animationDelay: `${70 + index * 55}ms` }}
                    className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {item.label}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </nav>
              <div className="site-menu-foot">
                <span className="site-version">
                  v{APK_VERSION} · APK {APK_FILE_SIZE}
                </span>
                <a
                  href={APK_DOWNLOAD_URL}
                  download={APK_FILENAME}
                  className="site-cta inline-flex justify-center"
                  onClick={() => setMenuOpen(false)}
                >
                  Unduh APK
                  <Download aria-hidden="true" className="site-cta-icon" />
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
