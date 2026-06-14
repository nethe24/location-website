import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cars = [
  {
    name: "BMW XM",
    image: "/images/royal-cars-hero.png",
    copy: "Puissance, modernite et confort pour transferts VIP."
  },
  {
    name: "Mercedes Classe G",
    image: "/images/villa-arrival-partner.png",
    copy: "Icone intemporelle pour arrivees d'hotel et clients prestige."
  }
];

export function SignatureCars() {
  return (
    <section id="vehicules" className="bg-black py-20 text-white">
      <div className="container">
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-primary">
            Nos vehicules d'exception
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            L'excellence a votre service
          </h2>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {cars.map((car) => (
            <article
              key={car.name}
              className="group border border-white/20 bg-[#0d0b09]"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-7">
                  <h3 className="font-display text-3xl font-semibold uppercase leading-none sm:text-4xl">
                    {car.name}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
                    {car.copy}
                  </p>
                </div>
              </div>
              <Link
                href="#contact"
                className="flex items-center justify-between border-t border-white/20 px-7 py-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary"
              >
                Voir le vehicule
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
