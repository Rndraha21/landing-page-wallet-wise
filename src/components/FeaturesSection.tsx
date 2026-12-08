import {
  ArrowLeftRight,
  Bell,
  CalendarClock,
  Palette,
  PieChart,
  WalletCards,
} from "lucide-react";

const features = [
  {
    title: "Catat transaksi",
    description:
      "Catat pemasukan dan pengeluaran dengan kategori kustom, lalu cari dan saring riwayatnya.",
    icon: ArrowLeftRight,
  },
  {
    title: "Pantau dompet & arus uang",
    description:
      "Cek saldo dan transaksi per dompet, pilih periode, lalu ekspor laporan PDF.",
    icon: WalletCards,
  },
  {
    title: "Kelola utang",
    description: "Pantau sisa kewajiban dan jadwal pembayarannya.",
    icon: CalendarClock,
  },
  {
    title: "Atur budget bulanan",
    description:
      "Tetapkan batas pengeluaran total dan per kategori, lalu pantau pemakaiannya tiap bulan.",
    icon: PieChart,
  },
  {
    title: "Pengingat harian",
    description:
      "Atur waktu notifikasi agar kamu ingat mencatat transaksi setiap hari.",
    icon: Bell,
  },
  {
    title: "Pilih tema",
    description: "Pilih tema terang, gelap, atau ikuti pengaturan sistem.",
    icon: Palette,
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
          Hal penting untuk mengelola uang, dalam satu tempat.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-neutral-dark/75 sm:text-base">
          Dari transaksi sehari-hari sampai jadwal utang, catat dan pantau
          dengan lebih mudah.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
        {features.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-hover">
              <Icon aria-hidden="true" className="h-5 w-5" />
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
