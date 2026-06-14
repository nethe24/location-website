import Link from "next/link";

export default function ConfidentialitePage() {
  return (
    <main className="min-h-screen bg-background px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-primary">
          Retour au site
        </Link>
        <h1 className="mt-8 font-display text-5xl font-semibold">
          Politique de confidentialite
        </h1>
        <div className="mt-8 space-y-6 leading-8 text-muted-foreground">
          <p>
            Les informations transmises via email ou message prive servent
            uniquement a qualifier une demande de reservation : date, lieu,
            duree, vehicule souhaite et details de l'evenement.
          </p>
          <p>
            Cette page devra etre adaptee avec les outils reels utilises par le
            site, notamment analytics, formulaires, cookies ou prestataires de
            messagerie.
          </p>
        </div>
      </div>
    </main>
  );
}
