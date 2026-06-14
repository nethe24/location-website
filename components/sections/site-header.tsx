import Link from "next/link";
import { Crown, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Accueil", href: "#" },
  { label: "Prestations", href: "#experience" },
  { label: "Vehicules", href: "#vehicules" },
  { label: "Galerie", href: "#galerie" },
  { label: "Contact", href: "#contact" }
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white">
      <div className="container pt-5">
        <div className="flex h-16 items-center justify-between gap-5 border border-white/20 bg-black/40 px-5 backdrop-blur-md">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Royal Cars Service"
          >
            <span className="flex h-10 w-10 items-center justify-center text-primary">
              <Crown className="h-7 w-7" strokeWidth={1.4} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-xl font-semibold tracking-[0.08em]">
                ROYAL
              </span>
              <span className="block text-[10px] uppercase tracking-[0.28em] text-white/70">
                Cars Service
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hidden text-white hover:bg-white/10 hover:text-primary sm:inline-flex"
            >
              <Link
                href="https://www.instagram.com/mansouri_royal_cars_service/"
                target="_blank"
                aria-label="Instagram Mansouri Royal Cars Service"
              >
                <Instagram className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              className="h-9 rounded-none bg-primary px-5 text-[11px] uppercase tracking-[0.14em] text-black hover:bg-primary/90"
            >
              <Link href="#contact">Reserver</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
