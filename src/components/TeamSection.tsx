import { useState, type PointerEvent } from "react";
import { Braces, Database, MessageCircle, PenTool, Plus } from "lucide-react";
import "./team.css";

const developers = [
  {
    name: "Robin Ndraha",
    image: "robin.png",
    role: "Full Stack Developer",
    icon: Braces,
    detail:
      "Menghubungkan tampilan aplikasi dengan logika di balik setiap transaksi.",
  },
  {
    name: "Sofia Khoirunnisa",
    image: "sofia.png",
    role: "UI/UX Designer",
    icon: PenTool,
    detail: "Merancang alur dan tampilan agar catatan keuangan mudah dibaca.",
  },
  {
    name: "Habiburrahman",
    image: "habib.png",
    role: "Backend Developer",
    icon: Database,
    detail: "Menangani pengolahan data dan layanan di balik aplikasi.",
  },
];

function followPointer(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty(
    "--x",
    String((event.clientX - rect.left) / rect.width - 0.5),
  );
  card.style.setProperty(
    "--y",
    String((event.clientY - rect.top) / rect.height - 0.5),
  );
}

const whatsappUrl = `https://wa.me/6281292749434?text=${encodeURIComponent(
  "Halo tim Wallet Wise! Saya ingin bertanya tentang aplikasi Wallet Wise.",
)}`;

export function TeamSection() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <section
      id="tim"
      aria-labelledby="team-title"
      className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-hover">
          TIM PENGEMBANG
        </p>
        <h2
          id="team-title"
          className="mt-3 text-3xl font-extrabold tracking-tight text-neutral-dark sm:text-4xl"
        >
          Orang-orang di balik Wallet Wise.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-neutral-dark/75 sm:text-base">
          Kami membuat Wallet Wise untuk membantu kamu memahami ke mana uangmu
          pergi.
        </p>
      </div>

      <div className="portraits">
        {developers.map(({ name, image, role, icon: Icon, detail }, i) => (
          <article
            key={name}
            className="portrait"
            data-draw
            onPointerMove={followPointer}
            onPointerLeave={(e) => {
              e.currentTarget.style.removeProperty("--x");
              e.currentTarget.style.removeProperty("--y");
            }}
          >
            <div className="portrait-face">
              <svg
                className="portrait-lines"
                viewBox="0 0 320 420"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="draw-path"
                  pathLength="1"
                  d={
                    [
                      "M-16 252C39 34 304 -39 287 133S-72 354 28 153C84 42 263 43 340 183",
                      "M-12 212C135 12 358 14 271 150S-57 333 35 146C116 -4 259 82 344 252",
                      "M-18 168C68 -10 306 69 289 199S-24 233 43 117C121 -18 346 121 322 295",
                    ][i]
                  }
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
              <img
                src={`${import.meta.env.BASE_URL}${image}`}
                loading="lazy"
                decoding="async"
                alt={name}
              />
              <Icon className="portrait-icon" size={31} aria-hidden="true" />
              <div className="portrait-info">
                <h3>{name}</h3>
                <p>{role}</p>
                <div
                  className="portrait-detail"
                  id={`role-${i}`}
                  aria-hidden={selected !== name}
                >
                  <p>{detail}</p>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Peran ${name}`}
                aria-expanded={selected === name}
                aria-controls={`role-${i}`}
                onClick={() => setSelected(selected === name ? null : name)}
              >
                <Plus size={19} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <h3 className="text-xl font-bold tracking-tight text-neutral-dark">
          Ada pertanyaan atau masukan?
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-dark/75">
          Ceritakan ke kami lewat WhatsApp.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          Chat kami di WhatsApp
        </a>
      </div>
    </section>
  );
}
