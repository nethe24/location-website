import Link from "next/link";

export default function ConditionsPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-primary">
          Retour au site
        </Link>
        <h1 className="mt-8 font-display text-5xl font-semibold">
          Conditions de service
        </h1>
        <div className="mt-8 space-y-6 leading-8 text-muted-foreground">
          <p>
            Les prestations sont proposees sur reservation, sous reserve de
            disponibilite du vehicule, du chauffeur et de validation du lieu et
            des horaires.
          </p>
          <p>
            Les conditions finales doivent etre completees par le client :
            acompte, annulation, assurance, usage photo/video, duree de
            prestation et responsabilites.
          </p>
        </div>
      </div>
    </main>
  );
}
