import { Quote, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Conciergerie",
    role: "Demande client premium",
    text:
      "Une reponse simple a donner au client : disponible, soigne, discret, au niveau de l'adresse."
  },
  {
    name: "Guest relations",
    role: "Arrivee hotel",
    text:
      "Le vehicule arrive propre, au bon timing, sans compliquer le travail de la reception."
  },
  {
    name: "Event manager",
    role: "Soiree privee",
    text:
      "La prestation reste fluide pour les invites et rassurante pour l'organisation."
  }
];

export function TestimonialsSection() {
  return (
    <section className="bg-background py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-5">
            Promesse partenaire
          </Badge>
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Le luxe, c'est aussi ne pas avoir a relancer.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-black/10 bg-white/70">
              <CardContent className="p-7">
                <Quote className="h-8 w-8 text-primary" />
                <div className="mt-5 flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 leading-7 text-foreground/75">
                  "{testimonial.text}"
                </p>
                <div className="mt-7 border-t border-black/10 pt-5">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
