import { ArrowDownToLine, ArrowRight } from "lucide-react";
import {
  APK_DOWNLOAD_URL,
  APK_FILE_SIZE,
  APK_FILENAME,
  APK_VERSION,
} from "../constants";
import { DebtPhoneScreen, HomePhoneScreen, PhoneFrame } from "./PhoneMockup";

export function HeroSection() {
  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="bg-neutral-dark px-5 pb-8 pt-8 sm:px-8 sm:pt-12 lg:py-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-4">
        <div className="max-w-2xl py-3 lg:py-8">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-white">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-primary"
            />
            KEUANGAN PERSONAL, LEBIH TERATUR
          </p>
          <h1
            id="hero-title"
            className="text-[clamp(2.65rem,6vw,5.1rem)] font-extrabold leading-[1.03] tracking-tight text-white"
          >
            Track Smart,
            <span className="block text-primary">Spend Wise.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Uang yang tidak terlacak dan utang yang terlupa bisa bikin keuangan
            berantakan. Kelola transaksi, dompet, dan jadwal utang dalam satu
            aplikasi.
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
            <a
              href={APK_DOWNLOAD_URL}
              download={APK_FILENAME}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
              Unduh APK
            </a>
            <a
              href="#alur"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Lihat cara kerja
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 text-xs text-white/70">
            Versi {APK_VERSION} · APK {APK_FILE_SIZE}{" "}
          </p>
        </div>

        <div
          aria-label="Contoh tampilan aplikasi Wallet Wise"
          className="relative mx-auto h-[33rem] w-full max-w-[35rem] sm:h-[36rem] lg:h-[39rem]"
        >
          <PhoneFrame
            label="Contoh layar Utang Wallet Wise"
            className="absolute right-[2%] top-0 z-0 h-[27rem] w-[15rem] sm:right-[12%] sm:h-[29rem] sm:w-[15rem] lg:right-[18%] lg:h-[30rem] lg:w-[15rem]"
          >
            <DebtPhoneScreen />
          </PhoneFrame>
          <PhoneFrame
            label="Contoh layar Beranda Wallet Wise"
            className="absolute bottom-0 left-[2%] z-10 h-[29rem] w-[15.5rem] sm:left-[7%] sm:h-[32rem] sm:w-[16rem] lg:left-[4%] lg:h-[33rem] lg:w-[16.25rem]"
          >
            <HomePhoneScreen />
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}
