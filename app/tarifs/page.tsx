import Link from "next/link";

const offres = [
  {
    niveau: "01",
    titre: "Collège",
    description:
      "Acquérir des bases solides, reprendre confiance et développer de bonnes habitudes de travail.",
    details: [
      "Mathématiques",
      "Compréhension du cours",
      "Exercices et méthodologie",
    ],
    tarif: "35 €",
    unite: "/ heure",
  },
  {
    niveau: "02",
    titre: "Lycée",
    description:
      "Approfondir les notions, gagner en rigueur et préparer sereinement les échéances importantes.",
    details: [
      "Mathématiques et physique-chimie",
      "Préparation aux contrôles et examens",
      "Méthodes de résolution",
    ],
    tarif: "45 €",
    unite: "/ heure",
    recommande: true,
  },
  {
    niveau: "03",
    titre: "Classes préparatoires",
    description:
      "Développer un raisonnement exigeant et se préparer efficacement aux concours des grandes écoles.",
    details: [
      "Mathématiques et physique",
      "Exercices approfondis",
      "Préparation aux concours",
    ],
    tarif: "55 €",
    unite: "/ heure",
  },
];

const etapes = [
  {
    numero: "01",
    titre: "Un premier échange",
    texte:
      "Nous faisons le point sur le niveau, les difficultés et les objectifs de l'élève.",
  },
  {
    numero: "02",
    titre: "Un accompagnement personnalisé",
    texte:
      "Chaque séance est adaptée au programme scolaire et aux besoins de l'élève.",
  },
  {
    numero: "03",
    titre: "Un suivi régulier",
    texte:
      "Nous adaptons le travail au fil des progrès et des échéances.",
  },
];

export default function TarifsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* En-tête */}
      <section className="px-6 pb-16 pt-16 sm:px-10 sm:pb-20 sm:pt-20 lg:px-16 lg:pb-24 lg:pt-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#77745a]" />

            <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted">
              Tarifs & accompagnement
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
            <div>
              <h1 className="max-w-3xl text-4xl font-normal leading-[1.12] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Un accompagnement à la hauteur de vos ambitions.
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
                Des cours particuliers individuels, adaptés au niveau,
                aux objectifs et au rythme de chaque élève, du collège
                aux classes préparatoires.
              </p>
            </div>

            <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-sm text-muted">
                Cours particuliers individuels
              </p>

              <p className="mt-2 text-4xl font-light tracking-tight">
                Dès 35 €
                <span className="text-base text-muted"> / h</span>
              </p>

              <p className="mt-3 text-sm text-muted">
                En ligne · Sur rendez-vous
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cartes tarifaires */}
      <section className="px-6 pb-20 sm:px-10 sm:pb-24 lg:px-16 lg:pb-28">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          {offres.map((offre) => (
            <article
              key={offre.niveau}
              className={`relative flex flex-col rounded-2xl border p-7 sm:p-8 ${
                offre.recommande
                  ? "border-[#77745a] bg-[#efe8dc]"
                  : "border-border bg-surface"
              }`}
            >
              {offre.recommande && (
                <span className="absolute right-5 top-5 rounded-full bg-[#77745a] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#fcfaf6]">
                  Populaire
                </span>
              )}

              <p className="text-xs tracking-[0.2em] text-[#77745a]">
                {offre.niveau}
              </p>

              <h2 className="mt-7 pr-16 text-2xl font-normal tracking-tight">
                {offre.titre}
              </h2>

              <p className="mt-4 min-h-[96px] text-sm leading-7 text-muted">
                {offre.description}
              </p>

              <div className="mt-7 border-t border-border pt-6">
                <p className="text-4xl font-light tracking-tight">
                  {offre.tarif}
                </p>

                <p className="mt-1 text-sm text-muted">
                  {offre.unite}
                </p>
              </div>

              <ul className="mt-7 space-y-4">
                {offre.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-3 text-sm leading-6"
                  >
                    <span
                      className="mt-0.5 text-[#77745a]"
                      aria-hidden="true"
                    >
                      ↗
                    </span>

                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/contact?niveau=${encodeURIComponent(offre.titre)}`}
                className={`mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                  offre.recommande
                    ? "bg-[#292820] text-[#f7f4ed] hover:bg-[#625f49]"
                    : "border border-border text-foreground hover:bg-background-secondary"
                }`}
              >
                Choisir cette formule
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-6xl text-xs leading-6 text-muted">
          Les tarifs sont exprimés en euros par heure de cours individuel.
          Les modalités pratiques sont précisées lors du premier échange.
        </p>
      </section>

      {/* Déroulement des cours */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#77745a]">
                Comment ça se passe ?
              </p>

              <h2 className="mt-5 text-3xl font-normal leading-tight tracking-[-0.035em] sm:text-4xl">
                Un cadre clair, dès le premier échange.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-muted">
                Avant de commencer, nous prenons le temps de comprendre les
                besoins de l'élève afin de définir un accompagnement pertinent.
              </p>
            </div>

            <div>
              {etapes.map((etape) => (
                <div
                  key={etape.numero}
                  className="grid grid-cols-[44px_1fr] gap-4 border-t border-border py-6"
                >
                  <span className="pt-1 text-xs text-[#77745a]">
                    {etape.numero}
                  </span>

                  <div>
                    <h3 className="text-base font-medium">
                      {etape.titre}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted">
                      {etape.texte}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Encadré de contact — design harmonisé avec les autres pages */}
      <section className="mx-3 my-10 sm:mx-5 lg:mx-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-2xl border border-border bg-surface px-6 py-12 sm:px-10 sm:py-14 lg:flex-row lg:items-end lg:px-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Une question ?
            </p>

            <h2 className="mt-5 text-3xl font-normal leading-tight tracking-[-0.035em] sm:text-4xl">
              Trouvons la formule adaptée à vos besoins.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Contactez-moi pour discuter du niveau de l'élève, de ses
              objectifs et des modalités des cours.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full bg-[#292820] px-6 py-3.5 text-sm text-[#f7f4ed] transition-colors duration-200 hover:bg-[#62634d] lg:self-auto"
          >
            Échanger sur vos objectifs
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}