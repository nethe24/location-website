import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="royal-section min-h-screen bg-black p-3 text-white sm:p-5">
      <div className="relative min-h-[calc(100vh-1.5rem)] overflow-hidden border border-white/20 sm:min-h-[calc(100vh-2.5rem)]">
        <Image
          src="/images/hero-cote-azur-two-cars.png"
          alt="Deux SUV noirs premium devant un hotel avec vue sur la Cote d'Azur"
          fill
          priority
          className="object-cover object-[66%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92),rgba(0,0,0,0.72)_35%,rgba(0,0,0,0.24)_72%,rgba(0,0,0,0.58))]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/50 to-transparent" />

        <div className="container relative flex min-h-[calc(100vh-1.5rem)] items-center pb-16 pt-32 sm:min-h-[calc(100vh-2.5rem)] lg:pt-36">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-primary">
              Royal Cars Service
            </p>
            <h1 className="mt-6 max-w-2xl font-display text-5xl font-semibold uppercase leading-[0.92] text-white sm:text-6xl lg:text-7xl">
              L'excellence du transport prive
            </h1>
            <p className="mt-3 font-display text-4xl italic leading-none text-primary sm:text-5xl">
              sur la Cote d'Azur
            </p>
            <p className="mt-7 max-w-2xl text-xs font-semibold uppercase tracking-[0.24em] text-white/75 sm:text-sm">
              Hotels de luxe - Conciergeries - Villas privees - Accueil VIP
            </p>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/70">
              Un partenaire durable pour accueillir vos visiteurs premium avec
              discretion, ponctualite et une presence automobile au niveau de
              votre adresse.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-none bg-primary text-xs uppercase tracking-[0.16em] text-black hover:bg-primary/90"
              >
                <Link href="#contact">
                  Reserver maintenant
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-none border-white/40 bg-black/40 text-xs uppercase tracking-[0.16em] text-white hover:bg-white/10"
              >
                <Link href="#contact">
                  Demander un devis
                  <MessageCircle className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
