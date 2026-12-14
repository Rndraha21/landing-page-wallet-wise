import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "../theme";
import { useTheme } from "../useTheme";

export function ThemeToggle() {
  const isDark = useTheme() === "dark";
  const label = isDark ? "Aktifkan tema terang" : "Aktifkan tema gelap";

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      onClick={(event) => {
        const button = event.currentTarget;
        const box = button.getBoundingClientRect();
        const keyboard = event.detail === 0;
        toggleTheme({
          x: keyboard ? box.left + box.width / 2 : event.clientX,
          y: keyboard ? box.top + box.height / 2 : event.clientY,
        });
      }}
      className="theme-toggle relative grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full border border-border bg-surface-soft text-neutral-dark transition-colors hover:border-primary/70 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-9 sm:w-9"
    >
      <Sun aria-hidden="true" className="theme-toggle-sun h-[18px] w-[18px]" />
      <Moon aria-hidden="true" className="theme-toggle-moon h-[18px] w-[18px]" />
    </button>
  );
}
