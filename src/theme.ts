export type Theme = "light" | "dark";

const STORAGE_KEY = "walletwise-landing-theme";
const THEME_COLORS: Record<Theme, string> = {
  light: "#dfeeea",
  dark: "#06110f",
};
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const listeners = new Set<() => void>();

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
  listeners.forEach((listener) => listener());
}

function rememberTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private mode / storage blocked: the theme still applies for this visit.
  }
}

/**
 * Dipanggil sekali sebelum React dirender. Skrip kecil di index.html sudah
 * memasang tema sebelum paint pertama; ini menyinkronkan meta dan reaksi
 * terhadap perubahan tema sistem.
 */
export function initTheme() {
  applyTheme(getTheme());

  const followSystem = () => {
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // Ignore storage errors and follow the system preference.
    }
    applyTheme(systemTheme.matches ? "dark" : "light");
  };

  systemTheme.addEventListener("change", followSystem);
  return () => systemTheme.removeEventListener("change", followSystem);
}

export function toggleTheme(origin?: { x: number; y: number }) {
  setTheme(getTheme() === "dark" ? "light" : "dark", origin);
}

export function setTheme(
  next: Theme,
  origin?: { x: number; y: number },
): void {
  if (next === getTheme()) return;

  const commit = () => {
    rememberTheme(next);
    applyTheme(next);
  };

  if (!document.startViewTransition || reducedMotion.matches) {
    commit();
    return;
  }

  const x = origin?.x ?? window.innerWidth - 48;
  const y = origin?.y ?? 48;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const transition = document.startViewTransition(commit);

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 720,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        } as KeyframeAnimationOptions & { pseudoElement: string },
      );
    })
    .catch(() => {
      // Snapshot skipped (hidden tab, interrupted transition): theme is applied.
    });
}
