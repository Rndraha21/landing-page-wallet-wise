import { MessageCircle } from "lucide-react";

const developers = [
  { name: "Robin Ndraha", image: "robin.png", role: "Full Stack Developer" },
  { name: "Sofia Khoirunnisa", image: "sofia.png", role: "UI/UX Designer" },
  { name: "Habiburrahman", image: "habib.png", role: "Backend Developer" },
];

const whatsappUrl = `https://wa.me/6281292749434?text=${encodeURIComponent(
  "Halo tim Wallet Wise! Saya ingin bertanya tentang aplikasi Wallet Wise.",
)}`;

export function TeamSection() {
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

      <div className="mx-auto mt-9 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {developers.map(({ name, image, role }) => (
          <article
            key={name}
            className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card"
          >
            <img
              src={`${import.meta.env.BASE_URL}${image}`}
              alt={`${name}, anggota tim pengembang Wallet Wise`}
              className="aspect-4/5 w-full object-cover"
            />
            <div className="p-4 text-center sm:p-5">
              <h3 className="text-base font-bold text-neutral-dark">{name}</h3>
              <p className="mt-1 text-sm text-neutral-muted">{role}</p>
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
