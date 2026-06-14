import { Clock3, Handshake, ShieldCheck, Sparkles } from "lucide-react";

const points = [
  { icon: Clock3, label: "Disponible", value: "7j/7" },
  { icon: Handshake, label: "Partenariat", value: "Durable" },
  { icon: ShieldCheck, label: "Service", value: "Discret" },
  { icon: Sparkles, label: "Accueil", value: "Premium" }
];

export function SocialProof() {
  return (
    <section className="border-y border-white/10 bg-black text-white">
      <div className="container grid gap-0 md:grid-cols-4">
        {points.map((point) => (
          <div
            key={point.label}
            className="flex items-center gap-4 border-white/10 py-7 md:border-r md:px-7 md:first:border-l"
          >
            <point.icon className="h-7 w-7 text-primary" strokeWidth={1.4} />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                {point.label}
              </p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-white/80">
                {point.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
