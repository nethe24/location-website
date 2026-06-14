import Link from "next/link";
import { Crown, Facebook, Instagram, Music2 } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-black pb-8 text-white">
      <div className="container">
        <div className="grid border border-white/20 px-7 py-8 md:grid-cols-[1fr_1fr_1fr] md:items-center">
          <div className="flex items-center gap-3">
            <Crown className="h-7 w-7 text-primary" strokeWidth={1.4} />
            <div>
              <p className="font-display text-xl font-semibold tracking-[0.08em]">
                ROYAL
              </p>
              <p className="text-[10px] uppercase tracking-[0.28em] text-white/60">
                Cars Service
              </p>
            </div>
          </div>

          <div className="mt-7 text-sm leading-7 text-white/60 md:mt-0">
            <p>Nice, Cote d'Azur</p>
            <p>France</p>
            <Link
              href="mailto:contact@royal-cars-service.fr"
              className="hover:text-primary"
            >
              contact@royal-cars-service.fr
            </Link>
          </div>

          <div className="mt-7 md:mt-0 md:text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
              Suivez-nous
            </p>
            <div className="mt-4 flex gap-4 md:justify-end">
              <Link
                href="https://www.instagram.com/mansouri_royal_cars_service/"
                target="_blank"
                aria-label="Instagram"
                className="text-white/60 hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="Facebook" className="text-white/60 hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="TikTok" className="text-white/60 hover:text-primary">
                <Music2 className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-5 text-xs text-white/40">
          Copyright 2026 Mansouri Royal Cars Service. Tous droits reserves.
        </p>
      </div>
    </footer>
  );
}
