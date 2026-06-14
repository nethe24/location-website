import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section id="contact" className="bg-black text-white">
      <div className="container">
        <div className="grid border-x border-t border-white/20 bg-[linear-gradient(90deg,rgba(199,164,98,0.18),rgba(255,255,255,0.03))] lg:grid-cols-[1fr_auto]">
          <div className="p-7 sm:p-9">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
              Reservation rapide
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold">
              Contactez-nous directement pour un partenariat hotelier.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
              Hotels, conciergeries, villas et agences premium : transmettez
              vos besoins, vos standards d'accueil et vos demandes recurrentes.
            </p>
          </div>
          <div className="flex items-center gap-3 border-t border-white/20 p-7 sm:p-9 lg:border-l lg:border-t-0">
            <Button
              asChild
              variant="outline"
              className="rounded-none border-white/25 bg-black/25 text-xs uppercase tracking-[0.16em] text-white hover:bg-white/10"
            >
              <Link href="tel:+33624041621">
                <Phone className="mr-2 h-4 w-4" />
                Appeler
              </Link>
            </Button>
            <Button
              asChild
              className="rounded-none bg-primary text-xs uppercase tracking-[0.16em] text-black hover:bg-primary/90"
            >
              <Link href="https://wa.me/33624041621" target="_blank">
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
