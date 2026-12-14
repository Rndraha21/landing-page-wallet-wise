import { ThemeToggle } from "./ThemeToggle";

const navigation = [
  { label: "Fitur", href: "#fitur" },
  { label: "Cara kerja", href: "#alur" },
  { label: "FAQ", href: "#faq" },
  { label: "Tim", href: "#tim" },
];

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-50 w-full border-b border-border">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-8">
        <a
          href="#beranda"
          className="flex items-center gap-1.5 shrink-0 text-xs font-extrabold tracking-tight text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-lg"
        >
          <img src="icon.png" alt="icon" className="h-6 w-6" />
          Wallet Wise
        </a>
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
          <nav
            aria-label="Navigasi utama"
            className="flex items-center gap-1.5 sm:gap-6"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[11px] font-semibold text-neutral-muted transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
