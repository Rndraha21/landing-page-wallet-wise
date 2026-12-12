import { Plus, LayoutDashboard, WalletCards } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Mulai dari Beranda",
    description:
      "Lihat Total Saldo, pemasukan dan pengeluaran, serta Transaksi Terakhir.",
    icon: LayoutDashboard,
  },
  {
    number: "02",
    title: "Tambah transaksi",
    description:
      "Tekan tombol + di Beranda untuk mencatat pemasukan atau pengeluaran.",
    icon: Plus,
  },
  {
    number: "03",
    title: "Pantau Budget, Dompet & Utang",
    description:
      "Tinjau batas bulanan, saldo per dompet, serta sisa kewajiban dan jatuh tempo.",
    icon: WalletCards,
  },
];

export function WorkflowSection() {
  return (
    <section
      id="alur"
      aria-labelledby="workflow-title"
      className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-hover">
          MULAI DENGAN MUDAH
        </p>
        <h2
          id="workflow-title"
          className="mt-3 text-3xl font-extrabold tracking-tight text-neutral-dark sm:text-4xl"
        >
          Mulai catat hari ini, biar nggak nebak-nebak nanti.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-neutral-dark/75 sm:text-base">
          Catat uang masuk dan keluar, cek ringkasan, lalu lihat apakah
          pengeluaranmu masih sesuai rencana.
        </p>
      </div>

      <div className="workflow-track mt-9 grid gap-4 md:grid-cols-3" data-draw>
        <svg
          className="workflow-route"
          viewBox="0 0 900 84"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M150 43 C255 -37 333 104 450 43 S650 7 750 43"
            stroke="#9bcac0"
            strokeDasharray="5 6"
            strokeWidth="2"
          />
          <path
            className="draw-path"
            pathLength="1"
            d="M150 43 C255 -37 333 104 450 43 S650 7 750 43"
            stroke="#00846f"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {[150, 450, 750].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="43"
              r="8"
              fill="#00846f"
              stroke="#dfeeea"
              strokeWidth="4"
            />
          ))}
        </svg>
        {steps.map(({ number, title, description, icon: Icon }) => (
          <article
            key={number}
            className="relative rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-widest text-primary-hover">
                {number}
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary-hover">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
            </div>
            <h3 className="mt-5 text-base font-bold text-neutral-dark">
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
