import { useEffect, useRef, useState } from "react";
import {
  ArrowDownToLine,
  Bell,
  Camera,
  ChevronRight,
  FileText,
  Image,
  PanelsTopLeft,
  ScanLine,
} from "lucide-react";
const offers = {
  pdf: [
    FileText,
    "Ekspor laporan PDF",
    "Unduh riwayat transaksi sesuai periode dan filter pilihanmu.",
  ],
  statement: [
    FileText,
    "E-Statement dompet",
    "Simpan laporan transaksi dari dompet pilihanmu dalam format PDF.",
  ],
  scan: [
    ScanLine,
    "Scan struk dengan AI",
    "Ambil foto atau pilih struk dari galeri untuk mengisi rincian transaksi secara otomatis.",
  ],
  avatar: [
    Image,
    "Ubah foto profil",
    "Pilih foto dari galeri untuk personalisasi profilmu.",
  ],
  reminder: [
    Bell,
    "Pengingat harian",
    "Tentukan jam pengingat supaya kamu tidak lupa mencatat transaksi.",
  ],
  transactionSummary: [
    Bell,
    "Ringkasan transaksi",
    "Lihat ringkasan transaksi dan notifikasi keuanganmu dengan lebih praktis.",
  ],
  financialSummary: [
    Bell,
    "Ringkasan keuangan",
    "Atur ringkasan transaksi otomatis sesuai frekuensi dan waktu pilihanmu.",
  ],
  widget: [
    PanelsTopLeft,
    "Widget Wallet Wise",
    "Lihat saldo langsung dari layar utama Android, tanpa membuka aplikasi.",
  ],
} as const;
type Feature = keyof typeof offers;
export function offer(feature: Feature) {
  window.dispatchEvent(new CustomEvent("offer", { detail: feature }));
}
export function ScanReceipt() {
  return (
    <div>
      <button
        type="button"
        onClick={() => offer("scan")}
        className="mb-2 text-xs font-semibold"
      >
        Atau scan struk agar lebih cepat
      </button>
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-dashed border-border bg-bg p-3 text-xs font-semibold">
        <button
          type="button"
          onClick={() => offer("scan")}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-white"
        >
          <Camera size={16} />
          Kamera
        </button>
        <button
          type="button"
          onClick={() => offer("scan")}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary/10 py-3 text-primary"
        >
          <Image size={16} />
          Galeri
        </button>
      </div>
    </div>
  );
}
export function WidgetButton() {
  return (
    <button
      type="button"
      onClick={() => offer("widget")}
      className="flex w-full items-center gap-3 border-b border-border p-4 text-sm font-semibold"
    >
      <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary">
        <PanelsTopLeft size={20} />
      </span>
      Widget Android
      <ChevronRight size={20} className="ml-auto text-neutral-muted" />
    </button>
  );
}
export function Offers() {
  const apk = new URLSearchParams(location.search).get('apk') ?? '';
  const canDownload = /^wallet-wise-v[\d.]+\.apk$/.test(apk);
  const dialog = useRef<HTMLDialogElement>(null);
  const [feature, setFeature] = useState<Feature>("scan");
  const [Icon, title, body] = offers[feature];
  useEffect(() => {
    const open = (e: Event) => {
      setFeature((e as CustomEvent<Feature>).detail);
      dialog.current?.showModal();
    };
    function intercept(e: MouseEvent) {
      if (!(e.target instanceof Element)) return;
      const avatar = e.target.closest(
        'label[for="settings-avatar"],#settings-avatar',
      );
      const reminder = e.target.closest('[aria-label="Pengingat harian"]');
      const transactionSummary = e.target.closest(
        '[data-tour="notifications-btn"]',
      );
      const financialSummary = e.target.closest(
        'button[role="switch"][aria-label="Ringkasan keuangan"]',
      );
      if (!avatar && !reminder && !transactionSummary && !financialSummary)
        return;
      e.preventDefault();
      e.stopPropagation();
      offer(
        avatar
          ? "avatar"
          : reminder
            ? "reminder"
            : transactionSummary
              ? "transactionSummary"
              : "financialSummary",
      );
    }
    window.addEventListener("offer", open);
    document.addEventListener("click", intercept, true);
    return () => {
      window.removeEventListener("offer", open);
      document.removeEventListener("click", intercept, true);
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="offer"
      aria-labelledby="offer-title"
      onClick={(e) => {
        if (e.clientY < e.currentTarget.getBoundingClientRect().top)
          dialog.current?.close();
      }}
    >
      <Icon size={32} className="text-primary" />
      <h2 id="offer-title">{title}</h2>
      <p>{body} Fitur ini tersedia di aplikasi Wallet Wise untuk Android.</p>
      <a
        href={canDownload ? `../download/${apk}` : '../#beranda'}
        download={canDownload ? apk : undefined}
      >
        <ArrowDownToLine size={18} />
        Unduh APK Gratis
      </a>
      <button type="button" onClick={() => dialog.current?.close()}>
        Lanjutkan demo
      </button>
    </dialog>
  );
}
