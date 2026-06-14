import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Travaillez-vous avec les hotels et conciergeries ?",
    answer:
      "Oui. Le service est pense pour devenir un relais fiable des hotels, conciergeries, villas privees et agences evenementielles sur la Cote d'Azur."
  },
  {
    question: "Comment se passe une demande concierge ?",
    answer:
      "Vous envoyez la date, le lieu, l'horaire, le type de client et le besoin. Nous confirmons rapidement le vehicule, le format et les conditions."
  },
  {
    question: "Le service peut-il rester discret vis-a-vis du client final ?",
    answer:
      "Oui. La prestation peut etre coordonnee en marque blanche relationnelle : votre equipe reste l'interlocuteur principal du client."
  },
  {
    question: "Quels types de demandes pouvez-vous couvrir ?",
    answer:
      "Transferts VIP, arrivees hotel, restaurants, clubs, festivals, mariages, shootings, villas privees et evenements sur reservation."
  },
  {
    question: "Proposez-vous des conditions partenaires ?",
    answer:
      "Oui, elles peuvent etre definies selon le volume, la saison et le type de demandes. Le premier echange sert a cadrer la relation."
  }
];

export function FaqSection() {
  return (
    <section id="faq" className="bg-[#11100e] py-24 text-white">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Badge className="mb-5 border-primary/40 bg-primary/10 text-primary">
            FAQ
          </Badge>
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Pour cadrer la relation partenaire.
          </h2>
          <p className="mt-5 leading-8 text-white/60">
            L'objectif est de faciliter le travail des equipes hotelieres :
            reponse rapide, prestation claire, client final preserve.
          </p>
        </div>

        <Accordion type="single" collapsible className="rounded-lg border border-white/10 bg-white/[0.045] px-6">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`} className="border-white/10">
              <AccordionTrigger className="text-base text-white">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="leading-7 text-white/70">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
