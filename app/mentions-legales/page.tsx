import Link from "next/link";

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-primary">
          Retour au site
        </Link>
        <h1 className="mt-8 font-display text-5xl font-semibold">
          Mentions legales
        </h1>
        <div className="mt-8 space-y-6 leading-8 text-muted-foreground">
          <p>
            Ce modele de page est fourni pour Mansouri Royal Cars Service et
            doit etre complete avec les informations juridiques officielles de
            l'entreprise avant publication.
          </p>
          <p>
            Informations a renseigner : raison sociale, forme juridique, numero
            SIRET, adresse du siege, responsable de publication, hebergeur,
            email et telephone de contact.
          </p>
        </div>
      </div>
    </main>
  );
}
