import {
  Banknote,
  BatteryFull,
  ChartPie,
  ChevronLeft,
  Eye,
  Home,
  Plus,
  ReceiptText,
  Signal,
  Wallet,
  Wifi,
} from "lucide-react";
import type { ReactNode } from "react";

type PhoneScreen = "home" | "debts";

function PhoneStatusBar() {
  return (
    <div className="relative z-10 flex shrink-0 items-center justify-between px-3 pb-1 pt-2.5 text-[11px] font-bold text-neutral-dark">
      <span>9:41</span>
      <span aria-hidden="true" className="flex items-center gap-1">
        <Signal className="h-3 w-3" />
        <Wifi className="h-3 w-3" />
        <BatteryFull className="h-3.5 w-3.5" />
      </span>
    </div>
  );
}

function PhoneNavigation({ active }: { active: PhoneScreen }) {
  const items = [
    { label: "Beranda", icon: Home, screen: "home" as const },
    { label: "Transaksi", icon: ReceiptText, screen: null },
    { label: "Budget", icon: ChartPie, screen: null },
    { label: "Dompet", icon: Wallet, screen: null },
    { label: "Utang", icon: Banknote, screen: "debts" as const },
  ];

  return (
    <nav
      aria-label={`Navigasi contoh ${active === "home" ? "Beranda" : "Utang"}`}
      className="grid min-h-16 shrink-0 grid-cols-5 items-end border-t-2 border-border bg-surface px-0.5 pb-1.5 pt-1"
    >
      {items.map(({ label, icon: Icon, screen }) => {
        const selected = screen === active;
        return (
          <div
            key={label}
            aria-current={selected ? "page" : undefined}
            className={`flex min-w-0 flex-col items-center justify-end gap-1 text-[11px] leading-none tracking-[-0.06em] ${
              selected ? "font-bold text-primary-hover" : "text-neutral-muted"
            }`}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center py-1 ${
                selected ? "rounded-2xl bg-primary/20" : ""
              }`}
            >
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <span className="whitespace-nowrap">{label}</span>
          </div>
        );
      })}
    </nav>
  );
}

function ExampleLabel() {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-dark/75">
      Data contoh
    </p>
  );
}

export function HomePhoneScreen() {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="phone-screen-scroll min-h-0 flex-1 space-y-2 px-3 pb-2 pt-2">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[11px] text-neutral-dark/75">
              Halo, Naya 👋
            </p>
            <h2 className="text-[11px] font-bold leading-tight text-neutral-dark">
              Kelola pengeluaranmu dengan bijak!
            </h2>
          </div>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary-hover">
            N
          </span>
        </div>
        <ExampleLabel />

        <section className="space-y-2 rounded-2xl bg-primary p-3.5 text-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-white">
              Total Saldo
            </span>
            <Eye aria-hidden="true" className="h-4 w-4 text-white/85" />
          </div>
          <p className="text-xl font-extrabold tracking-tight">Rp2.450.000</p>
          <div className="grid grid-cols-2 gap-2 border-t border-white/20 pt-2">
            <div className="min-w-0">
              <p className="text-[11px] text-white">Pemasukan</p>
              <p className="truncate text-[11px] font-bold tracking-[-0.03em]">
                +Rp3.000.000
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-white">Pengeluaran</p>
              <p className="truncate text-[11px] font-bold tracking-[-0.03em]">
                -Rp550.000
              </p>
            </div>
          </div>
        </section>

        <section aria-label="Contoh transaksi terakhir">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <h3 className="text-[13px] font-bold text-neutral-dark">
              Transaksi Terakhir
            </h3>
            <span className="shrink-0 text-[11px] font-semibold text-primary-hover">
              Lihat Semua
            </span>
          </div>
          <div className="divide-y divide-border/60 overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex items-center justify-between gap-2 px-2.5 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-hover">
                  <Banknote aria-hidden="true" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-neutral-dark">
                    Uang saku
                  </p>
                  <p className="truncate text-[11px] text-neutral-muted">
                    7 Des · Pemasukan
                  </p>
                </div>
              </div>
              <p className="shrink-0 text-[11px] font-bold text-primary-hover">
                +Rp250.000
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 px-2.5 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-bg text-neutral-dark">
                  <ReceiptText aria-hidden="true" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-neutral-dark">
                    Makan siang
                  </p>
                  <p className="truncate text-[11px] text-neutral-muted">
                    7 Des · Makanan
                  </p>
                </div>
              </div>
              <p className="shrink-0 text-[11px] font-bold text-neutral-dark">
                -Rp35.000
              </p>
            </div>
          </div>
        </section>
      </div>
      <span
        aria-hidden="true"
        className="absolute bottom-[4.75rem] right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-primary text-white shadow-md"
      >
        <Plus className="h-5 w-5" />
      </span>
      <PhoneNavigation active="home" />
    </div>
  );
}

export function DebtPhoneScreen() {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="phone-screen-scroll min-h-0 flex-1 space-y-2 px-3 pb-2 pt-1.5">
        <div className="flex items-center gap-1">
          <ChevronLeft aria-hidden="true" className="h-4 w-4 text-neutral-dark" />
          <h2 className="text-sm font-bold text-neutral-dark">Utang</h2>
        </div>
        <ExampleLabel />

        <section className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-primary p-2.5 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-white">
              Sisa Utang
            </p>
            <p className="mt-1 truncate text-[11px] font-bold tracking-[-0.03em]">
              Rp1.250.000
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-muted">
              Sudah Dibayar
            </p>
            <p className="mt-1 truncate text-[11px] font-bold tracking-[-0.03em] text-neutral-dark">
              Rp350.000
            </p>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-surface p-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-[11px] font-bold tracking-[-0.03em] text-neutral-dark">
                Grafik sisa utang
              </h3>
              <p className="text-[11px] text-neutral-muted">
                Denda yang dikonfirmasi ikut dihitung
              </p>
            </div>
            <span className="shrink-0 text-[11px] font-bold text-primary-hover">
              Rp1.250.000
            </span>
          </div>
          <svg
            viewBox="0 0 220 54"
            role="img"
            aria-label="Grafik contoh perubahan total sisa utang"
            className="mt-1.5 h-12 w-full"
          >
            <path
              d="M5 8 L70 15 L135 31 L215 45"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
            />
            <circle cx="5" cy="8" r="3" className="fill-primary" />
            <circle cx="135" cy="31" r="3" className="fill-primary" />
            <circle cx="215" cy="45" r="3" className="fill-primary" />
          </svg>
        </section>

        <section className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold text-neutral-dark">Daftar utang</h3>
            <div className="flex gap-1 rounded-lg border border-border bg-surface p-0.5 text-[11px]">
              <span className="rounded-md bg-primary px-1.5 py-1 font-semibold text-white">
                Semua
              </span>
              <span className="px-1 py-1 text-neutral-muted">Belum lunas</span>
            </div>
          </div>
          <article className="space-y-2 rounded-xl border border-border bg-surface p-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h4 className="truncate text-xs font-bold text-neutral-dark">
                  Pinjaman kuliah · contoh
                </h4>
                <p className="text-[11px] text-neutral-muted">
                  Pemberi pinjaman: Keluarga
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-tertiary-soft px-2 py-1 text-[11px] font-semibold text-neutral-dark">
                Belum lunas
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 rounded-lg bg-bg p-2">
              <div>
                <p className="text-[11px] text-neutral-dark/75">Pokok pinjaman</p>
                <p className="text-[11px] font-semibold text-neutral-dark">
                  Rp1.600.000
                </p>
              </div>
              <div>
                <p className="text-[11px] text-neutral-dark/75">Dana bersih</p>
                <p className="text-[11px] font-semibold text-neutral-dark">
                  Rp1.600.000
                </p>
              </div>
              <div>
                <p className="text-[11px] text-neutral-dark/75">Sudah dibayar</p>
                <p className="text-[11px] font-semibold text-neutral-dark">
                  Rp350.000
                </p>
              </div>
              <div>
                <p className="text-[11px] text-neutral-dark/75">Sisa kewajiban</p>
                <p className="text-[11px] font-bold text-primary-hover">
                  Rp1.250.000
                </p>
              </div>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-border">
              <div className="h-full w-[22%] rounded-full bg-primary" />
            </div>
            <p className="text-[11px] text-neutral-muted">Jatuh tempo 20 Des</p>
          </article>
        </section>
      </div>
      <PhoneNavigation active="debts" />
    </div>
  );
}

export function PhoneFrame({
  children,
  className = "",
  label,
}: {
  children: ReactNode;
  className?: string;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex min-h-0 flex-col rounded-[2.4rem] border-[5px] border-white/30 bg-neutral-dark p-1.5 shadow-lg shadow-black/20 ${className}`}
    >
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.9rem] bg-bg">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1 z-20 h-3.5 w-16 -translate-x-1/2 rounded-full bg-neutral-dark"
        />
        <PhoneStatusBar />
        {children}
      </div>
    </div>
  );
}

