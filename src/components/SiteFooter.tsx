import { ArrowDownToLine } from "lucide-react";
import {
  APK_DOWNLOAD_URL,
  APK_FILE_SIZE,
  APK_FILENAME,
  APK_VERSION,
} from "../constants";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="download"
      aria-labelledby="footer-title"
      className="bg-neutral-dark px-5 py-10 text-white sm:px-8 sm:py-12"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-start">
        <div className="max-w-xl">
          <a
            href="#beranda"
            className="text-lg font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Wallet Wise
          </a>
          <p className="mt-2 text-sm font-semibold text-white/80">
            Track Smart, Spend Wise.
          </p>
          <h2 id="footer-title" className="mt-4 text-base font-bold">
            Unduh Wallet Wise
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Unduh aplikasi Android Wallet Wise versi {APK_VERSION} (
            {APK_FILE_SIZE}).
          </p>
          <a
            href={APK_DOWNLOAD_URL}
            download={APK_FILENAME}
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-secondary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
            Unduh APK Android
          </a>
          <p className="mt-3 text-xs text-white/70">
            Jika diminta, izinkan pemasangan aplikasi untuk browser yang kamu
            gunakan.
          </p>
        </div>

        <nav
          aria-label="Navigasi cepat"
          className="flex flex-wrap gap-x-5 gap-y-3"
        >
          {[
            ["Beranda", "#beranda"],
            ["Fitur", "#fitur"],
            ["Cara kerja", "#alur"],
            ["FAQ", "#faq"],
            ["Tim & kontak", "#tim"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-semibold text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <p className="border-t border-white/20 pt-5 text-xs text-white/70 md:col-span-2">
          © {currentYear} Wallet Wise
        </p>
      </div>
    </footer>
  );
}
