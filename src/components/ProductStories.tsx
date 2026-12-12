import { useState } from "react";
import { ThinkingIllustration } from "./ThinkingIllustration";
import {
  ArrowDownToLine,
  ArrowUpRight,
  ChevronDown,
  Coffee,
  ReceiptText,
  ScanLine,
} from "lucide-react";
import { APK_DOWNLOAD_URL, APK_FILENAME, APK_VERSION } from "../constants";

const money = (n: number) => "Rp" + n.toLocaleString("id-ID");

export function SpendingStory() {
  const [price, setPrice] = useState(20000);
  const [days, setDays] = useState(5);
  const total = price * days * 4;
  const ceiling = Math.max(500000, Math.ceil(total / 250000) * 250000);
  const y = (n: number) => 194 - (174 * n) / ceiling;
  const curve = Array.from({ length: 28 }, (_, i) => {
    const x = 10 + (i + 1) * 17;
    const paid = Math.floor(i / 7) * days + Math.min((i % 7) + 1, days);
    return `L${x} ${y(paid * price)}`;
  }).join(" ");
  return (
    <section aria-labelledby="spending-title" className="story spending">
      <div className="story-grid">
        <div className="story-copy">
          <p className="kicker">Simulasi pengeluaran</p>
          <h2 id="spending-title">
            Cuma segelas kopi.
            <br />
            Kalau <em>empat minggu?</em>
          </h2>
          <p>
            Geser nominal dan frekuensinya. Lihat berapa uang yang kamu
            keluarkan kalau kebiasaan ini berlanjut.
          </p>
          <div className="sliders">
            <label>
              Harga per gelas <strong>{money(price)}</strong>
              <input
                type="range"
                min={5000}
                max={50000}
                step={1000}
                value={price}
                aria-label="Harga per gelas"
                aria-valuetext={money(price)}
                onChange={(e) => setPrice(e.target.valueAsNumber)}
              />
            </label>
            <label>
              Dalam seminggu <strong>{days} kali</strong>
              <input
                type="range"
                min={1}
                max={7}
                value={days}
                aria-label="Frekuensi per minggu"
                aria-valuetext={`${days} kali`}
                onChange={(e) => setDays(e.target.valueAsNumber)}
              />
            </label>
          </div>
        </div>
        <div className="coffee-chart" data-draw>
          <Coffee aria-hidden="true" size={36} />
          <p>Total dalam 4 minggu</p>
          <output aria-live="polite">{money(total)}</output>
          <p>
            {4 * days} gelas × {money(price)}
          </p>
          <svg viewBox="0 0 500 210" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="coffee-fill" x1="0" x2="0" y1="0" y2="1">
                <stop stopColor="#60f4c1" stopOpacity=".4" />
                <stop offset="1" stopColor="#60f4c1" stopOpacity=".01" />
              </linearGradient>
            </defs>
            {[20, 78, 136, 194].map((pos) => (
              <path
                key={pos}
                d={`M10 ${pos}H486`}
                stroke="#ffffff35"
                strokeDasharray="4 6"
              />
            ))}
            <path
              d={`M10 194 ${curve}V194Z`}
              fill="url(#coffee-fill)"
              style={{ opacity: "var(--draw,1)" }}
            />
            <path
              d={`M10 194 ${curve}`}
              className="draw-path"
              pathLength="1"
              stroke="#78f6ca"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[1, 2, 3, 4].map((i) => (
              <circle
                key={i}
                cx={10 + 119 * i}
                cy={y(i * days * price)}
                r={i === 4 ? 9 : 6}
                stroke="#0f2e28"
                strokeWidth="3"
                fill="#e0fb94"
                style={{
                  opacity: `clamp(0,(var(--draw,1) - ${i * 0.25 - 0.08}) * 14,1)`,
                }}
              />
            ))}
          </svg>
          <div className="weeks">
            {[1, 2, 3, 4].map((i) => (
              <span key={i}>Minggu {i}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const purchases = [
  ["Nasi ayam", "24.000"],
  ["Es teh", "6.000"],
  ["Tahu crispy", "10.000"],
];
export function ReceiptStory() {
  return (
    <section
      className="story receipt-story"
      aria-labelledby="scan-title"
      id="scan"
    >
      <div className="story-grid">
        <div className="receipt-scene" data-draw aria-hidden="true">
          <svg viewBox="0 0 500 440" fill="none" className="receipt-orbit">
            <path
              className="draw-path"
              pathLength="1"
              d="M40 126 C205 -26 551 58 445 200 C344 333 13 423 28 267 C42 130 524 58 475 287 Q448 367 259 414"
              stroke="#69deb7"
              strokeWidth="2.5"
            />
          </svg>
          <div className="paper">
            <ReceiptText size={30} />
            <b>DAPUR SIANG</b>
            <small>12:30 • KASIR 01</small>
            {purchases.map(([name, value], i) => (
              <div
                key={name}
                style={{ "--step": 0.33 + i * 0.12 } as React.CSSProperties}
              >
                <span>{name}</span>
                <span>{value}</span>
              </div>
            ))}
            <strong>
              TOTAL <span>Rp40.000</span>
            </strong>
            <i />
            <div className="laser" />
          </div>
          <div className="scan-result">
            <ScanLine size={24} />
            <span>
              3 item terbaca<strong>Rp40.000</strong>
            </span>
          </div>
        </div>
        <div className="story-copy">
          <p className="kicker">Scan struk dengan AI · Android</p>
          <h2 id="scan-title">
            Struk panjang?
            <br />
            <em>Foto aja.</em>
          </h2>
          <p>
            Buka Catat Transaksi, lalu ambil foto struk atau pilih dari galeri.
            Wallet Wise membantu mengisi nama barang, jumlah, dan harga satuan.
            Kamu tinggal cek hasilnya sebelum menyimpan.
          </p>
          <p className="scan-info">
            Perlu koneksi internet. Foto dikirim ke layanan AI untuk dibaca.
          </p>
          <a
            className="story-link"
            href={APK_DOWNLOAD_URL}
            download={APK_FILENAME}
          >
            <ArrowDownToLine size={18} />
            Unduh APK Android
          </a>
        </div>
      </div>
    </section>
  );
}

const faq = [
  [
    "Apa bedanya demo dan aplikasi Android?",
    "Di demo kamu bisa mencatat transaksi, mengatur dompet, budget, dan utang. Scan struk, ekspor PDF, pengingat harian, foto profil, dan widget tersedia di aplikasi Android.",
  ],
  [
    "Apakah data demo ikut pindah ke aplikasi?",
    "Tidak. Data demo tersimpan di browser ini. Gunakan Reset demo untuk kembali ke data contoh. Menghapus data situs juga menghapus perubahanmu.",
  ],
  [
    "Bisa dipakai tanpa internet?",
    "Kamu bisa mencatat transaksi dan memantau saldo secara offline di aplikasi Android. Scan struk membutuhkan internet untuk membaca foto dengan AI.",
  ],
  [
    "Di mana catatan keuanganku disimpan?",
    "Di aplikasi Android, transaksi disimpan di perangkat. Ekspor laporan PDF sebelum menghapus aplikasi jika kamu masih memerlukan riwayatnya.",
  ],
  [
    "Bagaimana cara memasang APK?",
    `Unduh Wallet Wise versi ${APK_VERSION} dari halaman ini. Buka file APK dari folder Unduhan di Android, lalu ikuti petunjuk instalasi. Jika diminta, izinkan pemasangan dari browser yang kamu gunakan.`,
  ],
];
export function Questions() {
  return (
    <section className="story questions" id="faq" aria-labelledby="faq-title">
      <div className="story-grid">
        <div className="story-copy">
          <p className="kicker">FAQ</p>
          <h2 id="faq-title">
            Sebelum kamu
            <br />
            <em>mulai.</em>
          </h2>
          <a href="#tim">
            Tanya langsung ke tim <ArrowUpRight size={17} />
          </a>
          <ThinkingIllustration />
        </div>
        <div className="question-list">
          {faq.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
