import { Smartphone } from "lucide-react";
import { useState } from "react";
import {
  APK_DOWNLOAD_URL,
  APK_FILE_SIZE,
  APK_FILENAME,
  APK_VERSION,
} from "../constants";
import { DownloadBadge } from "./DownloadBadge";
import { InteractivePhone } from "./InteractivePhone";

export function HeroSection() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="hero-surface relative px-5 pb-8 pt-28 sm:px-8 sm:pt-32 sm:pb-10 lg:pb-12"
    >
      <div aria-hidden="true" className="hero-parallax pointer-events-none absolute inset-0 overflow-clip">
        <span
          className="parallax-layer hero-orb hero-orb-a"
          data-parallax="0.18"
          data-parallax-clamp="150"
        />
        <span
          className="parallax-layer hero-orb hero-orb-b"
          data-parallax="0.28"
          data-parallax-clamp="190"
        />
        <span
          className="parallax-layer hero-ring hero-ring-a"
          data-parallax="-0.12"
          data-parallax-clamp="110"
        />
        <span
          className="parallax-layer hero-ring hero-ring-b"
          data-parallax="0.2"
          data-parallax-clamp="140"
        />
        <span
          className="parallax-layer hero-grid"
          data-parallax="0.06"
          data-parallax-clamp="60"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 min-[850px]:grid-cols-[1.04fr_0.96fr] lg:gap-4">
        <div
          className="parallax-layer max-w-2xl py-3 lg:py-8"
          data-parallax="-0.06"
          data-parallax-clamp="48"
        >
          <h1
            id="hero-title"
            className="text-[clamp(2.65rem,6vw,5.1rem)] font-extrabold leading-[1.03] tracking-tight text-white"
          >
            Uang baru masuk,
            <span className="block text-[#54d5b4]">kok tahu-tahu habis?</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Wallet Wise hadir dengan semangat “track smart, spend wise” untuk
            bantu mahasiswa dan siapa pun yang sering bingung uangnya ke mana.
            Catat pengeluaran, atur budget, dan pantau saldo biar kamu tahu
            kondisi uangmu tanpa perlu menebak-nebak.
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
            <a
              href={APK_DOWNLOAD_URL}
              download={APK_FILENAME}
              className="apk-download inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <DownloadBadge />
              Unduh APK
            </a>
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Smartphone aria-hidden="true" className="h-4 w-4" />
              Coba demo
            </button>
          </div>
          <p className="mt-4 text-xs text-white/70">
            Versi {APK_VERSION} · APK {APK_FILE_SIZE}{" "}
          </p>
        </div>

        <div>
          <InteractivePhone expanded={expanded} setExpanded={setExpanded} />
        </div>
      </div>
    </section>
  );
}
