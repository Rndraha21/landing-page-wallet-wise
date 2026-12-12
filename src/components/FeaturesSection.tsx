import {
  ArrowLeftRight,
  Bell,
  CalendarClock,
  Palette,
  PieChart,
  WalletCards,
} from "lucide-react";
import "./feature-cards.css";

const features = [
  {
    title: "Catat transaksi",
    description:
      "Catat pemasukan dan pengeluaran dengan kategori kustom, lalu cari dan saring riwayatnya.",
    icon: ArrowLeftRight,
    trace: "M12 26H101L90 15 M101 26L90 37 M84 51H15L25 41 M15 51L25 61",
  },
  {
    title: "Pantau dompet & arus uang",
    description:
      "Cek saldo dan transaksi per dompet, pilih periode, lalu ekspor laporan PDF.",
    icon: WalletCards,
    trace: "M12 59L34 41L53 47L77 23L94 27L109 12 M97 12H109V24",
  },
  {
    title: "Kelola utang",
    description: "Pantau sisa kewajiban dan jadwal pembayarannya.",
    icon: CalendarClock,
    trace:
      "M24 14V27 M95 14V27 M105 37H14 M105 62H14V23H105V62 M45 49L54 56L70 44",
  },
  {
    title: "Atur budget bulanan",
    description:
      "Tetapkan batas pengeluaran total dan per kategori, lalu pantau pemakaiannya tiap bulan.",
    icon: PieChart,
    trace:
      "M57 12A26 26 0 1 1 32 39 M68 10V31H90A22 22 0 0 0 68 10 M33 38L57 38V13",
  },
  {
    title: "Pengingat harian",
    description:
      "Atur waktu notifikasi agar kamu ingat mencatat transaksi setiap hari.",
    icon: Bell,
    trace:
      "M55 66Q60 71 65 66 M40 54H80Q73 49 73 39V31A13 13 0 0 0 47 31V39Q47 49 40 54Z M37 20Q30 26 28 37 M83 20Q90 26 92 37",
  },
  {
    title: "Pilih tema",
    description: "Pilih tema terang, gelap, atau ikuti pengaturan sistem.",
    icon: Palette,
    trace: "M76 55A23 23 0 0 1 60 15A25 25 0 1 0 76 55Z M85 14V34 M75 24H95",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="fitur"
      aria-labelledby="features-title"
      className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-hover">
          FITUR WALLET WISE
        </p>
        <h2
          id="features-title"
          className="mt-3 text-3xl font-extrabold tracking-tight text-neutral-dark sm:text-4xl"
        >
          Cari tahu uangmu pergi ke mana.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-neutral-dark/75 sm:text-base">
          Dari jajan harian sampai tagihan dan utang, catat semuanya dan pantau
          dalam satu tempat.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
        {features.map(({ title, description, icon: Icon, trace }) => (
          <article
            key={title}
            className="feature-card rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5"
          >
            <div className="feature-card-art" data-draw>
              <div className="feature-icon flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-hover">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 120 76"
                fill="none"
                className="feature-drawing"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M10 16H110M10 38H110M10 60H110"
                  stroke="currentColor"
                  strokeDasharray="2 5"
                  opacity=".28"
                />
                <path
                  d={trace}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  opacity=".15"
                />
                <path
                  d={trace}
                  pathLength="1"
                  className="draw-path"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
            <h3 className="mt-4 text-base font-bold text-neutral-dark">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-muted">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
