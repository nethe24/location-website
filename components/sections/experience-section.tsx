import Image from "next/image";
import { Bell, Building2, KeyRound } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Hotellerie de luxe",
    image: "/images/hotel-arrival-partner.png",
    copy:
      "Une arrivee fluide pour vos suites, clients VIP et visiteurs premium."
  },
  {
    icon: Bell,
    title: "Conciergerie",
    image: "/images/concierge-desk-partner.png",
    copy:
      "Un interlocuteur reactif pour vos demandes urgentes et recurrentes."
  },
  {
    icon: KeyRound,
    title: "Villas privees",
    image: "/images/villa-arrival-partner.png",
    copy:
      "Des prises en charge confidentielles pour sejours haut de gamme."
  }
];

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-[#070706] py-20 text-white">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-primary">
            Nos prestations
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Des services sur mesure pour chaque partenaire
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group border border-white/20 bg-[#0f0d0a]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="p-6">
                <service.icon
                  className="h-6 w-6 text-primary"
                  strokeWidth={1.35}
                />
                <h3 className="mt-4 font-display text-2xl font-semibold uppercase tracking-[0.04em]">
                  {service.title}
                </h3>
                <p className="mt-3 min-h-16 text-sm leading-6 text-white/70">
                  {service.copy}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
