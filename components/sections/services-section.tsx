import Image from "next/image";
import { CalendarCheck, Camera, Plane } from "lucide-react";

const experiences = [
  {
    icon: Plane,
    index: "01",
    title: "Arrivees VIP",
    image: "/images/hotel-arrival-partner.png",
    copy: "Aeroport, hotel, port ou villa : vos visiteurs sont accueillis avec le bon niveau de presence."
  },
  {
    icon: CalendarCheck,
    index: "02",
    title: "Evenements",
    image: "/images/royal-cars-hero.png",
    copy: "Diners prives, festivals, galas et soirees premium avec coordination discrete."
  },
  {
    icon: Camera,
    index: "03",
    title: "Image & shooting",
    image: "/images/concierge-desk-partner.png",
    copy: "Vehicule statutaire pour contenus de marque, reels, campagne locale ou activation partenaire."
  }
];

export function ServicesSection() {
  return (
    <section id="galerie" className="border-y border-white/10 bg-[#080807] py-20 text-white">
      <div className="container">
        <p className="text-center text-[10px] font-semibold uppercase tracking-[0.26em] text-primary">
          Nos experiences
        </p>
        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {experiences.map((experience) => (
            <article
              key={experience.title}
              className="border border-white/20 bg-black"
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-2xl text-white/50">
                    {experience.index}
                  </span>
                  <experience.icon
                    className="h-6 w-6 text-primary"
                    strokeWidth={1.35}
                  />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold uppercase">
                  {experience.title}
                </h3>
              </div>
              <div className="relative aspect-[5/3] overflow-hidden border-y border-white/20">
                <Image
                  src={experience.image}
                  alt={experience.title}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="p-6 text-sm leading-6 text-white/60">
                {experience.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
