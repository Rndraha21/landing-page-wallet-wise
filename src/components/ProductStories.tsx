import { useLayoutEffect, useRef, useState } from "react";
import { ThinkingIllustration } from "./ThinkingIllustration";
import {
  ArrowUpRight,
  ChevronDown,
  Coffee,
  ReceiptText,
  ScanLine,
} from "lucide-react";
import { APK_DOWNLOAD_URL, APK_FILENAME, APK_VERSION } from "../constants";
import { DownloadBadge } from "./DownloadBadge";

const money = (n: number) => "Rp" + n.toLocaleString("id-ID");

const coffeeSparks = [
  [64, 84, 4.6, -1.2],
  [118, 56, 5.4, -3.1],
  [176, 122, 4.2, -0.6],
  [238, 68, 5.8, -2.4],
  [292, 148, 4.8, -4.2],
  [342, 94, 4.4, -1.8],
  [398, 132, 5.2, -3.6],
  [452, 62, 4.6, -0.2],
  [96, 156, 5, -2.8],
  [424, 168, 4.2, -4.6],
] as const;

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
  const line = `M10 194 ${curve}`;
  const track = useRef<SVGPathElement>(null);
  const phase = useRef(0);

  useLayoutEffect(() => {
    const path = track.current;
    const chart = path?.ownerSVGElement;
    if (!path || !chart) return;
    const comets = Array.from(
      chart.querySelectorAll<SVGCircleElement>("[data-comet]"),
    );
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let length = path.getTotalLength();
    let frame = 0;
    let previous = 0;
    let visible = true;

    const hide = () =>
      comets.forEach((comet) => comet.setAttribute("opacity", "0"));

    const step = (now: number) => {
      frame = 0;
      if (preference.matches || !visible || !length) return;
      const gap = previous ? Math.min(now - previous, 64) : 16;
      previous = now;
      phase.current = (phase.current + gap / 5200) % 1;
      for (const comet of comets) {
        const lag = Number(comet.dataset.lag ?? 0);
        let t = phase.current - lag;
        if (t < 0) t += 1;
        const point = path.getPointAtLength(length * t);
        comet.setAttribute("cx", String(point.x));
        comet.setAttribute("cy", String(point.y));
        const fade = Math.min(1, t / 0.06, (1 - t) / 0.1);
        const strength = Number(comet.dataset.opacity ?? 1);
        comet.setAttribute("opacity", String(Math.max(0, fade) * strength));
      }
      frame = requestAnimationFrame(step);
    };

    const start = () => {
      if (!frame && !preference.matches) frame = requestAnimationFrame(step);
    };
    const pause = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    };
    const motionChanged = () => {
      if (preference.matches) {
        pause();
        hide();
      } else {
        start();
      }
    };

    const watcher = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else pause();
      },
      { rootMargin: "120px" },
    );

    watcher.observe(chart);
    preference.addEventListener("change", motionChanged);
    if (preference.matches) hide();
    else start();

    return () => {
      pause();
      watcher.disconnect();
      preference.removeEventListener("change", motionChanged);
    };
  }, [line]);

  return (
    <section aria-labelledby="spending-title" className="story spending">
      <div className="story-grid">
        <div className="story-copy parallax-layer" data-parallax="-0.05" data-parallax-clamp="40">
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
        <div
          className="coffee-chart parallax-layer"
          data-draw
          data-parallax="0.12"
          data-parallax-clamp="84"
        >
          <Coffee aria-hidden="true" size={36} />
          <p>Total dalam 4 minggu</p>
          <output key={total} aria-live="polite">
            {money(total)}
          </output>
          <p>
            {4 * days} gelas × {money(price)}
          </p>
          <svg viewBox="0 0 500 210" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="coffee-fill" x1="0" x2="0" y1="0" y2="1">
                <stop stopColor="#60f4c1" stopOpacity=".4" />
                <stop offset="1" stopColor="#60f4c1" stopOpacity=".01" />
              </linearGradient>
              <linearGradient id="coffee-sweep" x1="0" x2="1" y1="0" y2="0">
                <stop stopColor="#8bffd4" stopOpacity="0" />
                <stop offset=".5" stopColor="#8bffd4" stopOpacity=".2" />
                <stop offset="1" stopColor="#8bffd4" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path ref={track} d={line} className="coffee-track" />
            <rect
              className="coffee-sweep"
              x="-60"
              y="0"
              width="52"
              height="210"
              fill="url(#coffee-sweep)"
            />
            {[20, 78, 136, 194].map((pos) => (
              <path
                key={pos}
                className="coffee-grid"
                d={`M10 ${pos}H486`}
                stroke="#ffffff35"
                strokeDasharray="4 6"
              />
            ))}
            <g className="coffee-sparks">
              {coffeeSparks.map(([cx, cy, duration, delay], i) => (
                <circle
                  key={i}
                  className="coffee-spark"
                  cx={cx}
                  cy={cy}
                  r={i % 3 === 0 ? 2.2 : 1.4}
                  fill={i % 2 ? "#d9ffe8" : "#8ff5cd"}
                  style={
                    {
                      "--spark-duration": `${duration}s`,
                      "--spark-delay": `${delay}s`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </g>
            <g className="coffee-beans">
              <g transform="translate(78 46) rotate(-28)">
                <g className="coffee-bean">
                  <ellipse rx="5" ry="7" stroke="#7de3b8" strokeOpacity=".55" />
                  <path
                    d="M0 -5C-2 -1 -2 2 0 5"
                    stroke="#7de3b8"
                    strokeOpacity=".55"
                  />
                </g>
              </g>
              <g transform="translate(438 148) rotate(22)">
                <g className="coffee-bean">
                  <ellipse
                    rx="4"
                    ry="5.6"
                    stroke="#7de3b8"
                    strokeOpacity=".4"
                  />
                  <path
                    d="M0 -4C-1.6 -.8 -1.6 1.6 0 4"
                    stroke="#7de3b8"
                    strokeOpacity=".4"
                  />
                </g>
              </g>
            </g>
            <path
              d={`${line}V194Z`}
              fill="url(#coffee-fill)"
              className="coffee-area"
              style={{ opacity: "var(--draw,1)" }}
            />
            <path
              d={line}
              className="draw-path coffee-line"
              stroke="#78f6ca"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d={line} className="coffee-streak" />
            {[1, 2, 3, 4].map((i) => (
              <g
                key={i}
                className="coffee-node"
                style={
                  {
                    opacity: `clamp(0,calc((var(--draw,1) - ${i * 0.25 - 0.08}) * 14),1)`,
                    "--node-delay": `${i * 0.62}s`,
                  } as React.CSSProperties
                }
              >
                <circle
                  className="coffee-node-ring"
                  cx={10 + 119 * i}
                  cy={y(i * days * price)}
                  r={i === 4 ? 15 : 11}
                />
                <circle
                  className="coffee-node-ring coffee-node-ring-late"
                  cx={10 + 119 * i}
                  cy={y(i * days * price)}
                  r={i === 4 ? 15 : 11}
                />
                <circle
                  className="coffee-node-dot"
                  cx={10 + 119 * i}
                  cy={y(i * days * price)}
                  r={i === 4 ? 9 : 6}
                  stroke="#0f2e28"
                  strokeWidth="3"
                  fill="#e0fb94"
                />
              </g>
            ))}
            <g className="coffee-comets">
              <circle
                data-comet
                data-lag="0"
                data-opacity="1"
                r="4.5"
                className="coffee-comet-head"
                opacity="0"
              />
              <circle
                data-comet
                data-lag="0.014"
                data-opacity=".6"
                r="6.5"
                className="coffee-comet-tail"
                opacity="0"
              />
              <circle
                data-comet
                data-lag="0.03"
                data-opacity=".3"
                r="3.5"
                className="coffee-comet-tail"
                opacity="0"
              />
            </g>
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
        <div
          className="receipt-scene parallax-layer"
          data-draw
          data-parallax="0.11"
          data-parallax-clamp="76"
          aria-hidden="true"
        >
          <svg viewBox="0 0 500 440" fill="none" className="receipt-orbit">
            <path
              className="draw-path"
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
        <div className="story-copy parallax-layer" data-parallax="-0.05" data-parallax-clamp="36">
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
            className="story-link apk-download"
            href={APK_DOWNLOAD_URL}
            download={APK_FILENAME}
          >
            <DownloadBadge />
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
